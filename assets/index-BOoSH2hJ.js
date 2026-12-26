(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var hr=[{id:`packout-tumbler`,name:`Packout Insulated Tumbler`,price:65,desc:`Clips to the tower. Just in case the coffee needs to outlive the job.`,perk:`+$3 job tip`,gives:{tip:3}},{id:`tire-inflator`,name:`M18 Tire Inflator`,price:190,desc:`Just in case of a flat. The truck has roadside assistance.`,perk:`+1% walk speed`,gives:{walk:.01}},{id:`copper-cutter`,name:`Copper Tubing Cutter`,price:210,desc:`Just in case you become a plumber. One pipe cut to date: a test pipe.`,perk:`+$8 job tip`,gives:{tip:8}},{id:`heated-hoodie`,name:`M18 Heated Hoodie`,price:260,desc:`Just in case it dips below 68°. Eats a full battery per lunch break.`,perk:`+2% walk speed`,gives:{walk:.02}},{id:`coffee-maker`,name:`Cordless Jobsite Coffee Maker`,price:280,desc:`Just in case the gas station across the street closes forever.`,perk:`+3% walk speed`,gives:{walk:.03}},{id:`forge-battery`,name:`12.0Ah Forge Battery Pack`,price:320,desc:`Just in case the other eleven batteries die at once.`,perk:`25% less battery drain`,gives:{battery:.25}},{id:`jobsite-radio`,name:`Jobsite Bluetooth Radio & Cooler`,price:340,desc:`Just in case the neighbors haven’t heard this song. Holds nine cans.`,perk:`+2% tool speed`,gives:{tool:.02}},{id:`packout-tower`,name:`Packout Rolling Tower`,price:420,desc:`Just in case you ever own enough tools to fill it. Holds one tape measure.`,perk:`+$15 job tip`,gives:{tip:15}},{id:`green-laser`,name:`360° Green Laser Level`,price:580,desc:`Just in case one wall has to be level with every other wall in the county.`,perk:`+0.3 m reach`,gives:{reach:.3}},{id:`track-saw`,name:`Cordless Track Saw`,price:690,desc:`Just in case a cabinet shop calls. It’s still in the box. The box is nice.`,perk:`+3% tool speed`,gives:{tool:.03}}];function hu(e){let t=new Set(e);return hr.filter(e=>t.has(e.id))}function gu(e){let t={walk:0,tool:0,reach:0,battery:0,tip:0};for(let n of hu(e))for(let e of Object.keys(n.gives))t[e]+=n.gives[e];return t}var Su=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,ee=1022,E=1023,te=1026,ne=1027,D=1028,O=1029,re=1030,ie=1031,ae=1033,k=33776,oe=33777,se=33778,ce=33779,A=35840,le=35841,ue=35842,de=35843,fe=36196,pe=37492,me=37496,he=37488,ge=37489,_e=37490,ve=37491,ye=37808,be=37809,xe=37810,Se=37811,Ce=37812,we=37813,Te=37814,Ee=37815,et=37816,tt=37817,nt=37818,rt=37819,it=37820,at=37821,ot=36492,st=36494,ct=36495,lt=36283,ut=36284,dt=36285,ft=36286,pt=2300,mt=2301,j=2302,ht=2303,gt=2400,_t=2401,M=2402,vt=3200,yt=`srgb`,bt=`srgb-linear`,xt=`linear`,St=`srgb`,Ct=7680,wt=35044,Tt=2e3;function Et(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var en={};function tn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function N(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function P(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rn(...e){let t=e.join(` `);t in en||(en[t]=!0,N(...e))}var an={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cn=1234567,ln=Math.PI/180,un=180/Math.PI;function dn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sn[e&255]+sn[e>>8&255]+sn[e>>16&255]+sn[e>>24&255]+`-`+sn[t&255]+sn[t>>8&255]+`-`+sn[t>>16&15|64]+sn[t>>24&255]+`-`+sn[n&63|128]+sn[n>>8&255]+`-`+sn[n>>16&255]+sn[n>>24&255]+sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]).toLowerCase()}function fn(e,t,n){return Math.max(t,Math.min(n,e))}function pn(e,t){return(e%t+t)%t}function mn(e,t,n){return(1-n)*e+n*t}function hn(e){return 2**Math.floor(Math.log2(e))}function gn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _n(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var yn={DEG2RAD:ln,RAD2DEG:un,generateUUID:dn,clamp:fn,euclideanModulo:pn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:mn,damp:function(e,t,n,r){return mn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(pn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(cn=e);let t=cn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ln},radToDeg:function(e){return e*un},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:hn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:N(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:vn,denormalize:_n},F=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:N(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this.z=fn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this.z=fn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xn.copy(this).projectOnVector(e),this.sub(xn)}reflect(e){return this.sub(xn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xn=new I,Sn=new bn,Cn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wn.makeScale(e,t)),this}rotate(e){return rn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wn.makeRotation(-e)),this}translate(e,t){return rn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wn=new Cn,Tn=new Cn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),En=new Cn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),er=function(){let e={enabled:!0,workingColorSpace:bt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?xt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[bt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:t,whitePoint:r,transfer:St,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),e}();function tr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function nr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var rr,ir=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Et(`canvas`)),rr.width=e.width,rr.height=e.height;let t=rr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Et(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=tr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(tr(t[e]/255)*255):t[e]=tr(t[e]);return{data:t,width:e.width,height:e.height}}return N(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ar=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sr(r[t].image)):e.push(sr(r[t]))}else e=sr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ir.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(N(`Texture: Unable to serialize Texture.`),{})}var cr=0,lr=new I,ur=class e extends on{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=E,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=dn(),this.name=``,this.source=new or(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Cn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lr).x}get height(){return this.source.getSize(lr).y}get depth(){return this.source.getSize(lr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){N(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?N(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Su:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Su:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null,ur.DEFAULT_MAPPING=300,ur.DEFAULT_ANISOTROPY=1;var dr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=fn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this.z=fn(this.z,e.z,t.z),this.w=fn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this.z=fn(this.z,e,t),this.w=fn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fr=class extends on{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dr(0,0,e,t),this.scissorTest=!1,this.viewport=new dr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ur({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new or(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pr=class extends fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),i=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yr,e,br)}lookAt(e,t,n){let r=this.elements;return Cr.subVectors(e,t),Cr.lengthSq()===0&&(Cr.z=1),Cr.normalize(),xr.crossVectors(n,Cr),xr.lengthSq()===0&&(Math.abs(n.z)===1?Cr.x+=1e-4:Cr.z+=1e-4,Cr.normalize(),xr.crossVectors(n,Cr)),xr.normalize(),Sr.crossVectors(Cr,xr),r[0]=xr.x,r[4]=Sr.x,r[8]=Cr.x,r[1]=xr.y,r[5]=Sr.y,r[9]=Cr.y,r[2]=xr.z,r[6]=Sr.z,r[10]=Cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],ee=r[5],E=r[9],te=r[13],ne=r[2],D=r[6],O=r[10],re=r[14],ie=r[3],ae=r[7],k=r[11],oe=r[15];return i[0]=a*x+o*T+s*ne+c*ie,i[4]=a*S+o*ee+s*D+c*ae,i[8]=a*C+o*E+s*O+c*k,i[12]=a*w+o*te+s*re+c*oe,i[1]=l*x+u*T+d*ne+f*ie,i[5]=l*S+u*ee+d*D+f*ae,i[9]=l*C+u*E+d*O+f*k,i[13]=l*w+u*te+d*re+f*oe,i[2]=p*x+m*T+h*ne+g*ie,i[6]=p*S+m*ee+h*D+g*ae,i[10]=p*C+m*E+h*O+g*k,i[14]=p*w+m*te+h*re+g*oe,i[3]=_*x+v*T+y*ne+b*ie,i[7]=_*S+v*ee+y*D+b*ae,i[11]=_*C+v*E+y*O+b*k,i[15]=_*w+v*te+y*re+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,ee=u*h-d*m,E=u*g-f*m,te=d*g-f*h,ne=_*te-v*E+y*ee+b*T-x*w+S*C;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/ne;return e[0]=(o*te-s*E+c*ee)*D,e[1]=(r*E-n*te-i*ee)*D,e[2]=(m*S-h*x+g*b)*D,e[3]=(d*x-u*S-f*b)*D,e[4]=(s*T-a*te-c*w)*D,e[5]=(t*te-r*T+i*w)*D,e[6]=(h*y-p*S-g*v)*D,e[7]=(l*S-d*y+f*v)*D,e[8]=(a*E-o*T+c*C)*D,e[9]=(n*T-t*E-i*C)*D,e[10]=(p*x-m*y+g*_)*D,e[11]=(u*y-l*x-f*_)*D,e[12]=(o*w-a*ee-s*C)*D,e[13]=(t*ee-n*w+r*C)*D,e[14]=(m*v-p*b-h*_)*D,e[15]=(l*b-u*v+d*_)*D,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_r.set(r[0],r[1],r[2]).length(),o=_r.set(r[4],r[5],r[6]).length(),s=_r.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vr.copy(this);let c=1/a,l=1/o,u=1/s;return vr.elements[0]*=c,vr.elements[1]*=c,vr.elements[2]*=c,vr.elements[4]*=l,vr.elements[5]*=l,vr.elements[6]*=l,vr.elements[8]*=u,vr.elements[9]*=u,vr.elements[10]*=u,t.setFromRotationMatrix(vr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new I,vr=new gr,yr=new I(0,0,0),br=new I(1,1,1),xr=new I,Sr=new I,Cr=new I,wr=new gr,Tr=new bn,Er=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-fn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(fn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:N(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tr.setFromEuler(this),this.setFromQuaternion(Tr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER=`XYZ`;var ei=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ti=0,ni=new I,ri=new bn,ii=new gr,ai=new I,oi=new I,si=new I,ci=new bn,li=new I(1,0,0),ui=new I(0,1,0),di=new I(0,0,1),fi={type:`added`},pi={type:`removed`},mi={type:`childadded`,child:null},hi={type:`childremoved`,child:null},gi=!0,_i=!0,vi=class e extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=dn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new Er,r=new bn,i=new I(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gr},normalMatrix:{value:new Cn}}),this.matrix=new gr,this.matrixWorld=new gr,this.matrixAutoUpdate=gi,this.matrixWorldAutoUpdate=_i,this.matrixWorldNeedsUpdate=!1,this.layers=new ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.multiply(ri),this}rotateOnWorldAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.premultiply(ri),this}rotateX(e){return this.rotateOnAxis(li,e)}rotateY(e){return this.rotateOnAxis(ui,e)}rotateZ(e){return this.rotateOnAxis(di,e)}translateOnAxis(e,t){return ni.copy(e).applyQuaternion(this.quaternion),this.position.add(ni.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(li,e)}translateY(e){return this.translateOnAxis(ui,e)}translateZ(e){return this.translateOnAxis(di,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ai.copy(e):ai.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(oi,ai,this.up):ii.lookAt(ai,oi,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),ri.setFromRotationMatrix(ii),this.quaternion.premultiply(ri.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?P(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null):P(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,e,si),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,ci,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_i}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_i=e}};vi.DEFAULT_UP=new I(0,1,0);var L=class extends vi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yi={type:`move`},bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new L,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new L,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new L,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new L;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Si={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function wi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Ti=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,er.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=er.workingColorSpace){return this.r=e,this.g=t,this.b=n,er.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=er.workingColorSpace){if(e=pn(e,1),t=fn(t,0,1),n=fn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wi(i,r,e+1/3),this.g=wi(i,r,e),this.b=wi(i,r,e-1/3)}return er.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(t){t!==void 0&&parseFloat(t)<1&&N(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:N(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);N(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=xi[e.toLowerCase()];return n===void 0?N(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return er.workingToColorSpace(Ei.copy(this),e),Math.round(fn(Ei.r*255,0,255))*65536+Math.round(fn(Ei.g*255,0,255))*256+Math.round(fn(Ei.b*255,0,255))}getHexString(e=yt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=er.workingColorSpace){er.workingToColorSpace(Ei.copy(this),t);let n=Ei.r,r=Ei.g,i=Ei.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=er.workingColorSpace){return er.workingToColorSpace(Ei.copy(this),t),e.r=Ei.r,e.g=Ei.g,e.b=Ei.b,e}getStyle(e=yt){er.workingToColorSpace(Ei.copy(this),e);let t=Ei.r,n=Ei.g,r=Ei.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Ci),Si.s===0&&(Si.h=Ci.h),Ci.s===0&&(Ci.h=Si.h);let n=mn(Si.h,Ci.h,t),r=mn(Si.s,Ci.s,t),i=mn(Si.l,Ci.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new Ti;Ti.NAMES=xi;var ea=class extends vi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ta=new I,na=new I,ra=new I,ia=new I,aa=new I,oa=new I,sa=new I,ca=new I,la=new I,ua=new I,da=new dr,fa=new dr,pa=new dr,ma=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ta.subVectors(e,t),r.cross(ta);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ta.subVectors(r,t),na.subVectors(n,t),ra.subVectors(e,t);let a=ta.dot(ta),o=ta.dot(na),s=ta.dot(ra),c=na.dot(na),l=na.dot(ra),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ia)!==null&&ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ia)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ia.x),s.addScaledVector(a,ia.y),s.addScaledVector(o,ia.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),pa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(da,i.x),a.addScaledVector(fa,i.y),a.addScaledVector(pa,i.z),a}static isFrontFacing(e,t,n,r){return ta.subVectors(n,t),na.subVectors(e,t),ta.cross(na).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ta.subVectors(this.c,this.b),na.subVectors(this.a,this.b),ta.cross(na).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;aa.subVectors(r,n),oa.subVectors(i,n),ca.subVectors(e,n);let s=aa.dot(ca),c=oa.dot(ca);if(s<=0&&c<=0)return t.copy(n);la.subVectors(e,r);let l=aa.dot(la),u=oa.dot(la);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(aa,a);ua.subVectors(e,i);let f=aa.dot(ua),p=oa.dot(ua);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(aa,a).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ha=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_a.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_a.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_a.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_a):_a.fromBufferAttribute(r,t),_a.applyMatrix4(e.matrixWorld),this.expandByPoint(_a);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_a),_a.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),Ea.subVectors(this.max,Ta),ya.subVectors(e.a,Ta),ba.subVectors(e.b,Ta),xa.subVectors(e.c,Ta),!ro(no,ya,ba,xa,Ea)))return!1;Sa.subVectors(ba,ya),Ca.subVectors(xa,ba),wa.subVectors(ya,xa);let t=[0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,0,-wa.z,wa.y,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,wa.z,0,-wa.x,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0,-wa.y,wa.x,0];return ro(t,ya,ba,xa,Ea)?(eo.crossVectors(Sa,Ca),t=[eo.x,eo.y,eo.z],ro(t,ya,ba,xa,Ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_a).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_a).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ga=[new I,new I,new I,new I,new I,new I,new I,new I],_a=new I,va=new ha,ya=new I,ba=new I,xa=new I,Sa=new I,Ca=new I,wa=new I,Ta=new I,Ea=new I,eo=new I,to=new I,no=[1,0,0,0,1,0,0,0,1];function ro(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){to.fromArray(e,a);let o=i.x*Math.abs(to.x)+i.y*Math.abs(to.y)+i.z*Math.abs(to.z),s=t.dot(to),c=n.dot(to),l=r.dot(to);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var io=new I,ao=new F,oo=0,so=class extends on{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=wt,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:gn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix4(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyNormalMatrix(e),this.setXYZ(t,io.x,io.y,io.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.transformDirection(e),this.setXYZ(t,io.x,io.y,io.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.round(e*t)}},co=class extends so{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lo=class extends so{constructor(e,t,n){super(new Uint32Array(e),t,n)}},uo=class extends so{constructor(e,t,n){super(new Float32Array(e),t,n)}},fo=new ha,po=new I,mo=new I,ho=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(po,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(mo)),this.expandByPoint(po.copy(e.center).sub(mo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},go=0,_o=new gr,vo=new vi,yo=new I,bo=new ha,xo=new ha,So=new I,Co=new I,wo=new I,To=class e extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=dn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?lo:co)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Cn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _o.makeRotationFromQuaternion(e),this.applyMatrix4(_o),this}rotateX(e){return _o.makeRotationX(e),this.applyMatrix4(_o),this}rotateY(e){return _o.makeRotationY(e),this.applyMatrix4(_o),this}rotateZ(e){return _o.makeRotationZ(e),this.applyMatrix4(_o),this}translate(e,t,n){return _o.makeTranslation(e,t,n),this.applyMatrix4(_o),this}scale(e,t,n){return _o.makeScale(e,t,n),this.applyMatrix4(_o),this}lookAt(e){return vo.lookAt(e),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new uo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&N(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ha);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)P(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,bo.min),wo.addVectors(this.boundingBox.max,bo.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(bo.min),this.boundingBox.expandByPoint(bo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&P(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)P(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new I,1/0);else if(e){let n=this.boundingSphere.center;if(bo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(bo.min,xo.min),wo.addVectors(bo.max,xo.max),bo.expandByPoint(Co),bo.expandByPoint(wo)):(bo.expandByPoint(xo.min),bo.expandByPoint(xo.max))}bo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)So.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(So));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)So.fromBufferAttribute(a,t),o&&(yo.fromBufferAttribute(e,t),So.add(yo)),r=Math.max(r,n.distanceToSquared(So))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&P(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){P(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new so(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let l=new I,u=new I,d=new I,f=new F,p=new F,m=new F,h=new I,g=new I;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new I,b=new I,x=new I,S=new I;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new so(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)So.fromBufferAttribute(e,t),So.normalize(),e.setXYZ(t,So.x,So.y,So.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new so(a,r,i)}if(this.index===null)return N(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=wt,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function es(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=dn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ts=new I,ns=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:gn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix4(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyNormalMatrix(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.transformDirection(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new so(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.data.array):Math.round(e*t)}},rs=new I,is=new I,as=new Cn,os=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rs.subVectors(n,t).cross(is.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||as.getNormalMatrix(e),r=this.coplanarPoint(rs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ss=0,cs=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=dn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ti(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ct,this.stencilZFail=Ct,this.stencilZPass=Ct,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){N(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?N(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ti().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new os().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new F().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new F().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ls=class extends cs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Ti(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},us,ds=new I,fs=new I,ps=new I,ms=new F,hs=new F,gs=new gr,_s=new I,vs=new I,ys=new I,bs=new F,xs=new F,Ss=new F,Cs=class extends vi{constructor(e=new ls){if(super(),this.isSprite=!0,this.type=`Sprite`,us===void 0){us=new To;let e=new Eo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);us.setIndex([0,1,2,0,2,3]),us.setAttribute(`position`,new ns(e,3,0,!1)),us.setAttribute(`uv`,new ns(e,2,3,!1))}this.geometry=us,this.material=e,this.center=new F(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&P(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),fs.setFromMatrixScale(this.matrixWorld),gs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ws(_s.set(-.5,-.5,0),ps,a,fs,r,i),ws(vs.set(.5,-.5,0),ps,a,fs,r,i),ws(ys.set(.5,.5,0),ps,a,fs,r,i),bs.set(0,0),xs.set(1,0),Ss.set(1,1);let o=e.ray.intersectTriangle(_s,vs,ys,!1,ds);if(o===null&&(ws(vs.set(-.5,.5,0),ps,a,fs,r,i),xs.set(0,1),(o=e.ray.intersectTriangle(_s,ys,vs,!1,ds))===null))return;let s=e.ray.origin.distanceTo(ds);s<e.near||s>e.far||t.push({distance:s,point:ds.clone(),uv:ma.getInterpolation(ds,_s,vs,ys,bs,xs,Ss,new F),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ws(e,t,n,r,i,a){ms.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?hs.copy(ms):(hs.x=a*ms.x-i*ms.y,hs.y=i*ms.x+a*ms.y),e.copy(t),e.x+=hs.x,e.y+=hs.y,e.applyMatrix4(gs)}var Ts=new I,Es=new I,ec=new I,tc=new I,nc=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Es.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),tc.copy(this.origin).sub(Es);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ec),o=tc.dot(this.direction),s=-tc.dot(ec),c=tc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Es).addScaledVector(ec,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ts.subVectors(e.center,this.origin);let n=Ts.dot(this.direction),r=Ts.dot(Ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,ee,E,te,ne,D,O,re,ie;if(y>=b&&y>=x?(w=s,E=u,D=p,ie=g,s>=0?(S=c,C=l,T=d,ee=f,te=m,ne=h,O=_,re=v):(S=l,C=c,T=f,ee=d,te=h,ne=m,O=v,re=_)):b>=x?(w=c,E=d,D=m,ie=_,c>=0?(S=l,C=s,T=f,ee=u,te=h,ne=p,O=v,re=g):(S=s,C=l,T=u,ee=f,te=p,ne=h,O=g,re=v)):(w=l,E=f,D=h,ie=v,l>=0?(S=s,C=c,T=u,ee=d,te=p,ne=m,O=g,re=_):(S=c,C=s,T=d,ee=u,te=m,ne=p,O=_,re=g)),w===0)return null;let ae=S/w,k=C/w,oe=1/w,se=T-ae*E,ce=ee-k*E,A=te-ae*D,le=ne-k*D,ue=O-ae*ie,de=re-k*ie,fe=ue*le-de*A,pe=se*de-ce*ue,me=A*ce-le*se;if(r){if(fe<0||pe<0||me<0)return null}else if((fe<0||pe<0||me<0)&&(fe>0||pe>0||me>0))return null;let he=fe+pe+me;if(he===0)return null;let ge=oe*(fe*E+pe*D+me*ie);return(he>0?ge<0:ge>0)?null:this.at(ge/he,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rc=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Ti(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ic=new gr,ac=new nc,oc=new ho,sc=new I,cc=new I,lc=new I,uc=new I,dc=new I,fc=new I,pc=new I,mc=new F,hc=new F,gc=new F,_c=new dr,vc=new dr,yc=new I,bc=new I,R=class extends vi{constructor(e=new To,t=new rc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){vc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_c.fromBufferAttribute(a[e],t),o?vc.addScaledVector(_c,r):vc.addScaledVector(_c.sub(n),r))}n.add(vc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(i),ac.copy(e.ray).recast(e.near),oc.containsPoint(ac.origin)===!1&&(ac.intersectSphere(oc,sc)===null||ac.origin.distanceToSquared(sc)>(e.far-e.near)**2)||(ic.copy(i).invert(),ac.copy(e.ray).applyMatrix4(ic),(n.boundingBox===null||ac.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ac)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,cc),e.getVertexAttribute(`position`,c,lc),e.getVertexAttribute(`position`,l,uc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bc.copy(s),bc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bc);return c<n.near||c>n.far?null:{distance:c,point:bc.clone(),object:e}}(e,t,n,r,cc,lc,uc,yc);if(u){let t=new I;ma.getBarycoord(yc,cc,lc,uc,t),i&&(e.getVertexAttribute(`uv`,s,mc),e.getVertexAttribute(`uv`,c,hc),e.getVertexAttribute(`uv`,l,gc),u.uv=new F().addScaledVector(mc,t.x).addScaledVector(hc,t.y).addScaledVector(gc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,mc),e.getVertexAttribute(`uv1`,c,hc),e.getVertexAttribute(`uv1`,l,gc),u.uv1=new F().addScaledVector(mc,t.x).addScaledVector(hc,t.y).addScaledVector(gc,t.z)),o&&(e.getVertexAttribute(`normal`,s,dc),e.getVertexAttribute(`normal`,c,fc),e.getVertexAttribute(`normal`,l,pc),u.normal=new I().addScaledVector(dc,t.x).addScaledVector(fc,t.y).addScaledVector(pc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new I,materialIndex:0};ma.getNormal(cc,lc,uc,n.normal),u.face=n,u.barycoord=t}return u}var Sc=class extends ur{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cc=class extends so{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wc=new gr,Tc=new gr,Ec=[],el=new ha,tl=new gr,nl=new R,rl=new ho,il=class extends R{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ha),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wc),el.copy(e.boundingBox).applyMatrix4(wc),this.boundingBox.union(el)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ho),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wc),rl.copy(e.boundingSphere).applyMatrix4(wc),this.boundingSphere.union(rl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nl.geometry=this.geometry,nl.material=this.material,nl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(n),e.ray.intersectsSphere(rl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,wc),Tc.multiplyMatrices(n,wc),nl.matrixWorld=Tc,nl.raycast(e,Ec);for(let e=0,n=Ec.length;e<n;e++){let n=Ec[e];n.instanceId=i,n.object=this,t.push(n)}Ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sc(new Float32Array(r*this.count),r,this.count,D,v));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},al=new ho,ol=new F(.5,.5),sl=new I,cl=class{constructor(e=new os,t=new os,n=new os,r=new os,i=new os,a=new os){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),al.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),al.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(al)}intersectsSprite(e){return al.center.set(0,0,0),al.radius=.7071067811865476+ol.distanceTo(e.center),al.applyMatrix4(e.matrixWorld),this.intersectsSphere(al)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sl.x=r.normal.x>0?e.max.x:e.min.x,sl.y=r.normal.y>0?e.max.y:e.min.y,sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ll=new gr,ul=class e{constructor(){this.coordinateSystem=Tt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ll.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cl),n[e].setFromProjectionMatrix(ll,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dl=class extends cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Ti(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fl=new I,pl=new I,ml=new gr,hl=new nc,gl=new ho,_l=new I,vl=new I,yl=class extends vi{constructor(e=new To,t=new dl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)fl.fromBufferAttribute(t,e-1),pl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=fl.distanceTo(pl);e.setAttribute(`lineDistance`,new uo(n,1))}else N(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),gl.radius+=i,e.ray.intersectsSphere(gl)===!1)return;ml.copy(r).invert(),hl.copy(e.ray).applyMatrix4(ml);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=bl(this,e,hl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=bl(this,e,hl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=bl(this,e,hl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=bl(this,e,hl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(fl.fromBufferAttribute(s,i),pl.fromBufferAttribute(s,a),n.distanceSqToSegment(fl,pl,_l,vl)>r)return;_l.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(_l);if(!(c<t.near||c>t.far))return{distance:c,point:vl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var xl=new I,Sl=new I,Cl=class extends yl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)xl.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+xl.distanceTo(Sl);e.setAttribute(`lineDistance`,new uo(n,1))}else N(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},wl=class extends ur{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tl=class extends ur{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},El=class extends ur{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=te,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eu=class extends El{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=te){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tu=class extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nu=class e extends To{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new uo(c,3)),this.setAttribute(`normal`,new uo(l,3)),this.setAttribute(`uv`,new uo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,ee=0,E=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)E[e]=(s*v-b)*r,E[t]=o*i,E[n]=S,c.push(E.x,E.y,E.z),E[e]=0,E[t]=0,E[n]=m>0?1:-1,l.push(E.x,E.y,E.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),ee+=6}o.addGroup(f,ee,_),f+=ee,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ru=class e extends To{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new I,g=new I;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new uo(o,3)),this.setAttribute(`normal`,new uo(s,3)),this.setAttribute(`uv`,new uo(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},iu=class e extends To{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new I,l=new F;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new uo(a,3)),this.setAttribute(`normal`,new uo(o,3)),this.setAttribute(`uv`,new uo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},au=class e extends To{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new I,_=new I,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new uo(u,3)),this.setAttribute(`normal`,new uo(d,3)),this.setAttribute(`uv`,new uo(f,2));function _(n){let i=p,a=new F,m=new I,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ou=class e extends au{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},su=class e extends To{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new I,r=new I,i=new I;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new I;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new I;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new I,t=new I,n=new I,r=new I,o=new F,s=new F,c=new F;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new uo(i,3)),this.setAttribute(`normal`,new uo(i.slice(),3)),this.setAttribute(`uv`,new uo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},cu=new I,lu=new I,uu=new I,du=new ma,fu=class extends To{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(ln*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l=new Map,u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=du;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),du.getNormal(uu),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=du[s[e]],d=du[s[t]],f=`${r}_${i}`,p=`${i}_${r}`,m=l.get(p);m?(uu.dot(m.normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l.set(p,null)):l.has(f)||l.set(f,{index0:o[e],index1:o[t],normal:uu.clone()})}}for(let e of l.values())if(e){let{index0:t,index1:n}=e;cu.fromBufferAttribute(i,t),lu.fromBufferAttribute(i,n),u.push(cu.x,cu.y,cu.z),u.push(lu.x,lu.y,lu.z)}this.setAttribute(`position`,new uo(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},pu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){N(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new F:new I);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,r=[],i=[],a=[],o=new I,s=new gr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new I)}i[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(fn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(fn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mu=class extends pu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new F){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends mu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _u=new I,vu=new I,yu=new n,bu=new n,xu=new n,r=class extends pu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(vu.subVectors(n[0],n[1]).add(n[0]),s=vu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(_u.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=_u),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),bu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),xu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(yu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),bu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),xu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(yu.calc(o),bu.calc(o),xu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Tu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Eu=class extends pu{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tu(e,n.x,r.x,i.x,a.x),Tu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ed=class extends pu{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tu(e,n.x,r.x,i.x,a.x),Tu(e,n.y,r.y,i.y,a.y),Tu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},td=class extends pu{constructor(e=new F,t=new F){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new F){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends pu{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new I){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends pu{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=this.v0,r=this.v1,i=this.v2;return t.set(wu(e,n.x,r.x,i.x),wu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends pu{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2;return t.set(wu(e,n.x,r.x,i.x),wu(e,n.y,r.y,i.y),wu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends pu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new F){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Cu(a,o.x,s.x,c.x,l.x),Cu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this}},od=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:r,CubicBezierCurve:Eu,CubicBezierCurve3:ed,EllipseCurve:mu,LineCurve:td,LineCurve3:nd,QuadraticBezierCurve:rd,QuadraticBezierCurve3:id,SplineCurve:ad}),sd=class extends pu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new od[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new od[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},cd=class extends sd{constructor(e){super(),this.type=`Path`,this.currentPoint=new F,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new td(this.currentPoint.clone(),new F(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new rd(this.currentPoint.clone(),new F(e,t),new F(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Eu(this.currentPoint.clone(),new F(e,t),new F(n,r),new F(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ad([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new mu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ld=class extends cd{constructor(e){super(e),this.uuid=dn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new cd().fromJSON(n))}return this}};function ud(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=dd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=dd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Sd(o))}i.sort(vd);for(let e=0;e<i.length;e++)n=yd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pd(a,o,n,s,c,l,0),o}function dd(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=sf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=sf(i/r|0,e[i],e[i+1],a);return a&&ef(a,a.next)&&(cf(a),a=a.next),a}function fd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ef(n,n.next)||Ed(n.prev,n,n.next)===0)){if(cf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=xd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?hd(e,r,i,a):md(e))t.push(c.i,e.i,l.i),cf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gd(fd(e),t),pd(e,t,n,r,i,a,2)):o===2&&_d(e,t,n,r,i,a):pd(fd(e),t,n,r,i,a,1);break}}}function md(e){let t=e.prev,n=e.next;if(Ed(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&wd(r,o,i,s,a,c,p.x,p.y)&&Ed(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hd(e,t,n,r){let i=e.prev,a=e.next;if(Ed(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=xd(f,p,t,n,r),_=xd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&wd(o,l,s,u,c,d,v.x,v.y)&&Ed(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&wd(o,l,s,u,c,d,y.x,y.y)&&Ed(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&wd(o,l,s,u,c,d,v.x,v.y)&&Ed(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&wd(o,l,s,u,c,d,y.x,y.y)&&Ed(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function gd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ef(r,i)&&tf(r,n,n.next,i)&&af(r,i)&&af(i,r)&&(t.push(r.i,n.i,i.i),cf(n),cf(n.next),n=e=i),n=n.next}while(n!==e);return fd(n)}function _d(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Td(o,e)){let s=of(o,e);o=fd(o,o.next),s=fd(s,s.next),pd(o,t,n,r,i,a,0),pd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function yd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ef(e,n))return n;do{if(ef(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Cd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);af(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&bd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=of(n,e);return fd(r,r.next),fd(n,n.next)}function bd(e,t){return Ed(e.prev,e,t.prev)<0&&Ed(t.next,e,e.next)<0}function xd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Sd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Cd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function wd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Cd(e,t,n,r,i,a,o,s)}function Td(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&tf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(af(e,t)&&af(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Ed(e.prev,e,t.prev)||Ed(e,t.prev,t))||ef(e,t)&&Ed(e.prev,e,e.next)>0&&Ed(t.prev,t,t.next)>0)}function Ed(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ef(e,t){return e.x===t.x&&e.y===t.y}function tf(e,t,n,r){let i=rf(Ed(e,t,n)),a=rf(Ed(e,t,r)),o=rf(Ed(n,r,e)),s=rf(Ed(n,r,t));return!!(i!==a&&o!==s||i===0&&nf(e,n,t)||a===0&&nf(e,r,t)||o===0&&nf(n,e,r)||s===0&&nf(n,t,r))}function nf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function rf(e){return e>0?1:e<0?-1:0}function af(e,t){return Ed(e.prev,e,e.next)<0?Ed(e,t,e.next)>=0&&Ed(e,e.prev,t)>=0:Ed(e,t,e.prev)<0||Ed(e,e.next,t)<0}function of(e,t){let n=lf(e.i,e.x,e.y),r=lf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function sf(e,t,n,r){let i=lf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function cf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function lf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var uf=class{static triangulate(e,t,n=2){return ud(e,t,n)}},df=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ff(e),pf(n,e);let a=e.length;t.forEach(ff);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,pf(n,t[e]);let o=uf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ff(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function pf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var mf=class e extends To{constructor(e=new ld([new F(.5,.5),new F(-.5,.5),new F(-.5,-.5),new F(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new uo(r,3)),this.setAttribute(`uv`,new uo(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?hf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new I,b=new I,x=new I}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;df.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];df.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let ee=w.length,E=C;for(let e=0;e<ee;e++){let t=w[e];C=C.concat(t)}function te(e,t,n){return t||P(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ne=C.length;function D(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new F(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new F(r/a,i/a)}let O=[];for(let e=0,t=E.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),O[e]=D(E[e],E[n],E[r]);let re=[],ie,ae=O.concat();for(let e=0,t=ee;e<t;e++){let t=w[e];ie=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ie[e]=D(t[e],t[r],t[i]);re.push(ie),ae=ae.concat(ie)}let k;if(p===0)k=df.triangulateShape(E,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=E.length;t<n;t++){let n=te(E[t],O[t],a);A(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=ee;e<n;e++){let n=w[e];ie=re[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=te(n[e],ie[e],a);A(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}k=df.triangulateShape(e,t)}let oe=k.length,se=d+f;for(let e=0;e<ne;e++){let t=l?te(C[e],ae[e],se):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),A(x.x,x.y,x.z)):A(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ne;t++){let n=l?te(C[t],ae[t],se):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),A(x.x,x.y,x.z)):A(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=te(E[e],O[e],r);A(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ie=re[e];for(let e=0,i=t.length;e<i;e++){let i=te(t[e],ie[e],r);_?A(i.x,i.y+g[s-1].y,g[s-1].x+n):A(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ne*e;for(let e=0;e<oe;e++){let n=k[e];le(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ne*e;for(let e=0;e<oe;e++){let n=k[e];le(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<oe;e++){let t=k[e];le(t[2],t[1],t[0])}for(let e=0;e<oe;e++){let t=k[e];le(t[0]+ne*s,t[1]+ne*s,t[2]+ne*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ce(E,t),t+=E.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ce(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ce(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ne*e,a=ne*(e+1);ue(t+r+n,t+i+n,t+i+a,t+r+a)}}}function A(e,t,n){a.push(e),a.push(t),a.push(n)}function le(e,t,i){de(e),de(t),de(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);fe(o[0]),fe(o[1]),fe(o[2])}function ue(e,t,i,a){de(e),de(t),de(a),de(t),de(i),de(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);fe(s[0]),fe(s[1]),fe(s[3]),fe(s[1]),fe(s[2]),fe(s[3])}function de(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function fe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new od[i.type]().fromJSON(i)),new e(r,t.options)}},hf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new F(a,o),new F(s,c),new F(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new F(o,1-c),new F(l,1-d),new F(f,1-m),new F(h,1-_)]:[new F(s,1-c),new F(u,1-d),new F(p,1-m),new F(g,1-_)]}},gf=class e extends su{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},z=class e extends To{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new uo(p,3)),this.setAttribute(`normal`,new uo(m,3)),this.setAttribute(`uv`,new uo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_f=class e extends To{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new I,p=new F;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new uo(s,3)),this.setAttribute(`normal`,new uo(c,3)),this.setAttribute(`uv`,new uo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vf=class e extends To{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new I,d=new I,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new uo(p,3)),this.setAttribute(`normal`,new uo(m,3)),this.setAttribute(`uv`,new uo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},yf=class e extends To{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new I,f=new I,p=new I;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new uo(c,3)),this.setAttribute(`normal`,new uo(l,3)),this.setAttribute(`uv`,new uo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function bf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Sf(i))i.isRenderTargetTexture?(N(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Sf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function xf(e){let t={};for(let n=0;n<e.length;n++){let r=bf(e[n]);for(let e in r)t[e]=r[e]}return t}function Sf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Cf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:er.workingColorSpace}var wf={clone:bf,merge:xf},Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ep=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Ti().setHex(r.value);break;case`v2`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Cn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tp=class extends ep{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},B=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Ti(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ti(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},np=class extends cs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Ti(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ti(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rp=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=vt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ip=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ap(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function op(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cp=class extends sp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gt,endingEnd:gt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _t:i=e,o=2*t-n;break;case M:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _t:a=e,s=2*n-t;break;case M:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},up=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dp=class extends sp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mp(n,t,g,y,r);i[p]=fp(x,o,_,b,m)}return i}};function fp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ap(t,this.TimeBufferType),this.values=ap(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ap(e.times,Array),values:ap(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),op(e.settings)&&(n.settings={inTangents:ap(e.settings.inTangents,Array),outTangents:ap(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new up(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pt:t=this.InterpolantFactoryMethodDiscrete;break;case mt:t=this.InterpolantFactoryMethodLinear;break;case j:t=this.InterpolantFactoryMethodSmooth;break;case ht:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return N(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pt;case this.InterpolantFactoryMethodLinear:return mt;case this.InterpolantFactoryMethodSmooth:return j;case this.InterpolantFactoryMethodBezier:return ht}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;op(this.settings)&&(gp(this.settings.inTangents,e),gp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;op(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(P(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(P(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){P(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){P(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){P(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===j,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,op(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _p(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hp.prototype.ValueTypeName=``,hp.prototype.TimeBufferType=Float32Array,hp.prototype.ValueBufferType=Float32Array,hp.prototype.DefaultInterpolation=mt;var vp=class extends hp{constructor(e,t,n){super(e,t,n)}};vp.prototype.ValueTypeName=`bool`,vp.prototype.ValueBufferType=Array,vp.prototype.DefaultInterpolation=pt,vp.prototype.InterpolantFactoryMethodLinear=void 0,vp.prototype.InterpolantFactoryMethodSmooth=void 0;var yp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}};yp.prototype.ValueTypeName=`color`;var bp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}};bp.prototype.ValueTypeName=`number`;var xp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xp(this.times,this.values,this.getValueSize(),e)}};Sp.prototype.ValueTypeName=`quaternion`,Sp.prototype.InterpolantFactoryMethodSmooth=void 0;var Cp=class extends hp{constructor(e,t,n){super(e,t,n)}};Cp.prototype.ValueTypeName=`string`,Cp.prototype.ValueBufferType=Array,Cp.prototype.DefaultInterpolation=pt,Cp.prototype.InterpolantFactoryMethodLinear=void 0,Cp.prototype.InterpolantFactoryMethodSmooth=void 0;var wp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}};wp.prototype.ValueTypeName=`vector`;var Tp=class extends vi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Ti(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ep=class extends Tp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ti(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},em=new gr,tm=new I,nm=new I,rm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new gr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new F(1,1),this._viewportCount=1,this._viewports=[new dr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tm.setFromMatrixPosition(e.matrixWorld),t.position.copy(tm),nm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){em.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(em,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(em)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},im=new I,am=new bn,om=new I,sm=class extends vi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gr,this.projectionMatrix=new gr,this.projectionMatrixInverse=new gr,this.coordinateSystem=Tt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(im,am,om),om.x===1&&om.y===1&&om.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(im,am,om.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(im,am,om),om.x===1&&om.y===1&&om.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(im,am,om.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},cm=new I,lm=new F,um=new F,dm=class extends sm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=un*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ln*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return un*2*Math.atan(Math.tan(ln*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cm.x,cm.y).multiplyScalar(-e/cm.z),cm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cm.x,cm.y).multiplyScalar(-e/cm.z)}getViewSize(e,t){return this.getViewBounds(e,lm,um),t.subVectors(um,lm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ln*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fm=class extends rm{constructor(){super(new dm(90,1,.5,500)),this.isPointLightShadow=!0}},pm=class extends Tp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new fm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},mm=class extends sm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hm=class extends rm{constructor(){super(new mm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gm=class extends Tp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.shadow=new hm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_m=-90,vm=1,ym=class extends vi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dm(_m,vm,e,t);r.layers=this.layers,this.add(r);let i=new dm(_m,vm,e,t);i.layers=this.layers,this.add(i);let a=new dm(_m,vm,e,t);a.layers=this.layers,this.add(a);let o=new dm(_m,vm,e,t);o.layers=this.layers,this.add(o);let s=new dm(_m,vm,e,t);s.layers=this.layers,this.add(s);let c=new dm(_m,vm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bm=class extends dm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xm=RegExp(`[\\[\\]\\.:\\/]`,`g`),Sm=`[^\\[\\]\\.:\\/]`,Cm=`((?:WC+[\\/:])*)`.replace(`WC`,Sm),wm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Sm),Tm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Sm),Em=RegExp(`^`+Cm+`([^\\[\\]:\\/]+)?`+wm+Tm+`$`),eh=[`material`,`materials`,`bones`,`map`],th=[`__proto__`,`constructor`,`prototype`],nh=class{constructor(e,t,n){let r=n||rh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xm,``)}static parseTrackName(e){let t=Em.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);eh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){N(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(th.includes(r)||th.includes(n.objectIndex)||th.includes(i)||th.includes(a)){P(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){P(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){P(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){P(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){P(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){P(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){P(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){P(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){P(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){P(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){P(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){P(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rh.Composite=nh,rh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rh.prototype.GetterByBindingType=[rh.prototype._getValue_direct,rh.prototype._getValue_array,rh.prototype._getValue_arrayElement,rh.prototype._getValue_toArray],rh.prototype.SetterByBindingTypeAndVersioning=[[rh.prototype._setValue_direct,rh.prototype._setValue_direct_setNeedsUpdate,rh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rh.prototype._setValue_array,rh.prototype._setValue_array_setNeedsUpdate,rh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rh.prototype._setValue_arrayElement,rh.prototype._setValue_arrayElement_setNeedsUpdate,rh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rh.prototype._setValue_fromArray,rh.prototype._setValue_fromArray_setNeedsUpdate,rh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ih=new gr,ah=class{constructor(e,t,n=0,r=1/0){this.ray=new nc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ei,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):P(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ih.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ih),this}intersectObject(e,t=!0,n=[]){return sh(e,this,n,t),n.sort(oh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)sh(e[r],this,n,t);return n.sort(oh),n}};function oh(e,t){return e.distance-t.distance}function sh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)sh(r[e],t,n,!0)}}function ch(e,t,n,r){let i=function(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case T:return e*t;case D:case O:return e*t/i.components*i.byteLength;case re:case ie:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case E:case ae:return e*t*4/i.components*i.byteLength;case k:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:case de:return Math.max(e,16)*Math.max(t,8)/4;case A:case ue:return Math.max(e,8)*Math.max(t,8)/2;case fe:case pe:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case me:case _e:case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case it:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case at:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ot:case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*8;case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?N(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function lh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function uh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var dh={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},fh=class extends pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nu(5,5,5),i=new ep({name:`CubemapFromEquirect`,uniforms:bf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new R(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new ym(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ph=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ym(1,10,null),this._boxMesh=new R(new nu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mh(e,t,n){return new fh(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:bt,depthBuffer:n})}function hh(e,t,n){return new ep({name:e,uniforms:t,vertexShader:dh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gh(e){return hh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _h(e){return hh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vh=256,yh=256,bh=512,xh=class{constructor(e){this._cubeMapGenerator=new ph(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(hn(6/i),16),vh),o=Math.min(2*a,yh),s=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mh(a,!1,!1),n.texture.minFilter=l);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hn(n),yh),bh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},V={common:{diffuse:{value:new Ti(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Cn},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Cn}},envmap:{envMap:{value:null},envMapRotation:{value:new Cn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Cn},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ti(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ti(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0},uvTransform:{value:new Cn}},sprite:{diffuse:{value:new Ti(0xffffff)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Cn},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0}}},Sh={basic:{uniforms:xf([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:dh.meshbasic_vert,fragmentShader:dh.meshbasic_frag},lambert:{uniforms:xf([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new Ti(0)},envMapIntensity:{value:1}}]),vertexShader:dh.meshlambert_vert,fragmentShader:dh.meshlambert_frag},phong:{uniforms:xf([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new Ti(0)},specular:{value:new Ti(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dh.meshphong_vert,fragmentShader:dh.meshphong_frag},standard:{uniforms:xf([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new Ti(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dh.meshphysical_vert,fragmentShader:dh.meshphysical_frag},toon:{uniforms:xf([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new Ti(0)}}]),vertexShader:dh.meshtoon_vert,fragmentShader:dh.meshtoon_frag},matcap:{uniforms:xf([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:dh.meshmatcap_vert,fragmentShader:dh.meshmatcap_frag},points:{uniforms:xf([V.points,V.fog]),vertexShader:dh.points_vert,fragmentShader:dh.points_frag},dashed:{uniforms:xf([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dh.linedashed_vert,fragmentShader:dh.linedashed_frag},depth:{uniforms:xf([V.common,V.displacementmap]),vertexShader:dh.depth_vert,fragmentShader:dh.depth_frag},normal:{uniforms:xf([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:dh.meshnormal_vert,fragmentShader:dh.meshnormal_frag},sprite:{uniforms:xf([V.sprite,V.fog]),vertexShader:dh.sprite_vert,fragmentShader:dh.sprite_frag},background:{uniforms:{uvTransform:{value:new Cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dh.background_vert,fragmentShader:dh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Cn}},vertexShader:dh.backgroundCube_vert,fragmentShader:dh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dh.cube_vert,fragmentShader:dh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dh.equirect_vert,fragmentShader:dh.equirect_frag},distance:{uniforms:xf([V.common,V.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dh.distance_vert,fragmentShader:dh.distance_frag},shadow:{uniforms:xf([V.lights,V.fog,{color:{value:new Ti(0)},opacity:{value:1}}]),vertexShader:dh.shadow_vert,fragmentShader:dh.shadow_frag}};Sh.physical={uniforms:xf([Sh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Cn},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Cn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Cn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Cn},sheen:{value:0},sheenColor:{value:new Ti(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Cn},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Cn},attenuationDistance:{value:0},attenuationColor:{value:new Ti(0)},specularColor:{value:new Ti(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Cn},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Cn}}]),vertexShader:dh.meshphysical_vert,fragmentShader:dh.meshphysical_frag};var Ch={r:0,b:0,g:0},wh=new gr,Th=new Cn;Th.set(-1,0,0,0,1,0,0,0,1);function Eh(e,t,n,r,i,a){let o=new Ti(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new xh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Ch,Cf(e)),n.buffers.color.setClear(Ch.r,Ch.g,Ch.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new R(new nu(1,1,1),new ep({name:`BackgroundCubeMaterial`,uniforms:bf(Sh.backgroundCube.uniforms),vertexShader:Sh.backgroundCube.vertexShader,fragmentShader:Sh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Th),l.material.toneMapped=er.getTransfer(i.colorSpace)!==St,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new R(new z(2,2),new ep({name:`BackgroundMaterial`,uniforms:bf(Sh.background.uniforms),vertexShader:Sh.background.vertexShader,fragmentShader:Sh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=er.getTransfer(i.colorSpace)!==St,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function eg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function tg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ng(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(N(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&N(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&N(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function rg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new os,s=new Cn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ig=256,ag=3,og=20,sg=256,cg=16,lg=3,ug=new I,dg=new Ti,fg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ph(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ug}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(dg));let h=new ym(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ig,hn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ig:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mh(e,!1,!1),n=Math.log2(e)-ag;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sg}u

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
	`),this._integrationMaterial=hh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/cg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-lg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(sg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function pg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new fg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new fg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new fh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function mg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function hg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lo:co)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function gg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function _g(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:P(`WebGLInfo: Unknown draw mode:`,r)}}}}function vg(e,t,n){let r=new WeakMap,i=new dr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mr(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new F(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function yg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var bg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function xg(e,t,n,r,i,a){let o=new pr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new To;u.setAttribute(`position`,new uo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new uo([0,2,0,0,2,0],2));let d=new tp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new R(u,d),p=new mm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new pr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new pr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new El(t,n),a===!0&&(l.format=ne,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},er.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=bg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Sg=new ur,Cg=new El(1,1),wg=new eu(1),Tg=new mr,Eg=new e,e_=new wl,t_=[],n_=[],r_=new Float32Array(16),i_=new Float32Array(9),a_=new Float32Array(4);function o_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=t_[i];if(a===void 0&&(a=new Float32Array(i),t_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function s_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function c_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function l_(e,t){let n=n_[t];n===void 0&&(n=new Int32Array(t),n_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function u_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(s_(n,t))return;e.uniform2fv(this.addr,t),c_(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(s_(n,t))return;e.uniform3fv(this.addr,t),c_(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(s_(n,t))return;e.uniform4fv(this.addr,t),c_(n,t)}}function m_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(s_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),c_(n,t)}else{if(s_(n,r))return;a_.set(r),e.uniformMatrix2fv(this.addr,!1,a_),c_(n,r)}}function h_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(s_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),c_(n,t)}else{if(s_(n,r))return;i_.set(r),e.uniformMatrix3fv(this.addr,!1,i_),c_(n,r)}}function g_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(s_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),c_(n,t)}else{if(s_(n,r))return;r_.set(r),e.uniformMatrix4fv(this.addr,!1,r_),c_(n,r)}}function __(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(s_(n,t))return;e.uniform2iv(this.addr,t),c_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(s_(n,t))return;e.uniform3iv(this.addr,t),c_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(s_(n,t))return;e.uniform4iv(this.addr,t),c_(n,t)}}function x_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(s_(n,t))return;e.uniform2uiv(this.addr,t),c_(n,t)}}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(s_(n,t))return;e.uniform3uiv(this.addr,t),c_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(s_(n,t))return;e.uniform4uiv(this.addr,t),c_(n,t)}}function T_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function E_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?T_(Cg):Sg,n.setTexture2D(t||a,i)}function e1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Eg,i)}function t1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?T_(wg):e_,n.setTextureCube(t||a,i)}function n1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Tg,i)}function r1(e,t){e.uniform1fv(this.addr,t)}function i1(e,t){let n=o_(t,this.size,2);e.uniform2fv(this.addr,n)}function a1(e,t){let n=o_(t,this.size,3);e.uniform3fv(this.addr,n)}function o1(e,t){let n=o_(t,this.size,4);e.uniform4fv(this.addr,n)}function s1(e,t){let n=o_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function c1(e,t){let n=o_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function l1(e,t){let n=o_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function u1(e,t){e.uniform1iv(this.addr,t)}function d1(e,t){e.uniform2iv(this.addr,t)}function f1(e,t){e.uniform3iv(this.addr,t)}function p1(e,t){e.uniform4iv(this.addr,t)}function m1(e,t){e.uniform1uiv(this.addr,t)}function h1(e,t){e.uniform2uiv(this.addr,t)}function g1(e,t){e.uniform3uiv(this.addr,t)}function _1(e,t){e.uniform4uiv(this.addr,t)}function v1(e,t,n){let r=this.cache,i=t.length,a=l_(n,i),o;s_(r,a)||(e.uniform1iv(this.addr,a),c_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?T_(Cg):Sg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function y1(e,t,n){let r=this.cache,i=t.length,a=l_(n,i);s_(r,a)||(e.uniform1iv(this.addr,a),c_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Eg,a[e])}function b1(e,t,n){let r=this.cache,i=t.length,a=l_(n,i),o;s_(r,a)||(e.uniform1iv(this.addr,a),c_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?T_(wg):e_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function x1(e,t,n){let r=this.cache,i=t.length,a=l_(n,i);s_(r,a)||(e.uniform1iv(this.addr,a),c_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Tg,a[e])}var S1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return u_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return h_;case 35676:return g_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return b_;case 5125:return x_;case 36294:return S_;case 36295:return C_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return n1}}(t.type)}},C1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return r1;case 35664:return i1;case 35665:return a1;case 35666:return o1;case 35674:return s1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return h1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return x1}}(t.type)}},w1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},T1=/(\w+)(\])?(\[|\.)?/g;function E1(e,t){e.seq.push(t),e.map[t.id]=t}function e0(e,t,n){let r=e.name,i=r.length;for(T1.lastIndex=0;;){let a=T1.exec(r),o=T1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){E1(n,l===void 0?new S1(s,e,t):new C1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new w1(s),E1(n,e)),n=e}}}var t0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);e0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function n0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var r0=37297,i0=0,a0=new Cn;function o0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var s0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},c0=new I;function l0(e){return e!==``}function u0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function d0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function p0(e){return e.replace(f0,m0)}function m0(e,t){let n=dh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return p0(n)}var h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(e){return e.replace(h0,_0)}function _0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function v0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var y0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},b0={302:`ENVMAP_MODE_REFRACTION`},x0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function S0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return y0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:b0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:x0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(l0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l0).join(`
`)).length>0&&(g+=`
`)):(h=[v0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(l0).join(`
`),g=[v0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:dh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=s0[t];return n===void 0?(N(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,dh.colorspace_pars_fragment,function(e,t){let n=function(e){er._getMatrix(a0,er.workingColorSpace,e);let t=`mat3( ${a0.elements.map(e=>e.toFixed(4))} )`;switch(er.getTransfer(e)){case xt:return[t,`LinearTransferOETF`];case St:return[t,`sRGBTransferOETF`];default:return N(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(er.getLuminanceCoefficients(c0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${c0.x.toFixed(4)}, ${c0.y.toFixed(4)}, ${c0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(l0).join(`
`)),o=p0(o),o=u0(o,n),o=d0(o,n),s=p0(s),s=u0(s,n),s=d0(s,n),o=g0(o),s=g0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=n0(i,i.VERTEX_SHADER,v),x=n0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=o0(i,b,`vertex`),n=o0(i,x,`fragment`);P(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):N(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new t0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,r0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=i0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var C0=0,w0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new T0(e),t.set(e,n)),n}},T0=class{constructor(e){this.id=C0++,this.code=e,this.usedTimes=0}};function E0(e,t,n,r,i,a){let o=new ei,s=new w0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&N(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,ee=0,E,te,ne,D;if(v.morphAttributes.position!==void 0&&(ee=1),v.morphAttributes.normal!==void 0&&(ee=2),v.morphAttributes.color!==void 0&&(ee=3),S){let e=Sh[S];E=e.vertexShader,te=e.fragmentShader}else{E=i.vertexShader,te=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ne=e.id,D=t.id}let O=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),ie=m.isInstancedMesh===!0,ae=m.isBatchedMesh===!0,k=!!i.map,oe=!!i.matcap,se=!!x,ce=se&&x.isPMREMTexture===!0,A=!!i.aoMap,le=!!i.lightMap,ue=!!i.bumpMap&&i.wireframe===!1,de=!!i.normalMap,fe=!!i.displacementMap,pe=!!i.emissiveMap,me=!!i.metalnessMap,he=!!i.roughnessMap,ge=i.anisotropy>0,_e=i.clearcoat>0,ve=i.diffuseRoughness>0,ye=i.dispersion>0,be=i.retroreflectivity>0,xe=i.iridescence>0,Se=i.sheen>0,Ce=i.transmission>0,we=ge&&!!i.anisotropyMap,Te=_e&&!!i.clearcoatMap,Ee=_e&&!!i.clearcoatNormalMap,et=_e&&!!i.clearcoatRoughnessMap,tt=ve&&!!i.diffuseRoughnessMap,nt=xe&&!!i.iridescenceMap,rt=xe&&!!i.iridescenceThicknessMap,it=Se&&!!i.sheenColorMap,at=Se&&!!i.sheenRoughnessMap,ot=!!i.specularMap,st=!!i.specularColorMap,ct=!!i.specularIntensityMap,lt=Ce&&!!i.transmissionMap,ut=Ce&&!!i.thicknessMap,dt=!!i.gradientMap,ft=!!i.alphaMap,pt=i.alphaTest>0,mt=!!i.alphaHash,j=!!i.extensions,ht=0;i.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ht=e.toneMapping);let gt=ce?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,_t={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:te,defines:i.defines,customVertexShaderID:ne,customFragmentShaderID:D,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ae,batchingColor:ae&&m._colorsTexture!==null,instancing:ie,instancingColor:ie&&m.instanceColor!==null,instancingMorph:ie&&m.morphTexture!==null,outputColorSpace:O===null?e.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:er.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:k,matcap:oe,envMap:se,envMapMode:se&&x.mapping,envMapPMREM:ce,envMapMaxLod:ce?gt.length-1:null,envMapSize:ce?gt[0].width:null,aoMap:A,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:fe,emissiveMap:pe,normalMapObjectSpace:de&&i.normalMapType===1,normalMapTangentSpace:de&&i.normalMapType===0,packedNormalMap:de&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:we,clearcoat:_e,clearcoatMap:Te,clearcoatNormalMap:Ee,clearcoatRoughnessMap:et,diffuseRoughness:ve,diffuseRoughnessMap:tt,dispersion:ye,retroreflection:be,iridescence:xe,iridescenceMap:nt,iridescenceThicknessMap:rt,sheen:Se,sheenColorMap:it,sheenRoughnessMap:at,specularMap:ot,specularColorMap:st,specularIntensityMap:ct,transmission:Ce,transmissionMap:lt,thicknessMap:ut,gradientMap:dt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ft,alphaTest:pt,alphaHash:mt,combine:i.combine,mapUv:k&&p(i.map.channel),aoMapUv:A&&p(i.aoMap.channel),lightMapUv:le&&p(i.lightMap.channel),bumpMapUv:ue&&p(i.bumpMap.channel),normalMapUv:de&&p(i.normalMap.channel),displacementMapUv:fe&&p(i.displacementMap.channel),emissiveMapUv:pe&&p(i.emissiveMap.channel),metalnessMapUv:me&&p(i.metalnessMap.channel),roughnessMapUv:he&&p(i.roughnessMap.channel),anisotropyMapUv:we&&p(i.anisotropyMap.channel),clearcoatMapUv:Te&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:it&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(i.sheenRoughnessMap.channel),specularMapUv:ot&&p(i.specularMap.channel),specularColorMapUv:st&&p(i.specularColorMap.channel),specularIntensityMapUv:ct&&p(i.specularIntensityMap.channel),transmissionMapUv:lt&&p(i.transmissionMap.channel),thicknessMapUv:ut&&p(i.thicknessMap.channel),alphaMapUv:ft&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(de||ge),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(k||ft),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&de===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:ee,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:k&&i.map.isVideoTexture===!0&&er.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&i.emissiveMap.isVideoTexture===!0&&er.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:j&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(j&&i.extensions.multiDraw===!0||ae)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Sh[t];n=wf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new S0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ev(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function tv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||tv),r.length>1&&r.sort(t||nv),i.length>1&&i.sort(t||nv)}}}function iv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new rv,e.set(t,[i])):n>=r.length?(i=new rv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function av(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new Ti};break;case`SpotLight`:n={position:new I,direction:new I,color:new Ti,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new Ti,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new Ti,groundColor:new Ti};break;case`RectAreaLight`:n={color:new Ti,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}var ov=0;function sv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function cv(e){let t=new av,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,a=new gr,o=new gr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(sv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ov++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function lv(e){let t=new cv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function uv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new lv(e),t.set(n,[a])):r>=i.length?(a=new lv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`,pv=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],mv=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],hv=new gr,gv=new I,_v=new I;function vv(e,t,n){let r=new cl,i=new F,a=new F,s=new dr,c=new rp,u=new ip,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ep({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new To;g.setAttribute(`position`,new so(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new R(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(N(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){N(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){N(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new pr(i.x,i.y,{format:re,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new El(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=te,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new fh(i.x),p.map.depthTexture=new eu(i.x,_)):(p.map=new pr(i.x,i.y),p.map.depthTexture=new El(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=te,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),gv.setFromMatrixPosition(d.matrixWorld),e.position.copy(gv),_v.copy(e.position),_v.add(pv[t]),e.up.copy(mv[t]),e.lookAt(_v),e.updateMatrixWorld(),n.makeTranslation(-gv.x,-gv.y,-gv.z),hv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(hv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new pr(i.x,i.y,{format:re,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ee)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function ee(e){e.target.removeEventListener(`dispose`,ee);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function yv(e,t){let n=new function(){let t=!1,n=new dr,r=null,i=new dr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=an[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Ti(0,0,0),S=0,C=!1,w=null,T=null,ee=null,E=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),D=O>=2):(O=parseFloat(/^WebGL (\d)/.exec(re)[1]),D=O>=1);let ie=null,ae={},k=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new dr().fromArray(k),ce=new dr().fromArray(oe);function A(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=A(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=A(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=A(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=A(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ue(e.DEPTH_TEST),r.setFunc(3),he(!1),ge(1),ue(e.CULL_FACE),me(0);function ue(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function de(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(de(e.BLEND),p=!1);else if(p===!1&&(ue(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:P(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:P(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:P(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:P(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(fe[n],fe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function he(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ge(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function _e(t,n,i){t?(ue(e.POLYGON_OFFSET_FILL),(E!==n||te!==i)&&(E=n,te=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):de(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ue,disable:de,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:me,setMaterial:function(t,a){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let o=t.side===1;a&&(o=!o),he(o),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:he,setCullFace:ge,setLineWidth:function(t){t!==ee&&(D&&e.lineWidth(t),ee=t)},setPolygonOffset:_e,setScissorTest:function(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ne-1),ie!==t&&(e.activeTexture(t),ie=t)},bindTexture:function(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+ne-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},scissor:function(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))},viewport:function(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ie=null,ae={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Ti(0,0,0),S=0,C=!1,w=null,T=null,ee=null,E=null,te=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function bv(e,t,n,r,f,p,m){let h=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,g=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),_=new F,v=new WeakMap,y=new Set,b,x=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):Et(`canvas`)}function ee(e,t,n){let r=1,i=tt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=T(n,a));let o=t?T(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),N(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&N(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function te(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];N(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||N(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xt:er.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,N(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ie(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ae(e){let t=new WeakRef(e);r.get(e).__ref=t,S.add(t),C.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function oe(e){ce(e.target)}function se(e){A(e.target)}function ce(e){e.removeEventListener(`dispose`,oe),k(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=x.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&le(e),Object.keys(i).length===0&&x.delete(n)}r.remove(e)}(e),e.isVideoTexture&&v.delete(e),e.isHTMLTexture&&y.delete(e)}function A(t){t.removeEventListener(`dispose`,se),k(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ce(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),m.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function le(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=x.get(i);delete a[n.__cacheKey],m.memory.textures--}let ue=0;function de(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=m.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)N(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)N(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=_e(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=er.getPrimaries(er.workingColorSpace),r=i.colorSpace===``?null:er.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!d?m[e]=ee(i.image[e],!0,f.maxCubemapSize):m[e]=d?i.image[e].image:i.image[e],m[e]=et(i,m[e]);let h=m[0],g=p.convert(i.format,i.colorSpace),_=p.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=ie(i,h),C;if(ge(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=re(i.format===ne,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=tt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(i)&&i.mipmapsAutoUpdate===!0&&te(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let pe={[Su]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},me={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,i){let a=i.magFilter,c=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((a!==1003||c!==1003&&c!==1004)&&rn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),a=o,c=c!==1003&&c!==1006&&i.mipmaps.length>0?s:o),e.texParameteri(n,e.TEXTURE_WRAP_S,pe[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,pe[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,pe[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[a]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[c]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,f.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,oe),ae(n));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},m.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=_e(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=er.getPrimaries(er.workingColorSpace),r=i.colorSpace===``?null:er.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=ee(i.image,!1,f.maxTextureSize);r=et(i,r);let u=p.convert(i.format,i.colorSpace),d=p.convert(i.type),m=O(i.internalFormat,u,d,i.normalized,i.colorSpace,i.isVideoTexture);ge(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,b=c.dataReady,x=ie(i,r);if(i.isDepthTexture)m=re(i.format===ne,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,d,null));else if(i.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,d,h.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,u,d)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,d,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(b){if(i.layerUpdates.size>0){let r=ch(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,u,d,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,d,h.data):u===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=ch(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,d,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,u,d,r.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,u,d,r.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,u,d,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),y.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=tt(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,m,u,d,h);i.generateMipmaps=!1}else if(_){if(v){let t=tt(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,r)}else n.texImage2D(e.TEXTURE_2D,0,m,u,d,r);E(i)&&i.mipmapsAutoUpdate===!0&&te(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function be(t,i,a,o,s,c){let l=p.convert(a.format,a.colorSpace),u=p.convert(a.type),d=O(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),m=r.get(a);if(m.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ee(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,m.__webglTexture,0,Te(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,m.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=p.convert(a.format,a.colorSpace),s=p.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);Ee(n)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?fe(i.depthTexture,0):de(i.depthTexture,0);let l=s.__webglTexture,u=Te(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ee(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Ee(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(f.maxSamples,e.samples)}function Ee(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function et(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(er.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&N(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):P(`WebGLTextures: Unsupported texture color space:`,n)),t}function tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(_.width=e.naturalWidth||e.width,_.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(_.width=e.displayWidth,_.height=e.displayHeight):(_.width=e.width,_.height=e.height),_}this.allocateTextureUnit=function(){let e=ue;return e>=f.maxTextures&&N(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+f.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=de,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=fe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,se),ae(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,m.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),m.memory.textures++)}if(t.samples>0&&Ee(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=p.convert(r.format,r.colorSpace),o=p.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ge(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?te(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ge(l,o),be(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),E(o)&&te(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ge(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?te(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),te(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),g===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&g){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):ce(t))}S.clear(),y.clear()}}function xv(e,t){return{convert:function(n,r=``){let i,a=er.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,wv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ep({vertexShader:Sv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new R(new z(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tv=class extends on{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new wv,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new F,ee=null,D=null,O=new dm;O.viewport=new dr;let re=new dm;re.viewport=new dr;let ie=[O,re],ae=new bm,k=null,oe=null;function se(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ce(){r.removeEventListener(`select`,se),r.removeEventListener(`selectstart`,se),r.removeEventListener(`selectend`,se),r.removeEventListener(`squeeze`,se),r.removeEventListener(`squeezestart`,se),r.removeEventListener(`squeezeend`,se),r.removeEventListener(`end`,ce),r.removeEventListener(`inputsourceschange`,A);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}k=null,oe=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}function A(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new bi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new bi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new bi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,se),r.addEventListener(`selectstart`,se),r.addEventListener(`selectend`,se),r.addEventListener(`squeeze`,se),r.addEventListener(`squeezestart`,se),r.addEventListener(`squeezeend`,se),r.addEventListener(`end`,ce),r.addEventListener(`inputsourceschange`,A),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ne:te,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new pr(d.textureWidth,d.textureHeight,{format:E,type:f,depthTexture:new El(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new pr(p.framebufferWidth,p.framebufferHeight,{format:E,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),ae.near=re.near=O.near=t,ae.far=re.far=O.far=n,(k!==ae.near||oe!==ae.far)&&(r.updateRenderState({depthNear:ae.near,depthFar:ae.far}),k=ae.near,oe=ae.far),ae.layers.mask=e.layers.mask|6,O.layers.mask=ae.layers.mask&-5,re.layers.mask=ae.layers.mask&-3;let i=e.parent,a=ae.cameras;le(ae,i);for(let e=0;e<a.length;e++)le(a[e],i);ae.projectionMatrix.copy(O.projectionMatrix),ae.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=un*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,ae,i)},this.getCamera=function(){return ae},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(ae)},this.getCameraTexture=function(e){return v[e]};let ue=null,de=new lh;de.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==ae.cameras.length&&(ae.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=ie[n];o===void 0&&(o=new dm,o.layers.enable(n),o.viewport=new dr,ie[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(ae.matrix.copy(o.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale)),i===!0&&ae.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tu,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},Ev=new gr,ey=new Cn;ey.set(-1,0,0,0,1,0,0,0,1);function ty(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ey),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ny(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?N(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):N(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),iy=null,ay=class{constructor(e={}){let{canvas:t=function(){let e=Et(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:v=f}=e;this.isWebGLRenderer=!0;let C;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);C=n.getContextAttributes().alpha}else C=o;let w=v,T=new Set([ae,ie,O]),ee=new Set([f,_,h,S,b,x]),E=new Uint32Array(4),te=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,k=null,oe=[],se=[],ce=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,le=!1,ue=null,de=null,fe=null,pe=null;this._outputColorSpace=yt;let me=0,he=0,ge=null,_e=-1,ve=null,ye=new dr,be=new dr,xe=null,Se=new Ti(0),Ce=0,we=t.width,Te=t.height,Ee=1,et=null,tt=null,nt=new dr(0,0,we,Te),rt=new dr(0,0,we,Te),it=!1,at=new cl,ot=new ul,st=!1,ct=!1,lt=new gr,ut=new I,dt=new dr,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function mt(){return ge===null?Ee:1}let j=n;function ht(e,n){return t.getContext(e,n)}let gt,_t,M,vt,bt,xt,St,Ct,wt,en,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn;try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,vn,!1),t.addEventListener(`webglcontextrestored`,yn,!1),t.addEventListener(`webglcontextcreationerror`,F,!1),j===null){let t=`webgl2`;if((j=ht(t,e))===null)throw ht(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gn()}catch(e){throw t.removeEventListener(`webglcontextlost`,vn,!1),t.removeEventListener(`webglcontextrestored`,yn,!1),t.removeEventListener(`webglcontextcreationerror`,F,!1),P(`WebGLRenderer: `+e.message),e}function gn(){gt=new mg(j),gt.init(),pn=new xv(j,gt),_t=new ng(j,gt,e,pn),M=new yv(j,gt),_t.reversedDepthBuffer&&g&&M.buffers.depth.setReversed(!0),de=j.createFramebuffer(),fe=j.createFramebuffer(),pe=j.createFramebuffer(),vt=new _g(j),bt=new ev,xt=new bv(j,gt,M,bt,_t,pn,vt),St=new pg(A),Ct=new uh(j),mn=new eg(j,Ct),wt=new hg(j,Ct,vt,mn),en=new yg(j,wt,Ct,mn,vt),un=new vg(j,_t,xt),sn=new rg(bt),nn=new E0(A,St,gt,_t,mn,sn),rn=new ty(A,bt),an=new iv,on=new uv(gt),ln=new Eh(A,St,M,en,C,c),cn=new vv(A,en,_t),hn=new ny(j,vt,_t,M),dn=new tg(j,gt,vt),fn=new gg(j,gt,vt),vt.programs=nn.programs,A.capabilities=_t,A.extensions=gt,A.properties=bt,A.renderLists=an,A.shadowMap=cn,A.state=M,A.info=vt}w!==1009&&(ce=new xg(w,t.width,t.height,s,r,a));let _n=new Tv(A,j);function vn(e){e.preventDefault(),tn(`WebGLRenderer: Context Lost.`),le=!0}function yn(){tn(`WebGLRenderer: Context Restored.`),le=!1;let e=vt.autoReset,t=cn.enabled,n=cn.autoUpdate,r=cn.needsUpdate,i=cn.type;gn(),vt.autoReset=e,cn.enabled=t,cn.autoUpdate=n,cn.needsUpdate=r,cn.type=i}function F(e){P(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function bn(e){let t=e.target;t.removeEventListener(`dispose`,bn),function(e){(function(e){let t=bt.get(e).programs;t!==void 0&&(t.forEach(function(e){nn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&nn.releaseShaderCache(e)})(e),bt.remove(e)}(t)}function xn(e,t,n,r){ue!==null&&e.isNodeMaterial&&ue.setObject(r,e),st===!0&&sn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,or(e,t,r),e.side=0,e.needsUpdate=!0,or(e,t,r),e.side=2):or(e,t,r)}this.xr=_n,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let e=gt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=gt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(e){e!==void 0&&e!==Ee&&(Ee=e,this.setSize(we,Te,!1))},this.getSize=function(e){return e.set(we,Te)},this.setSize=function(e,n,r=!0){_n.isPresenting?N(`WebGLRenderer: Can't change size while VR device is presenting.`):(we=e,Te=n,t.width=Math.floor(e*Ee),t.height=Math.floor(n*Ee),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ce!==null&&ce.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(we*Ee,Te*Ee).floor()},this.setDrawingBufferSize=function(e,n,r){we=e,Te=n,Ee=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ce!==null&&ce.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(w===1009)P(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){N(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ce.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ye)},this.getViewport=function(e){return e.copy(nt)},this.setViewport=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),M.viewport(ye.copy(nt).multiplyScalar(mt()).round())},this.getScissor=function(e){return e.copy(rt)},this.setScissor=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),M.scissor(be.copy(rt).multiplyScalar(mt()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(e){M.setScissorTest(it=e)},this.setOpaqueSort=function(e){et=e},this.setTransparentSort=function(e){tt=e},this.getClearColor=function(e){return e.copy(ln.getClearColor())},this.setClearColor=function(){ln.setClearColor(...arguments)},this.getClearAlpha=function(){return ln.getClearAlpha()},this.setClearAlpha=function(){ln.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ge!==null){let t=ge.texture.format;e=T.has(t)}if(e){let e=ge.texture.type,t=ee.has(e),n=ln.getClearColor(),r=ln.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,j.clearBufferuiv(j.COLOR,0,E)):(te[0]=i,te[1]=a,te[2]=o,te[3]=r,j.clearBufferiv(j.COLOR,0,te))}else r|=j.COLOR_BUFFER_BIT}t&&(r|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&j.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ue=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vn,!1),t.removeEventListener(`webglcontextrestored`,yn,!1),t.removeEventListener(`webglcontextcreationerror`,F,!1),ce!==null&&ce.dispose(),ln.dispose(),an.dispose(),on.dispose(),xt.dispose(),bt.dispose(),St.dispose(),en.dispose(),wt.dispose(),mn.dispose(),hn.dispose(),nn.dispose(),_n.dispose(),_n.removeEventListener(`sessionstart`,Cn),_n.removeEventListener(`sessionend`,wn),Tn.stop()},this.renderBufferDirect=function(e,t,n,r,a,o){t===null&&(t=ft);let s=a.isMesh&&a.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,a){t.isScene!==!0&&(t=ft),xt.resetTextureUnits();let o=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ge===null?A.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:er.workingColorSpace,u=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,d=St.get(r.envMap||s,u),f=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(_=A.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,b=v===void 0?0:v.length,x=bt.get(r),S=k.state.lights;if(st===!0&&(ct===!0||e!==ve)){let t=e===ve&&r.id===_e;sn.setState(r,e,t)}let C=!1,w=!1;r.version===x.__version?x.needsLights&&x.lightsStateVersion!==S.state.version||a.isBatchedMesh&&x.batching===!1||!a.isBatchedMesh&&x.batching===!0||a.isBatchedMesh&&x.batchingColor===!0&&a._colorsTexture===null||a.isBatchedMesh&&x.batchingColor===!1&&a._colorsTexture!==null||a.isInstancedMesh&&x.instancing===!1||!a.isInstancedMesh&&x.instancing===!0||a.isSkinnedMesh&&x.skinning===!1||!a.isSkinnedMesh&&x.skinning===!0||a.isInstancedMesh&&x.instancingColor===!0&&a.instanceColor===null||a.isInstancedMesh&&x.instancingColor===!1&&a.instanceColor!==null||a.isInstancedMesh&&x.instancingMorph===!0&&a.morphTexture===null||a.isInstancedMesh&&x.instancingMorph===!1&&a.morphTexture!==null?C=!0:x.envMap===d?r.fog===!0&&x.fog!==o||x.numClippingPlanes!==void 0&&(x.numClippingPlanes!==sn.numPlanes||x.numIntersection!==sn.numIntersection)?C=!0:x.vertexAlphas===f&&x.vertexTangents===p&&x.morphTargets===m&&x.morphNormals===h&&x.morphColors===g&&x.morphTargetsCount===b&&x.numLightProbeGrids===ar(k.state.lightProbeGridArray)?(x.outputColorSpace!==c||x.toneMapping!==_)&&(w=!0):C=!0:C=!0:(C=!0,x.__version=r.version);let T=x.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=bt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=or(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,a,c,_):or(r,t,a),ue&&r.isNodeMaterial&&ue.onUpdateProgram(r,T,x));let ee=!1,E=!1,te=!1,D=T.getUniforms(),O=x.uniforms;if(M.useProgram(T.program)&&(te=E=ee=!0),r.id!==_e&&(_e=r.id,E=!0),ee||ve!==e){M.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(j,`projectionMatrix`,e.projectionMatrix),D.setValue(j,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(j,ut.setFromMatrixPosition(e.matrixWorld)),_t.logarithmicDepthBuffer&&D.setValue(j,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(j,`isOrthographic`,e.isOrthographicCamera===!0),ve!==e&&(ve=e,te=E=!0)}if(x.needsLights&&(S.state.sunShadowMap.length>0&&D.setValue(j,`sunShadowMap`,S.state.sunShadowMap,xt),S.state.directionalShadowMap.length>0&&D.setValue(j,`directionalShadowMap`,S.state.directionalShadowMap,xt),S.state.spotShadowMap.length>0&&D.setValue(j,`spotShadowMap`,S.state.spotShadowMap,xt),S.state.pointShadowMap.length>0&&D.setValue(j,`pointShadowMap`,S.state.pointShadowMap,xt)),a.isSkinnedMesh){D.setOptional(j,a,`bindMatrix`),D.setOptional(j,a,`bindMatrixInverse`);let e=a.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(j,`boneTexture`,e.boneTexture,xt))}a.isBatchedMesh&&(D.setOptional(j,a,`batchingTexture`),D.setValue(j,`batchingTexture`,a._matricesTexture,xt),D.setOptional(j,a,`batchingIdTexture`),D.setValue(j,`batchingIdTexture`,a._indirectTexture,xt),D.setOptional(j,a,`batchingColorTexture`),a._colorsTexture!==null&&D.setValue(j,`batchingColorTexture`,a._colorsTexture,xt));let ie=n.morphAttributes;if((ie.position!==void 0||ie.normal!==void 0||ie.color!==void 0)&&un.update(a,n,T),(E||x.receiveShadow!==a.receiveShadow)&&(x.receiveShadow=a.receiveShadow,D.setValue(j,`receiveShadow`,a.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=(iy===null&&(iy=new Sc(ry,16,16,re,y),iy.name=`DFG_LUT`,iy.minFilter=l,iy.magFilter=l,iy.wrapS=i,iy.wrapT=i,iy.generateMipmaps=!1,iy.needsUpdate=!0),iy)),E){if(D.setValue(j,`toneMappingExposure`,A.toneMappingExposure),x.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(O,te),o&&r.fog===!0&&rn.refreshFogUniforms(O,o),rn.refreshMaterialUniforms(O,r,Ee,Te,k.state.transmissionRenderTarget[e.id]),x.needsLights&&x.numLightProbeGrids>0){let e=ne,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}t0.upload(j,sr(x),O,xt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(t0.upload(j,sr(x),O,xt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(j,`center`,a.center),D.setValue(j,`modelViewMatrix`,a.modelViewMatrix),D.setValue(j,`normalMatrix`,a.normalMatrix),D.setValue(j,`modelMatrix`,a.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];hn.update(n,T),hn.bind(n,T)}}return T}(e,t,n,r,a);M.setMaterial(r,s);let u=n.index,d=1;if(r.wireframe===!0){if((u=wt.getWireframeAttribute(n))===void 0)return;d=2}let f=n.drawRange,p=n.attributes.position,m=f.start*d,h=(f.start+f.count)*d;o!==null&&(m=Math.max(m,o.start*d),h=Math.min(h,(o.start+o.count)*d)),u===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,u.count));let g=h-m;if(g<0||g===1/0)return;mn.setup(a,r,c,n,u);let _,v=dn;if(u!==null&&(_=Ct.get(u),(v=fn).setIndex(_)),a.isMesh)r.wireframe===!0?(M.setLineWidth(r.wireframeLinewidth*mt()),v.setMode(j.LINES)):v.setMode(j.TRIANGLES);else if(a.isLine){let e=r.linewidth;e===void 0&&(e=1),M.setLineWidth(e*mt()),a.isLineSegments?v.setMode(j.LINES):a.isLineLoop?v.setMode(j.LINE_LOOP):v.setMode(j.LINE_STRIP)}else a.isPoints?v.setMode(j.POINTS):a.isSprite&&v.setMode(j.TRIANGLES);if(a.isBatchedMesh){if(gt.get(`WEBGL_multi_draw`))v.renderMultiDraw(a._multiDrawStarts,a._multiDrawCounts,a._multiDrawCount);else{let e=a._multiDrawStarts,t=a._multiDrawCounts,n=a._multiDrawCount,i=u?Ct.get(u).bytesPerElement:1,o=bt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(j,`_gl_DrawID`,r),v.render(e[r]/i,t[r])}}else if(a.isInstancedMesh)v.renderInstances(m,g,a.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),ue!==null&&ue.renderStart(e,t,n),k=on.get(n),k.init(t),se.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ue!==null&&ue.updateLights(k.state.lightsArray),ct=this.localClippingEnabled,(st=sn.init(this.clippingPlanes,ct))===!0&&sn.setGlobalState(this.clippingPlanes,t),ue!==null&&cn.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xn(o,n,t,e),r.add(o)}else xn(i,n,t,e),r.add(i)}}),k=se.pop(),ue!==null&&ue.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=bt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}gt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Sn=null;function Cn(){Tn.stop()}function wn(){Tn.start()}let Tn=new lh;function En(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&dt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(lt);let i=en.update(e),a=e.material;a.visible&&D.push(e,i,a,n,dt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=en.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),dt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),dt.copy(e.boundingSphere.center)),dt.applyMatrix4(e.matrixWorld).applyMatrix4(lt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,dt.z,s,t)}}else a.visible&&D.push(e,i,a,n,dt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)En(i[e],t,n,r)}function tr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),st===!0&&sn.setGlobalState(A.clippingPlanes,n),r&&M.viewport(ye.copy(r)),i.length>0&&rr(i,t,n),a.length>0&&rr(a,t,n),o.length>0&&rr(o,t,n),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function nr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=gt.has(`EXT_color_buffer_half_float`)||gt.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new pr(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,_t.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:er.workingColorSpace})}let i=k.state.transmissionRenderTarget[r.id],o=r.viewport||ye;i.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(i),A.getClearColor(Se),(Ce=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),pt&&ln.render(n);let u=A.toneMapping;A.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),st===!0&&sn.setGlobalState(A.clippingPlanes,r),rr(e,n,r),xt.updateMultisampleRenderTarget(i),xt.updateRenderTargetMipmap(i),gt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ir(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(xt.updateMultisampleRenderTarget(i),xt.updateRenderTargetMipmap(i))}A.setRenderTarget(s,c,l),A.setClearColor(Se,Ce),p!==void 0&&(r.viewport=p),A.toneMapping=u}function rr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ir(o,t,n,s,l,c)}}function ir(e,t,n,r,i,a){ue!==null&&i.isNodeMaterial&&ue.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function ar(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function or(e,t,n){t.isScene!==!0&&(t=ft);let r=bt.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=nn.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=nn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=St.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,bn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return cr(e,s),d}else s.uniforms=nn.getUniforms(e),ue!==null&&e.isNodeMaterial&&ue.build(e,n,s),e.onBeforeCompile(s,A),d=nn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=sn.uniform),cr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ar(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function sr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=t0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function cr(e,t){let n=bt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function lr(e){let t=bt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=_t.textureFormatReadable(e.format),t.__typeReadable=_t.textureTypeReadable(e.type)),t}Tn.setAnimationLoop(function(e){Sn&&Sn(e)}),typeof self<`u`&&Tn.setContext(self),this.setAnimationLoop=function(e){Sn=e,_n.setAnimationLoop(e),e===null?Tn.stop():Tn.start()},_n.addEventListener(`sessionstart`,Cn),_n.addEventListener(`sessionend`,wn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){P(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(le===!0)return;ue!==null&&ue.renderStart(e,t);let n=_n.enabled===!0&&_n.isPresenting===!0,r=ce!==null&&(ge===null||n)&&ce.begin(A,ge);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_n.enabled===!0&&_n.isPresenting===!0&&(ce===null||ce.isCompositing()===!1)&&(_n.cameraAutoUpdate===!0&&_n.updateCamera(t),t=_n.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,ge),k=on.get(e,se.length),k.init(t),k.state.textureUnits=xt.getTextureUnits(),se.push(k),lt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ot.setFromArrayCamera(t):at.setFromProjectionMatrix(lt,Tt,t.reversedDepth),ct=this.localClippingEnabled,st=sn.init(this.clippingPlanes,ct),D=an.get(e,oe.length),D.init(),oe.push(D),this.info.render.frame++,_n.enabled===!0&&_n.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&En(e,t,-1/0,A.sortObjects)}En(e,t,0,A.sortObjects),D.finish(),ue!==null&&ue.updateLights(k.state.lightsArray),A.sortObjects===!0&&D.sort(et,tt),(pt=_n.enabled===!1||_n.isPresenting===!1||_n.hasDepthSensing()===!1)&&ln.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),st===!0&&sn.beginShadows();let i=k.state.shadowsArray;if(cn.render(i,e,t),st===!0&&sn.endShadows(),(r&&ce.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nr(n,r,e,i[t]);pt&&ln.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tr(D,e,n,n.viewport)}}else r.length>0&&nr(n,r,e,t),pt&&ln.render(e),tr(D,e,t)}ge!==null&&he===0&&(xt.updateMultisampleRenderTarget(ge),xt.updateRenderTargetMipmap(ge)),r&&ce.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),mn.resetDefaultState(),_e=-1,ve=null,se.pop(),se.length>0?(k=se[se.length-1],xt.setTextureUnits(k.state.textureUnits),st===!0&&sn.setGlobalState(A.clippingPlanes,k.state.camera)):k=null,oe.pop(),D=oe.length>0?oe[oe.length-1]:null,ue!==null&&ue.renderEnd()},this.getActiveCubeFace=function(){return me},this.getActiveMipmapLevel=function(){return he},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(e,t,n){let r=bt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),bt.get(e.texture).__webglTexture=t,bt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=bt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ge=e,me=t,he=n;let r=null,i=!1,a=!1;if(e){let o=bt.get(e);if(o.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(j.FRAMEBUFFER,o.__webglFramebuffer),ye.copy(e.viewport),be.copy(e.scissor),xe=e.scissorTest,M.viewport(ye),M.scissor(be),M.setScissorTest(xe),_e=-1;return}if(o.__webglFramebuffer===void 0)xt.setupRenderTarget(e);else if(o.__hasExternalTextures)xt.rebindTextures(e,bt.get(e.texture).__webglTexture,bt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&bt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);xt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=bt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&xt.useMultisampledRTT(e)===!1?bt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ye.copy(e.viewport),be.copy(e.scissor),xe=e.scissorTest}else ye.copy(nt).multiplyScalar(Ee).round(),be.copy(rt).multiplyScalar(Ee).round(),xe=it;if(n!==0&&(r=de),M.bindFramebuffer(j.FRAMEBUFFER,r)&&M.drawBuffers(e,r),M.viewport(ye),M.scissor(be),M.setScissorTest(xe),i){let r=bt.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=bt.get(e.textures[r]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=bt.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,t.__webglTexture,n)}_e=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=bt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=M.getBoundFramebuffer(j.READ_FRAMEBUFFER);M.bindFramebuffer(j.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let u=lr(o);if(u.__formatReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&j.readPixels(t,n,r,i,pn.convert(c),pn.convert(l),a)}finally{M.bindFramebuffer(j.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=bt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=M.getBoundFramebuffer(j.READ_FRAMEBUFFER);M.bindFramebuffer(j.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let f=lr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,p),j.bufferData(j.PIXEL_PACK_BUFFER,a.byteLength,j.STREAM_READ),j.readPixels(t,n,r,i,pn.convert(u),pn.convert(d),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),M.bindFramebuffer(j.READ_FRAMEBUFFER,o);let m=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(j,m,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,p),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,a),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(p),j.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;xt.setTexture2D(e,0),M.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,n,0,0,o,s,i,a),M.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pn.convert(t.format),_=pn.convert(t.type),v;t.isData3DTexture?(xt.setTexture3D(t,0),v=j.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(xt.setTexture2DArray(t,0),v=j.TEXTURE_2D_ARRAY):(xt.setTexture2D(t,0),v=j.TEXTURE_2D),M.activeTexture(j.TEXTURE0),M.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,t.flipY),M.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),M.pixelStorei(j.UNPACK_ALIGNMENT,t.unpackAlignment);let y=M.getParameter(j.UNPACK_ROW_LENGTH),b=M.getParameter(j.UNPACK_IMAGE_HEIGHT),x=M.getParameter(j.UNPACK_SKIP_PIXELS),S=M.getParameter(j.UNPACK_SKIP_ROWS),C=M.getParameter(j.UNPACK_SKIP_IMAGES);M.pixelStorei(j.UNPACK_ROW_LENGTH,h.width),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,h.height),M.pixelStorei(j.UNPACK_SKIP_PIXELS,l),M.pixelStorei(j.UNPACK_SKIP_ROWS,u),M.pixelStorei(j.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=bt.get(e),r=bt.get(t),h=bt.get(n.__renderTarget),g=bt.get(r.__renderTarget);M.bindFramebuffer(j.READ_FRAMEBUFFER,h.__webglFramebuffer),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,bt.get(e).__webglTexture,i,d+n),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,bt.get(t).__webglTexture,a,m+n)),j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.DEPTH_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||bt.has(e)){let n=bt.get(e),r=bt.get(t);M.bindFramebuffer(j.READ_FRAMEBUFFER,fe),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,pe);for(let e=0;e<c;e++)w?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,n.__webglTexture,i),T?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,r.__webglTexture,a),i===0?T?j.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):j.copyTexSubImage2D(v,a,f,p,l,u,o,s):j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.COLOR_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?j.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h);M.pixelStorei(j.UNPACK_ROW_LENGTH,y),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,b),M.pixelStorei(j.UNPACK_SKIP_PIXELS,x),M.pixelStorei(j.UNPACK_SKIP_ROWS,S),M.pixelStorei(j.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&j.generateMipmap(v),M.unbindTexture()},this.initRenderTarget=function(e){bt.get(e).__webglFramebuffer===void 0&&xt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?xt.setTextureCube(e,0):e.isData3DTexture?xt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?xt.setTexture2DArray(e,0):xt.setTexture2D(e,0),M.unbindTexture()},this.resetState=function(){me=0,he=0,ge=null,M.reset(),mn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=er._getDrawingBufferColorSpace(e),t.unpackColorSpace=er._getUnpackColorSpace()}};function oy(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function sy(e,t,n=!1){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`,{willReadFrequently:n});if(!i)throw Error(`2D canvas unavailable`);return[r,i]}var cy=`'Arial Black', 'Helvetica Neue', Impact, system-ui, sans-serif`;function ly(e,t,n,r,i,a,o=2){e.fillStyle=a;for(let a=0;a<i;a++)e.fillRect(r()*t,r()*n,.5+r()*o,.5+r()*o)}function uy(e,t,n,r,i,a){let o=e.createRadialGradient(t,n,0,t,n,r);o.addColorStop(0,i),o.addColorStop(.55,i),o.addColorStop(1,`${i}00`),e.globalAlpha=a,e.fillStyle=o,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill(),e.globalAlpha=1}function dy(e,t,n,r,i,a,o=2){e.strokeStyle=a,e.lineWidth=o,e.beginPath(),e.moveTo(t,n);let s=r()*Math.PI*2;for(let a=0;a<i;a++)s+=(r()-.5)*1.3,t+=Math.cos(s)*14,n+=Math.sin(s)*14,e.lineTo(t,n);e.stroke()}function fy(e,t,n,r,i,a,o){e.fillStyle=i,e.fillRect(0,0,t,n),e.strokeStyle=a;for(let i=0;i<o;i++){let a=r()*n,o=1+r()*4;e.globalAlpha=.12+r()*.3,e.lineWidth=.6+r()*1.6,e.beginPath();for(let n=0;n<=t;n+=16)e.lineTo(n,a+Math.sin(n*.012+i)*o);e.stroke()}e.globalAlpha=1}var py=(e,t,n,r)=>{e.fillStyle=`#9c9080`,e.fillRect(0,0,t,n);for(let i=0;i<16;i++)uy(e,r()*t,r()*n,30+r()*80,r()>.5?`#8a7e6e`:`#a5998a`,.45);for(let i=0;i<6;i++)e.save(),e.translate(r()*t,r()*n),e.rotate(r()*3),e.fillStyle=`#a89f92`,e.fillRect(-26,-9,40+r()*30,12+r()*14),e.restore();for(let i=0;i<3;i++)dy(e,r()*t,r()*n,r,8,`#5f564a`,1.4);ly(e,t,n,r,700,`rgba(70,58,44,.25)`)},my=(e,t,n,r)=>{e.fillStyle=`#8fa79a`,e.fillRect(0,0,t,n);for(let i=0;i<10;i++)uy(e,r()*t,r()*n,50+r()*90,r()>.5?`#97afa2`:`#879f92`,.35);ly(e,t,n,r,500,`rgba(255,255,255,.12)`)},hy=(e,t,n,r)=>{e.fillStyle=`#a3a19a`,e.fillRect(0,0,t,n),ly(e,t,n,r,1400,`rgba(95,92,84,.22)`),e.fillStyle=`#918f87`,e.fillRect(0,0,t,14),e.fillRect(0,n-14,t,14),e.fillStyle=`#7d7b73`,e.textAlign=`center`,e.save(),e.translate(t/2,n*.34),e.scale(.5,1),e.font=`900 34px ${cy}`,e.fillText(`BOBS GYPSUM  ½"`,0,0),e.font=`700 19px ${cy}`,e.fillText(`THIS SIDE OUT (PROBABLY)`,0,34),e.restore()},gy={rotten(e,t,n,r){e.fillStyle=`#b9a987`,e.fillRect(0,0,t,n);for(let i=0;i<14;i++)uy(e,r()*t,r()*n,26+r()*70,r()>.45?`#6d5c38`:`#50583a`,.4);for(let i=0;i<90;i++)uy(e,r()*t,r()*n,3+r()*9,`#2e3624`,.6);for(let i=0;i<6;i++){let i=r()*t,a=r()*n;e.beginPath();for(let t=0;t<9;t++){let n=t/9*Math.PI*2,o=14+r()*26;e.lineTo(i+Math.cos(n)*o,a+Math.sin(n)*o)}e.closePath(),e.fillStyle=`#3a3226`,e.fill(),e.strokeStyle=`#e4d9bd`,e.lineWidth=3,e.stroke()}for(let i=0;i<8;i++)dy(e,r()*t,r()*n,r,12,`#3d3324`,2)},wood(e,t,n,r){fy(e,t,n,r,`#d6a868`,`#8a5b2a`,60);for(let i=0;i<4;i++)uy(e,r()*t,r()*n,9,`#7a4a20`,.7)},stud(e,t,n,r){fy(e,t,n,r,`#e2bd84`,`#a87840`,44),uy(e,t*.3,n*.6,8,`#93602c`,.7)},treated(e,t,n,r){fy(e,t,n,r,`#c99a5a`,`#7c5a2c`,60);for(let i=0;i<3;i++)uy(e,r()*t,r()*n,8,`#6f4a22`,.7)},rottenWood(e,t,n,r){fy(e,t,n,r,`#766a58`,`#2f281e`,80);for(let i=0;i<12;i++)uy(e,r()*t,r()*n,10+r()*26,r()>.5?`#39402a`:`#241d15`,.55);for(let i=0;i<6;i++)dy(e,r()*t,r()*n,r,10,`#17120c`,3)},oldCabinet(e,t,n,r){fy(e,t,n,r,`#8a5a34`,`#3f2412`,70);for(let i=0;i<6;i++)uy(e,r()*t,r()*n,16+r()*28,`#3c2817`,.4);for(let i=0;i<4;i++)dy(e,r()*t,r()*n,r,9,`#241207`,2.5)},cabinet(e,t,n,r){e.fillStyle=`#eef0ec`,e.fillRect(0,0,t,n),ly(e,t,n,r,300,`rgba(120,120,110,.12)`)},counter(e,t,n,r){e.fillStyle=`#4a4d50`,e.fillRect(0,0,t,n),ly(e,t,n,r,2200,`#8d9296`,2),ly(e,t,n,r,900,`#1e2022`,3),ly(e,t,n,r,300,`#dfe3e6`,2)},floor(e,t,n,r){let i=n/8;for(let n=0;n<8;n++){let a=-r()*200;for(;a<t;){let t=170+r()*150,o=.86+r()*.22;e.fillStyle=r()>.95?`#7b6f68`:`rgb(${Math.round(178*o)},${Math.round(134*o)},${Math.round(92*o)})`,e.fillRect(a,n*i,t,i),e.globalAlpha=.18,e.strokeStyle=`#4c2f16`;for(let o=0;o<6;o++){let o=n*i+r()*i;e.beginPath(),e.moveTo(a,o),e.lineTo(a+t,o+(r()-.5)*6),e.stroke()}e.globalAlpha=1,e.fillStyle=`rgba(50,28,12,.6)`,e.fillRect(a+t-1.5,n*i,1.5,i),a+=t}e.fillStyle=`rgba(50,28,12,.6)`,e.fillRect(0,n*i,t,1.5)}},ceiling(e,t,n,r){e.fillStyle=`#e9e5da`,e.fillRect(0,0,t,n),ly(e,t,n,r,2600,`rgba(150,143,125,.4)`,3),ly(e,t,n,r,1800,`rgba(255,255,255,.7)`,3),uy(e,t*.7,n*.3,60,`#b99a5e`,.35),uy(e,t*.7,n*.3,38,`#efe7d3`,.5)},siding(e,t,n){let r=n/8;for(let n=0;n<8;n++){let i=e.createLinearGradient(0,n*r,0,(n+1)*r);i.addColorStop(0,`#8fa9ae`),i.addColorStop(.1,`#bcd0d2`),i.addColorStop(.9,`#a9c0c3`),i.addColorStop(1,`#5f787d`),e.fillStyle=i,e.fillRect(0,n*r,t,r)}},grass(e,t,n,r){e.fillStyle=`#5e9a3c`,e.fillRect(0,0,t,n);for(let i=0;i<26;i++)uy(e,r()*t,r()*n,20+r()*60,r()>.6?`#87a044`:`#4a8433`,.35);for(let i=0;i<2600;i++){e.strokeStyle=[`#4b8a30`,`#76b34a`,`#8fc45a`,`#3f7629`][Math.floor(r()*4)];let i=r()*t,a=r()*n;e.beginPath(),e.moveTo(i,a),e.lineTo(i+(r()-.5)*5,a-3-r()*5),e.stroke()}},concrete(e,t,n,r){e.fillStyle=`#b5b2ab`,e.fillRect(0,0,t,n),ly(e,t,n,r,2600,`rgba(90,88,82,.3)`),ly(e,t,n,r,1200,`rgba(255,255,255,.3)`),dy(e,t*.2,n*.4,r,22,`#77746c`,1.6),dy(e,t*.7,n*.7,r,14,`#77746c`,1.2)},fence(e,t,n,r){for(let i=0;i<6;i++){e.save(),e.beginPath(),e.rect(i*t/6,0,t/6,n),e.clip(),e.fillStyle=[`#a8794a`,`#b58553`,`#9a6c40`,`#ae8050`][Math.floor(r()*4)],e.fillRect(0,0,t,n),e.globalAlpha=.25,e.strokeStyle=`#5b3a1b`;for(let a=0;a<7;a++){let a=i*t/6+r()*t/6;e.beginPath(),e.moveTo(a,0),e.lineTo(a+(r()-.5)*8,n),e.stroke()}e.globalAlpha=1,e.fillStyle=`#4a2f17`,e.fillRect(i*t/6,0,3,n),e.restore()}},plaid(e,t,n){e.fillStyle=`#c4202b`,e.fillRect(0,0,t,n);let r=t/4;e.fillStyle=`rgba(14,10,12,.62)`;for(let i=0;i<4;i+=2)e.fillRect(i*r,0,r,n),e.fillRect(0,i*r,t,r);e.fillStyle=`rgba(245,225,205,.35)`;for(let i=0;i<2;i++)e.fillRect((i*2+1.46)*r,0,r*.08,n),e.fillRect(0,(i*2+1.46)*r,t,r*.08)},denim(e,t,n,r){e.fillStyle=`#2d4468`,e.fillRect(0,0,t,n),e.lineWidth=1;for(let i=-n;i<t;i+=4)e.strokeStyle=r()>.5?`rgba(130,160,205,.28)`:`rgba(10,18,38,.28)`,e.beginPath(),e.moveTo(i,0),e.lineTo(i+n,n),e.stroke();uy(e,t/2,n*.35,t*.3,`#5e7ba6`,.35)},tattoo(e,t,n){e.fillStyle=`#e2ab85`,e.fillRect(0,0,t,n),e.strokeStyle=e.fillStyle=`#26414f`,e.lineCap=`round`;for(let n of[0,t/2]){e.lineWidth=6;let r=n+t*.25;e.beginPath(),e.arc(r,46,10,0,Math.PI*2),e.moveTo(r,56),e.lineTo(r,128),e.moveTo(r-20,72),e.lineTo(r+20,72),e.moveTo(r-32,100),e.quadraticCurveTo(r-24,128,r,130),e.quadraticCurveTo(r+24,128,r+32,100),e.stroke(),e.font=`900 22px ${cy}`,e.textAlign=`center`,e.fillText(`PLUMB`,r,168),e.fillText(`LEVEL`,r,190),e.lineWidth=5;for(let r of[208,220])e.beginPath(),e.moveTo(n+6,r),e.lineTo(n+t/2-6,r),e.stroke();e.beginPath();for(let r=0;r<=8;r++)e.lineTo(n+r*t/16,r%2?236:248);e.stroke()}},insulation(e,t,n,r){e.fillStyle=`#f0a0b4`,e.fillRect(0,0,t,n);for(let i=0;i<60;i++)uy(e,r()*t,r()*n,10+r()*24,r()>.5?`#f9c5d0`:`#d97f98`,.5);ly(e,t,n,r,500,`rgba(255,255,255,.6)`,3)},thinset(e,t,n,r){e.fillStyle=`#8f9190`,e.fillRect(0,0,t,n);for(let r=0;r<n;r+=16)e.fillStyle=`#b2b5b3`,e.fillRect(0,r+2,t,6),e.fillStyle=`#626564`,e.fillRect(0,r+10,t,5);ly(e,t,n,r,300,`rgba(255,255,255,.35)`,3)},tile(e,t,n,r){e.fillStyle=`#f6f8f7`,e.fillRect(0,0,t,n);let i=e.createLinearGradient(0,0,t,n);i.addColorStop(0,`rgba(255,255,255,.9)`),i.addColorStop(1,`rgba(176,196,200,.55)`),e.fillStyle=i,e.fillRect(0,0,t,n),ly(e,t,n,r,40,`rgba(120,140,150,.2)`)},tileOdd1(e,t,n){e.fillStyle=`#2f7f86`,e.fillRect(0,0,t,n),e.fillStyle=`#e9c46a`;for(let[r,i]of[[0,0],[t,0],[0,n],[t,n],[t/2,n/2]])e.beginPath(),e.moveTo(r,i-n*.34),e.lineTo(r+t*.26,i),e.lineTo(r,i+n*.34),e.lineTo(r-t*.26,i),e.fill();e.strokeStyle=`#fff`,e.lineWidth=5,e.strokeRect(5,5,t-10,n-10)},tileOdd2(e,t,n){e.fillStyle=`#f3e6cf`,e.fillRect(0,0,t,n),e.fillStyle=`#c8553d`;for(let r=0;r<4;r++)for(let i=0;i<4;i++)(r+i)%2&&e.fillRect(r*t/4,i*n/4,t/4,n/4)},crackedTile(e,t,n,r){e.fillStyle=`#6d6353`,e.fillRect(0,0,t,n);for(let i=0;i<5;i++)for(let a=0;a<3;a++)e.fillStyle=[`#c9b98d`,`#bfae80`,`#d2c49c`,`#a99a72`][Math.floor(r()*4)],e.fillRect(i*t/5+3,a*n/3+3,t/5-6,n/3-6);for(let i=0;i<9;i++)dy(e,r()*t,r()*n,r,12,`#3a3124`,2.5);for(let i=0;i<5;i++)uy(e,r()*t,r()*n,12+r()*20,`#4b4a2a`,.45)},hole(e,t,n,r){let i=t/2,a=n/2,o=(t,n,o)=>{e.fillStyle=o,e.beginPath();for(let o=0;o<17;o++){let s=o/17*Math.PI*2,c=t*(1-n*r());e.lineTo(i+Math.cos(s)*c,a+Math.sin(s)*c)}e.fill()};for(let t=0;t<6;t++)dy(e,i,a,r,7,`rgba(70,60,48,.8)`,2);o(t*.38,.35,`#efeae0`),o(t*.31,.35,`#14100d`)},bucket(e,t,n){e.fillStyle=`#f47b16`,e.fillRect(0,0,t,n);for(let r of[0,t/2])e.save(),e.translate(r+t/4,n*.5),e.rotate(-.12),e.fillStyle=`#fff`,e.fillRect(-t*.2,-n*.27,t*.4,n*.54),e.fillStyle=`#f47b16`,e.textAlign=`center`,e.font=`900 ${n*.24}px ${cy}`,e.fillText(`BOBS`,0,-n*.02),e.font=`900 ${n*.19}px ${cy}`,e.fillText(`DEPOT`,0,n*.18),e.restore()},dust(e,t){let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,255,.95)`),n.addColorStop(.45,`rgba(255,255,255,.42)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)},sky(e,t,n,r){let i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`#2f8fe0`),i.addColorStop(.4,`#8fd0f5`),i.addColorStop(.52,`#e2f4f7`),i.addColorStop(1,`#dcebd8`),e.fillStyle=i,e.fillRect(0,0,t,n);for(let i=0;i<9;i++){let a=(i+r()*.6)*(t/9),o=n*(.26+r()*.16);for(let t=0;t<8;t++)uy(e,a+(r()-.5)*90,o+(r()-.5)*16,12+r()*20,`#ffffff`,.55)}}},_y={floor:[1024,1024],sky:[2048,1024],tile:[128,128],tileOdd1:[128,128],tileOdd2:[128,128],bucket:[512,192],dust:[128,128]},vy=new Map;function yy(e){let t=new Tl(e);return t.colorSpace=yt,t.anisotropy=8,t}function H(e,t=1,n=1){let r=`${e}|${t}|${n}`,i=vy.get(r),a;if(i)return i;if(t===1&&n===1){let[t,n]=_y[e]??[256,256],[r,i]=sy(t,n);gy[e](i,t,n,oy(e.length*977+e.charCodeAt(0)*31)),a=yy(r)}else(a=H(e).clone()).repeat.set(t,n),a.needsUpdate=!0;return a.wrapS=a.wrapT=Su,vy.set(r,a),a}function by(e,t={}){let{bg:n=`#fff8d6`,fg:r=`#1a1a1a`,w:i=512,h:a=256,border:o,size:s}=t,c=`sign|${e.join(`/`)}|${n}|${r}|${i}x${a}`,l=vy.get(c);if(l)return l;let[u,d]=sy(i,a);d.fillStyle=n,d.fillRect(0,0,i,a),o&&(d.strokeStyle=o,d.lineWidth=Math.max(6,a*.05),d.strokeRect(a*.05,a*.05,i-a*.1,a-a*.1)),d.fillStyle=r,d.textAlign=`center`,d.textBaseline=`middle`;let f=s??a/e.length*.72;d.font=`900 ${f}px ${cy}`;let p=Math.max(...e.map(e=>d.measureText(e).width));p>i*.86&&(f*=i*.86/p),d.font=`900 ${f}px ${cy}`,e.forEach((t,n)=>d.fillText(t,i/2,a/2+(n-(e.length-1)/2)*f*1.15));let m=yy(u);return vy.set(c,m),m}var xy=new I;function Sy(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;xy.copy(t),xy[r]=0,xy.normalize();let l=.5*o/(o+s),u=1-xy.angleTo(e)/c;return Math.sign(xy[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Cy=class e extends nu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new I,c=new I,l=new I(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new I,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Sy(m,c,`z`,`y`,i,n),f[a+1]=1-Sy(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Sy(m,c,`z`,`y`,i,n),f[a+1]=1-Sy(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Sy(m,c,`x`,`z`,i,e),f[a+1]=Sy(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Sy(m,c,`x`,`z`,i,e),f[a+1]=1-Sy(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Sy(m,c,`x`,`y`,i,e),f[a+1]=1-Sy(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Sy(m,c,`x`,`y`,i,e),f[a+1]=1-Sy(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},wy=`#b5f500`,Ty=`#22262a`,Ey=`#d3121f`,e2=`#17181b`,U=(e,t=.6,n=0,r={})=>new B({color:e,roughness:t,metalness:n,...r}),t2=U(wy,.38,0,{emissive:`#4d6a00`,emissiveIntensity:.35}),n2=U(Ey,.36,0,{emissive:`#5c0208`,emissiveIntensity:.3}),W={lime:t2,char:U(Ty,.72),rubber:U(`#33383d`,.9),steel:U(`#c6ccd2`,.28,.85),darkSteel:U(`#62686e`,.4,.8),white:U(`#f5f5f0`,.6)};function G(e,t,n,r,i){let a=new R(new Cy(e,t,n,3,Math.min(r,e/2.01,t/2.01,n/2.01)),i);return a.castShadow=!0,a}function K(e,t,n,r,i=20){let a=new R(new au(e,t,n,i),r);return a.castShadow=!0,a}function q(e,t,n,r,i=0,a=0,o=0){return e.position.set(t,n,r),e.rotation.set(i,a,o),e}var r2=`ryo`,i2=()=>r2===`teamred`?`TEAM RED`:`RYO-BRO`,a2=()=>r2===`teamred`?`#ffffff`:wy;function o2(e,t,n,r,i,a,o,s=!0){let c=new B({map:by([i2()],{bg:s?r2===`teamred`?e2:Ty:a2(),fg:s?a2():Ty,w:512,h:128}),roughness:.5});for(let t of[1,-1]){let s=new R(new z(n,r),c);e.add(q(s,i+t*o,a,0,0,t*Math.PI/2,0))}}var s2=.86,c2=`#4dff5a`;function l2(e=`ryo`){let t=r2;r2=e,W.lime=e===`teamred`?n2:t2;try{return u2()}finally{r2=t,W.lime=t2}}function u2(){let e=new L;e.add(q(G(.082,.05,.125,.01,W.char),0,-.03,0)),e.add(q(G(.086,.014,.129,.005,W.lime),0,-.012,0)),e.add(q(G(.056,.02,.08,.006,W.rubber),0,.006,0));let t=new R(new z(.1,.026),new B({map:by([r2===`teamred`?`RED-18`:`18V ONE+`],{bg:r2===`teamred`?e2:Ty,fg:a2(),w:512,h:128}),roughness:.5})),n=t.clone();e.add(q(t,.0415,-.036,0,0,Math.PI/2,0),q(n,-.0415,-.036,0,0,-Math.PI/2,0));let r=[];for(let t=0;t<4;t++){let n=U(`#123016`,.4,0,{emissive:c2,emissiveIntensity:1.6});r.push(n),e.add(q(G(.012,.014,.006,.002,n),-.0255+t*.017,-.036,.063))}return{group:e,setLevel(e){let t=Math.ceil(e*4-.001);r.forEach((e,n)=>{e.emissiveIntensity=n<t?1.6:0,e.emissive.set(t<=1?`#ff4a2a`:c2)})}}}function d2(e){e.add(q(G(.044,.13,.052,.016,W.char),0,0,.006,-.16)),e.add(q(G(.047,.07,.022,.01,W.lime),0,.004,.034,-.16)),e.add(q(G(.016,.034,.018,.005,W.lime),0,.034,-.03));let t=u2();return e.add(q(t.group,0,-.078,.004)),t.setLevel}function f2(e,t){e.add(q(G(.074,.082,t,.028,W.lime),0,.094,-.005)),e.add(q(G(.078,.03,t*.72,.01,W.char),0,.066,.005));let n=K(.034,.036,.022,W.char);e.add(q(n,0,.094,t/2,Math.PI/2));for(let n=0;n<4;n++)for(let r of[-1,1])e.add(q(G(.004,.024,.005,.001,W.char),r*.037,.106,t/2-.02-n*.011));o2(e,`RYO-BRO`,t*.62,.026,0,.1,.0378)}function p2(e,t=`ryo`){let n=r2;r2=t,W.lime=t===`teamred`?n2:t2;try{return m2(e)}finally{r2=n,W.lime=t2}}function m2(e){let t=new L,n=null,r=`z`,i=()=>{},a=()=>{};switch(e){case`impact`:{i=d2(t),f2(t,.155);let e=K(.022,.036,.05,W.char);t.add(q(e,0,.094,-.105,-Math.PI/2));let r=new L;r.position.set(0,.094,-.14),r.add(q(K(.014,.017,.03,W.darkSteel,6),0,0,0,Math.PI/2)),r.add(q(K(.0055,.0055,.07,W.steel,6),0,0,-.045,Math.PI/2)),r.add(q(K(.002,.0055,.014,W.lime,4),0,0,-.086,-Math.PI/2)),t.add(r),n=r;break}case`cabinet`:{i=d2(t),f2(t,.17),t.add(q(K(.031,.031,.03,W.char),0,.094,-.105,Math.PI/2));let e=new L;e.position.set(0,.094,-.145),e.add(q(K(.013,.028,.055,W.char,10),0,0,0,-Math.PI/2));for(let t=0;t<3;t++)e.add(q(G(.004,.06,.05,.001,W.rubber),0,0,.002,0,0,t*Math.PI/3));e.add(q(K(.004,.004,.09,W.steel,8),0,0,-.065,Math.PI/2)),t.add(e),t.add(q(G(.016,.02,.13,.004,W.lime),0,.146,0)),t.add(q(K(.006,.006,.024,U(`#d8ff5a`,.2,0,{emissive:`#8dc000`,emissiveIntensity:.6})),0,.157,0,Math.PI/2)),n=e;break}case`demo`:{let e=u2();i=e.setLevel,t.add(q(e.group,0,-.155,0)),t.add(q(K(.021,.023,.17,W.char),0,-.06,0));for(let e=0;e<4;e++)t.add(q(K(.0245,.0245,.008,W.lime),0,-.12+e*.035,0));t.add(q(G(.066,.17,.076,.022,W.lime),0,.105,0)),t.add(q(G(.07,.05,.08,.012,W.char),0,.045,0)),o2(t,`RYO-BRO`,.062,.034,0,.12,.0338),t.add(q(K(.013,.015,.2,W.darkSteel,8),0,.285,0)),t.add(q(G(.056,.056,.1,.008,W.steel),0,.4,-.045)),t.add(q(K(.036,.036,.024,W.steel),0,.4,-.105,Math.PI/2));for(let e of[-1,1])t.add(q(G(.017,.022,.09,.004,W.steel),e*.016,.405,.045,.35,e*.14)),t.add(q(G(.014,.014,.05,.003,W.steel),e*.021,.378,.1,.85,e*.14));break}case`caulk`:{i=d2(t),t.add(q(G(.066,.07,.1,.02,W.lime),0,.092,.01)),t.add(q(G(.07,.024,.08,.008,W.char),0,.064,.01)),o2(t,`RYO-BRO`,.08,.024,0,.1,.0338),t.add(q(G(.066,.01,.25,.004,W.char),0,.064,-.15)),t.add(q(G(.076,.076,.012,.012,W.lime),0,.098,-.272));let e=K(.028,.028,.215,new B({map:by([`BOBS`,`CAULK`,`FIXES IT ALL`],{bg:`#f7f7f2`,fg:`#e2661a`,w:512,h:256}),roughness:.5}));t.add(q(e,0,.1,-.157,-Math.PI/2,0,0)),t.add(q(K(.004,.015,.09,W.white,12),0,.1,-.32,-Math.PI/2)),t.add(q(K(.005,.005,.08,W.steel,8),0,.104,.085,Math.PI/2));break}case`paint`:{let e=U(`#f5f1e6`,1);a=t=>e.color.set(t),t.add(q(K(.017,.014,.15,W.lime),0,-.02,0)),t.add(q(K(.0185,.0185,.03,W.char),0,.04,0)),t.add(q(K(.0145,.012,.03,W.char),0,-.1,0)),t.add(q(K(.004,.004,.13,W.steel,8),0,.12,0)),t.add(q(K(.004,.004,.15,W.steel,8),.072,.185,0,0,0,Math.PI/2)),t.add(q(K(.004,.004,.09,W.steel,8),.145,.225,0));let i=new L;i.position.set(0,.27,0);let o=K(.036,.036,.25,e,18);o.rotation.z=Math.PI/2,i.add(o);for(let e of[-.128,.128])i.add(q(K(.024,.024,.008,W.char),e,0,0,0,0,Math.PI/2));t.add(i),n=i,r=`x`;break}case`tile`:{t.add(q(K(.016,.018,.13,W.lime),0,.01,0,Math.PI/2)),t.add(q(G(.012,.04,.014,.003,W.darkSteel),0,.03,-.075)),t.add(q(G(.12,.006,.24,.002,W.steel),0,.052,-.05));for(let e=0;e<9;e++)t.add(q(G(.007,.012,.007,.001,W.steel),-.056+e*.014,.052,-.172));t.add(q(G(.1,.016,.12,.007,new B({map:H(`thinset`),roughness:1})),0,.062,-.09));let e=G(.17,.13,.012,.004,new B({map:H(`tile`),roughness:.15}));t.add(q(e,-.16,.1,-.06,-.15,.35,.06));break}case`sheet`:{let e=G(.86,.5,.016,.004,U(`#bdbbb3`,.95)),n=new R(new z(.4,.13),new B({map:by([`BOBS GYPSUM ½"`,`THIS SIDE OUT (PROBABLY)`],{bg:`#bdbbb3`,fg:`#6b6a64`,w:512,h:160})})),r=G(.866,.03,.02,.003,W.lime),i=new L;i.add(e,q(n,0,.08,.009),q(r,0,.25,0)),t.add(q(i,-.2,.16,-.05,-.12,.3,.04));break}case`carpentry`:i=d2(t),f2(t,.2),t.add(q(G(.06,.12,.07,.014,W.lime),0,.08,-.115)),t.add(q(G(.034,.05,.04,.006,W.darkSteel),0,.01,-.125)),t.add(q(G(.02,.026,.024,.004,W.steel),0,-.025,-.125)),t.add(q(G(.03,.036,.2,.006,W.char),0,-.02,-.055,.32)),t.add(q(G(.032,.012,.19,.003,W.lime),0,-.036,-.052,.32));break;case`stud`:{let e=new L;e.add(G(s2,.089,.042,.006,new B({map:H(`stud`),color:`#ffe3b0`,roughness:.9})));let n=U(`#8a5a2c`,.95);for(let[t,r,i]of[[.026,1,.94],[.004,1,.98],[-.023,1,.9],[.02,-1,.96],[-.014,-1,.92]])e.add(q(G(s2*i,.0022,.001,4e-4,n),0,t,r*.0212));for(let[t,r,i]of[[-.24,.012,.011],[.17,-.02,.008]]){let a=q(K(i,i,.001,n,14),t,r,.0214,Math.PI/2);a.scale.x=1.6,e.add(a)}let r=U(`#f0cf96`,.95);for(let t of[-1,1]){let i=new L;i.add(G(.085,.038,.002,8e-4,r));for(let e of[.012,.022,.032])i.add(q(new R(new _f(e,e+.0025,24,1,0,Math.PI),n),0,-.018,.0013));e.add(q(i,t*s2/2,0,0,0,t*Math.PI/2,Math.PI/2))}let i=new B({map:by([`2x4 STUD-ISH`,`STRAIGHT WHEN BOUGHT`],{bg:`#e9c88f`,fg:`#7a3b1c`,w:512,h:128}),roughness:.95});e.add(q(new R(new z(.2,.05),i),.02,0,.0222)),e.add(q(G(.05,.091,.044,.006,W.lime),-.39,0,0)),t.add(q(e,-.32,.03,-.02,0,.12,.1));break}case`mudpan`:{t.add(q(K(.0165,.013,.12,W.lime),0,0,.01,Math.PI/2)),t.add(q(K(.0175,.0165,.02,W.char),0,0,.075,Math.PI/2)),t.add(q(K(.009,.013,.034,W.darkSteel),0,0,-.066,-Math.PI/2));let e=new ld;e.moveTo(-.016,0),e.lineTo(.016,0),e.lineTo(.078,.095),e.lineTo(.078,.118),e.lineTo(-.078,.118),e.lineTo(-.078,.095),e.closePath();let n=new R(new mf(e,{depth:.002,bevelEnabled:!1}),W.steel);t.add(q(n,0,0,-.078,-Math.PI/2+.08));let r=U(`#f3efe2`,.85),i=q(G(.13,.016,.03,.008,r),0,.012,-.176,.08);t.add(i,q(G(.05,.014,.03,.007,r),-.03,.015,-.155,.08,.4));let a=new L,o=U(`#aeb5bb`,.35,.75);a.add(q(G(.29,.004,.075,.002,W.steel),0,-.035,0));for(let e of[-1,1])a.add(q(G(.32,.08,.004,.0015,e>0?W.steel:o),0,.003,e*.047,e*.24)),a.add(q(G(.004,.078,.095,.0015,W.steel),e*.153,.003,0,0,0,e*-.2)),a.add(q(G(.33,.007,.007,.003,W.darkSteel),0,.042,e*.0565)),a.add(q(G(.007,.007,.115,.003,W.darkSteel),e*.162,.042,0));a.add(q(G(.302,.04,.09,.012,r),0,.008,0));for(let[e,t,n]of[[-.08,.008,.036],[.01,-.01,.042],[.09,.006,.032]]){let i=q(new R(new vf(n,14,10),r),e,.026,t);i.scale.set(1.3,.45,.85),a.add(i)}a.add(q(G(.18,.026,.002,.001,W.lime),0,.006,.051,.24)),t.add(q(a,-.32,-.02,-.06,.28,.3,.04));break}case`shovel`:{let e=U(`#c99a5b`,.7);t.add(q(K(.0155,.0155,.92,e),0,0,-.2,Math.PI/2)),t.add(q(K(.0195,.0195,.15,W.lime),0,0,0,Math.PI/2));for(let e of[-.08,.08])t.add(q(K(.0215,.0215,.012,W.char),0,0,e,Math.PI/2));t.add(q(K(.0205,.0205,.045,W.lime),0,0,-.5,Math.PI/2));for(let e of[-1,1])t.add(q(K(.008,.008,.075,W.char,10),e*.026,0,.285,Math.PI/2,0,e*.62));t.add(q(K(.013,.013,.115,W.lime),0,0,.318,0,0,Math.PI/2)),t.add(q(K(.022,.017,.13,W.darkSteel),0,0,-.68,-Math.PI/2));let n=new ld;n.moveTo(-.095,0),n.lineTo(.095,0),n.lineTo(.1,.13),n.quadraticCurveTo(.085,.22,0,.275),n.quadraticCurveTo(-.085,.22,-.1,.13),n.closePath();let r=new L;r.add(q(new R(new mf(n,{depth:.004,bevelEnabled:!1}),W.steel),0,0,0,-Math.PI/2));for(let e of[-1,1])r.add(q(G(.082,.012,.014,.004,W.darkSteel),e*.056,.004,0));r.add(q(G(.026,.014,.16,.006,W.darkSteel),0,.005,-.07));let i=U(`#5d4026`,1);for(let[e,t,n]of[[.01,-.19,.05],[-.04,-.15,.032],[.045,-.16,.028]]){let a=q(new R(new gf(n,1),i),e,.012,t,n*40,n*70);a.scale.y=.55,r.add(a)}t.add(q(r,0,0,-.73,.22));break}case`concrete`:{let e=new L,n=U(`#cdb58a`,.95);e.add(G(.33,.44,.13,.05,n));let r=new R(new vf(.17,20,14),n);r.scale.set(.95,.95,.46),e.add(q(r,0,-.06,0));for(let t of[-1,1])e.add(q(G(.31,.045,.022,.006,n),0,t*.232,0)),e.add(q(G(.3,.005,.026,.002,W.white),0,t*.234,0));let i=new B({map:by([`BOBS`,`CONCRETE`,`80 LB (ISH)`],{bg:`#e6d7b4`,fg:`#2b2d30`,w:512,h:384}),roughness:.95});for(let t of[-1,1]){e.add(q(new R(new z(.24,.17),i),0,.005,t*.081,0,t<0?Math.PI:0));for(let n of[.13,-.135])e.add(q(G(.29,.036,.004,.002,W.lime),0,n,t*(n>0?.066:.079)))}let a=U(`#b7b5ae`,1),o=q(new R(new vf(.045,10,8),a),.13,.215,.012);o.scale.set(1.1,.5,.7),e.add(o),t.add(q(e,-.2,.06,-.04,-.12,.28,.1))}}return{group:t,spin:n,spinAxis:r,setBattery:i,setTint:a}}function J(e,t,n,r,i,a=0,o=0,s=0){return t.position.set(n,r,i),t.rotation.set(a,o,s),e.add(t),t}function h2(e){e.traverse(e=>{e.castShadow=!0,e.receiveShadow=!0})}function g2(){let e=new L,t=new B({map:H(`bucket`),roughness:.45}),n=U(`#f47b16`,.45);J(e,new R(new au(.155,.128,.36,28,1,!0),t),0,.18,0),J(e,new R(new au(.15,.125,.35,28,1,!0),U(`#a34c08`,.8,0,{side:1})),0,.182,0),J(e,K(.126,.126,.01,n),0,.01,0);for(let t of[.355,.315])J(e,new R(new yf(t>.33?.157:.155,.007,8,30),n),0,t,0,Math.PI/2);return J(e,new R(new yf(.158,.0045,6,24,Math.PI),U(`#cfd3d6`,.3,.8)),0,.32,0,.75),J(e,K(.012,.012,.42,U(`#d9a765`,.9)),.05,.36,.02,.1,0,-.22),J(e,G(.03,.4,.012,.003,U(wy,.4)),-.05,.36,-.02,-.12,.4,.18),J(e,G(.045,.34,.02,.004,U(`#b98a50`,.9)),0,.33,-.06,-.24,.2,0),h2(e),e}function _2(){let e=new L,t=new B({color:`#ffffff`,roughness:.08,transparent:!0,opacity:.32});J(e,K(.036,.028,.115,U(`#c89a6b`,.35)),0,.062,0),J(e,K(.0375,.0365,.018,U(`#f1e3cd`,.4)),0,.126,0);let n=new B({color:`#eefaff`,roughness:.05,transparent:!0,opacity:.75});for(let t=0;t<4;t++)J(e,G(.022,.022,.022,.004,n),Math.cos(t*1.7)*.017,.137,Math.sin(t*1.7)*.017,t,t*.6,0);return J(e,K(.045,.031,.158,t),0,.08,0),J(e,K(.047,.047,.008,t),0,.162,0),J(e,K(.0045,.0045,.17,U(wy,.4),10),.01,.165,0,0,0,-.18),J(e,new R(new au(.0425,.0365,.06,24,1,!0),new B({map:by([`OAT`,`MILK`],{bg:`#b98b5c`,fg:`#3a2413`,w:512,h:256}),roughness:.9})),0,.085,0),h2(e),e}function v2(){let e=new L,t=U(`#c9ced2`,.35,.55),n=U(`#17191b`,.3);J(e,G(.78,.88,.6,.01,t),0,.45,0),J(e,G(.8,.03,.63,.006,n),0,.905,0),J(e,G(.62,.36,.02,.01,n),0,.45,.3),J(e,G(.5,.22,.01,.006,U(`#3b2412`,.15,0,{emissive:`#ff7a1a`,emissiveIntensity:.25})),0,.46,.312),J(e,K(.012,.012,.62,t),0,.68,.34,0,0,Math.PI/2);for(let t=0;t<5;t++)J(e,K(.022,.022,.03,n),-.28+t*.14,.79,.312,Math.PI/2,0,0);for(let t of[-.2,.2])for(let n of[-.14,.14])J(e,new R(new yf(.075,.009,6,20),U(`#3b3f43`,.6,.4)),t,.928,n,Math.PI/2);return h2(e),e}function y2(){let e=new L,t=U(`#bfc5c9`,.35,.55);return J(e,G(.76,.1,.42,.01,t),0,1.68,.21),J(e,G(.34,.86,.26,.008,t),0,2.16,.14),h2(e),e}function b2(){let e=new L,t=U(`#e9e6da`,.45);J(e,G(.74,1.72,.66,.03,t),0,.87,0),J(e,G(.72,.52,.05,.02,t),0,1.45,.35),J(e,G(.72,1.1,.05,.02,t),0,.62,.35);for(let[t,n]of[[1.38,.26],[.94,.36]])J(e,G(.025,n,.035,.01,U(`#8f959a`,.3,.7)),.29,t,.39);let n=(t,n,r,i,a)=>{let o=new R(new z(.18,.13),new B({map:by(t,{bg:n,w:256,h:184})}));J(e,o,r,i,.377,0,0,a)};return n([`RENT`,`DUE`],`#fff176`,-.15,1.5,.08),n([`DO NOT`,`OPEN`],`#ff9d9d`,-.1,.95,-.06),h2(e),e}function x2(){let e=new L,t=U(`#c7713b`,.95);J(e,G(1.9,.3,.8,.06,t),0,.25,0),J(e,G(1.9,.5,.22,.08,t),0,.6,-.3);for(let n of[-1,1])J(e,G(.2,.52,.8,.07,t),n*.92,.36,0),J(e,G(.78,.16,.6,.06,U(`#d58550`,.95)),n*.4,.46,.06);return J(e,G(2.12,.93,.92,.14,new B({color:`#e6f4ff`,transparent:!0,opacity:.28,roughness:.08})),0,.47,0),h2(e),e}function S2(){let e=new L,t=U(`#b98a56`,.95),n=(n,r,i,a,o,s,c,l)=>{let u=J(e,G(n,r,i,.008,t),a,o+r/2,s,0,c);J(u,G(n+.004,.006,.06,.002,U(`#e8d9b0`,.4)),0,r/2,0),J(u,new R(new z(n*.7,r*.3),new B({map:by([l],{bg:`#b98a56`,fg:`#3b2412`,w:512,h:160})})),0,0,-i/2-.002,0,Math.PI,0)};return n(.6,.42,.45,0,0,0,.1,`KITCHEN?`),n(.46,.34,.4,.05,.42,0,-.15,`MISC WIRES`),n(.5,.36,.42,-.64,0,.02,-.12,`NOT MINE`),h2(e),e}function C2(){let e=new L,t=U(wy,.4),n=U(`#22262a`,.7);for(let t=0;t<3;t++){let r=t/3*Math.PI*2;J(e,K(.013,.013,1,n,8),Math.cos(r)*.17,.46,Math.sin(r)*.17,Math.sin(r)*-.36,0,Math.cos(r)*.36)}return J(e,K(.013,.013,.7,n,8),0,1.15,0),J(e,G(.34,.24,.09,.03,t),0,1.52,0,.12),J(e,G(.27,.17,.02,.01,U(`#fffbe0`,.3,0,{emissive:`#fff3b0`,emissiveIntensity:1.6})),0,1.52,.045,.12),h2(e),e}function w2(){let e=new L;J(e,K(.14,.22,2.2,U(`#6d4a2c`,1),9),0,1.1,0);let t=[U(`#4f9a3a`,1),U(`#66b34a`,1),U(`#3f8430`,1)];for(let[n,[r,i,a,o]]of[[0,2.9,0,1.15],[.75,2.5,.3,.75],[-.7,2.6,-.2,.8],[.1,3.7,.1,.75],[-.2,2.5,.75,.65]].entries())J(e,new R(new gf(o,1),t[n%3]),r,i,a,n,n*2,0);return h2(e),e}function T2(){let e=new L,t=U(`#1d1f22`,.35,.3),n=new R(new vf(.3,22,16),t);n.scale.y=.85,J(e,n,0,.8,0),J(e,K(.302,.302,.02,U(`#c6ccd2`,.3,.8),28),0,.8,0),J(e,G(.14,.02,.03,.01,U(`#8a5a2a`,.8)),0,1.08,0);for(let n=0;n<3;n++){let r=n/3*Math.PI*2+.4;J(e,K(.014,.014,.66,t,8),Math.cos(r)*.2,.32,Math.sin(r)*.2,Math.sin(r)*-.2,0,Math.cos(r)*.2)}return h2(e),e}function E2(){let e=new L,t=new B({map:H(`treated`),roughness:.9});for(let n=0;n<4;n++)for(let r=0;r<6-n;r++)J(e,G(2.2,.08,.17,.006,t),Math.sin(r*3+n)*.08,.05+n*.085,(r-(5-n)/2)*.185,0,Math.sin(r+n*2)*.02,0);return J(e,new R(new z(.5,.18),new B({map:by([`CULL LUMBER`,`70% OFF`],{bg:`#f47b16`,fg:`#fff`,w:512,h:184}),side:2})),.4,.2,.58,-.15),h2(e),e}function e4(){let e=new L,t=U(`#ff6fa5`,.5),n=new R(new vf(.15,14,10),t);n.scale.set(.7,.75,1.3),J(e,n,0,.66,0,.25),J(e,new R(new yf(.11,.022,8,16,Math.PI*1.15),t),0,.88,.17,0,Math.PI/2,-.6),J(e,new R(new vf(.045,10,8),t),0,.99,.24),J(e,new R(new ou(.02,.08,8),U(`#1c1c1c`,.6)),0,.96,.31,2.1);for(let t of[-1,1])J(e,K(.007,.007,.6,U(`#c9ced2`,.4,.6),6),t*.04,.3,0);return h2(e),e}function t4(e=1.3,t=1.1){let n=new L;J(n,new R(new z(e,t),new rc({map:H(`sky`,.22,.6)})),0,0,.01);let r=U(`#f2efe6`,.6),i=(e,t,i,a,o=.05)=>void J(n,G(e,t,o,.006,r),i,a,o/2-.01);i(e+.16,.08,0,t/2+.03),i(e+.24,.06,0,-t/2-.02,.12);for(let n of[-1,1])i(.08,t+.08,n*(e/2+.03),0);return i(.04,t,0,0,.03),i(e,.035,0,.05,.03),n}function n4(e=`#2f5d43`){let t=new L,n=U(e,.6),r=U(Ty,.8),i=new R(new au(.36,.28,.9,4),n);i.scale.set(1,1,1.05),J(t,i,0,.52,0,0,Math.PI/4),J(t,G(.56,.05,.6,.02,n),0,.99,.01,-.05),J(t,G(.5,.03,.05,.01,r),0,.95,-.31);for(let e of[-1,1])J(t,K(.09,.09,.05,r,16),e*.24,.09,-.2,0,0,Math.PI/2);return h2(t),t}function r4(e=2){let t=new L,n=[U(`#4f8f3c`,1),U(`#437f33`,1)],r=Math.max(1,Math.round(e/.5));for(let i=0;i<r;i++)J(t,new R(new gf(.38,1),n[i%2]),(i+.5)*(e/r)-e/2,.3,Math.sin(i*4)*.05,i,i*2,0).scale.set(1,.95,.85);return h2(t),t}var i4={w:1.5,d:.76,h:.54},a4=()=>U(`#f6f6f1`,.18),o4=()=>U(`#d3d8dc`,.15,.9),s4={h:.11,d:.12},c4=.32,l4=.24,u4=14,d4=4,f4=.6;function p4(e){let t=e.deckHeight/(e.count+1);return Array.from({length:e.count},(n,r)=>{let i=e.count-1-r;return{id:`tread-${r}`,minX:e.minX,maxX:e.maxX,minZ:e.topZ+i*e.run,maxZ:e.topZ+(i+1)*e.run,y:t*(r+1)}})}function m4(e,t,n=0){return{x:e,y:n,z:t,supportY:n,vy:0,onGround:!0}}var h4=class{floorY;surfaces=new Map;solids=new Map;constructor(e=0){this.floorY=e}addSurface(e){this.surfaces.set(e.id,e)}addSolid(e){this.solids.set(e.id,e)}remove(e){this.surfaces.delete(e),this.solids.delete(e)}heightAt(e,t,n=1/0,r=c4){let i=this.floorY;for(let a of this.surfaces.values())e<a.minX||e>a.maxX||t<a.minZ||t>a.maxZ||a.y<=n+r&&a.y>i&&(i=a.y);return i}resolve(e,t,n,r=l4){for(let i=0;i<3;i++){let i=!1;for(let a of this.solids.values()){if(a.y1<=n+.32+1e-6||a.y0>=n+1.75)continue;let o=Math.max(a.minX,Math.min(e,a.maxX)),s=Math.max(a.minZ,Math.min(t,a.maxZ)),c=e-o,l=t-s,u=c*c+l*l;if(!(u>=r*r)){if(i=!0,u>1e-9){let n=Math.sqrt(u);e=o+c/n*r,t=s+l/n*r}else{let n=e-a.minX,i=a.maxX-e,o=t-a.minZ,s=a.maxZ-t,c=Math.min(n,i,o,s);c===n?e=a.minX-r:c===i?e=a.maxX+r:t=c===o?a.minZ-r:a.maxZ+r}}}if(!i)break}return{x:e,z:t}}jump(e){return e.onGround?(e.vy=d4,e.onGround=!1,!0):!1}move(e,t,n,r){let i=Math.max(1,Math.ceil(Math.max(Math.hypot(t,n)/.05,r/.02))),a=!1,o=!1;for(let s=0;s<i;s++){let s=r/i,c=this.resolve(e.x+t/i,e.z+n/i,e.supportY);e.x=c.x,e.z=c.z;let l=this.heightAt(e.x,e.z,e.onGround?e.supportY:e.y);e.onGround&&(l>=e.supportY-.32?(e.supportY=l,e.y+=(l-e.y)*Math.min(1,s*14),Math.abs(l-e.y)<.001&&(e.y=l)):(o||=e.supportY-l>f4,e.onGround=!1,e.vy=0)),e.onGround||(e.vy-=u4*s,e.y+=e.vy*s,e.supportY=e.y,e.vy<=0&&e.y<=l&&(e.y=l,e.supportY=l,e.vy=0,e.onGround=!0,a=!0))}return{landed:a,stumbled:o}}},g4={minX:-4,maxX:4,minZ:-3,maxZ:3,height:2.6},_4=1.22,v4=2.44,y4=.4064,b4=[{id:`bay-a`,z:-.61},{id:`bay-b`,z:_4/2}],x4=1.22,S4=_4*2-.006,C4=1.216,w4=[{id:`sheet-low`,part:`low`,y:x4/2},{id:`sheet-high`,part:`high`,y:x4*1.5}],T4={minX:2.2,maxX:3.2,height:2.1},Y=3.15,E4={minX:-1.36,maxX:1.36,minY:.95,maxY:1.47,cols:8,rows:2},e3={width:.9,upper:{h:.72,d:.33,y:1.86},lower:{h:.88,d:.58,y:.44},leftX:-.9,rightX:.9},t3={minX:-3.2,maxX:.4,minZ:3.1999999999999997,maxZ:5.6,height:1.1},n3={minX:-1.98,maxX:-.82,topZ:t3.maxZ,run:.3,count:4,deckHeight:1.1};p4(n3);var r3=(n3.minX+n3.maxX)/2;n3.topZ+n3.run*n3.count+.7,t3.maxZ-.9;var i3={deck:t3,stairs:n3,planks:12,joists:5};function a3({deck:e,stairs:t}){return{size:[t.maxX-t.minX,.415,.045],pos:[(t.minX+t.maxX)/2,e.height-.2425,e.maxZ-.02]}}a3(i3);var o3={x:-1.7,z:.9},s3={minX:-7.5,maxX:7.5,maxZ:13},c3={"+z":0,"+x":Math.PI/2,"-z":Math.PI,"-x":-Math.PI/2},l3=e=>({x:e===`+x`?1:e===`-x`?-1:0,y:0,z:e===`+z`?1:e===`-z`?-1:0});function u3(e,t,n,r,i=0){let a=l3(e);return a.x?{x:t+a.x*i,y:r,z:n}:{x:n,y:r,z:t+a.z*i}}var d3=.1,f3={x:g4.minX,z:0},p3={id:`splash`,face:`+z`,at:g4.minZ,from:E4.minX,to:E4.maxX,minY:E4.minY,maxY:E4.maxY,cols:E4.cols,rows:E4.rows};function m3(e,t){let n=(n,r,i,a)=>({id:n,kind:r,face:`+z`,at:t,along:e+i,blockedBy:a});return[n(`lower-left`,`lower`,e3.leftX),n(`lower-right`,`lower`,e3.rightX,`old-lower`),n(`upper-left`,`upper`,e3.leftX,`old-upper`),n(`upper-right`,`upper`,e3.rightX)]}function h3(e,t){return[{kind:`cabinet`,id:`old-upper`,upper:!0,face:`+z`,at:t,along:e+e3.leftX,sag:-.07},{kind:`cabinet`,id:`old-lower`,upper:!1,face:`+z`,at:t,along:e+e3.rightX,sag:.025}]}var g3=2.6,_3=Math.PI/2,v3=.006,X=(e,t,n)=>({x:e,y:t,z:n}),y3=e=>[e-1.22,e+1.22,`bay`],b3=(e,t)=>({minX:-e/2,maxX:e/2,minZ:-t/2,maxZ:t/2,height:g3}),x3=(e,t,n,r,i={})=>({id:e,axis:`z`,at:t,from:n,to:r,neg:`done`,pos:`done`,...i}),S3=(e,t,n,r,i={})=>({...x3(e,t,n,r,i),axis:`x`}),C3=(e,t)=>({id:`baseboard-west`,a:X(e+.017,.115,t+1.2),b:X(e+.017,.115,t-1.2),normal:X(1,0,0),after:`sheets`}),w3=(e,t,n,r)=>({id:e,a:X(n,.115,t+v3),b:X(r,.115,t+v3),normal:X(0,0,1)}),T3=(e,t,n,r)=>({id:e,a:X(n,.115,t-v3),b:X(r,.115,t-v3),normal:X(0,0,-1)});function E3(e,t){let n=e+E4.minX,r=e+E4.maxX,i=X(e+1.2,0,t+1.5);return{from:n-.06,to:r+.06,tile:{id:`splash`,face:`+z`,at:t,from:n,to:r,minY:E4.minY,maxY:E4.maxY,cols:E4.cols,rows:E4.rows},cabinets:m3(e,t),demo:h3(e,t),seams:[{id:`backsplash-edge`,a:X(r+.012,.99,t+v3),b:X(r+.012,1.46,t+v3),normal:X(0,0,1),stand:i},{id:`cabinet-gap`,a:X(r+.01,1.52,t+v3),b:X(r+.01,2.2,t+v3),normal:X(0,0,1),after:`upper-right`,stand:i}],props:[{kind:`stove`,x:e,z:t+.32},{kind:`hood`,x:e,z:t}]}}var e6=(e,t,n,r,i)=>({id:e,a:X(r,.9,n+v3),b:X(i,.9,n+v3),normal:X(0,0,1),after:t}),t6=(e,t,n,r,i)=>({id:e,a:X(t,r,Y+.016),b:X(n,i,Y+.016),normal:X(0,0,1),width:.026}),n6={"apt-studio":function(){let e=b3(6.2,4.6),t=E3(-.1,e.minZ);return{room:e,zones:[{id:`studio`,...e,floor:`floor`,tint:`#fff2dc`,lamp:10}],walls:{n:[[-3.1,t.from,`done`],[t.from,t.to,`wet`],[t.to,3.1,`paint`]],w:[[-2.3,-.82,`done`],y3(.4),[1.62,2.3,`paint`]],s:[[-3.1,1.4,`paint`],[1.4,3.1,`done`]],e:[[-2.3,2.3,`done`]]},partitions:[x3(`closet`,1.4,.95,2.3,{neg:`paint`,pos:`paint`})],drywall:{x:e.minX,z:.4},tiles:[t.tile],cabinets:t.cabinets,demo:t.demo,seams:[C3(e.minX,.4),...t.seams,w3(`baseboard-north`,e.minZ,t.to+.04,3.05),T3(`baseboard-south`,e.maxZ,-3,-1.3)],props:[...t.props,{kind:`fridge`,x:-2.12,z:e.minZ+.36},{kind:`window`,x:e.maxX,z:-.5,ry:-_3},{kind:`entry-door`,x:2.3,z:e.maxZ,ry:Math.PI},{kind:`couch`,x:.2,z:e.maxZ-.55,ry:Math.PI},{kind:`worklight`,x:2.8,z:-1.2,ry:-2.2},{kind:`bucket`,x:-2.75,z:2}],tray:{x:-1.75,z:1.75}}}(),"apt-railroad":function(){let e=b3(11.4,4),t=E3(3.9,e.minZ),n=[{from:-.45,to:.9}];return{room:e,zones:[{id:`living`,minX:-5.7,maxX:-1.9,minZ:-2,maxZ:2,floor:`floor`,tint:`#ffd3a6`,lamp:9},{id:`bedroom`,minX:-1.9,maxX:2,minZ:-2,maxZ:2,floor:`floor`,floorTint:`#d9c2ab`,tint:`#b9c2ff`,lamp:9},{id:`kitchen`,minX:2,maxX:5.7,minZ:-2,maxZ:2,floor:`tile`,tint:`#f0ffd0`,lamp:9}],walls:{n:[[-5.7,-1.9,`paint`],[-1.9,2,`paint`],[2,t.from,`done`],[t.from,t.to,`wet`],[t.to,5.7,`done`]],w:[[-2,-1.22,`done`],y3(0),[1.22,2,`done`]],s:[[-5.7,-1.9,`done`],[-1.9,2,`done`],[2,5.7,`paint`]],e:[[-2,2,`done`]]},partitions:[x3(`living-bedroom`,-1.9,-2,2,{openings:n,neg:`paint`}),x3(`bedroom-kitchen`,2,-2,2,{openings:n,neg:`done`})],drywall:{x:e.minX,z:0},tiles:[t.tile],cabinets:t.cabinets,demo:[{kind:`junk`,id:`old-radiator-cover`,x:-3.9,z:-1.8,w:1,h:.8,d:.3,look:`wood`},{kind:`junk`,id:`old-wardrobe`,x:1.35,z:-1.7,w:.95,h:1.85,d:.5,look:`cabinet`},...t.demo],seams:[C3(e.minX,0),w3(`baseboard-bedroom`,e.minZ,-1.8,1.9),...t.seams,T3(`baseboard-kitchen`,e.maxZ,2.2,5)],props:[...t.props,{kind:`fridge`,x:e.maxX-.36,z:1.45,ry:-_3},{kind:`window`,x:-3.8,z:e.maxZ,ry:Math.PI},{kind:`window`,x:0,z:e.maxZ,ry:Math.PI},{kind:`entry-door`,x:e.maxX,z:.2,ry:-_3},{kind:`bed`,x:0,z:1.45,ry:0},{kind:`boxes`,x:-2.35,z:e.maxZ-.35},{kind:`worklight`,x:-5.35,z:1.7,ry:2.4},{kind:`bucket`,x:2.35,z:1.7}],tray:{x:-4.4,z:1.45}}}(),"apt-2br":function(){let e=b3(9.4,6.8),t=E3(-1.6,e.minZ);return{room:e,zones:[{id:`living`,minX:-4.7,maxX:.2,minZ:-3.4,maxZ:3.4,floor:`floor`,tint:`#fff0d6`,lamp:13},{id:`hall`,minX:.2,maxX:1.65,minZ:-3.4,maxZ:3.4,floor:`floor`,tint:`#fff0d6`,lamp:7},{id:`bed-1`,minX:1.65,maxX:4.7,minZ:-3.4,maxZ:0,floor:`wood`,tint:`#b9c8ff`,lamp:9},{id:`bed-2`,minX:1.65,maxX:4.7,minZ:0,maxZ:3.4,floor:`wood`,tint:`#ffc2b4`,lamp:9}],walls:{n:[[-4.7,t.from,`done`],[t.from,t.to,`wet`],[t.to,.2,`done`],[.2,1.65,`done`],[1.65,4.7,`paint`]],w:[[-3.4,-.62,`done`],y3(.6),[1.82,3.4,`paint`]],s:[[-4.7,.2,`paint`],[.2,1.65,`done`],[1.65,4.7,`paint`]],e:[[-3.4,0,`done`],[0,3.4,`done`]]},partitions:[x3(`kitchen-hall`,.2,-3.4,-.7,{neg:`paint`}),x3(`hall-bedrooms`,1.65,-3.4,3.4,{openings:[{from:-2.4,to:-1.1},{from:1.1,to:2.4}],neg:`done`}),S3(`bedroom-split`,0,1.65,4.7,{neg:`done`,pos:`done`})],passages:[{id:`hall-mouth`,x:.2,z:1.75,axis:`x`,width:4}],drywall:{x:e.minX,z:.6},tiles:[t.tile],cabinets:t.cabinets,demo:[...t.demo,{kind:`junk`,id:`old-closet-1`,x:4.4,z:-.75,w:1.1,h:1.9,d:.5,ry:-_3,look:`cabinet`},{kind:`junk`,id:`old-shelf-2`,x:4.45,z:2.6,w:1,h:1.3,d:.36,ry:-_3,look:`wood`}],seams:[C3(e.minX,.6),...t.seams,w3(`baseboard-bed-1`,e.minZ,1.85,4.5),T3(`baseboard-bed-2`,e.maxZ,1.85,4.2)],props:[...t.props,{kind:`fridge`,x:-3.62,z:e.minZ+.36},{kind:`window`,x:e.maxX,z:-2.2,ry:-_3},{kind:`window`,x:e.maxX,z:1.2,ry:-_3},{kind:`entry-door`,x:.93,z:e.maxZ,ry:Math.PI},{kind:`couch`,x:-2.2,z:e.maxZ-.55,ry:Math.PI},{kind:`bed`,x:3.3,z:-.6,ry:Math.PI},{kind:`boxes`,x:3.6,z:.5,ry:Math.PI},{kind:`worklight`,x:-4.3,z:3,ry:2.4},{kind:`bucket`,x:-.25,z:-1.1}],tray:{x:-3.7,z:2.2}}}(),"bath-hall":function(){let e=b3(3.4,2.8),t=e.minZ+i4.w/2+.02,n=e.maxX-i4.d;return{room:e,zones:[{id:`bath`,...e,floor:`tile`,tint:`#d5efe9`,lamp:8}],walls:{n:[[-1.7,n,`done`],[n,1.7,`wet`]],w:[[-1.4,-1.04,`done`],y3(.18)],s:[[-1.7,-.15,`paint`],[-.15,.85,`done`],[.85,1.7,`paint`]],e:[[-1.4,.2,`wet`],[.2,1.4,`paint`]]},partitions:[S3(`tub-end`,.2,n,1.7,{neg:`wet`,pos:`paint`})],drywall:{x:e.minX,z:.18,green:!0},tiles:[{id:`surround`,face:`-x`,at:e.maxX,from:e.minZ+.05,to:.1,minY:.6,maxY:1.8,cols:5,rows:4},{id:`faucet-wall`,face:`+z`,at:e.minZ,from:n+.03,to:e.maxX-.03,minY:.6,maxY:1.8,cols:2,rows:4}],cabinets:[{id:`vanity`,kind:`vanity`,face:`+z`,at:e.minZ,along:-.98,blockedBy:`old-vanity`},{id:`mirror`,kind:`mirror`,face:`+z`,at:e.minZ,along:-.98,blockedBy:`old-medicine-cabinet`}],demo:[{kind:`cabinet`,id:`old-vanity`,upper:!1,face:`+z`,at:e.minZ,along:-.98,sag:.03},{kind:`cabinet`,id:`old-medicine-cabinet`,upper:!0,face:`+z`,at:e.minZ,along:-.98,w:.6,sag:-.08}],seams:[{id:`tub-rim`,a:X(e.maxX-v3,.572,e.minZ+.06),b:X(e.maxX-v3,.572,.08),normal:X(-1,0,0),stand:X(.35,0,.35)},{id:`tub-rim-end`,a:X(n+.04,.572,e.minZ+v3),b:X(e.maxX-.04,.572,e.minZ+v3),normal:X(0,0,1),stand:X(.65,0,.5)},e6(`vanity-top`,`vanity`,e.minZ,-1.42,-.54),{id:`toilet-base`,a:X(-.12,.034,e.minZ+.82),b:X(.42,.034,e.minZ+.82),normal:X(0,1,0),stand:X(.15,0,.75)},C3(e.minX,.18)],props:[{kind:`tub`,x:e.maxX,z:t,ry:-_3},{kind:`shower-head`,x:1.32,z:e.minZ},{kind:`toilet`,x:.15,z:e.minZ},{kind:`towel-bar`,x:e.maxX,z:.9,ry:-_3},{kind:`entry-door`,x:.35,z:e.maxZ,ry:Math.PI},{kind:`bucket`,x:1.4,z:1.12}],tray:{x:-.75,z:1.15}}}(),"bath-ensuite":function(){let e=b3(4.4,3.6),t=-.45;return{room:e,zones:[{id:`bath`,...e,floor:`tile`,tint:`#dfe6f5`,lamp:11}],walls:{n:[[-2.2,.85,`done`],[.85,2.2,`wet`]],w:[[-1.8,-.72,`done`],y3(.5),[1.72,1.8,`done`]],s:[[-2.2,-.65,`done`],[-.65,2.2,`paint`]],e:[[-1.8,t,`wet`],[t,1.8,`paint`]]},partitions:[x3(`shower-wall`,.85,-1.8,t,{neg:`paint`,pos:`wet`}),S3(`knee-wall`,.45,1.25,2.2,{height:1.15,neg:`paint`,pos:`paint`})],passages:[{id:`shower-entry`,x:1.55,z:t,axis:`z`,width:1.3},{id:`toilet-alcove`,x:1.2,z:1.15,axis:`x`,width:1.3}],drywall:{x:e.minX,z:.5,green:!0},tiles:[{id:`shower-back`,face:`+z`,at:e.minZ,from:.9199999999999999,to:2.17,minY:.14,maxY:2.04,cols:4,rows:5},{id:`shower-side`,face:`-x`,at:e.maxX,from:e.minZ+.03,to:-.49,minY:.14,maxY:2.04,cols:4,rows:5}],cabinets:[{id:`double-vanity`,kind:`vanity-double`,face:`+z`,at:e.minZ,along:-.6,blockedBy:`old-vanity`},{id:`mirror-left`,kind:`mirror`,face:`+z`,at:e.minZ,along:-.98,blockedBy:`old-medicine-cabinet`},{id:`mirror-right`,kind:`mirror`,face:`+z`,at:e.minZ,along:-.22,blockedBy:`old-medicine-cabinet`}],demo:[{kind:`cabinet`,id:`old-vanity`,upper:!1,face:`+z`,at:e.minZ,along:-.6,w:1.4,sag:.02},{kind:`cabinet`,id:`old-medicine-cabinet`,upper:!0,face:`+z`,at:e.minZ,along:-.6,w:1.3,sag:-.05}],seams:[{id:`shower-corner`,a:X(e.maxX-.026,.2,e.minZ+.026),b:X(e.maxX-.026,2,e.minZ+.026),normal:X(-Math.SQRT1_2,0,Math.SQRT1_2),stand:X(1.45,0,-.1)},{id:`shower-pan`,a:X(.95,.1,e.minZ+v3),b:X(2.14,.1,e.minZ+v3),normal:X(0,0,1),stand:X(1.5,0,0)},e6(`vanity-top`,`double-vanity`,e.minZ,-1.34,.14),{id:`toilet-base`,a:X(e.maxX-.82,.034,.9),b:X(e.maxX-.82,.034,1.4),normal:X(0,1,0),stand:X(.6,0,1.15)},C3(e.minX,.5)],props:[{kind:`shower-curb`,x:1.55,z:t,len:1.35},{kind:`shower-head`,x:e.maxX,z:-1.1,ry:-_3},{kind:`toilet`,x:e.maxX,z:1.15,ry:-_3},{kind:`towel-bar`,x:-1.75,z:e.minZ},{kind:`entry-door`,x:-1.4,z:e.maxZ,ry:Math.PI},{kind:`bucket`,x:-.45,z:1.55}],tray:{x:.3,z:1.35}}}(),"home-ranch":function(){let e=b3(9,6.2),t=E3(1.6,e.minZ),n=-1.6;return{room:e,zones:[{id:`living`,minX:-4.5,maxX:n,minZ:-3.1,maxZ:3.1,floor:`floor`,tint:`#ffd9ae`,lamp:12},{id:`kitchen`,minX:n,maxX:4.5,minZ:-3.1,maxZ:3.1,floor:`wood`,tint:`#cfe6da`,lamp:14}],walls:{n:[[-4.5,n,`paint`],[n,t.from,`done`],[t.from,4.5,`wet`]],w:[[-3.1,0,`paint`],y3(1.22),[2.44,3.1,`done`]],s:[[-4.5,n,`paint`],[n,2.3,`paint`],[2.3,4.5,`done`]],e:[[-3.1,-.2,`wet`],[-.2,3.1,`done`]]},partitions:[x3(`header`,n,-3.1,3.1,{openings:[{from:-3.1,to:2.55,height:2.25}]})],passages:[{id:`peninsula-gap`,x:n,z:1,axis:`x`,width:3.1}],drywall:{x:e.minX,z:1.22},tiles:[t.tile],cabinets:[...t.cabinets,{id:`east-lower`,kind:`lower`,face:`-x`,at:e.maxX,along:-1.98},{id:`east-upper`,kind:`upper`,face:`-x`,at:e.maxX,along:-1.98},{id:`peninsula-left`,kind:`lower`,face:`+x`,at:-1.8900000000000001,along:-2.62,island:!0},{id:`peninsula-right`,kind:`lower`,face:`+x`,at:-1.8900000000000001,along:-1.7,island:!0,blockedBy:`old-bar`}],demo:[...t.demo,{kind:`junk`,id:`old-bar`,x:n,z:-1.5,w:1.3,h:1.05,d:.45,ry:_3,look:`cabinet`}],seams:[C3(e.minX,1.22),...t.seams,w3(`baseboard-living`,e.minZ,-4.35,-2.0500000000000003),{id:`corner-northwest`,a:X(e.minX+v3,.16,e.minZ+v3),b:X(e.minX+v3,2.45,e.minZ+v3),normal:X(Math.SQRT1_2,0,Math.SQRT1_2),width:.02}],props:[...t.props,{kind:`corner-counter`,x:3.27,z:e.minZ+.3},{kind:`fridge`,x:e.maxX-.36,z:-.95,ry:-_3},{kind:`window`,x:e.maxX,z:1.4,ry:-_3},{kind:`entry-door`,x:3.4,z:e.maxZ,ry:Math.PI},{kind:`couch`,x:.6,z:e.maxZ-.55,ry:Math.PI},{kind:`worklight`,x:-4.1,z:-2.7,ry:.7},{kind:`boxes`,x:4,z:2,ry:-_3},{kind:`bucket`,x:-2.1,z:2.75}],tray:{x:-3.2,z:2.6}}}(),"home-bungalow":function(){let e=b3(9.2,6.4);return{room:e,zones:[{id:`living`,minX:-4.6,maxX:.1,minZ:-3.2,maxZ:3.2,floor:`floor`,tint:`#f3e0b8`,lamp:13},{id:`dining`,minX:.1,maxX:4.6,minZ:-1,maxZ:3.2,floor:`floor`,floorTint:`#e2c6a4`,tint:`#ffc9b0`,lamp:12},{id:`mudroom`,minX:.1,maxX:4.6,minZ:-3.2,maxZ:-1,floor:`tile`,tint:`#b4ccf2`,lamp:9}],walls:{n:[[-4.6,-3.3,`done`],[-3.3,-1.3,`wet`],[-1.3,.1,`done`],[.1,4.6,`wet`]],w:[[-3.2,-.52,`done`],y3(.7),[1.92,3.2,`paint`]],s:[[-4.6,.1,`paint`],[.1,4.6,`done`]],e:[[-3.2,-1,`done`],[-1,3.2,`done`]]},partitions:[x3(`cased-opening`,.1,-3.2,3.2,{openings:[{from:-.3,to:2.3,height:2.2}],neg:`paint`,pos:`paint`}),S3(`mudroom-wall`,-1,.1,4.6,{openings:[{from:1,to:2.35}],neg:`paint`,pos:`paint`})],drywall:{x:e.minX,z:.7},tiles:[{id:`hearth`,face:`+z`,at:e.minZ,from:-3.05,to:-1.55,minY:.9,maxY:1.4,cols:6,rows:2},{id:`drop-zone`,face:`+z`,at:e.minZ,from:3.05,to:4.45,minY:.95,maxY:1.55,cols:5,rows:2}],cabinets:[{id:`cubby-left`,kind:`cubby`,face:`+z`,at:e.minZ,along:1.15},{id:`cubby-right`,kind:`cubby`,face:`+z`,at:e.minZ,along:2.27},{id:`drop-bench`,kind:`lower`,face:`+z`,at:e.minZ,along:3.75,blockedBy:`old-lower`},{id:`hutch-lower-left`,kind:`lower`,face:`-x`,at:e.maxX,along:.75},{id:`hutch-lower-right`,kind:`lower`,face:`-x`,at:e.maxX,along:1.67},{id:`hutch-upper-left`,kind:`upper`,face:`-x`,at:e.maxX,along:.75,blockedBy:`old-upper`},{id:`hutch-upper-right`,kind:`upper`,face:`-x`,at:e.maxX,along:1.67}],demo:[{kind:`cabinet`,id:`old-upper`,upper:!0,face:`-x`,at:e.maxX,along:.75,sag:-.07},{kind:`cabinet`,id:`old-lower`,upper:!1,face:`+z`,at:e.minZ,along:3.75,sag:.025},{kind:`junk`,id:`old-colonnade`,x:.1,z:-.02,w:.5,h:1.2,d:.34,ry:_3,look:`wood`}],seams:[C3(e.minX,.7),{id:`hearth-edge`,a:X(-1.535,.93,e.minZ+v3),b:X(-1.535,1.38,e.minZ+v3),normal:X(0,0,1)},T3(`baseboard-living`,e.maxZ,-4.3,-.2),{id:`mudroom-baseboard`,a:X(2.55,.115,-1.062),b:X(4.4,.115,-1.062),normal:X(0,0,-1)},{id:`hutch-gap`,a:X(e.maxX-v3,1.52,2.135),b:X(e.maxX-v3,2.2,2.135),normal:X(-1,0,0),after:`hutch-upper-right`}],props:[{kind:`fireplace`,x:-2.3,z:e.minZ},{kind:`window`,x:e.maxX,z:-2.1,ry:-_3},{kind:`window`,x:2,z:e.maxZ,ry:Math.PI},{kind:`entry-door`,x:3.9,z:e.maxZ,ry:Math.PI},{kind:`couch`,x:-.55,z:-2,ry:-_3},{kind:`boxes`,x:1.2,z:e.maxZ-.4},{kind:`worklight`,x:-4.2,z:-2.8,ry:.7},{kind:`bucket`,x:-4.2,z:2.75}],tray:{x:-3,z:2.5}}}()},r6={"fence-cedar":function(){let e=[0,2.4,4.8,3*2.4,8.52].map(e=>({x:-4.26+e,z:9.2}));return{yard:{minX:-4.6,maxX:4.6,maxZ:12},edges:{w:`fence`,e:`fence`,s:`open`},patio:{minX:-2.4,maxX:2.4,minZ:Y,maxZ:5.1},house:{minX:-5,maxX:5,doorX:.6,windows:[-2.6,3]},fence:{style:`dogear`,posts:e,bays:[0,1,2].map(e=>({a:e,b:e+1,side:-1})),gate:{a:3,b:4,swing:1}},demo:[{kind:`fence`,id:`old-fence-1`,x:-2.6,z:8.85,len:2,ry:Math.PI,lean:-.16},{kind:`fence`,id:`old-fence-2`,x:1.5,z:8.899999999999999,len:1.6,ry:Math.PI,lean:-.1}],seams:[t6(`siding-joint`,-1.4,-1.4,.35,2.2),t6(`siding-skirt`,1.5,3.9,.5,.5)],props:[{kind:`lumber`,x:2.9,z:6.4,ry:.25},{kind:`stakes`,x:-4,z:8.5},{kind:`stakes`,x:3.6,z:9.799999999999999},{kind:`flamingo`,x:-1.6,z:10.9,ry:2.6},{kind:`flamingo`,x:-.8,z:11.3,ry:3.6},{kind:`tree`,x:3.3,z:11.4},{kind:`hedge`,x:0,z:12.3,len:9.4},{kind:`grill`,x:-3.7,z:4.3},{kind:`bucket`,x:-1.6,z:6.6}]}}(),"fence-shadowbox":function(){let e=8.299999999999999;return{yard:{minX:-6.2,maxX:6,maxZ:11.6},edges:{w:`open`,e:`fence`,s:`open`},patio:{minX:-1.5,maxX:3,minZ:Y,maxZ:5.1},paving:[{minX:-30,maxX:30,minZ:11.7,maxZ:13,look:`sidewalk`},{minX:-30,maxX:30,minZ:13.2,maxZ:18,look:`road`},{minX:-7.7,maxX:-6.4,minZ:-10,maxZ:11.7,look:`sidewalk`},{minX:-13,maxX:-7.9,minZ:-10,maxZ:13.2,look:`road`}],house:{minX:-4.8,maxX:6.4,doorX:1.2,windows:[-2.9,4.2]},fence:{style:`shadowbox`,posts:[{x:-4.6,z:7.199999999999999},{x:-4.6,z:9.6},{x:-2.1999999999999997,z:9.6},{x:.20000000000000018,z:9.6},{x:2.7,z:e},{x:2.7,z:9.6},{x:5.0200000000000005,z:9.6},{x:5.0200000000000005,z:e},{x:4.0200000000000005,z:e}],bays:[{a:0,b:1,side:1},{a:1,b:2,side:1},{a:2,b:3,side:1},{a:4,b:5,side:1},{a:5,b:6,side:1},{a:6,b:7,side:1},{a:8,b:7,side:1}],gate:{a:4,b:8,swing:1}},corral:[.42,1.16,1.9].map(e=>({x:2.7+e,z:9.12})),demo:[{kind:`fence`,id:`old-fence-1`,x:-4.25,z:8.299999999999999,len:1.8,ry:Math.PI/2,lean:.14},{kind:`fence`,id:`old-fence-2`,x:-2.8999999999999995,z:9.25,len:2,ry:Math.PI,lean:-.12},{kind:`fence`,id:`old-fence-3`,x:3.6,z:9.2,len:1.4,ry:Math.PI,lean:-.18}],seams:[t6(`siding-joint`,-.4,-.4,.35,2.2),t6(`siding-skirt`,2.2,4.6,.5,.5)],props:[{kind:`lumber`,x:-2.6,z:5.6,ry:.15},{kind:`stakes`,x:-5.1,z:10.1},{kind:`stakes`,x:1.3,z:10},{kind:`flamingo`,x:-5.6,z:5,ry:-1.2},{kind:`flamingo`,x:-1.2,z:10.8,ry:2.8},{kind:`bin`,x:5.3,z:4.2},{kind:`bin`,x:5.3,z:5},{kind:`bin`,x:5.3,z:5.8},{kind:`hedge`,x:0,z:11.55,len:9},{kind:`tree`,x:5.2,z:10.7},{kind:`bucket`,x:.6,z:6.6}]}}(),"home-townhome":function(){let e=Y+.25,t={minX:-2.8,maxX:-.2,minZ:Y+.05,maxZ:4.9,height:.54};return{yard:{minX:-3.2,maxX:4.4,maxZ:11},edges:{w:`fence`,e:`open`,s:`fence`},patio:{minX:-2.9,maxX:1.6,minZ:Y,maxZ:6.4},house:{minX:-3.4,maxX:4.8,doorX:-1.5,windows:[1.1,3.6]},deck:{deck:t,stairs:{minX:-2.05,maxX:-.95,topZ:t.maxZ,run:.3,count:2,deckHeight:t.height},planks:7,joists:4},fence:{style:`dogear`,posts:[e,e+2.4,e+4.8,e+4.8+1.32].map(e=>({x:2.3,z:e})),bays:[{a:0,b:1,side:1},{a:1,b:2,side:1}],gate:{a:2,b:3,swing:-1}},demo:[{kind:`steps`,id:`old-step-1`,x:-1.5,width:1.3,y:.2,z0:4.62,z1:5.05,tilt:.09},{kind:`steps`,id:`old-landing`,x:-1.5,width:1.3,y:.42,z0:3.3,z1:4.58,tilt:.05},{kind:`fence`,id:`old-fence-1`,x:1.9499999999999997,z:6.1,len:2,ry:-Math.PI/2,lean:-.13},{kind:`junk`,id:`old-planter`,x:.55,z:Y+.3,w:.9,h:.6,d:.4,look:`wood`}],seams:[{id:`deck-ledger`,a:X(t.minX+.05,t.height+.035,Y+.008),b:X(t.maxX-.05,t.height+.035,Y+.008),normal:X(0,0,1),after:`ledger`,stand:X(-1.5,0,6.3)},t6(`siding-joint`,1.9,1.9,.35,2.2)],props:[{kind:`lumber`,x:.2,z:9.9,ry:.1},{kind:`stakes`,x:2.9,z:9.8},{kind:`flamingo`,x:3.6,z:5.2,ry:-1.3},{kind:`grill`,x:-2.7,z:7.4},{kind:`bucket`,x:-2.3,z:9.6},{kind:`hedge`,x:4.6,z:7.1,ry:Math.PI/2,len:7.6}]}}()},i6=e=>e.exterior?!!e.exterior.deck:e.yard,a6={id:`demo`,tool:`demo`,label:`Demo the rotten stuff`,hint:`Smash everything that looks rotten`,weight:1},o6={id:`drywall`,tool:`sheet`,label:`Hang drywall`,hint:`Snap both sheets on, then drag the seam to tape and mud it`,weight:1},s6={id:`screws`,tool:`impact`,label:`Drive drywall screws`,hint:`Hit the glowing screws — let go when flush`,weight:1},c6={id:`tile`,tool:`tile`,label:`Slap up backsplash`,hint:`Drag mortar, then tile. Slow is square. R for grout and sponge`,weight:1},l6={id:`cabinets`,tool:`cabinet`,label:`Hang cabinets`,hint:`Click a ghost to hang it, click again to zip it in`,weight:1},u6={id:`paint`,tool:`paint`,label:`Roll paint on walls`,hint:`Drag the roller over the unpainted walls`,weight:1.4},d6={id:`carpentry`,tool:`carpentry`,label:`Build deck & stairs`,hint:`Nail pieces onto the glowing ghosts`,weight:2.4},f6={id:`caulk`,tool:`caulk`,label:`Caulk the rest`,hint:`Drag along the dark gaps`,weight:1},p6=[{id:`apartment`,category:`apartments`,realBasis:`Rental kitchen + living`,dimensionsLabel:`8.0×6.0m`,name:`Apartment Kitchen & Living Remodel`,subtitle:`Unit 1B · tenant moves in at 5`,blurb:`Rip out the rot, hang drywall, tile, cabinets, paint. Caulk whatever is left.`,base:450,parSeconds:420,apartment:!0,yard:!1,start:{x:.4,z:1.7,yaw:.35},tasks:[a6,o6,s6,c6,l6,u6,f6]},{id:`deck`,category:`exterior`,realBasis:`Raised back deck + 5-rise stair`,dimensionsLabel:`3.6×2.4m deck`,name:`Section-Zero Back Deck & Steps`,subtitle:`Backyard · permits: "pending"`,blurb:`Smash the rotten steps, then frame a deck and stairs you can actually walk up.`,base:620,parSeconds:300,apartment:!1,yard:!0,start:{x:.6,z:9.4,yaw:.3},tasks:[a6,d6,f6]},{id:`moveout`,category:`apartments`,realBasis:`Full unit turnover + deck`,dimensionsLabel:`8.0×6.0m + yard`,name:`Full Move-Out Landlord Special`,subtitle:`The whole disaster · bring a latte`,blurb:`The full apartment, then straight out the back door to build the deck.`,base:1150,parSeconds:720,apartment:!0,yard:!0,start:{x:.4,z:1.7,yaw:.35},tasks:[a6,o6,s6,c6,l6,u6,d6,f6]}],m6=(e,t,n=e.hint)=>({...e,label:t,hint:n}),h6=`Holes, concrete, posts, rails, pickets, gate. Slow is straight`,g6=[{id:`apt-studio`,category:`apartments`,name:`Pre-War Studio Galley Flip`,subtitle:`Unit 4F · “cozy”`,realBasis:`~450 sq ft Pre-War Studio`,dimensionsLabel:`6.2×4.6m`,blurb:`One room, one wall of kitchen, one weekend. Landlord-special turnover.`,base:480,parSeconds:400,start:{x:.75,z:.75,yaw:.45},tasks:[a6,o6,s6,m6(c6,`Tile the galley splash`),m6(l6,`Hang galley cabinets`),u6,f6]},{id:`apt-railroad`,category:`apartments`,name:`1BR Railroad / Shotgun Apartment`,subtitle:`Third floor · no hallway, no privacy`,realBasis:`Pass-Through Railroad 1BR`,dimensionsLabel:`11.4×4.0m`,blurb:`Living room, bedroom, kitchen, all in a row. Haul everything through the bedroom.`,base:640,parSeconds:540,start:{x:-2.6,z:.45,yaw:1.45},tasks:[m6(a6,`Demo all three rooms`),m6(o6,`Hang living-room drywall`),s6,m6(c6,`Tile the rear kitchen`),m6(l6,`Hang kitchen cabinets`),m6(u6,`Paint room by room`),f6]},{id:`apt-2br`,category:`apartments`,name:`2BR Corner Apartment Make-Ready`,subtitle:`Corner unit · two bedrooms, one hall`,realBasis:`~850 sq ft Corner 2BR`,dimensionsLabel:`9.4×6.8m`,blurb:`L-shaped living, galley kitchen, and two bedrooms that both need help.`,base:780,parSeconds:620,start:{x:-.6,z:1.7,yaw:.75},tasks:[m6(a6,`Demo kitchen & bedrooms`),o6,s6,m6(c6,`Tile the galley splash`),m6(l6,`Hang kitchen cabinets`),m6(u6,`Paint living & bedrooms`),f6]},{id:`home-ranch`,category:`homes`,name:`1960s Ranch Open Kitchen-Living Remodel`,subtitle:`The wall was “probably not” structural`,realBasis:`1960s Ranch Open-Concept`,dimensionsLabel:`9.0×6.2m`,blurb:`The kitchen wall is gone. Add a peninsula, an L of cabinets, and confidence.`,base:980,parSeconds:660,start:{x:-.35,z:1.5,yaw:-.4},tasks:[a6,m6(o6,`Hang living-room drywall`),s6,m6(c6,`Tile the backsplash`),m6(l6,`Set L-run & peninsula`),m6(u6,`Paint the whole space`),m6(f6,`Caulk baseboards & gaps`)]},{id:`home-bungalow`,category:`homes`,name:`Craftsman Bungalow Living, Dining & Mudroom`,subtitle:`1924 charm · 1924 wiring`,realBasis:`Craftsman Bungalow Main Floor`,dimensionsLabel:`9.2×6.4m`,blurb:`Hearth tile, dining built-ins, and a mudroom with cubbies nobody will use.`,base:1050,parSeconds:700,start:{x:-1,z:1.2,yaw:.55},tasks:[a6,m6(o6,`Hang living-room drywall`),s6,m6(c6,`Tile hearth & drop zone`),m6(l6,`Set cubbies & hutch`),m6(u6,`Paint all three rooms`),f6]},{id:`bath-hall`,category:`bathrooms`,name:`Classic 5×8 Hall Bath Remodel`,subtitle:`The only bathroom · tenant is waiting`,realBasis:`5'×8' US Hall Bath`,dimensionsLabel:`3.4×2.8m`,blurb:`Tub surround, 36" vanity, greenboard, and a toilet that rocks. Not in a good way.`,base:560,parSeconds:440,start:{x:.15,z:.95,yaw:.3},tasks:[a6,m6(o6,`Hang greenboard`,`Snap both green sheets on, then drag the seam to tape and mud it`),s6,m6(c6,`Tile the tub surround`),m6(l6,`Set vanity & mirror`),m6(u6,`Paint the bathroom`),m6(f6,`Caulk tub, vanity & toilet`)]},{id:`bath-ensuite`,category:`bathrooms`,name:`Primary En-Suite Double-Vanity & Walk-In Shower`,subtitle:`Spa vibes · motel budget`,realBasis:`9'×12' Primary Bath`,dimensionsLabel:`4.4×3.6m`,blurb:`Walk-in shower, 60" double vanity, twin mirrors, and a toilet with its own room.`,base:860,parSeconds:580,start:{x:-.2,z:1,yaw:.05},tasks:[a6,m6(o6,`Hang greenboard`,`Snap both green sheets on, then drag the seam to tape and mud it`),s6,m6(c6,`Tile the walk-in shower`),m6(l6,`Set double vanity & mirrors`),m6(u6,`Paint the bathroom`),m6(f6,`Caulk shower & vanity`)]},{id:`fence-cedar`,category:`exterior`,name:`6-ft Cedar Privacy Fence & Gate`,subtitle:`Backyard · neighbor is watching`,realBasis:`24 ft Cedar Run + 4 ft Gate`,dimensionsLabel:`3 bays @ 2.4m, 1.83m tall`,blurb:`Dig, pour, plumb, rail, picket, gate. The flamingo stays on their side.`,base:590,parSeconds:300,start:{x:-.3,z:5.9,yaw:Math.PI},tasks:[m6(a6,`Pull the rotten fence`),m6(d6,`Build fence & gate`,h6),m6(f6,`Caulk the siding joints`)]},{id:`fence-shadowbox`,category:`exterior`,name:`Corner-Lot Shadowbox Fence & Trash Corral`,subtitle:`Two streets · twice the witnesses`,realBasis:`Corner-Lot L-Run + 3-Bin Corral`,dimensionsLabel:`7.2m L-run + 2.3×1.3m corral`,blurb:`Good-neighbor fence round the corner, plus a tiny gated community for the bins.`,base:820,parSeconds:440,start:{x:-.2,z:6.9,yaw:Math.PI*.93},tasks:[m6(a6,`Demo the old fence stubs`),m6(d6,`Build fence & corral`,h6),m6(f6,`Caulk the siding joints`)]},{id:`home-townhome`,category:`homes`,name:`Townhome Patio Landing, Deck & Privacy Wing`,subtitle:`HOA letter pending`,realBasis:`18–20 ft Townhome Backyard`,dimensionsLabel:`5.5m lot, 6.1m fence wing`,blurb:`A low deck, two honest steps, and a fence wing so nobody sees them.`,base:960,parSeconds:480,start:{x:.35,z:8.6,yaw:.1},tasks:[m6(a6,`Demo steps & old fence`),m6(d6,`Build deck & fence wing`,`Aim at deck or fence ghosts; both build with the nailer`),m6(f6,`Caulk ledger & siding`)]}].map(function(e){let t=n6[e.id],n=r6[e.id];return{...e,apartment:!!t,yard:!!n,interior:t,exterior:n}}),_6=[...p6,...g6],v6=[{id:`apartments`,label:`Apartments`},{id:`homes`,label:`Home Layouts`},{id:`bathrooms`,label:`Bathrooms`},{id:`exterior`,label:`Fences & Exterior`}],y6=[{id:`impact`,name:`RYO-BRO Brushless Impact`,price:150,desc:`2× screw speed, less paper tear`},{id:`caulk`,name:`RYO-BRO Power Caulk Gun`,price:180,desc:`Thicker bead, faster sealing`},{id:`roller`,name:`18" Landlord Wide Roller`,price:220,desc:`Huge stroke, 2× paint capacity`},{id:`laser`,name:`Tinted Laser Level`,price:200,desc:`Brighter guides, +15% craft pay`},{id:`latte`,name:`Iced Oat-Milk Latte`,price:120,desc:`+30% walk speed`},{id:`teamred`,name:`TEAM RED Character`,price:400,desc:`Unlock & play as Team Red: +10% tool speed, crimson RED-18 tools, PACK-STACK flex. Swap characters anytime.`},...hr],b6=(e,t)=>t>0?Math.min(1,e/t):1;function x6(e,t){switch(e){case`demo`:return b6(t.demo.broken,t.demo.total);case`drywall`:return b6(t.drywall.placed,t.drywall.total);case`screws`:return b6(t.screws.driven,t.screws.total);case`tile`:return t.tile.groutRequired?b6(t.tile.placed+t.tile.grouted,t.tile.total*2):b6(t.tile.placed,t.tile.total);case`cabinets`:return b6(t.cabinets.placed,t.cabinets.total);case`paint`:return b6(t.paint.coveragePct,80);case`carpentry`:return b6(t.carpentry.placed,t.carpentry.total);case`caulk`:return b6(t.caulk.coveragePct,85)}}function S6(e,t){let n=0,r=0;for(let i of e.tasks)n+=x6(i.id,t)*i.weight,r+=i.weight;return Math.floor(n/r*100+1e-6)}function C6(e,t){return e.tasks.find(e=>x6(e.id,t)<1)??null}function w6(){return{demo:{broken:0,total:0},drywall:{placed:0,total:0},screws:{driven:0,overDriven:0,total:0},tape:{total:0,finished:0,bare:!1},patch:{holes:0,finished:0,refund:0},caulk:{coveragePct:0,beadSegments:0,messyCount:0},paint:{coveragePct:0,oversprayCount:0,wallCount:0},tile:{placed:0,crooked:0,total:0,grouted:0,hazy:0},cabinets:{placed:0,crooked:0,total:0},carpentry:{placed:0,total:0,deckPlanks:0,stairTreads:0,railingPlaced:!1,deckHeight:0},hazards:0}}var T6=(e,t)=>Math.min(t,Math.max(0,e));function E6({stats:e,hasDeck:t}){let n=0;n+=T6(e.screws.overDriven*3,20),n+=T6(e.caulk.messyCount*1.5,20),n+=T6(e.paint.oversprayCount*1.2,16),n+=T6(e.tile.crooked*1.6,22),n+=T6(e.cabinets.crooked*6,24),n+=T6(e.hazards*6-e.patch.refund,24),e.tape.bare&&(n+=10),e.tile.total>0&&e.tile.placed===e.tile.total&&(e.tile.grouted<e.tile.placed&&(n+=8),e.tile.hazy>0&&(n+=4)),t&&e.carpentry.stairTreads>0&&!e.carpentry.railingPlaced&&(n+=12),e.sim&&(n+=T6(e.sim.broken.length*10,30));let{fence:r}=e.carpentry;return r&&(n+=T6(r.crookedPosts*4,16),n+=T6(r.dryPours*1.5,8),n+=T6(r.unevenPickets*.4,10),r.gateSag>0&&(n+=4)),Math.round(T6(n,100))}var eb=`Hustle cash`,tb=`Tip: “guy’s got the good gear”`,nb={"CERTIFIED CRAFTSMAN":`Wait, this is… level? I'm raising the rent $400. Here's your check.`,"CERTIFIED LANDLORD SPECIAL":`Looks terrible... here's your check, listing it for $1,950/mo!`,"CAULK & PRAY":`I can't tell where the caulk ends and the building starts. Love it.`,"OSHA VIOLATION":`I didn't see anything, you didn't see anything. Cash okay?`,"STAIRCASE TO ER":`No railing? That's an open-concept staircase. Tenant signs a waiver.`,"GOT PAID ANYHOW!":`It's half a remodel. I'll call it 'industrial'. Here's your money.`},rb=[{id:`destructibleEverything`,label:`Destructible Everything`,desc:`The hammer breaks appliances, cabinets, tile, thinset and the wall behind it. You break it, you replace it.`},{id:`supplyCosts`,label:`Supply Costs`,desc:`Paint, screws, caulk, tile and lumber come out of your pay, itemized on the receipt.`},{id:`workdayClock`,label:`Workday Clock`,desc:`Jobs use up an 8 AM to 5 PM day. Finish early and squeeze in another one.`},{id:`cutCorners`,label:`Cut Corners & Callback Risk`,desc:`Get full pay for work that only looks done, then hope nobody gets a callback.`}],ib=e=>({destructibleEverything:e,supplyCosts:e,workdayClock:e,cutCorners:e}),ab=ib(!1),ob=e=>rb.filter(t=>e[t.id]).length,sb=e=>ob(e)>0;function cb(e){let t=e&&typeof e==`object`?e:{};return{destructibleEverything:t.destructibleEverything===!0,supplyCosts:t.supplyCosts===!0,workdayClock:t.workdayClock===!0,cutCorners:t.cutCorners===!0}}var lb={paint:{label:`Paint`,unit:`gal`,cost:38},screw:{label:`Screws`,unit:`ea`,cost:.4},nail:{label:`Framing nails`,unit:`burst`,cost:.5},caulk:{label:`Caulk`,unit:`tube`,cost:6},tape:{label:`Joint tape`,unit:`roll`,cost:4},mud:{label:`Joint mud`,unit:`scoop`,cost:5},thinset:{label:`Thinset`,unit:`scoop`,cost:5},tile:{label:`Tile`,unit:`ea`,cost:4.5},grout:{label:`Grout`,unit:`scoop`,cost:5},sheet:{label:`Drywall sheets`,unit:`ea`,cost:22},patchKit:{label:`Wall patches`,unit:`ea`,cost:9},lumber:{label:`Lumber`,unit:`pc`,cost:8},concrete:{label:`Concrete`,unit:`bag`,cost:6}},ub={ledger:8,joists:8,planks:6,stringers:14,treads:5,railing:18,posts:12,rails:6,pickets:2.5,gate:45},db=32.5,fb=(e,t)=>e*t/db,pb={fridge:{name:`Fridge`,price:650},stove:{name:`Stove`,price:520},hood:{name:`Microwave Hood`,price:140},toilet:{name:`Toilet`,price:280},vanity:{name:`Vanity`,price:280},"vanity-double":{name:`Double Vanity`,price:460},tub:{name:`Bathtub`,price:480},grill:{name:`Grill`,price:160},upper:{name:`Wall Cabinet`,price:150},lower:{name:`Base Cabinet`,price:185},mirror:{name:`Mirror`,price:60},cubby:{name:`Mudroom Cubby`,price:240}},mb=.25,hb=e=>e.reduce((e,t)=>e+t.amount,0),gb=class{entries=new Map;add(e,t,n,r,i){let a=this.entries.get(e)??{label:t,unit:n,qty:0,amount:0};a.qty+=r,a.amount+=i,this.entries.set(e,a)}get lines(){return[...this.entries.values()].map(e=>({label:e.label,detail:e.unit?`${e.qty>=10||Number.isInteger(e.qty)?Math.round(e.qty):e.qty.toFixed(1)} ${e.unit}`:e.qty>1?`×${e.qty}`:``,amount:Math.round(e.amount)})).filter(e=>e.amount>0)}get total(){return hb(this.lines)}},_b=class{config;materials=new gb;damages=new gb;minutes=0;constructor(e=ab){this.config=e}on(e){return this.config[e]}use(e,t=1,n=lb[e].cost){if(!this.on(`supplyCosts`)||!(t>0))return;let{label:r,unit:i}=lb[e];this.materials.add(e,r,i,t,t*n)}usePiece(e){if(e!==`holes`){if(e===`concrete`)return this.use(`concrete`);this.use(`lumber`,1,ub[e]),this.use(`nail`)}}coverCabinet(){this.on(`destructibleEverything`)&&this.damages.add(`cover`,`Unquoted cabinet over a hole`,``,1,185)}replace(e){this.on(`destructibleEverything`)&&this.damages.add(`replace-${e}`,`Replacement: ${pb[e].name}`,``,1,pb[e].price)}get costLines(){return[...this.on(`supplyCosts`)?this.materials.lines:[],...this.on(`destructibleEverything`)?this.damages.lines:[]]}get cost(){return hb(this.costLines)}},vb=959,yb=(e=1)=>({day:e,minute:0,jobsToday:0,netToday:0}),bb=e=>e.minute>=540,xb=(e,t)=>({...e,jobsToday:e.jobsToday+1,netToday:e.netToday+t}),Sb=e=>yb(e.day+1),Cb=e=>`Day ${e.day} · ${function(e){let t=480+Math.floor(e),n=Math.floor(t/60)%24;return`${n%12||12}:${String(t%60).padStart(2,`0`)} ${n<12?`AM`:`PM`}`}(e.minute)}${bb(e)?` OT`:``} · Jobs Today: ${e.jobsToday}`;function wb(e){let t=Math.round(e);return t<60?`${t}m`:`${Math.floor(t/60)}h ${String(t%60).padStart(2,`0`)}m`}function Tb(e){if(!e||typeof e!=`object`)return;let t=e=>typeof e==`number`&&Number.isFinite(e);if(t(e.day)&&t(e.minute)&&t(e.jobsToday)&&t(e.netToday))return{day:Math.max(1,Math.floor(e.day)),minute:Math.min(vb,Math.max(0,e.minute)),jobsToday:Math.max(0,Math.floor(e.jobsToday)),netToday:Math.round(e.netToday)}}var Eb={screws:.4,paint:.55,caulk:.4,tile:.85},e8=(e,t)=>Math.min(t,e),t8=(e,t,n=`${t}s`)=>`${e} ${e===1?t:n}`;function n8(e,t){let n=[],r=t=>e.tasks.some(e=>e.id===t),i=(e,t,r,i,a=0)=>void n.push({id:e,label:t,risk:r,minutesSaved:i,suppliesSaved:a}),a=e=>e.total-e.placed,o=(e,t)=>lb[e].cost*t,s=t.demo.total-t.demo.broken;r(`demo`)&&s>0&&i(`demo`,`${t8(s,`rotten piece`)} left in`,.3*(s/t.demo.total),s*4);let c=a(t.drywall);r(`drywall`)&&c>0&&i(`drywall`,`${t8(c,`drywall sheet`)} missing`,.2*c,c*18,o(`sheet`,c));let l=t.screws.total-t.screws.driven;r(`screws`)&&l>0&&i(`screws`,`${t8(l,`drywall screw`)} skipped`,.22*(l/t.screws.total),l*.9,o(`screw`,l)),r(`drywall`)&&!c&&t.tape.total>t.tape.finished&&i(`tape`,`Seam not taped or mudded`,.08,20,o(`tape`,1)+o(`mud`,3));let u=a(t.tile);r(`tile`)&&u>0&&i(`tile`,`${t8(u,`tile`)} missing`,.25*(u/t.tile.total),u*2.5,o(`tile`,u)+o(`thinset`,u/6));let d=t.tile.placed-t.tile.grouted;r(`tile`)&&d>0&&i(`grout`,`Grout skipped on ${t8(d,`tile`)}`,.14*(d/t.tile.total),d*1.2,o(`grout`,d/6));let f=a(t.cabinets);r(`cabinets`)&&f>0&&i(`cabinets`,`${t8(f,`cabinet`)} not installed`,.3*(f/t.cabinets.total),f*14);let p=1-x6(`paint`,t);r(`paint`)&&p>.005&&i(`paint`,`Thin paint, ${Math.round(t.paint.coveragePct)}% covered`,.24*p,60*p,o(`paint`,t.paint.wallCount*.3*p));let m=a(t.carpentry);r(`carpentry`)&&m>0&&i(`carpentry`,`${t8(m,`framing piece`)} missing`,.5*(m/t.carpentry.total),m*4,o(`lumber`,m)),i6(e)&&!t.carpentry.railingPlaced&&i(`railing`,`No railing`,.15,20,ub.railing*4);let h=1-x6(`caulk`,t);r(`caulk`)&&h>.005&&i(`caulk`,`Gaps not caulked (${Math.round(h*100)}%)`,.12*h,25*h,o(`caulk`,3*h));let g=t.patch.holes-t.patch.finished;g>0&&i(`holes`,`${t8(g,`wall hole`)} left open`,e8(.12*g,.36),g*18,g*(o(`patchKit`,1)+o(`mud`,1)));let{sim:_}=t;return _?.covered&&i(`covered`,`Cabinet hung over ${t8(_.covered,`hole`)}`,e8(.1*_.covered,.25),_.covered*18,_.covered*(o(`patchKit`,1)+o(`mud`,1))),_?.loose&&i(`loose`,`${t8(_.loose,`cabinet`)} not screwed down`,e8(.03*_.loose,.12),_.loose*3,o(`screw`,_.loose*2)),_?.broken.length&&i(`broken`,`Smashed ${_.broken.map(e=>pb[e].name).join(`, `)}`,e8(.25*_.broken.length,.6),_.broken.length*10),n}function r8(e){if(!e.length)return 0;let t=e.reduce((e,t)=>e*(1-t.risk),1);return Math.min(95,Math.max(1,Math.round((1-t)*100)))}var i8=.4;function a8(e,t){if(e?.id!==`tile`||!t.sim)return e;let{blocked:n,screwPatch:r}=t.sim;return n&&t.tile.placed+n>=t.tile.total?r?{...e,tool:`impact`,label:`Screw the patch`,hint:`Three screws hold it`}:{...e,tool:`sheet`,label:`Patch the wall`,hint:`No tile over a hole: backer, patch, screws`}:t.tile.groutRequired&&t.tile.placed===t.tile.total?{...e,label:`Grout the tile`,hint:`Press R for the grout float, then drag`}:e}function o8({run:e,job:t,stats:n,lines:r,workday:i,roll:a}){if(!sb(e.config))return null;let o=e=>e.label===`Hustle cash`||e.label===`Tip: “guy’s got the good gear”`,s=e=>e.reduce((e,t)=>e+t.amount,0),c=s(r.filter(o)),l=s(r)-c,u=[...e.costLines,...e.on(`destructibleEverything`)?function(e){if(!e.length)return[];let t=e.map(e=>({label:`Landlord bought: ${pb[e].name}`,detail:``,amount:pb[e].price}));return[...t,{label:`Landlord’s errand fee`,detail:`${mb*100}%`,amount:Math.round(hb(t)*mb)}]}(n.sim?.broken??[]):[]],d=hb(u),f=e.on(`cutCorners`)?function(e,t,n,r){let i=r8(e),a=Math.round(e.reduce((e,t)=>e+t.minutesSaved,0)),o=Math.round(e.reduce((e,t)=>e+t.suppliesSaved,0)),s=i/100,c=r>=s?`passed`:r<s*i8?`failed`:`minor`,l=a+o,u=c===`passed`?0:c===`minor`?Math.max(t*.05,l*.5):Math.max(t*.2,l*1.5),d=Math.round(Math.min(u,n*(c===`failed`?.75:.3))),f=e.length?c===`passed`?`Passed Inspection — Landlord didn’t look close!`:c===`minor`?`Minor Callback — Docked $${d}`:`Failed Inspection — Callback Charge -$${d}`:`Passed Inspection — Nothing to find!`;return{shortcuts:[...e],riskPct:i,outcome:c,message:f,charge:d,minutesSaved:a,suppliesSaved:o}}(n8(t,n),t.base,l+c,a):null,p=l+c-d-(f?.charge??0);return{gross:l,tips:c,costs:u,costTotal:d,callback:f,net:p,day:e.on(`workdayClock`)?{minutes:e.minutes,after:xb(i,p)}:null}}var s8=[{id:`demo`,key:`1`,name:`RYO-BRO Demo Combo`,short:`Demo`,cordless:!0},{id:`sheet`,key:`2`,name:`Drywall Sheet`,short:`Drywall`,cordless:!1},{id:`impact`,key:`3`,name:`RYO-BRO 18V Impact`,short:`Impact`,cordless:!0},{id:`caulk`,key:`4`,name:`RYO-BRO Caulk Gun`,short:`Caulk`,cordless:!0},{id:`paint`,key:`5`,name:`Paint Roller`,short:`Paint`,cordless:!1},{id:`tile`,key:`6`,name:`Trowel & Tile`,short:`Tile`,cordless:!1},{id:`cabinet`,key:`7`,name:`Cabinets & Drill`,short:`Cabinet`,cordless:!0},{id:`carpentry`,key:`8`,name:`RYO-BRO Framing Nailer`,short:`Build`,cordless:!0}],c8=[{name:`Landlord Beige`,hex:`#e8dcc4`},{name:`Flipped Gray`,hex:`#c2c7cc`},{name:`Hospital Mint`,hex:`#c7e3d4`},{name:`Cursed Eggshell`,hex:`#f4eed8`}];function l8(e){let t=()=>(e.flushInput(),e.session);return{getState(){let n=t(),{hazards:r,...i}=n?n.level.stats():w6(),a={...i,hazards:r},o=n?.level.paint;return{screen:e.screen,jobId:n?.job.id??null,cash:e.save.bank+(n&&e.screen===`playing`?n.hustle:0),tool:n?.tool??null,hands:n?{sheet:n.hands.sheet.mode,carpentry:n.hands.carpentry.mode}:null,cameraMode:e.cameraMode,paintColor:o?.color.name??c8[0].name,player:n?{x:n.body.x,y:n.body.y,z:n.body.z,yaw:n.yaw,pitch:n.pitch,onGround:n.body.onGround}:{x:0,y:0,z:0,yaw:0,pitch:0,onGround:!0},...i,hazards:r,shoddyScore:n?E6({stats:a,hasDeck:i6(n.job)}):0,jobProgressPct:n?S6(n.job,a):0,verdict:e.inspection?.verdict??null}},getSimLab(){let n=t(),r=n?.sim.on(`cutCorners`)?n8(n.job,n.level.stats()):[];return{active:sb(e.simConfig),config:{...e.simConfig},panelOpen:e.labOpen,costs:n?.sim.costLines??[],costTotal:n?.sim.cost??0,workday:{...e.workday},jobMinutes:n?.sim.minutes??0,shortcuts:r,riskPct:r8(r),fixtures:(n?.level.fixtures.items??[]).map(e=>({id:e.id,kind:e.kind,state:e.state,x:e.group.position.x,y:e.group.position.y,z:e.group.position.z})),tiles:(n?.level.tile?.slots??[]).map(e=>({id:e.id,x:e.x,y:e.y,z:e.z,stage:e.stage,grouted:e.grouted,hole:e.hole?.state??null})),receipt:e.receipt}},openSimLab(){e.openLab()},closeSimLab(){e.closeLab()},setSim(t,n){e.setSim(t,n)},setAllSim(t){e.setAllSim(t)},replaceBroken(){e.replaceBroken()},setInspectionRoll(t){e.roll=t===null?Math.random:()=>t},getTargets(){let e=t(),n=e?.level,r=n?.trades;return{demo:r?.demo?.targets()??[],drywallBays:r?.sheet?.targets()??[],screws:r?.impact?.targets()??[],holes:n?.patches.targets()??[],tapeSeam:n?.drywall?.tape.ready?{start:{x:n.drywall.faceX,y:1.22,z:n.drywall.site.z+1.21},end:{x:n.drywall.faceX,y:1.22,z:n.drywall.site.z-1.21}}:null,caulkSeams:n?.caulk.seamEnds()??[],paintWalls:(n?.paint?.counted??[]).map(e=>{let{center:t,w:n,h:r}=e.opts,i={x:e.normal.z,z:-e.normal.x},a=(e,a)=>({x:t.x+i.x*e*n/2,y:t.y+a*r/2,z:t.z+i.z*e*n/2});return{id:e.opts.id,enabled:e.enabled,coveragePct:e.measure(),center:{x:t.x,y:t.y,z:t.z},normal:{x:e.normal.x,y:0,z:e.normal.z},width:n,height:r,bottomLeft:a(-1,-1),bottomRight:a(1,-1),topLeft:a(-1,1),topRight:a(1,1),stand:{x:t.x+e.normal.x*2.6,y:0,z:t.z+e.normal.z*2.6}}}),paintTray:n?.paint?{x:n.paint.trayPos.x,y:.05,z:n.paint.trayPos.z}:null,tileSlots:r?.tile?.targets()??[],cabinetAnchors:r?.cabinet?.targets()??[],carpentry:r?.carpentry?.targets()??[],stairBottom:e&&i6(e.job)?n.waypoints.stairBottom:null,stairTop:e&&i6(e.job)?n.waypoints.stairTop:null}},lookAt(n,r,i){let a=t();if(!a)return;let o=n-a.body.x,s=r-(a.body.y+1.62),c=i-a.body.z;a.yaw=Math.atan2(-o,-c),a.pitch=Math.max(-1.45,Math.min(1.45,Math.atan2(s,Math.hypot(o,c)))),e.snapCamera()},teleport(n,r,i){let a=t();if(!a)return;let o=m4(n,i,r),s=a.collision.heightAt(n,i,r);o.onGround=Math.abs(s-r)<.05,Object.assign(a.body,o),e.snapCamera()},selectTool(t){e.selectTool(t)},setCameraMode(t){e.setCameraMode(t),e.snapCamera()},projectToScreen(t,n,r){return e.snapCamera(),e.project(t,n,r)}}}var u8=class extends ea{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new nu;e.deleteAttribute(`uv`);let t=new B({side:1}),n=new B,r=new pm(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new R(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new il(e,n,6),o=new vi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new R(e,d8(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new R(e,d8(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new R(e,d8(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new R(e,d8(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new R(e,d8(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new R(e,d8(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function d8(e){return new np({color:0,emissive:0xffffff,emissiveIntensity:e})}var f8=[`sheet`,`carpentry`],p8={sheet:[`wood`,`drywall`,`mud`],carpentry:[`shovel`,`concrete`,`driver`]},m8={wood:`2x4 Stud`,drywall:`Sheet`,mud:`Mud & Knife`,shovel:`Shovel`,concrete:`Concrete`,driver:`Driver`},h8={sheet:`Drywall`,carpentry:`Build`},g8={wood:`stud`,drywall:`sheet`,mud:`mudpan`,shovel:`shovel`,concrete:`concrete`,driver:`carpentry`},_8=e=>e===`sheet`||e===`carpentry`;function v8(e,t){let n=e.locked&&t.done<=e.done,r=n?e.mode:t.mode;return r===e.mode&&n===e.locked&&t.done===e.done?e:{mode:r,locked:n,done:t.done}}var y8=(e,t)=>_8(e)?g8[t[e].mode]:e,b8=(e,t)=>_8(e)?`${h8[e]} · ${m8[t[e].mode]}`:null,x8={backer:`wood`,patch:`drywall`,tape:`mud`,mud:`mud`},S8=`got-paid-save-v1`,C8={milchaukee:`teamred`},w8=e=>typeof e==`string`&&Object.hasOwn(C8,e)?C8[e]:e;function T8(e){return e.character===`teamred`&&e.upgrades.includes(`teamred`)?`teamred`:`hipster`}var E8=e=>e.upgrades.includes(`teamred`),ex=(e,t)=>e.autoTurn??t;function tx(){return{bank:0,upgrades:[],completed:{},muted:!1}}function nx(e){let t=tx();if(!e)return t;try{let n=JSON.parse(e);if(!n||typeof n!=`object`)return t;if(typeof n.bank==`number`&&Number.isFinite(n.bank)&&(t.bank=Math.max(0,Math.round(n.bank))),Array.isArray(n.upgrades)){let e=new Set(n.upgrades.map(w8));t.upgrades=y6.map(e=>e.id).filter(t=>e.has(t))}if(n.completed&&typeof n.completed==`object`)for(let{id:e}of _6)typeof n.completed[e]==`number`&&(t.completed[e]=n.completed[e]);t.muted=n.muted===!0,typeof n.autoTurn==`boolean`&&(t.autoTurn=n.autoTurn);let r=w8(n.character);(r===`hipster`||r===`teamred`&&E8(t))&&(t.character=r);let i=cb(n.simLab);sb(i)&&(t.simLab=i);let a=Tb(n.workday);a&&(t.workday=a)}catch{return tx()}return t}function rx(e){try{localStorage.setItem(S8,JSON.stringify(e))}catch{}}var ix=(e,t=`0 0 32 32`)=>`<svg viewBox="${t}" aria-hidden="true">${e}</svg>`,ax=`#b5f500`,ox=`#3b4249`,sx=`#cfd5da`,cx=(e,t)=>`<rect x="${e}" y="${t}" width="10" height="5" rx="1.2" fill="${ox}"/><rect x="${e+1.6}" y="${t+1.7}" width="6.8" height="1.4" fill="${ax}"/>`,lx={demo:ix(`<g transform="rotate(38 16 16)"><rect x="14" y="8" width="4" height="13" fill="${sx}"/><rect x="8" y="3" width="13" height="6" rx="1" fill="${sx}"/><path d="M21 4l5-1-2 4-3 1z" fill="${sx}"/><rect x="12.6" y="14" width="6.8" height="9" rx="2" fill="${ax}"/><rect x="13.4" y="22" width="5.2" height="7" rx="1.5" fill="${ox}"/></g>`),sheet:ix(`<path d="M7 5l16-2v24l-16 2z" fill="#d6d3c8"/><path d="M23 3l3 1.5v23L23 27z" fill="#8c897f"/><path d="M10 11l10-1.2M10 15l7-.8" stroke="#8c897f" stroke-width="1.6"/><circle cx="10" cy="24" r="1" fill="#555"/><circle cx="20" cy="22.7" r="1" fill="#555"/>`),impact:ix(`<rect x="9" y="7" width="15" height="8" rx="3" fill="${ax}"/><path d="M9 8L5.5 9.6v3L9 14z" fill="${ox}"/><rect x="1" y="10.4" width="5" height="1.5" fill="${sx}"/><path d="M17 14h6l1.5 10h-6z" fill="${ox}"/>${cx(16.5,23.5)}`),caulk:ix(`<rect x="6" y="8" width="15" height="6" rx="1" fill="#f7f7f2"/><path d="M6 9.4L0.8 11 6 12.6z" fill="#fff"/><rect x="20" y="7" width="7" height="8" rx="2" fill="${ax}"/><path d="M20 14h6l1 10h-5.5z" fill="${ox}"/><rect x="5" y="14" width="16" height="1.6" fill="${ox}"/>${cx(19,23.5)}`),paint:ix(`<rect x="4" y="4" width="20" height="8" rx="2.5" fill="var(--paint, #e8dcc4)"/><path d="M24 8h4v7H16v4" fill="none" stroke="${sx}" stroke-width="1.8"/><rect x="13.6" y="18.5" width="4.8" height="11" rx="2" fill="${ax}"/>`),tile:ix(`<rect x="3" y="4" width="11" height="11" rx="1" fill="#f6f8f7"/><rect x="16" y="3.4" width="11" height="11" rx="1" fill="#2f9aa2" transform="rotate(7 21 9)"/><path d="M4 18h18v7H4z" fill="${sx}"/><path d="M4 25h2.6v2.4H4zm5 0h2.6v2.4H9zm5 0h2.6v2.4H14zm5 0h2.6v2.4H19z" fill="${sx}"/><rect x="20" y="19.6" width="10" height="3.8" rx="1.8" fill="${ax}"/>`),cabinet:ix(`<rect x="4" y="5" width="24" height="21" rx="1.5" fill="#e9ece8"/><rect x="6" y="7.4" width="9.2" height="16" rx="1" fill="#b9c4c2"/><rect x="16.8" y="8.4" width="9.2" height="16" rx="1" fill="#b9c4c2" transform="rotate(5 21 16)"/><circle cx="13.4" cy="15.6" r="1.2" fill="#caa24a"/><circle cx="18.8" cy="16.6" r="1.2" fill="#caa24a"/>`),carpentry:ix(`<path d="M3 27v-5h6v-5h6v-5h6V7h8" fill="none" stroke="#d6a868" stroke-width="3.4"/><path d="M3 29h26V10" fill="none" stroke="#8a5b2a" stroke-width="1.6"/><path d="M8 4l3 6-3-1.4L5 10z" fill="${ax}"/>`)},ux={wood:ix(`<g transform="rotate(-38 16 16)"><rect x="1" y="12" width="26" height="8" fill="#d6a868"/><path d="M27 12l4 2v8l-4-2z" fill="#f0cf96"/><path d="M1 20h26l4 2H5z" fill="#8a5b2a"/><path d="M4 14.6h17M8 17.4h16" stroke="#8a5b2a" stroke-width="1"/></g>`),drywall:lx.sheet,mud:ix(`<path d="M2 17h20l-3 10H5z" fill="${sx}"/><path d="M2 17c3-5 6-1 9-4 4-2 6 3 11 4z" fill="#fff"/><path d="M15 5l9 3-3 7-10-6z" fill="#8f989f"/><path d="M23 9l7-6" stroke="${ax}" stroke-width="4" stroke-linecap="round"/>`),shovel:ix(`<path d="M25 4L13 17" stroke="#d6a868" stroke-width="3"/><path d="M21.5 2.5l7 7" stroke="${ax}" stroke-width="3.4" stroke-linecap="round"/><path d="M10 13l8 7c-2 6-7 9-15 10 1-8 3-14 7-17z" fill="${sx}"/>`),concrete:ix(`<path d="M6 4h20l-1.5 4c2.5 6 2.5 14 0 20H7.5C5 22 5 14 7.5 8z" fill="#d6c199"/><path d="M6 4h20l-1.5 4h-17z" fill="#a88d5c"/><rect x="6" y="12" width="20" height="3" fill="${ax}"/><path d="M10 19h12M12 23h8" stroke="#4a4033" stroke-width="2"/>`),driver:lx.carpentry},dx=e=>ix(`<path d="${e}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`),fx={sound:dx(`M4 12v8h5l7 6V6l-7 6zM21 12c2 2 2 6 0 8M25 8c4 4 4 12 0 16`),muted:dx(`M4 12v8h5l7 6V6l-7 6zM21 12l8 8M29 12l-8 8`),clipboard:dx(`M8 6h16v22H8zM12 3h8v6h-8zM12 15h8M12 20h8`),camera:dx(`M3 10h6l2-4h10l2 4h6v16H3zM16 13a5 5 0 1 0 0 10 5 5 0 0 0 0-10`),exit:dx(`M14 4H5v24h9M20 10l6 6-6 6M11 16h15`),phone:dx(`M9 4l4 7-3 3c2 4 4 6 8 8l3-3 7 4c0 3-2 5-5 5C12 28 4 20 4 9c0-3 2-5 5-5`),arrow:ix(`<path d="M16 3l9 14h-6v12h-6V17H7z" fill="currentColor"/>`),check:dx(`M5 17l7 7L27 8`),flask:dx(`M12 4h8M13.5 4v8L6 25c-1 2 0 3 2 3h16c2 0 3-1 2-3l-7.5-13V4M10 19h12`),swap:dx(`M5 12h19l-5-6M27 20H8l5 6`)},px=e=>`$${Math.round(e).toLocaleString(`en-US`)}`;function mx(e,t){let n=T8(e);return`<div class="char-switch ${t}" role="group" aria-label="Choose character">
          <button data-char="hipster" aria-pressed="${n===`hipster`}"><i class="swatch lime-swatch"></i>Hipster <small>RYO-BRO</small></button>
          <button data-char="teamred" aria-pressed="${n===`teamred`}"><i class="swatch red-swatch"></i>Team Red <small>RED-18</small></button>
        </div>`}var hx=e=>Math.round(e)<0?`-${px(-e)}`:px(Math.abs(e));function gx(e=yb()){return`<div class="workday-strip${bb(e)?` over`:``}">
          <span><b>${Cb(e)}</b><small>${bb(e)?`Quitting time. `:``}Today’s net: ${hx(e.netToday)}</small></span>
          <button class="btn" data-next-day>Start Day ${e.day+1}</button>
        </div>`}var _x=(e,t,n=``)=>`<li${n?` class="${n}"`:``}><span>${e}</span><b>${t}</b></li>`;function vx(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r}var yx=class{act;title;play;payout;lab;toasts;pops;job=p6[0];tab=`jobs`;lastView=``;filter=`all`;cache=new Map;refs={};confirmT=0;quitT=0;stampTimer=0;constructor(e,t){this.act=t,this.title=vx(`section`,`screen title-screen`),this.play=vx(`section`,`screen play-screen`),this.payout=vx(`section`,`screen payout-screen`),this.lab=vx(`section`,`screen lab-screen`),this.lab.hidden=!0,this.toasts=vx(`div`,`toasts`),this.toasts.setAttribute(`role`,`status`),this.pops=vx(`div`,`pops`),e.append(this.title,this.play,this.payout,this.pops,this.toasts,this.lab),this.buildPlay(),e.addEventListener(`pointerup`,()=>document.activeElement?.blur())}show(e){this.title.hidden=e!==`title`,this.play.hidden=e!==`playing`,this.payout.hidden=e!==`payout`,this.pops.replaceChildren(),e!==`payout`&&this.toasts.replaceChildren()}renderTitle(e,t){let n=`${this.tab}/${this.filter}`,r=n===this.lastView?this.title.querySelector(`.hub-list`)?.scrollTop??0:0;this.lastView=n;let i=_6.filter(e=>this.filter===`all`||e.category===this.filter).map(t=>{let n=e.completed[t.id];return`<button class="job-card" data-job="${t.id}">
        <span class="job-pay">${px(t.base)}</span>
        <span class="job-main"><b>${t.name}</b><span class="job-tag">${t.realBasis} · ${t.dimensionsLabel}</span><span class="job-blurb">${t.blurb}</span></span>
        <span class="job-go">${n?`<em>Best ${px(n)}</em>`:``}Start</span>
      </button>`}).join(``),a=(e,t)=>`<button data-cat="${e}" aria-pressed="${this.filter===e}">${t}</button>`,o=`<div class="filters" role="group" aria-label="Filter jobs">${a(`all`,`All (${_6.length})`)}${v6.map(e=>a(e.id,e.label)).join(``)}</div>`,s=E8(e);this.title.innerHTML=`
      <div class="hub">
        <header class="logo"><h1>GOT PAID</h1><p>Ghetto Remodel Simulator</p></header>
        <div class="hub-bar">
          <div class="tabs" role="tablist">
            <button role="tab" data-tab="jobs" aria-selected="${this.tab===`jobs`}">Jobs</button>
            <button role="tab" data-tab="shop" aria-selected="${this.tab===`shop`}">Tool Shop</button>
          </div>
          <span class="bank" title="Bank balance">${px(e.bank)}</span>
          <button class="icon-btn" data-mute aria-label="Toggle sound">${e.muted?fx.muted:fx.sound}</button>
        </div>
        ${s?mx(e,`hub-switch`):``}
        ${e.simLab?.workdayClock?gx(e.workday):``}
        ${this.tab===`jobs`?o:``}
        <div class="hub-list">${this.tab===`jobs`?i:function(e){let t=hu(e.upgrades).length,n=`<header class="shop-aisle">
        <span><b>Just in case I need it one day</b><small>${t>=hr.length?`Garage museum curator`:t>=7?`Needs a bigger truck`:t>=4?`Knows the rep by name`:t>=1?`It was on sale`:`Nothing yet. What if you need it?`}</small></span>
        <span class="flex-count" title="Just-in-case gear owned">Flex <b>${t}/${hr.length}</b></span>
      </header>`,r=t=>y6.filter(e=>!!e.perk===t).map(t=>function(e,t){let n=e.upgrades.includes(t.id),r=e.bank>=t.price,i=t.id===`teamred`,a=i||!!t.perk,o=i&&T8(e)===`teamred`?`Equipped`:`Owned`;return`<div class="shop-row${n?` owned`:``}${a?` shop-red`:``}">
        <span class="shop-main"><b>${t.name}</b><span>${t.desc}</span>${t.perk?`<em>${t.perk}</em>`:``}</span>
        <button class="btn ${r&&!n?a?`red`:`lime`:``}" data-buy="${t.id}" ${n||!r?`disabled`:``}>${n?o:px(t.price)}</button>
        ${i&&n?mx(e,`shop-switch`):``}
      </div>`}(e,t)).join(``);return r(!1)+n+r(!0)}(e)}</div>
        <div class="hub-opts">
          <p class="hub-foot">${this.tab===`jobs`?`Do your best, caulk the rest.`:T8(e)===`teamred`?`All sales final. All tools red. Obviously.`:`All sales final. All tools lime.`}</p>
          ${function(e){let t=ob(e);return`<button class="lab-btn${t?` on`:``}" data-lab>Test Mode (Sim Lab)${t?`: ${t} on`:``}</button>`}(e.simLab??ab)}
          <button class="auto-turn" data-auto aria-pressed="${t}" title="Pushing the stick sideways also turns the camera">Auto-Turn: ${t?`On`:`Off`}</button>
        </div>
      </div>`,this.title.querySelector(`.hub-list`).scrollTop=r,this.title.querySelectorAll(`[data-job]`).forEach(e=>e.onclick=()=>this.act.startJob(e.dataset.job)),this.title.querySelectorAll(`[data-cat]`).forEach(n=>n.onclick=()=>{this.filter=n.dataset.cat,this.renderTitle(e,t)}),this.title.querySelectorAll(`[data-char]`).forEach(e=>e.onclick=()=>this.act.setCharacter(e.dataset.char)),this.title.querySelectorAll(`[data-buy]`).forEach(e=>e.onclick=()=>this.act.buy(e.dataset.buy)),this.title.querySelectorAll(`[data-tab]`).forEach(n=>n.onclick=()=>{this.tab=n.dataset.tab,this.renderTitle(e,t)}),this.title.querySelector(`[data-lab]`).onclick=()=>this.act.openLab();let c=this.title.querySelector(`[data-next-day]`);c&&(c.onclick=()=>this.act.nextDay()),this.title.querySelector(`[data-mute]`).onclick=()=>this.act.toggleMute(),this.title.querySelector(`[data-auto]`).onclick=()=>this.act.setAutoTurn(!t)}buildPlay(){this.play.innerHTML=`
      <div class="topbar">
        <div class="chip cash" title="Bank + hustle"><b data-r="cash"></b><i data-r="hustle"></i></div>
        <div class="chip prog"><span>Job</span><b data-r="prog"></b></div>
        <div class="chip shoddy"><span>Shoddy</span><div class="meter"><div data-r="shoddyBar"></div></div><b data-r="shoddy"></b></div>
        <div class="top-btns">
          <button class="icon-btn" data-a="mute" data-r="mute" aria-label="Toggle sound"></button>
          <button class="icon-btn" data-a="lab" aria-label="Test Mode (Sim Lab)" title="Test Mode (T)">${fx.flask}</button>
          <button class="icon-btn" data-a="clip" aria-label="Job checklist">${fx.clipboard}</button>
          <button class="icon-btn" data-a="cam" data-r="cam" aria-label="Toggle third person">${fx.camera}</button>
          <button class="icon-btn" data-a="quit" data-r="quit" aria-label="Walk off the job">${fx.exit}</button>
        </div>
      </div>
      <button class="call" data-a="call" data-r="call">${fx.phone}<span data-r="callText">Call Landlord</span></button>
      <div class="simbar" data-r="simbar" hidden>
        <button class="sim-badge" data-a="lab" title="Open the Sim Lab (T)">TEST MODE</button>
        <span class="sim-pill" data-r="supplies" title="Spent on this job so far"></span>
        <span class="sim-pill" data-r="clock"></span>
        <span class="sim-pill" data-r="risk" title="Chance of a callback if you turned it in right now"></span>
        <button class="sim-replace" data-a="replace" data-r="replace"></button>
      </div>
      <div class="hint" data-r="hint"><span class="hint-arrow" data-r="arrow">${fx.arrow}</span><button data-a="hintTool" data-r="hintText"></button></div>
      <aside class="clipboard" data-r="clip"><h2 data-r="jobName"></h2><p class="job-sub" data-r="jobSub"></p><ul data-r="tasks"></ul><p class="keys">
        <kbd>WASD</kbd> move <kbd>Q</kbd><kbd>E</kbd> / right-drag look<br><kbd>Click</kbd> use tool <kbd>R</kbd> mode <kbd>V</kbd> view<br><kbd>Space</kbd> jump <kbd>L</kbd> mouse-lock <kbd>Tab</kbd> hide</p></aside>
      <div class="reticle"></div>
      <div class="mode" data-r="mode">
        <button class="held" data-a="held" data-r="held" hidden><kbd data-r="heldKey"></kbd><b data-r="heldText"></b><i>${fx.swap}</i><small>tap to swap</small></button>
        <button class="mode-btn" data-a="mode"><kbd>R</kbd><span data-r="modeText"></span></button>
        <span class="swatches" data-r="swatches">${c8.map((e,t)=>`<button data-swatch="${t}" style="background:${e.hex}" aria-label="${e.name}" title="${e.name}"></button>`).join(``)}</span>
        <span class="load" data-r="load" title="Paint on roller"><i data-r="loadBar"></i></span>
        <button class="battery" data-a="battery" data-r="battery" aria-label="Slap in a fresh battery" title="Slap-swap battery (B)"><i></i><i></i><i></i><i></i></button>
      </div>
      <nav class="hotbar">${s8.map(e=>`<button data-tool="${e.id}" aria-label="${e.name}" title="${e.name}"><kbd>${e.key}</kbd><i class="slot-icon">${lx[e.id]}</i><span>${e.short}</span>${_8(e.id)?`<u class="pips">${p8[e.id].map(()=>`<s></s>`).join(``)}</u>`:``}</button>`).join(``)}</nav>
      <div class="stick" data-r="stick"><div data-r="nub"></div></div>
      <div class="touch-btns">
        <button class="round" data-a="cam" aria-label="Toggle third person">3P</button>
        <button class="pill off" data-a="mode" data-r="pill" aria-label="Tool mode"></button>
        <button class="use" data-r="use">USE</button>
      </div>`,this.play.querySelectorAll(`[data-r]`).forEach(e=>this.refs[e.dataset.r]=e);let e={mute:()=>this.act.toggleMute(),clip:()=>this.toggleClipboard(),cam:()=>this.act.toggleCamera(),quit:()=>this.tryQuit(),lab:()=>this.act.openLab(),replace:()=>this.act.replaceBroken(),call:()=>this.tryCall(),mode:()=>this.act.secondary(),battery:()=>this.act.swapBattery(),held:()=>this.heldTool&&this.act.tapTool(this.heldTool),hintTool:()=>this.hintTool&&this.act.selectTool(this.hintTool)};this.play.querySelectorAll(`[data-a]`).forEach(t=>t.onclick=()=>e[t.dataset.a]()),this.play.querySelectorAll(`[data-tool]`).forEach(e=>e.onclick=()=>this.act.tapTool(e.dataset.tool)),this.play.querySelectorAll(`[data-swatch]`).forEach(e=>e.onclick=()=>this.act.setPaint(Number(e.dataset.swatch))),this.play.addEventListener(`contextmenu`,e=>e.preventDefault()),this.bindUse(),this.bindStick()}hintTool=null;heldTool=null;bindUse(){let e=this.refs.use;e.addEventListener(`pointerdown`,t=>{t.preventDefault(),e.setPointerCapture(t.pointerId),e.classList.add(`on`),this.act.use(!0)});for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,()=>{e.classList.remove(`on`),this.act.use(!1)})}bindStick(){let{stick:e,nub:t}=this.refs,n=-1,r=n=>{let r=e.getBoundingClientRect(),i=r.width*.36,a=n.clientX-(r.left+r.width/2),o=n.clientY-(r.top+r.height/2),s=Math.hypot(a,o);s>i&&(a*=i/s,o*=i/s),t.style.transform=`translate(${a}px, ${o}px)`;let c=s<i*.14;this.act.stick(c?0:a/i,c?0:-o/i)};e.addEventListener(`pointerdown`,t=>{t.preventDefault(),n=t.pointerId,e.setPointerCapture(n),r(t)}),e.addEventListener(`pointermove`,e=>e.pointerId===n&&r(e));for(let r of[`pointerup`,`pointercancel`])e.addEventListener(r,()=>{n=-1,t.style.transform=``,this.act.stick(0,0)})}startJob(e){this.job=e,this.cache.clear(),this.refs.jobName.textContent=e.name,this.refs.jobSub.textContent=e.subtitle,this.refs.tasks.innerHTML=e.tasks.map(e=>`<li data-task="${e.id}"><span class="box">${fx.check}</span><span>${e.label}</span><b></b></li>`).join(``);let t=new Set(e.tasks.map(e=>e.tool));this.play.querySelectorAll(`[data-tool]`).forEach(e=>e.classList.toggle(`unused`,!t.has(e.dataset.tool))),this.play.classList.toggle(`clip-open`,window.innerWidth>=1e3&&window.innerHeight>=560),this.resetCall(),this.resetQuit()}toggleClipboard(){this.play.classList.toggle(`clip-open`)}tryCall(){this.lastProgress>=100||this.confirmT?(this.resetCall(),this.act.callLandlord()):(this.refs.callText.textContent=this.lastRisk===null?`Only ${this.lastProgress}% — call anyway?`:`Cut it at ${this.lastProgress}%? ${this.lastRisk}% risk`,this.refs.call.classList.add(`confirm`),this.confirmT=window.setTimeout(()=>this.resetCall(),3500))}resetCall(){clearTimeout(this.confirmT),this.confirmT=0,this.refs.callText.textContent=`Call Landlord`,this.refs.call.classList.remove(`confirm`)}tryQuit(){this.quitT?(this.resetQuit(),this.act.quit()):(this.refs.quit.classList.add(`confirm`),this.toast(`Walk off the job unpaid? Tap the door again.`,`info`),this.quitT=window.setTimeout(()=>this.resetQuit(),3500))}resetQuit(){clearTimeout(this.quitT),this.quitT=0,this.refs.quit.classList.remove(`confirm`)}lastProgress=0;lastRisk=null;diff(e,t,n){this.cache.get(e)!==t&&(this.cache.set(e,t),n(t))}text(e,t){this.diff(e,t,t=>this.refs[e].textContent=t)}setMuted(e){this.refs.mute.innerHTML=e?fx.muted:fx.sound}update(e){this.lastProgress=e.progress,this.text(`cash`,px(e.bank+e.hustle)),this.text(`hustle`,e.hustle>0?`+${Math.round(e.hustle)} hustle`:``),this.text(`prog`,`${e.progress}%`),this.text(`shoddy`,`${e.shoddy}%`),this.diff(`shoddyW`,String(e.shoddy),e=>this.refs.shoddyBar.style.width=`${e}%`),this.diff(`done`,String(e.progress>=100),e=>this.refs.call.classList.toggle(`ready`,e===`true`));let t=e.task;this.hintTool=t?.tool??null;let n=t&&s8.find(e=>e.id===t.tool),r=t?n.id===e.tool?`<b>${t.label}</b> ${t.hint}`:`<b>${t.label}</b> Grab the ${n.short} <kbd>${n.key}</kbd>`:`All done — call the landlord and get paid!`;this.diff(`hintText`,r,e=>this.refs.hintText.innerHTML=e),this.diff(`bearing`,e.bearing===null?`x`:e.bearing.toFixed(1),e=>{this.refs.arrow.style.display=e===`x`?`none`:``,this.refs.arrow.style.transform=`rotate(${e}rad)`}),this.diff(`tool`,`${e.tool}|${t?.tool}`,()=>this.play.querySelectorAll(`[data-tool]`).forEach(n=>{let r=n.dataset.tool===e.tool;n.classList.toggle(`on`,r),n.setAttribute(`aria-pressed`,String(r)),n.classList.toggle(`next`,n.dataset.tool===t?.tool&&!r)})),this.heldTool=e.tool,this.diff(`held`,e.handLabel??``,t=>{this.refs.held.hidden=!t,this.refs.heldText.textContent=t,this.refs.heldKey.textContent=s8.find(t=>t.id===e.tool).key,this.refs.held.setAttribute(`aria-label`,`Holding ${t}. Tap to swap.`)});for(let t of f8)this.diff(`slot-${t}`,e.hands[t].mode,()=>this.drawSlot(t,e.hands));this.diff(`modeText`,e.modeLabel??``,e=>{this.refs.modeText.textContent=e,this.refs.mode.classList.toggle(`no-mode`,!e)}),this.diff(`pill`,e.pillLabel??``,e=>{this.refs.pill.textContent=e,this.refs.pill.classList.toggle(`off`,!e)});let i=e.tool===`paint`;this.diff(`isPaint`,String(i),()=>{this.refs.swatches.hidden=this.refs.load.hidden=!i}),this.diff(`color`,String(e.colorIndex),e=>{this.play.style.setProperty(`--paint`,c8[Number(e)].hex),this.refs.swatches.querySelectorAll(`button`).forEach((t,n)=>t.classList.toggle(`on`,n===Number(e)))}),this.diff(`load`,String(Math.round(e.paintLoad*50)),()=>this.refs.loadBar.style.width=`${e.paintLoad*100}%`),this.diff(`batt`,`${e.cordless}|${Math.ceil(e.battery*4)}|${e.battery<.15}`,()=>{let t=this.refs.battery;t.hidden=!e.cordless,t.classList.toggle(`low`,e.battery<.15),[...t.children].forEach((t,n)=>t.classList.toggle(`lit`,n<Math.ceil(e.battery*4)))}),this.diff(`third`,String(e.third),e=>this.play.querySelectorAll(`[data-a="cam"]`).forEach(t=>t.classList.toggle(`on`,e===`true`))),this.updateSim(e.sim);for(let t of this.job.tasks){let n=Math.floor(x6(t.id,e.stats)*100+1e-6);this.diff(`task-${t.id}`,String(n),()=>{let e=this.refs.tasks.querySelector(`[data-task="${t.id}"]`);e.classList.toggle(`done`,n>=100),e.querySelector(`b`).textContent=`${n}%`})}}updateSim(e){this.lastRisk=e?.risk?.pct??null,this.diff(`simbar`,String(!!e),e=>{this.refs.simbar.hidden=e!==`true`,this.play.classList.toggle(`sim-on`,e===`true`),this.toasts.classList.toggle(`sim-on`,e===`true`)});let t=(e,t)=>this.diff(e,t,t=>{this.refs[e].hidden=!t,this.refs[e].textContent=t});t(`supplies`,e?.supplies==null?``:`Supplies: ${hx(-e.supplies)}`),t(`clock`,e?.workday?Cb(e.workday):``),t(`risk`,e?.risk?e.risk.cuts?`Callback Risk: ${e.risk.pct}% · ${e.risk.cuts} shortcut${e.risk.cuts>1?`s`:``}`:`Callback Risk: 0%`:``),t(`replace`,e?.replace?`Replace ${e.replace.name}: ${px(e.replace.price)} (F)`:``),this.diff(`late`,String(!!e?.workday&&bb(e.workday)),e=>this.refs.clock.classList.toggle(`hot`,e===`true`)),this.diff(`risky`,String((e?.risk?.pct??0)>=40),e=>this.refs.risk.classList.toggle(`hot`,e===`true`))}showLab(e,t){let n=this.lab.contains(document.activeElement)?document.activeElement.dataset.sim:void 0;this.lab.innerHTML=function(e,t){let n=rb.map(t=>`<button class="lab-row" role="switch" data-sim="${t.id}" aria-checked="${e[t.id]}">
          <span><b>${t.label}</b><small>${t.desc}</small></span><i class="knob"></i>
        </button>`).join(``);return`<div class="lab-panel" role="dialog" aria-modal="true" aria-labelledby="lab-title">
      <header><h2 id="lab-title">Test Mode (Sim Lab)</h2><button class="icon-btn" data-lab-close aria-label="Close">✕</button></header>
      <p>${sb(e)?`House rules are on. Pay and progress follow them.`:`Everything is off, so this is the standard game.`}${t?` Job is paused.`:``}</p>
      ${n}
      <div class="row"><button class="btn big" data-sim-all="on">Enable All</button><button class="btn big" data-sim-all="off">Reset All Off</button></div>
      <button class="btn lime big" data-lab-close>${t?`Back to Work`:`Done`}</button>
    </div>`}(e,t),this.lab.hidden=!1,this.lab.onclick=e=>e.target===this.lab&&this.act.closeLab(),this.lab.querySelectorAll(`[data-sim]`).forEach(e=>e.onclick=()=>this.act.setSim(e.dataset.sim,e.getAttribute(`aria-checked`)!==`true`)),this.lab.querySelectorAll(`[data-sim-all]`).forEach(e=>e.onclick=()=>this.act.setAllSim(e.dataset.simAll===`on`)),this.lab.querySelectorAll(`[data-lab-close]`).forEach(e=>e.onclick=()=>this.act.closeLab()),this.lab.querySelector(n?`[data-sim="${n}"]`:`[data-sim]`).focus({preventScroll:!0})}hideLab(){this.lab.hidden=!0,this.lab.replaceChildren()}drawSlot(e,t){let n=this.play.querySelector(`[data-tool="${e}"]`),{mode:r}=t[e];n.querySelector(`.slot-icon`).innerHTML=ux[r],n.querySelectorAll(`.pips s`).forEach((t,n)=>t.classList.toggle(`on`,p8[e][n]===r)),n.title=`${b8(e,t)} (press again to swap)`,n.setAttribute(`aria-label`,n.title)}toast(e,t=`info`){for(let t of this.toasts.children)t.textContent===e&&t.remove();let n=vx(`div`,`toast ${t}`);n.textContent=e,this.toasts.append(n);let r=window.innerHeight<500||window.innerWidth<600?1:3;for(;this.toasts.children.length>r;)this.toasts.firstChild.remove();window.setTimeout(()=>n.classList.add(`out`),2600),window.setTimeout(()=>n.remove(),2950)}pop(e,t,n){this.pops.children.length>10&&this.pops.firstChild.remove();let r=vx(`span`,`pop`);r.textContent=e,r.style.left=`${t}px`,r.style.top=`${n}px`,this.pops.append(r),window.setTimeout(()=>r.remove(),900)}renderPayout(e,t,n,r,i=null){let a=i?.net??e.total,o=!!i?.day&&bb(i.day.after);this.payout.innerHTML=`
      <div class="receipt${i?` with-sim`:``}">
        <h2>${t.name}</h2>
        <div class="verdict" data-v="${e.verdict}"><span>${e.verdict}</span></div>
        <blockquote>“${e.quote}”<cite>— The Landlord</cite></blockquote>
        <div class="scores"><span>Job done <b>${e.progress}%</b></span><span>Shoddy meter <b>${e.shoddy}%</b></span></div>
        <ul class="lines">${e.lines.map(e=>`<li><span>${e.label}</span><b>${px(e.amount)}</b></li>`).join(``)}<li class="total"><span>Check total</span><b>${px(e.total)}</b></li></ul>
        ${i?function(e){let t=[];e.costs.length&&t.push(`<h3>Supplies & Damages</h3><ul class="lines">${e.costs.map(e=>_x(`${e.label}${e.detail?` <small>${e.detail}</small>`:``}`,hx(-e.amount))).join(``)}${_x(`Total costs`,hx(-e.costTotal),`total`)}</ul>`);let n=e.callback;if(n){let e=n.shortcuts.length?`<p class="saved">Corners cut saved about ${wb(n.minutesSaved)} and ${px(n.suppliesSaved)} in supplies.</p>`:``;t.push(`<h3>Inspection <small>Callback risk ${n.riskPct}%</small></h3>
        ${n.shortcuts.length?`<ul class="lines cuts">${n.shortcuts.map(e=>_x(e.label,`${Math.max(1,Math.round(e.risk*100))}%`)).join(``)}</ul>`:``}${e}
        <p class="outcome ${n.outcome}">${n.message}</p>`)}if(t.push(`<h3>Net Profit</h3><ul class="lines">${_x(`Gross pay`,px(e.gross))}${_x(`Tips & hustle`,px(e.tips))}${e.costTotal?_x(`Supplies & damages`,hx(-e.costTotal)):``}${n?.charge?_x(`Callback`,hx(-n.charge)):``}${_x(`Net Profit`,hx(e.net),`total`)}</ul>`),e.day){let{minutes:n,after:r}=e.day,i=(e=>Math.max(0,e.minute-540))(r);t.push(`<h3>Workday</h3><ul class="lines">${_x(`Time on this job`,wb(n))}${_x(Cb(r),`Day total ${hx(r.netToday)}`)}</ul>
        <p class="saved">${i?`${wb(i)} of overtime. That’s a wrap for Day ${r.day}.`:`Still daylight left. Take another job today.`}</p>`)}return`<div class="sim-receipt">${t.join(``)}</div>`}(i):``}
        ${e.badges.map(e=>`<p class="badge">${e}</p>`).join(``)}
        <div class="paid${a<0?` lost`:``}"><span>${a<0?`GOT PLAYED!`:`GOT PAID!`}</span><b>${hx(a)}</b></div>
        <p class="bank-line">Bank balance <b>${px(n)}</b></p>
        <div class="row"><button class="btn lime big" data-hub>${o?`Start Day ${i.day.after.day+1}`:`Next Job`}</button><button class="btn big" data-replay>Run It Back</button></div>
      </div>`,this.payout.querySelector(`[data-hub]`).onclick=()=>o?this.act.nextDay():this.act.toHub(),this.payout.querySelector(`[data-replay]`).onclick=()=>this.act.replay(),clearTimeout(this.stampTimer),this.stampTimer=window.setTimeout(r,520)}},bx=class{ctx=null;master=null;noiseBuf=null;loops=new Map;_muted=!1;get muted(){return this._muted}set muted(e){this._muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:.5,this.ctx.currentTime,.02)}unlock(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}if(typeof AudioContext>`u`)return;let e=new AudioContext;this.ctx=e;let t=e.createDynamicsCompressor();t.connect(e.destination),this.master=e.createGain(),this.master.gain.value=this._muted?0:.5,this.master.connect(t),this.noiseBuf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noiseBuf.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1}noise(e){if(!this.ctx||!this.master||!this.noiseBuf)return;let t=this.ctx.currentTime+(e.delay??0),n=this.ctx.createBufferSource();n.buffer=this.noiseBuf;let r=this.ctx.createBiquadFilter();r.type=e.type??`bandpass`,r.Q.value=e.q??.8,r.frequency.setValueAtTime(e.freq,t),e.to&&r.frequency.exponentialRampToValueAtTime(e.to,t+e.dur);let i=this.ctx.createGain();i.gain.setValueAtTime(e.gain??.5,t),i.gain.exponentialRampToValueAtTime(.001,t+e.dur),n.connect(r).connect(i).connect(this.master),n.start(t,Math.random()),n.stop(t+e.dur)}tone(e){if(!this.ctx||!this.master)return;let t=this.ctx.currentTime+(e.delay??0),n=this.ctx.createOscillator();n.type=e.type??`sine`,n.frequency.setValueAtTime(e.freq,t),e.to&&n.frequency.exponentialRampToValueAtTime(e.to,t+e.dur);let r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(e.gain??.3,t+.006),r.gain.exponentialRampToValueAtTime(.001,t+e.dur),n.connect(r).connect(this.master),n.start(t),n.stop(t+e.dur+.02)}swing(){this.noise({dur:.16,freq:500,to:1700,gain:.16})}smash(){this.noise({dur:.4,freq:1900,to:240,gain:.9,q:.5}),this.tone({freq:130,to:42,dur:.28,gain:.7});for(let e=0;e<5;e++)this.noise({dur:.06,freq:900+Math.random()*2500,gain:.3,delay:.12+e*.07})}crunchTile(){this.smash();for(let e=0;e<6;e++)this.tone({freq:2200+Math.random()*2600,dur:.09,gain:.08,type:`triangle`,delay:e*.05})}whoops(){this.noise({dur:.2,freq:700,to:200,gain:.7}),this.tone({freq:440,to:330,dur:.18,gain:.16,type:`sawtooth`,delay:.2}),this.tone({freq:311,to:196,dur:.4,gain:.16,type:`sawtooth`,delay:.4})}clang(){for(let e of[620,1410,2230,3170])this.tone({freq:e,dur:.7,gain:.12,type:`triangle`})}thud(){this.tone({freq:105,to:48,dur:.2,gain:.8}),this.noise({dur:.12,freq:380,gain:.5})}clack(){this.noise({dur:.04,freq:2600,gain:.6}),this.tone({freq:320,to:160,dur:.06,gain:.35,type:`square`})}tear(){this.noise({dur:.2,freq:1300,to:4200,gain:.45,type:`highpass`}),this.tone({freq:190,to:90,dur:.16,gain:.25,type:`sawtooth`})}nail(){this.noise({dur:.07,freq:1500,to:400,gain:1}),this.tone({freq:210,to:60,dur:.1,gain:.8,type:`square`}),this.noise({dur:.1,freq:4200,gain:.14,delay:.06,type:`highpass`})}tile(){this.tone({freq:1750+Math.random()*500,dur:.08,gain:.2,type:`triangle`}),this.noise({dur:.06,freq:900,gain:.45})}trowel(){this.noise({dur:.18,freq:2400,to:1100,gain:.26,q:2})}squish(){this.noise({dur:.16,freq:420,to:900,gain:.35,q:4})}dip(){this.tone({freq:240,to:620,dur:.12,gain:.2}),this.noise({dur:.22,freq:600,to:1200,gain:.3,q:3})}chirp(){this.tone({freq:3100,dur:.07,gain:.09,type:`square`}),this.tone({freq:3100,dur:.07,gain:.09,type:`square`,delay:.13})}slapSwap(){this.clack(),this.noise({dur:.08,freq:900,gain:.7,delay:.2}),this.tone({freq:180,to:90,dur:.1,gain:.5,type:`square`,delay:.2}),this.tone({freq:880,dur:.08,gain:.1,type:`triangle`,delay:.33}),this.tone({freq:1320,dur:.12,gain:.1,type:`triangle`,delay:.41})}step(e){this.noise({dur:.07,freq:e?700:260,gain:.13})}jump(){this.tone({freq:200,to:330,dur:.12,gain:.12})}oof(){this.tone({freq:190,to:95,dur:.24,gain:.35,type:`sawtooth`}),this.thud()}click(){this.tone({freq:720,dur:.045,gain:.12,type:`triangle`})}coin(){this.tone({freq:1180,dur:.08,gain:.1,type:`triangle`}),this.tone({freq:1760,dur:.16,gain:.1,type:`triangle`,delay:.06})}denied(){this.tone({freq:190,dur:.12,gain:.14,type:`square`})}taskDone(){[523,659,784,1047].forEach((e,t)=>this.tone({freq:e,dur:.2,gain:.14,type:`triangle`,delay:t*.08}))}stamp(){this.tone({freq:92,to:36,dur:.35,gain:1}),this.noise({dur:.18,freq:700,to:200,gain:.9})}register(){this.clack();for(let e of[1568,2093,3136])this.tone({freq:e,dur:.9,gain:.14,type:`triangle`,delay:.12});for(let e=0;e<8;e++)this.tone({freq:2400+Math.random()*1800,dur:.07,gain:.05,delay:.3+e*.05})}loop(e,t,n=1){let{ctx:r,master:i}=this;if(!r||!i||!this.noiseBuf)return;let a=this.loops.get(e);if(!a){if(t===0)return;let n=r.createGain();n.gain.value=0;let o=r.createBiquadFilter();o.type=`bandpass`;let s=r.createBufferSource();if(s.buffer=this.noiseBuf,s.loop=!0,s.connect(o),o.connect(n),e===`drill`||e===`caulk`){let t=r.createOscillator();t.type=e===`drill`?`sawtooth`:`triangle`,t.frequency.value=e===`drill`?118:74;let i=r.createGain();i.gain.value=.5;let a=r.createOscillator();a.type=`square`,a.frequency.value=e===`drill`?32:14;let o=r.createGain();o.gain.value=.4,a.connect(o).connect(i.gain),t.connect(i).connect(n),t.start(),a.start()}s.start(),n.connect(i),a={gain:n,filter:o,level:0},this.loops.set(e,a)}if(a.level===t&&t===0)return;a.level=t;let o={drill:1900,caulk:420,roller:950,spray:3400}[e];a.filter.frequency.setTargetAtTime(o*n,r.currentTime,.03),a.gain.gain.setTargetAtTime(t,r.currentTime,.025)}silenceLoops(){for(let e of this.loops.keys())this.loop(e,0)}},xx=.0042,Sx=.0062,Cx=.0022,wx=280,Tx=12,Ex=240,e5={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},t5=1.1,n5=.2,r5=class{canvas;hooks;enabled=!1;cursor={x:0,y:0};centerAim=!1;jumpQueued=!1;stick={x:0,y:0};keys=new Set;tracks=new Map;queue=[];useHeld=!1;locked=!1;constructor(e,t){this.canvas=e,this.hooks=t,e.addEventListener(`pointerdown`,e=>this.down(e)),window.addEventListener(`pointermove`,e=>this.move(e)),window.addEventListener(`pointerup`,e=>this.up(e)),window.addEventListener(`pointercancel`,e=>this.up(e)),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{this.enabled&&(e.preventDefault(),Math.abs(e.deltaY)>4&&this.hooks.cycleTool(e.deltaY>0?1:-1))},{passive:!1}),window.addEventListener(`keydown`,e=>this.keyDown(e)),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>this.reset()),document.addEventListener(`visibilitychange`,()=>document.hidden&&this.reset()),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===e,this.centerAim=this.locked,this.hooks.lockChanged(this.locked)})}get center(){return{x:this.canvas.clientWidth/2,y:this.canvas.clientHeight/2}}push(e,t,n,r=!1,i=performance.now()){e===`move`&&this.queue.length>Ex||this.queue.push({type:e,x:t,y:n,t:i,touch:r})}get busy(){return this.useHeld||this.tracks.size>0}down(e){if(!this.enabled)return;let t=e.pointerType===`touch`;t?(this.hooks.touchDetected(),this.centerAim=!0):this.locked||(this.centerAim=!1),this.cursor={x:e.clientX,y:e.clientY},this.locked||this.canvas.setPointerCapture?.(e.pointerId);let n=this.useHeld||[...this.tracks.values()].some(e=>e.role===`use`),r=e.button===0?`use`:`look`;if(t&&(n||!this.hooks.touchWantsTool(e.clientX,e.clientY))&&(r=`look`),this.tracks.set(e.pointerId,{role:r,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,t:performance.now()}),r===`use`){let n=this.locked?this.center:this.cursor;this.push(`down`,n.x,n.y,t,e.timeStamp)}}move(e){if(!this.enabled)return;if(this.locked){this.hooks.look(e.movementX*Cx,e.movementY*Cx);return}let t=e.pointerType===`touch`;t||(this.cursor={x:e.clientX,y:e.clientY});let n=this.tracks.get(e.pointerId);if(n){if(n.role===`look`||!t&&e.buttons&2){let r=t?Sx:xx;this.hooks.look((e.clientX-n.x)*r,(e.clientY-n.y)*r)}else this.push(`move`,e.clientX,e.clientY,t,e.timeStamp);n.x=e.clientX,n.y=e.clientY}}up(e){let t=this.tracks.get(e.pointerId);t&&(this.tracks.delete(e.pointerId),t.role===`use`?this.push(`up`,e.clientX,e.clientY,e.pointerType===`touch`,e.timeStamp):e.pointerType===`touch`&&e.type===`pointerup`&&performance.now()-t.t<wx&&Math.hypot(e.clientX-t.startX,e.clientY-t.startY)<Tx&&!this.useHeld&&(this.push(`down`,e.clientX,e.clientY,!0,e.timeStamp),this.push(`up`,e.clientX,e.clientY,!0,e.timeStamp)))}keyDown(e){!this.enabled||e.ctrlKey||e.metaKey||e.altKey||([`Space`,`Tab`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),this.keys.add(e.code),e.repeat||(e.code===`Space`?this.jumpQueued=!0:e.code===`KeyL`?this.toggleLock():this.hooks.key(e.code)))}toggleLock(){this.locked?document.exitPointerLock():Promise.resolve(this.canvas.requestPointerLock?.()).catch(()=>{})}setUse(e){if(e===this.useHeld)return;this.useHeld=e,this.centerAim=!0;let t=this.center;this.push(e?`down`:`up`,t.x,t.y,!0)}movement(){let{x:e,y:t}=this.stick;for(let n of this.keys){let r=e5[n];r&&(e+=r[0],t+=r[1])}let n=Math.hypot(e,t);return n>1?{x:e/n,y:t/n}:{x:e,y:t}}turn(){return+!!this.keys.has(`KeyQ`)-!!this.keys.has(`KeyE`)}aimPoint(){if(this.useHeld||this.locked)return this.center;for(let e of this.tracks.values())if(e.role===`use`)return{x:e.x,y:e.y};return this.centerAim?this.center:this.cursor}drain(){let e=this.queue;if(this.queue=[],this.useHeld||this.locked&&this.tracks.size){let t=this.center;e.push({type:`move`,x:t.x,y:t.y,t:performance.now(),touch:this.useHeld})}return e}reset(){this.keys.clear(),this.tracks.clear(),this.stick.x=this.stick.y=0,this.useHeld=!1,this.jumpQueued=!1,this.queue=this.queue.filter(e=>e.type===`up`),this.queue.push({type:`up`,x:0,y:0,t:performance.now(),touch:!1})}exitLock(){this.locked&&document.exitPointerLock()}},i5=170,a5=90,o5=class{collision;group=new L;chunks=[];puffs=[];freeSprites=[];geos=[0,1,2,3].map(e=>{let t=new nu(1,1,e===3?.8:.35).toNonIndexed(),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=Math.sin((n.getX(t)+2)*12.9+(n.getY(t)+3)*78.2+e*3.7)*43758.5,i=r-Math.floor(r)-.5;n.setXYZ(t,n.getX(t)*(1+i*.9),n.getY(t)*(1-i*.8),n.getZ(t))}return t.computeVertexNormals(),t});dropGeo=new vf(.5,6,5);water=new B({color:`#6cc8ff`,roughness:.1,emissive:`#1a6fa8`,emissiveIntensity:.4});tmp=new I;constructor(e){this.collision=e}shatter(e,t,n,r,i=22){for(let a=0;a<i;a++){let i=.07+Math.random()*.17,o=new I(e.x+(Math.random()-.5)*t.x,e.y+(Math.random()-.5)*t.y,e.z+(Math.random()-.5)*t.z),s=r.clone().multiplyScalar(1.2+Math.random()*2.6).add(this.tmp.set((Math.random()-.5)*2.4,.8+Math.random()*2.6,(Math.random()-.5)*2.4));this.spawn(this.geos[a%this.geos.length],n[a%n.length],o,s,i,4.5+Math.random()*3)}}toss(e,t,n=6){this.trim();let r=new ha().setFromObject(e).getSize(new I).y;this.group.add(e),this.chunks.push({mesh:e,vel:t,spin:this.randomSpin(),life:n,rest:!1,radius:Math.min(.12,r/2),scale:1,own:!1})}drops(e,t,n=3){for(let r=0;r<n;r++){let n=t.clone().multiplyScalar(2.4+Math.random()*1.6);n.x+=(Math.random()-.5)*1.1,n.y+=.6+Math.random()*1.6,n.z+=(Math.random()-.5)*1.1,this.spawn(this.dropGeo,this.water,e.clone(),n,.025+Math.random()*.035,1.1)}}dust(e,t={}){let{n=6,color:r=`#d9cdb8`,size:i=.6,spread:a=.3,alpha:o=.55}=t;for(let t=0;t<n;t++){this.puffs.length>=a5&&this.recycle(0);let t=this.freeSprites.pop()??new Cs(new ls({map:H(`dust`),transparent:!0,depthWrite:!1}));t.material.color.set(r),t.material.rotation=Math.random()*6,t.position.set(e.x+(Math.random()-.5)*a,e.y+(Math.random()-.5)*a,e.z+(Math.random()-.5)*a);let n=.5+Math.random()*.8,s=new I((Math.random()-.5)*.9,.1+Math.random()*.5,(Math.random()-.5)*.9);this.group.add(t),this.puffs.push({sprite:t,vel:s,life:n,max:n,size:i*(.6+Math.random()*.7),alpha:o})}}randomSpin(){return new I(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(14)}trim(){for(;this.chunks.length>=i5;)this.dropChunk(0)}spawn(e,t,n,r,i,a){this.trim();let o=new R(e,t);o.position.copy(n),o.scale.setScalar(i),o.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),o.castShadow=!0,this.group.add(o),this.chunks.push({mesh:o,vel:r,spin:this.randomSpin(),life:a,rest:!1,radius:i*.3,scale:i,own:!0})}dropChunk(e){this.group.remove(this.chunks[e].mesh),this.chunks.splice(e,1)}recycle(e){let t=this.puffs[e];this.group.remove(t.sprite),this.freeSprites.push(t.sprite),this.puffs.splice(e,1)}update(e){for(let t=this.chunks.length-1;t>=0;t--){let n=this.chunks[t];if(n.life-=e,n.life<=0){this.dropChunk(t);continue}if(n.life<.5&&n.mesh.scale.setScalar(n.scale*(n.life/.5)),n.rest)continue;let r=n.mesh.position;n.vel.y-=11*e,r.addScaledVector(n.vel,e),n.mesh.rotation.x+=n.spin.x*e,n.mesh.rotation.y+=n.spin.y*e,n.mesh.rotation.z+=n.spin.z*e;let i=this.collision.heightAt(r.x,r.z,r.y,.1)+n.radius;r.y<i&&(r.y=i,n.vel.y<-.8?(n.vel.y*=-.32,n.vel.x*=.6,n.vel.z*=.6,n.spin.multiplyScalar(.5)):n.rest=!0)}for(let t=this.puffs.length-1;t>=0;t--){let n=this.puffs[t];if(n.life-=e,n.life<=0){this.recycle(t);continue}let r=1-n.life/n.max;n.sprite.position.addScaledVector(n.vel,e),n.sprite.scale.setScalar(n.size*(.5+r*1.3)),n.sprite.material.opacity=n.alpha*(1-r)}}},Z={skin:U(`#d9a27f`,.7),beard:U(`#2a1c12`,.95),stubble:U(`#6b4a36`,.95),hair:U(`#2a1c12`,.9),red:U(Ey,.55),redSoft:U(`#b90f1b`,.85),black:U(e2,.85),blackSoft:U(`#23252a`,.9),mesh:U(`#1b1c1f`,1),pants:U(`#3b3a36`,.95),pantsSeam:U(`#2c2b28`,.95),boot:U(`#9a6432`,.8),bootDark:U(`#6e4522`,.85),sole:U(`#1d1b19`,.9),shades:new B({color:`#0a0c12`,roughness:.08,metalness:.6}),shadesFrame:U(`#111214`,.35),watch:U(`#0e0f11`,.45),watchFace:U(`#1a0506`,.2,0,{emissive:Ey,emissiveIntensity:.9}),tattoo:U(`#2d3a3a`,.8),white:U(`#f4f1ea`,.6),steel:U(`#b9bfc5`,.3,.85),canWhite:U(`#f2f2ee`,.35,.3),canGreen:U(`#7ed321`,.4)};function Q(e,t,n=0,r=0,i=0,a=0,o=0,s=0){return t.position.set(n,r,i),t.rotation.set(a,o,s),e.add(t),t}function s5(e,t,n){let r=new R(new ru(e,t,5,14),n);return r.castShadow=!0,r}function c5(e,t,n,r,i,a=512,o=128){return new R(new z(t,n),new B({map:by(e,{bg:r,fg:i,w:a,h:o}),roughness:.55}))}var l5={skin:U(`#e2ab85`,.7),beard:U(`#4a2c18`,.95),hair:U(`#3a2212`,.9),frame:U(`#0d0e10`,.3),lens:new B({color:`#dff3ff`,roughness:.05,transparent:!0,opacity:.25}),eyeWhite:U(`#ffffff`,.4),pupil:U(`#20160f`,.3),tee:U(Ty,.9),boot:U(`#8a5426`,.75),sole:U(`#e9e0cc`,.9),leather:U(`#6a4326`,.8),brass:U(`#d8b04a`,.3,.8),watch:U(`#15181b`,.4),watchFace:U(`#0b2a0e`,.2,0,{emissive:`#b5f500`,emissiveIntensity:.7})},u5=null;function d5(){return u5??={plaid:new B({map:H(`plaid`,2,2),roughness:.95}),plaidArm:new B({map:H(`plaid`,1.5,1.5),roughness:.95}),cuff:new B({map:H(`plaid`,2,.5),roughness:.95,color:`#ffd9d4`}),denim:new B({map:H(`denim`),roughness:.95}),hem:new B({map:H(`denim`),color:`#cfe0ff`,roughness:.95,emissive:`#5f7ba6`,emissiveIntensity:.25}),tattoo:new B({map:H(`tattoo`),roughness:.7})}}function $(e,t,n=0,r=0,i=0,a=0,o=0,s=0){return t.position.set(n,r,i),t.rotation.set(a,o,s),e.add(t),t}function f5(e,t,n){let r=new R(new ru(e,t,5,14),n);return r.castShadow=!0,r}var p5=.27;function m5(e,t=`hipster`){if(t===`teamred`)return function(e,t){let n=new L;Q(n,s5(.062,.07,Z.black),0,-.025,0),Q(n,K(.066,.064,.03,Z.blackSoft),0,-.085,0),Q(n,K(.0665,.0665,.009,Z.red),0,-.072,0),Q(n,K(.052,.04,.13,Z.skin,22),0,-.165,0),Q(n,G(.004,.05,.022,.002,Z.tattoo),.049,-.16,0),Q(n,G(.004,.012,.04,.002,Z.tattoo),.049,-.128,-.006),e&&(Q(n,K(.045,.044,.03,Z.watch),0,-.222,0),Q(n,G(.042,.04,.016,.006,Z.watch),0,-.222,.043),Q(n,G(.032,.03,.004,.002,Z.watchFace),0,-.222,.0515));let r=new L;Q(n,r,0,-t,0),Q(r,G(.082,.078,.054,.02,Z.skin),0,.002,.018);for(let e=0;e<4;e++)Q(r,s5(.0128,.036,Z.skin),-.03+e*.0202,-.035,-.012,Math.PI/2-.25);return Q(r,s5(.0138,.036,Z.skin),.042,.004,-.014,Math.PI/2+.3,0,.35),n}(e,p5);let n=d5(),r=new L;$(r,f5(.052,.08,n.plaidArm),0,-.03,0);for(let e=0;e<2;e++)$(r,K(.06-e*.003,.058-e*.003,.026,n.cuff),0,-.095-e*.022,0,.04*(e?1:-1));$(r,K(.043,.033,.14,n.tattoo,22),0,-.18,0,0,Math.PI,0),e&&($(r,K(.0385,.0375,.022,l5.watch),0,-.226,0),$(r,G(.034,.032,.014,.005,l5.watch),0,-.226,.038),$(r,G(.026,.024,.004,.002,l5.watchFace),0,-.226,.0455));let i=new L;$(r,i,0,-.27,0),$(i,G(.074,.075,.05,.02,l5.skin),0,.002,.018);for(let e=0;e<4;e++)$(i,f5(.0115,.034,l5.skin),-.028+e*.0188,-.034,-.012,Math.PI/2-.25);return $(i,f5(.0125,.034,l5.skin),.038,.004,-.014,Math.PI/2+.3,0,.35),r}var h5=new Set([`sheet`,`stud`,`mudpan`,`shovel`,`concrete`]),g5=class{look;group=new L;hips=new L;torso=new L;head=new L;armR;armL;legs=[];tools=new Map;toolId=null;cash;t=0;stride=0;constructor(e=`hipster`){this.look=e;let t=d5(),n=e===`teamred`;$(this.group,this.hips,0,.9,0),$(this.hips,G(.33,.2,.21,.07,n?Z.pants:t.denim),0,0,0),$(this.hips,G(.35,.05,.23,.02,l5.leather),0,.095,0),$(this.hips,G(.055,.045,.02,.006,l5.brass),0,.095,-.115),$(this.hips,G(.06,.16,.13,.02,l5.leather),.19,0,.01,0,0,.06),$(this.hips,K(.012,.012,.13,n?Z.red:U(`#b5f500`,.4)),.2,.1,-.02),$(this.hips,G(.05,.1,.1,.02,l5.leather),-.185,.02,.01);for(let e of[-1,1]){let r=$(this.hips,new L,e*.088,-.06,0),i=n?Z.pants:t.denim;$(r,f5(.078,.27,i),0,-.18,0);let a=$(r,new L,0,-.38,0);if($(a,f5(.06,.24,i),0,-.14,0),n){$(a,K(.07,.066,.12,Z.boot),0,-.29,0),$(a,K(.073,.073,.025,Z.bootDark),0,-.235,0),$(a,G(.125,.1,.27,.04,Z.boot),0,-.385,-.05),$(a,G(.128,.06,.08,.025,Z.bootDark),0,-.395,-.15),$(a,G(.138,.045,.29,.014,Z.sole),0,-.44,-.05);for(let e=0;e<3;e++)$(a,G(.05,.008,.008,.002,Z.pantsSeam),0,-.25-e*.025,-.068)}else $(a,K(.075,.072,.05,t.hem),0,-.295,0),$(a,K(.058,.062,.09,l5.boot),0,-.34,0),$(a,G(.115,.09,.25,.04,l5.boot),0,-.39,-.045),$(a,G(.125,.03,.27,.012,l5.sole),0,-.443,-.045);this.legs.push({hip:r,knee:a})}if($(this.hips,this.torso,0,.1,0),n){let e=this.torso;Q(e,G(.36,.31,.225,.08,Z.black),0,.13,0),Q(e,G(.45,.29,.25,.1,Z.black),0,.33,0),Q(e,G(.365,.035,.23,.012,Z.red),0,-.005,0);for(let t of[-1,1])Q(e,G(.1,.025,.255,.01,Z.red),t*.17,.468,0);Q(e,G(.22,.11,.02,.01,Z.blackSoft),0,.1,-.112),Q(e,c5([`TEAM RED`,`FUEL-ISH`],.17,.07,e2,`#ff2a36`,512,200),0,.33,-.127,0,Math.PI,0),Q(e,G(.24,.1,.12,.045,Z.blackSoft),0,.47,.1,-.3),Q(e,G(.2,.05,.06,.02,Z.redSoft),0,.455,-.1);for(let t of[-1,1])Q(e,K(.005,.005,.11,Z.red),t*.035,.39,-.124)}else{$(this.torso,G(.34,.3,.215,.08,t.plaid),0,.13,0),$(this.torso,G(.42,.28,.24,.1,t.plaid),0,.33,0),$(this.torso,G(.11,.2,.03,.012,l5.tee),0,.37,-.113,.06);for(let e of[-1,1])$(this.torso,G(.035,.15,.025,.01,t.cuff),e*.062,.4,-.122,.06,0,e*.42);for(let e=0;e<3;e++)$(this.torso,G(.014,.014,.008,.003,l5.sole),0,.22-e*.075,-.115);$(this.torso,G(.09,.08,.012,.004,t.cuff),.115,.3,-.12),$(this.torso,K(.007,.007,.07,U(`#f4b400`,.6),6),.13,.345,-.126)}$(this.torso,K(.055,.062,.1,n?Z.skin:l5.skin),0,.5,0),$(this.torso,this.head,0,.56,0),this.buildHead(),this.armR=this.buildArm(1),this.armL=this.buildArm(-1),this.cash=new L;let r=new B({map:by([`$100`],{bg:`#9fd18b`,fg:`#1f5a2a`,border:`#1f5a2a`,w:256,h:112}),roughness:.8,side:2});for(let e=0;e<6;e++){let t=new R(new z(.2,.088),r),n=(e-2.5)*.24;$(this.cash,t,Math.sin(n)*.1,Math.cos(n)*.1,e*.004,0,0,Math.PI/2-n)}$(this.armL.hand,this.cash,0,-.05,0,Math.PI),this.cash.visible=!1}buildHead(){let e=this.head;if(this.look===`teamred`)return function(e){Q(e,G(.204,.25,.218,.085,Z.skin),0,.12,0),Q(e,G(.038,.055,.042,.015,Z.skin),0,.115,-.118,.12);for(let t of[-1,1])Q(e,G(.03,.055,.04,.013,Z.skin),t*.107,.12,.005);Q(e,G(.2,.05,.05,.02,Z.hair),0,.222,-.088);for(let t of[-1,1])Q(e,G(.014,.06,.12,.006,Z.hair),t*.1,.17,.03);Q(e,G(.222,.1,.23,.05,Z.red),0,.245,.012),Q(e,new R(new vf(.112,16,10,0,Math.PI*2,0,Math.PI/2),Z.red),0,.285,.012).scale.set(1,.55,1.02),Q(e,G(.2,.07,.012,.005,Z.mesh),0,.25,-.106),Q(e,G(.19,.018,.15,.008,Z.black),0,.212,.185,-.12),Q(e,K(.012,.012,.012,Z.black),0,.318,.012),Q(e,G(.12,.022,.012,.004,Z.black),0,.2,-.108),Q(e,c5([`TEAM RED`],.1,.03,Ey,`#ffffff`),0,.262,-.104,0,Math.PI,0);for(let t of[-1,1])Q(e,new R(new vf(.018,12,10),U(`#ffffff`,.4)),t*.046,.145,-.098),Q(e,G(.055,.012,.016,.005,Z.beard),t*.048,.19,-.108,0,0,t*-.18);Q(e,G(.2,.052,.018,.008,Z.shades),0,.146,-.118);for(let t of[-1,1])Q(e,G(.02,.05,.05,.008,Z.shades),t*.1,.146,-.1,0,t*.55,0),Q(e,G(.008,.012,.13,.003,Z.shadesFrame),t*.106,.158,-.04),Q(e,G(.03,.008,.006,.002,Z.red),t*.085,.166,-.128);Q(e,G(.206,.1,.2,.05,Z.stubble),0,.03,-.012),Q(e,G(.2,.05,.1,.02,Z.stubble),0,.005,-.065),Q(e,G(.07,.018,.014,.006,Z.beard),0,.062,-.118),Q(e,G(.062,.07,.03,.012,Z.beard),0,-.005,-.112),Q(e,G(.05,.05,.05,.018,Z.beard),0,-.045,-.085),Q(e,G(.046,.012,.012,.005,U(`#b9635a`,.6)),0,.038,-.116)}(e);$(e,G(.2,.25,.215,.085,l5.skin),0,.12,0),$(e,G(.036,.055,.04,.015,l5.skin),0,.115,-.118,.12);for(let t of[-1,1])$(e,G(.03,.055,.04,.013,l5.skin),t*.106,.12,.005);$(e,G(.216,.12,.225,.055,l5.hair),0,.21,.014),$(e,G(.212,.17,.11,.05,l5.hair),0,.14,.07),$(e,K(.032,.036,.03,U(`#b5f500`,.6)),0,.275,.075,.6);let t=$(e,new R(new vf(.062,14,12),l5.hair),0,.325,.1);t.scale.set(1,.92,1),t.castShadow=!0,$(e,new R(new yf(.042,.016,8,16),l5.beard),0,.335,.1,1),$(e,G(.206,.12,.17,.05,l5.beard),0,.018,-.028),$(e,G(.15,.13,.11,.05,l5.beard),0,-.045,-.06),$(e,G(.085,.1,.07,.034,l5.beard),0,-.1,-.065);for(let t of[-1,1])$(e,G(.026,.12,.08,.012,l5.beard),t*.096,.075,-.015),$(e,f5(.017,.045,l5.beard),t*.032,.066,-.122,0,0,t*1.2),$(e,new R(new yf(.021,.0075,7,12,Math.PI*1.25),l5.beard),t*.075,.075,-.115,0,0,t>0?Math.PI:-.8);$(e,G(.05,.013,.012,.005,U(`#b9635a`,.6)),0,.037,-.113);for(let t of[-1,1]){$(e,new R(new vf(.019,12,10),l5.eyeWhite),t*.046,.145,-.097),$(e,new R(new vf(.0095,10,8),l5.pupil),t*.046,.144,-.112),$(e,G(.055,.014,.016,.006,l5.beard),t*.048,.193,-.108,0,0,t*-.1);let n=.078;$(e,G(n,.011,.012,.004,l5.frame),t*.049,.173,-.127),$(e,G(n,.008,.012,.003,l5.frame),t*.049,.118,-.127);for(let r of[-1,1])$(e,G(.01,.06,.012,.004,l5.frame),t*.049+r*n/2,.145,-.127);$(e,new R(new z(n,.055),l5.lens),t*.049,.145,-.129,0,Math.PI,0),$(e,G(.007,.011,.13,.003,l5.frame),t*.104,.16299999999999998,-.065)}$(e,G(.024,.009,.012,.003,l5.frame),0,.153,-.128)}buildArm(e){let t=d5(),n=this.look===`teamred`,r=n?Z.black:t.plaidArm,i=$(this.torso,new L,e*(n?.24:.225),.41,0);$(i,new R(new vf(n?.085:.075,14,12),r)).castShadow=!0,$(i,f5(n?.066:.058,.17,r),0,-.13,0);let a=$(i,new L,0,-.27,0);return a.add(m5(e===-1,this.look)),{shoulder:i,elbow:a,hand:$(a,new L,0,-.28,0)}}setTool(e){this.toolId&&(this.tools.get(this.toolId).group.visible=!1);let t=this.tools.get(e);return t||(t=p2(e,this.look===`teamred`?`teamred`:`ryo`),this.tools.set(e,t),t.group.rotation.x=-Math.PI/2,e===`demo`&&(t.group.rotation.x=-Math.PI*.75),e===`stud`&&(t.group.position.x=.28),e===`concrete`&&(t.group.position.x=.14),e===`shovel`&&(t.group.rotation.x=-Math.PI*.68),this.armR.hand.add(t.group)),t.group.visible=!0,this.toolId=e,t}update(e){this.t+=e.dt;let t=this.t,n=e.walk??0,r=e.kick??0;this.stride+=e.dt*(4+n*6);let i=Math.sin(this.stride);this.cash.visible=e.pose===`celebrate`;let a=1-Math.exp(-e.dt*14),o=(e,t,n=0,r=0)=>{e.rotation.x+=(t-e.rotation.x)*a,e.rotation.y+=(n-e.rotation.y)*a,e.rotation.z+=(r-e.rotation.z)*a},s=Math.sin(t*1.9)*.012,c=.9-Math.abs(i)*.02*n,[l,u]=this.legs;if(e.pose===`celebrate`){let e=t*5.2,n=Math.abs(Math.sin(e));c=.88+n*.09,o(this.torso,-.06,Math.sin(e)*.18,Math.sin(e)*.05),o(this.head,-.12,0,Math.sin(e)*.1),o(this.armR.shoulder,2.75,0,.32+Math.sin(e)*.12),o(this.armR.elbow,.35),o(this.armL.shoulder,2.6+Math.sin(e)*.18,0,-.38),o(this.armL.elbow,.45+n*.25),o(l.hip,.25*(1-n),0,-.1),o(u.hip,.25*(1-n),0,.1),o(l.knee,-.45*(1-n)),o(u.knee,-.45*(1-n))}else if(e.pose===`hero`)o(this.torso,0,.1+Math.sin(t*.6)*.03,.02),o(this.head,.02+s,-.1+Math.sin(t*.7)*.14,-.04),o(this.armR.shoulder,.62,0,.42),o(this.armR.elbow,1.75+Math.sin(t*1.4)*.03,0,0),o(this.armL.shoulder,-.35,0,-.75),o(this.armL.elbow,.4,0,1.45),o(l.hip,.06,0,-.1),o(u.hip,-.02,0,.12),o(l.knee,-.06),o(u.knee,0);else{let t=e.pitch??0,a=e.using?.35:0;o(this.torso,.05+n*.07,-i*.07*n,0),o(this.head,t*.55+s,0,0);let c=this.toolId===`demo`?r*1.5:r*.3;o(this.armR.shoulder,.55+a+t*.8+c,0,.05-r*.1),o(this.armR.elbow,1.15-a*.6-(this.toolId===`demo`?r*.7:0)),this.toolId&&h5.has(this.toolId)?(o(this.armL.shoulder,.75+t*.8,0,.15),o(this.armL.elbow,1.1)):(o(this.armL.shoulder,-i*.6*n+s,0,-.1),o(this.armL.elbow,.25+n*.45)),e.airborne?(o(l.hip,.75),o(u.hip,-.2),o(l.knee,-.95),o(u.knee,-.6)):(o(l.hip,i*.62*n),o(u.hip,-i*.62*n),o(l.knee,-Math.max(0,-Math.cos(this.stride))*.95*n),o(u.knee,-Math.max(0,Math.cos(this.stride))*.95*n))}this.hips.position.y+=(c-this.hips.position.y)*a;let d=this.toolId&&this.tools.get(this.toolId);d&&d.spin&&e.using&&(d.spin.rotation[d.spinAxis]+=e.dt*30)}},_5=class{bright;group=new L;fill;line;constructor(e,t,n,r,i){this.bright=r;let a=i??new nu(e,t,n);this.fill=new rc({transparent:!0,depthWrite:!1}),this.line=new dl({transparent:!0});let o=new R(a,this.fill);o.renderOrder=3;let s=new Cl(new fu(a),this.line);s.renderOrder=4,this.group.add(o,s),this.set(`hidden`,0)}set(e,t){if(this.group.visible=e!==`hidden`,e===`hidden`)return;let n=.5+.5*Math.sin(t*5),r=this.bright?1.6:1,i=e===`idle`?`#ffb020`:e===`hot`?`#b5ff3a`:`#3dff6e`;this.fill.color.set(i),this.line.color.set(i),this.fill.opacity=r*(e===`hot`?.36+n*.14:e===`next`?.14+n*.1:.05),this.line.opacity=Math.min(1,r*(e===`idle`?.35:.9))}};function v5(e,t){for(let n=e;n;n=n.parent)if(n.userData[t]!==void 0)return n.userData[t]}var y5=new I;function b5(e,t,n=0){let r=n?t.clone().expandByScalar(n):t;if(r.containsPoint(e.origin))return 0;let i=e.intersectBox(r,y5);return i?i.distanceTo(e.origin):1/0}var x5={upper:{w:e3.width,...e3.upper,hung:!0},lower:{w:e3.width,...e3.lower,hung:!1},vanity:{w:.914,h:.84,d:.53,y:.42,hung:!1},"vanity-double":{w:1.524,h:.84,d:.53,y:.42,hung:!1},mirror:{w:.6,h:.78,d:.04,y:1.58,hung:!0},cubby:{w:1.1,h:1.86,d:.42,y:.93,hung:!1}},S5=class{ctx;demo;onHung;anchors=[];crookedMode=!1;time=0;drillT=0;constructor(e,t,n,r=m3(0,g4.minZ)){this.ctx=e,this.demo=t,this.onHung=n;for(let t of r){let{h:n,d:r,y:i,hung:a,w:o}=x5[t.kind],s=t.w??o,c=new I().copy(u3(t.face,t.at,t.along,i,r/2)),l=new I().copy(l3(t.face)),u=new _5(s-.02,n-.02,r-Math.min(.02,r/4),e.upgrades.has(`laser`));u.group.position.copy(c),u.group.rotation.order=`YXZ`,u.group.rotation.y=c3[t.face],e.scene.add(u.group);let d=new ha().setFromCenterAndSize(c,l.x?new I(r,n,s):new I(s,n,r));this.anchors.push({id:t.id,kind:t.kind,upper:a,x:c.x,y:i,z:c.z,w:s,h:n,d:r,yaw:c3[t.face],normal:l,side:t.id.includes(`left`)?-1:1,blockedBy:t.blockedBy,island:!!t.island,box:d,ghost:u,placed:!1,crooked:!1,zipped:!1,group:null,rest:c,tilt:0,anim:1})}}front(e){return e.rest.clone().addScaledVector(e.normal,e.d/2)}get placed(){return this.anchors.filter(e=>e.placed).length}get crooked(){return this.anchors.filter(e=>e.crooked).length}get loose(){return this.anchors.filter(e=>e.placed&&!e.zipped).length}isPlaced(e){return this.anchors.some(t=>t.id===e&&t.placed)}secondary(){return this.crookedMode=!this.crookedMode,this.modeLabel()}modeLabel(){return this.crookedMode?`Crooked`:`Level-ish`}pick(e){let t=v5(e.hit?.object,`cabinet`),n=t&&!t.zipped?t:void 0,r=e.hit&&!t?e.hit.distance+.3:e.hit?.distance??20;for(let t of this.anchors){if(t.placed)continue;let i=b5(e.ray,t.box,.02);i<r&&([n,r]=[t,i])}return n}wants(e){return!!this.pick(e)}press(e){let t=this.pick(e);return t?(t.placed?this.zip(t):t.blockedBy&&!this.demo.isBroken(t.blockedBy)?(this.ctx.toast(`Demo the busted cabinet first.`,`info`),this.ctx.sfx.denied()):this.hang(t),!0):!1}hang(e){let{ctx:t}=this;if(e.placed=!0,e.crooked=this.crookedMode,e.anim=0,e.tilt=e.crooked?e.side*yn.degToRad(e.upper?6+Math.random()*4:2.5):e.kind===`mirror`?e.side*yn.degToRad(1.8):0,e.group=this.build(e),e.group.userData.cabinet=e,e.crooked&&e.upper&&e.rest.addScaledVector(new I(Math.cos(e.yaw),0,-Math.sin(e.yaw)),-e.side*.05),e.group.position.copy(e.rest),e.group.rotation.order=`YXZ`,e.group.rotation.y=e.yaw,t.scene.add(e.group),t.solids.add(e.group),!e.upper){let n=e.box.clone();e.island||n.expandByPoint(this.front(e).addScaledVector(e.normal,-e.d-2)),t.collision.addSolid({id:e.id,minX:n.min.x,maxX:n.max.x,minZ:n.min.z,maxZ:n.max.z,y0:0,y1:e.h})}t.sfx.thud(),t.kick(1),t.drain(.03),t.earn(12,this.front(e)),e.kind===`mirror`?t.toast(e.crooked?`Tilt your head. See? Level.`:`Mirror’s up. Two degrees off is “character”.`,e.crooked?`shoddy`:`good`):e.crooked?t.toast(e.upper?`Bubble’s in the vial somewhere. Sent it!`:`Door barely clears the oven — sent it!`,`shoddy`):t.toast(e.upper?`Hung it. Click again to zip in the screws.`:`Slid right in. Click again to zip it down.`,`good`),this.onHung(e.id,e.crooked)}zip(e){e.zipped=!0,this.drillT=.45,this.ctx.sim?.use(`screw`,2);let t=U(`#50555a`,.35,.7);for(let n of[-1,1]){let r=K(.012,.012,.006,t,12);r.rotation.x=Math.PI/2,r.position.set(n*(e.w/2-.03),e.h/2-.05,e.d/2+.004),e.group.add(r)}this.ctx.kick(.8),this.ctx.drain(.04),this.ctx.sfx.clack(),this.ctx.earn(4,this.front(e)),this.anchors.every(e=>e.zipped)&&this.ctx.toast(`Two whole screws each. That ain’t going nowhere.`,`good`)}build(e){if(e.kind===`mirror`)return function(e,t,n){let r=new L;return J(r,G(e,t,n*.7,.008,U(`#2b2f33`,.5)),0,0,-n*.15),J(r,new R(new z(e-.06,t-.06),U(`#e8f2f5`,.04,.95)),0,0,n*.21),J(r,new R(new z(.13,.065),new B({map:by([`PEEL`,`ME`],{bg:`#b5f500`,fg:`#22262a`})})),e/2-.12,-t/2+.09,n*.23,0,0,.12),h2(r),r}(e.w,e.h,e.d);if(e.kind===`cubby`)return function(e,t,n){let r=new L,i=U(`#ece8dc`,.6),a=new B({map:H(`wood`,1,.3),roughness:.7});J(r,G(e,t,.02,.004,U(`#7f9a8f`,.8)),0,0,-n/2+.01);for(let a of[-1,0,1])J(r,G(.03,t,a?n:n*.72,.004,i),a*(e/2-.015),0,a?0:-n*.14);J(r,G(e,.03,n,.004,i),0,t/2-.015,0),J(r,G(e-.04,.03,n*.8,.004,i),0,t/2-.32,-n*.1),J(r,G(e-.02,.05,n+.02,.008,a),0,-t/2+.45,.01),J(r,G(e-.04,.03,n-.02,.004,i),0,-t/2+.05,0);let o=U(`#caa24a`,.3,.8);for(let i of[-.36,-.16,.16,.36])J(r,K(.008,.014,.07,o,10),i*e,t/2-.45,-n/2+.055,Math.PI/2-.4);return h2(r),r}(e.w,e.h,e.d);let t=new L,n=new B({map:H(`cabinet`),roughness:.45}),r=U(e.upper?`#e9ece8`:`#31556b`,.45),i=U(`#caa24a`,.3,.8),a=e.upper?0:.08,o=G(e.w-.01,e.h-a,e.d-.03,.006,n);o.position.set(0,a/2,-.015),t.add(o);for(let n of[-1,1]){let o=e.w/2-.022,s=e.h-a-.05,c=new L,l=G(o,s,.02,.005,r),u=G(o-.11,s-.11,.008,.003,U(e.upper?`#d9ded9`:`#294a5e`,.5));u.position.z=.0085;let d=G(.012,.11,.022,.005,i);d.position.set(-n*(o/2-.035),e.upper?-s/2+.11:s/2-.11,.018),c.add(l,u,d),c.position.set(n*(o/2+.006),a/2,e.d/2-.012),e.crooked&&n>0&&(c.rotation.set(0,.14,-.07),c.position.y-=.025,c.position.z+=.03),t.add(c)}if(!e.upper){let n=G(e.w-.02,a,e.d-.1,.004,U(`#23262a`,.9));n.position.set(0,-e.h/2+a/2,-.04);let r=G(e.w+.03,.04,e.d+.03,.008,new B({map:H(`counter`),roughness:.25}));r.position.set(0,e.h/2+.018,.008),t.add(n,r),(e.kind===`vanity`||e.kind===`vanity-double`)&&function(e,t,n,r){let i=o4(),a=n/2+.04;for(let n of r===1?[0]:[-t/4,t/4]){let t=J(e,new R(new yf(.17,.014,8,32),a4()),n,a,.04,Math.PI/2);t.scale.y=.78;let r=J(e,K(.165,.165,.004,U(`#dfe3e3`,.15),28),n,a,.04);r.scale.z=.78,J(e,K(.018,.018,.006,i),n,a+.004,.04),J(e,K(.012,.015,.16,i,12),n,a+.08,-.15),J(e,K(.01,.01,.12,i,10),n,a+.155,-.1,Math.PI/2+.2)}}(t,e.w,e.h,e.kind===`vanity`?1:2)}return t.traverse(e=>e.castShadow=e.receiveShadow=!0),t}hover(e){let t=e&&this.pick(e);for(let n of this.anchors){let r=!!n.blockedBy&&!this.demo.isBroken(n.blockedBy);n.ghost.set(e&&!n.placed&&!r?n===t?`hot`:`next`:`hidden`,this.time),n.ghost.group.rotation.z=this.crookedMode?n.side*(n.upper?.13:.03):0}}get drilling(){return this.drillT>0}update(e){this.time+=e,this.drillT=Math.max(0,this.drillT-e);for(let t of this.anchors){if(t.anim>=1||!t.group)continue;t.anim=Math.min(1,t.anim+e/.25);let n=(1-t.anim)**2;t.group.position.copy(t.rest).addScaledVector(t.normal,n*.4),t.group.rotation.z=t.tilt*t.anim+Math.sin(t.anim*9)*.05*(1-t.anim),t.anim>=1&&this.ctx.fx.dust(this.front(t).setY(t.y-t.h/2),{n:4,size:.4})}}targets(){return this.anchors.filter(e=>!e.placed&&!(e.blockedBy&&!this.demo.isBroken(e.blockedBy))).map(e=>{let t=this.front(e);return{id:e.id,x:t.x,y:e.y,z:t.z,stand:{x:t.x+e.normal.x*1.4,y:0,z:t.z+e.normal.z*1.4}}})}},C5=[`ledger`,`joists`,`planks`,`stringers`,`treads`,`railing`],w5={ledger:`Ledger & Posts`,joists:`Joists`,planks:`Deck Planks`,stringers:`Stringers`,treads:`Stair Treads`,railing:`Railing`},T5={ledger:`Ledger`,joists:`Joists`,planks:`Planks`,stringers:`Stringer`,treads:`Treads`,railing:`Railing`},E5={ledger:[],joists:[`ledger`],planks:[`joists`],stringers:[`joists`],treads:[`stringers`],railing:[`planks`]},e7=.035,t7=.16,n7=6.5,r7=.035;function i7({run:e,count:t,deckHeight:n}){let r=n/(t+1),i=new ld;i.moveTo(0,n-.45),i.lineTo(0,n-r-e7);for(let a=0;a<t;a++){let o=n-r*(a+1)-e7;i.lineTo(e*(a+1),o),a<t-1&&i.lineTo(e*(a+1),o-r)}return i.lineTo(e*t,0),i.lineTo(e*t-.22,0),i.closePath(),i}var a7=class{ctx;demo;movePlayerClear;spec;pieces=[];manual=null;rapidT=0;time=0;wood;plankMat;treads;joistTop;constructor(e,t,n,r=i3){this.ctx=e,this.demo=t,this.movePlayerClear=n,this.spec=r;let{deck:i,stairs:a,planks:o,joists:s}=r,c=this.joistTop=i.height-e7;this.treads=p4(a);let l=a3(r);this.wood=new B({map:H(`treated`),roughness:.85}),this.plankMat=new B({map:H(`wood`,2,.25),roughness:.75});let u=(i.minX+i.maxX)/2,d=i.maxX-i.minX,f=i.maxZ-i.minZ,p=c-t7/2;this.box(`ledger`,`ledger`,[d,t7,.045],[u,p,Y+.025]);for(let[e,t]of[i.minX+.08,i.maxX-.08].entries())this.box(`post-${e}`,`ledger`,[.11,c-t7,.11],[t,(c-t7)/2,i.maxZ-.12]);for(let e=0;e<s;e++){let t=i.minX+.04+e*(d-.08)/(s-1);this.box(`joist-${e}`,`joists`,[.045,t7,f],[t,p,(i.minZ+i.maxZ)/2])}this.box(`header`,`joists`,l.size,l.pos);let m=f/o;for(let e=0;e<o;e++)this.box(`plank-${e}`,`planks`,[d+.04,e7,m-.012],[u,i.height-e7/2,i.minZ+(e+.5)*m],this.plankMat);for(let[e,t]of[a.minX+.08,a.maxX-.08].entries())this.stringer(e,t);for(let e of this.treads)this.box(e.id,`treads`,[e.maxX-e.minX+.06,e7,a.run+.02],[(e.minX+e.maxX)/2,e.y-e7/2,(e.minZ+e.maxZ)/2],this.plankMat);this.rail(`rail-left`,i.minX+.04,i.minZ+.1,i.minX+.04,i.maxZ-.04),this.rail(`rail-right`,i.maxX-.04,i.minZ+.1,i.maxX-.04,i.maxZ-.04),this.rail(`rail-front-a`,i.minX+.04,i.maxZ-.04,a.minX-.04,i.maxZ-.04),this.rail(`rail-front-b`,a.maxX+.04,i.maxZ-.04,i.maxX-.04,i.maxZ-.04)}push(e){this.ctx.scene.add(e.ghost.group),this.pieces.push({...e,center:e.box.getCenter(new I),placed:!1,mesh:null,drop:1})}box(e,t,n,r,i=this.wood){let a=new _5(...n,this.ctx.upgrades.has(`laser`));a.group.position.set(...r);let o=new ha().setFromCenterAndSize(new I(...r),new I(...n));this.push({id:e,stage:t,box:o,ghost:a,build:e=>{let a=G(...n,.006,i);if(a.position.set(...r),t===`planks`||t===`treads`){a.rotation.y=(Math.random()-.5)*(e?.022:.006);let t=U(`#54585c`,.4,.8);for(let e of[-1,1]){let r=G(.014,.004,.014,.002,t);r.position.set(e*(n[0]/2-.09),n[1]/2+.001,(Math.random()-.5)*.06),a.add(r)}}return a}})}stringer(e,t){let n=this.spec.stairs,r=new mf(i7(n),{depth:.05,bevelEnabled:!1});r.rotateY(-Math.PI/2),r.translate(.025,0,0);let i=new _5(0,0,0,this.ctx.upgrades.has(`laser`),r);i.group.position.set(t,0,n.topZ);let a=new ha(new I(t-.025,0,n.topZ),new I(t+.025,n.deckHeight,n.topZ+n.run*n.count));this.push({id:`stringer-${e}`,stage:`stringers`,box:a,ghost:i,build:()=>{let e=new R(r,this.wood);return e.position.copy(i.group.position),e}})}rail(e,t,n,r,i){let a=this.spec.deck,o=new I(t,a.height,n),s=new I(r,a.height,i),c=o.distanceTo(s),l=Math.abs(r-t)>Math.abs(i-n),u=o.clone().lerp(s,.5).setY(a.height+.45),d=new I(l?c:.06,.9,l?.06:c),f=new _5(d.x,d.y,d.z,this.ctx.upgrades.has(`laser`));f.group.position.copy(u),this.push({id:e,stage:`railing`,box:new ha().setFromCenterAndSize(u,d),ghost:f,build:()=>{let e=new L;e.position.copy(u).setY(a.height),l||(e.rotation.y=Math.PI/2);let t=Math.max(2,Math.round(c/.22)),n=.9-r7/2;for(let r=0;r<=t;r++){let i=r===0||r===t,a=G(i?.08:.035,i?.9500000000000001:n,i?.08:.035,.005,this.wood);a.name=i?`post`:`baluster`,a.position.set(-c/2+r*c/t,(i?.9500000000000001:n)/2,0),a.rotation.z=i?0:(Math.random()-.5)*.04,e.add(a)}let r=G(c+.06,r7,.11,.006,this.plankMat);r.name=`top-rail`,r.position.y=.9;let i=G(c,r7,.06,.006,this.plankMat);return i.name=`bottom-rail`,i.position.y=.09,e.add(r,i),e}})}of(e){return this.pieces.filter(t=>t.stage===e)}done(e){return this.of(e).every(e=>e.placed)}unlocked(e){return this.demoClear()&&E5[e].every(e=>this.done(e))}demoClear(){return this.demo.isClear(`old-step`)&&this.demo.isClear(`old-landing`)}choices(){return C5.filter(e=>!this.done(e)&&this.unlocked(e))}get stage(){let e=this.choices();return this.manual&&e.includes(this.manual)?this.manual:e[0]??null}handStep(){return{mode:`driver`,done:C5.filter(e=>this.done(e)).length}}count(e){return this.of(e).filter(e=>e.placed).length}get required(){return this.pieces.filter(e=>e.stage!==`railing`)}get placed(){return this.required.filter(e=>e.placed).length}get deckPlanks(){return this.count(`planks`)}get stairTreads(){return this.count(`treads`)}get railingPlaced(){return this.done(`railing`)}get ledgerPlaced(){return this.pieces[0].placed}pillLabel(){let e=this.stage;return e?T5[e]:`Build`}secondary(){let e=this.choices(),t=this.stage;return t&&(this.manual=e[(e.indexOf(t)+1)%e.length]),this.modeLabel()}modeLabel(){let e=this.stage;return e?`${w5[e]} ${this.count(e)}/${this.of(e).length}`:this.demoClear()?`All built!`:`Demo first`}pick(e,t){let n=this.stage;if(!n)return;let r=(e.hit?.distance??30)+.4,i,a=r,o=this.ctx.playerPos(),s=this.of(n).filter(e=>!e.placed&&e.box.distanceToPoint(o)<n7);for(let t of s){let n=b5(e.ray,t.box,.02);n<a&&([i,a]=[t,n])}if(i||!t)return i;let c=.5;for(let t of s){let n=e.ray.distanceToPoint(t.center);n<c&&([i,c]=[t,n])}return i}wants(e){return!!this.pick(e,!0)}press(e){if(this.rapidT=.12,!this.demoClear())return this.ctx.toast(`Smash the rotten steps first — demo day!`,`info`),this.ctx.sfx.denied(),!0;let t=this.pick(e,!0);return t?(this.nail(t,!1),!0):!1}hold(e,t){this.rapidT-=t,this.rapidT>0||this.sweep(e)}drag(e){this.sweep(e)}sweep(e){if(this.stage!==this.sweepStage)return;let t=this.pick(e,!1);t&&(this.rapidT=.1,this.nail(t,!0))}sweepStage=null;release(){this.sweepStage=null}nail(e,t){let{ctx:n}=this;this.sweepStage=e.stage,e.placed=!0,n.sim?.usePiece(e.stage),e.drop=0,e.mesh=e.build(t),e.mesh.traverse(e=>e.castShadow=e.receiveShadow=!0),n.scene.add(e.mesh),n.solids.add(e.mesh),n.sfx.nail(),n.kick(1),n.drain(.015),n.fx.dust(e.center,{n:2,size:.3,color:`#d9b98a`}),n.earn(e.stage===`planks`?3:6,e.center),this.addCollision(e),this.done(e.stage)&&(this.manual=null,n.toast({ledger:`Ledger’s on. Mostly into siding.`,joists:`16 on center, give or take 16.`,planks:`That’s a deck! Legally? Let’s not.`,stringers:`Cut by eye. The good eye.`,treads:`Stairs! Go walk up ’em. You first.`,railing:`Railing’s on. Lean away. Actually don’t.`}[e.stage],`good`),n.sfx.taskDone())}addCollision(e){let{collision:t}=this.ctx,{deck:n,planks:r}=this.spec,i=this.joistTop,a={minX:n.minX,maxX:n.maxX,minZ:Y,maxZ:n.maxZ};if(e.stage===`joists`&&this.done(`joists`))this.movePlayerClear(),t.addSolid({id:`deck-frame`,...a,y0:0,y1:i}),t.addSurface({id:`deck-frame`,...a,y:i});else if(e.stage===`planks`){let i=Number(e.id.split(`-`)[1]),a=(n.maxZ-n.minZ)/r,o=i===0?Y:n.minZ+i*a;t.addSurface({id:e.id,minX:n.minX,maxX:n.maxX,minZ:o,maxZ:n.minZ+(i+1)*a,y:n.height})}else if(e.stage===`treads`){let n=this.treads.find(t=>t.id===e.id);t.addSurface(n),t.addSolid({...n,y0:0,y1:n.y})}else e.stage===`railing`&&t.addSolid({id:e.id,minX:e.box.min.x,maxX:e.box.max.x,minZ:e.box.min.z,maxZ:e.box.max.z,y0:n.height,y1:e.box.max.y})}hover(e){let t=this.stage,n=e&&this.pick(e,!0),r=!0;for(let i of this.pieces)!e||i.placed||i.stage!==t?i.ghost.set(`hidden`,this.time):(i.ghost.set(i===n?`hot`:r?`next`:`idle`,this.time),r=!1)}update(e){this.time+=e;for(let t of this.pieces){if(t.drop>=1||!t.mesh)continue;t.drop=Math.min(1,t.drop+e/.16);let n=t.stage===`railing`?this.spec.deck.height:t.stage===`stringers`?0:t.center.y;t.mesh.position.y=n+(1-t.drop)**2*.35}}targets(){let e=this.stage;if(!e)return[];let t=this.spec.stairs;return this.of(e).filter(e=>!e.placed).map(n=>({id:n.id,x:n.center.x,y:n.center.y,z:n.center.z,stage:e,stand:{x:n.center.x,y:0,z:t.topZ+t.run*t.count+.9}}))}},o7=.08,s7=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,c7=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),l7=class{a;b;length;sealed;dir;constructor(e,t){this.a=e,this.b=t;let n=c7(t,e);this.length=Math.sqrt(s7(n,n)),this.dir={x:n.x/this.length,y:n.y/this.length,z:n.z/this.length},this.sealed=Array(Math.max(1,Math.round(this.length/o7))).fill(!1)}project(e){let t=Math.min(this.length,Math.max(0,s7(c7(e,this.a),this.dir))),n={x:this.a.x+this.dir.x*t,y:this.a.y+this.dir.y*t,z:this.a.z+this.dir.z*t},r=c7(e,n);return{along:t,dist:Math.sqrt(s7(r,r)),point:n}}seal(e,t,n,r){let i=c7(t,e),a=Math.max(1,Math.ceil(Math.sqrt(s7(i,i))/.02)),o=this.length/this.sealed.length,s=0;for(let t=0;t<=a;t++){let c=t/a,{along:l,dist:u}=this.project({x:e.x+i.x*c,y:e.y+i.y*c,z:e.z+i.z*c});if(u>r)continue;let d=Math.max(0,Math.floor((l-n)/o)),f=Math.min(this.sealed.length-1,Math.floor((l+n)/o));for(let e=d;e<=f;e++)this.sealed[e]||(this.sealed[e]=!0,s++)}return s}get sealedCount(){return this.sealed.filter(Boolean).length}get coveragePct(){return this.sealedCount/this.sealed.length*100}},u7=.07,d7=.11,f7=.018,p7=.012,m7=.35,h7=1.1,g7=.03,_7=.25,v7=(e,t)=>Math.min(t,Math.max(-t,e)),y7=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x}),b7=e=>{let t=Math.sqrt(s7(e,e));return t>1e-6?{x:e.x/t,y:e.y/t,z:e.z/t}:null},x7=class{v=0;t=0;pending=0;reset(e){this.v=this.pending=0,this.t=e}sample(e,t){this.pending+=e;let n=t-this.t;return n<.008||(this.v+=(this.pending/n-this.v)*(1-Math.exp(-n/.08)),this.pending=0,this.t=t),this.v}};function S7(e,t,n){let r=c7(n.b,n.a),i=Math.sqrt(s7(r,r)),a={x:r.x/i,y:r.y/i,z:r.z/i},o=b7(y7(a,t))??b7(y7(a,{x:0,y:1,z:0}))??{x:1,y:0,z:0},s=c7(e,n.a);return{along:s7(s,a),offset:s7(s,o),depth:s7(s,t),side:o,length:i}}function C7(e,t,n,r){if(s7(t,n.normal)<Math.cos(46*Math.PI/180))return null;let i=S7(e,t,n);return i.along<-.03||i.along>i.length+g7||Math.abs(i.depth)>.08?null:Math.abs(i.offset)<=r?Math.abs(i.offset):null}var w7=e=>({m:null,along:0,s:0,seed:e});function T7(e,t,n,r,i=0,a=0){let o=S7(e,t,n);if(r.m===null)r.m=o.offset;else{let e=Math.abs(o.along-r.along);r.m+=(o.offset-r.m)*(1-Math.exp(-e/.15)),r.s+=e}r.along=o.along;let s=o.offset-r.m,c=v7((Math.abs(s)<.012?0:v7(_7*s,.002+.016*Math.min(1,i)))+(Math.sin(r.s*28+r.seed)*.014+a*.008)*i,f7),l=c-o.offset;return{point:{x:e.x+o.side.x*l,y:e.y+o.side.y*l,z:e.z+o.side.z*l},lat:c,offset:o.offset}}var E7=2400,e9=.2,t9=.05,n9=class{ctx;patches;seams=[];smoothMode=!1;flowing=!1;beads=[];tubes;joints;last=null;lastRaw=null;lock=null;speed=new x7;freeS=0;seed=0;still=0;radius;reach;flowT=0;payT=0;quip=0;active=!1;time=0;constructor(e,t){this.ctx=e,this.patches=t;let n=e.upgrades.has(`caulk`);this.radius=n?.02:.0145,this.reach=n?.12:.05;let r=new B({color:`#fbfaf3`,roughness:.32});this.tubes=new il(new au(1,1,1,9,1,!0),r,E7),this.joints=new il(new vf(1,9,7),r,E7);for(let t of[this.tubes,this.joints])t.count=0,t.frustumCulled=!1,t.castShadow=!0,e.scene.add(t)}addSeam(e){let t=new l7(e.a,e.b),n=new R(new nu(e.width??.022,t.length,.004),new B({color:`#0b0806`,roughness:1,emissive:`#b5f500`,emissiveIntensity:0})),r=e.b.clone().sub(e.a).normalize(),i=new I().crossVectors(r,e.normal).normalize(),a=new I().crossVectors(i,r);n.quaternion.setFromRotationMatrix(new gr().makeBasis(i,r,a)),n.position.copy(e.a).add(e.b).multiplyScalar(.5),n.visible=e.ready?.()??!0,this.ctx.scene.add(n),this.seams.push({...e,model:t,gap:n})}widen(e,t){let n=this.seams.find(t=>t.id===e);n&&(n.gap.scale.x=t)}ready(e){return e.ready?.()??!0}nearest(e,t){let n=null;for(let r of this.seams){if(!this.ready(r))continue;let{dist:i}=r.model.project(e);i<=t&&(!n||i<n.dist)&&(n={seam:r,dist:i})}return n}get coveragePct(){return function(e){let t=e.reduce((e,t)=>e+t.sealed.length,0);return t?e.reduce((e,t)=>e+t.sealedCount,0)/t*100:0}(this.seams.map(e=>e.model))}get beadSegments(){return this.beads.length}get messyCount(){return this.beads.reduce((e,t)=>e+ +!!t.messy,0)}secondary(){return this.smoothMode=!this.smoothMode,this.modeLabel()}modeLabel(){return this.smoothMode?`Wet Finger`:`Lay Bead`}pillLabel(){return this.smoothMode?`Smooth`:`Bead`}wants(e){return!!e.hit&&(!!this.nearest(e.hit.point,.26)||!!this.patches?.nearCaulkable(e.hit.point))}press(e){return this.release(),this.still=0,e.hit?this.smoothMode?this.smooth(e.hit.point):(this.ctx.sfx.squish(),this.extrude(e,!0),!0):!1}drag(e){e.hit?this.smoothMode?this.smooth(e.hit.point):this.extrude(e,!1):this.release()}hold(e,t){if(this.smoothMode||!e.hit||!this.last||(this.flowT=.1,this.still+=t,this.still<.35))return;let n=this.beads.at(-1);!n||n.r>=.05||(n.r=Math.min(.05,n.r+t*.035),n.r>.034&&!n.messy&&(n.messy=!0,this.ctx.toast(`Load-bearing caulk!`,`shoddy`)),this.write(this.beads.length-1))}release(){this.last=this.lastRaw=null,this.lock=null}extrude(e,t){let n=e.hit.point.clone(),r=e.t??performance.now()/1e3,i=this.lastRaw;if(t||!i){this.speed.reset(r),this.freeS=0,this.seed=Math.random()*Math.PI*2;let t=this.place(e,n,null,0).point;this.lay(t,t.clone().addScaledVector(new I(0,1,0),.001)),this.last=t}else{let t=i.distanceTo(n);if(t<.018)return;if(t>1.6){this.release(),this.lastRaw=n,this.last=n.clone().addScaledVector(e.normal,this.radius*.8);return}let a=this.speed.sample(t,r),o=function(e){return e<=.35?0:e<=1.1?(e-m7)/.7500000000000001:Math.min(1.6,1+(e-h7)*.5)}(a),s=Math.ceil(t/.04),c=n.clone().sub(i).normalize();for(let r=1;r<=s;r++){this.freeS+=t/s;let l=this.place(e,i.clone().lerp(n,r/s),c,o);!this.lock&&a>1.6&&Math.random()<.18||this.lay(this.last??l.point,l.point,l.messy),this.last=l.point}}this.lastRaw=n,this.still=0,this.flowT=.12,this.ctx.drain(.0012)}place(e,t,n,r){let i=e.normal;if(this.lock){let e=S7(t,i,this.lock.seam);(Math.abs(e.offset)>.12||Math.abs(e.depth)>.12||e.along<-.03||e.along>e.length+g7)&&(this.lock=null)}if(!this.lock){let n=1/0;for(let r of this.seams){if(!this.ready(r))continue;let a=C7(t,i,r,e.touch?d7:u7);a!==null&&a<n&&(n=a,this.lock={seam:r,state:w7(this.seed)})}}let a=Math.random()*2-1,o=t.clone(),s;if(this.lock){let e=T7(t,i,this.lock.seam,this.lock.state,r,a);o.copy(e.point),s=Math.abs(e.offset)>t9||r>=1}else if(n){let e=new I().crossVectors(n,i).normalize();o=o.addScaledVector(e,function(e,t,n,r){return v7((Math.sin(e*28+t)*.014+r*.008)*n,p7)}(this.freeS,this.seed,r,a))}return{point:o.addScaledVector(i,this.radius*.8),messy:s}}lay(e,t,n){if(this.beads.length>=E7)return;let r=this.lock?{seam:this.lock.seam,dist:0}:this.nearest(e.clone().lerp(t,.5),e9),i=n??(!!r&&r.dist>t9),a=this.radius*(.88+Math.random()*.26)*(i?1.35:1)*(r?Math.min(1.7,.7+r.seam.gap.scale.x*.3):1);if(this.ctx.sim?.use(`caulk`,Math.max(.03,e.distanceTo(t))/3),this.beads.push({a:e,b:t,r:a,seam:r?.seam??null,messy:i,smooth:!1}),this.write(this.beads.length-1),this.patches?.caulk(e,t),!r)return;let o=r.seam.model.coveragePct,s=r.seam.model.seal(e,t,this.reach,e9);if(this.payT+=s,this.payT>=10&&(this.payT=0,this.ctx.earn(4,t)),o<95&&r.seam.model.coveragePct>=95){let e=[`Do your best, caulk the rest!`,`Sealed tighter than the security deposit.`,`Load-bearing caulk!`];this.ctx.toast(e[this.quip++%e.length],i?`shoddy`:`good`),this.ctx.sfx.coin()}}smooth(e){let t=!1;return this.beads.forEach((n,r)=>{if(!n.smooth&&n.seam&&!(n.a.distanceTo(e)>.17&&n.b.distanceTo(e)>.17)){for(let e of[n.a,n.b]){let t=n.seam.model.project(e).point;e.set(t.x,t.y,t.z).addScaledVector(n.seam.normal,.008)}n.r=Math.min(n.r,this.radius*.95),n.smooth=!0,n.messy=!1,this.write(r),t=!0}}),t&&(this.ctx.sfx.squish(),this.messyCount===0&&this.beads.length>8&&this.quip++%4==0&&this.ctx.toast(`Licked the finger. Smooth as a sales pitch.`,`good`)),t}m4=new gr;q=new bn;up=new I(0,1,0);v=new I;s=new I;write(e){let t=this.beads[e];this.v.copy(t.b).sub(t.a);let n=Math.max(1e-4,this.v.length());this.q.setFromUnitVectors(this.up,this.v.divideScalar(n)),this.tubes.setMatrixAt(e,this.m4.compose(this.v.copy(t.a).lerp(t.b,.5),this.q,this.s.set(t.r,n,t.r)));let r=t.r*(t.smooth?1:1.12);this.joints.setMatrixAt(e,this.m4.compose(t.b,this.q,this.s.set(r,r,r))),this.tubes.count=this.joints.count=this.beads.length,this.tubes.instanceMatrix.needsUpdate=this.joints.instanceMatrix.needsUpdate=!0}hover(e){this.active=e!==null}update(e){this.time+=e,this.flowT=Math.max(0,this.flowT-e),this.flowing=this.flowT>0,this.ctx.sfx.loop(`caulk`,this.flowing?.13:0);let t=.5+.5*Math.sin(this.time*5),n=this.ctx.upgrades.has(`laser`)?1.7:1;for(let e of this.seams){e.gap.visible=this.ready(e);let r=e.gap.material,i=this.lock?.seam===e?2.4:1;r.emissiveIntensity=this.active&&e.model.coveragePct<95?(.12+t*.3)*n*i:0}}targets(){let e=[];for(let t of this.seams){if(!this.ready(t)||t.model.coveragePct>=85)continue;let n=t.model.sealed.indexOf(!1),r=t.a.clone().lerp(t.b,(n+.5)/t.model.sealed.length);e.push({id:t.id,x:r.x,y:r.y,z:r.z,stand:this.stand(t,r)})}return e}stand(e,t){if(e.stand)return e.stand();let n=e.a.y===e.b.y?1.9:2.7;return{x:t.x+e.normal.x*n,y:0,z:t.z+e.normal.z*n}}seamEnds(){return this.seams.filter(e=>this.ready(e)).map(e=>({id:e.id,start:{x:e.a.x,y:e.a.y,z:e.a.z},end:{x:e.b.x,y:e.b.y,z:e.b.z},coveragePct:e.model.coveragePct,stand:this.stand(e,e.a.clone().lerp(e.b,.5))}))}},r9={drywall:[`That wall was 40% mold. Gone.`,`Asbestos? Never heard of her.`,`Demo day, baby!`],cabinet:[`Vintage. Dumpster vintage.`,`It was load-bearing grease.`],tile:[`Backsplash? More like backcrash.`,`Crunchy!`],wood:[`It came apart like wet cake.`,`Those steps had one job.`],junk:[`Somebody’s heirloom. Was.`,`Held up by termites holding hands.`]},i9=[`Whoops, load-bearing drywall!`,`That was the GOOD wall!`,`Picture frame’ll cover that.`,`New pass-through window. You’re welcome.`],a9=.32,o9=class{ctx;patches;pieces=[];hazards=0;swingT=0;spray=null;extra=null;constructor(e,t){this.ctx=e,this.patches=t}add(e){this.ctx.scene.add(e.group),e.group.updateWorldMatrix(!0,!0),e.group.userData.demoPiece=e.id,e.group.traverse(e=>{e.castShadow=!0,e.receiveShadow=!0}),this.ctx.solids.add(e.group),this.pieces.push({...e,box:new ha().setFromObject(e.group),broken:!1})}buildApartment(){this.rottenBay(f3),this.build(h3(0,g4.minZ)),this.oldTile(p3)}rottenBay(e){let t=new B({map:H(`rotten`),roughness:.95}),n=U(`#ddd6c6`,1),r=v4/2;for(let i of b4)for(let[a,o]of[`low`,`high`].entries()){let s=new L,c=G(.03,r-.012,_4-.012,.004,t);s.add(c),s.position.set(e.x+.02,r*(a+.5),e.z+i.z),s.rotation.x=(a?-1:1)*.008,this.add({id:`rotten-${i.id}-${o}`,kind:`drywall`,group:s,out:new I(1,0,0),mats:[t,n,n]})}}oldTile(e){let t=new B({map:H(`crackedTile`),roughness:.5}),n=U(`#8d8371`,1),r=(e.to-e.from)/2,i=(e.from+e.to)/2;for(let a of[-1,1]){let o=new L;o.add(G(r-.01,e.maxY-e.minY,.025,.004,t)),o.position.copy(u3(e.face,e.at,i+a*r/2,(e.minY+e.maxY)/2,.016)),o.rotation.y=c3[e.face],this.add({id:`${e.id}-${a<0?`left`:`right`}`,kind:`tile`,group:o,out:new I().copy(l3(e.face)),mats:[t,n,t]})}}build(e){for(let t of e)t.kind===`cabinet`?this.oldCabinet(t):t.kind===`junk`?this.junk(t):t.kind===`steps`?this.steps(t):this.oldFence(t)}oldCabinet(e){let t=e.upper?e3.upper:e3.lower,n=new B({map:H(`oldCabinet`),roughness:.85}),r=U(`#241509`,1),i=new L,a=(e.w??e3.width)-.04;i.add(G(a,t.h-.04,t.d-.05,.01,n));let o=G(a-.08,t.h-.14,.01,.004,r),s;o.position.z=t.d/2-.022,i.add(o);for(let e of[-1,1]){(s=G(a/2-.03,t.h-.1,.022,.006,n)).position.set(a/4*e,e>0?-.045:0,t.d/2),s.rotation.z=e>0?-.12:.02;let r=G(.022,.022,.03,.01,U(`#c9a24a`,.35,.7));r.position.set(-e*(a/4-.06),0,.02),s.add(r),i.add(s)}let c=new I().copy(l3(e.face));i.position.copy(u3(e.face,e.at,e.along,t.y,t.d/2)),i.rotation.set(0,c3[e.face],e.sag??0,`YXZ`);let l=e.upper?void 0:`old-${e.id}`;if(l){let n=u3(e.face,e.at,e.along-a/2,0,-1),r=u3(e.face,e.at,e.along+a/2,0,t.d);this.ctx.collision.addSolid({id:l,minX:Math.min(n.x,r.x),maxX:Math.max(n.x,r.x),minZ:Math.min(n.z,r.z),maxZ:Math.max(n.z,r.z),y0:0,y1:t.h})}this.add({id:e.id,kind:`cabinet`,group:i,out:c,mats:[n,n,r],door:s,solidId:l})}junk(e){let t=new B({map:H(e.look===`cabinet`?`oldCabinet`:`rottenWood`),roughness:.9}),n=U(`#241509`,1),r=new L,i=(e,n,i,a,o,s,c=0)=>{let l=G(e,n,i,.006,t);l.position.set(a,o,s),l.rotation.z=c,r.add(l)};for(let t of[-1,1])i(.03,e.h,e.d,t*(e.w/2-.015),e.h/2,0);i(e.w,.03,e.d,0,e.h-.015,0);let a=G(e.w-.03,e.h-.03,.012,.003,n);a.position.set(0,e.h/2,-e.d/2+.01),r.add(a);let o=Math.max(1,Math.round(e.h/.45));for(let t=0;t<o;t++)i(e.w-.06,.03,e.d-.03,0,.08+t*(e.h-.1)/o,0,t%2?.05:-.02);i(e.w*.46,e.h*.9,.022,-e.w*.24,e.h*.47,e.d/2+.012,.03),r.position.set(e.x,0,e.z),r.rotation.y=e.ry??0;let[s,c]=Math.abs(Math.sin(e.ry??0))>.7?[e.d/2,e.w/2]:[e.w/2,e.d/2];this.ctx.collision.addSolid({id:e.id,minX:e.x-s,maxX:e.x+s,minZ:e.z-c,maxZ:e.z+c,y0:0,y1:e.h}),this.add({id:e.id,kind:`junk`,group:r,out:new I(Math.round(Math.sin(e.ry??0)),.3,Math.round(Math.cos(e.ry??0))),mats:[t,n],solidId:e.id})}steps(e){let t=new B({map:H(`rottenWood`),roughness:.95}),n=U(`#3a3024`,1),{id:r,width:i,y:a,z0:o,z1:s,tilt:c}=e,l=new L,u=Math.max(1,Math.round((s-o)/.2));for(let e=0;e<u;e++){let n=G(i,.045,(s-o)/u-.02,.006,t);n.position.set(e%2*.05,a-.022,o+(e+.5)*(s-o)/u),n.rotation.set(0,(e%2?-1:1)*.03,c*(e%2?1:-.6)),l.add(n)}for(let e of[-1,1]){let n=G(.07,a-.03,s-o-.06,.006,t);n.position.set(e*(i/2-.1),(a-.03)/2,(o+s)/2),n.rotation.z=e*.05,l.add(n)}l.position.x=e.x,this.ctx.collision.addSolid({id:r,minX:e.x-i/2,maxX:e.x+i/2,minZ:o,maxZ:s,y0:0,y1:Math.max(a,.5)}),this.add({id:r,kind:`wood`,group:l,out:new I(0,.3,1),mats:[t,n],solidId:r})}oldFence(e){let t=new B({map:H(`rottenWood`),roughness:.95}),n=U(`#3a3024`,1),r=new L,i=Math.max(2,Math.round(e.len/.19));for(let n=0;n<i;n++){if(n%5==3)continue;let a=1.15+Math.sin(n*2.3)*.3,o=G(.14,a,.02,.004,t);o.position.set((n+.5)*(e.len/i)-e.len/2,a/2,.03),o.rotation.z=Math.sin(n*5.1)*.08,r.add(o)}for(let n of[.35,1]){let i=G(e.len,.08,.04,.004,t);i.position.y=n,i.rotation.z=n>.5?.03:-.02,r.add(i)}let a=e.ry??0;r.position.set(e.x,0,e.z),r.rotation.set(e.lean,a,0,`YXZ`);let[o,s]=Math.abs(Math.sin(a))>.7?[.12,e.len/2]:[e.len/2,.12];this.ctx.collision.addSolid({id:e.id,minX:e.x-o,maxX:e.x+o,minZ:e.z-s,maxZ:e.z+s,y0:0,y1:1.3}),this.add({id:e.id,kind:`junk`,group:r,out:new I(Math.round(Math.sin(a)),.3,Math.round(Math.cos(a))),mats:[t,n],solidId:e.id})}buildYard(){let e=(e,t,n,r,i)=>this.steps({kind:`steps`,id:e,x:r3,width:1.3,y:t,z0:n,z1:r,tilt:i});e(`old-step-1`,.2,5.62,6.05,.09),e(`old-step-2`,.4,5.17,5.6,-.07),e(`old-step-3`,.6,4.72,5.15,.05),e(`old-landing`,.8,t3.minZ+.1,4.7,.05)}isBroken(e){return this.pieces.find(t=>t.id===e)?.broken??!0}isClear(e){return this.pieces.every(t=>t.broken||!t.id.startsWith(e))}get broken(){return this.pieces.filter(e=>e.broken).length}pick(e){let t=v5(e.hit?.object,`demoPiece`),n=this.pieces.find(e=>e.id===t&&!e.broken);if(n)return n;let r,i=(e.hit?.distance??20)+.05;for(let t of this.pieces){if(t.broken)continue;let n=b5(e.ray,t.box,.05);n<i&&([r,i]=[t,n])}return r}wants(e){return!!this.pick(e)||v5(e.hit?.object,`hazard`)===`pipe`}press(e){this.swingT=a9,this.ctx.kick(1),this.ctx.sfx.swing();let t=this.pick(e);return t?(this.smash(t),!0):this.extra?.(e)||this.hazard(e)}hold(e,t){if(this.swingT-=t,this.swingT>0)return;this.swingT=a9,this.ctx.kick(1),this.ctx.sfx.swing();let n=this.pick(e);n&&this.smash(n)}smash(e){e.broken=!0;let{ctx:t}=this;t.solids.delete(e.group),t.scene.remove(e.group),e.solidId&&t.collision.remove(e.solidId);let n=e.box.getCenter(new I),r=e.box.getSize(new I);t.fx.shatter(n,r,e.mats,e.out,26),e.door&&(e.door.updateWorldMatrix(!0,!1),e.door.matrixWorld.decompose(e.door.position,e.door.quaternion,e.door.scale),t.fx.toss(e.door,e.out.clone().multiplyScalar(2.4).add(new I(.5,2.4,0))));for(let i=0;i<3;i++){let i=n.clone().add(new I(r.x*(Math.random()-.5),r.y*(Math.random()-.5),r.z*(Math.random()-.5)));t.fx.dust(i.addScaledVector(e.out,.15),{n:4,size:.9,spread:.5,color:e.kind===`wood`||e.kind===`junk`?`#9a8868`:`#e3dccb`})}e.kind===`tile`?t.sfx.crunchTile():t.sfx.smash(),t.drain(.03),t.earn(5,n);let i=r9[e.kind];this.broken%2==1&&t.toast(i[this.broken%i.length],`good`)}hazard(e){let{hit:t}=e;if(!t)return!1;if(v5(t.object,`hazard`)===`pipe`)return this.hazards++,this.spray={pos:t.point.clone().addScaledVector(e.normal,.03),t:5},this.ctx.sfx.clang(),this.ctx.toast(`Whoops, found the water line! It’s a feature shower now.`,`shoddy`),!0;let n=v5(t.object,`paintSurface`)??v5(t.object,`hazard`);return n?(this.hazards++,this.patches.punch(n,t.point,e.normal),this.ctx.sfx.whoops(),this.ctx.fx.dust(t.point,{n:7,size:.5}),this.ctx.fx.shatter(t.point,new I(.2,.2,.1),[U(`#e6e0d2`,1)],e.normal,9),this.ctx.toast(i9[(this.hazards-1)%i9.length],`shoddy`),!0):!1}punchTileBed(e,t){this.hazards++;let n=this.patches.punch(`interior`,e,t);return n.pinned=!0,this.ctx.sfx.whoops(),this.ctx.fx.dust(e,{n:7,size:.5}),this.ctx.fx.shatter(e,new I(.2,.2,.1),[U(`#e6e0d2`,1)],t,9),n}hover(){}stopLeak(){this.spray=null}update(e){this.ctx.sfx.loop(`spray`,this.spray?.16:0),this.spray&&(this.spray.t-=e,this.ctx.fx.drops(this.spray.pos,new I(1,.3,0),2),this.spray.t<=0&&(this.spray=null,this.ctx.toast(`Zip-tied it. That ain’t going nowhere.`,`info`)))}targets(){return this.pieces.filter(e=>!e.broken).map(e=>{let t=e.box.getCenter(new I).clone();e.out.x?t.x=e.out.x>0?e.box.max.x:e.box.min.x:t.z=e.out.z>0?e.box.max.z:e.box.min.z;let n=e.kind===`wood`?1.6:1.7;return{id:e.id,x:t.x,y:t.y,z:t.z,stand:{x:t.x+e.out.x*n,y:0,z:t.z+e.out.z*n}}})}},s9=[200,193,168],c9=[188,182,166],l9=.028,u9=.1,d9=.1,f9=.16,p9=class{tape;mud;constructor(e,t){this.tape=new l7(e,t),this.mud=new l7(e,t)}get pass(){return this.tape.coveragePct<90?`tape`:this.mud.coveragePct<90?`mud`:null}get done(){return this.pass===null}stroke(e,t,n){let r=e===`tape`?this.tape:this.mud,i=[...r.sealed];return r.seal(t,n,d9,f9),r.sealed.flatMap((e,t)=>e&&!i[t]?[t]:[])}},m9=class{ctx;sheets;hung;seam=null;a=new I;b=new I;normal=new I;bare=[];glow=null;stroke=null;last=null;time=0;active=!1;constructor(e,t,n){this.ctx=e,this.sheets=t,this.hung=n}addSeam(e,t,n){this.a.copy(e),this.b.copy(t),this.normal.copy(n),this.seam=new p9(e,t);let r=this.seam.tape.sealed.length,i=e.distanceTo(t)/r,a=new bn().setFromUnitVectors(new I(0,0,1),n),o=new rc({color:`#000000`,transparent:!0,opacity:.13,depthWrite:!1}),s=new rc({color:`#000000`,transparent:!0,opacity:.45,depthWrite:!1}),c=new z(i,.024),l=new z(i,.003);for(let i=0;i<r;i++){let u=new L,d=new R(c,o),f=new R(l,s);f.position.z=3e-4,u.add(d,f),u.quaternion.copy(a),u.position.copy(e).lerp(t,(i+.5)/r).addScaledVector(n,.0015),u.visible=!1,this.ctx.scene.add(u),this.bare.push(u)}this.glow=new R(new z(e.distanceTo(t),.07),new rc({color:`#b5f500`,transparent:!0,opacity:0,depthWrite:!1})),this.glow.quaternion.copy(a),this.glow.position.copy(e).lerp(t,.5).addScaledVector(n,.002),this.glow.visible=!1,this.ctx.scene.add(this.glow)}get ready(){return!!this.seam&&this.hung()}pick(e){if(!this.ready||this.seam.done)return;let t=this.onWall(e);if(!t)return;let{along:n,dist:r}=this.seam.tape.project(t),i=Math.abs((t.z-this.a.z)*Math.sign(this.b.z-this.a.z)-n);return r<=(e.touch?.16:.12)&&i<=.08?t:void 0}onWall(e){let{ray:t,hit:n}=e,r=t.direction.dot(this.normal);if(r>=-.05)return;let i=this.a.clone().sub(t.origin).dot(this.normal)/r;if(!(i<0||n&&i>n.distance+.15||n&&n.distance<i-.25))return t.at(i,new I)}press(e){this.release();let t=this.pick(e);return t?(this.stroke=this.seam.pass,this.last=t,this.run(t,t),this.ctx.sfx.trowel(),this.ctx.kick(.4),!0):!1}drag(e){if(!this.stroke)return;let t=this.onWall(e);t&&this.run(this.last??t,t),this.last=t??null}release(){this.stroke=null,this.last=null}run(e,t){let n=this.seam,r=this.stroke,i=n.pass,a=n.stroke(r,e,t);if(!a.length)return;for(let e of a)this.stamp(r,e);if(i===n.pass)return;let o=r===`tape`?n.tape:n.mud;o.sealed.forEach((e,t)=>{e||(o.sealed[t]=!0,this.stamp(r,t))}),this.stroke=null,this.ctx.sfx.taskDone(),r===`tape`?this.ctx.toast(`Tape’s on. Drag it again to mud.`,`good`):(this.ctx.toast(`Taped, mudded, and only slightly lumpy.`,`good`),this.ctx.earn(25,t))}stamp(e,t){let n=this.bare.length;this.ctx.sim?.use(e,(e===`mud`?3:1)/n),this.bare[t].visible=!1;let r=e===`tape`?l9:u9,i=e===`tape`?(Math.random()-.5)*.008:0;for(let a of this.sheets()){let o=a.localAt(this.a.clone().lerp(this.b,t/n)),s=a.localAt(this.a.clone().lerp(this.b,(t+1)/n));a.underpaint(Math.min(o.x,s.x),o.y-r+i,Math.max(o.x,s.x)+.004,o.y+r+i,e===`tape`?s9:c9,e===`mud`?.04:0)}}update(e){this.time+=e;let t=this.seam;if(!t||!this.glow)return;let n=this.ready;this.bare.forEach((e,r)=>e.visible=n&&!t.tape.sealed[r]&&!t.mud.sealed[r]),this.glow.visible=n&&this.active&&!t.done,this.glow.material.opacity=.14+.1*Math.sin(this.time*5)}},h9=.28,g9=e=>Math.min(.6,Math.max(.22,2*e+.04)),_9={open:`backer`,backed:`patch`,screwed:`tape`,taped:`mud`},v9={open:0,backed:1,patched:2,screwed:3,taped:4,mudded:5,caulked:5,covered:5},y9=e=>e.patchable?_9[e.state]??null:null,b9={mudded:4,caulked:2,screwed:1,taped:1,covered:6},x9=e=>e.state===`mudded`||e.state===`caulked`||e.state===`screwed`||e.state===`taped`||e.state===`covered`,S9=e=>!e.pinned&&(e.state===`open`||e.state===`backed`)||e.state===`screwed`||e.state===`taped`,C9=e=>e.state===`open`||e.state===`backed`?e.radius+.02:g9(e.radius)/2+.04,w9=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),T9=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z;function E9(e,t){let n=e.normal,r=w9(t,e.center),i=T9(r,n),a={x:r.x-n.x*i,y:r.y-n.y*i,z:r.z-n.z*i},o=Math.hypot(n.x,n.z)||1;return{u:(a.x*n.z-a.z*n.x)/o,v:a.y,dist:Math.sqrt(T9(a,a)),depth:i}}var eS=class{holes=[];seq=0;punch(e,t,n,r,i=!0){let a=this.holes.find(e=>T9(e.normal,n)>.9&&Math.sqrt(T9(w9(e.center,t),w9(e.center,t)))<=.25);if(a){let e=Math.sqrt(T9(w9(a.center,t),w9(a.center,t)));return a.center={x:(a.center.x+t.x)/2,y:(a.center.y+t.y)/2,z:(a.center.z+t.z)/2},a.radius=Math.min(h9,Math.max(a.radius,r)+e/2),a.state=`open`,a.sectors.fill(!1),{hole:a,merged:!0,evicted:null}}let o={id:`hole-${this.seq++}`,surfaceId:e,center:{...t},normal:{...n},radius:r,state:`open`,patchable:i,sectors:Array(8).fill(!1)};this.holes.push(o);let s=null,c=this.holes.filter(e=>e.state===`open`&&!e.pinned);return c.length>24&&(s=c[0],this.holes.splice(this.holes.indexOf(s),1)),{hole:o,merged:!1,evicted:s}}advance(e){let t=y9(e);return t&&(e.state={backer:`backed`,patch:`patched`,tape:`taped`,mud:`mudded`}[t]),t}screwsIn(e){e.state===`patched`&&(e.state=`screwed`)}nearCaulkable(e){return this.holes.find(t=>{if(!S9(t))return!1;let n=E9(t,e);return Math.abs(n.depth)<.08&&n.dist<=C9(t)+.04})}fill(e,t){let n=w9(t,e),r=Math.max(1,Math.ceil(Math.sqrt(T9(n,n))/.01)),i=[];for(let t of this.holes){if(!S9(t))continue;let a=C9(t),o=!1;for(let i=0;i<=r;i++){let s=E9(t,{x:e.x+n.x*i/r,y:e.y+n.y*i/r,z:e.z+n.z*i/r});if(Math.abs(s.depth)>.08||s.dist>a)continue;let c=(Math.atan2(s.v,s.u)+Math.PI)/(Math.PI*2);t.sectors[Math.min(7,Math.floor(c*8))]=!0,o=!0}o&&t.sectors.filter(Boolean).length>=6&&(t.state=`caulked`,i.push(t))}return i}get finished(){return this.holes.filter(x9).length}cover(e){let t=this.holes.filter(t=>!x9(t)&&e(t.center));for(let e of t)e.state=`covered`;return t}get stepsDone(){return this.holes.reduce((e,t)=>e+v9[t.state],0)}get refund(){return this.holes.reduce((e,t)=>e+(b9[t.state]??0),0)}},tS=.6,nS=class{ctx;registry=new eS;active=!1;looks=new Map;holeGeo=new z(1,1);time=0;lift=0;constructor(e){this.ctx=e}get screws(){return[...this.looks.values()].flatMap(e=>e.screws)}punch(e,t,n){let r=typeof e==`string`?null:e,i=.32+Math.random()*.16,a=!!r||e===`interior`||t.z<=3.1,{hole:o,evicted:s}=this.registry.punch(r?.opts.id??String(e),t,n,.31*i,a);s&&this.strip(s.id),this.strip(o.id);let c=new I().copy(o.center),l=new I().copy(o.normal),u=new L;u.position.copy(c),u.quaternion.setFromUnitVectors(new I(0,0,1),l);let d=new R(this.holeGeo,new B({map:H(`hole`),transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-4}));this.lift=(this.lift+1)%24,d.position.z=.006+this.lift*2e-4,d.rotation.z=Math.random()*6,d.scale.setScalar(o.radius/.31);let f=new R(new _f(1,1.12,32),new rc({color:`#b5ff3a`,transparent:!0,depthWrite:!1}));return f.position.z=.02,f.visible=!1,u.add(d,f),this.ctx.scene.add(u),this.looks.set(o.id,{wall:r,root:u,decal:d,ring:f,backer:null,patch:null,screws:[],uncover:[],slide:1}),o}cover(e){let t=this.registry.cover(e);for(let e of t){let t=this.looks.get(e.id);t.root.visible=!1;for(let e of t.screws)e.group.visible=!1}return t.length}strip(e){let t=this.looks.get(e);if(t){this.ctx.scene.remove(t.root);for(let e of t.screws)this.ctx.scene.remove(e.group);for(let e of t.uncover)e();this.looks.delete(e)}}pick(e){let{ray:t,hit:n}=e,r,i=1/0;for(let e of this.registry.holes){if(!y9(e)&&!(e.state===`patched`&&e.patchable))continue;let a=new I().copy(e.center);if(t.direction.dot(new I().copy(e.normal))>=0||n&&t.origin.distanceTo(a)>n.distance+.2)continue;let o=t.distanceToPoint(a);o<(e.state===`open`||e.state===`backed`?e.radius:g9(e.radius)/2)+.04&&o<i&&([r,i]=[e,o])}return r}work(e){let t=this.looks.get(e.id);if(e.state===`patched`){this.ctx.toast(`Three screws first. Grab the Impact (3).`,`info`);return}let n=this.registry.advance(e);n&&(this.ctx.kick(.7),n===`backer`?this.ctx.sim?.use(`patchKit`):n===`mud`&&this.ctx.sim?.use(`mud`),n===`backer`?this.addBacker(e,t):n===`patch`?this.addPatch(e,t):n===`tape`?this.addTape(e,t):this.mud(e,t))}addBacker(e,t){let n=new B({map:H(`stud`),roughness:.9});t.backer=G(2*e.radius+.16,.063,.004,.001,n),t.backer.position.z=.0085,t.root.add(t.backer),t.slide=0,this.ctx.sfx.clack(),this.ctx.toast(`Backer’s in. Click again for the patch.`,`info`)}addPatch(e,t){let n=Math.random()<.15,r=n?1.7*e.radius:g9(e.radius),i=new I().copy(e.center);if(t.wall){let{w:e,h:n}=t.wall.opts,a=t.wall.localAt(i);t.wall.group.updateWorldMatrix(!0,!1),i.copy(t.wall.group.localToWorld(new I(yn.clamp(a.x,r/2,Math.max(r/2,e-r/2))-e/2,yn.clamp(a.y,r/2,Math.max(r/2,n-r/2))-n/2,0)))}let a=e=>(Math.random()-.5)*2*e,o=yn.degToRad(4+Math.random()*4)*(Math.random()<.5?-1:1),s=new L;s.position.copy(t.root.worldToLocal(i.clone())),s.position.x+=a(.008),s.position.y+=a(.008),s.rotation.z=o;let c=new R(new z(r+.014,r+.01),U(`#1b1612`,1));c.position.z=.0105;let l=U(`#b9b6ac`,.95),u=G(r,r,.008,.003,l);u.position.z=.012,s.add(c,u),t.root.add(s),t.patch=s,t.backer.visible=!1,t.wall&&t.uncover.push(t.wall.addCover(i,r/2,l));let d=new I().copy(e.normal),f=new I(d.z,0,-d.x).normalize();t.screws=[-.36,.02,.36].map((t,n)=>{let o=i.clone().addScaledVector(f,t*r).addScaledVector(d,.017);o.y+=a(.015);let s=aS(`${e.id}-screw-${n}`,o,d);return s.group.visible=!0,this.ctx.scene.add(s.group),s}),this.ctx.sfx.thud(),this.ctx.toast(n?`Close enough. Caulk exists.`:`Patched. Now screw it (Impact, 3).`,n?`shoddy`:`info`)}addTape(e,t){let n=U(`#c8c1a8`,.9),r=g9(e.radius);for(let[e,i,a,o]of[[0,.5,1.1,0],[0,-.5,1.1,0],[.5,0,0,1.1],[-.5,0,0,1.1]]){let s=new R(new z(a?a*r:.05,o?o*r:.05),n);s.position.set(e*r,i*r,.0175),t.patch.add(s)}this.ctx.sfx.trowel(),this.ctx.toast(`Taped. One more for mud.`,`info`)}mud(e,t){let n=g9(e.radius)/2+.06;t.root.updateWorldMatrix(!0,!0);let r=t.patch.getWorldPosition(new I);for(let e of t.screws)e.group.visible=!1;t.decal.visible=t.patch.visible=t.backer.visible=!1;for(let e of t.uncover.splice(0))e();if(t.wall){let e=t.wall.localAt(r);t.wall.underpaint(e.x-n,e.y-n,e.x+n,e.y+n,c9,.04)}else{let r=new R(new iu(n,24),U(`#bcb6a6`,.95));r.position.z=e.pinned?-.0015:.004,t.root.add(r)}this.ctx.sfx.trowel(),this.ctx.earn(8,r),this.ctx.toast(`Patched and mudded. Never happened.`,`good`)}caulk(e,t){for(let n of this.registry.fill(e,t)){let e=this.looks.get(n.id);if(!e.patch){let t=U(`#f4f2e8`,.4),r=new R(new gf(1,1),t);r.scale.set(n.radius,n.radius*.92,.016),r.position.z=.008,e.root.add(r),e.decal.visible=!1,e.backer&&(e.backer.visible=!1),e.wall&&e.uncover.push(e.wall.addCover(new I().copy(n.center),n.radius,t))}this.ctx.earn(4,t),this.ctx.toast(`Hole? What hole? Caulk and paint.`,`good`)}}nearCaulkable(e){return!!this.registry.nearCaulkable(e)}update(e){this.time+=e;let t=.5+.5*Math.sin(this.time*6);for(let n of this.registry.holes){let r=this.looks.get(n.id);if(n.pinned){r.root.visible=!n.buried;for(let e of r.screws)e.group.visible=!n.buried&&n.state!==`mudded`}if(r.backer&&r.slide<1){r.slide=Math.min(1,r.slide+e/tS),r.backer.rotation.z=(1-Math.min(1,r.slide*1.6))*(Math.PI/2);let t=yn.clamp((r.slide-.6)/.4,0,1);r.backer.scale.x=1-t*(1-1.5*n.radius/(2*n.radius+.16))}n.state===`patched`&&r.screws.every(e=>e.state===`flush`||e.state===`torn`)&&(this.registry.screwsIn(n),this.ctx.toast(`Patch is on. Tape it, caulk it, or leave it.`,`good`)),r.ring.visible=this.active&&!!y9(n),r.ring.visible&&(r.ring.scale.setScalar(n.state===`open`||n.state===`backed`?n.radius:g9(n.radius)*.72),r.ring.material.opacity=.35+t*.4)}}targets(){return this.registry.holes.map(e=>({id:e.id,...e.center,state:e.state,normal:{...e.normal}}))}},rS={"sheet-low":[.17,.62,1.12],"sheet-high":[1.32,1.8,2.32]},iS=.17;function aS(e,t,n){let r=U(`#3c4045`,.35,.7),i=U(`#c9cdd1`,.3,.6),a=new L;a.position.copy(t),a.quaternion.setFromUnitVectors(new I(0,0,1),n);let o=new L,s=K(.014,.009,.007,r,16);s.rotation.x=Math.PI/2;let c=K(.0055,.0035,.05,r,8);c.rotation.x=Math.PI/2,c.position.z=-.026,o.add(s,c);for(let e of[0,Math.PI/2]){let t=G(.013,.003,.002,8e-4,i);t.position.z=.0036,t.rotation.z=e,o.add(t)}o.position.z=.045;let l=new R(new _f(.034,.05,24),new rc({color:`#b5ff3a`,transparent:!0,depthWrite:!1}));return l.position.z=.004,a.add(o,l),a.visible=!1,{id:e,pos:t.clone(),normal:n.clone(),state:`open`,depth:0,over:0,group:a,body:o,ring:l}}var oS=class{ctx;demo;patches;site;courses=[];sheetTool;impactTool;tape;driving=!1;timing;held=null;showScrews=!1;time=0;faceX;constructor(e,t,n,r,i=f3){this.ctx=e,this.demo=t,this.patches=r,this.site=i,this.faceX=i.x+.01,this.timing=e.upgrades.has(`impact`)?{drive:.2,grace:.75}:{drive:.4,grace:.45},this.buildFraming();for(let t of w4){let r=t.part===`low`,a=n.add({id:t.id,w:S4,h:C4,center:new I(this.faceX,t.y,i.z),yaw:Math.PI/2,counted:!0,look:`sheet`,tint:i.green?`#b9e0b4`:void 0,baseboard:r,outlet:r?{x:.52,y:.418,tilt:.16}:void 0});a.enabled=!1,a.group.visible=!1,e.solids.delete(a.group);let o=new _5(.03,1.19,2.41,e.upgrades.has(`laser`));o.group.position.set(this.faceX,t.y,i.z),e.scene.add(o.group),this.courses.push({...t,placed:!1,anim:1,ghost:o,surface:a,screws:this.makeScrews(t.id)})}this.tape=new m9(e,()=>this.courses.map(e=>e.surface),()=>this.courses.every(e=>e.placed&&e.anim>=1)),this.sheetTool={wants:e=>!!this.patches.pick(e)||!!this.tape.pick(e)||!!this.pickCourse(e),press:e=>{let t=this.patches.pick(e);return t?(this.patches.work(t),!0):this.tape.press(e)||this.hang(e)},drag:e=>this.tape.drag(e),release:()=>this.tape.release(),hover:e=>{this.tape.active=this.patches.active=e!==null,this.hoverCourses(e)},update:e=>this.update(e),targets:()=>this.courseTargets(),handStep:()=>function(e){let t=e.hung===e.sheets,n=Number(e.cleared===e.sheets)+Number(t)+Number(e.seam!==`tape`)+Number(e.seam===null)+e.patchSteps;if(!t)return{mode:e.cleared>e.hung?`drywall`:`wood`,done:n};let r=e.seam===null?e.patches.find(e=>e!==null):void 0;return{mode:r?x8[r]:`mud`,done:n}}({sheets:this.courses.length,hung:this.placed,cleared:this.courses.filter(e=>e.placed||this.open(e)).length,seam:this.tape.seam?.pass??null,patches:this.patches.registry.holes.map(y9),patchSteps:this.patches.registry.stepsDone})},this.impactTool={wants:e=>!!this.pickScrew(e),press:e=>this.bite(e),drag:e=>this.dragDrive(e),hold:(e,t)=>this.overDrive(t),release:()=>this.held=null,hover:e=>this.showScrews=e!==null,update:()=>{},targets:()=>this.screwTargets()}}buildFraming(){let{scene:e,solids:t}=this.ctx,n=new B({map:H(`stud`),roughness:.9}),r=new L;r.position.z=this.site.z;let i=(e,t,n,i)=>(e.position.set(t,n,i),e.receiveShadow=!0,r.add(e),e),a=this.site.x-.045-.004,o=_4*2;i(new R(new nu(.02,v4,o),U(`#4a3a2a`,1)),this.site.x-.09-.02,v4/2,0);for(let e of[.019,v4-.019])i(G(.09,.038,o,.004,n),a,e,0);let s=new B({map:H(`insulation`,1,5),roughness:1});for(let e=-3;e<=3;e++)i(G(.09,v4-.076,.038,.004,n),a,v4/2,yn.clamp(e*y4,-_4+.02,_4-.02)),e<3&&i(G(.05,v4-.1,y4-.05,.02,s),a-.028,v4/2,(e+.5)*y4);let c=U(`#d07a42`,.25,.85),l=new L,u=K(.016,.016,v4-.1,c);u.position.set(a+.018,v4/2,-.7);let d=K(.016,.016,.7,c);d.position.set(a+.03,1.12,-.36),d.rotation.x=Math.PI/2+.05;let f=G(.05,.07,.05,.015,U(`#b9bcbf`,.4,.8));f.position.set(a+.02,1.14,-.7),l.add(u,d,f),l.userData.hazard=`pipe`,r.add(l);let p=G(.05,.12,.09,.006,U(`#2f6fc4`,.5));i(p,a+.03,.42,_4/2+.09).rotation.x=.28;let m=K(.007,.007,1.5,U(`#f3d53a`,.6),8);i(m,a+.03,1.2,_4/2+.12).rotation.x=.05,e.add(r),t.add(r)}makeScrews(e){let t=new I(1,0,0);return[-3,-2,-1,0,1,2,3].map(e=>_4+yn.clamp(e*y4,-_4+.02,_4-.02)).flatMap((n,r)=>rS[e].map((i,a)=>{let o=aS(`${e}-screw-${r}-${a}`,new I(this.faceX+.001,i,this.site.z-_4+n),t);return this.ctx.scene.add(o.group),o}))}open(e){return!e.placed&&this.demo.isBroken(`rotten-bay-a-${e.part}`)&&this.demo.isBroken(`rotten-bay-b-${e.part}`)}pickCourse(e){let{ray:t,hit:n}=e;if(t.direction.x>=-.05)return;let r=(this.faceX-t.origin.x)/t.direction.x;if(r<0||n&&r>n.distance+.4)return;let i=t.at(r,new I);if(i.y<-.05||i.y>2.54||Math.abs(i.z-this.site.z)>1.22)return;let a=this.courses[i.y<1.22?0:1];return a.placed?void 0:a}hang(e){let t=this.pickCourse(e);if(!t)return!1;if(!this.open(t))return this.ctx.toast(`Rip the rotten stuff out first. (Technically.)`,`info`),this.ctx.sfx.denied(),!0;t.placed=!0,this.ctx.sim?.use(`sheet`),t.anim=0,t.surface.enabled=!0,t.surface.group.visible=!0,this.ctx.solids.add(t.surface.group),this.demo.stopLeak();for(let e of t.screws)e.group.visible=!0;this.ctx.kick(1),this.ctx.sfx.thud(),this.ctx.earn(10,new I(this.faceX,t.y,this.site.z));let n=t.part===`high`&&!this.courses[0].placed;return this.placed===this.courses.length?this.ctx.toast(`Seam’s showing: drag it to tape, again to mud. Or don’t.`,`info`):n?this.ctx.toast(`Started at the top. Bold. Wrong, but bold.`,`shoddy`):this.ctx.toast(this.site.green?`Greenboard: regular drywall, but jealous.`:`Leaky pipe? What leaky pipe?`,`good`),!0}hoverCourses(e){let t=e&&this.pickCourse(e);for(let n of this.courses)n.ghost.set(e&&this.open(n)?n===t?`hot`:`next`:`hidden`,this.time)}courseTargets(){return this.courses.filter(e=>this.open(e)).map(e=>({id:e.id,x:this.faceX,y:e.y,z:this.site.z,stand:{x:this.faceX+1.9,y:0,z:this.site.z}}))}get screws(){return this.courses.flatMap(e=>e.screws)}available(){return[...this.courses.filter(e=>e.placed).flatMap(e=>e.screws),...this.patches.screws.filter(e=>e.group.visible)]}pickScrew(e,t=!1){let n,r=iS;for(let i of this.available()){if(!t&&i.state!==`open`||e.hit&&e.ray.origin.distanceTo(i.pos)>e.hit.distance+.3)continue;let a=e.ray.distanceToPoint(i.pos);a<r&&([n,r]=[i,a])}return n}bite(e){let t=this.pickScrew(e);return t?(t.state=`driving`,this.ctx.sim?.use(`screw`),this.held=t,this.ctx.kick(.5),this.ctx.drain(.018),!0):(this.ctx.sfx.clack(),!1)}dragDrive(e){let t=this.pickScrew(e,!0);t!==this.held&&(this.held=null),t?.state===`open`&&this.bite(e)}overDrive(e){let t=this.held;if(!t||t.state!==`flush`||(t.over+=e,t.over<this.timing.grace))return;t.state=`torn`,t.body.position.z=-.006;let n=new R(new iu(.036,11),new B({color:`#4b4236`,roughness:1,polygonOffset:!0,polygonOffsetFactor:-3}));n.position.z=.0015,n.rotation.z=Math.random()*3;let r=new R(new _f(.032,.05,9),new B({color:`#e8e2d4`,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));r.position.z=.0025,r.rotation.z=Math.random()*3,t.body.children.forEach(e=>e.position.z+=.006),t.group.add(n,r),this.ctx.sfx.tear(),this.ctx.fx.dust(t.pos,{n:5,size:.3,spread:.08}),this.ctx.toast(this.overDriven%2?`Tore the paper! It’s called a dimple.`:`Sent it! Through the stud, into the neighbor.`,`shoddy`)}get driven(){return this.screws.filter(e=>e.state===`flush`||e.state===`torn`).length}get overDriven(){return[...this.screws,...this.patches.screws].filter(e=>e.state===`torn`).length}get placed(){return this.courses.filter(e=>e.placed).length}screwTargets(){return this.available().filter(e=>e.state===`open`).map(e=>({id:e.id,x:e.pos.x,y:e.pos.y,z:e.pos.z,stand:{x:e.pos.x+e.normal.x*1.5,y:0,z:e.pos.z+e.normal.z*1.5}}))}update(e){this.time+=e;for(let t of this.courses){if(t.anim>=1)continue;t.anim=Math.min(1,t.anim+e/.28);let n=(1-t.anim)**2,r=t.surface.group;r.rotation.set(0,Math.PI/2,0),r.rotateX(n*.45),r.position.set(this.faceX+n*.55,t.y,this.site.z),t.anim>=1&&(this.ctx.fx.dust(new I(this.faceX+.1,t.y-C4/2+.15,this.site.z),{n:7,size:.6,spread:.7}),this.ctx.sfx.thud())}this.tape.update(e);let t=!1;for(let n of this.available()){n.state===`driving`&&(t=!0,n.depth=Math.min(1,n.depth+e*(this.ctx.toolSpeed??1)/this.timing.drive),n.body.rotation.z-=e*40,n.body.position.z=.045*(1-n.depth),Math.random()<e*14&&this.ctx.fx.dust(n.pos,{n:1,size:.16,spread:.03}),n.depth>=1&&(n.state=`flush`,this.ctx.sfx.clack(),this.ctx.kick(.8),this.ctx.earn(1,n.pos),this.driven===this.screws.length&&this.ctx.toast(`That ain’t going nowhere.`,`good`))),this.held===n&&n.state===`flush`&&(t=!0);let r=n.state===`open`||n.state===`driving`;if(n.ring.visible=r,r){let e=.5+.5*Math.sin(this.time*6);n.ring.material.opacity=this.showScrews?.6+e*.4:.3,n.ring.scale.setScalar(1+e*.25)}}this.driving=t,this.ctx.sfx.loop(`drill`,t?.2:0,1)}},sS=[`holes`,`concrete`,`posts`,`rails`,`pickets`,`gate`],cS={holes:`Post Holes`,concrete:`Concrete`,posts:`4×4 Posts`,rails:`2×4 Rails`,pickets:`Pickets`,gate:`Latch Gate`},lS={holes:`Holes`,concrete:`Concrete`,posts:`Posts`,rails:`Rails`,pickets:`Pickets`,gate:`Gate`},uS={concrete:.5,posts:.55,pickets:.2},dS=1.83,fS=.095,pS=1.8900000000000001,mS=[.26,.94,1.6],hS=.089,gS=.038,_S=.018,vS=.05,yS=1.78,bS=.2,xS=6.5,SS=.12,CS=yn.degToRad;function wS(e,t=Math.random){return e>=uS.posts?0:CS(5+t()*4)*(t()<.5?-1:1)}function TS(e,t=Math.random){return e>=uS.pickets?{dy:0,dx:0,lean:0,uneven:!1}:{dy:(t()<.5?-1:1)*(.02+t()*.04),dx:(t()-.5)*.036,lean:(t()-.5)*.05,uneven:!0}}function ES(e,t){let n=new ld,r=t?.045:.02;n.moveTo(-e/2,0),n.lineTo(e/2,0),n.lineTo(e/2,yS-r),n.lineTo(e/2-r,yS),n.lineTo(-e/2+r,yS),n.lineTo(-e/2,yS-r),n.closePath();let i=new mf(n,{depth:_S,bevelEnabled:!1});return i.translate(0,0,-.009),i}var eC=class{ctx;demo;spec;onGate;pieces=[];tilts;dryPours=0;unevenPickets=0;sag=0;time=0;now=0;lastAt=-1/0;lastPhase=null;sweepPhase=null;sweepT=0;cedar=new B({map:H(`wood`,.7,.7),color:`#e3b485`,roughness:.85});cedarAlt=new B({map:H(`wood`,.7,.7),color:`#cf9a6a`,roughness:.88});treated=new B({map:H(`treated`),roughness:.88});constructor(e,t,n,r=()=>{}){this.ctx=e,this.demo=t,this.spec=n,this.onGate=r,this.tilts=n.posts.map(()=>0),n.posts.forEach((e,t)=>this.footing(t,e.x,e.z)),n.bays.forEach((e,t)=>this.bay(t,this.line(e.a,e.b),e.side)),this.gate(this.line(n.gate.a,n.gate.b))}line(e,t){let n=this.spec.posts[e],r=this.spec.posts[t],i=new I(n.x,0,n.z),a=new I(r.x,0,r.z),o=a.clone().sub(i),s=o.length();o.divideScalar(s);let c=Math.atan2(-o.z,o.x);return{a:i,mid:i.clone().lerp(a,.5),len:s,yaw:c,dir:o,normal:new I(Math.sin(c),0,Math.cos(c))}}add(e,t,n,r,i,a,o){let s=Math.abs(Math.sin(a))>.7?new I(i.z,i.y,i.x):i,c=new _5(s.x,s.y,s.z,this.ctx.upgrades.has(`laser`));c.group.position.copy(r),this.ctx.scene.add(c.group),this.pieces.push({id:e,phase:t,index:n,box:new ha().setFromCenterAndSize(r,s),center:r.clone(),ghost:c,build:o,placed:!1,mesh:null,baseY:0,drop:1})}footing(e,t,n){let r=new I(t,0,n);this.add(`hole-${e}`,`holes`,e,new I(t,.03,n),new I(.36,.06,.36),0,()=>{let e=new L,t=U(`#6b4a2e`,1);J(e,K(.17,.17,.012,U(`#1c120a`,1),20),0,.004,0),J(e,new R(new yf(.18,.03,7,18),t),0,.006,0,Math.PI/2);let n=J(e,new R(new gf(.16,1),t),.32,.02,.1);return n.scale.y=.5,e.position.copy(r),e}),this.add(`concrete-${e}`,`concrete`,e,new I(t,.06,n),new I(.34,.12,.34),0,e=>{let t=new L;return e<uS.concrete?(this.dryPours++,this.ctx.toast(`Dry pour — rain’ll handle it.`,`shoddy`),J(t,new R(new ou(.17,.09,14),U(`#c9c6bd`,1)),0,.045,0),J(t,G(.3,.07,.2,.03,U(`#d6b98a`,.95)),-.28,.035,.12,0,.6,0)):J(t,K(.165,.17,.05,new B({map:H(`concrete`),roughness:.9}),20),0,.02,0),t.position.copy(r),t}),this.add(`post-${e}`,`posts`,e,new I(t,pS/2,n),new I(fS,pS,fS),0,t=>{let n=wS(t);this.tilts[e]=n,n&&this.ctx.toast(this.crookedPosts%2?`Level’s in the truck. So is the good judgment.`:`It’s plumb if you lean with it.`,`shoddy`);let i=new L;return J(i,G(fS,pS,fS,.006,this.treated),0,pS/2,0),J(i,G(.125,.025,.125,.006,this.treated),0,1.9000000000000001,0),i.rotation.set(n*.6,0,n),i.position.copy(r),i})}bay(e,t,n){let r=t.len-fS;mS.forEach((n,i)=>{let a=t.mid.clone().setY(n);this.add(`rail-${e}-${i}`,`rails`,e,a,new I(r,hS,gS),t.yaw,()=>{let e=G(r,hS,gS,.005,this.treated);return e.position.copy(a),e.rotation.y=t.yaw,e})});let i=this.spec.style===`shadowbox`,a=Math.max(2,Math.round(t.len/bS)),o=t.len/a,s=i?o*1.18:o-.012,c=ES(s,!i);for(let r=0;r<a;r++){let a=i&&r%2?-n:n,l=t.a.clone().addScaledVector(t.dir,(r+.5)*o).addScaledVector(t.normal,a*.03).setY(vS);this.add(`picket-${e}-${r}`,`pickets`,e,l.clone().setY(.9400000000000001),new I(Math.min(s,o)-.004,yS,_S),t.yaw,e=>{let n=TS(e);n.uneven&&++this.unevenPickets%8==1&&this.ctx.toast(`Tops are “organic”. That’s a style.`,`shoddy`);let i=new R(c,r%3==1?this.cedarAlt:this.cedar);return i.position.copy(l).addScaledVector(t.dir,n.dx),i.position.y+=n.dy,i.rotation.set(0,t.yaw,n.lean,`YXZ`),i})}}gate(e){let t=e.len-fS-.03,n=e.mid.clone().setY(.94);this.add(`gate`,`gate`,0,n,new I(t,1.74,.07),e.yaw,()=>{let{a:n,b:r,swing:i}=this.spec.gate;this.sag=function(e,t){return Math.max(Math.abs(e),Math.abs(t))*.7}(this.tilts[n],this.tilts[r]);let a=new L,o=J(a,new L,0,0,0,0,0,-this.sag),s=Math.max(3,Math.round(t/bS)),c=ES(t/s-.01,this.spec.style===`dogear`);for(let e=0;e<s;e++)J(o,new R(c,e%3==1?this.cedarAlt:this.cedar),(e+.5)*(t/s),0,-.035);for(let e of[.3,1.4])J(o,G(t-.02,hS,gS,.005,this.treated),t/2,e,0);let l=1.0110000000000001;J(o,G(Math.hypot(t-.1,l),.07,gS,.005,this.treated),t/2,.85,.002,0,0,Math.atan2(l,t-.1));let u=U(`#1f2225`,.45,.7);for(let e of[.3,1.4])J(o,G(.26,.045,.012,.004,u),.12,e,.028);let d=J(o,G(.12,.05,.03,.006,u),t-.05,1.02,.035);return d.name=`latch`,a.position.copy(e.a).addScaledVector(e.dir,.0625).setY(.07),a.rotation.y=e.yaw+i*1.45,a})}of(e){return this.pieces.filter(t=>t.phase===e)}count(e){return this.of(e).filter(e=>e.placed).length}done(e){return this.of(e).every(e=>e.placed)}get phase(){return sS.find(e=>!this.done(e))??null}handStep(){return function(e,t){return{mode:e===`holes`?`shovel`:e===`concrete`?`concrete`:`driver`,done:t}}(this.phase,sS.filter(e=>this.done(e)).length)}demoClear(){return this.demo.isClear(`old-fence`)}get total(){return this.pieces.length}get placed(){return this.pieces.filter(e=>e.placed).length}get crookedPosts(){return this.tilts.filter(e=>e!==0).length}stats(){return{pickets:this.count(`pickets`),crookedPosts:this.crookedPosts,dryPours:this.dryPours,unevenPickets:this.unevenPickets,gateHung:this.done(`gate`),gateSag:Math.round(yn.radToDeg(this.sag)*10)/10}}modeLabel(){let e=this.phase;return e?this.demoClear()?`${cS[e]} ${this.count(e)}/${this.of(e).length}`:`Demo first`:`Fence done!`}pillLabel(){let e=this.phase;return e?lS[e]:`Fence`}pick(e,t){let n=this.phase;if(!n||!this.demoClear())return;let r=this.ctx.playerPos(),i=this.of(n).filter(e=>!e.placed&&e.box.distanceToPoint(r)<xS),a,o=(e.hit?.distance??30)+.4;for(let t of i){let n=b5(e.ray,t.box,.02);n<o&&([a,o]=[t,n])}if(a||!t)return a;let s=.5;for(let t of i){let n=e.ray.distanceToPoint(t.center);n<s&&([a,s]=[t,n])}return a}wants(e){return!!this.pick(e,!0)}press(e){if(this.sweepT=SS,this.now=e.t??performance.now()/1e3,this.phase&&!this.demoClear())return this.ctx.toast(`Pull the rotten old fence first.`,`info`),this.ctx.sfx.denied(),!0;let t=this.pick(e,!0);return t?(this.place(t),!0):!1}drag(e){this.sweep(e)}hold(e,t){this.sweepT-=t,this.sweepT<=0&&this.sweep(e)}sweep(e){if(!this.sweepPhase||this.phase!==this.sweepPhase)return;let t=this.pick(e,!1);t&&(this.now=e.t??performance.now()/1e3,this.sweepT=SS,this.place(t))}release(){this.sweepPhase=null}place(e){let{ctx:t}=this,n=this.lastPhase===e.phase?this.now-this.lastAt:1/0;this.lastPhase=this.sweepPhase=e.phase,this.lastAt=this.now,e.placed=!0,t.sim?.usePiece(e.phase),e.drop=0,e.mesh=e.build(n),e.baseY=e.mesh.position.y,e.mesh.traverse(e=>e.castShadow=e.receiveShadow=!0),t.scene.add(e.mesh),t.solids.add(e.mesh),e.phase===`holes`?t.sfx.thud():e.phase===`concrete`?t.sfx.trowel():t.sfx.nail(),t.kick(1),t.drain(.012),t.fx.dust(e.center,{n:e.phase===`pickets`?1:3,size:.35,color:e.phase===`holes`?`#8a6a48`:e.phase===`concrete`?`#cfccc4`:`#d9b98a`}),t.earn(e.phase===`pickets`?2:e.phase===`gate`?20:5,e.center),this.addCollision(e),e.phase===`gate`&&this.onGate(),this.done(e.phase)&&this.phaseDone(e.phase)}phaseDone(e){let t={holes:`Holes dug. Nobody called 811.`,concrete:this.dryPours?`Bags are in. Chance of rain: hopefully.`:`Concrete’s in. Actually mixed it, too.`,posts:this.crookedPosts?`Posts are up. Mostly up.`:`Every post plumb. Who are you?`,rails:`Three rails a bay. Code-adjacent.`,pickets:this.unevenPickets?`Pickets on. Skyline’s a little jagged.`:`Pickets on, tops dead even. Showoff.`,gate:this.sag?`Gate’s hung. Lift, shove, swear, latch.`:`Gate swings. Latch latches. Unreal.`},n=e===`concrete`&&this.dryPours||e===`posts`&&this.crookedPosts||e===`pickets`&&this.unevenPickets||e===`gate`&&this.sag;this.ctx.toast(t[e],n?`shoddy`:`good`),this.ctx.sfx.taskDone()}addCollision(e){let{collision:t}=this.ctx,{posts:n,bays:r}=this.spec;if(e.phase===`posts`){let{x:r,z:i}=n[e.index],a=fS/2;t.addSolid({id:`fence-${e.id}`,minX:r-a,maxX:r+a,minZ:i-a,maxZ:i+a,y0:0,y1:pS})}else if(e.phase===`rails`&&this.of(`rails`).every(t=>t.index!==e.index||t.placed)){let i=n[r[e.index].a],a=n[r[e.index].b];t.addSolid({id:`fence-bay-${e.index}`,minX:Math.min(i.x,a.x)-.05,maxX:Math.max(i.x,a.x)+.05,minZ:Math.min(i.z,a.z)-.05,maxZ:Math.max(i.z,a.z)+.05,y0:0,y1:dS})}}hover(e){let t=this.demoClear()?this.phase:null,n=e&&this.pick(e,!0),r=!0;for(let i of this.pieces)!e||i.placed||i.phase!==t?i.ghost.set(`hidden`,this.time):(i.ghost.set(i===n?`hot`:r?`next`:`idle`,this.time),r=!1)}update(e){this.time+=e;for(let t of this.pieces)t.drop>=1||!t.mesh||(t.drop=Math.min(1,t.drop+e/.18),t.mesh.position.y=t.baseY+(1-t.drop)**2*(t.phase===`holes`?0:.35))}targets(){let e=this.phase;return!e||!this.demoClear()?[]:this.of(e).filter(e=>!e.placed).map(t=>({id:t.id,x:t.center.x,y:t.center.y,z:t.center.z,stage:e,stand:{x:t.center.x*.75,y:0,z:t.center.z-2.2}}))}},tC=class{deck;fence;active;leading;doneDeck=0;doneFence=0;constructor(e,t){this.deck=e,this.fence=t,this.active=e,this.leading=t}choose(e){let t=this.deck.wants(e);return t===this.fence.wants(e)?!t&&this.active===this.deck&&!this.deck.stage&&this.deck.demoClear()?this.active=this.fence:!t&&this.active===this.fence&&!this.fence.phase&&(this.active=this.deck):this.active=t?this.deck:this.fence,this.active}wants(e){return this.deck.wants(e)||this.fence.wants(e)}press(e){return this.choose(e).press(e)}drag(e){this.active.drag(e)}hold(e,t){this.active.hold(e,t)}release(){this.deck.release(),this.fence.release()}hover(e){e&&this.choose(e),this.deck.hover(e),this.fence.hover(e)}update(e){this.deck.update(e),this.fence.update(e);let t=this.deck.handStep().done,n=this.fence.handStep().done;t>this.doneDeck&&(this.leading=this.deck),n>this.doneFence&&(this.leading=this.fence),this.doneDeck=t,this.doneFence=n,t===C5.length&&(this.leading=this.fence)}handStep(){return{mode:this.leading.handStep().mode,done:this.doneDeck+this.doneFence}}targets(){return[...this.deck.targets(),...this.fence.targets()]}secondary(){return this.active===this.deck&&this.deck.secondary(),this.modeLabel()}modeLabel(){return this.active.modeLabel()}pillLabel(){return this.active.pillLabel()}},nC=class{ctx;items=[];scarGeo=new z(.34,.34);constructor(e){this.ctx=e}add(e,t,n,r=()=>!0){n.userData.fixture=e,this.items.push({id:e,kind:t,group:n,state:`fine`,settled:r,rest:null,mats:new Map,scars:[]})}get broken(){return this.items.filter(e=>e.state===`broken`)}hit(e){if(!this.ctx.sim?.on(`destructibleEverything`))return!1;let t=this.items.find(t=>t.id===v5(e.hit?.object,`fixture`));if(!t||!e.hit)return!1;if(!t.settled())return!0;let{ctx:n}=this,{name:r,price:i}=pb[t.kind];if(t.state===`broken`)return n.sfx.clack(),n.toast(`The ${r} is already dead. Replace it for $${i} (F).`,`info`),!0;this.scar(t,e);let a=[new B({color:`#c9ced2`,roughness:.5}),new B({color:`#2a2d30`,roughness:.8})];if(t.state===`fine`)return t.state=`dented`,n.sfx.clang(),n.fx.shatter(e.hit.point,new I(.2,.2,.2),a,e.normal,6),n.toast(`Dented the ${r}. One more and you own it.`,`shoddy`),!0;t.state=`broken`;let o=new ha().setFromObject(t.group),s=o.getCenter(new I);this.wreck(t),n.sfx.smash(),n.sfx.whoops(),n.fx.shatter(s,o.getSize(new I).multiplyScalar(.7),a,e.normal,24);for(let t=0;t<3;t++)n.fx.dust(e.hit.point,{n:4,size:.8,spread:.5});return n.toast(`${r} destroyed! Replace it for $${i} (F).`,`shoddy`),!0}scar(e,t){let n=new R(this.scarGeo,new B({map:H(`hole`),transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-4}));n.position.copy(t.hit.point).addScaledVector(t.normal,.006),n.quaternion.setFromUnitVectors(new I(0,0,1),t.normal),this.ctx.scene.add(n),e.group.updateWorldMatrix(!0,!1),e.group.attach(n),e.scars.push(n)}wreck(e){let{group:t}=e;e.rest={position:t.position.clone(),rotation:t.rotation.clone(),scale:t.scale.clone()};let n=new Map,r=e=>{let t=n.get(e);if(!t){t=e.clone();let r=t;r.color?.multiplyScalar(.42),r.emissive?.set(`#000000`),r.roughness=1,n.set(e,t)}return t};t.traverse(t=>{t instanceof R&&!e.scars.includes(t)&&(e.mats.set(t,t.material),t.material=Array.isArray(t.material)?t.material.map(r):r(t.material))}),t.rotation.z+=.09,t.rotation.x+=.03,t.scale.multiply(new I(1.03,.9,1))}nearestBroken(e){let t=t=>Math.hypot(t.group.position.x-e.x,t.group.position.z-e.z);return this.broken.reduce((e,n)=>!e||t(n)<t(e)?n:e,null)}replace(e){let t=this.items.find(t=>t.id===e);if(!t||t.state!==`broken`)return!1;let{group:n}=t;for(let[e,n]of t.mats){for(let t of[e.material].flat())t.dispose();e.material=n}t.mats.clear();for(let e of t.scars.splice(0))e.removeFromParent();n.position.copy(t.rest.position),n.rotation.copy(t.rest.rotation),n.scale.copy(t.rest.scale),t.state=`fine`;let{name:r,price:i}=pb[t.kind];return this.ctx.sim?.replace(t.kind),this.ctx.sfx.thud(),this.ctx.fx.dust(n.position,{n:6,size:.6}),this.ctx.toast(`New ${r} installed. That’s $${i} off this job.`,`good`),!0}};function rC(e,t,n=1,r=40){let i=0,a=0;for(let o=0;o+3<e.length;o+=4*n)a++,Math.abs(e[o]-t[o])+Math.abs(e[o+1]-t[o+1])+Math.abs(e[o+2]-t[o+2])>r&&i++;return a?i/a*100:0}function iC(e,t,n=512){return{x:e*n,y:(1-t)*n}}var aC={wall:py,sheet:hy,finished:my},oC=.3,sC=.1,cC=class{opts;mesh;group=new L;trims=[];covers=new Set;normal;coverage=0;enabled=!0;g;texture;base;dirty=!1;wet=0;constructor(e){this.opts=e;let[t,n]=sy(512,512,!0);this.g=n;let r=[...e.id].reduce((e,t)=>e*31+t.charCodeAt(0),7);aC[e.look](n,512,512,oy(r)),e.tint&&(n.globalCompositeOperation=`multiply`,n.fillStyle=e.tint,n.fillRect(0,0,512,512),n.globalCompositeOperation=`source-over`),this.base=n.getImageData(0,0,512,512).data,this.texture=yy(t),this.texture.generateMipmaps=!1,this.texture.minFilter=l,this.mesh=new R(new z(e.w,e.h),new B({map:this.texture,roughness:.92})),this.mesh.receiveShadow=!0,this.group.add(this.mesh),this.group.position.copy(e.center),this.group.rotation.y=e.yaw,this.group.userData.paintSurface=this,this.normal=new I(Math.sin(e.yaw),0,Math.cos(e.yaw)),e.baseboard&&this.addBaseboard(),e.outlet&&this.addOutlet(e.outlet.x,e.outlet.y,e.outlet.tilt??0)}addBaseboard(){let{w:e,h:t}=this.opts,[n,r]=sy(512,24);r.fillStyle=`#7b5638`,r.fillRect(0,0,512,24),r.fillStyle=`#5f3f27`,r.fillRect(0,5,512,2);let i=yy(n),a=new R(new nu(e,sC,.03),new B({map:i,roughness:.7}));a.position.set(0,-t/2+sC/2,.02),a.receiveShadow=!0,this.group.add(a),this.trims.push({kind:`baseboard`,x0:0,x1:e,y0:0,y1:sC,mesh:a,canvas:r,texture:i,hitSegments:new Set})}addOutlet(e,t,n){let{w:r,h:i}=this.opts,a=G(.085,.13,.014,.006,U(`#fbfaf4`,.45));a.position.set(e-r/2,t-i/2,.008),a.rotation.z=n;let o=U(`#26211c`,.7);for(let e of[-.03,.03])for(let t of[-.013,.013]){let n=G(.006,.02,.004,.001,o);n.position.set(t,e,.007),a.add(n)}this.group.add(a),this.trims.push({kind:`outlet`,x0:e-.045,x1:e+.045,y0:t-.065,y1:t+.065,mesh:a,hitSegments:new Set})}uvAt(e){let t=this.group.worldToLocal(e.clone());return new F(yn.clamp(t.x/this.opts.w+.5,0,1),yn.clamp(t.y/this.opts.h+.5,0,1))}stamp(e,t,n,r,i,a){let{w:o,h:s}=this.opts,c=iC(e.x,e.y),l=r/o*512,u=i/s*512;this.g.globalAlpha=a,this.g.drawImage(t,c.x-l/2,c.y-u/2,l,u),this.g.globalAlpha=1,this.texture.needsUpdate=!0,this.dirty=!0,this.wet=1;let d=e.x*o,f=e.y*s,p=r*.4,m=i*.38;for(let e of this.covers)Math.abs(d-e.x)<p+e.radius&&Math.abs(f-e.y)<m+e.radius&&e.material.color.set(n);let h=[];for(let e of this.trims)if(!(d+p<e.x0||d-p>e.x1||f+m<e.y0||f-m>e.y1)){if(e.canvas&&e.texture){e.canvas.globalAlpha=.9,e.canvas.fillStyle=n,e.canvas.fillRect((d-p)/o*512,2+Math.random()*4,p*2/o*512,24),e.texture.needsUpdate=!0;let t=Math.floor(d/oC);if(e.hitSegments.has(t))continue;e.hitSegments.add(t),h.push(e)}else{if(e.mesh.traverse(e=>{e instanceof R&&e.material.color.set(n)}),e.hitSegments.size)continue;e.hitSegments.add(0),h.push(e)}}return h}localAt(e){let t=this.uvAt(e);return new F(t.x*this.opts.w,t.y*this.opts.h)}addCover(e,t,n){let r=this.localAt(e),i={x:r.x,y:r.y,radius:t,material:n};return this.covers.add(i),()=>this.covers.delete(i)}underpaint(e,t,n,r,i,a=0){let o=512/this.opts.w,s=512/this.opts.h,c=e=>Math.min(512,Math.max(0,Math.round(e))),l=c(e*o),u=c(n*o)-l,d=c(512-r*s),f=c(512-t*s)-d;if(u<=0||f<=0)return;let p=this.g.getImageData(l,d,u,f),m=Math.max(1e-6,a*s);for(let e=0;e<f;e++){let t=d>0?e+.5:1/0,n=d+f<512?f-e-.5:1/0,r=a>0?Math.min(1,Math.min(t,n)/m):1;for(let t=0;t<u;t++){let n=(e*u+t)*4,a=((d+e)*512+l+t)*4;for(let e=0;e<3;e++)p.data[n+e]+=(i[e]-p.data[n+e])*r,this.base[a+e]+=(i[e]-this.base[a+e])*r}}this.g.putImageData(p,l,d),this.texture.needsUpdate=!0,this.dirty=!0}measure(){return this.dirty&&(this.dirty=!1,this.coverage=rC(this.base,this.g.getImageData(0,0,512,512).data,3)),this.coverage}dry(e){this.wet<=0||(this.wet=Math.max(0,this.wet-e/7),this.mesh.material.roughness=.92-this.wet*.55)}},lC=class{ctx;onColor;surfaces=[];tray=new L;trayPos;overspray=0;colorIndex=0;load;capacity;napW;napH;naps=new Map;last=null;trayPaint;measureT=0;dryToast=!1;rolling=0;payT=0;constructor(e,t,n=o3){this.ctx=e,this.onColor=t,this.trayPos=new I(n.x,0,n.z);let r=e.upgrades.has(`roller`);this.capacity=r?60:30,this.load=this.capacity,this.napW=r?.78:.44,this.napH=r?.4:.32;let i=U(`#aeb4b8`,.4,.6);this.trayPaint=U(this.color.hex,.25);let a=G(.5,.04,.36,.01,i);a.position.y=.02;let o=G(.44,.02,.3,.008,this.trayPaint);o.position.y=.045,this.tray.add(a,o);for(let[e,t,n,r]of[[0,.17,.5,.02],[0,-.17,.5,.02],[.24,0,.02,.36],[-.24,0,.02,.36]]){let a=G(n,.08,r,.008,i);a.position.set(e,.04,t),this.tray.add(a)}let s=new R(new z(.3,.06),new B({map:by([`BOBS DEPOT PAINT`],{bg:`#f47b16`,fg:`#ffffff`,w:512,h:102})}));s.position.set(0,.045,.181),this.tray.add(s),this.tray.position.copy(this.trayPos),this.tray.userData.paintTray=!0,e.scene.add(this.tray),e.solids.add(this.tray)}get color(){return c8[this.colorIndex]}add(e){let t=new cC(e);return this.surfaces.push(t),this.ctx.scene.add(t.group),this.ctx.solids.add(t.group),t}get counted(){return this.surfaces.filter(e=>e.opts.counted)}coveragePct(){let e=0,t=0;for(let n of this.counted){let r=n.opts.w*n.opts.h;e+=n.measure()*r,t+=r}return t?e/t:0}setColor(e){this.colorIndex=e%c8.length,this.trayPaint.color.set(this.color.hex),this.onColor(this.color.hex)}secondary(){return this.setColor(this.colorIndex+1),this.color.name}modeLabel(){return this.color.name}pillLabel(){return this.color.name.split(` `).at(-1)}nap(e){let t=this.naps.get(e);if(t)return t;let n=oy(99),[r,i]=sy(128,128);i.fillStyle=e,i.shadowColor=e,i.shadowBlur=9,i.globalAlpha=.93,i.beginPath(),i.roundRect(11,11,106,106,14),i.fill(),i.shadowBlur=0;for(let e=0;e<420;e++)i.globalAlpha=.05+n()*.07,i.fillStyle=n()>.5?`#ffffff`:`#6d675c`,i.fillRect(13+n()*100,13+n()*98,1+n()*2,2+n()*7);return i.globalAlpha=.28,i.fillStyle=`#ffffff`,i.fillRect(12,16,2,96),i.fillRect(114,16,2,96),t=r,this.naps.set(e,t),t}isTray(e){return e.hit?v5(e.hit.object,`paintTray`)?!0:e.hit.point.y<.4&&Math.hypot(e.hit.point.x-this.trayPos.x,e.hit.point.z-this.trayPos.z)<.45:!1}surfaceOf(e){let t=v5(e.hit?.object,`paintSurface`);return t?.enabled?t:void 0}wants(e){return this.isTray(e)||!!this.surfaceOf(e)?.opts.counted}press(e){return this.last=null,this.isTray(e)?(this.load=this.capacity,this.dryToast=!1,this.ctx.sfx.dip(),this.ctx.kick(.6),this.ctx.toast(`Fresh dip. Drips are a feature.`,`info`),!0):this.roll(e)}drag(e){this.roll(e)}release(){this.last=null}roll(e){let t=this.surfaceOf(e);if(!t||!e.hit)return this.last=null,!1;let n=e.hit.object===t.mesh&&e.hit.uv?e.hit.uv:t.uvAt(e.hit.point),{w:r,h:i}=t.opts,a=this.last?.surface===t?this.last:{u:n.x,v:n.y},o=function(e,t,n,r,i){let a=Math.max(1,Math.ceil(Math.hypot(n-e,r-t)/i));return Array.from({length:a},(i,o)=>{let s=(o+1)/a;return{x:e+(n-e)*s,y:t+(r-t)*s}})}(a.u*r,a.v*i,n.x*r,n.y*i,.07),s=this.nap(this.color.hex);for(let e of o){let n=this.load>0,a=t.stamp({x:e.x/r,y:e.y/i},s,this.color.hex,this.napW*(n?1:.8),this.napH,n?1:.38);n&&this.ctx.sim?.use(`paint`,fb(.07,this.napW)),this.load=Math.max(0,this.load-.07);for(let e of a)this.overspray++,e.kind===`outlet`?this.ctx.toast(`Painted right over the outlet! Mint condition!`,`shoddy`):this.overspray%5==1&&this.ctx.toast(`Trim? What trim? It’s all one color now.`,`shoddy`)}return this.load===0&&!this.dryToast&&(this.dryToast=!0,this.ctx.toast(`Roller’s bone dry — dip it in the Bobs Depot tray!`,`info`)),this.last={surface:t,u:n.x,v:n.y},this.rolling=.12,this.payT+=o.length*.07,this.payT>5&&t.opts.counted&&t.coverage<95&&(this.payT=0,this.ctx.earn(4,e.hit.point)),!0}hover(){}update(e){this.rolling=Math.max(0,this.rolling-e),this.ctx.sfx.loop(`roller`,this.rolling>0?.14:0);for(let t of this.surfaces)t.dry(e);if(this.measureT-=e,this.measureT<=0){this.measureT=.25;for(let e of this.surfaces)e.measure()}}targets(){let e=this.counted.filter(e=>e.enabled&&e.coverage<80).map(e=>({id:e.opts.id,x:e.opts.center.x,y:e.opts.center.y,z:e.opts.center.z,stand:{x:e.opts.center.x+e.normal.x*2.6,y:0,z:e.opts.center.z+e.normal.z*2.6}}));if(this.load===0){let t=this.trayPos;e.unshift({id:`paint-tray`,x:t.x,y:.05,z:t.z,stand:{x:t.x+1.2,y:0,z:t.z+.6}})}return e}},uC=(e,t,n,r=0,i=0)=>({minX:r-e/2,maxX:r+e/2,minZ:i-t/2,maxZ:i+t/2,h:n}),dC={stove:{build:v2,solid:uC(.8,.68,.95)},hood:{build:y2},fridge:{build:b2,solid:uC(.76,.8,1.8,0,.04)},couch:{build:x2,solid:uC(2.12,.94,.9)},boxes:{build:S2,solid:uC(1.3,.56,.76,-.3)},worklight:{build:C2,solid:uC(.3,.3,1.6)},bucket:{build:function(){let e=new L,t=_2();return t.position.set(.3,0,-.08),e.add(g2(),t),e},solid:uC(.26,.26,.4)},latte:{build:_2},cloth:{build:function(){let e=new R(new z(1.3,1),U(`#dcd6c4`,1));e.rotation.set(-Math.PI/2,0,.12),e.position.y=.004,e.receiveShadow=!0;let t=new L;return t.add(e),t}},bed:{build:function(){let e=new L,t=U(`#3b4045`,.5,.6);J(e,G(1.94,.05,.95,.01,t),0,.24,0);for(let n of[-.9,.9])for(let r of[-.42,.42])J(e,K(.02,.02,.24,t,8),n,.12,r);return J(e,G(1.9,.22,.92,.06,U(`#e9e4d4`,.95)),0,.38,0),J(e,G(.7,.05,.94,.02,U(`#7f93b8`,.95)),.55,.49,0,0,.03,0),J(e,G(.38,.12,.6,.05,U(`#f7f4ea`,.95)),-.68,.53,.05,0,.12,0),J(e,G(.04,.95,.98,.01,t),-.96,.48,0),h2(e),e},solid:uC(1.96,.98,.95)},"corner-counter":{build:function(){let e=new L;return J(e,G(.6,.86,.56,.006,U(`#31556b`,.45)),0,.44,0),J(e,G(.62,.04,.6,.008,new B({map:H(`counter`),roughness:.25})),0,.898,0),h2(e),e},solid:uC(.62,.6,.92)},fireplace:{build:function(){let e=new L,t=U(`#8d4a35`,.95),n=new B({map:H(`wood`,1,.3),roughness:.7});for(let n of[-1,1])J(e,G(.3,.86,.2,.01,t),n*.6,.43,.1);J(e,G(1.5,.12,.2,.01,t),0,.8,.1),J(e,G(.92,.76,.02,.004,U(`#120e0b`,1)),0,.38,.02),J(e,G(1.7,.05,.42,.01,U(`#6f6a63`,.95)),0,.025,.21),J(e,G(2,.09,.24,.012,n),0,1.5,.12);for(let t of[-1,1])J(e,G(.1,.16,.16,.01,n),t*.86,1.38,.08);for(let[t,n]of[[-.12,.2],[.14,-.3],[.02,.05]])J(e,K(.045,.05,.5,U(`#5b4027`,1),8),t,t>.1?.19:.1,.13,0,n,Math.PI/2);return h2(e),e}},window:{build:()=>t4(),y:1.55},"entry-door":{build:function(){let e=new L,t=U(`#efeade`,.6);for(let n of[-1,1])J(e,G(.09,2.12,.05,.01,t),n*.47,1.06,.025);J(e,G(1.03,.1,.05,.01,t),0,2.13,.025),J(e,G(.85,2.05,.03,.006,U(`#5f7d8c`,.55)),0,1.035,.015);for(let[t,n]of[[1.5,.78],[.55,.72]])J(e,G(.6,n,.012,.01,U(`#547180`,.55)),0,t,.034);return J(e,new R(new vf(.032,14,10),U(`#d8b04a`,.25,.8)),.34,1,.065),h2(e),e}},tub:{build:function(){let e=new L,t=a4(),{w:n,d:r,h:i}=i4;J(e,G(n,i,.07,.02,t),0,i/2,r-.035),J(e,G(n,i,.06,.02,t),0,i/2,.03);for(let a of[-1,1])J(e,G(.09,i,r,.02,t),a*(n/2-.045),i/2,r/2);J(e,G(n-.1,.04,r-.1,.01,U(`#e6e6df`,.25)),0,.14,r/2);let a=o4();J(e,K(.03,.03,.012,a),.5,.166,r/2),J(e,K(.035,.035,.012,a),n/2-.096,.38,r/2,0,0,Math.PI/2),J(e,K(.018,.022,.16,a),n/2-.1,.66,r/2,0,0,Math.PI/2-.25);for(let t of[-1,1])J(e,K(.026,.026,.05,a),n/2-.05,.72,r/2+t*.1,0,0,Math.PI/2);return J(e,G(n-.17,.02,r-.12,.004,U(`#c9b98f`,.8)),0,.25,r/2),h2(e),e},solid:uC(i4.w,i4.d,i4.h,0,i4.d/2)},toilet:{build:function(){let e=new L,t=a4();J(e,G(.62,.03,.86,.01,new B({map:H(`concrete`),color:`#d8d4c8`,roughness:.9})),0,.015,.43);let n=new L;n.name=`rocker`,J(e,n,0,.03,.4),J(n,G(.42,.38,.18,.03,t),0,.56,-.28),J(n,G(.45,.04,.21,.015,t),0,.77,-.28),J(n,G(.06,.02,.03,.006,o4()),-.13,.67,-.18),J(n,G(.22,.34,.44,.06,t),0,.17,-.06);let r=J(n,K(.2,.13,.18,t,28),0,.3,.05);return r.scale.z=1.25,J(n,new R(new yf(.155,.035,10,28),U(`#efeee6`,.3)),0,.4,.05,Math.PI/2).scale.set(1,1.25,.5),J(n,K(.13,.13,.005,U(`#9fc4d6`,.05)),0,.375,.05),J(n,G(.36,.4,.025,.012,U(`#efeee6`,.3)),0,.61,-.165,-.12),h2(e),e},solid:uC(.44,.74,.8,0,.37)},"towel-bar":{build:function(){let e=new L,t=o4();for(let n of[-1,1])J(e,K(.014,.02,.07,t),n*.3,1.25,.035,Math.PI/2);return J(e,K(.009,.009,.62,t,10),0,1.25,.065,0,0,Math.PI/2+.04),J(e,G(.3,.42,.025,.01,U(`#d98a6a`,1)),.08,1.06,.068,0,0,.03),h2(e),e}},"shower-head":{build:function(){let e=new L,t=o4();return J(e,K(.011,.011,.3,t,10),0,2.12,.15,Math.PI/2-.35),J(e,K(.03,.085,.05,t,24),0,2.03,.3,.45),h2(e),e}},"shower-curb":{build:e=>function(e){let t=new L,n=new B({map:H(`tile`),roughness:.2}),r=Math.max(1,Math.round(e/.2));for(let i=0;i<r;i++)J(t,G(e/r-.006,s4.h,s4.d,.006,n),(i+.5)*(e/r)-e/2,s4.h/2,0);return h2(t),t}(e.len??1.2),solid:uC(1.2,s4.d,s4.h)},tree:{build:w2,solid:uC(.4,.4,3)},grill:{build:T2,solid:uC(.5,.5,1)},lumber:{build:E2,solid:uC(2.2,1.2,.4)},flamingo:{build:e4},stakes:{build:function(){let e=new L,t=U(`#d9b077`,.95);for(let[n,r,i]of[[0,0,.06],[.35,.12,-.12]])J(e,G(.035,.62,.02,.003,t),n,.3,r,0,.3,i),J(e,G(.05,.05,.026,.004,U(`#ff4f9a`,.7)),n,.56,r,0,.3,i),J(e,G(.012,.14,.004,.001,U(`#ff4f9a`,.7)),n+.03,.48,r,.2,.3,i+.3);return J(e,new R(new z(.3,.14),new B({map:by([`PROPERTY`,`LINE-ISH`],{bg:`#ffd1e4`,fg:`#8a1246`}),side:2})),.02,.4,.02,0,Math.PI,.06),h2(e),e}},bin:{build:()=>n4(),solid:uC(.6,.7,1.05)},hedge:{build:e=>r4(e.len)}},fC=.006,pC=[`Can’t see it from my house!`,`That’s called artisanal.`,`Customer is legally blind.`,`Sent it!`],mC={neat:`Neat`,sendit:`Send-It`,grout:`Grout Float`,sponge:`Damp Sponge`},hC=.65,gC=.25,_C=e=>e*Math.PI/180;function vC(e,t,n=Math.random){let r=e=>(n()-.5)*e,i=n()<.5?-1:1,a=e<gC,o=e>=.65?0:a?.4:.5,s=_C(e>=.65?1:e<.25?15:1+14*(hC-e)/.4)*(o+(1-o)*n());t&&(s=Math.max(s,.07+n()*.13));let c=t||a;return{lean:s*i,dx:c?r(.03):0,dy:c?r(.03):0,crooked:t||s>_C(3),fast:a}}var yC=class{ctx;demo;slots=[];mode=`neat`;stroke=null;lastPlacedAt=-1/0;now=0;rushed=0;hazeMat=new B({color:`#f1f0ea`,transparent:!0,opacity:.55,roughness:1,depthWrite:!1});time=0;mats=[`tile`,`tileOdd1`,`tileOdd2`].map(e=>new B({map:H(e),roughness:.14}));constructor(e,t,n=[p3]){this.ctx=e,this.demo=t;for(let e of n)this.addField(e,n.length>1?`${e.id}-`:``)}addField(e,t){let{ctx:n}=this,r=c3[e.face],i=(e.to-e.from)/e.cols,a=(e.maxY-e.minY)/e.rows,o=(e.from+e.to)/2,s=(t,n,r)=>new I().copy(u3(e.face,e.at,t,n,r)),c={spec:e,w:i,h:a,yaw:r,normal:new I().copy(l3(e.face)),right:new I(Math.round(Math.cos(r)),0,-Math.round(Math.sin(r))),origin:s(o,(e.minY+e.maxY)/2,fC),tile:G(i-.012,a-.012,.014,.004,new rc).geometry,haze:new z(i-.012,a-.012)},l=new B({map:H(`thinset`),roughness:1}),u=new R(new z(e.to-e.from,e.maxY-e.minY),new B({map:H(`concrete`,2,.5),color:`#8a8478`,roughness:1}));u.position.copy(s(o,(e.minY+e.maxY)/2,.003)),u.rotation.y=r,n.scene.add(u);let d=new B({color:`#cfc5a8`,roughness:1}),f=new z(i,a);for(let u=0;u<e.rows;u++)for(let p=0;p<e.cols;p++){let m=e.from+(p+.5)*i,h=e.minY+(u+.5)*a,g=s(m,h,fC),_=new R(f,l);_.position.copy(g),_.visible=!1;let v=new _5(i-.02,a-.02,.012,n.upgrades.has(`laser`));v.group.position.copy(s(m,h,.016));let y=new R(f,d);y.position.copy(s(m,h,.019)),y.visible=!1,_.rotation.y=y.rotation.y=v.group.rotation.y=r,n.scene.add(_,y,v.group);let b=`${e.id}-${m<o?`left`:`right`}`;this.slots.push({id:`${t}tile-${u}-${p}`,x:g.x,y:h,z:g.z,field:c,blockedBy:b,stage:`bare`,crooked:!1,grouted:!1,haze:null,grout:y,mortar:_,ghost:v,tile:null,pop:1,hole:null,paid:{tile:!1,grout:!1,wipe:!1}})}}get placed(){return this.slots.filter(e=>e.stage===`tiled`).length}get crooked(){return this.slots.filter(e=>e.crooked).length}get grouted(){return this.slots.filter(e=>e.grouted).length}get hazy(){return this.slots.filter(e=>e.haze?.visible).length}get sendIt(){return this.mode===`sendit`}secondary(){let e=this.placed?[`neat`,`sendit`,`grout`,`sponge`]:[`neat`,`sendit`];return this.mode=e[(e.indexOf(this.mode)+1)%e.length],this.modeLabel()}modeLabel(){return mC[this.mode]}pillLabel(){return this.mode===`grout`?`Grout`:this.mode===`sponge`?`Sponge`:mC[this.mode]}get fragile(){return!!this.ctx.sim?.on(`destructibleEverything`)}holed(e){return this.fragile&&!!e.hole&&!x9(e.hole)}get blockedSlots(){return this.slots.filter(e=>e.stage!==`tiled`&&this.clear(e)&&this.holed(e))}hammer(e){if(!this.fragile)return!1;let t=this.pick(e);if(!t||!this.clear(t))return!1;let{ctx:n}=this,r=new I(t.x,t.y,t.z),{normal:i,w:a,h:o}=t.field,s=new I(Math.abs(t.field.right.x)*a,o,Math.abs(t.field.right.z)*a);if(t.stage===`tiled`){let e=t.tile,a=r.clone().addScaledVector(i,.06);n.solids.delete(e),n.scene.remove(e),t.tile=t.haze=null,t.hole&&(t.hole.buried=!1),t.grout.visible=!1,t.grouted=t.crooked=!1,t.stage=`mortar`,t.mortar.visible=!0,t.pop=1,n.sfx.crunchTile(),n.fx.shatter(a,s,[this.mats[0]],i,7),n.toast(`Popped a tile. Thinset’s still good, slap one back on.`,`info`)}else t.stage===`mortar`?(t.stage=`bare`,t.mortar.visible=!1,n.sfx.smash(),n.fx.shatter(r,s,[t.mortar.material],i,8),n.fx.dust(r,{n:4,size:.4}),n.toast(`There goes the thinset. Next stop: the wall.`,`shoddy`)):this.holed(t)?(n.sfx.clack(),n.toast(`It’s already a hole. Patch it with the Drywall tool (2).`,`info`)):(t.hole=this.demo.punchTileBed(r,i),n.toast(`Straight through the wall! Patch it before any tile goes back.`,`shoddy`));return!0}workable(e){return this.mode===`grout`?e.stage===`tiled`&&!e.grouted:this.mode===`sponge`?!!e.haze?.visible:e.stage!==`tiled`&&!this.holed(e)}clear(e){return this.demo.isBroken(e.blockedBy)}pick(e){let{ray:t,hit:n}=e,r,i=n?n.distance+.12:1/0;for(let e of new Set(this.slots.map(e=>e.field))){let n=t.direction.dot(e.normal);if(n>=-.05)continue;let a=e.origin.clone().sub(t.origin).dot(e.normal)/n;if(a<0||a>i)continue;let o=t.at(a,new I),s=this.slots.find(t=>t.field===e&&Math.abs((o.x-t.x)*e.right.x+(o.z-t.z)*e.right.z)<=e.w/2&&Math.abs(o.y-t.y)<=e.h/2);s&&([r,i]=[s,a])}return r}wants(e){let t=this.pick(e);return!!t&&this.workable(t)}press(e){this.stroke=null,this.now=e.t??performance.now()/1e3;let t=this.pick(e);return t?this.mode===`grout`||this.mode===`sponge`?(this.stroke=this.mode,this.workable(t)?this.apply(t):this.mode===`grout`&&t.stage!==`tiled`?this.ctx.toast(`Tile first, float second.`,`info`):this.mode===`sponge`&&!t.grouted&&this.ctx.toast(`Nothing to wipe yet. Float it first.`,`info`),!0):t.stage!==`tiled`&&(this.clear(t)?this.holed(t)?(this.ctx.toast(`That’s a hole, not a wall. Patch it first (Drywall, 2).`,`info`),this.ctx.sfx.denied()):(this.stroke=t.stage===`bare`?`mortar`:`tile`,this.apply(t)):(this.ctx.toast(`Smash the old backsplash first!`,`info`),this.ctx.sfx.denied()),!0):!1}drag(e){this.now=e.t??performance.now()/1e3;let t=this.pick(e);t&&this.stroke&&this.clear(t)&&this.apply(t)}release(){this.stroke=null}apply(e){e.stage!==`tiled`&&this.holed(e)||(this.stroke===`mortar`&&e.stage===`bare`?(e.stage=`mortar`,e.mortar.visible=!0,this.ctx.sim?.use(`thinset`,1/6),this.ctx.sfx.trowel(),this.ctx.kick(.4)):this.stroke===`tile`&&e.stage===`mortar`?this.slap(e):this.stroke===`grout`&&e.stage===`tiled`&&!e.grouted?this.float(e):this.stroke===`sponge`&&e.haze?.visible&&this.wipe(e))}float(e){e.grouted=!0,this.ctx.sim?.use(`grout`,1/6),e.grout.visible=!0,e.haze=new R(e.field.haze,this.hazeMat),e.haze.position.z=.0075,e.tile.add(e.haze),this.ctx.sfx.trowel(),this.ctx.kick(.4),this.pay(e,`grout`,1),this.grouted===this.slots.length&&this.ctx.toast(`Grouted. Now sponge off the haze.`,`good`)}wipe(e){e.haze.visible=!1,this.ctx.sfx.squish(),this.ctx.kick(.3),this.pay(e,`wipe`,1),!this.hazy&&this.grouted===this.slots.length&&this.ctx.toast(`Wiped. Looks almost intentional.`,`good`)}pay(e,t,n){e.paid[t]||(e.paid[t]=!0,this.ctx.earn(n,e.tile.position))}slap(e){let t=vC(this.now-this.lastPlacedAt,this.sendIt);this.lastPlacedAt=this.now,e.stage=`tiled`,this.ctx.sim?.use(`tile`),e.hole&&(e.hole.buried=!0),e.pop=0,e.crooked=t.crooked;let n=this.sendIt&&Math.random()<.4?1+Math.floor(Math.random()*2):0,r=new R(e.field.tile,this.mats[n]);r.castShadow=r.receiveShadow=!0;let i=new L;i.add(r);let{normal:a,right:o,yaw:s}=e.field;if(i.position.set(e.x,e.y+t.dy,e.z).addScaledVector(o,t.dx).addScaledVector(a,.012),i.rotation.set(0,s,t.lean,`YXZ`),this.sendIt){let e=e=>(Math.random()-.5)*e;i.position.addScaledVector(a,Math.random()*.014),i.rotation.set(e(.06),s+e(.07),t.lean,`YXZ`)}this.ctx.scene.add(i),this.ctx.solids.add(i),e.tile=i,this.ctx.sfx.tile(),this.ctx.kick(.9),this.ctx.fx.dust(i.position,{n:2,size:.2,spread:.1,color:`#c9ccca`}),this.pay(e,`tile`,3),t.fast&&++this.rushed%3==0?this.ctx.toast(`15 degrees of pure artisanal confidence.`,`shoddy`):this.placed===this.slots.length?this.ctx.toast(this.crooked?`Backsplash up. Eyes: offended. R for the grout float.`:`Now that is a backsplash. R for the grout float.`,`good`):!t.fast&&e.crooked&&this.crooked%4==1&&this.ctx.toast(pC[Math.floor(this.crooked/4)%pC.length],`shoddy`)}hover(e){let t=e&&this.pick(e);for(let n of this.slots){let r=e&&this.workable(n)&&(n.stage===`tiled`||this.clear(n));n.ghost.set(r?n===t?`hot`:n.stage===`mortar`?`next`:`idle`:`hidden`,this.time)}}update(e){this.time+=e;for(let t of this.slots)t.pop>=1||!t.tile||(t.pop=Math.min(1,t.pop+e/.14),t.tile.scale.setScalar(1+(1-t.pop)*.35))}targets(){let e=this.slots.filter(e=>e.stage!==`tiled`&&this.clear(e)&&!this.holed(e));return(e.length||!this.fragile?e:this.slots.filter(e=>e.stage===`tiled`&&!e.grouted)).map(e=>({id:e.id,x:e.x,y:e.y,z:e.z,stage:e.stage,stand:{x:e.x+e.field.normal.x*1.75,y:0,z:e.z+e.field.normal.z*1.75}}))}},bC=class{ctx;job;hooks;trades={};demo;caulk;patches;fixtures;drywall=null;paint=null;tile=null;cabinets=null;carpentry=null;fence=null;sun;systems=[];toilets=[];pokes=0;constructor(e,t,n){this.ctx=e,this.job=t,this.hooks=n,this.patches=new nS(e),this.demo=new o9(e,this.patches),this.fixtures=new nC(e),this.demo.extra=e=>this.fixtures.hit(e)||!!this.tile?.hammer(e),this.caulk=new n9(e,this.patches),this.trades.demo=this.demo,this.trades.caulk=this.caulk,this.systems.push(this.demo,this.caulk,this.patches);let{scene:r}=e;r.add(new Ep(`#e8f4ff`,`#a08a6a`,t.yard&&!t.apartment?1.1:1.35)),this.sun=new gm(`#fff0d2`,2.6),this.sun.position.set(4.5,9,10),this.sun.target.position.set(0,0,4),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.025;let i=this.sun.shadow.camera;i.left=i.bottom=-10,i.right=i.top=10,i.near=1,i.far=30,r.add(this.sun,this.sun.target),t.interior?this.buildInterior(t.interior):t.exterior?this.buildExterior(t.exterior):(t.apartment&&this.buildApartment(),t.yard&&this.buildYard())}get deckSpec(){return this.job.exterior?.deck??i3}outdoors(e){return!this.job.interior&&e>3.1}update(e){for(let t of this.systems)t.update(e);for(let t of this.toilets)t.t<=0||(t.t=Math.max(0,t.t-e),t.rocker.rotation.z=Math.sin(t.t*16)*.09*t.t,t.rocker.rotation.x=Math.sin(t.t*11)*.05*t.t)}solidBox(e,t,n,r,i,a=3,o=0){this.ctx.collision.addSolid({id:e,minX:t,maxX:n,minZ:r,maxZ:i,y0:o,y1:a})}prop(e,t,n,r,i=0){return e.position.set(t,n,r),e.rotation.y=i,this.ctx.scene.add(e),this.ctx.solids.add(e),e}bucketAndLatte(e,t){this.prop(g2(),e,0,t,.5),this.prop(_2(),e+.3,0,t+.12),this.solidBox(`bucket`,e-.13,e+.13,t-.13,t+.13,.4)}buildInterior(e){let{ctx:t}=this,{room:n,zones:r}=e,i=n.height;for(let e of r){let n=e.maxX-e.minX,r=e.maxZ-e.minZ,[a,o]=[(e.minX+e.maxX)/2,(e.minZ+e.maxZ)/2],s=new R(new z(n,r),new B({map:H(e.floor,n/5.3,r/5.3),color:e.floorTint??`#ffffff`,roughness:.55}));e.floor===`tile`&&(s.material.map=H(`tile`,Math.round(n/.4),Math.round(r/.4))),e.floor===`wood`&&(s.material.map=H(`wood`,Math.round(n/1.2),Math.round(r/.3))),s.rotation.x=-Math.PI/2,s.position.set(a,0,o),s.receiveShadow=!0,t.scene.add(s),t.solids.add(s);let c=new pm(`#ffe8c4`,e.lamp??9,Math.max(6,Math.hypot(n,r)*1.1),1.5);c.position.set(a,i-.35,o);let l=G(.42,.05,.42,.02,U(`#fff7df`,.4,0,{emissive:`#ffeebb`,emissiveIntensity:1.2}));l.castShadow=!1,l.position.set(a,i-.03,o),l.rotation.y=.12,t.scene.add(c,l)}let a=new R(new z(n.maxX-n.minX,n.maxZ-n.minZ),new B({map:H(`ceiling`,2,1.5),roughness:1}));a.rotation.x=Math.PI/2,a.position.y=i,t.scene.add(a),t.solids.add(a);let{minX:o,maxX:s,minZ:c,maxZ:l}=n;this.solidBox(`wall-n`,o-1,s+1,c-1,c),this.solidBox(`wall-s`,o-1,s+1,l,l+1),this.solidBox(`wall-w`,o-1,o,c-1,l+1),this.solidBox(`wall-e`,s,s+1,c-1,l+1);let u=new lC(t,this.hooks.onPaintColor,e.tray);this.paint=u,this.trades.paint=u,this.demo.rottenBay(e.drywall),this.demo.build(e.demo);for(let t of e.tiles)this.demo.oldTile(t);let d=new oS(t,this.demo,u,this.patches,e.drywall);this.drywall=d,this.trades.sheet=d.sheetTool,this.trades.impact=d.impactTool,this.tile=new yC(t,this.demo,e.tiles),this.trades.tile=this.tile,this.cabinets=new S5(t,this.demo,(t,n)=>{if(n)for(let n of e.seams)n.after===t&&this.caulk.widen(n.id,2.6);this.cabinetHung(t)},e.cabinets),this.trades.cabinet=this.cabinets,this.systems.push(u,d.sheetTool,this.tile,this.cabinets);let f=[[`n`,`+z`,c],[`s`,`-z`,l],[`w`,`+x`,o],[`e`,`-x`,s]];for(let[t,n,r]of f)e.walls[t].forEach(([a,o,s],c)=>this.wallSpan(e,`wall-${t}-${c}`,n,r,a,o,s,i));for(let t of e.partitions)this.buildPartition(e,t);for(let t of e.props)this.place(t);let p=d.faceX;d.tape.addSeam(new I(p,x4,e.drywall.z+_4-.003),new I(p,x4,e.drywall.z-_4+.003),new I(1,0,0)),this.addSeams(e.seams)}wallSpan(e,t,n,r,i,a,o,s){let c=(i+a)/2;if(o===`bay`){let e=new R(new z(a-i,s-v4),U(`#8fa79a`,.95));e.position.copy(u3(n,r,c,(s+v4)/2)),e.rotation.y=c3[n],e.userData.hazard=`interior`,this.ctx.scene.add(e),this.ctx.solids.add(e);return}let l=u3(n,r,c,0,.1),u=e.zones.find(e=>l.x>=e.minX&&l.x<=e.maxX&&l.z>=e.minZ&&l.z<=e.maxZ);this.paint.add({id:t,w:a-i,h:s,center:new I().copy(u3(n,r,c,s/2)),yaw:c3[n],counted:o===`paint`,look:o===`paint`?`wall`:`finished`,baseboard:o!==`wet`,tint:u?.tint})}buildPartition(e,t){let{ctx:n}=this,r=t.height??e.room.height,i=d3/2,a=new L,o=U(`#8fa79a`,.95),s=U(`#efeade`,.6),c=(e,n,r=0)=>t.axis===`x`?[e,n,t.at+r]:[t.at+r,n,e],l=(e,n,r,i,o,s)=>{let l=new R(t.axis===`x`?new nu(n-e,i-r,o):new nu(o,i-r,n-e),s);return l.position.set(...c((e+n)/2,(r+i)/2)),l.receiveShadow=!0,a.add(l),l},u=(e,n,r,a,o=0)=>{t.axis===`x`?this.solidBox(e,n,r,t.at-i,t.at+i,a,o):this.solidBox(e,t.at-i,t.at+i,n,r,a,o)},d=t.axis===`x`?`-z`:`-x`,f=t.axis===`x`?`+z`:`+x`;(function(e){let t=[],n=e.from;for(let r of[...e.openings??[]].sort((e,t)=>e.from-t.from))r.from>n+1e-6&&t.push([n,r.from]),n=r.to;return e.to>n+1e-6&&t.push([n,e.to]),t})(t).forEach(([n,a],o)=>{l(n,a,0,r-.001,d3-.012,s).userData.hazard=`interior`,u(`${t.id}-run-${o}`,n,a,t.height??3),this.wallSpan(e,`${t.id}-neg-${o}`,d,t.at-i,n,a,t.neg,r),this.wallSpan(e,`${t.id}-pos-${o}`,f,t.at+i,n,a,t.pos,r)}),(t.openings??[]).forEach((e,n)=>{let i=e.height??2.1;l(e.from,e.to,i,r,d3,o).userData.hazard=`interior`,u(`${t.id}-header-${n}`,e.from,e.to,3,i),l(e.from-.07,e.to+.07,i,i+.09,d3+.03,s);for(let[n,r]of[[e.from-.07,e.from],[e.to,e.to+.07]])n>=t.from-1e-6&&r<=t.to+1e-6&&l(n,r,0,i,d3+.03,s)}),t.height&&l(t.from-.02,t.to,t.height,t.height+.035,d3+.05,s),n.scene.add(a),n.solids.add(a)}propCount=0;cabinetHung(e){let t=this.cabinets.anchors.find(t=>t.id===e);this.fixtures.add(`cabinet-${e}`,t.kind,t.group,()=>t.anim>=1);let{sim:n}=this.ctx;if(t.island||!n?.on(`destructibleEverything`))return;let r=t.box.clone().expandByScalar(.05);this.patches.cover(e=>r.containsPoint(new I(e.x,e.y,e.z)))&&(n.coverCabinet(),this.ctx.toast(`Hole? That’s a cabinet. $185 nobody quoted.`,`shoddy`))}place(e){let t=dC[e.kind],n=t.build(e);this.prop(n,e.x,t.y??0,e.z,e.ry??0);let r=`prop-${e.kind}-${this.propCount++}`,i=function(e){let t=dC[e.kind].solid;if(!t)return null;let n=e.len?e.len/2:0,r=n?{...t,minX:-n,maxX:n}:t,i=Math.round((e.ry??0)/(Math.PI/2))*(Math.PI/2),a=Math.round(Math.cos(i)),o=Math.round(Math.sin(i)),s=(t,n)=>({x:e.x+t*a+n*o,z:e.z-t*o+n*a}),c=s(r.minX,r.minZ),l=s(r.maxX,r.maxZ);return{minX:Math.min(c.x,l.x),maxX:Math.max(c.x,l.x),minZ:Math.min(c.z,l.z),maxZ:Math.max(c.z,l.z),h:r.h}}(e);if(i&&this.solidBox(r,i.minX,i.maxX,i.minZ,i.maxZ,i.h),e.kind===`toilet`){let e=n.getObjectByName(`rocker`);n.userData.wobble={rocker:e,t:0},this.toilets.push(n.userData.wobble)}return(e=>Object.hasOwn(pb,e))(e.kind)&&this.fixtures.add(r,e.kind,n),e.kind===`bin`&&this.bins.push({group:n,id:r}),r}addSeams(e){let t=e=>new I(e.x,e.y,e.z);for(let{after:n,stand:r,a:i,b:a,normal:o,...s}of e)this.caulk.addSeam({...s,a:t(i),b:t(a),normal:t(o),ready:n?()=>this.isIn(n):void 0,stand:r?()=>({...r}):void 0})}isIn(e){return e===`sheets`?this.drywall?.placed===2:e===`ledger`?!!this.carpentry?.ledgerPlaced:!!this.cabinets?.isPlaced(e)}poke(e,t=!1){if(t&&this.ctx.sim?.on(`destructibleEverything`))return!1;let n=v5(e.hit?.object,`wobble`);if(!n||!e.hit||e.hit.point.y<.06)return!1;if(this.caulk.seams.some(e=>e.id===`toilet-base`&&e.model.coveragePct>=85))return this.ctx.toast(`Caulked to the floor. That’s plumbing.`,`good`),n.t=0,!0;n.t=1.4;let r=[`It rocks. Like, actually rocks.`,`Wobble’s normal. Lean left when you sit.`,`Shim it with a quarter. Now it’s a $200.25 toilet.`];return this.ctx.toast(r[this.pokes++%r.length],`shoddy`),this.ctx.sfx.clack(),this.ctx.kick(.5),!0}bins=[];buildExterior(e){let{ctx:t}=this,{minX:n,maxX:r,maxZ:i}=e.yard,a=(e,n,r,i=`#ffffff`)=>{let a=new R(new z(e.maxX-e.minX,e.maxZ-e.minZ),new B({map:r,color:i,roughness:.98}));a.rotation.x=-Math.PI/2,a.position.set((e.minX+e.maxX)/2,n,(e.minZ+e.maxZ)/2),a.receiveShadow=!0,t.scene.add(a),t.solids.add(a)};a({minX:-30,maxX:30,minZ:-12,maxZ:40},-.01,H(`grass`,16,14)),e.patio&&a(e.patio,.002,H(`concrete`,3,1.5)),(e.paving??[]).forEach((e,t)=>a(e,-.006+t*.001,H(`concrete`,Math.max(1,Math.round((e.maxX-e.minX)/2)),Math.max(1,Math.round((e.maxZ-e.minZ)/2))),e.look===`road`?`#6a6d72`:`#ffffff`)),this.buildHouse(e);let o=new B({map:H(`fence`,5,1),roughness:.95}),s=i-Y,c=(e,t,n,r)=>{let i=new R(new nu(e,1.75,.05),o);i.castShadow=i.receiveShadow=!0,this.prop(i,t,.87,n,r)};e.edges.w===`fence`&&c(s,n-.03,Y+s/2,Math.PI/2),e.edges.e===`fence`&&c(s,r+.03,Y+s/2,Math.PI/2),e.edges.s===`fence`&&c(r-n,(n+r)/2,i+.03,0),this.solidBox(`lot-s`,n-1,r+1,i,i+1),this.solidBox(`lot-w`,n-1,n,0,i+1),this.solidBox(`lot-e`,r,r+1,0,i+1),this.solidBox(`house`,n-1,r+1,-5,Y,6);for(let t of e.props)this.place(t);this.demo.build(e.demo),this.fence=new eC(t,this.demo,e.fence,()=>this.rollBins(e)),e.deck?(this.carpentry=new a7(t,this.demo,this.hooks.movePlayerClear,e.deck),this.trades.carpentry=new tC(this.carpentry,this.fence)):this.trades.carpentry=this.fence,this.systems.push(this.trades.carpentry),this.addSeams(e.seams)}rollBins(e){let{ctx:t}=this;if(!e.corral?.length)return;let n=t.playerPos();e.corral.forEach((e,r)=>{let i=this.bins[r];i&&(i.group.position.set(e.x,0,e.z),i.group.rotation.y=Math.PI+(r-1)*.08,t.collision.remove(i.id),Math.hypot(n.x-e.x,n.z-e.z)>.8&&this.solidBox(i.id,e.x-.3,e.x+.3,e.z-.33,e.z+.33,1.05),t.fx.dust(new I(e.x,.2,e.z),{n:4,size:.5}))}),t.toast(`Bins are home. Gated community.`,`good`)}buildHouse({house:e,deck:t}){let{ctx:n}=this,{minX:r,maxX:i}=e,a=new L,o=new B({map:H(`siding`,1,4.6/1.3),roughness:.8}),s=new R(new z(i-r,4.6),o);s.position.set((r+i)/2,2.3,Y),s.receiveShadow=!0,s.userData.hazard=`wall`,a.add(s);let c=U(`#f4f1e8`,.7);for(let e of[-1,1]){let t=e<0?r:i,n=new R(new z(7,4.6),o);n.position.set(t,2.3,Y-3.5),n.rotation.y=e*Math.PI/2;let s=G(.12,4.6,.06,.01,c);s.position.set(t-e*.05,2.3,Y+.02),a.add(n,s)}let l=new R(new nu(i-r+.8,.14,4.6),U(`#5b4a45`,.95));l.position.set((r+i)/2,5.6,Y-1.6),l.rotation.x=.5,l.castShadow=!0;let u=G(i-r+.7,.16,.5,.02,c);u.position.set((r+i)/2,4.619999999999999,Y+.2),a.add(l,u);let d=new B({map:H(`sky`,.3,.4),roughness:.05,color:`#8fb3c9`}),f=(e,t,n,r,i)=>{let o=G(e+.16,t+.16,.03,.01,c);o.position.set(n,r,Y);let s=new R(new z(e,t),d);if(s.position.set(n,r,Y+.02),a.add(o,s),!i)return;let l=G(.06,t,.04,.006,c);l.position.set(n,r,Y+.02),a.add(l)};f(1.6,1.9,e.doorX,(t?.deck.height??0)+1.1,!0);for(let t of e.windows)f(.8,.95,t,1.75,!1);n.scene.add(a),n.solids.add(a)}buildApartment(){let{ctx:e}=this,{minX:t,maxX:n,minZ:r,maxZ:i,height:a}=g4,o=n-t,s=i-r,c=new R(new z(o,s),new B({map:H(`floor`,1.5,1.1),roughness:.55}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,e.scene.add(c);let l=new R(new z(o,s),new B({map:H(`ceiling`,2,1.5),roughness:1}));l.rotation.x=Math.PI/2,l.position.y=a,e.scene.add(l),e.solids.add(c),e.solids.add(l);let u=new pm(`#ffe2b0`,9,9,1.6);u.position.set(0,2.25,.2),e.scene.add(u);let d=G(.5,.05,.5,.02,U(`#fff7df`,.4,0,{emissive:`#ffeebb`,emissiveIntensity:1.2}));d.castShadow=!1,d.position.set(0,a-.03,.2),d.rotation.y=.12,e.scene.add(d),this.solidBox(`wall-n`,t-1,n+1,r-1,r),this.solidBox(`wall-w`,t-1,t,r-1,i+.15),this.solidBox(`wall-e`,n,n+1,r-1,i+.15),this.solidBox(`wall-s1`,t-1,T4.minX,i,Y),this.solidBox(`wall-s2`,T4.maxX,n+1,i,Y),this.solidBox(`lintel`,T4.minX,T4.maxX,i,Y,3,T4.height);let f=new lC(e,this.hooks.onPaintColor);this.paint=f,this.trades.paint=f,this.systems.push(f),this.demo.buildApartment(),this.drywall=new oS(e,this.demo,f,this.patches),this.trades.sheet=this.drywall.sheetTool,this.trades.impact=this.drywall.impactTool,this.systems.push(this.drywall.sheetTool);let p=(e,t,n,r,i,o,s={})=>{f.add({id:e,w:t,h:a,center:new I(n,a/2,r),yaw:i,counted:o,look:o?`wall`:`finished`,baseboard:!0,...s})},m=Math.PI/2,h=E4.maxX+.06;p(`north-right`,n-h,(n+h)/2,r,0,!0,{outlet:{x:1.1,y:.44,tilt:.09}}),p(`north-left`,n-h,-(n+h)/2,r,0,!1),p(`north-mid`,h*2,0,r,0,!1,{baseboard:!1});let g=i-_4;p(`west-south`,g,t,(i+_4)/2,m,!0,{outlet:{x:.95,y:.44,tilt:-.07}}),p(`west-north`,g,t,-(i+_4)/2,m,!1),p(`east`,s,n,0,-m,!1);let _=T4.minX-t;p(`south-left`,_,t+_/2,i,Math.PI,!1),p(`south-right`,n-T4.maxX,(n+T4.maxX)/2,i,Math.PI,!1);let v=U(`#8fa79a`,.95),y=(t,n,r,i,a,o)=>{let s=new R(new z(t,n),v);s.position.set(r,i,a),s.rotation.y=o,s.userData.hazard=`wall`,e.scene.add(s),e.solids.add(s)};y(_4*2,a-v4,t,(a+v4)/2,0,m),y(T4.maxX-T4.minX,a-T4.height,(T4.minX+T4.maxX)/2,(a+T4.height)/2,i,Math.PI),this.buildWindow();let b=new R(new z(.62,.32),new B({map:by([`GOOD WALL`,`DO NOT SMASH`],{bg:`#fff3a0`,fg:`#b3261e`,border:`#b3261e`})}));b.rotation.set(0,-m,.05,`YXZ`),b.position.set(n-.008,1.55,1.7),e.scene.add(b),this.fixtures.add(`stove`,`stove`,this.prop(v2(),0,0,r+.32)),this.solidBox(`stove`,-.4,.4,-5,r+.66,.95),this.fixtures.add(`hood`,`hood`,this.prop(y2(),0,0,r)),this.fixtures.add(`fridge`,`fridge`,this.prop(b2(),-2,0,r+.36)),this.solidBox(`fridge`,-2.38,-1.62,-5,r+.76,1.8),this.tile=new yC(e,this.demo),this.cabinets=new S5(e,this.demo,(e,t)=>{e===`upper-right`&&t&&this.caulk.widen(`cabinet-gap`,2.6),this.cabinetHung(e)}),this.trades.tile=this.tile,this.trades.cabinet=this.cabinets,this.systems.push(this.tile,this.cabinets),this.prop(x2(),n-.55,0,1.7,-m),this.solidBox(`couch`,n-1,5,.65,2.75,.9),this.prop(S2(),-.6,0,i-.4),this.solidBox(`boxes`,-1.55,-.25,i-.68,4,.76),this.prop(C2(),3.45,0,-.15,-2.2),this.solidBox(`worklight`,3.3,3.6,-.3,0,1.6),this.bucketAndLatte(-2.5,1.75);let x=new R(new z(1.5,1.2),U(`#dcd6c4`,1));x.rotation.set(-Math.PI/2,0,.12),x.position.set(-1.8,.004,1),x.receiveShadow=!0,e.scene.add(x);let S=(e,t,n)=>new I(e,t,n),C=t+.017,w=r+.006;this.drywall.tape.addSeam(S(t+.01,x4,_4-.003),S(t+.01,x4,-_4+.003),S(1,0,0)),this.caulk.addSeam({id:`baseboard-west`,a:S(C,.115,1.2),b:S(C,.115,-1.2),normal:S(1,0,0),ready:()=>this.drywall.placed===2}),this.caulk.addSeam({id:`baseboard-north`,a:S(h+.04,.115,w),b:S(n-.05,.115,w),normal:S(0,0,1)}),this.caulk.addSeam({id:`corner-northeast`,a:S(n-.006,.16,r+.006),b:S(n-.006,2.45,r+.006),normal:S(-1,0,1).normalize(),width:.02});let T=()=>({x:1.95,y:0,z:r+1.5});this.caulk.addSeam({id:`backsplash-edge`,a:S(E4.maxX+.012,.99,w),b:S(E4.maxX+.012,1.46,w),normal:S(0,0,1),stand:T}),this.caulk.addSeam({id:`cabinet-gap`,a:S(1.37,1.52,w),b:S(1.37,2.2,w),normal:S(0,0,1),ready:()=>this.cabinets.isPlaced(`upper-right`),stand:T}),this.buildBackDoor(this.job.yard)}buildWindow(){let e=new L,t=new R(new z(1.5,1.1),new rc({map:H(`sky`,.22,.6),color:`#ffffff`}));e.add(t);let n=U(`#f2efe6`,.6),r=(t,r,i,a,o=.05)=>{let s=G(t,r,o,.006,n);s.position.set(i,a,o/2-.01),e.add(s)};r(1.66,.08,0,.5800000000000001),r(1.74,.06,0,-.55-.02,.12),r(.08,1.1800000000000002,-.78,0),r(.08,1.1800000000000002,.78,0),r(.04,1.1,0,0,.03),r(1.5,.035,0,.05,.03),e.rotation.y=-Math.PI/2,e.position.set(g4.maxX-.01,1.55,-.95),this.ctx.scene.add(e),this.ctx.solids.add(e)}buildBackDoor(e){let{minX:t,maxX:n,height:r}=T4,i=n-t,a=(t+n)/2,o=U(`#efeade`,.6),s=new L;for(let e of[-1,1]){let t=G(.09,r+.05,.22,.01,o);t.position.set(a+e*(i+.05)/2,r/2,(g4.maxZ+Y)/2),s.add(t)}let c=G(i+.18,.09,.22,.01,o);c.position.set(a,r+.03,(g4.maxZ+Y)/2),s.add(c);let l=new L,u=G(i-.04,r-.03,.045,.008,U(`#d8492f`,.5));u.position.set((i-.04)/2,r/2,0),l.add(u);for(let[e,t]of[[1.55,.7],[.62,.8]]){let n=G(i-.3,t,.055,.02,U(`#c23d25`,.5));n.position.set((i-.04)/2,e,0),l.add(n)}let d=new R(new vf(.035,14,10),U(`#d8b04a`,.25,.8));if(d.scale.z=2.6,d.position.set(i-.12,1,0),l.add(d),e){l.position.set(n+.02,.01,Y+.06),l.rotation.y=-.12,this.solidBox(`door`,n,n+i,Y,Y+.2,r);let e=new R(new z(.7,.2),new rc({map:by([`YARD ►`],{bg:`#22262a`,fg:wy,w:512,h:146})}));e.rotation.y=Math.PI,e.position.set(a,r+.25,g4.maxZ-.012),this.ctx.scene.add(e)}else l.position.set(t+.02,.01,g4.maxZ+.05),this.solidBox(`door`,t,n,g4.maxZ,Y,r);s.add(l),this.ctx.scene.add(s),this.ctx.solids.add(s)}buildYard(){let{ctx:e,job:t}=this,{minX:n,maxX:r,maxZ:i}=s3,a=new R(new z(50,40),new B({map:H(`grass`,14,11),roughness:1}));a.rotation.x=-Math.PI/2,a.position.set(0,-.01,Y+20),a.receiveShadow=!0,e.scene.add(a),e.solids.add(a);let o=new R(new nu(6.6,.04,5.6),new B({map:H(`concrete`,3,2.5),roughness:.95}));o.position.set(-.7,-.015,Y+2.8),o.receiveShadow=!0,e.scene.add(o),e.solids.add(o),this.buildFacade();let s=new B({map:H(`fence`,8,1),roughness:.95}),c=i-Y,l=(e,t,n,r)=>{let i=new R(new nu(e,1.75,.05),s);i.castShadow=i.receiveShadow=!0,this.prop(i,t,.87,n,r)};l(r-n,0,i,0),l(c+.5,n,Y+c/2,Math.PI/2),l(c+.5,r,Y+c/2,Math.PI/2),this.solidBox(`fence-n`,n-1,r+1,i-.05,i+1),this.solidBox(`fence-w`,n-1,n+.05,0,i+1),this.solidBox(`fence-e`,r-.05,r+1,0,i+1),t.apartment||this.solidBox(`house`,n-1,r+1,-5,Y,6);for(let e of[-1,1])l(2.7,e*6.2,Y+.02,0),t.apartment&&this.solidBox(`side-${e}`,Math.min(e*4.9,e*8),Math.max(e*4.9,e*8),1,Y+.05);this.prop(w2(),5.4,0,10.6),this.solidBox(`tree`,5.2,5.6,10.4,10.8),this.prop(w2(),-5.9,0,11.2,2).scale.setScalar(.8),this.solidBox(`tree2`,-6.05,-5.75,11.05,11.35),this.fixtures.add(`grill`,`grill`,this.prop(T2(),-5.4,0,5.4)),this.solidBox(`grill`,-5.65,-5.15,5.15,5.65,1),this.prop(E2(),4.7,0,6.6,.25),this.solidBox(`lumber`,3.7,5.75,6,7.2,.4),this.prop(e4(),-4.6,0,9.2,1),this.prop(e4(),-5.3,0,8.7,2.4),t.apartment?(this.prop(g2(),.95,0,6.7,1.4),this.solidBox(`bucket2`,.82,1.08,6.57,6.83,.4),this.buildBackDoorTrimOutside()):this.bucketAndLatte(.95,6.7),t.apartment||this.buildBackDoor(!1),this.demo.buildYard(),this.carpentry=new a7(e,this.demo,this.hooks.movePlayerClear),this.trades.carpentry=this.carpentry,this.systems.push(this.carpentry);let u=t3.height+.035,d=Y+.008;this.caulk.addSeam({id:`deck-ledger`,a:new I(t3.minX+.05,u,d),b:new I(t3.maxX-.05,u,d),normal:new I(0,0,1),ready:()=>this.carpentry.ledgerPlaced,stand:()=>{let e=this.carpentry;return C5.slice(1,5).every(t=>e.done(t))?{x:r3,y:t3.height,z:5}:{x:r3,y:0,z:7.2}}})}buildFacade(){let{ctx:e,job:t}=this,n=e=>new B({map:H(`siding`,1,e/1.3),roughness:.8}),r=new L,i=(e,t,i,a)=>{let o=n(a-i),s=new R(new z(t-e,a-i),o);s.position.set((e+t)/2,(i+a)/2,Y),s.receiveShadow=!0,s.userData.hazard=`wall`,r.add(s)};i(-5,T4.minX,0,4.6),i(T4.maxX,5,0,4.6),i(T4.minX,T4.maxX,T4.height,4.6);let a=n(4.6);for(let e of[-1,1]){let t=new R(new z(7,4.6),a);t.position.set(e*5,2.3,Y-3.5),t.rotation.y=e*Math.PI/2,r.add(t)}let o=U(`#f4f1e8`,.7);for(let e of[-1,1]){let t=G(.12,4.6,.06,.01,o);t.position.set(e*4.95,2.3,Y+.02),r.add(t)}let s=U(`#5b4a45`,.95),c=new R(new nu(10.8,.14,4.6),s);c.position.set(0,5.6,Y-1.6),c.rotation.x=.5,c.castShadow=!0;let l=G(10.7,.16,.5,.02,o);l.position.set(0,4.619999999999999,Y+.2),r.add(c,l);let u=r3,d=new L,f=new B({map:H(`sky`,.3,.4),roughness:.05,color:`#8fb3c9`}),p=new R(new z(1.7,1.85),f);p.position.z=.012,d.add(p);for(let[e,t,n,r]of[[1.86,.09,0,.95],[1.86,.07,0,-.95],[.09,1.95,-.88,0],[.09,1.95,.88,0],[.07,1.86,0,0]]){let i=G(e,t,.05,.008,o);i.position.set(n,r,.02),d.add(i)}d.position.set(u,t3.height+.12+.98,Y),r.add(d);let m=new R(new z(.66,.34),new B({map:by([`WATCH YOUR STEP`,`(THERE ISN’T ONE)`],{bg:`#ffd21f`,fg:`#16181a`,border:`#16181a`})}));m.position.set(u+1.42,2.2,Y+.012),m.rotation.z=-.07,r.add(m);for(let e of[-4,3.9]){let t=new R(new z(.8,.95),f);t.position.set(e,e<0?1.7:3.4,Y+.012);let n=G(.96,1.1,.03,.01,o);n.position.set(t.position.x,t.position.y,Y),r.add(n,t),t.position.z=Y+.02}if(t.apartment){let t=new R(new nu(10,.05,6.2),U(`#4d443c`,1));t.position.set(0,g4.height+.06,0),e.scene.add(t)}e.scene.add(r),e.solids.add(r)}buildBackDoorTrimOutside(){let e=new R(new z(.6,.3),new B({map:by([`UNIT 1B`,`MIND THE PAINT`],{bg:`#fff8d6`,fg:`#1a1a1a`,border:`#1a1a1a`})}));e.position.set(T4.minX-.55,1.6,Y+.012),e.rotation.z=.05,this.ctx.scene.add(e)}stats(){let e=w6();e.demo={broken:this.demo.broken,total:this.demo.pieces.length},e.hazards=this.demo.hazards;let t=this.patches.registry;if(e.patch={holes:t.holes.length,finished:t.finished,refund:t.refund},e.caulk={coveragePct:this.caulk.coveragePct,beadSegments:this.caulk.beadSegments,messyCount:this.caulk.messyCount},this.drywall){e.drywall={placed:this.drywall.placed,total:this.drywall.courses.length};let{tape:t,courses:n}=this.drywall,r=+!!t.seam?.done,i=n.reduce((e,t)=>e+t.surface.measure(),0)/n.length;e.tape={total:1,finished:r,bare:t.ready&&!r&&i>20},e.screws={driven:this.drywall.driven,overDriven:this.drywall.overDriven,total:this.drywall.screws.length}}if(this.paint&&(e.paint={coveragePct:this.paint.coveragePct(),oversprayCount:this.paint.overspray,wallCount:this.paint.counted.length}),this.tile&&(e.tile={placed:this.tile.placed,crooked:this.tile.crooked,total:this.tile.slots.length,grouted:this.tile.grouted,hazy:this.tile.hazy}),this.cabinets&&(e.cabinets={placed:this.cabinets.placed,crooked:this.cabinets.crooked,total:this.cabinets.anchors.length}),this.carpentry){let t=this.carpentry;e.carpentry={placed:t.placed,total:t.required.length,deckPlanks:t.deckPlanks,stairTreads:t.stairTreads,railingPlaced:t.railingPlaced,deckHeight:t.spec.deck.height}}this.fence&&(e.carpentry.placed+=this.fence.placed,e.carpentry.total+=this.fence.total,e.carpentry.fence=this.fence.stats());let{sim:n}=this.ctx;if(n&&sb(n.config)){let r=n.on(`destructibleEverything`),i=this.tile?.blockedSlots??[];r&&this.tile&&(e.tile.groutRequired=!0),e.sim={covered:t.holes.filter(e=>e.state===`covered`).length,loose:this.cabinets?.loose??0,broken:r?this.fixtures.broken.map(e=>e.kind):[],blocked:i.length,screwPatch:i.length>0&&i.every(e=>e.hole.state===`patched`)}}return e}get waypoints(){let{deck:e,stairs:t}=this.deckSpec,n=(t.minX+t.maxX)/2;return{stairBottom:{x:n,y:0,z:t.topZ+t.run*t.count+.7},stairTop:{x:n,y:e.height,z:e.maxZ-.9}}}},xC=class{scene=new ea;camera=new dm(36,1,.1,60);hipster=new g5;teamRed=null;look=`hipster`;hipsterProps=new L;redProps=new L;mode=`title`;t=0;bills=[];constructor(e){let{scene:t}=this;t.background=new Ti(`#33403c`),t.environment=e,t.environmentIntensity=.4,t.add(new Ep(`#ffffff`,`#8b7559`,.95));let n=new gm(`#fff0d0`,2.7);n.position.set(-2.4,4.2,4),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-6e-4,n.shadow.normalBias=.02;let r=n.shadow.camera;r.left=r.bottom=-3,r.right=r.top=3,t.add(n);let i=new pm(`#b5f500`,5,5);i.position.set(1.6,1.9,-.9),t.add(i);let a=this.hipster.setTool(`impact`);a.setBattery(1),a.group.scale.setScalar(1.3),this.hipster.group.rotation.y=Math.PI,t.add(this.hipster.group);let o=new R(new z(30,18),new B({map:H(`floor`,5.6,3.4),roughness:.5}));o.rotation.x=-Math.PI/2,o.position.z=6,o.receiveShadow=!0,t.add(o),this.buildWall();let s=g2();s.position.set(.68,0,.32),s.rotation.y=-.35;let c=_2();c.position.set(.44,0,.62),c.scale.setScalar(1.35),c.rotation.y=1.2;let l=C2();l.position.set(-2.3,0,-.7),l.rotation.y=.6,this.hipsterProps.add(s,c),t.add(this.hipsterProps,l);let u=function(){let e=new L,t=U(`#0b0b0c`,.8);Q(e,G(.46,.06,.36,.015,Z.black),0,.1,0);for(let n of[-1,1])Q(e,K(.07,.07,.04,t,16),n*.2,.07,.15,0,0,Math.PI/2),Q(e,K(.025,.025,.044,Z.red,12),n*.2,.07,.15,0,0,Math.PI/2);let n=(t,n,r,i,a)=>{Q(e,G(i,n,r,.02,Z.black),0,t,0),Q(e,G(i+.012,.035,r+.012,.01,a),0,t+n/2-.01,0);for(let a of[-1,1])Q(e,G(.03,.05,.018,.005,Z.red),a*i*.3,t+n/2-.035,-r/2-.006)};n(.25,.24,.36,.46,Z.red),n(.465,.19,.34,.44,Z.red),n(.625,.13,.3,.38,Z.blackSoft),Q(e,c5([`PACK-STACK`],.3,.07,e2,`#ffffff`),0,.25,.182),Q(e,c5([`RED-18`],.22,.055,Ey,`#ffffff`),0,.465,.172);for(let t of[-1,1])Q(e,K(.011,.011,.62,Z.steel,10),t*.13,.42,-.19);return Q(e,G(.3,.03,.035,.012,Z.black),0,.74,-.19),Q(e,G(.09,.07,.05,.015,Z.red),.06,.725,.02,0,.4,0),Q(e,G(.03,.02,.012,.003,Z.black),.06,.71,.048,0,.4,0),e.traverse(e=>{e instanceof R&&(e.castShadow=!0)}),e}();u.position.set(.72,0,.28),u.rotation.y=-.4;let d=function(){let e=new L;Q(e,K(.04,.04,.16,Z.canWhite,22),0,.08,0),Q(e,K(.034,.04,.014,Z.steel,22),0,.166,0),Q(e,K(.0405,.0405,.07,Z.black,22),0,.075,0);for(let t=0;t<3;t++)Q(e,G(.008,.06,.003,.001,Z.canGreen),-.014+t*.014,.075,.0405,0,0,.35);return Q(e,K(.036,.03,.1,Z.canWhite,14),.12,.032,.05,0,.6,Math.PI/2).scale.set(1,1,.7),e.traverse(e=>{e instanceof R&&(e.castShadow=!0)}),e}();d.position.set(.36,0,.66),d.rotation.y=.8,this.redProps.add(u,d),this.redProps.visible=!1,t.add(this.redProps);let f=new B({map:by([`$100`],{bg:`#9fd18b`,fg:`#1f5a2a`,border:`#1f5a2a`,w:256,h:112}),roughness:.8,side:2}),p=new z(.22,.096);for(let e=0;e<46;e++){let e=new R(p,f);e.position.set((Math.random()-.5)*5,Math.random()*3.4,-.7+Math.random()*2),e.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),e.visible=!1,t.add(e),this.bills.push({mesh:e,spin:1+Math.random()*3,speed:.4+Math.random()*.5})}}buildWall(){let{scene:e}=this,t=new L,n=new R(new z(30,9),new B({color:`#8fa79a`,roughness:.95}));n.position.set(0,4.5,-1.3),n.receiveShadow=!0,t.add(n);let r=(e,n,r,i,a)=>{e.position.set(n,r,i),e.rotation.z=a,e.receiveShadow=!0,t.add(e)},i=U(`#c9c6bb`,.95);r(G(1.25,1.5,.03,.005,i),.1,1.55,-1.27,.07),r(G(.8,.9,.03,.005,U(`#e8dcc4`,.9)),-1.6,1.8,-1.26,-.12),r(G(.9,.7,.03,.005,i),1.75,1.05,-1.265,-.06);let a=U(`#f3f0e6`,.9);r(G(1.35,.1,.01,.004,a),.12,2.3,-1.25,.1),r(G(.1,1.6,.01,.004,a),-.55,1.55,-1.25,.05),r(G(.12,1.5,.01,.004,a),.76,1.5,-1.25,.09),r(new R(new z(.75,.75),new B({map:H(`hole`),transparent:!0})),2.05,2.05,-1.28,.3);for(let[e,t]of[[-.35,2.15],[.55,2.2],[-.45,.95],[.65,1],[.1,1.6]])r(new R(new iu(.028,12),U(`#4b5054`,.4,.6)),e,t,-1.25,0);r(G(30,.13,.04,.008,U(`#efeade`,.6)),0,.075,-1.27,.004),r(G(.1,.15,.02,.006,U(`#e8dcc4`,.5)),-.95,.5,-1.27,.24),r(new R(new z(.72,.36),new B({map:by([`PERMIT:`,`TRUST ME`],{bg:`#fff3a0`,fg:`#b3261e`,border:`#b3261e`})})),-1.6,1.25,-1.24,.09);let o=new B({map:H(`tileOdd1`),roughness:.2});for(let e=0;e<3;e++)r(G(.24,.24,.02,.004,o),1.32+e*.27,.52,-1.26,(e-1)*.09);e.add(t)}hero(){return this.look===`teamred`&&this.teamRed?this.teamRed:this.hipster}setCharacter(e){if(e!==this.look){if(this.look=e,e===`teamred`&&!this.teamRed){this.teamRed=new g5(`teamred`);let e=this.teamRed.setTool(`impact`);e.setBattery(1),e.group.scale.setScalar(1.3),this.teamRed.group.rotation.y=Math.PI,this.scene.add(this.teamRed.group)}this.hipster.group.visible=e!==`teamred`,this.teamRed&&(this.teamRed.group.visible=e===`teamred`),this.hipsterProps.visible=e!==`teamred`,this.redProps.visible=e===`teamred`}}setMode(e){this.mode=e,this.t=0;for(let t of this.bills)t.mesh.visible=e===`payout`}update(e,t,n){this.t+=e,this.hero().update({dt:e,pose:this.mode===`payout`?`celebrate`:`hero`});let r=t/n,i=r<.9,a=Math.sin(this.t*.35+.5)*.55,o=i?9.4:4.6;if(this.camera.aspect=r,this.camera.position.set(Math.sin(a)*o,1.5+Math.sin(this.t*.27)*.12,Math.cos(a)*o),this.camera.lookAt(.12,1,0),i?this.camera.setViewOffset(t,n,0,n*.18,t,n):this.camera.setViewOffset(t,n,-t*.22,0,t,n),this.camera.updateProjectionMatrix(),this.mode===`payout`)for(let t of this.bills){let n=t.mesh;n.position.y-=t.speed*e,n.position.x+=Math.sin(this.t*t.spin+n.position.z*9)*e*.35,n.rotation.x+=t.spin*e,n.rotation.z+=t.spin*.5*e,n.position.y<0&&(n.position.y=3.3)}}},SC={demo:{pos:[.25,-.25,-.72],rot:[-.35,.25,.1]},sheet:{pos:[.3,-.34,-.66],rot:[0,0,0]},impact:{pos:[.21,-.19,-.58],rot:[.06,.2,0]},caulk:{pos:[.22,-.19,-.56],rot:[.1,.2,0]},paint:{pos:[.24,-.25,-.68],rot:[-.5,.15,.08]},tile:{pos:[.24,-.2,-.6],rot:[.35,.2,-.1]},cabinet:{pos:[.21,-.19,-.58],rot:[.06,.2,0]},carpentry:{pos:[.22,-.17,-.6],rot:[.02,.16,0]},stud:{pos:[.27,-.31,-.66],rot:[.1,.1,0]},mudpan:{pos:[.2,-.17,-.56],rot:[.5,.25,-.1]},shovel:{pos:[.24,-.29,-.52],rot:[.12,.42,0]},concrete:{pos:[.25,-.29,-.66],rot:[0,0,0]}},CC={sheet:[0,-.33,-.62],tile:[.02,-.2,-.52],stud:[-.2,-.34,-.68],mudpan:[-.12,-.25,-.6],shovel:[.135,-.26,-.757],concrete:[0,-.36,-.62]},wC=new I(.42,-.36,-.42),TC=new I(0,-1,0),EC=.45,ew=class{scene=new ea;camera=new dm(55,1,.01,5);holder=new L;rigs=new Map;current=null;pending=null;lower=1;bobT=0;swapT=-1;spareBattery=l2();look=`hipster`;aim=new F;paint=`#e8dcc4`;battery=1;constructor(e){this.scene.environment=e,this.scene.environmentIntensity=.45,this.scene.add(new Ep(`#ffffff`,`#8a7a66`,1.5));let t=new gm(`#fff3dd`,2.2);t.position.set(-1.5,3,2),this.scene.add(t,this.holder),this.spareBattery.group.visible=!1,this.holder.add(this.spareBattery.group)}setCharacter(e){if(e!==this.look){this.look=e;for(let e of this.rigs.values())this.holder.remove(e.root),e.root.traverse(e=>{e instanceof R&&e.geometry.dispose()});this.rigs.clear(),this.holder.remove(this.spareBattery.group),this.spareBattery=l2(e===`teamred`?`teamred`:`ryo`),this.spareBattery.group.visible=!1,this.holder.add(this.spareBattery.group),this.current&&(this.pending=this.current,this.current=null,this.lower=0)}}rig(e){let t=this.rigs.get(e);if(t)return t;let n=new L,r=p2(e,this.look===`teamred`?`teamred`:`ryo`),i=SC[e];r.group.position.set(...i.pos),r.group.rotation.set(...i.rot),n.add(r.group),e===`sheet`&&r.group.scale.setScalar(.62),e===`concrete`&&r.group.scale.setScalar(.66),n.add(this.arm(wC,r.group.position,!1));let a=CC[e];return a&&n.add(this.arm(new I(-.44,-.42,-.42),new I(...a),!0)),n.traverse(e=>e.castShadow=!1),n.visible=!1,this.holder.add(n),t={root:n,tool:r},this.rigs.set(e,t),r.setTint(this.paint),r.setBattery(this.battery),t}arm(e,t,n){let r=t.clone().sub(e),i=r.length();r.normalize();let a=m5(!0,this.look);return a.position.copy(e).addScaledVector(r,i-p5),a.quaternion.setFromUnitVectors(TC,r),a.rotateY(n?.6:-.5),a}setTool(e){(this.current!==e||this.pending)&&(this.pending=e)}setPaint(e){this.paint=e,this.rigs.get(`paint`)?.tool.setTint(e)}setBattery(e){this.battery=e;for(let t of this.rigs.values())t.tool.setBattery(e)}slapSwap(){this.swapT=0}setAspect(e){this.camera.aspect=e;let t=e<.8;this.camera.fov=t?72:55,this.holder.position.set(t?-.13:e<1.2?-.05:.02,t?.03:0,t?-.12:0),this.camera.updateProjectionMatrix()}update(e,t){if(this.pending?(this.lower=Math.min(1,this.lower+e*9),this.lower>=1&&(this.current&&(this.rig(this.current).root.visible=!1),this.current=this.pending,this.pending=null,this.rig(this.current).root.visible=!0)):this.lower=Math.max(0,this.lower-e*7),!this.current)return;let{root:n,tool:r}=this.rig(this.current);this.bobT+=e*(2+t.walk*8);let i=t.walk*.012+.002;this.aim.x+=(t.aimX-this.aim.x)*Math.min(1,e*12),this.aim.y+=(t.aimY-this.aim.y)*Math.min(1,e*12);let a=Math.cos(this.bobT)*i+this.aim.x*.05,o=-Math.abs(Math.sin(this.bobT))*i-this.lower*EC+this.aim.y*.035,s=0,c=this.aim.y*.1,l=0,u=t.using?(Math.random()-.5)*.006:0,d=t.kick;switch(this.current){case`demo`:c+=-d*.95,a-=d*.16,s-=d*.2,l+=d*.35;break;case`impact`:case`cabinet`:s+=d*.035,a+=u,o+=u,l+=u*4;break;case`caulk`:s+=d*.015,a+=u*.5;break;case`paint`:t.using&&(o+=Math.sin(performance.now()*.012)*.012),s-=d*.05;break;case`tile`:case`sheet`:case`stud`:s-=d*.16,c-=d*.15;break;case`mudpan`:a-=d*.12,s-=d*.08,l+=d*.12+u*3;break;case`shovel`:s-=d*.2,o-=d*.07,c-=d*.32;break;case`concrete`:c-=d*.45,l+=d*.4,s-=d*.06;break;case`carpentry`:s+=d*.07,c+=d*.16}if(t.using&&r.spin&&(r.spin.rotation[r.spinAxis]+=e*(r.spinAxis===`z`?45:8)),this.spareBattery.group.visible=!1,this.swapT>=0){this.swapT+=e/.55;let t=this.swapT;if(t>=1)this.swapT=-1;else{let e=Math.sin(Math.min(1,t*1.1)*Math.PI);l+=e*.5,o+=e*.05;let n=this.spareBattery.group;n.visible=t<.75;let r=Math.min(1,t/.6);n.position.set(.14,-.62+r*.32,-.46),n.rotation.set(0,0,(1-r)*1.2)}}n.position.set(a,o,s),n.rotation.set(c,-this.aim.x*.12,l)}render(e){e.clearDepth(),e.render(this.scene,this.camera)}},tw=1.62,nw=5.6,rw=3.1,iw=2.3,aw=[2,1.25,1,.7],ow=1/28,sw=1.45,cw={sheet:`Nothing to hang out here. Wrong job, chief.`,impact:`No sheets to screw. Brrrt anyway.`,paint:`Nothing to paint on this one. Tragic.`,tile:`No tile on this job. The fish are safe.`,cabinet:`Outdoor kitchen? Not in this budget.`,carpentry:`Nothing to frame in here. Try a deck job.`},lw=(e,t)=>(e===`teamred`?1.1:1)+t.tool,uw=class{canvas;screen=`title`;cameraMode=`first`;camera=new dm(70,1,.05,90);session=null;inspection=null;save=function(){try{return nx(localStorage.getItem(S8))}catch{return tx()}}();receipt=null;labOpen=!1;roll=Math.random;hud;renderer;sfx=new bx;controls;stage;view;env;raycaster=new ah;camBlend=0;held=!1;autoYaw=0;kick=0;battery=1;chirpT=6;stepDist=0;walk=0;lastT=0;stats=null;statsT=0;denyT=0;quality=0;slowT=0;frameNo=0;taskDone=new Set;constructor(e,t){this.canvas=e,this.renderer=new ay({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=7,this.renderer.toneMappingExposure=.92,this.renderer.autoClear=!1;let n=new fg(this.renderer),r=new u8;this.env=n.fromScene(r,.04).texture,r.dispose(),n.dispose(),this.stage=new xC(this.env),this.view=new ew(this.env),this.sfx.muted=this.save.muted,this.controls=new r5(e,{touchWantsTool:(e,t)=>this.touchWantsTool(e,t),look:(e,t)=>this.look(e,t),key:e=>this.key(e),cycleTool:e=>this.cycleTool(e),touchDetected:()=>this.enableTouch(),lockChanged:e=>{document.body.classList.toggle(`locked`,e),e&&this.hud.toast(`Mouse locked. Press L or Esc to let go.`,`info`)}}),this.hud=new yx(t,{startJob:e=>this.startJob(e),buy:e=>this.buy(e),setCharacter:e=>this.setCharacter(e),selectTool:e=>this.selectTool(e),tapTool:e=>this.tapTool(e),secondary:()=>this.secondary(),setPaint:e=>{this.session?.level.paint?.setColor(e),this.sfx.click()},toggleCamera:()=>this.setCameraMode(this.cameraMode===`first`?`third`:`first`),toggleMute:()=>this.toggleMute(),setAutoTurn:e=>this.setAutoTurn(e),callLandlord:()=>this.callLandlord(),openLab:()=>this.openLab(),closeLab:()=>this.closeLab(),setSim:(e,t)=>this.setSim(e,t),setAllSim:e=>this.setAllSim(e),replaceBroken:()=>this.replaceBroken(),nextDay:()=>this.startNextDay(),quit:()=>this.toHub(),toHub:()=>this.toHub(),replay:()=>this.session&&this.startJob(this.session.job.id),swapBattery:()=>this.swapBattery(),use:e=>{this.enableTouch(),this.controls.setUse(e)},stick:(e,t)=>{this.controls.stick.x=e,this.controls.stick.y=t}}),this.hud.setMuted(this.save.muted),window.matchMedia(`(pointer: coarse)`).matches&&this.enableTouch(),window.addEventListener(`pointerdown`,e=>{this.sfx.unlock(),e.pointerType===`touch`&&this.enableTouch()},{capture:!0}),window.addEventListener(`keydown`,()=>this.sfx.unlock(),{capture:!0}),window.addEventListener(`keydown`,e=>{!this.labOpen||e.code!==`Escape`&&e.code!==`KeyT`||(e.stopImmediatePropagation(),this.closeLab())},{capture:!0}),window.addEventListener(`resize`,()=>this.resize()),this.resize(),this.stage.setCharacter(T8(this.save)),this.toHub()}start(){this.lastT=performance.now(),this.renderer.setAnimationLoop(e=>this.frame(e))}enableTouch(){document.body.classList.contains(`touch`)||(document.body.classList.add(`touch`),this.controls.centerAim=!0)}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,aw[this.quality])),this.renderer.setSize(e,t,!1);let n=e/t;this.camera.aspect=n,this.camera.fov=n<.8?84:n<1.2?76:68,this.camera.updateProjectionMatrix(),this.view.setAspect(n)}toHub(){this.closeLab(),this.session&&this.simConfig.workdayClock&&rx(this.save),this.endSession(),this.screen=`title`,this.stage.setMode(`title`),this.renderTitle(),this.hud.show(`title`)}endSession(){this.controls.enabled=!1,this.controls.exitLock(),this.controls.reset(),this.controls.drain(),this.held=!1,this.sfx.silenceLoops();let e=this.session;if(this.session=null,e){e.scene.traverse(e=>{(e instanceof R||e instanceof Cl)&&e.geometry.dispose(),e instanceof il&&e.dispose()});for(let t of e.level.paint?.surfaces??[]){t.mesh.material.map?.dispose(),t.mesh.material.dispose();for(let e of t.trims)e.texture?.dispose()}e.level.sun.dispose()}}startJob(e){this.closeLab(),this.endSession();let t=this.simConfig.workdayClock&&bb(this.workday);t&&(this.save={...this.save,workday:Sb(this.workday)});let n=new _b(this.simConfig),r=function(e){let t=_6.find(t=>t.id===e);if(!t)throw Error(`Unknown job: ${e}`);return t}(e),i=new ea;i.environment=this.env,i.environmentIntensity=.35;let a=new R(new vf(60,32,16),new rc({map:H(`sky`),side:1,toneMapped:!1}));i.add(a);let o=new h4,s=new o5(o);i.add(s.group);let c=new Set,l=m4(r.start.x,r.start.z),u=T8(this.save),d=gu(this.save.upgrades),f=new bC({scene:i,sfx:this.sfx,fx:s,collision:o,solids:c,upgrades:new Set(this.save.upgrades),toolSpeed:lw(u,d),toast:(e,t)=>this.hud.toast(e,t),earn:(e,t)=>this.earn(e,t),kick:(e=1)=>this.kick=Math.max(this.kick,e),drain:e=>{this.cordless()&&(this.battery=Math.max(0,this.battery-e*(1-d.battery)))},playerPos:()=>new I(l.x,l.y+1,l.z),sim:n},r,{onPaintColor:e=>{this.view.setPaint(e);let t=this.session;t?.hipster.setTool(`paint`).setTint(e),t&&t.tool!==`paint`&&t.hipster.setTool(y8(t.tool,t.hands))},movePlayerClear:()=>{let e=f.deckSpec.deck;l.x>e.minX-.3&&l.x<e.maxX+.3&&l.z<e.maxZ+.3&&l.y<e.height-.3&&(l.z=e.maxZ+.6,this.hud.toast(`Almost framed yourself in there!`,`info`))}}),p=new g5(u);this.view.setCharacter(u),i.add(p.group),this.session={job:r,scene:i,collision:o,fx:s,level:f,solids:c,body:l,hipster:p,character:u,perks:d,sim:n,hands:function(e){let t=e=>({...e,locked:!1});return{sheet:t(e.sheet??{mode:`drywall`,done:0}),carpentry:t(e.carpentry??{mode:`driver`,done:0})}}({sheet:f.trades.sheet?.handStep?.(),carpentry:f.trades.carpentry?.handStep?.()}),yaw:r.start.yaw,pitch:-.06,hustle:0,elapsed:0,started:!1,tool:`demo`,marker:this.buildMarker(i)},this.view.setPaint(`#e8dcc4`),this.battery=1,this.kick=0,this.stats=null,this.taskDone.clear(),this.inspection=this.receipt=null,this.camBlend=+(this.cameraMode===`third`),this.selectTool(`demo`,!0),this.screen=`playing`,this.hud.startJob(r),this.hud.show(`playing`),this.controls.enabled=!0,this.updateCamera(0),this.hud.toast(r.id===`deck`?`Demo day! Smash those rotten steps.`:r.exterior?`Demo day! Rip out the rotten stuff first.`:`Demo day! Smash anything rotten.`,`info`),t&&this.hud.toast(`Day ${this.workday.day}, 8:00 AM. Coffee’s still hot.`,`info`),u===`teamred`&&this.hud.toast(`Team Red on site. PACK-STACK unloaded. Nobody touch the tape measure.`,`info`)}buildMarker(e){let t=new L,n=new rc({color:`#b5f500`,depthTest:!1,transparent:!0,opacity:.95,toneMapped:!1}),r=new R(new ou(.055,.11,4),n);r.rotation.x=Math.PI;let i=new R(new ou(.075,.15,4),new rc({color:`#16181a`,depthTest:!1,transparent:!0,opacity:.8}));return i.rotation.x=Math.PI,i.renderOrder=20,r.renderOrder=21,t.add(i,r),t.visible=!1,e.add(t),t}callLandlord(){let e=this.session;if(!e||this.screen!==`playing`)return;this.closeLab(),this.flushInput();let t=e.level.stats(),n=function(e){let{job:t,stats:n,elapsedSeconds:r,hustleCash:i,upgrades:a}=e,o=e.apparentProgress??S6(t,n),s=E6({stats:n,hasDeck:i6(t)}),c=function(e,t,n,r){return r<50?`GOT PAID ANYHOW!`:i6(e)&&!t.carpentry.railingPlaced?`STAIRCASE TO ER`:n>=60?`OSHA VIOLATION`:n>=35?`CAULK & PRAY`:n>=12?`CERTIFIED LANDLORD SPECIAL`:r>=95?`CERTIFIED CRAFTSMAN`:`GOT PAID ANYHOW!`}(t,n,s,o),l=Math.round(t.base*o/100),u=[{label:`Labor (${o}% done, allegedly)`,amount:l}];if(i>0&&u.push({label:eb,amount:Math.round(i)}),o>=80){let e=Math.min(1,Math.max(0,(t.parSeconds-r)/(t.parSeconds/2))),n=Math.round(t.base*.3*e);n>0&&u.push({label:`Speed bonus`,amount:n})}s<12&&o>=95?u.push({label:`Craftsmanship bonus`,amount:Math.round(t.base*.2)}):s>=12&&u.push({label:`"Rustic charm" premium`,amount:Math.round(s*1.2)}),a.has(`laser`)&&u.push({label:`Laser level looks pro (+15%)`,amount:Math.round(l*.15)});let{tip:d}=gu(a);d>0&&o>=80&&u.push({label:tb,amount:d}),l<20&&u.push({label:`Showed up fee`,amount:20});let f=function(e){let t=[];e.tape.bare&&t.push(`LANDLORD SPECIAL: tape is a suggestion`),e.tile.total>0&&e.tile.placed===e.tile.total&&(e.tile.grouted<e.tile.placed?t.push(`Grout? That’s for the next tenant.`):e.tile.hazy>0&&t.push(`Haze is a finish now.`));let{fence:n}=e.carpentry;return n?.dryPours&&t.push(`Footings cure at the next rain.`),n?.gateHung&&n.gateSag>0&&t.push(`Gate works if you lift.`),t}(n),p=hu(a).length;return p&&f.push(`JUST IN CASE: ${p}/${hr.length} gadgets on site, 0 needed`),{verdict:c,quote:nb[c],shoddy:s,progress:o,lines:u,total:u.reduce((e,t)=>e+t.amount,0),badges:f}}({job:e.job,stats:t,apparentProgress:e.sim.on(`cutCorners`)?function(e,t){let n={...t,tile:{...t.tile,groutRequired:!1}},r=0,i=0;for(let t of e.tasks)r+=Math.min(1,x6(t.id,n)/(Eb[t.id]??1))*t.weight,i+=t.weight;return Math.floor(r/i*100+1e-6)}(e.job,t):void 0,elapsedSeconds:e.elapsed,hustleCash:e.hustle,upgrades:new Set(this.save.upgrades)});this.inspection=n,this.stats=t;let r=o8({run:e.sim,job:e.job,stats:t,lines:n.lines,workday:this.workday,roll:this.roll()});this.receipt=r;let i=r?.net??n.total;this.save={...this.save,bank:Math.max(0,this.save.bank+i),completed:{...this.save.completed,[e.job.id]:Math.max(this.save.completed[e.job.id]??0,i)}},r?.day&&(this.save.workday=r.day.after),rx(this.save),this.controls.enabled=!1,this.controls.exitLock(),this.controls.reset(),this.controls.drain(),this.trade()?.release?.(),this.held=!1,this.sfx.silenceLoops(),this.screen=`payout`,this.stage.setMode(`payout`),this.hud.renderPayout(n,e.job,this.save.bank,()=>{this.sfx.stamp(),window.setTimeout(()=>this.sfx.register(),450)},r),this.hud.show(`payout`)}buy(e){let t=function(e,t){let n=y6.find(e=>e.id===t);if(!n||e.upgrades.includes(t)||e.bank<n.price)return null;let r={...e,bank:e.bank-n.price,upgrades:[...e.upgrades,t]};return t===`teamred`&&(r.character=`teamred`),r}(this.save,e);if(!t)return this.sfx.denied();this.save=t,rx(t),this.sfx.register(),this.stage.setCharacter(T8(t)),this.renderTitle(),this.hud.toast(e===`teamred`?`Team Red unlocked! Welcome to the crew. Lime is for lawns.`:hr.some(t=>t.id===e)?`Bought it. Just in case.`:`Bought it. Tax write-off.`,`good`)}setCharacter(e){let t=function(e,t){return t===`teamred`&&!E8(e)?e:{...e,character:t}}(this.save,e);if(t.character===this.save.character)return this.sfx.denied();this.save=t,rx(t),this.sfx.click(),this.stage.setCharacter(T8(t)),this.renderTitle()}toggleMute(){this.save={...this.save,muted:!this.save.muted},this.sfx.muted=this.save.muted,rx(this.save),this.hud.setMuted(this.save.muted),this.screen===`title`&&this.renderTitle()}renderTitle(){this.hud.renderTitle(this.save,ex(this.save,document.body.classList.contains(`touch`)))}get simConfig(){return this.save.simLab??ab}get workday(){return this.save.workday??yb()}openLab(){this.labOpen||this.screen===`payout`||(this.screen===`playing`&&(this.flushInput(),this.trade()?.release?.(),this.held=!1,this.controls.enabled=!1,this.controls.exitLock(),this.controls.reset(),this.controls.drain(),this.sfx.silenceLoops()),this.labOpen=!0,this.sfx.click(),this.hud.showLab(this.simConfig,this.screen===`playing`))}closeLab(){this.labOpen&&(this.labOpen=!1,this.hud.hideLab(),this.screen===`playing`&&(this.controls.enabled=!0))}setSim(e,t){this.applySim(((e,t,n)=>({...e,[t]:n}))(this.simConfig,e,t))}setAllSim(e){if(this.applySim((e=>ib(e))(e)),!e){let{workday:e,...t}=this.save;this.save=t,rx(this.save)}}applySim(e){let{simLab:t,...n}=this.save;this.save=sb(e)?{...n,simLab:e}:n,rx(this.save),this.sfx.click(),this.session&&(this.session.sim.config=e,this.screen===`playing`&&this.updateTasks()),this.labOpen&&this.hud.showLab(e,this.screen===`playing`),this.screen===`title`&&this.renderTitle()}replaceBroken(){let e=this.session;if(!e||this.screen!==`playing`||!e.sim.on(`destructibleEverything`))return;this.flushInput();let t=e.level.fixtures.nearestBroken(e.body);t&&e.level.fixtures.replace(t.id)&&this.updateTasks()}startNextDay(){this.save={...this.save,workday:Sb(this.workday)},rx(this.save),this.toHub()}advanceClock(e,t){if(!e.started||!e.sim.on(`workdayClock`))return;let n=t*(e=>270/e)(e.job.parSeconds),r=this.workday,i=((e,t)=>({...e,minute:Math.min(vb,e.minute+Math.max(0,t))}))(r,n);e.sim.minutes+=i.minute-r.minute,this.save.workday=i,bb(i)&&!bb(r)&&this.hud.toast(`5:00 PM. Everybody else went home. You’re on overtime.`,`info`)}setAutoTurn(e){this.save={...this.save,autoTurn:e},rx(this.save),this.sfx.click(),this.renderTitle()}key(e){let t=/^(?:Digit|Numpad)([1-8])$/.exec(e);t?this.tapTool(s8[Number(t[1])-1].id):e===`KeyR`?this.secondary():e===`KeyV`?this.setCameraMode(this.cameraMode===`first`?`third`:`first`):e===`KeyB`?this.swapBattery():e===`KeyM`?this.toggleMute():e===`KeyT`?this.openLab():e===`KeyF`?this.replaceBroken():e===`Tab`&&this.hud.toggleClipboard()}trade(){return this.session?.level.trades[this.session.tool]}selectTool(e,t=!1){let n=this.session;n&&(this.flushInput(),e!==n.tool&&(this.trade()?.release?.(),this.trade()?.hover(null),this.held=!1),n.tool=e,this.equip(),t||this.sfx.click())}equip(){let e=this.session,t=y8(e.tool,e.hands);this.view.setTool(t);let n=e.hipster.setTool(t);n.setBattery(this.battery),e.tool===`paint`&&e.level.paint&&n.setTint(e.level.paint.color.hex)}tapTool(e){let t=this.session;if(!t||e!==t.tool||!_8(e))return this.selectTool(e);this.flushInput(),t.hands[e]=function(e,t){let n=p8[e];return{...t,mode:n[(n.indexOf(t.mode)+1)%n.length],locked:!0}}(e,t.hands[e]),this.equip(),this.sfx.click()}followSteps(){let e=this.session;for(let t of f8){let n=e.level.trades[t]?.handStep?.();if(!n)continue;let r=e.hands[t];e.hands[t]=v8(r,n),t===e.tool&&e.hands[t].mode!==r.mode&&this.equip()}}cordless(){let e=this.session,t=y8(e.tool,e.hands);return s8.find(e=>e.id===t)?.cordless??!1}cycleTool(e){if(!this.session)return;let t=s8.findIndex(e=>e.id===this.session.tool);this.selectTool(s8[(t+e+s8.length)%s8.length].id)}secondary(){this.flushInput();let e=this.trade();e?.secondary&&(e.secondary(),this.sfx.click())}setCameraMode(e){this.cameraMode=e,this.sfx.click()}swapBattery(){this.session&&(this.battery=1,this.view.slapSwap(),this.sfx.slapSwap(),this.hud.toast(this.session?.character===`teamred`?`Fresh RED-18 slammed in. *SLAP* FUEL-ISH!`:`Fresh RYO-BRO in. *slap*`,`good`))}earn(e,t){if(!this.session||(this.session.hustle+=e,!t))return;let n=this.project(t.x,t.y,t.z);n.visible&&this.hud.pop(`+$${e}`,n.x,n.y)}look(e,t){let n=this.session;n&&(n.yaw-=e,n.pitch=yn.clamp(n.pitch-t,-1.45,sw))}aimAt(e,t){let n=this.session,r=new F(e/this.canvas.clientWidth*2-1,-(t/this.canvas.clientHeight)*2+1);this.raycaster.setFromCamera(r,this.camera),this.raycaster.far=30;let i=this.raycaster.intersectObjects([...n.solids],!0)[0]??null,a=new I(0,0,1);return i?.face&&(a.copy(i.face.normal).transformDirection(i.object.matrixWorld),a.dot(this.raycaster.ray.direction)>0&&a.negate()),{ray:this.raycaster.ray.clone(),hit:i,normal:a}}inReach(e){let t=this.session;return t.tool===`carpentry`||!!e.hit&&e.hit.point.distanceTo(new I(t.body.x,t.body.y+tw,t.body.z))<=nw+t.perks.reach}touchWantsTool(e,t){let n=this.trade();if(!n)return!1;let r=this.aimAt(e,t);return this.inReach(r)&&n.wants(r)}pressTool(e){let t=this.session;if(t.started=!0,this.inReach(e)&&t.level.poke(e,t.tool===`demo`))return;let n=this.trade();n?(this.cordless()&&this.battery<=.02&&this.swapBattery(),this.inReach(e)?n.press(e):(this.kick=Math.max(this.kick,.5),this.denyT<=0&&this.hud.toast(t.character===`teamred`?`Too far. Even Team Red arms have limits.`:`Too far. Those arms are artisanal, not long.`,`info`),this.denyT=1.5)):(this.kick=.6,this.sfx.denied(),this.hud.toast(cw[t.tool]??`Not on this job.`,`info`))}flushInput(){if(this.screen===`playing`&&this.session)for(let e of this.controls.drain()){if(e.type===`up`){this.held&&this.trade()?.release?.(),this.held=!1;continue}let t={...this.aimAt(e.x,e.y),t:e.t/1e3,touch:e.touch};e.type===`down`?(this.held=!0,this.pressTool(t)):this.held&&this.inReach(t)&&this.trade()?.drag?.(t)}}processInput(e){let t=this.session;this.flushInput();let n=this.controls.aimPoint(),r=this.aimAt(n.x,n.y),i=this.inReach(r);this.held&&i&&this.trade()?.hold?.(r,e*lw(t.character,t.perks));for(let[e,n]of Object.entries(t.level.trades))e!==t.tool&&n.hover(null);this.trade()?.hover(r),this.canvas.classList.toggle(`can-use`,i&&!!this.trade()?.wants(r))}movePlayer(e){let t=this.session;t.yaw+=this.controls.turn()*iw*e;let n=ex(this.save,document.body.classList.contains(`touch`))&&!this.controls.busy;this.autoYaw=function(e,t,n,r){if(!r)return 0;let i=Math.max(0,Math.abs(t)-n5)/.8;return e+(-Math.sign(t)*i*t5-e)*(1-Math.exp(-n*5))}(this.autoYaw,this.controls.stick.x,e,n),t.yaw+=this.autoYaw*e;let r=this.controls.movement(),i=rw*(1+(this.save.upgrades.includes(`latte`)?.3:0)+t.perks.walk),a=Math.sin(t.yaw),o=Math.cos(t.yaw),s=(r.x*o-r.y*a)*i*e,c=(-r.x*a-r.y*o)*i*e;this.controls.jumpQueued&&(this.controls.jumpQueued=!1,t.collision.jump(t.body)&&this.sfx.jump());let{x:l,z:u}=t.body,d=t.collision.move(t.body,s,c,e),f=Math.hypot(t.body.x-l,t.body.z-u);f>0&&(t.started=!0),this.walk+=((t.body.onGround?Math.min(1,f/Math.max(e,.001)/rw):0)-this.walk)*Math.min(1,e*10),this.stepDist+=f,this.stepDist>.75&&t.body.onGround&&(this.stepDist=0,this.sfx.step(t.level.outdoors(t.body.z))),d.stumbled?(this.sfx.oof(),this.hud.toast(`Watch that first step! (There isn’t one.)`,`shoddy`)):d.landed&&this.sfx.step(!0)}camDir=new I;updateCamera(e){let t=this.session,n=+(this.cameraMode===`third`);this.camBlend+=(n-this.camBlend)*(e>0?1-Math.exp(-e*9):1),Math.abs(n-this.camBlend)<.004&&(this.camBlend=n);let r=this.camBlend,i=this.camera;if(i.rotation.set(t.pitch,t.yaw,0,`YXZ`),i.position.set(t.body.x,t.body.y+tw,t.body.z),r>0){let e=i.aspect<.8;this.camDir.set((e?.4:.85)*r,.22*r,2.5*r).applyQuaternion(i.quaternion),this.camDir.y+=.12*r;let n=this.camDir.length();this.raycaster.set(i.position,this.camDir.clone().normalize()),this.raycaster.far=n+.2;let a=this.raycaster.intersectObjects([...t.solids],!0)[0],o=a?Math.max(.25,a.distance-.2):n;i.position.addScaledVector(this.camDir,o/n),i.position.y=Math.max(.15,i.position.y)}i.updateMatrixWorld()}animatePlayer(e){let t=this.session,n=t.level.drywall?.driving||t.level.cabinets?.drilling,r=this.held||!!n;this.kick=Math.max(0,this.kick-e*5);let i=t.hipster;i.group.visible=this.camBlend>.25,i.group.position.set(t.body.x,t.body.y,t.body.z),i.group.rotation.y=t.yaw,i.update({dt:e,pose:`play`,walk:this.walk,kick:this.kick,using:r,pitch:t.pitch,airborne:!t.body.onGround});let a=this.controls.aimPoint(),o=a.x/this.canvas.clientWidth*2-1,s=-(a.y/this.canvas.clientHeight*2-1);this.view.setBattery(this.battery),this.view.update(e,{walk:this.walk,kick:this.kick,using:r,aimX:o,aimY:s})}updateBattery(e){!this.cordless()||this.battery>.15||(this.chirpT-=e,this.chirpT>0||(this.chirpT=7,this.sfx.chirp(),this.hud.toast(this.session?.character===`teamred`?`*chirp* RED-18 is dying — tap the battery or press B`:`*chirp* RYO-BRO’s dying — tap the battery or press B`,`info`)))}updateGuidance(){let e=this.session,t=a8(C6(e.job,this.stats),this.stats),n=t?.id===`tile`&&t.tool!==`tile`,r=t?n?e.level.tile.blockedSlots:e.level.trades[t.tool]?.targets():void 0,{marker:i,body:a}=e;if(!r?.length)return i.visible=!1,null;let o=r.reduce((e,t)=>Math.hypot(t.x-a.x,t.z-a.z)<Math.hypot(e.x-a.x,e.z-a.z)-.05?t:e);i.visible=t.tool===e.tool||Math.hypot(o.x-a.x,o.z-a.z)>2,i.position.set(o.x,o.y+.2+Math.sin(performance.now()*.005)*.03,o.z),i.rotation.y+=.03,i.scale.setScalar(yn.clamp(this.camera.position.distanceTo(i.position)*.35,.6,2.2));let s=Math.atan2(-(o.x-a.x),-(o.z-a.z));return Math.atan2(Math.sin(e.yaw-s),Math.cos(e.yaw-s))}updateTasks(){let e=this.session;this.stats=e.level.stats();for(let t of e.job.tasks)this.taskDone.has(t.id)||C6({...e.job,tasks:[t]},this.stats)||(this.taskDone.add(t.id),this.sfx.taskDone(),this.hud.toast(e.character===`teamred`?`✓ ${t.label} — Team Red approved.`:`✓ ${t.label} — good enough for government work.`,`good`),this.earn(15))}adaptQuality(e){this.frameNo++;let{shadowMap:t}=this.renderer;t.autoUpdate=this.quality<2,this.quality>=2&&this.frameNo%4==0&&(t.needsUpdate=!0),this.slowT=e>ow?this.slowT+e:Math.max(0,this.slowT-e*2),this.slowT<1.5||this.quality>=aw.length-1||(this.slowT=0,this.quality++,this.resize())}frame(e){let t=Math.min(.25,Math.max(0,(e-this.lastT)/1e3));this.lastT=e,this.adaptQuality(t),this.renderer.clear();let n=this.session;if(this.screen===`playing`&&n&&this.labOpen)this.renderer.render(n.scene,this.camera);else if(this.screen===`playing`&&n){n.started&&(n.elapsed+=t),this.advanceClock(n,t),this.denyT-=t,this.movePlayer(t),this.updateCamera(t),this.processInput(t),n.level.update(t),this.followSteps();for(let e=t;e>0;e-=.033)n.fx.update(Math.min(e,.033));this.statsT-=t,(!this.stats||this.statsT<=0)&&(this.statsT=.15,this.updateTasks()),this.updateBattery(t),this.animatePlayer(t);let e=this.updateGuidance();this.renderer.render(n.scene,this.camera),this.camBlend<.12&&this.view.render(this.renderer),this.updateHud(e)}else this.stage.update(t,window.innerWidth,window.innerHeight),this.renderer.render(this.stage.scene,this.stage.camera)}updateHud(e){let t=this.session,n=this.stats,r=t.level.paint;this.hud.update({bank:this.save.bank,hustle:t.hustle,progress:S6(t.job,n),shoddy:E6({stats:n,hasDeck:i6(t.job)}),stats:n,task:a8(C6(t.job,n),n),tool:t.tool,bearing:e,modeLabel:this.trade()?.modeLabel?.()??null,pillLabel:this.trade()?.secondary?this.trade().pillLabel?.()??this.trade().modeLabel?.()??null:null,colorIndex:r?.colorIndex??0,paintLoad:r?r.load/r.capacity:1,battery:this.battery,cordless:this.cordless(),hands:t.hands,handLabel:b8(t.tool,t.hands),third:this.cameraMode===`third`,sim:this.simView(t,n)})}simView(e,t){let{sim:n}=e;if(!sb(n.config))return null;let r=n.on(`cutCorners`)?n8(e.job,t):null,i=n.on(`destructibleEverything`)?e.level.fixtures.nearestBroken(e.body):null;return{supplies:n.on(`supplyCosts`)?n.cost:null,workday:n.on(`workdayClock`)?this.workday:null,risk:r&&{pct:r8(r),cuts:r.length},replace:i&&pb[i.kind]}}project(e,t,n){let r=new I(e,t,n).project(this.camera);return{x:(r.x+1)/2*this.canvas.clientWidth,y:(1-r.y)/2*this.canvas.clientHeight,visible:r.z<1&&Math.abs(r.x)<=1&&Math.abs(r.y)<=1}}snapCamera(){this.session&&this.updateCamera(0)}},dw=document.querySelector(`#game`),fw=document.querySelector(`#ui`);try{let e=new uw(dw,fw);window.__GOT_PAID_DEBUG__=l8(e),e.start()}catch(e){console.error(e),fw.innerHTML=`<div class="fatal"><h1>GOT PAID</h1><p>This game needs WebGL 2. Turn on hardware acceleration or try another browser.</p></div>`}