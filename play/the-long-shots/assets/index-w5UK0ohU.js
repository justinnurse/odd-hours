const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./dontwait-BXXYe5zV.js","./kit-csDmpRT-.js","./_opening-Dc6f2evh.js","./road-CxppAM72.js","./ui-CH6Ag599.js","./music-C9dOqQxW.js"])))=>i.map(i=>d[i]);
var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n,r={},i={music:.8,effects:.8,voices:.8},a=[`music`,`effects`,`voices`];function o(){if(!n){n=new(window.AudioContext||window.webkitAudioContext)({sampleRate:48e3,latencyHint:`interactive`});for(let e of a)r[e]=n.createGain(),r[e].gain.value=i[e]*c;let e=n.createDynamicsCompressor(),t=n.createGain();e.threshold.value=-7,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.12,t.gain.value=10**-.19949999999999996,r.music.connect(n.destination),r.voices.connect(e),r.effects.connect(e).connect(t).connect(n.destination)}return n}var s=(e=`effects`)=>(o(),r[e]),c=1,l=!1,u=(e=.02)=>{if(n)for(let t of a)r[t].gain.setTargetAtTime(t===`effects`&&l?0:i[t]*c,n.currentTime,e)},d=e=>{l=e,u(.03)};function f(e=1){c=e,u(.25)}var p=new Map;async function m(e){return p.has(e)||p.set(e,fetch(e).then(t=>{if(!t.ok)throw Error(`No sound at `+e);return t.arrayBuffer()}).then(e=>o().decodeAudioData(e))),p.get(e)}function h(e){for(let t of p.keys())t.startsWith(e)&&p.delete(t)}var g=()=>{let e=parseFloat(localStorage.getItem(`gm_offset`));return Number.isFinite(e)?e:0};async function _(e,{base:t=`./`}={}){let n=o(),i=await m(`${t}songs/${e.id}/mix.m4a`),a=n.createGain();a.connect(r.music);let s=null,c=0,l=0,u=[],f=-1e9,p=g(),h=e.spb<.4?2*e.spb:e.spb,_=()=>{};function v(){if(s&&(u.push(n.currentTime-(n.outputLatency||n.baseLatency||0)-performance.now()/1e3),u.length>240&&u.shift(),u.n=(u.n??0)+1,u.length<60||u.n%8==0)){let e=[...u].sort((e,t)=>e-t);l=e[e.length>>1]}}let y={pulse:h,get playing(){return!!s},duration:i.duration,async begin(e=0,t=0){let r=t?Math.max(1.2,t*h):.3;n.state!==`running`&&await n.resume(),y.cut(),p=g(),d(!0),c=n.currentTime+.12+r-e,s=n.createBufferSource(),s.buffer=i,s.connect(a);let o=c+e;a.gain.cancelScheduledValues(0),e>.5?(a.gain.setValueAtTime(0,n.currentTime),a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(1,o+.5)):a.gain.setValueAtTime(1,n.currentTime),s.start(o,e),u=[],f=-1e9;for(let t=0;t<100&&!(n.currentTime>c+e-r);t++)v(),await new Promise(e=>setTimeout(e,10))},nudge(e){p+=e},get lag(){return p},sample:v,at(e){return e/1e3+l-c-p},now(e=performance.now()){let t=y.at(e);return f=t>f||f-t>.08?t:f},waiting:!1,wait:_,go:_,drop:_,join:_,muffle:_,clear:_,volume:_,fadeAt:_,cutOnly(){y.cut()},cut(){if(s){try{s.stop()}catch{}s.disconnect(),s=null}d(!1)},end(){y.cut(),a.disconnect()}};return y}var v={dontwait:[[.6,`NICE! HIT EVERY BAR. HOLD LONG ONES.`,4.6,20,!0],[111.5,`EVERY HIT IS A PUSH.`,4.4],[151.9,`NOPE. SMASH IT!`,4,44]],secondfav:[[14.1,`JUNE IS CALLING. HOLD {0}, PLAY THE REST.`,4.6],[173.9,`JUNE AGAIN. TAP {0}.`,4]],hatesher:[[48.4,`YOUR BET: THE LAST ONE YOU HOLD.`,4.6],[105.6,`BEX KICKS NOTES. FOLLOW THEM.`,4.6]],allwegot:[[115.9,`LIGHTS OUT. KEEP THE BEAT, ANY KEY.`,4.8]],weird:[[5.1,`HOLD {0}. DON'T WAKE WES.`,4],[9.4,`KEEP {0} DOWN. PLAY THE REST.`,4],[35.4,`{0} FELL ASLEEP. TAP IT AWAKE.`,4.4],[124.4,`SHH. WAIT FOR HER HAND. THEN {0}.`,5.4],[154.8,`LAST ONE. HOLD {0}, THEN LET GO.`,4.2]],hangout:[[12.8,`MO'S LANE IS EMPTY. PRESS {3} ANYWAY.`,4.6],[134.7,`YOUR KNOCKS ROLL BACK. HIT {3}.`,4.6],[147.6,`HE IS BACK. HOLD {3}.`,4.4]],couldntcare:[[38.8,`THAT'S BEX. DON'T TOUCH.`,4.4]],nothingtodo:[[16.6,`PLAY WHAT YOU LIKE. OR NOTHING.`,4.6,60],[32.9,`UPSIDE DOWN. SAME KEYS.`,4.4,60],[96.2,`NOTHING COUNTS AGAIN. STRIKE A POSE.`,4.4,60]],potential:[[57,`IT PLAYS ITSELF NOW. TAKE A BREAK.`,4.6,60],[111.5,`TAKE YOUR HANDS AWAY.`,4.4,60],[127.4,`YOUR TURN. {2}!`,4]],lastweekend:[[140.8,`NO NOTES. ANY KEY. YOU KNOW THIS ONE.`,4.8],[164.2,`HOLD ALL FOUR.`,4,60]]},y,b,x,S,C,w,T=1e3,E=1001,D=1002,O=1003,k=1004,A=1005,j=1006,M=1007,N=1008,P=1009,F=1010,ee=1011,te=1012,I=1013,L=1014,ne=1015,R=1016,re=1017,ie=1018,ae=1020,oe=35902,z=35899,se=1021,ce=1022,le=1023,ue=1026,de=1027,fe=1028,pe=1029,me=1030,he=1031,ge=1033,_e=33776,ve=33777,ye=33778,be=33779,xe=35840,Se=35841,Ce=35842,we=35843,Te=36196,Ee=37492,et=37496,tt=37488,nt=37489,B=37490,rt=37491,it=37808,at=37809,V=37810,ot=37811,H=37812,st=37813,ct=37814,lt=37815,ut=37816,dt=37817,ft=37818,pt=37819,mt=37820,ht=37821,gt=36492,_t=36494,vt=36495,yt=36283,bt=36284,xt=36285,St=36286,Ct=2300,wt=2301,Tt=2302,Et=2303,en=2400,tn=2401,nn=2402,rn=3200,an=`srgb`,on=`srgb-linear`,sn=`linear`,cn=`srgb`,ln=7680,un=35044,dn=35048,fn=2e3;function pn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function mn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function hn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function gn(){let e=hn(`canvas`);return e.style.display=`block`,e}var _n={};function vn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function yn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=yn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=yn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bn(...e){let t=e.join(` `);t in _n||(_n[t]=!0,U(...e))}function xn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Sn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tn=Math.PI/180,En=180/Math.PI;function er(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wn[e&255]+wn[e>>8&255]+wn[e>>16&255]+wn[e>>24&255]+`-`+wn[t&255]+wn[t>>8&255]+`-`+wn[t>>16&15|64]+wn[t>>24&255]+`-`+wn[n&63|128]+wn[n>>8&255]+`-`+wn[n>>16&255]+wn[n>>24&255]+wn[r&255]+wn[r>>8&255]+wn[r>>16&255]+wn[r>>24&255]).toLowerCase()}function tr(e,t,n){return Math.max(t,Math.min(n,e))}function nr(e,t){return(e%t+t)%t}function rr(e,t,n){return(1-n)*e+n*t}function ir(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ar(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function or(e,t){if(t.constructor===Float32Array)return e;let n=ar(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function sr(e,t){if(t.constructor===Float32Array)return e;let n=ar(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var cr=(class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tr(this.x,e.x,t.x),this.y=tr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tr(this.x,e,t),this.y=tr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}static#e=y=()=>(this.prototype.isVector2=!0,this)},y()),lr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=(class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tr(this.x,e.x,t.x),this.y=tr(this.y,e.y,t.y),this.z=tr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tr(this.x,e,t),this.y=tr(this.y,e,t),this.z=tr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ur.copy(this).projectOnVector(e),this.sub(ur)}reflect(e){return this.sub(ur.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}static#e=b=()=>(this.prototype.isVector3=!0,this)},b()),ur=new G,dr=new lr,K=(class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(fr.makeScale(e,t)),this}rotate(e){return bn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(fr.makeRotation(-e)),this}translate(e,t){return bn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(fr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}static#e=x=()=>(this.prototype.isMatrix3=!0,this)},x()),fr=new K,pr=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mr=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),hr=function(){let e={enabled:!0,workingColorSpace:on,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gr(e.r),e.g=gr(e.g),e.b=gr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_r(e.r),e.g=_r(e.g),e.b=_r(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?sn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[on]:{primaries:t,whitePoint:r,transfer:sn,toXYZ:pr,fromXYZ:mr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:r,transfer:cn,toXYZ:pr,fromXYZ:mr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),e}();function gr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _r(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vr,yr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vr===void 0&&(vr=hn(`canvas`)),vr.width=e.width,vr.height=e.height;let t=vr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=hn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gr(t[e]/255)*255):t[e]=gr(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},br=0,xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Sr(r[t].image)):e.push(Sr(r[t]))}else e=Sr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Sr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var Cr=0,wr=new G,Tr=class e extends Cn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=E,i=E,a=j,o=N,s=le,c=P,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=er(),this.name=``,this.source=new xr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new cr(0,0),this.repeat=new cr(1,1),this.center=new cr(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wr).x}get height(){return this.source.getSize(wr).y}get depth(){return this.source.getSize(wr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case T:e.x-=Math.floor(e.x);break;case E:e.x=e.x<0?0:1;break;case D:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case T:e.y-=Math.floor(e.y);break;case E:e.y=e.y<0?0:1;break;case D:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tr.DEFAULT_IMAGE=null,Tr.DEFAULT_MAPPING=300,Tr.DEFAULT_ANISOTROPY=1;var Er=(class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tr(this.x,e.x,t.x),this.y=tr(this.y,e.y,t.y),this.z=tr(this.z,e.z,t.z),this.w=tr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tr(this.x,e,t),this.y=tr(this.y,e,t),this.z=tr(this.z,e,t),this.w=tr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}static#e=S=()=>(this.prototype.isVector4=!0,this)},S()),ei=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:j,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Er(0,0,e,t),this.scissorTest=!1,this.viewport=new Er(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Tr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:j,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ti=class extends ei{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ni=class extends Tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=O,this.minFilter=O,this.wrapR=E,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ri=class extends Tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=O,this.minFilter=O,this.wrapR=E,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ii=(class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ai.setFromMatrixColumn(e,0).length(),i=1/ai.setFromMatrixColumn(e,1).length(),a=1/ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(si,e,ci)}lookAt(e,t,n){let r=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),li.crossVectors(n,di),li.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),li.crossVectors(n,di)),li.normalize(),ui.crossVectors(di,li),r[0]=li.x,r[4]=ui.x,r[8]=di.x,r[1]=li.y,r[5]=ui.y,r[9]=di.y,r[2]=li.z,r[6]=ui.z,r[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ai.set(r[0],r[1],r[2]).length(),o=ai.set(r[4],r[5],r[6]).length(),s=ai.set(r[8],r[9],r[10]).length();i<0&&(a=-a),oi.copy(this);let c=1/a,l=1/o,u=1/s;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=l,oi.elements[5]*=l,oi.elements[6]*=l,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=fn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=fn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}static#e=C=()=>(this.prototype.isMatrix4=!0,this)},C()),ai=new G,oi=new ii,si=new G(0,0,0),ci=new G(1,1,1),li=new G,ui=new G,di=new G,fi=new ii,pi=new lr,mi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(tr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-tr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(tr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-tr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(tr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-tr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pi.setFromEuler(this),this.setFromQuaternion(pi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER=`XYZ`;var hi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gi=0,_i=new G,vi=new lr,yi=new ii,bi=new G,xi=new G,Si=new G,Ci=new lr,wi=new G(1,0,0),Ti=new G(0,1,0),Ei=new G(0,0,1),ea={type:`added`},ta={type:`removed`},na={type:`childadded`,child:null},ra={type:`childremoved`,child:null},ia=class e extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gi++}),this.uuid=er(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new mi,r=new lr,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ii},normalMatrix:{value:new K}}),this.matrix=new ii,this.matrixWorld=new ii,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.multiply(vi),this}rotateOnWorldAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.premultiply(vi),this}rotateX(e){return this.rotateOnAxis(wi,e)}rotateY(e){return this.rotateOnAxis(Ti,e)}rotateZ(e){return this.rotateOnAxis(Ei,e)}translateOnAxis(e,t){return _i.copy(e).applyQuaternion(this.quaternion),this.position.add(_i.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wi,e)}translateY(e){return this.translateOnAxis(Ti,e)}translateZ(e){return this.translateOnAxis(Ei,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bi.copy(e):bi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(xi,bi,this.up):yi.lookAt(bi,xi,this.up),this.quaternion.setFromRotationMatrix(yi),r&&(yi.extractRotation(r.matrixWorld),vi.setFromRotationMatrix(yi),this.quaternion.premultiply(vi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ea),na.child=e,this.dispatchEvent(na),na.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ta),ra.child=e,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ea),na.child=e,this.dispatchEvent(na),na.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xi,e,Si),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xi,Ci,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ia.DEFAULT_UP=new G(0,1,0),ia.DEFAULT_MATRIX_AUTO_UPDATE=!0,ia.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var aa=class extends ia{constructor(){super(),this.isGroup=!0,this.type=`Group`}},oa={type:`move`},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new aa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new aa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new aa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oa)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new aa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ca={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},la={h:0,s:0,l:0},ua={h:0,s:0,l:0};function da(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,hr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=hr.workingColorSpace){return this.r=e,this.g=t,this.b=n,hr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=hr.workingColorSpace){if(e=nr(e,1),t=tr(t,0,1),n=tr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=da(i,r,e+1/3),this.g=da(i,r,e),this.b=da(i,r,e-1/3)}return hr.colorSpaceToWorking(this,r),this}setStyle(e,t=an){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=ca[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return hr.workingToColorSpace(fa.copy(this),e),Math.round(tr(fa.r*255,0,255))*65536+Math.round(tr(fa.g*255,0,255))*256+Math.round(tr(fa.b*255,0,255))}getHexString(e=an){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=hr.workingColorSpace){hr.workingToColorSpace(fa.copy(this),t);let n=fa.r,r=fa.g,i=fa.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=hr.workingColorSpace){return hr.workingToColorSpace(fa.copy(this),t),e.r=fa.r,e.g=fa.g,e.b=fa.b,e}getStyle(e=an){hr.workingToColorSpace(fa.copy(this),e);let t=fa.r,n=fa.g,r=fa.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(la),this.setHSL(la.h+e,la.s+t,la.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(la),e.getHSL(ua);let n=rr(la.h,ua.h,t),r=rr(la.s,ua.s,t),i=rr(la.l,ua.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fa=new q;q.NAMES=ca;var pa=class extends ia{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ma=new G,ha=new G,ga=new G,_a=new G,va=new G,ya=new G,ba=new G,xa=new G,Sa=new G,Ca=new G,wa=new Er,Ta=new Er,Ea=new Er,eo=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ma.subVectors(e,t),r.cross(ma);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ma.subVectors(r,t),ha.subVectors(n,t),ga.subVectors(e,t);let a=ma.dot(ma),o=ma.dot(ha),s=ma.dot(ga),c=ha.dot(ha),l=ha.dot(ga),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_a)!==null&&_a.x>=0&&_a.y>=0&&_a.x+_a.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_a)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_a.x),s.addScaledVector(a,_a.y),s.addScaledVector(o,_a.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return wa.setScalar(0),Ta.setScalar(0),Ea.setScalar(0),wa.fromBufferAttribute(e,t),Ta.fromBufferAttribute(e,n),Ea.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wa,i.x),a.addScaledVector(Ta,i.y),a.addScaledVector(Ea,i.z),a}static isFrontFacing(e,t,n,r){return ma.subVectors(n,t),ha.subVectors(e,t),ma.cross(ha).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ma.subVectors(this.c,this.b),ha.subVectors(this.a,this.b),ma.cross(ha).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;va.subVectors(r,n),ya.subVectors(i,n),xa.subVectors(e,n);let s=va.dot(xa),c=ya.dot(xa);if(s<=0&&c<=0)return t.copy(n);Sa.subVectors(e,r);let l=va.dot(Sa),u=ya.dot(Sa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(va,a);Ca.subVectors(e,i);let f=va.dot(Ca),p=ya.dot(Ca);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ya,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ba.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ba,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(va,a).addScaledVector(ya,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},to=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ro.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ro.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ro.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ro):ro.fromBufferAttribute(r,t),ro.applyMatrix4(e.matrixWorld),this.expandByPoint(ro);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ro),ro.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),po.subVectors(this.max,fo),ao.subVectors(e.a,fo),oo.subVectors(e.b,fo),so.subVectors(e.c,fo),co.subVectors(oo,ao),lo.subVectors(so,oo),uo.subVectors(ao,so);let t=[0,-co.z,co.y,0,-lo.z,lo.y,0,-uo.z,uo.y,co.z,0,-co.x,lo.z,0,-lo.x,uo.z,0,-uo.x,-co.y,co.x,0,-lo.y,lo.x,0,-uo.y,uo.x,0];return!go(t,ao,oo,so,po)||(t=[1,0,0,0,1,0,0,0,1],!go(t,ao,oo,so,po))?!1:(mo.crossVectors(co,lo),t=[mo.x,mo.y,mo.z],go(t,ao,oo,so,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ro).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ro).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(no[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),no[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),no[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),no[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),no[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),no[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),no[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),no[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(no)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},no=[new G,new G,new G,new G,new G,new G,new G,new G],ro=new G,io=new to,ao=new G,oo=new G,so=new G,co=new G,lo=new G,uo=new G,fo=new G,po=new G,mo=new G,ho=new G;function go(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ho.fromArray(e,a);let o=i.x*Math.abs(ho.x)+i.y*Math.abs(ho.y)+i.z*Math.abs(ho.z),s=t.dot(ho),c=n.dot(ho),l=r.dot(ho);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _o=new G,vo=new cr,yo=0,bo=class extends Cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=un,this.updateRanges=[],this.gpuType=ne,this.version=0,this._normalizationScale=e===void 0?void 0:ar(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix4(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyNormalMatrix(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.transformDirection(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?or(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?sr(e,this.array):Math.round(e*t)}},xo=class extends bo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},So=class extends bo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Co=class extends bo{constructor(e,t,n){super(new Float32Array(e),t,n)}},wo=new to,To=new G,Eo=new G,es=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(To,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(Eo)),this.expandByPoint(To.copy(e.center).sub(Eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ts=0,ns=new ii,rs=new ia,is=new G,as=new to,os=new to,ss=new G,cs=class e extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ts++}),this.uuid=er(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(pn(e)?So:xo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ns.makeRotationFromQuaternion(e),this.applyMatrix4(ns),this}rotateX(e){return ns.makeRotationX(e),this.applyMatrix4(ns),this}rotateY(e){return ns.makeRotationY(e),this.applyMatrix4(ns),this}rotateZ(e){return ns.makeRotationZ(e),this.applyMatrix4(ns),this}translate(e,t,n){return ns.makeTranslation(e,t,n),this.applyMatrix4(ns),this}scale(e,t,n){return ns.makeScale(e,t,n),this.applyMatrix4(ns),this}lookAt(e){return rs.lookAt(e),rs.updateMatrix(),this.applyMatrix4(rs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Co(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new to);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];as.setFromBufferAttribute(n),this.morphTargetsRelative?(ss.addVectors(this.boundingBox.min,as.min),this.boundingBox.expandByPoint(ss),ss.addVectors(this.boundingBox.max,as.max),this.boundingBox.expandByPoint(ss)):(this.boundingBox.expandByPoint(as.min),this.boundingBox.expandByPoint(as.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(as.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];os.setFromBufferAttribute(n),this.morphTargetsRelative?(ss.addVectors(as.min,os.min),as.expandByPoint(ss),ss.addVectors(as.max,os.max),as.expandByPoint(ss)):(as.expandByPoint(os.min),as.expandByPoint(os.max))}as.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ss.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ss));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ss.fromBufferAttribute(a,t),o&&(is.fromBufferAttribute(e,t),ss.add(is)),r=Math.max(r,n.distanceToSquared(ss))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new bo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new cr,p=new cr,m=new cr,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new bo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ss.fromBufferAttribute(e,t),ss.normalize(),e.setXYZ(t,ss.x,ss.y,ss.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new bo(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ls=new G,us=new G,ds=new K,fs=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ls.subVectors(n,t).cross(us.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ls),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ds.getNormalMatrix(e),r=this.coplanarPoint(ls).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ps=0,ms=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ps++}),this.uuid=er(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ln,this.stencilZFail=ln,this.stencilZPass=ln,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new fs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new cr().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new cr().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},hs=new G,gs=new G,_s=new G,vs=new G,ys=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gs.copy(e).add(t).multiplyScalar(.5),_s.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(gs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(_s),o=vs.dot(this.direction),s=-vs.dot(_s),c=vs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gs).addScaledVector(_s,d),f}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),r=hs.dot(hs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,I=E-F*D,L=O-P*A,ne=k-F*A,R=j-P*N,re=M-F*N,ie=R*ne-re*L,ae=te*re-I*R,oe=L*I-ne*te;if(r){if(ie<0||ae<0||oe<0)return null}else if((ie<0||ae<0||oe<0)&&(ie>0||ae>0||oe>0))return null;let z=ie+ae+oe;if(z===0)return null;let se=ee*(ie*D+ae*A+oe*N);return(z>0?se<0:se>0)?null:this.at(se/z,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bs=class extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xs=new ii,Ss=new ys,Cs=new es,ws=new G,Ts=new G,Es=new G,ec=new G,tc=new G,nc=new G,rc=new G,ic=new G,ac=class extends ia{constructor(e=new cs,t=new bs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){nc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(tc.fromBufferAttribute(s,e),a?nc.addScaledVector(tc,r):nc.addScaledVector(tc.sub(t),r))}t.add(nc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(i),Ss.copy(e.ray).recast(e.near),Cs.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Cs,ws)===null||Ss.origin.distanceToSquared(ws)>(e.far-e.near)**2)||(xs.copy(i).invert(),Ss.copy(e.ray).applyMatrix4(xs),(n.boundingBox===null||Ss.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=sc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=sc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=sc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=sc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ic.copy(s),ic.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ic);return c<n.near||c>n.far?null:{distance:c,point:ic.clone(),object:e}}function sc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ts),e.getVertexPosition(c,Es),e.getVertexPosition(l,ec);let u=oc(e,t,n,r,Ts,Es,ec,rc);if(u){let e=new G;eo.getBarycoord(rc,Ts,Es,ec,e),i&&(u.uv=eo.getInterpolatedAttribute(i,s,c,l,e,new cr)),a&&(u.uv1=eo.getInterpolatedAttribute(a,s,c,l,e,new cr)),o&&(u.normal=eo.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};eo.getNormal(Ts,Es,ec,t.normal),u.face=t,u.barycoord=e}return u}var cc=class extends Tr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=O,l=O,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lc=class extends bo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uc=new es,dc=new cr(.5,.5),fc=new G,pc=class{constructor(e=new fs,t=new fs,n=new fs,r=new fs,i=new fs,a=new fs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),uc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),uc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(uc)}intersectsSprite(e){return uc.center.set(0,0,0),uc.radius=.7071067811865476+dc.distanceTo(e.center),uc.applyMatrix4(e.matrixWorld),this.intersectsSphere(uc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fc.x=r.normal.x>0?e.max.x:e.min.x,fc.y=r.normal.y>0?e.max.y:e.min.y,fc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mc=new ii,hc=class e{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pc),n[e].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gc=class extends Tr{constructor(e,t,n,r,i=j,a=j,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let l=this;function u(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}`requestVideoFrameCallback`in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!(`requestVideoFrameCallback`in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},_c=class extends Tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vc=class extends Tr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yc=class extends Tr{constructor(e,t,n=L,r,i,a,o=O,s=O,c,l=ue,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bc=class extends yc{constructor(e,t=L,n=301,r,i,a=O,o=O,s,c=ue){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xc=class extends Tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sc=class e extends cs{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Co(c,3)),this.setAttribute(`normal`,new Co(l,3)),this.setAttribute(`uv`,new Co(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cc=class e extends cs{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Co(p,3)),this.setAttribute(`normal`,new Co(m,3)),this.setAttribute(`uv`,new Co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function wc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ec(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ec(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Tc(e){let t={};for(let n=0;n<e.length;n++){let r=wc(e[n]);for(let e in r)t[e]=r[e]}return t}function Ec(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function el(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function tl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:hr.workingColorSpace}var nl={clone:wc,merge:Tc},rl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,il=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,al=class extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rl,this.fragmentShader=il,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wc(e.uniforms),this.uniformsGroups=el(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new cr().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Er().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ii().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ol=class extends al{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},sl=class extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=rn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ll(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ul(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var dl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},fl=class extends dl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:en,endingEnd:en}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tn:i=e,o=2*t-n;break;case nn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case tn:a=e,s=2*n-t;break;case nn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},pl=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ml=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends dl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=vl(n,t,g,y,r);i[p]=gl(x,o,_,b,m)}return i}};function gl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _l(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function vl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=gl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_l(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var yl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ll(t,this.TimeBufferType),this.values=ll(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ll(e.times,Array),values:ll(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ul(e.settings)&&(n.settings={inTangents:ll(e.settings.inTangents,Array),outTangents:ll(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ct:t=this.InterpolantFactoryMethodDiscrete;break;case wt:t=this.InterpolantFactoryMethodLinear;break;case Tt:t=this.InterpolantFactoryMethodSmooth;break;case Et:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ct;case this.InterpolantFactoryMethodLinear:return wt;case this.InterpolantFactoryMethodSmooth:return Tt;case this.InterpolantFactoryMethodBezier:return Et}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ul(this.settings)&&(bl(this.settings.inTangents,e),bl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ul(this.settings)&&(xl(this.settings.inTangents,e),xl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&mn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Tt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ul(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function xl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}yl.prototype.ValueTypeName=``,yl.prototype.TimeBufferType=Float32Array,yl.prototype.ValueBufferType=Float32Array,yl.prototype.DefaultInterpolation=wt;var Sl=class extends yl{constructor(e,t,n){super(e,t,n)}};Sl.prototype.ValueTypeName=`bool`,Sl.prototype.ValueBufferType=Array,Sl.prototype.DefaultInterpolation=Ct,Sl.prototype.InterpolantFactoryMethodLinear=void 0,Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}};Cl.prototype.ValueTypeName=`color`;var wl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}};wl.prototype.ValueTypeName=`number`;var Tl=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)lr.slerpFlat(i,0,a,c-o,a,c,s);return i}},El=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};El.prototype.ValueTypeName=`quaternion`,El.prototype.InterpolantFactoryMethodSmooth=void 0;var eu=class extends yl{constructor(e,t,n){super(e,t,n)}};eu.prototype.ValueTypeName=`string`,eu.prototype.ValueBufferType=Array,eu.prototype.DefaultInterpolation=Ct,eu.prototype.InterpolantFactoryMethodLinear=void 0,eu.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}};tu.prototype.ValueTypeName=`vector`;var nu=new G,ru=new lr,iu=new G,au=class extends ia{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ii,this.projectionMatrix=new ii,this.projectionMatrixInverse=new ii,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nu,ru,iu),iu.x===1&&iu.y===1&&iu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nu,ru,iu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(nu,ru,iu),iu.x===1&&iu.y===1&&iu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nu,ru,iu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ou=new G,su=new cr,cu=new cr,lu=class extends au{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=En*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return En*2*Math.atan(Math.tan(Tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ou.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ou.x,ou.y).multiplyScalar(-e/ou.z),ou.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ou.x,ou.y).multiplyScalar(-e/ou.z)}getViewSize(e,t){return this.getViewBounds(e,su,cu),t.subVectors(cu,su)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uu=class extends au{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},du=class extends cs{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},fu=-90,pu=1,mu=class extends ia{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new lu(fu,pu,e,t);r.layers=this.layers,this.add(r);let i=new lu(fu,pu,e,t);i.layers=this.layers,this.add(i);let a=new lu(fu,pu,e,t);a.layers=this.layers,this.add(a);let o=new lu(fu,pu,e,t);o.layers=this.layers,this.add(o);let s=new lu(fu,pu,e,t);s.layers=this.layers,this.add(s);let c=new lu(fu,pu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hu=class extends lu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gu=RegExp(`[\\[\\]\\.:\\/]`,`g`),_u=`[^\\[\\]\\.:\\/]`,vu=`((?:WC+[\\/:])*)`.replace(`WC`,_u),yu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_u),bu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_u),xu=RegExp(`^`+vu+`([^\\[\\]:\\/]+)?`+yu+bu+`$`),Su=[`material`,`materials`,`bones`,`map`],Cu=class{constructor(e,t,n){let r=n||wu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(gu,``)}static parseTrackName(e){let t=xu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Su.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wu.Composite=Cu,wu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wu.prototype.GetterByBindingType=[wu.prototype._getValue_direct,wu.prototype._getValue_array,wu.prototype._getValue_arrayElement,wu.prototype._getValue_toArray],wu.prototype.SetterByBindingTypeAndVersioning=[[wu.prototype._setValue_direct,wu.prototype._setValue_direct_setNeedsUpdate,wu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wu.prototype._setValue_array,wu.prototype._setValue_array_setNeedsUpdate,wu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wu.prototype._setValue_arrayElement,wu.prototype._setValue_arrayElement_setNeedsUpdate,wu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wu.prototype._setValue_fromArray,wu.prototype._setValue_fromArray_setNeedsUpdate,wu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}static#e=w=()=>(this.prototype.isMatrix2=!0,this)},w();function Tu(e,t,n,r){let i=Eu(r);switch(n){case se:return e*t;case fe:case pe:return e*t/i.components*i.byteLength;case me:case he:return e*t*2/i.components*i.byteLength;case ce:return e*t*3/i.components*i.byteLength;case le:case ge:return e*t*4/i.components*i.byteLength;case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:case we:return Math.max(e,16)*Math.max(t,8)/4;case xe:case Ce:return Math.max(e,8)*Math.max(t,8)/2;case Te:case Ee:case tt:case nt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case et:case B:case rt:case it:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case at:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case V:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case H:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case st:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ct:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case lt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ut:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case dt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ft:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case pt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case mt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ht:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case gt:case _t:case vt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case yt:case bt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case xt:case St:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Eu(e){switch(e){case P:case F:return{byteLength:1,components:1};case te:case ee:case R:return{byteLength:2,components:1};case re:case ie:return{byteLength:2,components:4};case L:case I:case ne:return{byteLength:4,components:1};case oe:case z:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ed(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function td(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new cr(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new cr(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},nd={basic:{uniforms:Tc([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:Tc([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:Tc([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:Tc([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:Tc([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:Tc([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:Tc([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:Tc([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:Tc([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:Tc([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:Tc([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:Tc([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:Tc([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};nd.physical={uniforms:Tc([nd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new cr(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new cr},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new cr},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var rd={r:0,b:0,g:0},id=new ii,ad=new K;ad.set(-1,0,0,0,1,0,0,0,1);function od(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(rd,tl(e)),n.buffers.color.setClear(rd.r,rd.g,rd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ac(new Sc(1,1,1),new al({name:`BackgroundCubeMaterial`,uniforms:wc(nd.backgroundCube.uniforms),vertexShader:nd.backgroundCube.vertexShader,fragmentShader:nd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(id.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ad),l.material.toneMapped=hr.getTransfer(i.colorSpace)!==cn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ac(new Cc(2,2),new al({name:`BackgroundMaterial`,uniforms:wc(nd.background.uniforms),vertexShader:nd.background.vertexShader,fragmentShader:nd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=hr.getTransfer(i.colorSpace)!==cn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function sd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function cd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ld(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ud(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fs,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dd=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _c(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sc(5,5,5),i=new al({name:`CubemapFromEquirect`,uniforms:wc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ac(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=j),new mu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fd=256,pd=3,md=20,hd=256,gd=16,_d=3,vd=new G,yd=new q,bd=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mu(1,10,null),this._boxMesh=new ac(new Sc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(yd));let h=new mu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fd,ir(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?fd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xd(e,!1,!1),n=Math.log2(e)-pd;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cd(),this._integrationMaterial=wd());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gd);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_d)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hd*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Td());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function xd(e,t,n){return new dd(e,{minFilter:N,generateMipmaps:t,type:R,colorSpace:on,depthBuffer:n})}function Sd(e,t,n){return new al({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Cd(){return Sd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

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
	`)}function wd(){return Sd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gd}},`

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
	`)}function Td(){return Sd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${md}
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
	`)}function Ed(){return Sd(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ef(){return Sd(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new dd(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new bd(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new bd(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function nf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?So:xo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function af(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function of(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function sf(e,t,n){let r=new WeakMap,i=new Er;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ni(h,p,m,u);g.type=ne,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new cr(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function cf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uf(e,t,n,r,i,a){let o=new ti(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new cs;u.setAttribute(`position`,new Co([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Co([0,2,0,0,2,0],2));let d=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ac(u,d),p=new uu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ti(t,n,{type:R,depthBuffer:!1,stencilBuffer:!1}),c=new ti(t,n,{type:R,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new yc(t,n),a===!0&&(l.format=de,l.type=ae)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},hr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lf[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var df=new Tr,ff=new yc(1,1),pf=new bc(1),mf=new ni,hf=new ri,gf=new _c,_f=[],vf=[],yf=new Float32Array(16),bf=new Float32Array(9),xf=new Float32Array(4);function Sf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_f[i];if(a===void 0&&(a=new Float32Array(i),_f[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tf(e,t){let n=vf[t];n===void 0&&(n=new Int32Array(t),vf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ef(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cf(n,t))return;e.uniform2fv(this.addr,t),wf(n,t)}}function tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cf(n,t))return;e.uniform3fv(this.addr,t),wf(n,t)}}function np(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cf(n,t))return;e.uniform4fv(this.addr,t),wf(n,t)}}function rp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wf(n,t)}else{if(Cf(n,r))return;xf.set(r),e.uniformMatrix2fv(this.addr,!1,xf),wf(n,r)}}function ip(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wf(n,t)}else{if(Cf(n,r))return;bf.set(r),e.uniformMatrix3fv(this.addr,!1,bf),wf(n,r)}}function ap(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wf(n,t)}else{if(Cf(n,r))return;yf.set(r),e.uniformMatrix4fv(this.addr,!1,yf),wf(n,r)}}function op(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cf(n,t))return;e.uniform2iv(this.addr,t),wf(n,t)}}function cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cf(n,t))return;e.uniform3iv(this.addr,t),wf(n,t)}}function lp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cf(n,t))return;e.uniform4iv(this.addr,t),wf(n,t)}}function up(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cf(n,t))return;e.uniform2uiv(this.addr,t),wf(n,t)}}function fp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cf(n,t))return;e.uniform3uiv(this.addr,t),wf(n,t)}}function pp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cf(n,t))return;e.uniform4uiv(this.addr,t),wf(n,t)}}function mp(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?mp(ff):df,n.setTexture2D(t||a,i)}function gp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hf,i)}function _p(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?mp(pf):gf,n.setTextureCube(t||a,i)}function vp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mf,i)}function yp(e){switch(e){case 5126:return Ef;case 35664:return ep;case 35665:return tp;case 35666:return np;case 35674:return rp;case 35675:return ip;case 35676:return ap;case 5124:case 35670:return op;case 35667:case 35671:return sp;case 35668:case 35672:return cp;case 35669:case 35673:return lp;case 5125:return up;case 36294:return dp;case 36295:return fp;case 36296:return pp;case 35678:case 36198:case 36298:case 36306:case 35682:return hp;case 35679:case 36299:case 36307:return gp;case 35680:case 36300:case 36308:case 36293:return _p;case 36289:case 36303:case 36311:case 36292:return vp}}function bp(e,t){e.uniform1fv(this.addr,t)}function xp(e,t){let n=Sf(t,this.size,2);e.uniform2fv(this.addr,n)}function Sp(e,t){let n=Sf(t,this.size,3);e.uniform3fv(this.addr,n)}function Cp(e,t){let n=Sf(t,this.size,4);e.uniform4fv(this.addr,n)}function wp(e,t){let n=Sf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Tp(e,t){let n=Sf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ep(e,t){let n=Sf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function em(e,t){e.uniform1iv(this.addr,t)}function tm(e,t){e.uniform2iv(this.addr,t)}function nm(e,t){e.uniform3iv(this.addr,t)}function rm(e,t){e.uniform4iv(this.addr,t)}function im(e,t){e.uniform1uiv(this.addr,t)}function am(e,t){e.uniform2uiv(this.addr,t)}function om(e,t){e.uniform3uiv(this.addr,t)}function sm(e,t){e.uniform4uiv(this.addr,t)}function cm(e,t,n){let r=this.cache,i=t.length,a=Tf(n,i),o;Cf(r,a)||(e.uniform1iv(this.addr,a),wf(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?mp(ff):df;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function lm(e,t,n){let r=this.cache,i=t.length,a=Tf(n,i);Cf(r,a)||(e.uniform1iv(this.addr,a),wf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hf,a[e])}function um(e,t,n){let r=this.cache,i=t.length,a=Tf(n,i),o;Cf(r,a)||(e.uniform1iv(this.addr,a),wf(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?mp(pf):gf;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function dm(e,t,n){let r=this.cache,i=t.length,a=Tf(n,i);Cf(r,a)||(e.uniform1iv(this.addr,a),wf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mf,a[e])}function fm(e){switch(e){case 5126:return bp;case 35664:return xp;case 35665:return Sp;case 35666:return Cp;case 35674:return wp;case 35675:return Tp;case 35676:return Ep;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return nm;case 35669:case 35673:return rm;case 5125:return im;case 36294:return am;case 36295:return om;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return dm}}var pm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yp(t.type)}},mm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fm(t.type)}},hm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},gm=/(\w+)(\])?(\[|\.)?/g;function _m(e,t){e.seq.push(t),e.map[t.id]=t}function vm(e,t,n){let r=e.name,i=r.length;for(gm.lastIndex=0;;){let a=gm.exec(r),o=gm.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_m(n,l===void 0?new pm(s,e,t):new mm(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new hm(s),_m(n,e)),n=e}}}var ym=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);vm(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function bm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var xm=37297,Sm=0;function Cm(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var wm=new K;function Tm(e){hr._getMatrix(wm,hr.workingColorSpace,e);let t=`mat3( ${wm.elements.map(e=>e.toFixed(4))} )`;switch(hr.getTransfer(e)){case sn:return[t,`LinearTransferOETF`];case cn:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Em(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Cm(e.getShaderSource(t),r)}return i}var eh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},th=new G;function nh(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function rh(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ih(e){return e!==``}function ah(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function oh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sh=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(e){return e.replace(sh,lh)}function lh(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ch(n)}var uh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(e){return e.replace(uh,fh)}function fh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ph(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var mh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},hh={302:`ENVMAP_MODE_REFRACTION`},gh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _h(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return mh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:hh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:gh[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ih).join(`
`),p=nh(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ih).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ih).join(`
`)).length>0&&(g+=`
`)):(h=[ph(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ih).join(`
`),g=[ph(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=eh[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=Tm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(hr.getLuminanceCoefficients(th),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${th.x.toFixed(4)}, ${th.y.toFixed(4)}, ${th.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ih).join(`
`)),o=ch(o),o=ah(o,n),o=oh(o,n),s=ch(s),s=ah(s,n),s=oh(s,n),o=dh(o),s=dh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=bm(i,i.VERTEX_SHADER,v),x=bm(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Em(i,b,`vertex`),n=Em(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ym(i,m),w=rh(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,xm)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var vh=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bh(e),t.set(e,n)),n}},bh=class{constructor(e){this.id=vh++,this.code=e,this.usedTimes=0}};function xh(e,t,n,r,i,a){let o=new hi,s=new yh,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=nd[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,I=te&&x.isPMREMTexture===!0,L=!!i.aoMap,ne=!!i.lightMap,R=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,z=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=me&&!!i.transmissionMap,tt=me&&!!i.thicknessMap,nt=!!i.gradientMap,B=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,V=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(V=e.toneMapping);let ot=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,H={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:hr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:I,envMapMaxLod:I?ot.length-1:null,envMapSize:I?ot[0].width:null,aoMap:L,lightMap:ne,bumpMap:R,normalMap:re,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:oe,roughnessMap:z,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:B,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:R&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:z&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:B&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(re||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||B),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:V,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&hr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&hr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=nd[t];n=nl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _h(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Sh(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Ch(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Th(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Ch),r.length>1&&r.sort(t||wh),i.length>1&&i.sort(t||wh)}}}function Eh(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Th,e.set(t,[i])):n>=r.length?(i=new Th,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function eg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function tg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cr};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cr,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ng=0;function rg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ig(e){let t=new eg,n=tg(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new ii,o=new ii;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(rg);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ng++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ag(e){let t=new ig(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function og(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ag(e),t.set(n,[a])):r>=i.length?(a=new ag(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cg=`uniform sampler2D shadow_pass;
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
}`,lg=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ug=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],dg=new ii,fg=new G,pg=new G;function mg(e,t,n){let r=new pc,i=new cr,a=new cr,o=new Er,s=new sl,c=new cl,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new al({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new cr},radius:{value:4}},vertexShader:sg,fragmentShader:cg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new cs;m.setAttribute(`position`,new bo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ac(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ti(i.x,i.y,{format:me,type:R,minFilter:j,magFilter:j,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new yc(i.x,i.y,ne),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ue,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=O,d.map.depthTexture.magFilter=O}else l.isPointLight?(d.map=new dd(i.x),d.map.depthTexture=new bc(i.x,L)):(d.map=new ti(i.x,i.y),d.map.depthTexture=new yc(i.x,i.y,L)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ue,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=j,d.map.depthTexture.magFilter=j):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=O,d.map.depthTexture.magFilter=O);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fg.setFromMatrixPosition(l.matrixWorld),e.position.copy(fg),pg.copy(e.position),pg.add(lg[t]),e.up.copy(ug[t]),e.lookAt(pg),e.updateMatrixWorld(),n.makeTranslation(-fg.x,-fg.y,-fg.z),dg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(dg,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ti(i.x,i.y,{format:me,type:R}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hg(e,t){let n=new function(){let t=!1,n=new Er,r=null,i=new Er(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Sn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new Er().fromArray(F),I=new Er().fromArray(ee);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),R(e.DEPTH_TEST),r.setFunc(3),z(!1),se(1),R(e.CULL_FACE),oe(0);function R(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function re(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(re(e.BLEND),p=!1);else if(p===!1&&(R(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function z(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function se(t){t===0?re(e.CULL_FACE):(R(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ce(t,n,i){t?(R(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):re(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:R,disable:re,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?re(e.CULL_FACE):R(e.CULL_FACE);let o=t.side===1;a&&(o=!o),z(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:z,setCullFace:se,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ce,setScissorTest:function(t){t?R(e.SCISSOR_TEST):re(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function gg(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new cr,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):hn(`canvas`)}function v(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?sn:hr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ee(e){I(e.target)}function te(e){L(e.target)}function I(e){e.removeEventListener(`dispose`,ee),F(e),ne(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function L(e){e.removeEventListener(`dispose`,te),F(e),re(e)}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&R(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function R(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&I(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ie=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function z(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[T]:e.REPEAT,[E]:e.CLAMP_TO_EDGE,[D]:e.MIRRORED_REPEAT},ce={[O]:e.NEAREST,[k]:e.NEAREST_MIPMAP_NEAREST,[A]:e.NEAREST_MIPMAP_LINEAR,[j]:e.LINEAR,[M]:e.LINEAR_MIPMAP_NEAREST,[N]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),P(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ae(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&R(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=hr.getPrimaries(hr.workingColorSpace),r=o.colorSpace===``?null:hr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=we(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===de,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&me(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Tu(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Tu(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Te(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Te(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=hr.getPrimaries(hr.workingColorSpace),r=o.colorSpace===``?null:hr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ue(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===de,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?z(i.depthTexture,0):oe(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(hr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ie;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=z,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,te),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ue(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?L(t):I(t))}m.clear(),d.clear()}}function _g(e,t){return{convert:function(n,r=``){let i,a=hr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`,bg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new al({vertexShader:vg,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ac(new Cc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xg=class extends Cn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new bg,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new cr,C=null,w=null,T=new lu;T.viewport=new Er;let E=new lu;E.viewport=new Er;let D=[T,E],O=new hu,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new sa,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new sa,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new sa,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?de:ue,a=_.stencil?ae:L);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ti(d.textureWidth,d.textureHeight,{format:le,type:P,depthTexture:new yc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ti(f.framebufferWidth,f.framebufferHeight,{format:le,type:P,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;F(O,i);for(let e=0;e<a.length;e++)F(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=En*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,I=new ed;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new lu,o.layers.enable(n),o.viewport=new Er,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new xc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},Sg=new ii,Cg=new K;Cg.set(-1,0,0,0,1,0,0,0,1);function wg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cg),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,tl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function Tg(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Eg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e_=null;function t_(){return e_===null&&(e_=new cc(Eg,16,16,me,R),e_.name=`DFG_LUT`,e_.minFilter=j,e_.magFilter=j,e_.wrapS=E,e_.wrapT=E,e_.generateMipmaps=!1,e_.needsUpdate=!0),e_}var n_=class{constructor(e={}){let{canvas:t=gn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=P}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ge,he,pe]),g=new Set([P,L,te,ae,re,ie]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=an;let j=0,M=0,F=null,ee=-1,I=null,ne=new Er,oe=new Er,z=null,se=new q(0),ce=0,le=t.width,ue=t.height,de=1,fe=null,me=null,_e=new Er(0,0,le,ue),ve=new Er(0,0,le,ue),ye=!1,be=new pc,xe=new hc,Se=!1,Ce=!1,we=new ii,Te=new G,Ee=new Er,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function nt(){return F===null?de:1}let B=n;function rt(e,n){return t.getContext(e,n)}let it,at,V,ot,H,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,en,!1),t.addEventListener(`webglcontextrestored`,tn,!1),t.addEventListener(`webglcontextcreationerror`,nn,!1),B===null){let t=`webgl2`;if((B=rt(t,e))===null)throw rt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,en,!1),t.removeEventListener(`webglcontextrestored`,tn,!1),t.removeEventListener(`webglcontextcreationerror`,nn,!1),W(`WebGLRenderer: `+e.message),e}function Tt(){it=new nf(B),it.init(),St=new _g(B,it),at=new ld(B,it,e,St),V=new hg(B,it),at.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),ot=new of(B),H=new Sh,st=new gg(B,it,V,H,at,St,ot),ct=new tf(T),lt=new td(B),Ct=new sd(B,lt),ut=new rf(B,lt,ot,Ct),dt=new cf(B,ut,lt,Ct,ot),yt=new sf(B,at,st),gt=new ud(H),ft=new xh(T,ct,it,at,Ct,gt),pt=new wg(T,H),mt=new Eh,ht=new og(it),vt=new od(T,ct,V,dt,p,s),_t=new mg(T,dt,at),wt=new Tg(B,ot,at,V),bt=new cd(B,it,ot),xt=new af(B,it,ot),ot.programs=ft.programs,T.capabilities=at,T.extensions=it,T.properties=H,T.renderLists=mt,T.shadowMap=_t,T.state=V,T.info=ot}m!==1009&&(w=new uf(m,t.width,t.height,o,r,i));let Et=new xg(T,B);this.xr=Et,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=it.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=it.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&(de=e,this.setSize(le,ue,!1))},this.getSize=function(e){return e.set(le,ue)},this.setSize=function(e,n,r=!0){Et.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(le=e,ue=n,t.width=Math.floor(e*de),t.height=Math.floor(n*de),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(le*de,ue*de).floor()},this.setDrawingBufferSize=function(e,n,r){le=e,ue=n,de=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.viewport(ne.copy(_e).multiplyScalar(nt()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.scissor(oe.copy(ve).multiplyScalar(nt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){V.setScissorTest(ye=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=h.has(t)}if(e){let e=F.texture.type,t=g.has(e),n=vt.getClearColor(),r=vt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,en,!1),t.removeEventListener(`webglcontextrestored`,tn,!1),t.removeEventListener(`webglcontextcreationerror`,nn,!1),vt.dispose(),mt.dispose(),ht.dispose(),st.dispose(),H.dispose(),ct.dispose(),dt.dispose(),ut.dispose(),Ct.dispose(),wt.dispose(),ft.dispose(),Et.dispose(),Et.removeEventListener(`sessionstart`,cn),Et.removeEventListener(`sessionend`,ln),un.stop()};function en(e){e.preventDefault(),vn(`WebGLRenderer: Context Lost.`),E=!0}function tn(){vn(`WebGLRenderer: Context Restored.`),E=!1;let e=ot.autoReset,t=_t.enabled,n=_t.autoUpdate,r=_t.needsUpdate,i=_t.type;Tt(),ot.autoReset=e,_t.enabled=t,_t.autoUpdate=n,_t.needsUpdate=r,_t.type=i}function nn(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function rn(e){let t=e.target;t.removeEventListener(`dispose`,rn),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){ft.releaseProgram(e)}),e.isShaderMaterial&&ft.releaseShaderCache(e))})(e),H.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=et);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tn(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ut.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ct.setup(i,r,s,n,c);let h,g=bt;if(c!==null&&(h=lt.get(c),(g=xt).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*nt()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*nt()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(it.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?lt.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function on(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Se===!0&&gt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bn(e,t,r),e.side=0,e.needsUpdate=!0,bn(e,t,r),e.side=2):bn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ht.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Ce=this.localClippingEnabled,(Se=gt.init(this.clippingPlanes,Ce))===!0&&gt.setGlobalState(this.clippingPlanes,t),D!==null&&_t.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];on(o,n,t,e),r.add(o)}else on(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}it.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let sn=null;function cn(){un.stop()}function ln(){un.start()}let un=new ed;un.setAnimationLoop(function(e){sn&&sn(e)}),typeof self<`u`&&un.setContext(self),this.setAnimationLoop=function(e){sn=e,Et.setAnimationLoop(e),e===null?un.stop():un.start()},Et.addEventListener(`sessionstart`,cn),Et.addEventListener(`sessionend`,ln),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Et.enabled===!0&&Et.isPresenting===!0,r=w!==null&&(F===null||n)&&w.begin(T,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(t),t=Et.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,F),x=ht.get(e,C.length),x.init(t),x.state.textureUnits=st.getTextureUnits(),C.push(x),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,fn,t.reversedDepth),Ce=this.localClippingEnabled,Se=gt.init(this.clippingPlanes,Ce),b=mt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&dn(e,t,-1/0,T.sortObjects)}dn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(fe,me),(tt=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1)&&vt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&gt.beginShadows();let i=x.state.shadowsArray;if(_t.render(i,e,t),Se===!0&&gt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);tt&&vt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(b,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),tt&&vt.render(e),pn(b,e,t)}F!==null&&M===0&&(st.updateMultisampleRenderTarget(F),st.updateRenderTargetMipmap(F)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ct.resetDefaultState(),ee=-1,I=null,C.pop(),C.length>0?(x=C[C.length-1],st.setTextureUnits(x.state.textureUnits),Se===!0&&gt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function dn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=dt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=dt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&b.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)dn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Se===!0&&gt.setGlobalState(T.clippingPlanes,n),r&&V.viewport(ne.copy(r)),i.length>0&&hn(i,t,n),a.length>0&&hn(a,t,n),o.length>0&&hn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=it.has(`EXT_color_buffer_half_float`)||it.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ti(1,1,{generateMipmaps:!0,type:e?R:P,minFilter:N,samples:Math.max(4,at.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:hr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(se),(ce=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),tt&&vt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Se===!0&&gt.setGlobalState(T.clippingPlanes,r),hn(e,n,r),st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a),it.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(se,ce),d!==void 0&&(r.viewport=d),T.toneMapping=u}function hn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function yn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bn(e,t,n){t.isScene!==!0&&(t=et);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ft.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ft.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ct.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,rn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=ft.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ft.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=gt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ym.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e,t,n,r,i){t.isScene!==!0&&(t=et),st.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:hr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ct.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(Se===!0&&(Ce===!0||e!==I)){let t=e===I&&r.id===ee;gt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==gt.numPlanes||v.numIntersection!==gt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===yn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Sn(r,t,i,s,h):bn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(V.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||I!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(B,`projectionMatrix`,e.projectionMatrix),A.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),at.logarithmicDepthBuffer&&A.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),I!==e&&(I=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(B,`sunShadowMap`,b.state.sunShadowMap,st),b.state.directionalShadowMap.length>0&&A.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,st),b.state.spotShadowMap.length>0&&A.setValue(B,`spotShadowMap`,b.state.spotShadowMap,st),b.state.pointShadowMap.length>0&&A.setValue(B,`pointShadowMap`,b.state.pointShadowMap,st)),i.isSkinnedMesh){A.setOptional(B,i,`bindMatrix`),A.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(B,`boneTexture`,e.boneTexture,st))}i.isBatchedMesh&&(A.setOptional(B,i,`batchingTexture`),A.setValue(B,`batchingTexture`,i._matricesTexture,st),A.setOptional(B,i,`batchingIdTexture`),A.setValue(B,`batchingIdTexture`,i._indirectTexture,st),A.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(B,`batchingColorTexture`,i._colorsTexture,st));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&yt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=t_()),O){if(A.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&En(j,k),a&&r.fog===!0&&pt.refreshFogUniforms(j,a),pt.refreshMaterialUniforms(j,r,de,ue,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}ym.upload(B,Cn(v),j,st)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ym.upload(B,Cn(v),j,st),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(B,`center`,i.center),A.setValue(B,`modelViewMatrix`,i.modelViewMatrix),A.setValue(B,`normalMatrix`,i.normalMatrix),A.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];wt.update(n,w),wt.bind(n,w)}}return w}function En(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),oe.copy(e.scissor),z=e.scissorTest,V.viewport(ne),V.scissor(oe),V.setScissorTest(z),ee=-1;return}if(o.__webglFramebuffer===void 0)st.setupRenderTarget(e);else if(o.__hasExternalTextures)st.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);st.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&st.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),oe.copy(e.scissor),z=e.scissorTest}else ne.copy(_e).multiplyScalar(de).floor(),oe.copy(ve).multiplyScalar(de).floor(),z=ye;if(n!==0&&(r=O),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(ne),V.scissor(oe),V.setScissorTest(z),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function er(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=at.textureFormatReadable(e.format),t.__typeReadable=at.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,St.convert(c),St.convert(l),a)}finally{let e=F===null?null:H.get(F).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=er(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,St.convert(l),St.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=F===null?null:H.get(F).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await xn(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;st.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=St.convert(t.format),_=St.convert(t.type),v;t.isData3DTexture?(st.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(st.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(st.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,k),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&st.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?st.setTextureCube(e,0):e.isData3DTexture?st.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?st.setTexture2DArray(e,0):st.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,M=0,F=null,V.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=hr._getDrawingBufferColorSpace(e),t.unpackColorSpace=hr._getUnpackColorSpace()}},r_=[{id:`wes`,name:`Wes`,color:`#3fce6a`},{id:`cal`,name:`Cal`,color:`#ff4b33`},{id:`tyler`,name:`Tyler`,color:`#ffcb2e`},{id:`mo`,name:`Mo`,color:`#3f9dff`}],i_=26,a_=160,o_=40,s_=24,c_=`
uniform float time,curve,hill,twist,wave,far,near; uniform vec4 pluck,laneX,laneY,live,press,glow,inn,open; uniform float beat,dim,seen; uniform vec2 rip[4];
float h1(float n){return fract(sin(n)*43758.5453);} float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float pick(vec4 v,float i){return i<.5?v.x:i<1.5?v.y:i<2.5?v.z:v.w;}
float str(float i,float d){ d=max(d,0.); return pick(laneX,i)+pick(pluck,i)*(1.-exp(-d*.7))*sin(d*1.25)*cos(time*27.); }
vec3 bend(vec3 p){ float d=max(0.,-p.z); float a=twist*d*.05; p.xy=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a)); p.x+=curve*d*d*.012+wave*sin(d*.45-time*1.6)*d*.05; p.y+=hill*d*d*.012; for(int i=0;i<4;i++){ float q=(d-rip[i].x)*.75; p.y+=rip[i].y*exp(-q*q); } return p; }
float fogOf(float d){ return 1.-smoothstep(far*.62,far,d); }
`,l_={side:2,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0},u_=c_+`attribute float i; varying vec2 q; varying float d,lane,sep; void main(){ vec3 p=position; lane=i; p.x+=i-1.5; q=p.xz; d=-p.z; vec4 X=laneX,Y=laneY; sep=clamp((max(max(X.x,X.y),max(X.z,X.w))-min(min(X.x,X.y),min(X.z,X.w))+max(max(Y.x,Y.y),max(Y.z,Y.w))-min(min(Y.x,Y.y),min(Y.z,Y.w)))*6.,0.,1.); sep=max(sep,1.-min(min(open.x,open.y),min(open.z,open.w))); p.x+=str(i,d); p.y+=pick(laneY,i); gl_Position=projectionMatrix*viewMatrix*vec4(bend(p),1.); }`,d_=`precision highp float;`+c_+`varying vec2 q; varying float d,lane,sep; uniform vec3 color,ink,paper; uniform float scroll,heat,spb8,opacity,power,rail; uniform sampler2D map; uniform float mapOn; uniform vec4 laneTint[4];
void main(){ float x=q.x, ax=abs(x); float roll=pick(open,lane)*(far+3.)-2.2+.12*ns(vec2(x*7.,2.)); if(d>roll) discard; float edge=2.12+.028*(ns(vec2((d-scroll)*1.6,1.))-.3)*exp(-d*.06); if(ax>edge+.16) discard; float own=x-(lane-1.5); if(abs(own)>.5&&!(lane<.5&&own<0.)&&!(lane>2.5&&own>0.)) discard;
 float y=d-scroll; float lx=clamp(own,-.5,.5); float lv=pick(live,lane);
 vec3 c=ink*(1.+.5*ns(vec2(x*9.,y*2.5))); if(mapOn>.5){ vec3 m=texture2D(map,vec2(x/4.4+.5,fract(-y/7.))).rgb; c=mix(c,m,.85); }
 c*=mix(1.,.72+.28*step(.5,mod(lane,2.)),.35);
 vec4 lt=laneTint[int(lane)]; float iN=pick(inn,lane); vec2 hg=fract(vec2(gl_FragCoord.x+gl_FragCoord.y,gl_FragCoord.y-gl_FragCoord.x)/9.)-.5; float pr1=step(length(hg)*1.35,(.10+.50*iN*(.8+.3*beat))*smoothstep(.62,.0,abs(lx))*exp(-d*.10)); c+=lt.rgb*lt.a*(.04+.10*iN+pr1*(.07+.10*iN)); c+=lt.rgb*iN*lt.a*.30*step(.44,abs(lx))*step(abs(own),.5); vec3 color2=mix(color,lt.rgb,lt.a);
 float w=fwidth(x)*1.2; float ln=0.; for(int i=0;i<3;i++){ float px=float(i)-1.; ln=max(ln,1.-smoothstep(.013,.013+w,abs(x-px+.012*(ns(vec2(y*2.,px))-.5)))); } 
 c=mix(c,paper,ln*.34*(1.-sep)); { float r2=step(.455,abs(own))*sep*step(abs(own),.5); vec4 l2=laneTint[int(lane)]; c=mix(c,mix(paper,l2.rgb,l2.a),r2); }
 float b=y/spb8; float bw=fwidth(b)*1.3; float bi=abs(fract(b+.5)-.5); float major=step(.5,1.-min(1.,mod(floor(b+.5),4.))); float bar=1.-smoothstep(.012+.012*major,.012+.012*major+bw,bi); c=mix(c,paper,bar*(.10+.24*major)*step(ax,2.));
 float pr=pick(press,lane), gl=pick(glow,lane); float col=smoothstep(.5,.0,abs(lx))*exp(-d*.28); c+=color2*(pr*.45+gl*.9)*mix(col,step(length(hg)*1.2,col),.65); c+=color*heat*.10*exp(-d*.12);
 c=mix(c,vec3(dot(c,vec3(.33)))*.55,1.-lv);
 float r=smoothstep(2.0,2.03,ax); vec3 rc=mix(color,vec3(1.,.96,.85),power*(.5+.5*sin(d*2.-time*14.))); rc*=.75+.45*beat*heat; c=mix(c,rc*rail+ink*(1.-rail),r*step(ax,edge)); c=mix(c,ink*.4,step(edge-.045,ax)); c=mix(c,ink*.4,1.-smoothstep(0.,.03,abs(ax-2.015)));
 float cut=fogOf(d)+ (h2(floor(gl_FragCoord.xy/3.))-.5)*.18*step(.02,fogOf(d))*step(fogOf(d),.98); float a=clamp(cut,0.,1.)*opacity*(1.-smoothstep(edge-fwidth(ax),edge+fwidth(ax)*.5,ax)); a*=mix(1.,.9,step(ax,2.)); c*=1.-dim*.6;
 gl_FragColor=vec4(c*a,a); }`,f_=c_+`attribute vec4 a; attribute vec4 b; attribute vec3 tone; varying vec2 u; varying vec4 vb; varying float d; varying vec3 vt; varying float lv; void main(){ u=uv*2.-1.; vb=b; vt=tone; float w=b.w; d=-a.y; lv=max(pick(live,a.x),seen); vec3 p=vec3(a.x-1.5+position.x*w+str(a.x,d)+a.w, a.z+pick(laneY,a.x), a.y+position.z*1.02*(b.x>9.5?w/.94*.9:1.)); vec3 q=bend(p); gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`,p_=`precision highp float;`+c_+`varying vec2 u; varying vec4 vb; varying float d; varying vec3 vt; varying float lv; uniform vec3 ink,paper; uniform sampler2D skins;
float box(vec2 p,vec2 s,float r){ vec2 q=abs(p)-s+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
void main(){ if(vb.x>9.5){ float i=vb.x-10.; vec2 c=vec2(mod(i,4.),floor(i/4.)); vec4 t=texture2D(skins,(c+vec2(u.x*.5+.5,.5-u.y*.5)*.98+.01)/4.); float al=t.a*vb.y*clamp(fogOf(d)*1.6,0.,1.); vec3 q=mix(vec3(dot(t.rgb,vec3(.3,.5,.2)))*.6,t.rgb,lv); gl_FragColor=vec4(q*al,al); return; }
 vec2 p=u*vec2(1.,.62); float j=(ns(u*5.+vb.z*17.)-.5)*.035; float D=box(p,vec2(.94,.5),.16)+j; float aa=fwidth(D)*1.1; float A=1.-smoothstep(-aa,aa,D); if(A<.01) discard;
 float face=box(p-vec2(0.,.09),vec2(.82,.31),.12)+j; vec3 c=ink; vec3 side=vt*.42; c=mix(c,side,1.-smoothstep(-aa,aa,box(p+vec2(0.,.1),vec2(.84,.34),.12)+j));
 vec3 top=mix(vt,vec3(1.,.98,.92),.10); float k=box(p-vec2(0.,.09),vec2(.5,.13),.08)+j; if(vb.x<.5||vb.x>3.5) top=mix(top,paper,1.-smoothstep(-aa,aa,k)); else if(vb.x<1.5) top=mix(top,ink,1.-smoothstep(-aa,aa,abs(k)-.035)); else if(vb.x<2.5) top=mix(paper,vt,1.-smoothstep(-aa,aa,k));
 if(vb.x>3.5){ float an=atan(u.y,u.x); float s=.5+.5*sin(time*9.+an*3.); top=mix(top,vec3(1.),s*.6); }
 vec2 g=fract(vec2(gl_FragCoord.x+gl_FragCoord.y,gl_FragCoord.y-gl_FragCoord.x)/7.)-.5; float sh=smoothstep(.1,-.34,p.y-.09)*.5; top=mix(top,top*.62,step(length(g),sh)); 
 c=mix(c,top,1.-smoothstep(-aa,aa,face)); 
 if(vb.x>2.5&&vb.x<3.5){ float ring=1.-smoothstep(.03,.03+aa*2.,abs(D+.07)); c=vec3(.86,.84,.8); A=ring*.75; float dash=step(.0,sin(atan(u.y,u.x)*22.)); A*=dash; }
 c=mix(vec3(dot(c,vec3(.3,.5,.2)))*.6,c,lv); float al=A*vb.y*clamp(fogOf(d)*1.6,0.,1.); c*=1.-dim*.35; gl_FragColor=vec4(c*al,al); }`,m_=c_+`attribute vec4 a; attribute vec3 tone; attribute vec2 s; varying vec2 u; varying float d; varying vec3 vt; varying vec2 vs; varying float lv; void main(){ u=vec2(uv.x*2.-1.,uv.y); vt=tone; vs=s; float z=mix(a.y,a.z,uv.y); d=-z; lv=max(pick(live,a.x),seen); vec3 p=vec3(a.x-1.5+position.x*a.w+str(a.x,d),.02+pick(laneY,a.x),z); gl_Position=projectionMatrix*viewMatrix*vec4(bend(p),1.); }`,h_=`precision highp float;`+c_+`varying vec2 u; varying float d; varying vec3 vt; varying vec2 vs; varying float lv; uniform vec3 ink; void main(){ float e=abs(u.x)+.08*(ns(vec2(d*4.+vs.y*9.,3.))-.5); if(d<0.) discard; float A=1.-smoothstep(.9,1.,e); vec3 c=mix(vt*(vs.x>1.5?.35:.8),ink,smoothstep(.55,.62,e)); if(vs.x>.5&&vs.x<1.5) c+=vt*(.5+.5*sin(d*9.+time*26.))*step(e,.55)*.9; c=mix(vec3(dot(c,vec3(.3)))*.6,c,lv); float al=A*clamp(fogOf(d)*1.6,0.,1.); gl_FragColor=vec4(c*al,al); }`,g_=c_+`attribute float i; varying vec2 u; varying float l; varying float lv; void main(){ u=uv*2.-1.; l=i; lv=pick(live,i); float pr=pick(press,i); vec3 p=vec3(i-1.5+position.x*1.04+pick(laneX,i),.015-pr*.05+pick(laneY,i),position.z*1.2); gl_Position=projectionMatrix*viewMatrix*vec4(bend(p),1.); }`,__=`precision highp float;`+c_+`varying vec2 u; varying float l; varying float lv; uniform vec3 color,ink,paper; uniform vec4 laneTint[4];
float box(vec2 p,vec2 s,float r){ vec2 q=abs(p)-s+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
void main(){ vec2 p=u*vec2(1.,.66); vec3 col=mix(color,laneTint[int(l)].rgb,laneTint[int(l)].a); float pr=pick(press,l),gl=pick(glow,l); float j=(ns(u*4.+l*7.)-.5)*.03; float D=box(p,vec2(.93,.56),.17)+j; float aa=fwidth(D); float A=1.-smoothstep(-aa,aa,D); if(A<.01||pick(open,l)<.09) discard; float hole=box(p,vec2(.72,.36),.1)+j;
 float iN=pick(inn,l); vec3 c=mix(ink,mix(col*(.62+.2*beat),mix(col,paper,.18+.25*beat),iN),1.-smoothstep(-aa,aa,D+.07)); c=mix(c,ink,1.-smoothstep(-aa,aa,hole)); c=mix(c,mix(col,paper,.35),(1.-smoothstep(-aa,aa,hole+.07))*clamp(pr*.75+gl,0.,1.)); c=mix(vec3(dot(c,vec3(.3)))*.7,c,lv); c*=1.-dim*.4; gl_FragColor=vec4(c*A,A); }`,v_=c_+`attribute vec4 a; attribute vec3 tone; varying vec2 u; varying vec4 va; varying vec3 vt; void main(){ u=uv*2.-1.; va=a; vt=tone; vec3 c=bend(vec3(a.x-1.5+pick(laneX,a.x),.12+pick(laneY,a.x),0.)); vec4 v=viewMatrix*vec4(c,1.); v.xy+=vec2(position.x,-position.z)*(.46+a.z*.08)+vec2(0.,.06); gl_Position=projectionMatrix*v; }`,y_=`precision highp float;`+c_+`varying vec2 u; varying vec4 va; varying vec3 vt; uniform vec3 ink,paper; 
// a comic burst: a spiky star that snaps open, hollows out and leaves flecks
float star(vec2 p,float n,float r0,float r1,float sd){ float a=atan(p.y,p.x)/6.2832*n+sd*7.; float k=abs(fract(a)-.5)*2.; float j=.72+.5*h1(floor(a)+sd*31.); return length(p)-mix(r0,r1*j,pow(k,1.7)); }
void main(){ float t=va.y,o=1.-pow(1.-t,3.); float n=floor(8.+va.z*2.); float R=mix(.35,1.,o); float D=star(u,n,R*.42,R*.86,va.w); float aa=fwidth(D)*1.2; float H=star(u,n,R*.40*t*1.7,R*.80*t*1.25,va.w); float body=(1.-smoothstep(-aa,aa,D+.05))*smoothstep(-aa,aa,H); float line=(1.-smoothstep(-aa,aa,D))*smoothstep(-aa,aa,H+.05); vec3 c=mix(ink,mix(paper,vt,smoothstep(.1,.5,length(u)+t*.4)),body);
 float a=max(body,line)*step(t,.98); vec2 g=u*5.; float an=atan(u.y,u.x); float sec=floor((an/6.2832+.5)*11.); float rr=mix(.3,1.,o)*(.75+.25*h1(sec+va.w*50.)); float ca=(sec+.5)/11.*6.2832-3.1416; float fl=length(u-vec2(cos(ca),sin(ca))*rr)-.055*(1.-t); float f=1.-smoothstep(-aa,aa,fl); c=mix(c,vt,f*(1.-a)); a=max(a,f); gl_FragColor=vec4(c*a,a); }`;function b_({keys:e=[`D`,`F`,`J`,`K`]}={}){let t=new pa,n=new lu(50,16/9,.1,80),r=(e=0)=>new Er(e,e,e,e),i=e=>new q().setStyle(e,on),a={time:{value:0},curve:{value:0},hill:{value:0},twist:{value:0},wave:{value:0},far:{value:i_},near:{value:0},laneX:{value:r()},pluck:{value:r()},laneY:{value:r()},live:{value:r(1)},press:{value:r()},glow:{value:r()},inn:{value:r()},open:{value:r(1)},beat:{value:0},dim:{value:0},seen:{value:0},rip:{value:[0,1,2,3].map(()=>new cr(-99,0))},color:{value:i(`#fff3da`)},ink:{value:i(`#120d14`)},paper:{value:i(`#fff3da`)},scroll:{value:0},heat:{value:0},spb8:{value:4},opacity:{value:.93},power:{value:0},rail:{value:1},skins:{value:null},map:{value:null},mapOn:{value:0},laneTint:{value:[r(),r(),r(),r()]}},o=(e,t)=>new al({vertexShader:e,fragmentShader:t,uniforms:a,...l_}),s=new Cc(1.6,29,1,90);s.rotateX(-Math.PI/2),s.translate(0,0,-12);let c=(e,t,n=1)=>{let r=new Cc(e,t,1,n);return r.rotateX(-Math.PI/2),r},l=(e,n,r,i,a)=>{let o=new du;o.index=e.index,o.setAttribute(`position`,e.attributes.position),o.setAttribute(`uv`,e.attributes.uv);let s={};for(let[e,t]of Object.entries(r))s[e]=new lc(new Float32Array(n*t),t),s[e].setUsage(dn),o.setAttribute(e,s[e]);o.instanceCount=0;let c=new ac(o,i);return c.frustumCulled=!1,c.renderOrder=a,t.add(c),{G:o,A:s,M:c}},u=l(s,4,{i:1},o(u_,d_),0);u.A.i.array.set([0,1,2,3]),u.G.instanceCount=4;let d=l(c(1,1,24),o_,{a:4,tone:3,s:2},o(m_,h_),1),f=l(c(1,1),4,{i:1},o(g_,__),2),p=l(c(1,1),a_,{a:4,b:4,tone:3},o(f_,p_),3),m=l(c(2,2),s_,{a:4,tone:3},o(v_,y_),5);f.A.i.array.set([0,1,2,3]),f.G.instanceCount=4;let h={curve:0,hill:0,twist:0,wave:0,far:i_,speed:9,opacity:.955,dim:0,seen:0,rail:1,x:0,y:0,tilt:0,flip:0,pitch:0,zoom:1,shake:0,lanesX:[0,0,0,0],lanesY:[0,0,0,0],live:[1,1,1,1],open:[1,1,1,1],tint:r_.map(e=>e.color),color:null,ease:4},g=structuredClone(h);g.color=new q;let _={curve:0,hill:0,twist:0,wave:0,y:0,x:0,tilt:0,lanesX:[0,0,0,0],lanesY:[0,0,0,0]},v=e=>g[e]+(_[e]??0),y=(e,t)=>g[e][t]+_[e][t],b={scene:t,cam:n,look:h,add:_,cur:g,U:a,keys:e,live:[],ripple(e=.3){let t=a.rip.value;t.unshift(t.pop()),t[0].set(0,e)},unit(e=0){return 540/Math.tan(n.fov*Math.PI/360)/Math.max(.5,e+5)},now(){for(let e in h)typeof h[e]==`number`&&(g[e]=h[e]);for(let e of[`lanesX`,`lanesY`,`live`,`open`])g[e]=[...h[e]]},surface(e){a.map.value=e,a.mapOn.value=+!!e,e&&(e.wrapT=T,e.needsUpdate=!0)},hit(e,t){a.glow.value.setComponent(e.lane,1),D.push({lane:e.by??e.lane,at:0,q:t,seed:Math.random(),tone:e.color??k(e)}),D.length>s_&&D.shift()},inn:[0,0,0,0],friend(e,t){b.inn[e]=+!!t},press(e,t){a.press.value.setComponent(e,+!!t)},aspect(e){n.aspect=e,n.updateProjectionMatrix()},stand(e,t={}){return w(e,{kind:`stand`,lane:1.5,d:6,w:2,h:null,y:0,r:0,alpha:1,order:t.t!=null&&(t.lane<-1||t.lane>4)?-4:6,...t})},lie(e,t={}){return w(e,{kind:`lie`,lane:1.5,d:6,w:.9,h:null,y:.03,r:0,alpha:1,order:2,...t})},words(e,{font:t=`Cut`,size:n=160,color:r=`#fff3da`,ink:i=`#120d14`,back:a=null,pad:o=26}={}){let s=document.createElement(`canvas`),c=s.getContext(`2d`),l=`400 ${n}px ${t}, Impact, sans-serif`;c.font=l;let u=String(e).split(`
`),d=Math.max(...u.map(e=>c.measureText(e).width));return s.width=Math.ceil(d+o*2),s.height=Math.ceil(u.length*n*1.12+o*2),c.font=l,c.textAlign=`center`,c.textBaseline=`middle`,c.lineJoin=`round`,a&&(c.fillStyle=a,c.fillRect(0,0,s.width,s.height),c.lineWidth=12,c.strokeStyle=i,c.strokeRect(6,6,s.width-12,s.height-12)),u.forEach((e,t)=>{let l=o+n*1.12*(t+.5)+n*.04;a||(c.lineWidth=n*.17,c.strokeStyle=i,c.strokeText(e,s.width/2,l)),c.fillStyle=r,c.fillText(e,s.width/2,l)}),s},skins(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);e.forEach((e,t)=>e&&n.drawImage(e,t%4*256,(t/4|0)*256,256,256));let r=new vc(t);r.flipY=!1,r.colorSpace=``,r.premultiplyAlpha=!1,a.skins.value=r},props:[],spot(e,t=0,r=0){let i=new G(...x(e,t,r)),a=i.clone().applyMatrix4(n.matrixWorldInverse).z;return i.project(n),{x:i.x*.5+.5,y:.5-i.y*.5,s:1/-a}}},x=(e,t,n)=>{let r=Math.max(0,Math.min(3,Math.round(e))),i=+!!Number.isInteger(e),o=e-1.5+y(`lanesX`,r)*i,s=v(`twist`)*t*.05,c=0;for(let e of a.rip.value)if(e.y){let n=(t-e.x)*.75;c+=e.y*Math.exp(-n*n)}return[o*Math.cos(s)-n*Math.sin(s)+v(`curve`)*t*t*.012+v(`wave`)*Math.sin(t*.45-a.time.value*1.6)*t*.05,o*Math.sin(s)+n*Math.cos(s)+v(`hill`)*t*t*.012+y(`lanesY`,r)*i+c,-t]},S=c_+`uniform float flat1; varying vec2 v; varying float d; void main(){ v=vec2(uv.x,1.-uv.y); vec4 w=modelMatrix*vec4(position,1.); d=-w.z; gl_Position=projectionMatrix*viewMatrix*w; }`,C=`precision highp float;`+c_+`uniform sampler2D map; uniform float alpha,mono; uniform vec3 tint; varying vec2 v; varying float d; void main(){ vec4 t=texture2D(map,v); float a=t.a*alpha*clamp(fogOf(max(d,0.))*2.,0.,1.); vec3 c=t.rgb*tint; c=mix(c,vec3(dot(c,vec3(.3,.5,.2))),mono); gl_FragColor=vec4(c*a,a); }`;function w(e,n){let r=e.isTexture?e:new Tr(e);r.flipY=!1,r.colorSpace=``,r.premultiplyAlpha=!1,r.anisotropy=8,r.generateMipmaps=!0,r.minFilter=N,r.needsUpdate=!0,n.ratio=e.height/e.width||1;let o={...a,map:{value:r},alpha:{value:1},mono:{value:0},tint:{value:i(`#ffffff`)}},s=new ac(new Cc(1,1),new al({vertexShader:S,fragmentShader:C,uniforms:o,...l_,side:2}));return s.frustumCulled=!1,s.renderOrder=n.order,t.add(s),n.mesh=s,n.u=o,n.swap=e=>{r.image=e,r.needsUpdate=!0,n.ratio=e.height/e.width},n.remove=()=>{t.remove(s),s.material.dispose();let e=b.props.indexOf(n);e>=0&&b.props.splice(e,1)},b.props.push(n),n}function E(e,t){for(let n of[...b.props]){let r=n.t==null?n.d:(n.t-e)*t,i=n.h??n.w*n.ratio,a=n.mesh;if(n.t!=null&&r<-4){n.remove();continue}a.visible=n.alpha>.003&&r<g.far,n.u.alpha.value=n.alpha,n.u.mono.value=n.mono??0;let[o,s,c]=x(n.lane,r,n.y);if(n.kind===`stand`)a.position.set(o,s+i/2*Math.cos(.12),c),a.rotation.set(-.12,0,n.r),a.scale.set(n.w*(n.flip?-1:1),i,1);else{let[e,t]=x(n.lane,r+i*.5,n.y);a.position.set(o,s,c),a.rotation.set(-Math.PI/2+Math.atan2(t-s,i*.5),0,n.r-Math.atan2(e-o,i*.5)),a.scale.set(n.w,i*(n.turn??1),1)}}}let D=[],O=r_.map(e=>i(e.color).toArray()),k=e=>O[e.who??e.lane],A={},j=e=>A[e]??=i(e);b.frame=(e,t,{notes:r,from:i=0,song:o,streak:s=0,power:c=0,energy:l=.5,holding:u=[]})=>{let f=1-Math.exp(-t*h.ease);for(let e in h)typeof h[e]==`number`&&e!==`ease`&&(g[e]+=(h[e]-g[e])*f);for(let e of[`lanesX`,`lanesY`,`live`,`open`])for(let t=0;t<4;t++)g[e][t]+=(h[e][t]-g[e][t])*f;for(let e of[`curve`,`hill`,`twist`,`wave`,`far`,`opacity`,`dim`,`seen`,`rail`])a[e].value=v(e);a.laneX.value.set(y(`lanesX`,0),y(`lanesX`,1),y(`lanesX`,2),y(`lanesX`,3)),a.laneY.value.set(y(`lanesY`,0),y(`lanesY`,1),y(`lanesY`,2),y(`lanesY`,3));for(let e of a.rip.value)e.y&&(e.x+=t*24,e.y*=Math.exp(-t*1.1),e.x>34&&e.set(-99,0));a.live.value.fromArray(g.live),a.open.value.fromArray(g.open);for(let e=0;e<4;e++){let n=a.inn.value.getComponent(e);a.inn.value.setComponent(e,n+(b.inn[e]-n)*(1-Math.exp(-t*(b.inn[e]?14:7))))}h.tint.forEach((e,t)=>{let n=a.laneTint.value[t];if(e){let t=j(e);n.set(t.r,t.g,t.b,n.w+(1-n.w)*f)}else n.w+=(0-n.w)*f}),a.color.value.lerp(j(h.color??`#fff3da`),1-Math.exp(-t*9)),a.time.value=e;let _=((e-o.beat0)/o.spb%1+1)%1;a.beat.value=Math.exp(-_*5),a.heat.value+=(Math.min(1,s/30)-a.heat.value)*f,a.power.value+=(+(c>0)-a.power.value)*f;let x=g.speed;a.scroll.value=(e-o.beat0)*x,a.spb8.value=o.spb*x;for(let n=0;n<4;n++)a.glow.value.setComponent(n,u[n]?.8+.2*Math.sin(e*50):a.glow.value.getComponent(n)*Math.exp(-t*13));let S=g.shake;n.fov=50/g.zoom;let C=v(`x`)+Math.sin(e*53)*S*.053,w=2.62+v(`y`)+Math.sin(e*43)*S*.053,T=v(`tilt`);if(n.position.set(C,w,5),n.up.set(Math.sin(T),Math.cos(T),0),n.lookAt(C,w-Math.sin(.125+g.pitch),5-Math.cos(.125+g.pitch)),n.updateProjectionMatrix(),g.flip>.001){let e=Math.cos(Math.PI*g.flip),t=n.projectionMatrix.elements;for(let n of[1,5,9,13])t[n]*=e;n.projectionMatrixInverse.copy(n.projectionMatrix).invert()}n.updateMatrixWorld(),E(e,x);let O=0,A=0,N=p.A,P=d.A,F=g.far/x+.2;b.live.length=0;for(let t=i;t<r.length;t++){let n=r[t];if(n.t-e>F)break;if(n.hidden)continue;let i=-(n.t-e)*x;if(-i>g.open[n.lane]*(g.far+3)-2.2)continue;let a=n.color??k(n);if(n.len&&A<o_){let t=-(n.t+n.len-e)*x;if(t<1&&!(n.state===`miss`&&i>2)){let e=n.state===`hit`&&!n.dropped&&!n.full;P.a.array.set([n.lane,e?0:Math.min(i,.9),t,.36],A*4),P.tone.array.set(a,A*3),P.s.array.set([e?1:n.dropped||n.state===`miss`?2:0,n.id%7],A*2),n.full||A++}}if(n.state===`hit`||O>=a_||i>2.2)continue;let o=n.state===`miss`?Math.max(0,1-(e-n.t)*3.4):1;N.a.array.set([n.lane,i,.05+(n.lift??0),n.shift??0],O*4),N.b.array.set([n.skin==null?n.ghost?3:n.star?4:n.big?2:+!!n.len:10+n.skin,o*(n.alpha??1),n.id%13,.94*(n.size??1)],O*4),N.tone.array.set(n.state===`miss`?[.3,.27,.3]:a,O*3),b.live.push(n),O++}O>1&&M(N,O),p.G.instanceCount=O,d.G.instanceCount=A;for(let e of[...Object.values(N),...Object.values(P)])e.needsUpdate=!0;let ee=0;for(let e=D.length-1;e>=0;e--){let n=D[e];n.at+=t/(n.q>1?.3:.22),n.at>=1&&D.splice(e,1)}for(let e of D)m.A.a.array.set([e.lane,e.at,e.q,e.seed],ee*4),m.A.tone.array.set(e.tone,ee*3),ee++;m.G.instanceCount=ee,m.A.a.needsUpdate=m.A.tone.needsUpdate=!0};function M(e,t){for(let n in e){let r=e[n].itemSize,i=e[n].array;for(let e=0,n=t-1;e<n;e++,n--)for(let t=0;t<r;t++){let a=i[e*r+t];i[e*r+t]=i[n*r+t],i[n*r+t]=a}}}return b}var x_={transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0},S_=`uniform vec4 box; uniform vec4 at; uniform vec2 half2; varying vec2 u; void main(){ vec2 q=position.xy+.5; u=(q*(box.xy+2.*16.)-16.)/box.xy; vec2 p=u*box.xy-box.zw; float c=cos(at.z),s=sin(at.z); p=vec2(p.x*c-p.y*s,p.x*s+p.y*c); vec2 w=at.xy+p; gl_Position=vec4(w.x/half2.x-1.,1.-w.y/half2.y,0.,1.); }`,C_=`precision highp float; varying vec2 u; uniform sampler2D map; uniform vec4 box; uniform vec4 cell; uniform vec3 edge,amb,ink,wash; uniform float alpha,edgeW,mono,flip,shadow,washK,cut;
vec2 gx,gy; vec4 at0(vec2 p){ vec2 k=step(vec2(.003),p)*step(p,vec2(.997)); p.x=flip>.5?1.-p.x:p.x; return textureGrad(map,(clamp(p,.003,.997)+cell.xy)*cell.zw,gx,gy)*(k.x*k.y); }
void main(){ gx=dFdx(u)*cell.zw; gy=dFdy(u)*cell.zw; vec2 px=1./box.xy; vec4 t=at0(u); float e=0.; if(edgeW>0.){ for(int i=0;i<12;i++){ float a=float(i)*.5236; e=max(e,at0(u+vec2(cos(a),sin(a))*edgeW*px).a); } e=smoothstep(.35,.65,e); } float sh=shadow>0.?at0(u-vec2(9.,11.)*px).a*shadow:0.;
 vec3 c=t.rgb; c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),mono)*amb; c=mix(c,wash*t.a,washK); vec4 o=vec4(ink*sh,sh); o=mix(o,vec4(edge,1.),e); o=vec4(c+o.rgb*(1.-t.a),t.a+o.a*(1.-t.a)); float al=alpha*(cut>0.?1.-smoothstep(cut-.02,cut,u.y):1.); gl_FragColor=o*al; }`,w_=null,T_=new Map,E_=e=>w_??=fetch(e+`cast/index.json`).then(e=>e.json()).catch(()=>({})),e1=async(e,t=`./`)=>!!(await E_(t))[e];async function t1(e,t=`./`,n=null){let r=(await E_(t))[e];if(!r)return console.warn(`No flip book called `+e),null;T_.has(e)||T_.set(e,fetch(`${t}cast/${e}.webp`).then(t=>{if(!t.ok)throw Error(`No picture for `+e);return t.blob()}).then(e=>createImageBitmap(e,{premultiplyAlpha:`premultiply`})).catch(t=>(console.warn(t.message),T_.delete(e),null)));let i=await T_.get(e);if(!i)return null;let a=new Tr(i);return a.flipY=!1,a.premultiplyAlpha=!1,a.generateMipmaps=!0,a.minFilter=N,a.magFilter=j,a.anisotropy=4,a.needsUpdate=!0,n?.initTexture(a),{...r,name:e,tex:a}}function n1(e,t=e.w??e.width,n=e.h??e.height,r=null){let i=new Tr(e);return i.flipY=!1,i.premultiplyAlpha=!0,i.generateMipmaps=!1,i.minFilter=i.magFilter=j,i.needsUpdate=!0,r?.initTexture(i),{c:1,r:1,n:1,w:t,h:n,ax:t/2,box:[[0,0,t,n]],tex:i,name:`page`}}var r1=new cr(960,540),i1=new Cc(1,1),a1=new q;function o1(e,{order:t=1,edge:n=null,edgeW:r=7,shadow:i=0,foot:a=!1,s:o=1,ink:s=`#0d0a14`}={}){let c={map:{value:e.tex},box:{value:new Er},at:{value:new Er},half2:{value:r1},cell:{value:new Er},edge:{value:new q(n??`#fff3da`)},amb:{value:new q(1,1,1)},ink:{value:new q(s)},wash:{value:new q(1,1,1)},washK:{value:0},alpha:{value:1},edgeW:{value:n?r:0},mono:{value:0},flip:{value:0},shadow:{value:i},cut:{value:0}},l=new ac(i1,new al({vertexShader:S_,fragmentShader:C_,uniforms:c,side:2,...x_}));l.frustumCulled=!1,l.renderOrder=t;let u={mesh:l,u:c,book:e,x:0,y:0,s:o,sx:1,sy:1,r:0,flip:!1,frame:0,alpha:1,on:!0,edgeK:1,mono:0,foot:a,use(e){return u.book=e,c.map.value=e.tex,u},tint(e){c.edge.value.copy(a1.set(e))},amb:c.amb.value,put(){let e=u.book,t=e.w*u.s*u.sx,n=e.h*u.s*u.sy,r=u.on&&u.alpha>.003;if(l.visible=r,!r)return;c.box.value.set(t,n,(u.flip?e.w-e.ax:e.ax)*u.s*u.sx,u.foot?n*(1-3/e.h):n/2),c.at.value.set(r1.x+u.x,u.y,u.r,0);let i=Math.max(0,Math.min(e.n-1,u.frame|0));c.cell.value.set(i%e.c,i/e.c|0,1/e.c,1/e.r),c.alpha.value=u.alpha,c.mono.value=u.mono,c.flip.value=+!!u.flip},drop(e=!1){l.removeFromParent(),l.material.dispose(),e&&u.book.tex.dispose()}};return u}var s1=`float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float dots(vec2 px,float size,float k){ vec2 c=vec2(px.x+px.y,px.y-px.x)*.7071/size; vec2 q=fract(c)-.5; return smoothstep(length(q)-.07,length(q)+.07,k*.78); }`,c1={transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0},l1={lights:{value:[0,1,2].map(()=>new Er(960,540,600,0))},lightC:{value:[0,1,2].map(()=>new q(1,1,1))},ambient:{value:new q(1,1,1)},time:{value:0},flash:{value:0},flashC:{value:new q(1,1,1)}},u1=`varying vec2 vUv; varying vec2 w; void main(){ vUv=vec2(uv.x,1.-uv.y); vec4 p=modelMatrix*vec4(position,1.); w=vec2(p.x+960.,540.-p.y); gl_Position=projectionMatrix*viewMatrix*p; }`,d1=`precision highp float; varying vec2 vUv; varying vec2 w; uniform sampler2D map; uniform vec4 lights[3]; uniform vec3 lightC[3]; uniform vec3 ambient,tint,add,flashC,ink; uniform float alpha,time,flash,near,solid,keyed,dark,mono,wob; uniform vec2 slide; uniform vec4 crop; ${s1}
void main(){ vec2 u=fract(crop.xy+(vUv+slide)*crop.zw); if(slide==vec2(0.)) u=crop.xy+vUv*crop.zw; if(wob>0.) u+=vec2(ns(vec2(vUv.y*6.,time*.9))-.5,ns(vec2(vUv.x*6.,time*.8+4.))-.5)*wob; vec4 t=texture2D(map,u); if(solid>.5) t.a=1.;
 if(keyed>.5){ vec3 c=t.rgb; float g=keyed<1.5? c.g-max(c.r,c.b) : min(c.r,c.b)-c.g; float a=1.-smoothstep(.10,.30,g); if(keyed<1.5) c.g=min(c.g,max(c.r,c.b)+.04); else { float m=c.g+.05; c.r=min(c.r,max(m,c.r-g)); c.b=min(c.b,max(m,c.b-g)); } t=vec4(c*a,a); }
 if(t.a<.004) discard; vec3 c=t.rgb/max(t.a,.001); c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),mono); vec3 L=ambient; for(int i=0;i<3;i++){ vec4 s=lights[i]; if(s.w<=.001) continue; float r=length(w-s.xy)/s.z; float f=1.-smoothstep(.55,1.1,r); L+=lightC[i]*s.w*mix(dots(w,7.,f),f,step(.96,f)); }
 c=mix(c,ink,dark); c=c*L*tint+add; c=mix(c,flashC,flash*near); gl_FragColor=vec4(c*t.a*alpha,t.a*alpha); }`,f1={rain:`vec4 fx(vec2 p){ float a=0.; for(int i=0;i<3;i++){ float s=1.+float(i)*.7; vec2 q=vec2(p.x+p.y*.16,p.y)/vec2(26.*s,310.*s); q.y-=time*(2.9+float(i)*.5)/s*1.4; float r=h2(vec2(floor(q.x),float(i)*7.)); q.y+=r*13.; float on=step(.62,h2(vec2(floor(q.x),floor(q.y)+r*31.))); float x=abs(fract(q.x)-.5); float y=fract(q.y); a=max(a,on*(1.-smoothstep(.03,.075,x))*smoothstep(0.,.1,y)*(1.-smoothstep(.25,.62,y))*(.9-float(i)*.2)); } return vec4(c1,1.)*a*k; }`,dust:`vec4 fx(vec2 p){ float a=0.; for(int i=0;i<3;i++){ float s=170.+float(i)*110.; vec2 q=p/s+vec2(time*.03*(float(i)-1.4),-time*.035-float(i)); vec2 c=floor(q); vec2 o=vec2(h2(c),h2(c+9.))*.7+.15; float r=.012+.02*h2(c+3.); float tw=.4+.6*sin(time*(1.+h2(c)*2.)+h2(c)*30.); a=max(a,(1.-smoothstep(r,r+.012,length(fract(q)-o)))*tw*step(.4,h2(c+5.))); } return vec4(c1,1.)*a*k; }`,stars:`vec4 fx(vec2 p){ vec2 q=p/64.; vec2 c=floor(q); vec2 o=vec2(h2(c),h2(c+9.))*.8+.1; float r=.018+.035*pow(h2(c+3.),6.); float tw=.55+.45*sin(time*(1.+h2(c)*4.)+h2(c)*40.); float a=(1.-smoothstep(r,r+.02,length(fract(q)-o)))*tw*step(.55,h2(c+5.))*smoothstep(c2.x*1080.,c2.x*1080.-260.,p.y); return vec4(c1,1.)*a*k; }`,speed:`vec4 fx(vec2 p){ vec2 v=p-vec2(960.,540.)-c2.xy*vec2(960.,540.); float an=atan(v.y,v.x)*30.; float n=h2(vec2(floor(an),floor(time*12.))); float r=length(v)/1100.; float x=abs(fract(an)-.5); float a=step(.72,n)*(1.-smoothstep(.1*r,.32*r,x))*smoothstep(.42+.3*h2(vec2(floor(an),2.)),1.,r); return vec4(c1,1.)*a*k; }`,lamps:`vec4 fx(vec2 p){ float x=p.x+(540.-p.y)*c2.x; float s=fract(time*c2.y)*2900.-500.; float f=1.-smoothstep(0.,c2.z*420.,abs(x-s)); float d=dots(p,8.,f); return vec4(c1*d*k*.55,0.); }`,burst:`vec4 fx(vec2 p){ vec2 v=p-vec2(960.,540.)-c2.xy*vec2(960.,540.); float an=atan(v.y,v.x)/6.2832+time*.02; float a=step(.5,fract(an*18.)); return vec4(c1,1.)*a*k; }`,foam:`vec4 fx(vec2 p){ float y=p.y/1080.; float e=1.-k; float a=0.,sh=0.; for(int i=0;i<4;i++){ float s=150.-float(i)*26.; vec2 q=p/s+vec2(float(i)*3.7+sin(time*.4+float(i))*.1,time*(.05+.03*float(i))); vec2 c=floor(q); for(int a1=-1;a1<=1;a1++) for(int b1=-1;b1<=1;b1++){ vec2 g=c+vec2(float(a1),float(b1)); vec2 o=vec2(h2(g),h2(g+7.)); float r=.42+.4*h2(g+2.); float cover=smoothstep(e,e+.25,y+(ns(p/300.+float(i))-.5)*.5); float d=length(q-g-o); if(d<r*cover){ a=1.; sh=max(sh,step(d,r*cover-.05)*(.6+.4*step(length(q-g-o+vec2(.12,.14)),r*.45))); } } } return vec4(mix(c2*.25,mix(c2,c1,sh),step(.01,sh)),1.)*a; }`},p1=`varying vec2 p0; void main(){ p0=vec2(position.x*960.+960.,540.-position.y*540.); gl_Position=vec4(position.xy,0.,1.); }`,m1=e=>`precision highp float; varying vec2 p0; uniform float time,k; uniform vec3 c1,c2; uniform vec3 cam; ${s1} ${e} void main(){ vec2 p=(p0-vec2(960.,540.))/mix(1.,cam.z,.6)+vec2(960.,540.)+(cam.xy-vec2(960.,540.))*.5; gl_FragColor=fx(p); }`,h1=`precision highp float; varying vec2 vUv; uniform sampler2D a,b; uniform float mixk,time,grain,split,vig,black,white,bars,px,press; uniform int mode; uniform vec3 inkC,paperC; uniform vec2 res; ${s1}
vec3 A(vec2 u){ if(split<.01) return texture2D(a,u).rgb; vec2 o=vec2(split,split*.4)/res; return vec3(texture2D(a,u+o).r,texture2D(a,u).g,texture2D(a,u-o).b); }
void main(){ vec2 p=vUv*vec2(1920.,1080.); vec3 c=A(vUv); if(mixk<.999){ vec3 o=texture2D(b,vUv).rgb; float k=mixk; float m; if(mode==1) m=k; else if(mode==2) m=dots(p,34.,clamp(k*2.4-(1.-vUv.y)*.8-.2,0.,1.4)); else if(mode==3){ float e=vUv.x+(vUv.y-.5)*.28+(ns(p/90.)-.5)*.07; m=1.-smoothstep(k*1.5-.24,k*1.5-.235,e); float ed=smoothstep(.0,.012,abs(e-(k*1.5-.2375))); o=mix(inkC,o,ed);} else if(mode==4){ float r=length((p-vec2(960.,540.))/vec2(1100.,1100.)); m=1.-smoothstep(k*1.25-.02,k*1.25,r+(ns(p/60.)-.5)*.05);} else m=step(.5,k); c=mix(o,c,m); }
 float g=(h2(p+fract(time)*vec2(91.,37.))-.5)*.05+(ns(p*.55)-.5)*.05; c+=g*grain*(.35+c); c*=1.-vig*smoothstep(.55,1.15,length((vUv-.5)*vec2(1.25,1.)))*.7; c=mix(c,inkC,black); c=mix(c,paperC,white); c=mix(c,vec3(0.),step(1.-bars,abs(vUv.y-.5)*2.)); gl_FragColor=vec4(c,1.); }`;function g1({canvas:e,base:t=`./`,maxWidth:n=1920}){let r=new n_({canvas:e,antialias:!0,powerPreference:`high-performance`});r.outputColorSpace=on,r.autoClear=!1,hr.enabled=!1;let i=new uu(-960,960,540,-540,-10,10),a=()=>new ti(16,16,{type:P,depthBuffer:!1,generateMipmaps:!1}),o=a(),s=a(),c=new Cc(2,2),l=new pa,u=new au,d=e=>new q(e),f={a:{value:o.texture},b:{value:s.texture},mixk:{value:1},time:{value:0},grain:{value:1},split:{value:0},vig:{value:.6},black:{value:0},white:{value:0},bars:{value:0},px:{value:1},press:{value:0},mode:{value:0},inkC:{value:d(`#0d0a10`)},paperC:{value:d(`#fff3da`)},res:{value:new cr(1920,1080)}},p=new ac(c,new al({vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:h1,uniforms:f,depthTest:!1}));p.frustumCulled=!1,l.add(p);let m=new Map,h=e=>{let t=new Tr(e);return t.flipY=!1,t.generateMipmaps=!1,t.minFilter=t.magFilter=j,t.premultiplyAlpha=!1,t.wrapS=t.wrapT=E,t.needsUpdate=!0,t},g=e=>(m.has(e)||m.set(e,fetch(t+e).then(t=>{if(!t.ok)throw Error(`No picture at `+e);return t.blob()}).then(e=>createImageBitmap(e,{premultiplyAlpha:`premultiply`})).then(e=>({tex:h(e),w:e.width,h:e.height}))),m.get(e));function _(e){let n=document.createElement(`video`);n.muted=!0,n.playsInline=!0,n.preload=`auto`,n.src=t+e;let r=new gc(n);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=r.magFilter=j,r.colorSpace=``,new Promise((t,i)=>{n.oncanplaythrough=()=>t({tex:r,w:n.videoWidth,h:n.videoHeight,video:n}),n.onerror=()=>i(Error(`No film at `+e)),n.load()})}let v=e=>(console.warn(e.message),{tex:h(new ImageData(new Uint8ClampedArray([0,0,0,0]),1,1)),w:1920,h:1080}),y={},b={r,cam:{x:960,y:540,z:1,roll:0},scenes:y,now:null,post:f,light:l1,shake:0,kick:0,split:0,flash:0,over:null},x=null,S=null,C=null,w=async(e,t,n)=>{let r={...t,d:t.d??1,x:t.x??960,y:t.y??540,alpha:t.alpha??1,ox:0,oy:0,r:t.r??0,z:1,i:n,on:t.on??!0};if(t.fx)r.u={time:l1.time,k:{value:t.k??1},c1:{value:d(t.c1??`#fff3da`)},c2:{value:Array.isArray(t.c2)?new G(...t.c2):(()=>{let e=d(t.c2??`#ffffff`);return new G(e.r,e.g,e.b)})()},cam:{value:new G(960,540,1)}},r.mesh=new ac(c,new al({vertexShader:p1,fragmentShader:m1(f1[t.fx]),uniforms:r.u,...c1}));else{let e=t.canvas?{tex:Object.assign(h(t.canvas),{premultiplyAlpha:!0}),w:t.canvas.w??t.canvas.width,h:t.canvas.h??t.canvas.height}:t.film?await _(t.film).catch(v):t.src?await g(t.src).catch(v):{tex:h(new ImageData(new Uint8ClampedArray([255,255,255,255]),1,1)),w:1920,h:1080};if(r.w=e.w,r.h=e.h,t.cells){let[e,n]=t.cells;r.w/=e,r.h/=n,t={...t,crop:[0,0,1/e,1/n]},r.book=t.book??Array.from({length:e*n},(e,t)=>t),r.page=0}r.video=e.video,r.size=t.s===void 0||t.s===`cover`?Math.max(1920/e.w,1080/e.h)*(t.cover??1.06):t.s,r.u={...l1,map:{value:e.tex},alpha:{value:1},tint:{value:d(t.tint??t.color??`#ffffff`)},add:{value:d(`#000000`)},ink:f.inkC,near:{value:Math.min(1,r.d)},solid:{value:t.key||t.canvas||t.src&&!t.solid||t.film&&!e.video?0:1},keyed:{value:t.key===`green`?1:t.key===`magenta`?2:0},dark:{value:t.dark??0},mono:{value:0},wob:{value:t.wob??0},slide:{value:new cr},crop:{value:new Er(...t.crop??[0,0,1,1])}},t.drift&&(e.tex.wrapS=e.tex.wrapT=T,e.tex.needsUpdate=!0),r.mesh=new ac(new Cc(1,1),new al({vertexShader:u1,fragmentShader:d1,uniforms:r.u,...c1})),r.video&&(r.w=e.w,r.h=e.h)}return r.mesh.frustumCulled=!1,r.mesh.renderOrder=t.order??n,e.scene.add(r.mesh),e.L[n]=r,t.id&&(e.id[t.id]=r),r};b.make=async(e,t)=>{if(y[e])return y[e];let n={name:e,def:t,scene:new pa,L:[],id:{},bg:d(t.bg??`#0d0a10`)};return await Promise.all(t.layers.map((e,t)=>w(n,e,t))),y[e]=n},b.add=async(e,t)=>{let n=typeof e==`string`?y[e]:e??b.now;if(!n)return null;let r=n.L.length,i=await w(n,{s:1,order:90,...t},r);return i.drop=()=>{i.on=!1,n.scene.remove(i.mesh),i.mesh.material.dispose();let e=n.L.indexOf(i);e>=0&&n.L.splice(e,1),t.canvas&&i.u.map.value.dispose()},i},b.layer=(e,t=b.now)=>t?.id[e],b.show=(e,{cut:t=`cut`,sec:n=.35,from:r,to:i,len:a=8,ease:o=!0}={})=>{let s=y[e];if(s){if(b.now&&b.now!==s&&t!==`cut`&&t!==`flash`?(x=b.now,x.view={...b.cam},S={k:0,sec:n,mode:{fade:1,dots:2,tear:3,iris:4}[t]??1}):S=null,t===`flash`&&(b.flash=1),b.now&&b.now!==s)for(let e of b.now.L)e.video?.pause();b.now=s,s.t0=null,(r||i)&&b.move(r??i,i??r,a,o)}},b.move=(e,t,n=8,r=!0)=>{C={a:{x:960,y:540,z:1,roll:0,...e??b.cam},b:{x:960,y:540,z:1,roll:0,...t},k:0,len:n,ease:r}},b.size=(e,t)=>{r1.set(540*e/Math.max(1,t),540);let i=Math.min(1,n/e);e=Math.round(e*i),t=Math.round(t*i),r.setSize(e,t,!1),o.setSize(e,t),s.setSize(e,t),f.res.value.set(e,t)};let D=(e,t,n,a,o,s,c)=>{r.setRenderTarget(s),r.setClearColor(e.bg,1),r.clear();for(let r of e.L){let i=r.mesh;if(i.visible=r.on&&r.alpha>.002,!i.visible){r.video&&!r.video.paused&&r.video.pause();continue}if(r.fx){r.u.cam.value.set(t.x,t.y,t.z);continue}let s=1+(t.z-1)*(.35+.65*r.d),l=960+(r.x+r.ox-960-(t.x-960)*r.d)*s,u=540+(r.y+r.oy-540-(t.y-540)*r.d)*s-(r.bob??0)*o*s,d=r.size*r.z*s;if(i.scale.set(r.w*d*(r.flip?-1:1),r.h*d*(1+(r.squash??0)*o),1),i.position.set(l-960,540-u,0),i.rotation.z=r.r+(r.sway?Math.sin(n*(r.swayHz??1.3)*6.283+r.i)*r.sway:0)+(t.roll??0),r.u.alpha.value=r.alpha,r.book){let e=r.book.length,t=r.pose??r.book[((r.fps?Math.floor(n*r.fps+(r.phase??0)):r.page)%e+e)%e],i=r.cells[0];r.u.crop.value.x=t%i/i,r.u.crop.value.y=Math.floor(t/i)/r.cells[1]}if(r.drift&&(r.u.slide.value.x+=r.drift[0]*a,r.u.slide.value.y+=r.drift[1]*a),r.video&&c){let t=r.video,i=r.at??e.t0,a=(r.in??0)+(n-i)*(r.rate??1),o=t.duration||1,s=r.loop?(a%o+o)%o:Math.max(0,Math.min(o-.05,a)),c=s-t.currentTime;a<0||!r.loop&&a>=o-.05?(t.paused||t.pause(),Math.abs(c)>.1&&(t.currentTime=s)):(Math.abs(c)>.24&&n-(r.sought??-9)>.6&&!(r.loop&&Math.abs(c)>o-.5)&&(t.currentTime=s+.05,r.sought=n),t.playbackRate=(r.rate??1)*(Math.abs(c)<.022?1:Math.max(.7,Math.min(1.35,1+c*2.6))),t.paused&&t.play().catch(()=>{}))}}r.render(e.scene,i)};return b.frame=(e,t,n=0,i=null)=>{if(l1.time.value=f.time.value=e,C){C.k=Math.min(1,C.k+t/C.len);let e=C.ease?C.k*C.k*(3-2*C.k):C.k;for(let t of[`x`,`y`,`z`,`roll`])b.cam[t]=C.a[t]+(C.b[t]-C.a[t])*e;C.k>=1&&(C=null)}b.calm&&(b.flash=0,b.shake*=.3,b.split=0,b.kick*=.5),b.shake*=Math.exp(-t*6),b.kick*=Math.exp(-t*7),b.split*=Math.exp(-t*8),b.flash*=Math.exp(-t*9),l1.flash.value=b.flash>.01?b.flash*.85:0,f.split.value=b.split*.88;let a={x:b.cam.x+Math.sin(e*47)*b.shake*12.4,y:b.cam.y+Math.sin(e*37+2)*b.shake*12.4,z:b.cam.z*(1+b.kick*.031),roll:b.cam.roll};b.now?(b.now.t0??=e,D(b.now,a,e,t,n,o,!0)):(r.setRenderTarget(o),r.setClearColor(`#0d0a10`,1),r.clear()),S&&(S.k+=t/S.sec,S.k>=1?S=null:D(x,x.view,e,t,n,s,!1)),f.mixk.value=S?S.k:1,f.mode.value=S?.mode??0,r.setRenderTarget(null),r.clear(),r.render(l,u),i&&r.render(i.scene,i.cam)},b.free=e=>{let t=y[e];if(t){for(let e of t.L)e.mesh.material.dispose(),e.video?.pause();delete y[e]}},b.end=()=>{for(let e of Object.keys(y))b.free(e);for(let e of m.values())e.then(e=>e.tex.dispose()).catch(()=>{});r.dispose()},b}var _1={KeyD:0,KeyF:1,KeyJ:2,KeyK:3,ArrowLeft:0,ArrowDown:1,ArrowUp:2,ArrowRight:3},v1=[[6,14],[4,12],[5,2,0],[7,1,3]];function y1({press:e,release:t,power:n,pause:r,tick:i,host:a=window,keys:o}){let s=o?.length===4?{ArrowLeft:0,ArrowDown:1,ArrowUp:2,ArrowRight:3,...Object.fromEntries(o.map((e,t)=>[e,t]))}:_1,c=[],l=(e,t,n)=>{e.addEventListener(t,n,{passive:!1}),c.push(()=>e.removeEventListener(t,n))},u=new Map,d=[0,0,0,0],f={live:!0,pad:!1,down:d},p=e=>e.timeStamp||performance.now(),m=(t,n)=>{d[t]++===0&&e(t,n)},h=(e,n)=>{d[e]>0&&--d[e]===0&&t(e,n)};l(window,`keydown`,e=>{if(!(!f.live||e.metaKey||e.ctrlKey||e.altKey)){if(e.code===`Escape`)e.repeat||r?.();else if(e.code===`Space`)e.preventDefault(),e.repeat||n?.(p(e));else if(e.code in s){if(e.preventDefault(),e.repeat||u.has(e.code))return;f.pad=!1,u.set(e.code,s[e.code]),m(s[e.code],p(e))}}}),l(window,`keyup`,e=>{u.has(e.code)&&(h(u.get(e.code),p(e)),u.delete(e.code))}),l(window,`blur`,()=>{f.live&&r?.(`away`),f.clear()}),l(document,`visibilitychange`,()=>{document.hidden&&f.live&&r?.(`away`)});let g=new Map;l(a,`pointerdown`,e=>{if(!f.live||e.pointerType===`mouse`)return;let t=Math.max(0,Math.min(3,Math.floor(e.clientX/innerWidth*4)));g.set(e.pointerId,t),m(t,p(e))});for(let e of[`pointerup`,`pointercancel`])l(window,e,e=>{g.has(e.pointerId)&&(h(g.get(e.pointerId),p(e)),g.delete(e.pointerId))});let _=[!1,!1,!1,!1],v=!0,y=!0;function b(){let e=[...navigator.getGamepads?.()??[]].find(e=>e?.connected);if(!e)return;let t=performance.now(),i=t=>(e.buttons[t]?.value??0)>.35||!!e.buttons[t]?.pressed;i(9)&&!v&&f.live&&r?.(),v=i(9);let a=i(8)||i(10)||i(11);a&&!y&&f.live&&n?.(t),y=a,v1.forEach((e,n)=>{let r=e.some(i);r!==_[n]&&(_[n]=r,r?(f.pad=!0,f.live&&m(n,t)):h(n,t))})}let x=setInterval(()=>{b(),i?.(performance.now())},4);return c.push(()=>clearInterval(x)),f.clear=()=>{let e=performance.now();u.clear(),g.clear();for(let n=0;n<4;n++)d[n]&&(d[n]=0,t(n,e))},f.end=()=>c.forEach(e=>e()),f}var b1={easy:[.055,.105,.165],medium:[.05,.095,.145],hard:[.045,.085,.125],expert:[.04,.075,.11]},x1=[40,70,100],S1=10,C1={easy:2,medium:2,hard:1,expert:1},w1={easy:2,medium:3,hard:4,expert:5},T1={easy:.72,medium:.68,hard:.52,expert:.5},E1={easy:.4,medium:.35,hard:.24,expert:.22};function e0(e,t,{from:n=0,to:r=1e9}={}){return e.levels[t].filter(e=>e[0]>=n&&e[0]<r).map(([e,t,n=0,r,i])=>({t:e,lane:t,len:n>.24?n:0,who:r??t,flag:i,...t0(i)})).sort((e,t)=>e.t-t.t||e.lane-t.lane).map((e,t)=>({...e,id:t}))}function t0(e){switch(String(e??``).split(`:`)[0]){case`any`:return{any:!0};case`heart`:return{any:!0,heart:!0};case`photo`:case`knock`:return{ghost:!0};case`free`:return{ghost:!0,free:!0};case`auto`:return{ghost:!0,auto:!0};case`wait`:return{wait:!0};case`june`:case`sleep`:case`one`:return{catch:!0,soft:!0};case`endless`:return{endless:!0,soft:!0};case`boot`:return{boot:+e.split(`:`)[1]};default:return{}}}var n0=e=>!e.ghost&&!(e.gift&&e.state!==`hit`),r0=class{constructor({notes:e,level:t=`easy`,length:n=1e9,emit:r}){Object.assign(this,{notes:e,level:t,length:n,emit:r}),this.win=b1[t],this.reset(),this.anyLane=!1,this.forgiving=!1,this.power=0,this.powered=0}reset(){this.next=0,this.streak=0,this.best=0,this.score=0,this.bonus=0,this.hits=0,this.gone=0,this.offs=[],this.holding=[null,null,null,null],this.recent=[],this.run=[0,0,0,0],this.bad=[0,0,0,0],this.absent=this.absent??[!1,!1,!1,!1],this.in=this.absent.map(e=>!e)}get mult(){return Math.max(1,this.in.filter(Boolean).length)*(this.powered>0?2:1)}friend(e,t){this.in[e]!==t&&(this.in[e]=t,this.emit(`in`,{who:e,on:t}))}seat(e,t){this.absent[e]=!t,this.run[e]=0,this.friend(e,t)}get form(){return this.recent.length?this.recent.reduce((e,t)=>e+t,0)/this.recent.length:1}press(e,t){let n=this.notes.find(n=>n.catch&&n.state!==`over`&&(n.lane===e||this.anyLane)&&t>n.t-this.win[2]&&t<n.t+n.len-.1&&!this.holding.includes(n));if(n&&!this.holding[e]){let r=!n.state;return n.held=t,n.dropped=null,this.holding[e]=n,r?(n.state=`hit`,n.q=2,n.off=0,n.by=e,this.hits++,this.streak++,this.best=Math.max(this.best,this.streak),this.bad[n.who]=0,this.score+=100*this.mult,this.emit(`hit`,{note:n,q:2,off:0,pts:100*this.mult}),n):(this.emit(`catch`,{note:n}),n)}let r=null,i=9;for(let n=this.next;n<this.notes.length;n++){let a=this.notes[n];if(a.t>t+this.win[2])break;if(a.state||a.ghost||a.catch)continue;let o=Math.abs(a.t-t);(a.lane===e||this.anyLane||a.any)&&o<=(a.window??this.win[2])&&o<i&&(i=o,r=a)}if(!r){let n=this.notes.find(n=>n.ghost&&!n.auto&&!n.state&&n.lane===e&&Math.abs(n.t-t)<=(n.window??this.win[1]));return n?(n.state=`touched`,this.emit(`touch`,{note:n,off:t-n.t}),null):(this.notes.some(e=>(e.free||e.auto)&&Math.abs(e.t-t)<2)||(this.level===`expert`&&!this.forgiving&&this.streak&&(this.streak=0,this.emit(`streak`,{n:0,broke:!0})),this.emit(`ghost`,{lane:e,t})),null)}let a=r;a.state=`hit`,a.off=t-a.t,a.q=i<=this.win[0]?2:+(i<=this.win[1]),a.by=e,this.offs.push(a.off),this.hits++,this.tally(1),this.bad[a.who]=0,++this.run[a.who]>=w1[this.level]&&!this.absent[a.who]&&this.friend(a.who,!0),this.streak++,this.best=Math.max(this.best,this.streak);let o=x1[a.q]*this.mult;return this.score+=o,a.len&&(a.held=t,this.holding[e]=a),this.emit(`hit`,{note:a,q:a.q,off:a.off,pts:o}),this.streak%S1===0&&this.emit(`streak`,{n:this.streak}),a}would(e,t){if(this.holding[e])return!0;for(let n=this.next;n<this.notes.length;n++){let r=this.notes[n];if(r.t>t+this.win[2])break;if(r.catch?r.state!==`over`&&(r.lane===e||this.anyLane)&&t<r.t+r.len-.1:!r.state&&!r.auto&&(r.lane===e||this.anyLane||r.any)&&Math.abs(r.t-t)<=(r.window??this.win[r.ghost?1:2]))return!0}return!1}release(e,t){let n=this.holding[e];if(!n)return;this.holding[e]=null;let r=n.t+n.len-t;if(n.catch)this.score+=Math.round((Math.min(t,n.t+n.len)-Math.max(n.held,n.t))*60)*this.mult,r>.16?(n.dropped=t,this.emit(`drop`,{note:n,left:r})):(n.state=`over`,n.full=!0,this.emit(`held`,{note:n}));else{if(n.endless)return this.done(n);r>.16?(n.dropped=t,this.emit(`drop`,{note:n,left:r})):this.done(n)}}done(e){e.full=!0,this.score+=Math.round(e.len*60)*this.mult,this.emit(`held`,{note:e})}tally(e){this.recent.push(e),this.recent.length>20&&this.recent.shift()}miss(e){e.state=`miss`,this.gone++,this.tally(0),this.run[e.who]=0,!(this.powered>0)&&++this.bad[e.who]>=C1[this.level]&&this.friend(e.who,!1);let t=this.streak;this.streak=0,this.emit(`miss`,{note:e}),t>=S1&&this.emit(`streak`,{n:0,broke:!0,was:t})}step(e,t=0){for(let t=this.next;t<this.notes.length;t++){let n=this.notes[t];if(n.t>e)break;if(n.catch){if(e>=n.t+n.len&&n.state!==`over`){let e=this.holding.indexOf(n);e>=0?this.release(e,n.t+n.len):(n.state||this.gone++,n.state=`over`)}}else n.auto&&!n.state?(n.state=`hit`,n.q=2,n.full=!0,this.emit(`auto`,{note:n})):!n.state&&e>n.t+(n.window??this.win[2])+.02&&(n.ghost||n.gift?(n.state=`past`,this.emit(`past`,{note:n})):this.miss(n))}for(;this.next<this.notes.length&&this.notes[this.next].state&&!(this.notes[this.next].catch&&this.notes[this.next].state!==`over`);)this.next++;this.holding.forEach((t,n)=>{t&&!t.endless&&!t.catch&&e>=t.t+t.len&&(this.holding[n]=null,this.done(t))}),this.powered>0&&(this.powered=Math.max(0,this.powered-t),this.powered||this.emit(`power`,{on:!1}))}get points(){return Math.round(this.score+this.bonus)}get count(){let e=0;for(let t of this.notes)n0(t)&&e++;return e}get stars(){return a0(this.hits/Math.max(1,this.count))}get par(){return this.notes.reduce((e,t)=>e+(t.ghost||t.gift?0:400+Math.round(t.len*60)*4),0)||1}get grade(){let e=this.score/this.par;return this.hits&&!this.gone?`clean`:e>=T1[this.level]?`good`:e>=E1[this.level]?`middling`:`terrible`}summary(){let e=[...this.offs].sort((e,t)=>e-t),t=this.notes.filter(n0);return{score:this.points,stars:Math.floor(this.stars+1e-6),bonus:Math.round(this.bonus),hits:this.hits,notes:t.length,share:t.length?this.hits/t.length:1,best:this.best,full:this.hits===t.length,grade:this.grade,offset:e.length?e[e.length>>1]:0}}},i0=[0,.18,.38,.58,.78,.92];function a0(e){for(let t=1;t<i0.length;t++)if(e<i0[t])return t-1+(e-i0[t-1])/(i0[t]-i0[t-1]);return 5}var o0=async e=>{let t=await fetch(e);return!t.ok||!(t.headers.get(`content-type`)??``).includes(`json`)?null:t.json()};async function s0(e,t=`./`){let[n,r]=await Promise.all([o0(`${t}songs/${e}/song.json`),o0(`${t}songs/${e}/chart.json`).catch(()=>null)]);if(r||console.error(`${e}: no chart.json came back, so these are ROUGH MADE-UP NOTES without any tricks`),n.chart=r??m0(n),r?.grid&&(n.beat0=r.grid.beat0,n.spb=r.grid.spb,p0[e]))for(let t in r.levels)r.levels[t]=d0(r.levels[t],t,n.spb,n.beat0,p0[e]);return n}var c0={easy:[.25,.39],medium:[.195,.375],hard:[.134,.25],expert:[.098,.18]},l0={easy:.5,medium:.38,hard:.3,expert:.24},u0=[3,0,2,1];function d0(e,t,n,r,i){let a=e.map(([e,t,n=0,r])=>({t:e,lane:t,len:n,who:r})),[o,s]=c0[t],c=t===`easy`,l=t===`hard`||t===`expert`,u=n/(n<.36?2:4),d=[0,1,2,3],f=(e,t)=>{e.len=t-e.t,e.len<.3&&(e.len=0)},p=(e,t)=>a.every(n=>n===e||n.lane!==t||Math.abs(n.t-e.t)>=s&&!(n.t<e.t&&e.t<n.t+n.len+.14)&&!(e.t<n.t&&n.t<e.t+e.len+.14)),m={lv:t,q:n,easy:c,hard:l,at:e=>r+e*4*n,near:e=>r+Math.round((e-r)/u)*u,span:(e,t)=>a.filter(n=>n.t>=e&&n.t<t),clear(e,t,n=d){a=a.filter(r=>r.put||r.t<e||r.t>=t||!n.includes(r.lane));for(let t of a)!t.put&&t.t<e&&t.t+t.len>e-.1&&n.includes(t.lane)&&f(t,e-.1)},add(e,t,n=0,r,i){a.push({t:e,lane:t,len:n,who:i,flag:r,put:!0})},mark(e,t,n){for(let r of m.span(e,t))r.flag??=n},move(e,t,n,r){for(let i of m.span(e,t).filter(e=>e.lane===n&&!e.put)){let e=r.find(e=>p(i,e));e==null?a=a.filter(e=>e!==i):(i.lane=e,i.who=void 0)}},kick(e,t,n){let r=-9,i=0;for(let o of m.span(e,t).sort((e,t)=>e.t-t.t)){if(o.flag||o.len||o.t-r<n||a.some(e=>e!==o&&Math.abs(e.t-o.t)<.012))continue;let e=[u0[i%4],...u0].find(e=>e!==o.lane&&p(o,e));e!=null&&(o.flag=`boot:`+o.lane,o.who??=o.lane,o.lane=e,r=o.t,i++)}},photo(e,n=999){e.forEach((e,r)=>{a=a.filter(n=>Math.abs(n.t-e)>=l0[t]-.01&&!(n.t<e&&e<n.t+n.len)),m.add(e,u0[(r+(r>=n))%4],0,`photo`)})}};i(m);let h=a.filter(e=>e.put),g=e=>!/^(june|sleep|knock)$/.test(e.flag);return(a=a.filter(e=>e.put||!h.some(t=>{let n=Math.abs(t.t-e.t);return t.lane===e.lane&&(n<s||e.t>t.t&&e.t<t.t+t.len+.14)||g(t)&&n<o&&(c||n>.012)})).sort((e,t)=>e.t-t.t||e.lane-t.lane)).forEach((e,t)=>{if(!e.put&&e.len){for(let n=t+1;n<a.length&&a[n].t<e.t+e.len+(c?.3:.14);n++)if(a[n].t>e.t+.012&&(a[n].lane===e.lane||c&&g(a[n]))){f(e,a[n].t-(c?.3:.14));break}}}),a.map(e=>[+e.t.toFixed(3),e.lane,+e.len.toFixed(3),e.who,e.flag])}var f0=[[6.3,36],[43.35,78.2],[85.7,106.2]],p0={dontwait(e){let{q:t}=e,n=n=>e.at(0)+n*t,r=e.hard?[0,1,2,3]:[0,2];e.clear(0,5.3);for(let[t,r]of e.easy?[[.5],[8],[10,.9]]:e.hard?[[.5],[1.5],[2.5,.5],[8],[10.5,.9]]:[[.5],[2.5],[8],[10.5,.9]])e.add(n(t),1,r);e.clear(e.at(4)-.3,e.at(5)-.05),r.forEach(n=>e.add(e.at(4)+n*t,0)),e.move(5.3,9.1,3,[0,1]),e.move(5.3,11.35,2,[0,1]),e.clear(e.at(7)-.3,e.at(8)-.05),r.forEach(n=>e.add(e.at(7)+n*t,3)),e.clear(11.35,14.9);for(let n of e.hard?[0,1,2,3,4,5]:[0,2,4])e.add(12.51+n*t,2);e.add(e.at(11),3),e.easy||e.add(e.at(11),1)},secondfav(e){for(let[t,n]of[[12,19.25],[20,27.25]].map(t=>t.map(e.at)))e.clear(t-.8,t+.3),e.move(t,n+.5,0,[2,1,3]),e.add(t,0,n-t,`june`);e.add(e.near(176.4),0,0,`ring`)},hatesher(e){[38,39,40,41].forEach((t,n)=>{e.clear(e.at(t)-.4,e.at(t)+.95),e.add(e.at(t),n,.8,`bet`)}),e.kick(106.6,125.9,{easy:2.2,medium:1.5,hard:1.1,expert:.85}[e.lv]),e.clear(125.9,128.1),e.add(126.31,3,0,`mo`,1),e.easy||e.add(127.19,3,0,`mo`,1);for(let t of e.easy?[1]:e.hard?[0,1,2,3]:[1,2])e.add(e.near(127.6),t,0,`mo`);e.clear(135.5,137),e.add(135.95,3,0,`mo`,1)},allwegot(e){let t=e.at(72);e.clear(t-(e.easy?.9:.5),e.at(76)+.3);for(let n=1;n<16;n+=e.easy?2:1)e.add(t+n*e.q,2,0,`any`);for(let t of e.easy?[0]:[0,3])e.add(e.at(76),t);e.mark(e.at(76)-.02,e.at(80)-.02,`any`)},weird(e){for(let[t,n]of f0.map(t=>t.map(e.near)))e.clear(t-.45,t+.45),e.clear(n-.3,n+.5,[0]),e.move(t,n,0,[2,3,1]),e.add(t,0,n-t,`sleep`);let t=e.at(60);e.clear(t-.75,t+.35);for(let n of e.easy?[1]:e.hard?[0,1,2,3]:[1,3])e.add(t,n);e.span(131.53,131.63).length||e.add(131.582,0),e.clear(152.9,170),e.add(e.near(154.2),1);let n=e.near(155.9);e.add(n,0,159.6-n,`endless`)},hangout(e){e.move(0,148.5,3,[2,0,1]);for(let t of e.span(0,148.5))t.who===3&&(t.who=void 0);for(let t=e.at(8);t<133;t+=8*e.q)for(let n of e.hard?[0,3,6,7]:[0,6])t+n*e.q<133&&e.add(t+n*e.q,3,0,`knock`);if(e.clear(148,154.6),e.add(e.near(148.65),3,5.2,`one`),!e.easy)for(let t of e.hard?[149.9,151.18,151.8,152.44,153.28,153.9]:[151.18,152.44,153.7])e.add(e.near(t),1);let t=e.near(154.78);e.clear(t-.1,t+.35);for(let n of e.easy?[3]:e.hard?[0,1,2,3]:[1,3])e.add(t,n)},couldntcare(e){let t=(t,n,r)=>{let i=[];for(let a=t;a<=n+1e-6;a+=r)i.push(e.at(a));return i};e.clear(192.45,201),e.photo([...t(25.25,37,1.5),...t(57.25,69,1.5),...t(99.25,104,1.75),...t(105.25,121.8,1.5)].slice(0,30),19),e.add(e.near(198.88),3,0,`photo`)},nothingtodo(e){e.mark(16.8,107.2,`free`)},potential(e){e.mark(57.9,69.4,`auto`),e.mark(112.3,127.4,`auto`);let t=e.near(128.522);e.clear(127.4,t+.5),e.add(t,2)},lastweekend(e){let{q:t}=e,n=t=>e.at(57+t),r=Math.round((79.03-e.at(0))/t);e.clear(78.6,86.4,[2]);for(let n=r;e.at(0)+n*t<86.3;n+=e.easy?4:2)e.add(e.at(0)+n*t,2,0,`five`);e.mark(n(0),n(1)-.02,`card`),e.clear(n(1)-.3,n(2)-.02),e.add(n(1),0,0,`wait`),e.kick(n(2),n(3)-.3,.5),e.clear(n(3)-.3,n(4)-.02);for(let r of e.easy?[0,2]:[0,1,2,3])e.add(n(3)+r*t,2,0,`any`);e.clear(n(4)-.3,n(4)+.4),e.move(n(4),n(5),0,[2,3,1]),e.add(n(4),0,t*3.4,`sleep`),e.clear(n(5)-.3,n(6)-.02);for(let r of e.easy?[0,2,3]:e.hard?[0,1,1.5,2,3]:[0,1,2,3])e.add(n(5)+r*t,3,0,`echo`);e.photo([n(6)+t,n(6)+3*t]),e.mark(n(7),n(8)-.4,`free`),e.clear(n(8)-.4,n(8)-.02),e.mark(141.6,165.2,`heart`),e.clear(164.6,170);for(let t of[0,1,2,3])e.add(e.at(76),t,2.4,`endless`)}};function m0(e){let t=[`guitar`,`voice`,`drums`,`bass`],n={easy:.62,medium:.4,hard:.24,expert:.15},r={};for(let i in n){let a=t.flatMap((t,n)=>e.charts[t][i].map(([e,,r])=>[e,n,t===`drums`?0:r])).sort((e,t)=>e[0]-t[0]||(e[1]===1?-1:1)),o=[],s=-9,c=[-9,-9,-9,-9];for(let e of a)e[0]-s<n[i]-.02&&!(i!==`easy`&&e[0]-s<.01&&e[1]!==o.at(-1)[1]&&Math.random()<.3)||e[0]-c[e[1]]<n[i]*1.4||(s=c[e[1]]=e[0],o.push(e));r[i]=o}return{levels:r,sections:[],solos:[],power:[]}}var h0={dontwait:-4,secondfav:-4,hatesher:-3,allwegot:0,weird:0,hangout:-4,couldntcare:0,nothingtodo:0,potential:4,lastweekend:3},g0={wagon_cold_start:{group:`The wagon`,gain:1,len:11.2,catches:7,idle_at:9},wagon_start:{group:`The wagon`,gain:1,len:4.9,catches:1.2,idle_at:3},engine_idle:{group:`The wagon`,gain:1,len:10.213,loop:[.0349167,10.2476875],beat:.6382978723404256},engine_drive:{group:`The wagon`,gain:1,len:20.028,loop:[.1335625,20.1618125]},wagon_dying:{group:`The wagon`,gain:1,len:10.35,gone:5.5,stopped:9.4},engine_cooling:{group:`The wagon`,gain:1,len:12,loop:[.0251042,12.0251042]},powerup:{group:`Playing`,gain:.8,len:3.1},door_wes:{group:`The wagon`,gain:1,len:1.18},door_cal:{group:`The wagon`,gain:1,len:1.65},door_tyler:{group:`The wagon`,gain:1,len:1.54},door_mo:{group:`The wagon`,gain:1,len:2.1},horn:{group:`The wagon`,gain:1,len:1.43},horn_short:{group:`The wagon`,gain:1,len:.68},tick:{group:`The wagon`,gain:1,len:.16},tock:{group:`The wagon`,gain:1,len:.16},wiper_out:{group:`The wagon`,gain:1,len:.62,knock:.47},wiper_back:{group:`The wagon`,gain:1,len:.62,knock:.47},glovebox_open:{group:`The wagon`,gain:1,len:.76},glovebox_close:{group:`The wagon`,gain:1,len:.98},key_in:{group:`The wagon`,gain:1,len:.52},key_turn:{group:`The wagon`,gain:1,len:.32},talk_wes:{group:`Talking`,gain:1,len:1.59,notes:[[.05,.14,47,``],[.24,.14,50,``],[.43,.14,52,``],[.62,.16,55,``],[.83,.14,57,``],[1.02,.14,59,``],[1.21,.14,62,``],[1.4,.14,64,``]],total:76320},talk_mo:{group:`Talking`,gain:1,len:2.37,notes:[[.05,.24,43,``],[.34,.24,45,``],[.63,.24,47,``],[.92,.24,50,``],[1.21,.24,52,``],[1.5,.24,55,``],[1.79,.24,57,``],[2.08,.24,59,``]],total:113760},talk_dad:{group:`Talking`,gain:1,len:3.17,notes:[[.05,.34,31,``],[.44,.34,33,``],[.83,.34,35,``],[1.22,.34,38,``],[1.61,.34,40,``],[2,.34,43,``],[2.39,.34,45,``],[2.78,.34,47,``]],total:152160},talk_tyler:{group:`Talking`,gain:1,len:1.92,notes:[[.05,.26,43,`tom`],[.36,.24,47,`tom`],[.65,.22,50,`tom`],[.92,.2,55,`tom`],[1.17,.09,60,`rim`],[1.31,.09,64,`rim`],[1.45,.09,67,`stick`],[1.59,.09,71,`stick`],[1.73,.14,57,`snare`]],total:92160},talk_cal:{group:`Talking`,gain:1,len:5.8,notes:[[.05,.225,52,`ah`],[.325,.225,55,`ah`],[.6,.225,57,`ah`],[.875,.225,59,`ah`],[1.15,.225,62,`ah`],[1.425,.225,64,`ah`],[1.7,.225,67,`ah`],[1.975,.225,52,`ey`],[2.25,.2136,55,`ey`],[2.5136,.225,57,`ey`],[2.7886,.225,59,`ey`],[3.0636,.211,62,`ey`],[3.3246,.225,64,`ey`],[3.5996,.225,67,`ey`],[3.8746,.225,52,`oh`],[4.1496,.225,55,`oh`],[4.4246,.225,57,`oh`],[4.6996,.225,59,`oh`],[4.9746,.225,62,`oh`],[5.2496,.2207,64,`oh`],[5.5203,.225,67,`oh`]],total:278176},talk_june:{group:`Talking`,gain:1,len:1.81,notes:[[.05,.054,0,``],[.154,.06,0,``],[.264,.054,0,``],[.368,.0587,0,``],[.4767,.054,0,``],[.5807,.045,0,``],[.6757,.0469,0,``],[.7726,.0432,0,``],[.8658,.224,0,`end`],[1.1398,.624,0,`wind`]],total:87064},talk_bex:{group:`Talking`,gain:1,len:4.17,notes:[[.05,.3,67,``],[.4,.3,69,``],[.75,.3,71,``],[1.1,.3,74,``],[1.45,.3,76,``],[1.8,.3,79,``],[2.15,1.9673,0,`crash`]],total:200031},talk_trent:{group:`Talking`,gain:1,len:1.31,notes:[[.05,.13,62,``],[.23,.13,64,``],[.41,.13,67,``],[.59,.13,69,``],[.77,.13,71,``],[.95,.13,74,``],[1.13,.13,76,``]],total:62880},talk_carla:{group:`Talking`,gain:1,len:1.7,notes:[[.05,.048,0,``],[.148,.048,0,``],[.246,.048,0,``],[.344,.0565,0,``],[.4505,.0436,0,``],[.5441,.0522,0,``],[.6462,.048,0,``],[.7442,.04,0,``],[.8343,.25,0,`zip`],[1.1342,.52,0,`end`]],total:81804},talk_mom:{group:`Talking`,gain:1,len:2.61,notes:[[.05,.3,67,``],[.4,.3,71,``],[.75,.26,95,``],[1.06,.26,98,``],[1.37,.26,100,``],[1.68,.26,103,``],[1.99,.26,105,``],[2.3,.26,107,``]],total:125280},talk_dane:{group:`Talking`,gain:1,len:3.9,notes:[[.05,.5,86,``],[.6,.5,88,``],[1.15,.5,86,``],[1.7,.5,91,``],[2.25,.5,88,``],[2.8,.5,93,``],[3.35,.5,91,`end`]],total:187200},talk_ray:{group:`Talking`,gain:1,len:2.15,notes:[[.05,.3,55,``],[.4,.3,57,``],[.75,.3,59,``],[1.1,.3,62,``],[1.45,.3,64,``],[1.8,.3,67,``]],total:103200},talk_typed:{group:`Talking`,gain:1,len:1.7,notes:[[.05,.1,0,``],[.2,.1,0,``],[.35,.1,0,``],[.5,.1,0,``],[.65,.1,0,``],[.8,.1,0,``],[.95,.7,0,`end`]],total:81600},talk_phone:{group:`Talking`,gain:1,len:.95,notes:[[.05,.1,55,``],[.2,.1,57,``],[.35,.1,59,``],[.5,.1,62,``],[.65,.1,64,``],[.8,.1,67,``]],total:45600},envelope:{group:`Paper and money`,gain:1,len:1.58},bills_1:{group:`Paper and money`,gain:1,len:.37},bills_2:{group:`Paper and money`,gain:1,len:.45},bills_3:{group:`Paper and money`,gain:1,len:.27},bills_count:{group:`Paper and money`,gain:1,len:2.6},coin_1:{group:`Paper and money`,gain:1,len:.78},coin_2:{group:`Paper and money`,gain:1,len:.67},coin_3:{group:`Paper and money`,gain:1,len:.83},coin_4:{group:`Paper and money`,gain:1,len:.62},coin_5:{group:`Paper and money`,gain:1,len:.99},coin_6:{group:`Paper and money`,gain:1,len:.9},pen_biro:{group:`Paper and money`,gain:1,len:2.57},pen_marker:{group:`Paper and money`,gain:1,len:1.9},pen_pencil:{group:`Paper and money`,gain:1,len:2.14},pen_crayon:{group:`Paper and money`,gain:1,len:1.25},paper_tear:{group:`Paper and money`,gain:1,len:1.91},paper_rip:{group:`Paper and money`,gain:1,len:.77},stamp:{group:`Paper and money`,gain:1,len:.43},sticker_1:{group:`Paper and money`,gain:1,len:.29},sticker_2:{group:`Paper and money`,gain:1,len:.28},tape_in:{group:`Radio and tape`,gain:1,len:1.51},tape_play:{group:`Radio and tape`,gain:1,len:.27},tape_stop:{group:`Radio and tape`,gain:1,len:.26},tape_out:{group:`Radio and tape`,gain:1,len:1.07},tape_hiss:{group:`Radio and tape`,gain:1,len:6.035,loop:[.0616667,6.0961667]},radio_static:{group:`Radio and tape`,gain:1,len:7.967,loop:[.1726042,8.1397292]},radio_tune_1:{group:`Radio and tape`,gain:1,len:.55},radio_tune_2:{group:`Radio and tape`,gain:1,len:.8},radio_tune_3:{group:`Radio and tape`,gain:1,len:1.15},radio_lock:{group:`Radio and tape`,gain:1,len:.62,key:!0},perfect:{group:`Playing`,gain:.8,len:.11,key:!0},streak:{group:`Playing`,gain:1,len:1.23,key:!0},dice:{group:`Playing`,gain:1,len:.2},in_wes:{group:`Playing`,gain:1,len:1.12,key:!0},in_cal:{group:`Playing`,gain:1,len:.41},in_tyler:{group:`Playing`,gain:1,len:.74},in_mo:{group:`Playing`,gain:1,len:.74,key:!0},plug_pulled:{group:`Playing`,gain:1,len:.9},amp_hum:{group:`Playing`,gain:1,len:4,loop:[.2105833,4.2105833]},amp_pop:{group:`Playing`,gain:1,len:.35},phone_buzz:{group:`Playing`,gain:1,len:2,loop:[.0251042,2.0251042],beat:.5},phone_buzz_once:{group:`Playing`,gain:1,len:.52},snoring:{group:`Playing`,gain:1,len:12.8,loop:[.0251042,12.8251042],beat:.8},photo_smack:{group:`Playing`,gain:1,len:.32},card_crack_1:{group:`Playing`,gain:1,len:.28},card_crack_2:{group:`Playing`,gain:1,len:.28},card_crack_3:{group:`Playing`,gain:1,len:.28},card_shatter:{group:`Playing`,gain:1,len:2.72},clap_one:{group:`Playing`,gain:1,len:7.38},miss_wes_1:{group:`Playing`,gain:1,len:.2},miss_wes_2:{group:`Playing`,gain:1,len:.3},miss_wes_3:{group:`Playing`,gain:1,len:.36},miss_wes_4:{group:`Playing`,gain:1,len:.34},miss_wes_5:{group:`Playing`,gain:1,len:.34},miss_mo_1:{group:`Playing`,gain:1,len:.3},miss_mo_2:{group:`Playing`,gain:1,len:.36},miss_mo_3:{group:`Playing`,gain:1,len:.2},miss_mo_4:{group:`Playing`,gain:1,len:.34},miss_mo_5:{group:`Playing`,gain:1,len:.3},miss_tyler_1:{group:`Playing`,gain:1,len:.2},miss_tyler_2:{group:`Playing`,gain:1,len:.62},miss_tyler_3:{group:`Playing`,gain:1,len:.26},miss_tyler_4:{group:`Playing`,gain:1,len:.3},miss_tyler_5:{group:`Playing`,gain:1,len:.5},miss_cal_1:{group:`Playing`,gain:1,len:.28},miss_cal_2:{group:`Playing`,gain:1,len:.26},miss_cal_3:{group:`Playing`,gain:1,len:.3},miss_cal_4:{group:`Playing`,gain:1,len:.29},miss_cal_5:{group:`Playing`,gain:1,len:.3},crickets:{group:`Rooms`,gain:1,len:16,loop:[.2123333,16.2123333]},far_dog:{group:`Rooms`,gain:1,len:3.36},far_car:{group:`Rooms`,gain:1,len:5},far_truck:{group:`Rooms`,gain:1,len:8},bulb:{group:`Rooms`,gain:1,len:10,loop:[.1762083,10.1762083]},radio_far:{group:`Rooms`,gain:1,len:14.006,loop:[.1203125,14.1264375]},wrench_1:{group:`Rooms`,gain:1,len:1.24},wrench_2:{group:`Rooms`,gain:1,len:1.24},rain_roof:{group:`Rooms`,gain:1,len:24.018,loop:[.1985625,24.2170625]},rain_out:{group:`Rooms`,gain:1,len:18.02,loop:[.1046458,18.1247708]},lanes:{group:`Rooms`,gain:1,len:12,loop:[.1459583,12.1459583]},bowl_strike:{group:`Rooms`,gain:1,len:4.3,hit:3.2},bowl_roll:{group:`Rooms`,gain:1,len:3.18},bowl_pins:{group:`Rooms`,gain:1,len:1.43},bowl_near:{group:`Rooms`,gain:1,len:2.41,hit:1.5},far_strike_1:{group:`Rooms`,gain:1,len:3.28},far_strike_2:{group:`Rooms`,gain:1,len:2.5},wash_brushes:{group:`Rooms`,gain:1,len:10.001,loop:[.0481458,10.0487708]},wash_spray:{group:`Rooms`,gain:1,len:8.01,loop:[.2210833,8.2309583]},coin_slot:{group:`Rooms`,gain:1,len:1.82},basement_crowd:{group:`Rooms`,gain:1,len:15.995,loop:[.1016458,16.0967708]},crowd_off_1:{group:`Rooms`,gain:1,len:4},crowd_off_2:{group:`Rooms`,gain:1,len:5.44},sea_night:{group:`Rooms`,gain:1,len:20,loop:[.1738542,20.1738542]},strip_light:{group:`Rooms`,gain:1,len:12,loop:[.0634167,12.0634167]},fridge:{group:`Rooms`,gain:1,len:10,loop:[.1180625,10.1180625]},fan:{group:`Rooms`,gain:1,len:7.501,loop:[.0642708,7.5651458]},plate_1:{group:`Rooms`,gain:1,len:1.46},plate_2:{group:`Rooms`,gain:1,len:1.46},plate_3:{group:`Rooms`,gain:1,len:1.46},coffee:{group:`Rooms`,gain:1,len:3.76},cicadas:{group:`Rooms`,gain:1,len:11.978,loop:[.0314375,12.0098125]},rope_1:{group:`Rooms`,gain:1,len:2.2},rope_2:{group:`Rooms`,gain:1,len:2.2},birds:{group:`Rooms`,gain:1,len:18,loop:[.0305417,18.0305417]},sprinkler:{group:`Rooms`,gain:1,len:5.4,loop:[.1693125,5.5693125]},sprinkler_far:{group:`Rooms`,gain:1,len:5.4},mower:{group:`Rooms`,gain:1,len:12,loop:[.1176458,12.1176458]},fire:{group:`Rooms`,gain:1,len:12.037,loop:[.051125,12.08775]},loose_1:{group:`Rooms`,gain:1,len:.9},loose_2:{group:`Rooms`,gain:1,len:.9},loose_3:{group:`Rooms`,gain:1,len:.9},city_air:{group:`Rooms`,gain:1,len:16,loop:[.0439583,16.0439583]},far_train:{group:`Rooms`,gain:1,len:8.92},car_door:{group:`Story`,gain:1,len:1.75},typing:{group:`Story`,gain:1,len:1.59},typing_bell:{group:`Story`,gain:1,len:2.19},fill:{group:`Story`,gain:1,len:1.7},truck_1:{group:`Story`,gain:1,len:1.8},truck_2:{group:`Story`,gain:1,len:2.2},truck_3:{group:`Story`,gain:1,len:2.6},horn_bex:{group:`Story`,gain:1,len:1.1},drive_off:{group:`Story`,gain:1,len:6.9},ding:{group:`Story`,gain:1,len:1},needle:{group:`Story`,gain:1,len:1.3},cough:{group:`Story`,gain:1,len:1.22},trash:{group:`Story`,gain:1,len:2.08},windows:{group:`Story`,gain:1,len:2.6},thud_shoe:{group:`Story`,gain:1,len:.5},thud_horn:{group:`Story`,gain:1,len:1.3},mirror_off:{group:`Story`,gain:1,len:2.02},hiss:{group:`Story`,gain:1,len:1.6},whoof:{group:`Story`,gain:1,len:1.3},fff:{group:`Story`,gain:1,len:.55},foom:{group:`Story`,gain:1,len:4.2},pour:{group:`Story`,gain:1,len:2.8},flash:{group:`Story`,gain:1,len:1.9},staple:{group:`Story`,gain:1,len:.59},badge:{group:`Story`,gain:1,len:.45},plaster:{group:`Story`,gain:1,len:.7},beep:{group:`Story`,gain:1,len:.14},squeak:{group:`Story`,gain:1,len:.8},hook:{group:`Story`,gain:1,len:.6},caps:{group:`Story`,gain:1,len:2.88},coins:{group:`Story`,gain:1,len:1.5},ring:{group:`Story`,gain:1,len:1.9},mailbox:{group:`Story`,gain:1,len:1.52},breath:{group:`Story`,gain:1,len:3.2},hold_1:{group:`Story`,gain:1,len:7.52},hold_2:{group:`Story`,gain:1,len:7.52},hum:{group:`Story`,gain:1,len:4.4},chord_1:{group:`The band`,gain:1,len:1.12},bandhit_1:{group:`The band`,gain:1,len:1.12},chord_2:{group:`The band`,gain:1,len:2.6},bandhit_2:{group:`The band`,gain:1,len:2.6},chord_3:{group:`The band`,gain:1,len:2.6},bandhit_3:{group:`The band`,gain:1,len:2.6},chord_4:{group:`The band`,gain:1,len:1.24},bandhit_4:{group:`The band`,gain:1,len:1.24},crash_1:{group:`The band`,gain:1,len:1.9},crash_2:{group:`The band`,gain:1,len:1.9},crash_3:{group:`The band`,gain:1,len:1.9},crash_choke_1:{group:`The band`,gain:1,len:.75},crash_choke_2:{group:`The band`,gain:1,len:.75},drumfill_1:{group:`The band`,gain:1,len:2.78,hit:1.271},drumfill_2:{group:`The band`,gain:1,len:3.27,hit:1.763},drumfill_3:{group:`The band`,gain:1,len:3.11,hit:1.599},drumfill_short_1:{group:`The band`,gain:1,len:2.16,hit:.644},drumfill_short_2:{group:`The band`,gain:1,len:2.05,hit:.541},drumfill_short_3:{group:`The band`,gain:1,len:2.39,hit:.881},snare_1:{group:`The band`,gain:1,len:.3},snare_2:{group:`The band`,gain:1,len:.3},snare_3:{group:`The band`,gain:1,len:.3},kick_1:{group:`The band`,gain:1,len:.3},kick_2:{group:`The band`,gain:1,len:.3},rimshot_1:{group:`The band`,gain:1,len:1.67,hit:.47},rimshot_2:{group:`The band`,gain:1,len:1.6,hit:.4},hey_1:{group:`The band`,gain:1,len:.61},hey_2:{group:`The band`,gain:1,len:.77},hey_3:{group:`The band`,gain:1,len:.81},hey_4:{group:`The band`,gain:1,len:.67},hey_three:{group:`The band`,gain:1,len:2.34},bass_note_1:{group:`The band`,gain:1,len:1},bass_note_2:{group:`The band`,gain:1,len:1},bass_slide_up:{group:`The band`,gain:1,len:.85},bass_slide_down:{group:`The band`,gain:1,len:1},stick_1:{group:`The band`,gain:1,len:.24},stick_2:{group:`The band`,gain:1,len:.24},stick_3:{group:`The band`,gain:1,len:.24},count_four:{group:`The band`,gain:1,len:1.75},whoosh_fast_1:{group:`Cartoon`,gain:1,len:.3},whoosh_fast_2:{group:`Cartoon`,gain:1,len:.24},whoosh_fast_3:{group:`Cartoon`,gain:1,len:.34},whoosh_slow_1:{group:`Cartoon`,gain:1,len:.9},whoosh_slow_2:{group:`Cartoon`,gain:1,len:1.1},whip_1:{group:`Cartoon`,gain:1,len:.2},whip_2:{group:`Cartoon`,gain:1,len:.16},whip_3:{group:`Cartoon`,gain:1,len:.23},pop_1:{group:`Cartoon`,gain:1,len:.09},pop_2:{group:`Cartoon`,gain:1,len:.09},pop_3:{group:`Cartoon`,gain:1,len:.09},boing_1:{group:`Cartoon`,gain:1,len:.85},boing_2:{group:`Cartoon`,gain:1,len:.6},boing_3:{group:`Cartoon`,gain:1,len:1.1},slide_up_1:{group:`Cartoon`,gain:1,len:.62},slide_up_2:{group:`Cartoon`,gain:1,len:.46},slide_down_1:{group:`Cartoon`,gain:1,len:.77},slide_down_2:{group:`Cartoon`,gain:1,len:.57},splat_1:{group:`Cartoon`,gain:1,len:.5},splat_2:{group:`Cartoon`,gain:1,len:.5},splat_3:{group:`Cartoon`,gain:1,len:.5},bonk_1:{group:`Cartoon`,gain:1,len:.28},bonk_2:{group:`Cartoon`,gain:1,len:.28},bonk_3:{group:`Cartoon`,gain:1,len:.28},punch_1:{group:`Cartoon`,gain:1,len:.32},punch_2:{group:`Cartoon`,gain:1,len:.32},punch_3:{group:`Cartoon`,gain:1,len:.32},ko:{group:`Cartoon`,gain:1,len:2.8},thud_big_1:{group:`Cartoon`,gain:1,len:.9},thud_big_2:{group:`Cartoon`,gain:1,len:.9},slam_1:{group:`Cartoon`,gain:1,len:.45},slam_2:{group:`Cartoon`,gain:1,len:.45},boxes_1:{group:`Cartoon`,gain:1,len:1.5},boxes_2:{group:`Cartoon`,gain:1,len:1.5},creak_1:{group:`Cartoon`,gain:1,len:1.1},creak_2:{group:`Cartoon`,gain:1,len:.8},glass_1:{group:`Cartoon`,gain:1,len:1.4},glass_2:{group:`Cartoon`,gain:1,len:1.4},fuse:{group:`Cartoon`,gain:1,len:2.029,loop:[.2107083,2.2398333]},balloon_1:{group:`Cartoon`,gain:1,len:.62},balloon_2:{group:`Cartoon`,gain:1,len:.38},raccoon_1:{group:`Cartoon`,gain:1,len:.88},raccoon_2:{group:`Cartoon`,gain:1,len:.61},raccoon_3:{group:`Cartoon`,gain:1,len:1.3},goose_no_1:{group:`Cartoon`,gain:1,len:.47},goose_no_2:{group:`Cartoon`,gain:1,len:.65},slurp_1:{group:`Cartoon`,gain:1,len:1},slurp_2:{group:`Cartoon`,gain:1,len:1.35},confetti_1:{group:`Cartoon`,gain:1,len:1.1},confetti_2:{group:`Cartoon`,gain:1,len:1.1},trombone_sad:{group:`Cartoon`,gain:1,len:2.69},triangle_1:{group:`Cartoon`,gain:1,len:1.6},triangle_2:{group:`Cartoon`,gain:1,len:1.6},whistle_1:{group:`Cartoon`,gain:1,len:.6},whistle_2:{group:`Cartoon`,gain:1,len:1.1},airhorn_1:{group:`Cartoon`,gain:1,len:1.4},airhorn_2:{group:`Cartoon`,gain:1,len:1.5},heartbeat_1:{group:`Cartoon`,gain:1,len:.55},heartbeat_2:{group:`Cartoon`,gain:1,len:.55},laugh_1:{group:`Audience`,gain:1,len:1.44},laugh_2:{group:`Audience`,gain:1,len:1.16},laugh_3:{group:`Audience`,gain:1,len:1.72},laugh_big_1:{group:`Audience`,gain:1,len:2.88},laugh_big_2:{group:`Audience`,gain:1,len:3.24},laugh_few:{group:`Audience`,gain:1,len:1.24},aww_1:{group:`Audience`,gain:1,len:1.67},aww_2:{group:`Audience`,gain:1,len:1.91},oooh_1:{group:`Audience`,gain:1,len:1.78},oooh_2:{group:`Audience`,gain:1,len:1.62},applause_1:{group:`Audience`,gain:1,len:3.08},applause_2:{group:`Audience`,gain:1,len:4.15},record_scratch_1:{group:`Machines`,gain:1,len:.62},record_scratch_2:{group:`Machines`,gain:1,len:.38},record_scratch_3:{group:`Machines`,gain:1,len:.72},camera_charge:{group:`Machines`,gain:1,len:1.5},camera_1:{group:`Machines`,gain:1,len:.34},camera_2:{group:`Machines`,gain:1,len:.34},typewriter_ding:{group:`Machines`,gain:1,len:1},typewriter_return:{group:`Machines`,gain:1,len:1},projector:{group:`Machines`,gain:1,len:2,loop:[.0786875,2.0786875]},vhs_in:{group:`Machines`,gain:1,len:1.75},vhs_tracking_1:{group:`Machines`,gain:1,len:.7},vhs_tracking_2:{group:`Machines`,gain:1,len:.45},stopwatch_tick_1:{group:`Machines`,gain:1,len:.09},stopwatch_tick_2:{group:`Machines`,gain:1,len:.09},stopwatch:{group:`Machines`,gain:1,len:1,loop:[.0251042,1.0251042]},tape_measure_1:{group:`Machines`,gain:1,len:.52},tape_measure_2:{group:`Machines`,gain:1,len:.4},tape_measure_snap:{group:`Machines`,gain:1,len:.75},hammer_1:{group:`Machines`,gain:1,len:.6},hammer_2:{group:`Machines`,gain:1,len:.6},hammer_3:{group:`Machines`,gain:1,len:.6},hammer_sign_1:{group:`Machines`,gain:1,len:1.8,hit:.84},hammer_sign_2:{group:`Machines`,gain:1,len:1.8,hit:.8},cash_register_1:{group:`Machines`,gain:1,len:1.4},cash_register_2:{group:`Machines`,gain:1,len:1.4},computer_crash:{group:`Machines`,gain:1,len:1.75},computer_crash_stuck:{group:`Machines`,gain:1,len:.68},reboot:{group:`Machines`,gain:1,len:2.4},arcade_coin_1:{group:`Arcade`,gain:1,len:.95},arcade_coin_2:{group:`Arcade`,gain:1,len:.95},arcade_select_1:{group:`Arcade`,gain:1,len:.07},arcade_select_2:{group:`Arcade`,gain:1,len:.07},arcade_select_3:{group:`Arcade`,gain:1,len:.07},arcade_choose:{group:`Arcade`,gain:1,len:.34},arcade_start:{group:`Arcade`,gain:1,len:.8},arcade_ready:{group:`Arcade`,gain:1,len:.5},arcade_go:{group:`Arcade`,gain:1,len:.55},arcade_fanfare:{group:`Arcade`,gain:1,len:1.45},menu_move_1:{group:`Menus`,gain:1,len:.13},menu_move_2:{group:`Menus`,gain:1,len:.13},menu_move_3:{group:`Menus`,gain:1,len:.13},menu_choose_1:{group:`Menus`,gain:1,len:.55},menu_choose_2:{group:`Menus`,gain:1,len:.55},menu_back_1:{group:`Menus`,gain:1,len:.26},menu_back_2:{group:`Menus`,gain:1,len:.26},menu_start:{group:`Menus`,gain:1,len:1.5,hit:.18},menu_no:{group:`Menus`,gain:1,len:.2},r_coins:{group:`Real noises`,gain:1,len:1.24},r_coin:{group:`Real noises`,gain:1,len:.68},r_plate:{group:`Real noises`,gain:1,len:.22},r_glass_tap:{group:`Real noises`,gain:1,len:.56},r_splat:{group:`Real noises`,gain:1,len:.5},r_amp_drop:{group:`Real noises`,gain:1,len:.42},r_step:{group:`Real noises`,gain:1,len:.48},r_squeak:{group:`Real noises`,gain:1,len:.24},r_creak:{group:`Real noises`,gain:1,len:1.164},r_car_door:{group:`Real noises`,gain:1,len:.5},r_hubcap:{group:`Real noises`,gain:1,len:1.18},r_camera:{group:`Real noises`,gain:1,len:.16},r_napkin:{group:`Real noises`,gain:1,len:.481},r_marker:{group:`Real noises`,gain:1,len:1.847},r_stamp:{group:`Real noises`,gain:1,len:.28},r_lamp_post:{group:`Real noises`,gain:1,len:1.18},r_smack:{group:`Real noises`,gain:1,len:.14},r_bills:{group:`Real noises`,gain:1,len:1.1},r_key:{group:`Real noises`,gain:1,len:.841},r_engine_dies:{group:`Real noises`,gain:1,len:2.228},r_kick_dash:{group:`Real noises`,gain:1,len:.36},r_trash:{group:`Real noises`,gain:1,len:.82},r_register:{group:`Real noises`,gain:1,len:.92},r_skid:{group:`Real noises`,gain:1,len:.862},r_shimmer:{group:`Real noises`,gain:1,len:1.46},r_power_off:{group:`Real noises`,gain:1,len:1.22},r_whoosh:{group:`Real noises`,gain:1,len:.56},r_pop:{group:`Real noises`,gain:1,len:.48},r_chip:{group:`Real noises`,gain:1,len:.6},r_payphone:{group:`Real noises`,gain:1,len:.68},r_dial:{group:`Real noises`,gain:1,len:1.02},r_raccoon:{group:`Real noises`,gain:1,len:.94},r_boys_laugh:{group:`Real noises`,gain:1,len:2.98},r_slurp:{group:`Real noises`,gain:1,len:1.087},r_hangup:{group:`Real noises`,gain:1,len:.56},r_mmf:{group:`Real noises`,gain:1,len:.66},r_ringback:{group:`Real noises`,gain:1,len:1.28},r_strike:{group:`Real noises`,gain:1,len:1.94},r_ballroll:{group:`Real noises`,gain:1,len:2.72},r_mo_hold:{group:`Real noises`,gain:1,len:2.1}},_0=()=>window.GM_BASE??`./`??`./`,v0={trent_1:`trent_laugh_1`,trent_6:`trent_laugh_4`,wow:`bex_hatesher_3`,bones:`carla_lady_4`,wait_up:`tyler_jobs_2`,oneway:`mo_jobs_4`},y0=e=>`${_0()}voice/${v0[e]??e}.m4a`,b0={},x0=new Map,S0=fetch(_0()+`voice/tight.json`).then(e=>e.json()).then(e=>b0=e).catch(()=>({})),C0={},w0={},T0=fetch(_0()+`voice/list.json`).then(e=>e.ok&&/json/.test(e.headers.get(`content-type`)??``)?e.json():{}).then(e=>{for(let t in v0)e[t]??=e[v0[t]];return C0=e}).catch(()=>({})),E0=fetch(_0()+`voice/lines.json`).then(e=>e.json()).then(e=>w0=e).catch(()=>({})),ev=(e,t)=>{if(x0.has(e))return x0.get(e);let n=t.sampleRate,r=b0[e].map(([e,r])=>[Math.round(e*n),Math.min(t.length,Math.round(r*n))]),i=o().createBuffer(t.numberOfChannels,Math.max(1,r.reduce((e,[t,n])=>e+n-t,0)),n),a=Math.round(.01*n);for(let e=0;e<t.numberOfChannels;e++){let n=t.getChannelData(e),o=i.getChannelData(e),s=0;for(let[e,t]of r){let r=t-e;for(let t=0;t<r;t++)o[s+t]=n[e+t]*Math.min(1,t/a,(r-t)/a);s+=r}}return x0.set(e,i),i},tv=e=>String(e).toLowerCase().replace(/[^a-z0-9]+/g,``),nv=null,rv=(e,t,n)=>{if(!nv){if(!Object.keys(w0).length)return null;nv={};for(let e in w0){let t=w0[e],n=t.who+`|`+tv(t.text);nv[n]??=e,t.part&&(nv[t.part+`|`+n]=e)}}let r=e+`|`+tv(t),i=[nv[n+`|`+r],nv[r]].find(e=>e&&C0[e]);return i&&C0[i]?i:null},iv=(...e)=>Promise.all(e.filter(e=>C0[e]).map(e=>m(y0(e)).catch(()=>{}))),av=new Map,ov=(e,t)=>{if(av.has(e))return av.get(e);let n=t.sampleRate,r=t.getChannelData(0),i=n/100,a=Math.floor(t.length/i),o=new Float32Array(a);for(let e=0;e<a;e++){let t=Math.max(0,Math.round((e-.5)*i)),n=Math.min(r.length,Math.round((e+1.5)*i)),a=0;for(let e=t;e<n;e+=2)a+=r[e]*r[e];o[e]=Math.sqrt(a*2/(n-t))}let s=[...o].sort((e,t)=>e-t)[Math.floor(a*.95)]||1;for(let e=0;e<a;e++)o[e]=Math.min(1,o[e]/s);let c=0,l=a-1;for(;c<l&&o[c]<.1;)c++;for(;l>c&&o[l]<.1;)l--;let u={e:o,first:c/100,last:(l+1)/100};return av.set(e,u),u},sv=(e,t,n)=>{let r=0;for(let i=Math.max(0,t);i<=Math.min(e.length-1,n);i++)e[i]>r&&(r=e[i]);return r},cv=(e,t)=>{let n=Math.round(t*100),r=sv(e,n-1,n+2);if(r<.13)return 0;let i=9,a=0;for(let t=Math.max(0,n-18);t<=Math.min(e.length-1,n+18);t++)e[t]<i&&(i=e[t]),e[t]>a&&(a=e[t]);return Math.min(1,.25*r+.75*(r-i)/Math.max(.12,a-i)*Math.min(1,a*1.4))},lv=e=>Math.max(1,(e.toLowerCase().replace(/[^a-z]/g,``).replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/,``).match(/[aeiouy]{1,2}/g)??[]).length);function uv(e,t,n){let r=String(e).split(/\s+/).filter(e=>/[a-z0-9]/i.test(e));if(n?.length===r.length)return n;let i=0;return r.map(e=>{let t=i;return i+=lv(e)*.9+.2+(/(\.\.\.|…)["')]*$/.test(e)?2.4:/[.!?]["')]*$/.test(e)?1.8:/[,;:]$/.test(e)?1:.28),t}).map(e=>e*t/Math.max(1,i-1.6))}function dv(e,t){let n=[],r=0;for(let t of String(e).split(/\s+/).filter(e=>/[a-z0-9]/i.test(e))){let e=lv(t),i=/[A-Z]{2,}/.test(t),a=/[ao]/i.test(t);for(let t=0;t<e;t++){let e=t?.9:1.1;n.push([r,r+e,i?1:(t?.5:.8)*(a?1.15:.85)]),r+=e}r+=/(\.\.\.|…)["')]*$/.test(t)?2.4:/[.!?]["')]*$/.test(t)?1.8:/[,;:]$/.test(t)?1:.28}let i=(n.at(-1)?.[1]||1)/Math.max(.1,t);return e=>{let t=e*i,r=n.find(([e,n])=>t>=e&&t<n);return r?Math.sin(Math.PI*(t-r[0])/(r[1]-r[0]))**.6*r[2]:0}}function fv(e,{gain:t=1.35,when:n=0,pan:r=0,tight:i=!1}={}){if(!C0[e])return null;let a=i&&b0[v0[e]??e]?v0[e]??e:null,c=a?b0[a].reduce((e,[t,n])=>e+n-t,0):C0[e],l=o(),u=l.createGain(),d=l.createStereoPanner(),f=l.createAnalyser(),p=new Float32Array(512),h=l.currentTime,g=null,_=!1,v=null,y=null;u.gain.value=t,d.pan.value=r,u.connect(d).connect(s(`voices`)),f.fftSize=512;let b={id:e,length:c,at:[],level(){f.getFloatTimeDomainData(p);let e=0;for(let t of p)e+=t*t;return Math.sqrt(e/512)},pos(){return v==null?null:l.currentTime-v-(l.outputLatency||0)},open(e=.042){let t=b.pos();return t==null||!y?null:cv(y.e,t+e)},get last(){return Math.min(c,y?.last??c)+(v==null?0:Math.max(0,v-h)+(l.outputLatency||0))},get stopped(){return _},stop(){_||(_=!0,u.gain.setTargetAtTime(0,l.currentTime,.02),setTimeout(()=>{try{g?.stop()}catch{}d.disconnect()},120))}};return m(y0(e)).then(t=>{_||(g=l.createBufferSource(),g.buffer=a?ev(a,t):t,y=ov((a?`short `:``)+e,g.buffer),g.connect(u),g.connect(f),g.onended=()=>b.stop(),v=l.currentTime+n,g.start(v))}).catch(()=>{}),b}var pv=t({sfx:()=>X,syllables:()=>hy,talk:()=>yy}),mv=()=>(globalThis.window?.GM_BASE??`./`??`./`)+`sfx/`,hv=(e=0,t=1)=>e+Math.random()*(t-e),gv=e=>e[Math.floor(Math.random()*e.length)],_v=(e,t,n)=>Math.max(t,Math.min(n,e)),vv=e=>m(`${mv()}${e}.m4a`),yv={stop(){},level(){},tempo(){},gain:null,length:0,source:null},bv=new Set,xv=new Map,Sv=0,Cv=(e,t)=>t&&e.length-t*48e3>1500?.044:0,wv=e=>e.total?e.total/48e3:e.loop?e.len+.5:e.len,Tv={pen:`pen_biro`,tear:`paper_tear`,engine_tick:`engine_cooling`,car_wash:`wash_brushes`,snore:`snoring`,phone:`phone_buzz`,paper:`envelope`,pass_by:`far_car`,whoosh:`whoosh_fast`,whip_pan:`whip`,scratch_record:`record_scratch`,slide_whistle:`slide_up`,laugh_short:`laugh`,shutter:`camera`,bluescreen:`computer_crash`,bubble:`pop`,heart:`heartbeat`,fall:`slide_down`,slam_five:`slam`};function Ev(e){if(e=g0[e]?e:Tv[e]??e,g0[e])return e;let t=g0[e+`_1`]?Object.keys(g0).filter(t=>t.startsWith(e+`_`)&&/^\d+$/.test(t.slice(e.length+1))):null;if(!t)return bv.has(e)||(bv.add(e),console.warn(`No sound called `+e)),null;let n=t.filter(t=>t!==xv.get(e)),r=gv(n.length?n:t);return xv.set(e,r),r}var ey=e=>e.key?2**(Sv/12):1;function ty(e,{gain:t=1,rate:n=1,when:r=0,delay:i=0,pan:a=0,from:c=0,long:l}={}){if(e===`type`)return ty(`talk_typed`,{gain:t,from:.05+.15*(Math.random()*6|0),long:.12});if(e===`scratch`)return ty(`pen_marker`,{gain:t,from:.1+Math.random()*1.3,long:.2});if(e===`steps_away`)return[0,.42,.84,1.26].forEach((e,n)=>ty(`thud_shoe`,{gain:t*(.5-n*.11),delay:e,rate:.95+n%2*.1})),yv;let u=Ev(e);if(!u)return yv;let d=g0[u],f=o(),p=f.createGain(),m=r||f.currentTime+i;p.gain.value=t*d.gain;let h,g=!1,_=p;a&&(_=f.createStereoPanner(),_.pan.value=a,p.connect(_)),_.connect(s());let v={gain:p.gain,length:d.len/n,source:null,stop(e=.05){if(g)return;g=!0;let t=f.currentTime;p.gain.cancelScheduledValues(t),p.gain.setValueAtTime(p.gain.value,t),p.gain.linearRampToValueAtTime(0,t+e);try{h?.stop(t+e+.01)}catch{}}};return vv(u).then(e=>{g||(h=v.source=f.createBufferSource(),h.buffer=e,h.playbackRate.value=n*ey(d),h.connect(p),h.onended=()=>_.disconnect(),h.start(Math.max(f.currentTime,m),Cv(e,wv(d))+c,l))}).catch(()=>{}),v}var ny={night_street:{beds:[[`crickets`,1]],now:[[`far_dog`,14,40,.5],[`far_car`,12,30,.6]]},dusk:{beds:[[`crickets`,.55]],now:[[`far_dog`,18,45,.4],[`sprinkler_far`,9,20,.4]]},garage:{beds:[[`bulb`,1],[`radio_far`,.55]],now:[[`wrench`,6,17,.5]]},after:{beds:[[`bulb`,1]],now:[]},bulb:{beds:[[`bulb`,1]]},rain:{beds:[[`rain_roof`,1]]},bowling:{beds:[[`rain_out`,.6],[`lanes`,.8]],now:[[`far_strike`,6,15,.8]]},bowling_alley:{beds:[[`lanes`,1]],now:[[`far_strike`,5,12,1]]},basement:{beds:[[`basement_crowd`,1]]},sea:{beds:[[`sea_night`,1]]},gas_station:{beds:[[`strip_light`,1]],now:[[`far_truck`,12,30,.7]]},pump:{beds:[[`strip_light`,1]],now:[[`far_truck`,10,26,.8]]},diner:{beds:[[`fan`,1]],now:[[`plate`,3,9,.6],[`coffee`,9,24,.7]]},noon:{beds:[[`cicadas`,1]],now:[[`rope`,1.5,5,.6]]},alley:{beds:[[`fire`,1]],now:[[`crowd_off`,7,18,.5]]},morning:{beds:[[`birds`,1],[`sprinkler`,.7]]},lawn:{beds:[[`mower`,1],[`birds`,.4]]},strip:{beds:[[`strip_light`,.8],[`fridge`,1]]},road:{beds:[[`engine_drive`,1]],now:[[`loose`,2,7,.5]]},city:{beds:[[`city_air`,1]],now:[[`far_train`,14,34,.8]]},curb:{beds:[[`city_air`,1]],now:[[`far_car`,2.5,8,1]]}},ry=(e,t)=>{let n=60/t;for(;n>e*1.42;)n/=2;for(;n<e/1.42;)n*=2;return e/n},iy=[`wes`,`cal`,`tyler`,`mo`],ay=e=>typeof e==`number`?iy[e]:e,oy=[0,2,7,9,12],sy=[],cy={car:`The wagon`,paper:`Paper and money`,rooms:`Rooms`,play:`Playing`,story:`Story`,talk:`Talking`,radio:`Radio and tape`,band:`The band`,cartoon:`Cartoon`,audience:`Audience`,machines:`Machines`,arcade:`Arcade`,menu:`Menus`},X={play:ty,loop:function(e,{gain:t=1,fade:n=.4,bpm:r=0,at:i=0,rate:a=1}={}){let c=o(),l=c.createGain();l.gain.setValueAtTime(0,c.currentTime),l.gain.linearRampToValueAtTime(t,c.currentTime+n),l.connect(s());let u=!1,d=[],f=[],p=(e,t)=>vv(e).then(n=>{if(u)return;let o=g0[e],s=c.createBufferSource(),d=c.createGain(),p=Cv(n,wv(o));s.buffer=n,s.loop=!0,s.loopStart=o.loop[0]+p,s.loopEnd=o.loop[1]+p,s.playbackRate.value=a*(r&&o.beat?ry(o.beat,r):1),d.gain.value=t*o.gain,s.connect(d).connect(l),s.start(Math.max(c.currentTime,i),r||o.beat?.25+p:hv(o.loop[0],o.loop[1])+p),s.beat=o.beat,f.push(s)}).catch(()=>{}),m=async(e,t,n,a,o)=>{let[s,d]=await Promise.all([vv(e),vv(t)]);if(u)return;let p=60/(r||94),m=Math.round(p*o*c.sampleRate),h=c.createBuffer(1,m,c.sampleRate),g=h.getChannelData(0);for(let[r,i,l]of[[s,e,n],[d,t,a]]){let e=r.getChannelData(0),t=g0[i].gain,n=Math.round((l*o*p-(g0[i].knock??0))*c.sampleRate),a=Math.round(Cv(r,wv(g0[i]))*c.sampleRate);for(let r=0;r<e.length-a;r++)g[((n+r)%m+m)%m]+=e[r+a]*t}let _=c.createBufferSource();_.buffer=h,_.loop=!0,_.connect(l);let v=Math.max(i,c.currentTime+.02),y=v-(i||v);_.start(v,(y%(o*p)+o*p)%(o*p)),f.push(_)},h=()=>{if(e===`indicator`)m(`tick`,`tock`,0,.5,2);else if(e===`wipers`)m(`wiper_out`,`wiper_back`,0,.5,60/(r||60)>.6?4:8);else{let t=ny[e]??(g0[e]?.loop?{beds:[[e,1]]}:null);if(!t){bv.has(e)||(bv.add(e),console.warn(`No loop called `+e));return}t.beds.forEach(([e,t])=>p(e,t)),(t.now??[]).forEach(([e,t,n,r])=>{let i=a=>{d.push(setTimeout(()=>{if(!u){if(c.state===`running`){let t=Ev(e);t&&vv(t).then(e=>{if(u)return;let n=c.createBufferSource(),i=c.createGain(),a=c.createStereoPanner();n.buffer=e,n.playbackRate.value=hv(.95,1.05),i.gain.value=r*g0[t].gain*hv(.6,1),a.pan.value=hv(-.6,.6),n.connect(i).connect(a).connect(l),n.start()}).catch(()=>{})}i()}},hv(t,n)*(a?500:1e3)))};i(!0)})}};h();let g=(e,t)=>{let n=c.currentTime;l.gain.cancelScheduledValues(n),l.gain.setValueAtTime(l.gain.value,n),l.gain.linearRampToValueAtTime(e,n+t)};return{gain:l.gain,level:(e,t=.2)=>g(e,t),tempo(t){r=t,e===`indicator`||e===`wipers`?(f.forEach(e=>{try{e.stop()}catch{}}),f=[],h()):f.forEach(e=>{e.beat&&e.playbackRate.setTargetAtTime(a*ry(e.beat,t),c.currentTime,.3)})},stop(e=.4){u||(u=!0,d.forEach(clearTimeout),g(0,e),setTimeout(()=>{f.forEach(e=>{try{e.stop()}catch{}}),l.disconnect()},e*1e3+60))}}},talk:yy,names:()=>[...Object.keys(g0),...Object.keys(Tv)],rooms:()=>Object.keys(ny),key(e){return Sv=typeof e==`number`?e:h0[e]??0},warm(...e){return Promise.all((e.length?e:[`play`,`talk`]).flatMap(e=>cy[e]?Object.keys(g0).filter(t=>g0[t].group===cy[e]):g0[Tv[e]??e]?[Tv[e]??e]:Object.keys(g0).filter(t=>t.replace(/_\d+$/,``)===(Tv[e]??e))).map(e=>vv(e).catch(()=>{})))},miss(e,t={}){let n=ay(e),r=performance.now(),i=iy.indexOf(n),a=r-(sy[i]??-1e9);return sy[i]=r,a<90?yv:ty(`miss_`+n,{rate:hv(.96,1.04),...t,gain:(t.gain??1)*(a<400?.55:1)})},perfect(e=0,t={}){return ty(`perfect`,{rate:2**(oy[Math.floor(e/4)%oy.length]/12),...t})},friendIn(e,t){return ty(`in_`+ay(e),t)},count(e=.4,{n:t=4,when:n=0,...r}={}){let i=n||o().currentTime+.05;for(let n=0;n<t;n++)ty(`stick`,{...r,when:i+n*e,gain:(r.gain??1)*(n%4?.8:1)});return i+t*e},coin(e=0,t={}){return ty(`coin`,{rate:1+Math.min(e,12)*.025,...t})},pen(e,t){return ty(`pen_`+({wes:`biro`,cal:`marker`,tyler:`pencil`,mo:`biro`,june:`marker`,ray:`pencil`,trent:`crayon`}[e]??e??`biro`),t)}},ly={wes:{quick:1.02,at:.38,wild:.1},cal:{quick:.92,at:.6,wild:.2},tyler:{quick:.95,at:.45,wild:.4,swing:.2},mo:{quick:1.14,at:.45,wild:.1},june:{quick:.92,wild:1},bex:{quick:.84,at:.55,wild:.16},trent:{quick:.96,at:.6,wild:.32},carla:{quick:.9,wild:1},mom:{quick:1.05,at:.5,wild:.22},dad:{quick:1.24,at:.4,wild:.16,swing:.24},dane:{quick:1.05,at:.4,wild:.3},ray:{quick:1.1,at:.4,wild:.2},typed:{quick:.72,wild:1},phone:{quick:.95,at:.5,wild:.12},radio:{as:`phone`,quick:.85,at:.65,wild:.25},caldad:{as:`ray`,quick:1.05,at:.3,wild:.15},wesdad:{as:`wes`,quick:1.15,at:.2,wild:.08,rate:.75}},uy={bex:.78,cal:.78,mo:.8,june:.9,ray:1.1,phone:1.15,trent:.95},dy={shout:{t:.8,g:1.35,up:.3},angry:{t:.8,g:1.4,up:.2},happy:{t:.9,g:1.1,up:.16,wild:1.5},sad:{t:1.4,g:.75,up:-.22,wild:.5},shrug:{t:1.1,g:.8,up:-.12,wild:.5,down:!0},whisper:{t:1.1,g:.45,up:-.12},quiet:{t:1.15,g:.6,up:-.12},proud:{t:1.02,g:1.15,up:.12},tired:{t:1.35,g:.7,up:-.2}},fy=[2,1,1,1,1,1,1,2,1,1,1,3,1,2,2,2,2,3,2,2],py=e=>e<20?fy[e]:e<100?(e<80&&e>=70?3:2)+(e%10?fy[e%10]:0):e<1e3?fy[Math.floor(e/100)]+2+(e%100?py(e%100):0):5,my={people:2,maybe:2,idea:3,area:3,every:2,everybody:4,everyone:3,everything:3,business:2,someone:2,something:2,sometimes:2,someplace:2,somebody:3,whatever:3,graduation:4,idiot:3,favorite:3,different:2,actually:3,okay:2,tr3nt:1,trnt:1};function hy(e){let t=e.replace(/[^\p{L}\p{N}$:'’.]/gu,``),n=t.match(/\d+/g);if(n)return Math.min(9,n.reduce((e,t)=>e+py(t%1e3),0)+(t.includes(`$`)?2:0));let r=t.toLowerCase().replace(/[^a-z]/g,``);if(!r)return 0;if(/^[^aeiouy]+$/.test(r))return/^(h+m+|m+|sh+|psst|hm+)$/.test(r)?1:Math.min(5,r.length);if(my[r])return my[r];let i=(r.replace(RegExp(`(?:[^laeiouysxz]es|[^laeiouy]es(?<![sxz]es)|[^dtaeiouy]ed|[^laeiouy]e)$`,``),e=>e[0]).match(/[aeiouy]+/g)??[]).length;return/(ia|io|eo|ua|iet)(?!u)/.test(r.replace(/(tio|cio|gio|sio|que|gua|qua|cia|tia)/g,`x`))&&i++,Math.max(1,i)}var gy=(e,t)=>{let n=e.toLowerCase().match(/[aeiouy]+/g)??[`a`],r=n[Math.min(t,n.length-1)];return/^(o|oo|ou|ow|u|oa|oe|ew|ue)/.test(r)?`oh`:/^(ai|ay|ei|ey|e|ee|ea|i|ie|y)/.test(r)?`ey`:`ah`},_y=new Set(`a an the to of in on at and or but is are was were it its i im you your he she we they my me him her us them for with as if so do did be been have has had that this just`.split(` `)),vy=new Map;function yy(e,t,{mood:n,id:r,gain:i=1,when:a=0}={}){let c=ly[e]??ly.phone,l=g0[`talk_`+(c.as??(ly[e]?e:`phone`))],u=o(),d=(a||u.currentTime)+.02;if(!l)return{length:t.length/34,at:[],stop(){}};let f=t.split(/\s+/).filter(Boolean),p=(r??=rv(e,t))?fv(r,{gain:i,when:a?Math.max(0,a-u.currentTime):0}):null,m=e=>/[A-Z]{2,}/.test(e)&&!/[a-z]/.test(e),h=f.filter(m).length>f.length/2||/!\s*$/.test(t),g=e===`bex`&&(/!!/.test(t)||n===`furious`||h&&f.filter(m).length>1),_={t:1,g:1,up:0,wild:1,...dy[n]??(n===`furious`?dy.angry:h?dy.shout:/(\.\.\.|…)\s*$/.test(t)?dy.sad:e===`wes`&&f.length<3&&!/\?/.test(t)?dy.shrug:{})},v=l.notes.map(([e,t,n,r])=>({a:e,d:t,m:n,tag:r})),y=v.filter(e=>e.m&&![`end`,`crash`,`zip`,`wind`].includes(e.tag)),b=v.filter(e=>!e.m&&!e.tag),x=v.find(e=>e.tag===`end`),S=[...new Set(y.map(e=>e.m))].sort((e,t)=>e-t),C=.143*c.quick*_.t,w=()=>{let t=[],n=[],r=0,i=0,a=null,o=0,s=f.reduce((e,t)=>e+hy(t),0)||1,l=_v((c.at??.5)+_.up+hv(-.08,.08),.05,.95);return f.forEach((u,d)=>{let p=hy(u),h=/[.!?…]["')]*$/.test(u)||d===f.length-1,g=/\?["')]*$/.test(u),w=/[,;:]$|^[-–—]+$|[-–—]$/.test(u),T=m(u)?.22:_y.has(u.toLowerCase().replace(/[^a-z]/g,``))?-.06:.1;if(t.push(r),!p)r+=C*.9;else{for(let t=0;t<p;t++){let m=i/s,v=h&&t===p-1,w=l+(t===0?T:-.05)-(_.up>.1?.08:.24)*m+hv(-1,1)*(c.wild??.15)*_.wild,E;if(g&&v?w=Math.max(w+.3,.84):g&&t>=p-2?w-=.1:v&&(w=_.up>.1?w+.1:Math.min(w,.26+_.up*.5)),_.down&&(w=l+.16-.3*(i+1)/s),S.length){let n=_v(Math.round(w*(S.length-1)),0,S.length-1);v&&!g&&(n=S.map((e,t)=>[t,Math.abs(t-n)+([7,2].includes(e%12)?0:1.6)]).sort((e,t)=>e[1]-t[1])[0][0]),a===n&&++o>1?(n=_v(n+(n>S.length/2?-1:1),0,S.length-1),o=0):a!==n&&(o=0),a=n;let r=y.filter(e=>e.m===S[n]);E=(e===`cal`?r.find(e=>e.tag===gy(u,t)):null)??gv(r)}else E=gv(b.filter(e=>e!==a)),a=E;let D=c.swing?(i%2?-1:1)*c.swing*C*.5:0;v&&x&&(e===`dane`||d===f.length-1)&&(E=x),n.push({q:E,t:r+(t?D*.3:0),g:(t===0&&T>0?1.15:.86)*(T>.2?1.2:1)*hv(.88,1.08),bend:g&&v?1.05:v&&_.down?.955:1}),r+=C*(v?1.25:1)+D*.3+hv(-.006,.006),i++}if(d<f.length-1&&(r+=C*(h?1.7:w?1:.14),w||h)){let e=v.find(e=>e.tag===`zip`||e.tag===`wind`);e&&Math.random()<.7&&(n.push({q:e,t:r-C*(h?1.5:.8),g:.6,bend:1}),r+=C*.8),l=_v(l+hv(-.1,.1),.1,.9)}}}),{at:t,o:n,t:r}},T=w();if(p)return p.at=T.at.map(e=>e*p.length/T.t),p;let E=e=>e.o.map(e=>e.q.a).join(),D=e+t;for(let e=0;e<5&&vy.get(D)===E(T);e++)T=w();if(vy.set(D,E(T)),g){let e=v.find(e=>e.tag===`crash`);e&&T.o.push({q:e,t:T.t+.02,g:1,bend:1})}let O=u.createGain();O.gain.value=i*_.g*l.gain*(uy[c.as??e]??.84),O.connect(s());let k=!1,A=[];return vv(`talk_`+(c.as??(ly[e]?e:`phone`))).then(e=>{if(k)return;let t=Cv(e,wv(l));for(let n of T.o){let r=d+n.t;if(r<u.currentTime-.03)continue;let i=u.createBufferSource(),a=u.createGain(),o=c.rate??1;i.buffer=e,i.playbackRate.setValueAtTime(o,r),n.bend!==1&&i.playbackRate.linearRampToValueAtTime(o*n.bend,r+n.q.d*.7),a.gain.value=n.g,i.connect(a).connect(O),i.start(Math.max(r,u.currentTime),n.q.a+t,n.q.d),A.push(i)}}).catch(()=>{}),setTimeout(()=>{k||O.disconnect()},(T.t+(g?3:1)+Math.max(0,d-u.currentTime))*1e3+4e3),{length:T.t,at:T.at,tune:T.o.map(e=>e.q.m||e.q.tag||`.`),stop(e=.06){if(k)return;k=!0;let t=u.currentTime;O.gain.setValueAtTime(O.gain.value,t),O.gain.linearRampToValueAtTime(0,t+e),A.forEach(n=>{try{n.stop(t+e+.01)}catch{}})}}}if(globalThis.addEventListener){let e=()=>{for(let t of[`pointerdown`,`keydown`])removeEventListener(t,e,!0);X.warm(`talk`,`play`)};for(let t of[`pointerdown`,`keydown`])addEventListener(t,e,!0)}var by=[`wes`,`cal`,`tyler`,`mo`],xy=[`#35c46a`,`#ff4b33`,`#ffc21a`,`#3f9dff`],Sy={dontwait:`02`,secondfav:`02`,hatesher:`02`,allwegot:`04`,weird:`02`,hangout:`05`,couldntcare:`03`,nothingtodo:`02`,potential:`07`,lastweekend:`02`,after:`02`},Cy=[[-1,172,1086,.9,-1],[-1,432,992,.75,-2],[1,385,975,.71,-3],[1,160,1086,.87,-1.5]],wy=0,Ty=2,Ey=4,e2=5,t2=6,n2=7,r2=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),i2=(e,t,n)=>e+(t-e)*n;async function a2({id:e,show:t={},base:n,world:r,hw:i,judge:a,notes:o,song:s,calm:c=!1}){let l=t.band===!1?null:{hide:[],small:[],scale:1,dim:1,...t.band??{}},u=new aa,d=l?.outfit??Sy[e]??`02`;if(!l)return null;let f=await Promise.all(by.map(async e=>t1(await e1(`p_${e}_${d}`,n)?`p_${e}_${d}`:`p_${e}_02`,n,r.r))),p=f[1]&&await e1(`p_cal_${d}`,n)?d:`02`,m=await e1(`s_cal_${p}`,n)?await t1(`s_cal_${p}`,n,r.r):null,h=(e,t)=>e.box?.[t]?e.box[t][3]-e.box[t][1]:e.h,g=m&&f[1]?h(f[1],Ty)/h(m,0):1,_=f.map((e,t)=>{if(!e)return null;let[n,r,i,a,s]=Cy[t],c=o1(e,{order:s,edge:xy[t],edgeW:6,shadow:.42,foot:!0,s:a});return u.add(c.mesh),{i:t,f:c,side:n,x:r,y:i,s:a,times:o.filter(e=>e.who===t&&!e.ghost).map(e=>e.t),at:0,last:-9,play:-9,pf:Ty,big:-9,flub:-9,jump:-9,high:0,long:.5,sq:0,sv:0,lit:0,gone:1,off:0,out:!1,low:0,face:0}}).filter(Boolean);i.scene.add(u);let v=new q(`#fff3da`),y=xy.map(e=>new q(e)),b=new q(`#fff06a`),x=0,S=-9,C=!1,w=!1,T=0,E=e=>_.find(t=>t.i===e),D=(e,t)=>(e==null?_:[E(e)]).forEach(e=>e&&t(e)),O=(e,t,n)=>e.some(([e,r,i])=>t>e-.16&&t<r-.1&&(!i||i.includes(n))),k=(e,t)=>w||O(l.hide,e,t),A=0,j=s.words??[],M=e=>{for(;A>0&&j[A]&&j[A][0]>e;)A--;for(;j[A]&&j[A][1]<e;)A++;return!!j[A]&&e>=j[A][0]-.03},N=e=>+(s.mouth?.[Math.round((e+.015)*30)]??0)||0,P=e=>{let t=M(e),n=j[A],r=j[A-1];return t||n&&n[0]-e<.22||r&&e-r[1]<.3&&!!n&&n[0]-r[1]<1.4},F={scene:u,options:l,who:E,get shown(){return T},jump(e=null,t=1,n=.5){D(e,r=>{x-r.jump<r.long*.8||(r.jump=x+(e==null?r.i%2*.03:0),r.high=t,r.long=n)})},big(e=null,t=.5){D(e,e=>{e.big=x+t})},flub(e=null,t=.5){D(e,e=>{e.flub=x+t,e.sv-=2.4})},out(e,t=!0){D(e,e=>{e.out=t})},still(e=!0){C=e},away(e=!0){w=e},pose(e,t){D(e,e=>{e.pose=t})},glow(e,t=1){D(e,e=>{e.lit=t})},spot(e,t=.8){let n=E(e);return n?{x:n.f.x,y:n.f.y-n.f.book.h*n.f.s*t,s:n.f.s}:{x:0,y:500,s:1}},on(e,t){let n=t.note,r=n&&E(n.who);if(e===`hit`||e===`auto`){if(!r)return;r.last=x,r.pf=r.pf===Ty?3:Ty;let e=r.times[r.at+1]??x+9;r.play=x+r2(e-x,.17,.34),r.sv+=1.5,r.lit=(t.q??2)>1?1:.65,r.flub=-9,n.big&&x-S>1.2&&(S=x,F.jump(null,1.1))}else e===`miss`&&r?F.flub(n.who):e===`drop`&&r&&!n.catch?F.flub(n.who,.35):e===`streak`&&t.n&&t.n%25==0?t.n%50==0?(S=x,F.jump(null,1.25,.6)):F.big(null,.55):e===`in`&&t.on?(F.jump(t.who,.9),F.glow(t.who)):e===`power`&&t.on&&(S=x,F.jump(null,1.3,.6))},frame(e,t,n){x=e;let o=r.light.ambient.value,s=r.post.black.value,u=r.post.white.value,d=n.beatOf(x),p=d-Math.floor(d),h=Math.floor(d)&1,S=Math.min(.6,r.flash*.35),w=a.powered>0;for(let e of _){let n=e.f,_=e.i,E=!a.absent[_]&&!e.out,D=a.in[_];for(;e.at<e.times.length&&e.times[e.at]<x-.05;)e.at++;let F=(e.times[e.at]??1e9)-x;e.k=r2((e.k??1)+(k(x,_)?-t/.16:t/.3)),_===0&&(T=e.k);let ee=a.holding.find(e=>e&&e.who===_);e.off=i2(e.off,+!E,1-Math.exp(-t*(E?9:7))),Math.abs(e.off-+!E)<.004&&(e.off=+!E),e.low=i2(e.low,+!D,1-Math.exp(-t*6)),e.lit*=Math.exp(-t*6.5),e.sv+=(-e.sq*420-e.sv*17)*t,e.sq=r2(e.sq+e.sv*t,-.13,.13);let te=(x-e.jump)/e.long,I=te>=0&&te<1,L,ne=0,R=0,re=0,ie=c?.3:1;e.pose==null?C?L=1:I?(L=n2,ne=-Math.sin(te*Math.PI)*62*e.high*ie):x<e.flub?(L=e2,R=c?0:Math.sin(x*40)*3*(e.flub-x)*2):L=ee?Math.floor(d)%4==3?3:Ey:x<e.big?Ey:x<e.play?e.pf:_===1&&D&&M(x)?Ty+(A&1):!D||F>2.4&&x-e.last>1.4?t2:wy+h:L=e.pose;let ae=!1;if(_===1&&m&&D&&e.pose==null&&!C&&!I&&x>=e.flub&&P(x)){let t=j[A],n=N(x);t&&t[1]-t[0]>1.05&&x>t[0]+.16&&x<t[1]-.1&&n>1&&n!==6?L=A&1?3:Ey:(L=Ty,ae=!0),e.lip=n}if(_===1&&m){let e=ae?m:f[1];n.book!==e&&n.use(e)}if(e.jump>0&&te>=1&&!e.down&&(e.down=!0,e.sv-=2.2),I&&(e.down=!1),L!==e.face&&(L!==n2&&e.face!==n2&&(e.sv+=L===t2?.8:1.1),e.face=L),!C&&L!==n2){let e=L===t2?.35:L>=Ty&&L<=Ey?1.25:1;ne+=Math.sin(Math.min(1,p*1.9)*Math.PI)*-7*e*ie,re+=(h?1:-1)*Math.sin(Math.min(1,p*1.4)*Math.PI)*.012*e*ie*(_===2?.35:1)}ee&&!c&&(R+=Math.sin(x*44)*1.3);let oe=1-(1-e.k)**3,z=Math.max(1-oe,e.off),se=l.scale*i2(1,.64,e.tiny=r2((e.tiny??+O(l.small,x,_))+(O(l.small,x,_)?t:-t)/.3));n.s=e.s*se*(ae?g:1),n.sy=1+e.sq,n.sx=1-e.sq*.7,n.frame=ae?e.lip:L,n.r=re,n.x=e.side*(r1.x-e.x*(.25+.75*se))+R+e.side*z*640,n.y=e.y+(1-se)*(_===1||_===2?190:0)+ne*(.4+.6*se)+e.low*26+(r.shake>.01?Math.sin(x*37+_)*r.shake*6:0),n.on=z<.995;let ce=l.dim*i2(1,.62,e.low)*(1-s)*(1+r.kick*.06);n.amb.setRGB(o.r*ce,o.g*ce,o.b*ce),n.mono=r2(Math.max(1-(i.cur.live[_]??1),e.low*.55)),n.u.wash.value.copy(v),n.u.washK.value=Math.max(u,c?0:S);let le=n.u.edge.value;le.copy(y[_]),w&&le.lerp(b,.6+.4*Math.sin(x*14+_)),le.lerp(v,r2(e.lit));let ue=(1-s)*i2(1,.35,Math.max(n.mono,1-Math.min(1,o.r+.15)));le.multiplyScalar(i2(ue,1,u)),n.u.edgeW.value=(6+e.lit*4)*(.6+.4*se),n.put()}},end(){_.forEach(e=>e.f.drop(!0)),u.removeFromParent()}};return F}var o2={cal:{font:`HandCal`,ink:`#b3201c`,size:.74,speed:30,drop:.16},wes:{font:`HandWes`,ink:`#17462f`,size:1,speed:26,fat:.9,drop:0},mo:{font:`HandMo`,ink:`#1d3f8f`,size:.92,speed:19,fat:.5,drop:.02},tyler:{font:`HandTyler`,ink:`#3d3530`,size:1.2,speed:34,fat:.4,drop:.02},june:{font:`HandJune`,ink:`#1a1512`,size:.84,speed:24,drop:0},typed:{font:`Typed`,ink:`#2b2520`,size:.86,speed:22,drop:0},ray:{font:`Marker`,ink:`#2a2724`,size:.72,speed:15,drop:.05},trent:{font:`Marker`,ink:`#e2601a`,size:.9,speed:12,drop:0},bex:{font:`HandJune`,ink:`#7a1262`,size:.8,speed:26,drop:0}},s2=[{id:`wes`,name:`Wes`,color:`#3fce6a`,safe:`#00b894`},{id:`cal`,name:`Cal`,color:`#ff4b33`,safe:`#e0562b`},{id:`tyler`,name:`Tyler`,color:`#ffcb2e`,safe:`#ffe14d`},{id:`mo`,name:`Mo`,color:`#3f9dff`,safe:`#3f7bff`}],c2=(e,t=0,n=1)=>e<t?t:e>n?n:e,l2=(e,t,n)=>e+(t-e)*n,u2={out:e=>1-(1-e)**3,in:e=>e*e*e,both:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,back:e=>1+2.2*(e-1)**3+1.2*(e-1)**2,slam:e=>e<.22?l2(2.4,.94,(e/.22)**2):1-.06*Math.exp(-(e-.22)*9)*Math.cos((e-.22)*26)};function d2(e=1){let t=typeof e==`string`?[...e].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619),0x811c9dc5):e*7919+13;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var f2=e=>new Promise(t=>setTimeout(t,e)),p2=()=>window.GM_BASE??`./`??`./`,m2=e=>`${p2()}ui/${e}`;function h2(e=``,t={},n,r){let i=document.createElement(`div`);return i.className=e,_2(i,t),r!=null&&(i.textContent=r),n?.append(i),i}var g2=new Set([`left`,`top`,`width`,`height`,`fontSize`,`right`,`bottom`,`letterSpacing`,`padding`,`borderRadius`,`lineHeight`]);function _2(e,t){for(let n in t){let r=t[n];n.startsWith(`--`)?e.style.setProperty(n,r):e.style[n]=typeof r==`number`&&g2.has(n)?r+`px`:r}return e}var v2=(e,t={},n)=>{let r=new Image;return r.src=m2(e),r.draggable=!1,r.className=`a`,_2(r,t),n?.append(r),r},y2=()=>Promise.all([`Anton`,`Bowlby`,`Passion`,`HandCal`,`HandWes`,`HandMo`,`HandTyler`,`HandJune`,`Typed`,`Plate`,`Dymo`,`Marker`].map(e=>document.fonts.load(`40px ${e}`,`Aa$1`)));function b2(e,{open:t=!1,z:n=10}={}){getComputedStyle(e).position===`static`&&(e.style.position=`relative`);let r=h2(`gm`+(t?` open`:``),{zIndex:n},e);r.k=1;let i=()=>{let t=e.clientWidth||innerWidth,n=e.clientHeight||innerHeight,i=Math.min(t/1920,n/1080);r.k=i,r.style.transform=`translate(${(t-1920*i)/2}px,${(n-1080*i)/2}px) scale(${i})`};i();let a=new ResizeObserver(i);return a.observe(e),r.at=e=>{let t=r.getBoundingClientRect();return[(e.clientX-t.left)/r.k,(e.clientY-t.top)/r.k]},r.gone=()=>{a.disconnect(),r.remove()},r}var x2=null,S2={spb:60/92,beat0:0,now:()=>performance.now()/1e3},C2={follow(e){x2=e},get spb(){let e=(x2??S2).spb;for(;e<.3;)e*=2;return e},now(){let e=x2??S2;return(e.now()-(e.beat0??0))/C2.spb},get on(){return!!x2},phase(){let e=C2.now();return e-Math.floor(e)},pulse(e=5){return Math.exp(-C2.phase()*e)},swing(e=2){return Math.sin(C2.now()/e*Math.PI*2)},next(e=2,t=.2){let n=C2.now()*e;return Math.min(t,(Math.ceil(n+.02)-n)/e*C2.spb)}},w2={level:`easy`,speed:5,music:.8,effects:.8,calm:!1,contrast:!1,keys:[`KeyD`,`KeyF`,`KeyJ`,`KeyK`]},T2=`gm_settings`,E2=new Set,e4;try{e4={...w2,...JSON.parse(localStorage.getItem(T2)??`{}`)}}catch{e4={...w2}}{let e=(e,t,n)=>{typeof e4[e]==`number`&&e4[e]>=t&&e4[e]<=n||(e4[e]=w2[e])};e(`speed`,1,10),e(`music`,0,1),e(`effects`,0,1),[`easy`,`medium`,`hard`,`expert`].includes(e4.level)||(e4.level=w2.level);for(let e of[`calm`,`contrast`])e4[e]=e4[e]===!0;Array.isArray(e4.keys)&&new Set(e4.keys.filter(e=>typeof e==`string`&&e)).size===4&&e4.keys.length===4||(e4.keys=[...w2.keys])}matchMedia?.(`(prefers-reduced-motion: reduce)`).matches&&localStorage.getItem(T2)==null&&(e4.calm=!0);var t4={get:()=>({...e4,keys:[...e4.keys],offset:parseFloat(localStorage.getItem(`gm_offset`))||0}),set(e){let{offset:t,...n}=e;t!==void 0&&localStorage.setItem(`gm_offset`,String(t)),Object.assign(e4,n),localStorage.setItem(T2,JSON.stringify(e4));let r=t4.get();return E2.forEach(t=>t(r,e)),r},on(e){return E2.add(e),()=>E2.delete(e)},reset(){return t4.set({...w2,offset:0})}},n4=()=>e4.calm,r4=e=>e.replace(/^Key|^Digit/,``).replace(`Arrow`,``).replace(`Semicolon`,`;`).replace(`Comma`,`,`).replace(`Period`,`.`).replace(`Slash`,`/`).replace(`Quote`,`'`).replace(`BracketLeft`,`[`).replace(`BracketRight`,`]`).toUpperCase(),i4=(e=e4.contrast)=>s2.map(t=>e?t.safe:t.color),a4={enter:`A`,esc:`B`,"any key":`any button`},o4=!1,s4=()=>o4,c4=e=>o4?a4[e]??e:e;function l4(e){if(e!==o4){o4=e;for(let e of document.querySelectorAll(`[data-cap]`))e.textContent=c4(e.dataset.cap)}}addEventListener(`keydown`,()=>l4(!1),!0),setInterval(()=>{for(let e of navigator.getGamepads?.()??[])e?.connected&&e.buttons.some(e=>e.pressed||e.value>.5)&&l4(!0)},40);function u4(e,{any:t,start:n=`yes`}={}){let r={ArrowLeft:`left`,ArrowRight:`right`,ArrowUp:`up`,ArrowDown:`down`,KeyA:`left`,KeyW:`up`,KeyS:`down`,KeyD:`left`,KeyK:`right`,KeyF:`yes`,KeyJ:`yes`,Enter:`yes`,Space:`yes`,Escape:`no`,Backspace:`no`},i=[],a=(e,t,n)=>{e.addEventListener(t,n),i.push(()=>e.removeEventListener(t,n))},o={},s=!0,c=t=>{s&&(o[t]||(o[t]={t:performance.now(),n:0},e(t,!1)))},l=e=>{delete o[e]};a(window,`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey||!s)return;let n=r[e.code];l4(!1),p.pad=!1,t&&!e.repeat&&t(e,n),n&&(e.preventDefault(),e.repeat||c(n))}),a(window,`keyup`,e=>{let t=r[e.code];t&&l(t)}),a(window,`blur`,()=>{for(let e in o)delete o[e]});let u={},d=!0,f=setInterval(()=>{let r=[...navigator.getGamepads?.()??[]].find(e=>e?.connected);if(r){let e=e=>!!r.buttons[e]?.pressed||(r.buttons[e]?.value??0)>.5,i=r.axes[0]??0,a=r.axes[1]??0,o={left:e(14)||e(4)||i<(u.left?-.35:-.55),right:e(15)||e(5)||i>(u.right?.35:.55),up:e(12)||a<(u.up?-.35:-.55),down:e(13)||a>(u.down?.35:.55),yes:e(0)||n===`yes`&&e(9),no:e(1)||n===`no`&&e(9),else:r.buttons.some((t,n)=>![0,1,4,5,9,12,13,14,15].includes(n)&&e(n))};d&&=(Object.assign(u,o),!1);for(let e in o)o[e]!==u[e]&&(u[e]=o[e],o[e]?(l4(!0),p.pad=!0,t&&s&&t({pad:!0},e===`else`?void 0:e),e!==`else`&&c(e)):l(e))}let i=performance.now();for(let t in o)if(t!==`yes`&&t!==`no`&&s){let n=o[t];i-n.t>340+n.n*110&&(n.n++,e(t,!0))}},8);i.push(()=>clearInterval(f));let p={pad:!1,held:o,get live(){return s},set live(e){if(s=e,!e)for(let e in o)delete o[e]},end(){i.forEach(e=>e())}};return p}function d4(e){let t,n=performance.now(),r=n,i=!0,a=o=>{if(!i)return;t=requestAnimationFrame(a);let s=Math.min(.05,(o-r)/1e3);r=o,e((o-n)/1e3,s)};return t=requestAnimationFrame(a),()=>{i=!1,cancelAnimationFrame(t)}}var f4={dontwait:[`#0D0A14`,`#FFF0D2`,`#FF5147`,`#5B2A4A`,`#FFC93C`],secondfav:[`#050E18`,`#E4F1E6`,`#0F3A5C`,`#1FA39B`,`#FFC861`],hatesher:[`#170A1A`,`#F6E7C8`,`#F4481E`,`#5A2A6E`,`#FFA93A`],allwegot:[`#120806`,`#F1E2BC`,`#F5C211`,`#C4161C`,`#FF7A1A`],weird:[`#0B0718`,`#E9E6FF`,`#3B1E6D`,`#3F7BFF`,`#FFB08A`],hangout:[`#0A1A1E`,`#FBEACB`,`#FF5C8A`,`#0F6C70`,`#F2B872`],couldntcare:[`#0A0611`,`#F3FBFF`,`#FF1E8C`,`#12D8CF`,`#FFC51F`],nothingtodo:[`#2A1B12`,`#FFF6DF`,`#F5B83D`,`#6F93AE`,`#D9713C`],potential:[`#07060E`,`#F6EAF2`,`#FFA987`,`#A58BE0`,`#2A2050`],lastweekend:[`#08071A`,`#FFF3D6`,`#231C5C`,`#A887E6`,`#FFB52E`],between:[`#15100E`,`#F3E6C8`,`#7A5438`,`#35606B`,`#FFB84D`],static:[`#0b0b0d`,`#d9d6cf`,`#3a3a40`,`#6e6d73`,`#a5a3a4`]},p4=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),m4=e=>{let[t,n,r]=p4(e);return .3*t+.59*n+.11*r},h4=e=>`#`+e.map(e=>Math.round(Math.max(0,Math.min(1,e))*255).toString(16).padStart(2,`0`)).join(``),g4=(e,t,n)=>{let r=p4(e),i=p4(t);return h4(r.map((e,t)=>e+(i[t]-e)*n))},_4={dontwait:`#FF5147`,secondfav:`#FFC861`,hatesher:`#F4481E`,allwegot:`#C4161C`,weird:`#FFB08A`,hangout:`#FF5C8A`,couldntcare:`#FF1E8C`,nothingtodo:`#D9713C`,potential:`#FFA987`,lastweekend:`#FFB52E`,between:`#FFB84D`,static:`#6e6d73`},v4=(e,t)=>{let[n,r,i]=t.sort((e,t)=>m4(e)-m4(t));return m4(n)>.34?[g4(e,n,.42),m4(r)-m4(n)<.12?n:g4(n,r,.3),i]:[n,r,i]},y4=Object.fromEntries(Object.entries(f4).map(([e,[t,n,r,i,a]])=>[e,{ink:t,paper:n,a:r,b:i,c:a,ramp:[t,...v4(t,[r,i,a]),n],loud:_4[e]}])),b4=e=>{let t=y4[e]??y4.between;return{"--ink":t.ink,"--paper":t.paper,"--lo":t.ramp[1],"--mid":t.ramp[2],"--hi":t.ramp[3],"--loud":t.loud}},x4=[{id:`dontwait`,title:`Don't Wait Up`,lines:[`DON'T`,`WAIT UP`],mhz:88.1,hand:`cal`,time:`2:45`},{id:`secondfav`,title:`Your Second Favorite Guy`,lines:[`YOUR SECOND`,`FAVORITE GUY`],mhz:90.3,hand:`wes`,time:`3:45`},{id:`hatesher`,title:`Everybody Hates Her`,lines:[`EVERYBODY`,`HATES HER`],mhz:92.5,hand:`mo`,time:`2:19`},{id:`allwegot`,title:`All We Got`,lines:[`ALL WE`,`GOT`],mhz:94.7,hand:`cal`,time:`2:45`},{id:`weird`,title:`Don't Make It Weird`,lines:[`DON'T MAKE`,`IT WEIRD`],mhz:96.3,hand:`june`,time:`2:40`},{id:`hangout`,title:`We Used to Hang Out`,lines:[`WE USED TO`,`HANG OUT`],mhz:98.9,hand:`tyler`,time:`3:15`},{id:`couldntcare`,title:`Couldn't Care Less`,lines:[`COULDN'T`,`CARE LESS`],mhz:100.7,hand:`mo`,time:`3:20`},{id:`nothingtodo`,title:`Nothing to Do`,lines:[`NOTHING`,`TO DO`],mhz:102.9,hand:`tyler`,time:`2:22`},{id:`potential`,title:`So Much for Potential`,lines:[`SO MUCH FOR`,`POTENTIAL`],mhz:105.1,hand:`cal`,time:`3:03`},{id:`lastweekend`,title:`Last Good Weekend`,lines:[`LAST GOOD`,`WEEKEND`],mhz:107.3,hand:`cal`,time:`2:48`}],S4=t({LOOK:()=>r3,layout:()=>i3,pieces:()=>d3,print:()=>u3,ready:()=>E4}),C4={bowlby:`BowlbyOne-Regular`,passion:`PassionOne-Black`,anton:`Anton-Regular`},w4=new Map;async function T4(e){let t=new DataView(await(await fetch(`${p2()}fonts/${C4[e]}.ttf`)).arrayBuffer()),n={};for(let e=0,r=t.getUint16(4);e<r;e++){let r=12+e*16;n[String.fromCharCode(...[0,1,2,3].map(e=>t.getUint8(r+e)))]=t.getUint32(r+8)}let r=t.getUint16(n.head+18),i=t.getInt16(n.head+50),a=t.getUint16(n.hhea+34),o=e=>i?t.getUint32(n.loca+e*4):t.getUint16(n.loca+e*2)*2,s=0;for(let e=0,r=t.getUint16(n.cmap+2);e<r;e++){let r=n.cmap+t.getUint32(n.cmap+8+e*8);t.getUint16(r)===4&&(s=r)}let c=t.getUint16(s+6)/2,l=e=>{for(let n=0;n<c;n++)if(e<=t.getUint16(s+14+n*2)){let r=t.getUint16(s+16+c*2+n*2);if(e<r)return 0;let i=s+16+c*6+n*2,a=t.getUint16(i);return a?t.getUint16(i+a+(e-r)*2):e+t.getUint16(s+16+c*4+n*2)&65535}return 0},u=e=>{let r=n.glyf+o(e);if(o(e)===o(e+1))return[];let i=t.getInt16(r),a=r+10;if(i>=0){let e=[];for(let n=0;n<i;n++,a+=2)e.push(t.getUint16(a));a+=2+t.getUint16(a);let n=i?e[i-1]+1:0,r=[];for(;r.length<n;){let e=t.getUint8(a++);if(r.push(e),e&8)for(let n=t.getUint8(a++);n--;)r.push(e)}let o=(e,n)=>{let i=0;return r.map(r=>{if(r&e){let e=t.getUint8(a++);i+=r&n?e:-e}else r&n||(i+=t.getInt16(a),a+=2);return i})},s=o(2,16),c=o(4,32);return e.map((t,n)=>{let i=[];for(let a=n?e[n-1]+1:0;a<=t;a++)i.push([s[a],-c[a],r[a]&1]);return i})}let s=[];for(let e=!0;e;){let n=t.getUint16(a),r=t.getUint16(a+2);a+=4;let i,o,c=[1,0,0,1];n&1?(i=t.getInt16(a),o=t.getInt16(a+2),a+=4):(i=t.getInt8(a),o=t.getInt8(a+1),a+=2);let l=()=>{let e=t.getInt16(a)/16384;return a+=2,e};if(n&8){let e=l();c=[e,0,0,e]}else n&64?c=[l(),0,0,l()]:n&128&&(c=[l(),l(),l(),l()]);for(let e of u(r))s.push(e.map(([e,t,n])=>[e*c[0]+i,t*c[3]-o,n]));e=!!(n&32)}return s};return{em:r,wide:e=>t.getUint16(n.hmtx+Math.min(l(e),a-1)*4)/r,shape:e=>u(l(e)).map(e=>e.map(([e,t,n])=>[e/r,t/r,n]))}}var E4=(...e)=>Promise.all((e.length?e:Object.keys(C4)).map(async e=>{w4.has(e)||w4.set(e,await T4(e))}));function e3(e,t){let n=[],r=e.length;if(!r)return n;let i=e.findIndex(e=>e[2]),a=i<0?[(e[0][0]+e[r-1][0])/2,(e[0][1]+e[r-1][1])/2]:e[i];i<0&&(i=r-1);let o=a;n.push([o[0],o[1]]);let s=(e,r,i)=>{let a=Math.hypot(i[0]-e[0],i[1]-e[1])<.06?1:t;for(let t=1;t<=a;t++){let o=t/a,s=1-o;n.push([s*s*e[0]+2*s*o*r[0]+o*o*i[0],s*s*e[1]+2*s*o*r[1]+o*o*i[1]])}};for(let t=1,c=null;t<=r;t++){let l=t===r?[...a,1]:e[(i+t)%r];if(l[2]??1)c?s(o,c,l):n.push([l[0],l[1]]),o=l,c=null;else{if(c){let e=[(c[0]+l[0])/2,(c[1]+l[1])/2];s(o,c,e),o=e}c=l}}return n}function t3(e,t,n,r){let i=[];for(let a=0;a<e.length;a++){let o=e[a],s=e[(a+1)%e.length],c=Math.hypot(s[0]-o[0],s[1]-o[1]),l=Math.max(1,Math.round(c/t)),u=-(s[1]-o[1])/(c||1),d=(s[0]-o[0])/(c||1);for(let e=0;e<l;e++){let t=e/l,a=e?(r()-.5)*2*n:0;i.push([o[0]+(s[0]-o[0])*t+u*a,o[1]+(s[1]-o[1])*t+d*a])}}return i}var n3=(e,t=0,n=0)=>{let r=new Path2D;for(let i of e)i.forEach(([e,i],a)=>a?r.lineTo(e+t,i+n):r.moveTo(e+t,i+n)),r.closePath();return r},r3={font:`bowlby`,size:200,fill:`#ff3b2a`,ink:`#120d14`,paper:`#fff0d2`,edge:.075,rim:.045,drop:[.05,.06],out:.02,snips:2,wild:.06,lean:.05,tight:.985,line:.88,slip:.012,dots:.5,specks:1,seed:1,squash:1,align:`center`,bump:.04};function i3(e,t={}){let n={...r3,...t},r=w4.get(n.font);if(!r)throw Error(`Cut font not ready: `+n.font);let i=d2(n.seed+`|`+e),a=n.size,o=[],s=Array.isArray(e)?e:String(e).split(`
`),c=0,l=0,u=[];s.forEach((e,t)=>{let o=a*(n.sizes?.[t]??1),s=0,d=[];c+=t?o*n.line*(u[t-1],1):0,[...e].forEach((e,a)=>{let c=e.codePointAt(0),l=r.wide(c)*o;if(e===` `){s+=l*.82;return}let u=.72*o,f=1+(i()-.5)*n.wild*2,p=()=>(i()-.5)*2*n.wild*o*.6,m=[[p(),p()],[p(),p()],[p(),p()],[p(),p()]],h=(i()-.5)*n.lean*2,g=(i()-.5)*2*n.bump*o,_=r.shape(c).map(e=>e3(e,n.snips)).map(e=>e.map(([e,t])=>{let r=e*o,i=t*o*f*n.squash,a=c2(r/(l||1)),s=c2(-i/u),c=(e,t)=>e+(t-e)*a;r+=c(m[0][0],m[1][0])*(1-s)+c(m[2][0],m[3][0])*s,i+=c(m[0][1],m[1][1])*(1-s)+c(m[2][1],m[3][1])*s;let d=l/2,p=-u/2,_=r-d,v=i-p;return[d+_*Math.cos(h)-v*Math.sin(h),p+_*Math.sin(h)+v*Math.cos(h)+g]}));d.push({ch:e,x:s,cs:_,w:l,row:t,i:a,s:o}),s+=l*n.tight}),u.push({line:d,w:s,y:c}),l=Math.max(l,s)});for(let e of u){let t=n.align===`center`?(l-e.w)/2:n.align===`right`?l-e.w:0;for(let n of e.line){let r=n.cs.map(r=>t3(r.map(([r,i])=>[r+n.x+t,i+e.y]),Math.max(5,a*.055),a*.0055,i)),s=1e9,c=-1e9,l=1e9,u=-1e9;for(let e of r)for(let[t,n]of e)s=Math.min(s,t),c=Math.max(c,t),l=Math.min(l,n),u=Math.max(u,n);o.push({...n,cs:r,x0:s,x1:c,y0:l,y1:u,seed:Math.floor(i()*1e6)})}}return{o:n,letters:o,x0:Math.min(...o.map(e=>e.x0)),x1:Math.max(...o.map(e=>e.x1)),y0:Math.min(...o.map(e=>e.y0)),y1:Math.max(...o.map(e=>e.y1))}}function a3(e,t,n,r,i=.5){e.fillStyle=n;let a=Math.max(5,r*.046),[o,s,c,l]=t,u=l-s;e.beginPath();for(let t=-2,n=s;n<l+a;n+=a*.5,t++)for(let r=o+(t&1?a/2:0);r<c+a;r+=a){let t=c2((n-s)/u*1.5-.82)*i*1.7,o=a*.56*Math.sqrt(t);o>.5&&(e.moveTo(r+o,n),e.arc(r,n,o,0,7))}e.fill()}function o3(e,t,n,r,i){let a=n.size,o=n3(t.cs,r,i),s=d2(t.seed),c=Array.isArray(n.fill)?n.fill[(t.i+t.row*3)%n.fill.length]:n.fill;if(e.save(),e.strokeStyle=n.ink,e.lineWidth=a*.055,e.lineJoin=`miter`,e.miterLimit=2,e.stroke(o),e.translate(a*n.slip*.8,-a*n.slip*.6),e.fillStyle=c,e.fill(o,`nonzero`),e.clip(o,`nonzero`),n.dots&&a3(e,[t.x0+r,t.y0+i,t.x1+r,t.y1+i],n.shade??g4(c,n.ink,.55),a,n.dots),n.specks){e.fillStyle=n.ink;let o=(t.x1-t.x0)*(t.y1-t.y0)/(a*a),c=Math.round(46*o*n.specks);for(let n=0;n<c;n++){let n=t.x0+r+s()*(t.x1-t.x0),o=t.y0+i+s()*(t.y1-t.y0),c=s()**3*a*.014+a*.0025;e.beginPath(),e.ellipse(n,o,c*(1+s()),c,s()*3,0,7),e.fill()}e.strokeStyle=n.paper,e.globalAlpha=.55,e.lineWidth=a*.006;for(let o=0;o<2*n.specks;o++){let n=t.x0+r+s()*(t.x1-t.x0),o=t.y0+i+s()*(t.y1-t.y0);e.beginPath(),e.moveTo(n,o),e.lineTo(n+(s()-.3)*a*.16,o+(s()-.5)*a*.09),e.stroke()}}e.restore()}var s3=e=>e.size*(e.edge+e.rim+Math.max(Math.abs(e.drop[0]),Math.abs(e.drop[1]))+.03),c3=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=Math.ceil(e*n),r.height=Math.ceil(t*n),r.style.width=e+`px`,r.style.height=t+`px`;let i=r.getContext(`2d`);return i.scale(n,n),i.lineJoin=`round`,[r,i]};function l3(e,t,n,r,i,a){let o=n.size,s=t.map(e=>n3(e.cs,r,i));if(e.lineJoin=`miter`,e.miterLimit=2.2,a!==`ink`&&n.edge){e.strokeStyle=e.fillStyle=n.paper,e.lineWidth=2*o*(n.edge+n.rim);for(let t of s)e.stroke(t),(n.drop[0]||n.drop[1])&&(e.save(),e.translate(o*n.drop[0],o*n.drop[1]),e.stroke(t),e.restore()),e.fill(t)}if(a!==`paper`){e.strokeStyle=e.fillStyle=n.ink,e.lineWidth=2*o*n.edge;let t=Math.max(1,Math.round(Math.hypot(...n.drop)*o/4));for(let r of s)for(let i=0;i<=t;i++)e.save(),e.translate(o*n.drop[0]*i/t,o*n.drop[1]*i/t),e.stroke(r),e.fill(r),e.restore()}}function u3(e,t={},n=Math.min(2,(window.devicePixelRatio||1)*1.25)){let r=i3(e,t),i=s3(r.o),a=r.x1-r.x0+i*2,o=r.y1-r.y0+i*2,[s,c]=c3(a,o,n),l=i-r.x0,u=i-r.y0;l3(c,r.letters,r.o,l,u,`paper`),l3(c,r.letters,r.o,l,u,`ink`);for(let e of r.letters)o3(c,e,r.o,l,u);return Object.assign(s,{w:a,h:o})}function d3(e,t={},n=Math.min(2,(window.devicePixelRatio||1)*1.25)){let r=i3(e,t),i=s3(r.o);return{w:r.x1-r.x0+i*2,h:r.y1-r.y0+i*2,letters:r.letters.map(e=>{let t=e.x1-e.x0+i*2,a=e.y1-e.y0+i*2,[o,s]=c3(t,a,n),[c,l]=c3(t,a,n);return l3(s,[e],r.o,i-e.x0,i-e.y0,`paper`),l3(l,[e],r.o,i-e.x0,i-e.y0,`ink`),o3(l,e,r.o,i-e.x0,i-e.y0),{ch:e.ch,i:e.i,row:e.row,x:e.x0-r.x0,y:e.y0-r.y0,w:t,h:a,back:o,front:c}})}}var f3={dontwait:[[25.7,`trent`],[85.3,`five`,{lanes:[0,3]}],[140.6,`bounce`,{len:10.2,extra:!0}]],secondfav:[[36.4,`raccoon`],[77.3,`wipe`],[150.9,`string`,{lane:0,extra:!0}]],hatesher:[[38.6,`tacos`,{n:4}],[60.1,`bounce`,{len:9.1,word:`STOMP!`,extra:!0}],[96.5,`hey`,{n:3,first:5,step:4}]],allwegot:[[4.4,`hey`,{at:[7.04,14.27,15.07,15.87],mute:!0}],[57.4,`surf`],[143.9,`five`,{lanes:[1,2],extra:!0}]],weird:[[28.6,`popcorn`],[70.6,`balloon`,{lane:2,extra:!0}],[110.4,`remote`,{len:11.4}]],hangout:[[46.8,`balloon`,{lane:1}],[68.4,`five`,{lanes:[2,3],alone:3}],[174.4,`five`,{lanes:[2,3],extra:!0}]],couldntcare:[[5.24,`bex`,{until:13.04}],[49.5,`string`,{lane:0,extra:!0}],[113.3,`hair`]],nothingtodo:[[6.2,`trent`,{extra:!0}],[107.9,`carla`],[123.8,`tacos`]],potential:[[26.5,`mom`,{until:35.01}],[70,`trent`,{night:!0}],[100.2,`balloon`,{lane:1,extra:!0}]],lastweekend:[[43.8,`raccoon`,{extra:!0}],[71.9,`tacos`,{n:4}],[89.8,`trent`],[105.6,`hey`,{n:3}],[119.1,`five`,{lanes:[0,3]}]]},p3=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),m3=(e,t,n)=>e+(t-e)*n,h3=e=>(e=p3(e))*e*(3-2*e);async function g3({S:e,id:t,show:n={},base:r,world:i,hw:a,judge:o,calm:s,level:c,from:l=0,bot:u=!1,flop:d=!1}){let f=c===`easy`,p=y4[t]??y4.dontwait,m=e.song.spb,h=(n.surprises??f3[t]??[]).filter(([e,t,n])=>w3[t]&&e>l-.3&&!(f&&n?.extra)).sort((e,t)=>e[0]-t[0]);if(!h.length)return null;let g=new aa,_={},v=new Map,y=[],b=[],x=[],S=i.r,C={did:0,of:0};a.scene.add(g);let w=0,T=0,E=0,D=7,O=()=>(D=D*16807%0x7fffffff)/0x7fffffff;await Promise.all([new FontFace(`Loud`,`url(${r}fonts/BowlbyOne-Regular.ttf)`).load().then(e=>document.fonts.add(e)).catch(()=>{}),...[...new Set(h.flatMap(([,e,t])=>w3[e].books?.(t??{})??[]))].map(async e=>{_[e]=await t1(e,r,S)}),iv(...new Set(h.flatMap(([,e,t])=>w3[e].voices?.(t??{})??[])))]);let k=(e,t=178,n=p.loud)=>{let r=e+t+n;if(!v.has(r)){let i=u3(e,{size:t,fill:n,ink:p.ink,paper:p.paper,seed:3},1);v.set(r,n1(i,i.w,i.h,S))}return v.get(r)},A=(e,t,n,r)=>{if(!v.has(e)){let i=document.createElement(`canvas`);i.width=t,i.height=n,r(i.getContext(`2d`),t,n),v.set(e,n1(i,t,n,S))}return v.get(e)},j=t=>{let n=e.keyName(t);return A(`cap`+t+n,150,160,e=>{e.fillStyle=`#120d14`,e.beginPath(),e.roundRect(3,3,144,154,30),e.fill(),e.fillStyle=[`#35c46a`,`#ff4b33`,`#ffc21a`,`#3f9dff`][t],e.beginPath(),e.roundRect(13,13,124,126,20),e.fill(),e.fillStyle=`#fff3da`,e.beginPath(),e.roundRect(24,20,102,100,16),e.fill(),e.fillStyle=`#120d14`,e.textAlign=`center`,e.textBaseline=`middle`;let r=78;for(e.font=`${r}px Loud`;e.measureText(n).width>92&&r>20;)e.font=`${r-=4}px Loud`;e.fillText(n,75,73)})},M=(e,t)=>A(`arm`+e+t,1160,Math.round(_.g_arms.h*600/_.g_arms.w),(n,r,i)=>{let a=_.g_arms,o=e+(t?4:0),s=o%a.c*a.w,c=(o/a.c|0)*a.h,l=600/a.w,u=document.createElement(`canvas`);u.width=a.w,u.height=a.h;let d=u.getContext(`2d`,{willReadFrequently:!0});d.drawImage(a.tex.image,s,c,a.w,a.h,0,0,a.w,a.h);let f=d.getImageData(0,0,a.w,a.h).data,p=e=>{let t=0;for(let n=0;n<a.h;n++)f[(n*a.w+e)*4+3]>220&&t++;return t},m=e<2?0:a.w-1,h=e<2?1:-1;for(;p(m)<a.h*.06&&m>0-h&&m<a.w-1;)m+=h;m+=h*5,e<2?(n.drawImage(u,0,0,a.w,a.h,r-600,0,600,i),n.clearRect(0,0,r-600+m*l,i),n.drawImage(u,m,0,1,a.h,0,0,r-600+m*l+1,i)):(n.drawImage(u,0,0,a.w,a.h,0,0,600,i),n.clearRect(m*l,0,r,i),n.drawImage(u,m,0,1,a.h,m*l-1,0,r,i))}),N=e=>A(`gem`+e,260,120,t=>{let n=(e,n,r,i,a,o)=>{t.fillStyle=o,t.beginPath(),t.roundRect(e,n,r,i,a),t.fill()};n(3,3,254,114,26,`#120d14`),n(16,16,228,90,18,e),t.fillStyle=`rgba(18,13,20,.45)`,t.fillRect(18,80,224,24),n(16,16,228,68,18,e),n(62,32,136,32,12,`#fff3da`)}),P=e=>A(`star`+e,320,320,t=>{let n=(e,n)=>{t.beginPath();for(let r=0;r<28;r++){let i=r/28*Math.PI*2,a=r&1?n:e*(.82+.18*(r*7%5)/4);t.lineTo(160+Math.cos(i)*a,160+Math.sin(i)*a)}t.closePath()};t.fillStyle=`#120d14`,n(156,100),t.fill(),t.fillStyle=e,n(140,88),t.fill(),t.fillStyle=`#fff3da`,n(88,50),t.fill()}),F={S:e,hw:a,judge:o,world:i,calm:s,easy:f,spb:m,level:c,word:k,drawn:A,books:_,rnd:O,get t(){return w},get band(){return e.band},get speed(){return a.cur.speed},armOf:M,gem:N,beat(t,n=1){return e.timeOf(Math.round(e.beatOf(t)*n)/n)},act(e,t,n={}){let r=typeof t==`string`?_[t]:t;if(!r)return null;let i=o1(r,{order:2.6,...n});return i.y=-2e3,i.put(),g.add(i.mesh),e.all.push(i),i},lose(e,t){let n=e.all.indexOf(t);n>=0&&e.all.splice(n,1),t.drop()},place(e,t,n,r,i=0){let o=a.spot(t,n,i),s=540/Math.tan(a.cam.fov*Math.PI/360)*o.s;return e.x=(o.x-.5)*2*r1.x,e.y=o.y*1080,e.s=r*s/e.book.h,e},lanes(e,t){return e*Math.tan(a.cam.fov*Math.PI/360)/540/a.spot(1.5,t,0).s},at(e,t){x.push([T+e,t])},big(e,{size:t=178,y:n=304,sec:r=1.1,fill:i,x:a=0,r:o=-.035,order:s=30,max:c=1300,k:l=1}={}){let u=k(e,t,i),d=o1(u,{order:s});d.s=Math.min(1,c/u.w)*l,d.x=a,d.y=n,d.r=o,g.add(d.mesh);let f={f:d,t0:T,sec:r,s:d.s,y:n,r:o,hw:u.w*d.s/2};if(e[0]!==`+`)for(let e of b)!e.burst&&e.hw&&Math.abs(e.y-n)<130&&Math.abs(e.f.x-a)<(e.hw+f.hw)*.9&&(e.sec=Math.min(e.sec,T-e.t0));return b.push(f),n>150&&n<560&&(E=Math.max(E,T+r+.2)),f},caps(e,t,{y:n=486,gap:r=150,s:i=.95}={}){return e.caps=t.map((a,o)=>({f:F.act(e,j(a),{order:31}),l:a,x:(o-(t.length-1)/2)*r,y:n,s:i,hop:0,on:!0})),e.caps},pay(e,t=0,n=560,r=!1){let i=e*(o.powered>0?2:1);o.bonus+=i,F.big(`+`+i,{size:92,x:t,y:n,sec:r?.35:.55,fill:`#ffd23f`,r:0,order:32,k:r?.68:1})},burst(e,t,n=1,r=`#ffc21a`){let i=o1(P(r),{order:7});i.x=e,i.y=t,i.r=O()*6,g.add(i.mesh),b.push({f:i,t0:T,sec:.06,s:n,y:t,burst:!0})},win(t,n,r,a={}){t.over||(t.over=`win`,C.did++,F.big(n,{size:170,sec:1.1,...a}),r&&F.pay(r,0,(a.y??318)+152),e.band?.jump(null,1.2,.6),a.hush||X.play(`confetti`,{gain:.6}),s||(i.kick=1))},fail(e,t,n={}){e.over||(e.over=`fail`,F.big(t,{size:130,sec:1.2,fill:`#cfc4b4`,...n}))},gap(t,{lanes:n=[0,1,2,3],span:r=4,div:i=1,not:a=[],apart:o=.9}={}){let s=F.beat(t,i),c=-1e9;for(let l=-Math.floor(r*i/2);l<=r*i/2;l++){let r=e.timeOf((Math.round(e.beatOf(t)*i)+l)/i);if(r<w+1.1||a.some(e=>Math.abs(e-r)<o))continue;let u=.5;for(let t of e.notes)t.ghost||t.t>r+.6||t.t+(t.len||0)<r-.6||n.includes(t.lane)&&(u=Math.min(u,r<t.t?t.t-r:Math.max(0,r-t.t-(t.len||0))));let d=u-Math.abs(l)/i*.012;d>c+1e-6&&(c=d,s=r)}return s},free(t,n,r){return!e.notes.some(e=>e.lane===n&&!e.ghost&&t>e.t-r&&t<e.t+(e.len||0)+r)},target(e,t,n,r={}){let i={t,lanes:n,win:.26,got:{},...r};return e.targets.push(i),i},shake(e){s||(i.shake=Math.max(i.shake,e))},hush(t,n=.2){let r=e.sound;F.quiet=t,t?(r.muffle?.(480,n),r.volume?.(.4,n)):(r.clear?.(.04),r.volume?.(1,.05)),e.band?.still(t)}},ee=([e,t,n={}])=>{let r=w3[t];if((r.books?.(n)??[]).some(e=>!_[e])&&!r.bare)return;let i={name:t,k:r,o:n,t0:e,all:[],targets:[],caps:[],over:!1,dead:!1};y.push(i),n.alone??C.of++,r.start(F,i,n)},te=e=>{if(!e.dead){e.dead=!0,e.k.end?.(F,e);for(let t of e.all)t.drop();e.all.length=0}};for(let[,t,n]of h)for(let r of w3[t].words?.(n??{},e)??[])Array.isArray(r)?k(...r):k(r);for(let e of[50,100,150,200,250,300,400,500,600])k(`+`+e,92,`#ffd23f`);for(let e=0;e<4;e++)j(e);if(P(`#ffc21a`),_.g_arms){for(let[,e,t]of h)if(e===`five`)for(let e of t.lanes)M(e,0),M(e,1)}let I=0,L=(t,n)=>{for(w=t,T+=n;I<h.length&&h[I][0]<=w;)ee(h[I++]);for(let e=x.length-1;e>=0;e--)x[e][0]<=T&&x.splice(e,1)[0][1]();for(let t of[...y]){let r=w-t.t0;for(let n of t.targets)if(!n.state){if(w>n.t-.1)for(let e of n.lanes)n.got[e]==null&&o.holding[e]&&(n.got[e]=w);if(u&&!d&&w>=n.t-.012)for(let t of n.lanes)n.got[t]??e.quickPress(t);n.lanes.every(e=>n.got[e]!=null)?n.state||(n.state=`hit`,t.k.hit?.(F,t,n)):w>n.t+n.win&&(n.state=`miss`,t.k.miss?.(F,t,n))}if(u&&!d&&t.k.bot?.(F,t,r,t=>e.quickPress(t)),t.k.frame(F,t,r,n)){te(t),y.splice(y.indexOf(t),1);continue}let i=e.beat;for(let e of t.caps)e.hop=Math.max(0,e.hop-n*4),e.k=p3((e.k??0)+(e.on?n:-n)*7),e.f.x=e.x,e.f.y=e.y-(s?0:i*9)+(e.hop>0?16*e.hop:0),e.f.s=e.s*e.k*(1+e.hop*.25),e.f.alpha=e.k;for(let e of t.all)e.put()}for(let e=b.length-1;e>=0;e--){let t=b[e],n=T-t.t0,r=t.f;if(t.burst){if(r.s=t.s*(n<.06?.5+n/.06*.6:1.1),r.alpha=p3(1-(n-.06)/.16),n>.22){r.drop(),b.splice(e,1);continue}r.put();continue}let i=p3((n-t.sec)/.18),a=s?1:n<.1?m3(2.1,.93,(n/.1)**1.6):1+Math.sin(Math.min(1,(n-.1)/.16)*Math.PI)*.05-.07*Math.exp(-(n-.1)*16);r.s=t.s*a*(1-i*.25),r.alpha=Math.min(1,n/.05)*(1-i),r.y=t.y-i*90-(t.up??0)*n,r.r=t.r,i>=1?(r.drop(),b.splice(e,1)):r.put()}e.hud&&(e.hud.quiet=T<E)};return{tally:C,list:h,live:y,F,press(e,t){let n=!1;for(let r of y){r.k.press?.(F,r,e,t)&&(n=!0);for(let i of r.targets){if(i.state||!i.lanes.includes(e))continue;let a=Math.abs(t-i.t);if(a<=i.win&&i.got[e]==null){i.got[e]=t,n=!0;let a=r.caps.find(t=>t.l===e&&t.on);a&&(a.hop=1)}else a<.55&&(n=!0);i.lanes.every(e=>i.got[e]!=null)&&(i.state=`hit`,r.k.hit?.(F,r,i))}}return n&&!o.would(e,t)},on(e,t){for(let n of y)n.k.on?.(F,n,e,t)},frame(e,t){try{L(e,t)}catch(e){console.warn(`surprise dropped:`,e.message);for(let e of y)try{te(e)}catch{}y.length=0}},end(){for(let e of y)te(e);y.length=0;for(let e of b)e.f.drop();F.quiet&&F.hush(!1),g.removeFromParent();for(let e of[...v.values(),...Object.values(_)])e?.tex.dispose()}}}var _3=[`#35c46a`,`#ff4b33`,`#ffc21a`,`#3f9dff`],v3=`#cfc4b4`,y3=`#ffd23f`,b3=-3.5,x3=(e,t,n,r,{speed:i=.9,d:a=2.5,h:o=2.6,fps:s=7}={})=>{t.go!==!1&&(t.x+=r*i),e.place(n,t.x,a,o),n.frame=Math.floor(e.t*s)%4},S3=({name:e,frames:t,splat:n,all:r,none:i,from:a=3,spot:o=null,small:s=.5,sound:c=`slurp`,wet:l=`splat`})=>({books:()=>[`g_bits`],words:()=>[e,r,[i,130,v3]],start(n,r,i){let o=n.easy?4:i.n??6,s=[];r.got=0,n.big(e),X.play(`whistle`,{gain:.7}),n.band?.big(a,.9),r.len=0;for(let e=0;e<o;e++){let i=r.t0+2.2+e*Math.max(1.05,n.spb*3),a=null;for(let t=0;t<4;t++){let r=(e*3+1+t)%4,o=n.gap(i,{lanes:[r],span:3,div:2,not:s,apart:.8}),c=+!!n.free(o,r,.34);if(!(n.S.hw.look.open[r]<.5||C3(n,r))&&((!a||c>a.v)&&(a={l:r,T:o,v:c}),c))break}if(!a)continue;s.push(a.T);let o=n.target(r,a.T,[a.l],{win:.2});o.f=n.act(r,`g_bits`,{order:3.6,edge:`#fff3da`,edgeW:5}),o.f.frame=t[e%t.length],o.air=1.75,o.spin=(e&1?1:-1)*4,r.len=Math.max(r.len,a.T)}},frame(e,t){let r=o?{...o}:e.band?.spot(a,.62)??{x:800,y:620};(r.x>r1.x-40||r.x<40-r1.x)&&(r.x=Math.sign(r.x)*(r1.x+60));for(let i of t.targets){let t=i.f;if(!t)continue;let o=i.t-e.t;if(i.state===`hit`){i.u=(i.u??0)+1/60,t.y-=16,t.x+=Math.sign(r.x)*9,t.s*=.95,t.alpha=1-i.u*3.4,t.alpha<=0&&(t.on=!1);continue}if(i.state===`miss`){i.u=(i.u??0)+1/60,i.wet||(i.wet=!0,t.frame=n,t.r=0,X.play(l,{gain:.5})),e.place(t,i.lanes[0],.1,1.05,.1),t.alpha=p3((1.1-i.u)*3);continue}if(o>i.air){t.on=!1;continue}t.on=!0;let c=p3((i.air-o)/.62);i.out||(i.out=!0,X.play(`whoosh_fast`,{gain:.35}),e.band?.big(a,.3)),e.place(t,i.lanes[0],o*e.speed,.92,.42);let u=t.s;c<1&&(t.x=m3(r.x,t.x,c),t.y=m3(r.y,t.y,c)-Math.sin(c*Math.PI)*190,t.s=m3(s,u,c)),t.r=c<1?i.spin*c:Math.sin(e.t*9)*.12}return e.t>t.len+1.6},hit(e,t,n){t.got++,e.pay(100,n.f?.x??0,690,!0),X.play(c,{gain:.7}),e.band?.jump(a,.7),t.targets.every(e=>e.state===`hit`)&&e.at(.25,()=>e.win(t,r,300))},miss(e,t){t.targets.every(e=>e.state)&&!t.got&&e.fail(t,i)}}),C3=(e,t)=>e.judge.absent[t],w3={trent:{books:e=>[e.night?`g_trent_night`:`g_trent`],voices:()=>[`trent_1`,`trent_6`],words:e=>[e.night?`TRENT?`:`TRENT!`,`SORRY, TRENT!`,[`BONK!`,120,y3],[`STILL LOOKING.`,130,v3]],start(e,t,n){t.f=e.act(t,n.night?`g_trent_night`:`g_trent`,{edge:`#fff3da`,edgeW:5,foot:!0}),t.x=-2.5,t.hits=0,t.mode=`walk`,t.u=0,e.big(n.night?`TRENT?`:`TRENT!`),e.at(.5,()=>fv(`trent_1`,{gain:1.1}))},on(e,t,n,r){if(n!==`hit`||t.mode!==`walk`||t.hits>3||e.t-(t.last??-9)<1||Math.abs(r.note.lane-t.x)>.62)return;t.hits++,t.last=e.t,t.mode=`bonk`,t.u=0;let i=t.f.y-t.f.book.h*t.f.s*.84;e.burst(t.f.x,i,.95),e.big(`BONK!`,{size:120,x:t.f.x+235,y:i-78,sec:.35,fill:y3,r:.1}),e.pay(150,t.f.x+200,i+28,!0),X.play(`bonk`,{gain:.9}),e.band?.big(null,.4)},frame(e,t,n,r){let i=t.f;t.u+=r;let a={d:2.3,h:2.55};return t.mode===`walk`?(x3(e,t,i,r,{...a,speed:1.05}),t.x>3.9&&!t.said&&(t.said=!0,t.mode=`stop`,t.u=0,t.hits?(e.win(t,`SORRY, TRENT!`,0,{hush:!0}),e.at(.1,()=>fv(`trent_6`))):(e.fail(t,`STILL LOOKING.`),fv(`trent_6`)))):(e.place(i,t.x,a.d,a.h),t.mode===`bonk`?(i.frame=t.u<.38?4:5,i.r=t.u<.1?-.12:i.frame===5&&!e.calm?Math.sin(e.t*9)*.05:0,t.u>.95&&(t.mode=`walk`,i.r=0)):t.mode===`stop`?(i.frame=6,t.u>.9&&(t.mode=`off`)):(t.x+=r*1.5,i.frame=7,i.y-=Math.abs(Math.sin(e.t*9))*10)),t.x>6.6}},raccoon:{books:()=>[`g_raccoon`],words:()=>[`RACCOON!`,`GOT THEM BACK!`,[`HE ATE IT.`,130,v3]],start(e,t){e.big(`RACCOON!`),X.play(`raccoon`,{gain:.8}),t.jobs=[];let n=t.t0+1.2,r=e.S.notes;for(let i of r){if(t.jobs.length>=(e.easy?2:3))break;if(i.t<n+2.3||i.t>t.t0+12||i.len||i.ghost||i.any||i.big||i.auto||i.skin!=null||i.glow||i.lane!==i.who||r.some(e=>e!==i&&Math.abs(e.t-i.t)<.14))continue;let a=[1,-1,2,-2].map(e=>i.lane+e).filter(t=>t>=0&&t<4&&e.S.hw.look.open[t]>.5&&!r.some(e=>e.lane===t&&Math.abs(e.t-i.t)<.3));if(!a.length)continue;let o=a[Math.floor(e.rnd()*a.length)];t.jobs.push({n:i,by:o-i.lane,side:o>i.lane?1:-1}),i.shift=o-i.lane,n=i.t}t.jobs.length&&(t.jobs.forEach(t=>e.gem(_3[t.n.lane])),t.gem=e.act(t,e.gem(_3[t.jobs[0].n.lane]),{order:2.9}),t.gem.on=!1),t.jobs.length&&(t.f=e.act(t,`g_raccoon`,{order:2.8,edge:`#fff3da`,edgeW:5,foot:!0})),t.i=0,t.got=0},on(e,t,n,r){let i=t.jobs.find(e=>e.n===r.note);i&&!i.res&&(n===`hit`?(i.res=`hit`,t.got++,e.pay(200,e.hw.spot(r.note.lane,5,0).x*2*r1.x-r1.x,690,!0)):n===`miss`&&(i.res=`miss`,e.fail(t,`HE ATE IT.`,{y:262}),t.ate=1.6,X.play(`raccoon`,{gain:.7})),t.got===t.jobs.length&&e.at(.2,()=>e.win(t,`GOT THEM BACK!`,300)))},frame(e,t,n,r){if(!t.jobs.length)return n>1.8;let i=t.f;if(t.ate>0)return t.ate-=r,i.on=!0,i.flip=!1,e.place(i,-1.35,5,e.lanes(340,5)),i.frame=t.ate>.5?6:7,i.y+=Math.sin(e.t*24)*3,!1;let a=t.jobs[t.i];if(!a)return i.on=!1,n>3&&!t.jobs.some(e=>!e.res)||e.t>t.jobs.at(-1).n.t+2;let o=a.n.t-e.t,s=e.speed,c=2.45,l=1.9,u=1.12,d=a.n.lane;if(i.on=o<c,!i.on)return!1;let f=Math.max(4.6,o*s),p=e.lanes(m3(330,250,p3((f-6)/14)),f);i.frame=Math.floor(e.t*12)%4;let m,h=0,g=-1;if(t.gem.on=!1,o>l){let e=(c-o)/.5500000000000003;m=m3(a.side>0?7:-4,d+a.by,e),i.flip=a.side>0}else if(o>u){let t=h3((l-o)/.7799999999999998);a.took||(a.took=!0,X.play(`raccoon`,{gain:.6})),a.n.shift=a.by*(1-t),a.n.hidden=!0,g=Math.min(1,(l-o)*8,(o-u)*8),m=d+a.n.shift,i.flip=a.by>0,h=Math.abs(Math.sin(e.t*18))*.08}else{a.n.shift=0,a.n.hidden=!1;let e=(u-o)/.7200000000000001;if(m=m3(d,a.side>0?7:-4,h3((e-.25)/.75)),i.frame=e<.25?4:5,i.flip=!1,h=Math.abs(Math.sin(p3((e-.25)/.75)*Math.PI*2))*.7,e>=1)return t.i++,i.on=!1,!1}if(e.place(i,m,f+.15,p,h),g>=0){let n=t.gem;n.on=!0,n.use(e.gem(_3[a.n.lane])),n.x=i.x,n.y=i.y-i.book.h*i.s*.97*g,n.s=150/n.book.w,n.r=Math.sin(e.t*18)*.06}return!1},end(e,t){for(let e of t.jobs)e.n.shift=0,e.n.hidden=!1}},hey:{bare:!0,books:()=>[`g_fists`],words:()=>[`ALL FOUR!`,[`HEY!`,260],[`hey.`,120,v3]],start(e,t,n){e.big(`ALL FOUR!`,{y:292}),e.caps(t,[0,1,2,3]);let r=e.easy?2:n.n??2,i=e.spb*(n.step??(e.spb<.36?8:4)),a=[];t.got=0;for(let o=0;o<(e.easy?r:n.at?.length??r);o++){let r=n.at?n.at[o]:e.gap(t.t0+(n.first??2.1)+o*i,{span:3,not:a,apart:i*.6});a.push(r);let s=e.target(t,r,[0,1,2,3]);s.bar=e.hw.lie(e.hw.words(`HEY!`,{font:`Loud`,size:190,color:`#120d14`,back:y3,pad:34}),{t:r,lane:1.5,w:4.05,h:1.75,y:.02,order:2.2})}t.crowd=e.act(t,`g_fists`,{order:-.6,foot:!0}),t.up=0,t.wait=0},hit(e,t,n){t.got++,n.bar.remove(),t.up=1,t.o.mute||e.big(`HEY!`,{size:260,sec:.42,y:336}),e.pay(200,0,530),X.play(`hey`,{gain:1.1}),e.world.kick=1,e.world.split=e.calm?0:5,e.band?.jump(null,1.25,.5),t.got===t.targets.length&&(t.over=`win`,e.S.fun.tally.did++,e.at(.5,()=>X.play(`applause`,{gain:.5})))},miss(e,t,n){n.bar.alpha=.3,e.big(`hey.`,{size:120,sec:.7,fill:v3,y:360}),X.play(`cough`,{gain:.8})},frame(e,t,n,r){let i=t.targets.find(e=>!e.state);for(let r of t.caps)r.on=n<1.7||!!i&&i.t-e.t<2.6&&t.up<.3;t.up=Math.max(0,t.up-r*1.7);let a=Math.sin(Math.min(1,t.up*1.6)*Math.PI/2);t.wait=m3(t.wait,i&&i.t-e.t<1.6?1:0,1-Math.exp(-r*8));let o=t.crowd;if(o){o.s=r1.x*2.04/o.book.w,o.frame=+(a>.02);let n=o.book.h*o.s;o.x=0,o.y=a>.02?1090+n*.12+n*.5*(1-a):1090+n*(1-t.wait*.72)+Math.sin(e.t*11)*10,o.on=a>.02||t.wait>.03}return!i&&t.up<=0&&e.t>t.targets.at(-1).t+.8},end(e,t){for(let e of t.targets)e.bar.mesh.parent&&e.bar.remove()}},five:{books:()=>[`g_arms`],words:()=>[`HIGH FIVE!`,`SMACK!`,[`LEFT HANGING.`,130,v3]],start(e,t,n){e.big(`HIGH FIVE!`,{y:292}),e.caps(t,n.lanes);let r=e.gap(t.t0+2.3,{lanes:n.lanes,span:4});t.q=e.target(t,r,n.lanes,{win:.28});let[i,a]=n.lanes;t.bar=e.hw.lie(e.hw.words(`HIGH FIVE`,{font:`Loud`,size:150,color:`#120d14`,back:`#fff3da`,pad:34}),{t:r,lane:(i+a)/2,w:a-i+1.02,h:1.2,y:.02,order:2.2});let o=(n,r)=>{let i=e.act(t,e.armOf(n,0),{order:6.5,edge:[`#35c46a`,`#ff4b33`,`#ffc21a`,`#3f9dff`][n],edgeW:6});return i.who=n,i.side=r,i.flip=n<2!=r<0,i};t.arms=[o(i,-1),n.alone===a?null:o(a,1)],t.k2=0},hit(e,t){t.bar.mesh.parent&&t.bar.remove(),t.o.alone==null?(t.slap=1,e.burst(0,372,1.7),X.play(`clap_one`,{gain:1.2}),X.play(`punch`,{gain:.5}),e.shake(.5),e.win(t,`SMACK!`,500,{y:500,sec:.8})):(t.sad=!0,e.at(.55,()=>{e.fail(t,`LEFT HANGING.`),X.play(`aww`,{gain:.7})}))},miss(e,t){t.sad=!0,e.fail(t,`LEFT HANGING.`),X.play(`aww`,{gain:.7})},frame(e,t,n,r){let i=t.q.t-e.t;t.caps.forEach(e=>{e.on=!t.q.state}),t.k2=p3(t.k2+(t.q.state&&e.t>t.q.t+(t.sad?1.5:.45)?-r*3:r*1.6));let a=h3(t.k2),o=t.slap?1:p3(1-i/.3)*.5;return t.slap&&=Math.max(.01,t.slap-r*3),t.arms.forEach((n,r)=>{if(!n)return;let i=n.side,s=m3(130,-8,o)+(t.sad?70:0);t.sad&&!n.limp&&(n.limp=!0,n.use(e.armOf(n.who,1))),n.s=1,n.x=i*(580+s+(1-a)*900)+(e.calm?0:Math.sin(e.t*5+r)*6),n.y=372+(t.sad?46:0),n.r=t.sad?i*-.12:t.slap?i*t.slap*.1:Math.sin(e.t*6+r*2)*.03}),t.q.state&&t.k2<=0},end(e,t){t.bar.mesh.parent&&t.bar.remove()}},tacos:S3({name:`TACOS!`,frames:[0,1],splat:2,all:`ALL THE TACOS!`,none:`WASTE OF TACOS.`}),popcorn:S3({name:`POPCORN!`,frames:[3,4],splat:4,all:`NOT ONE DROPPED!`,none:`IT'S IN THE COUCH.`,spot:{x:335,y:385},small:.16,sound:`pop`,wet:`thud_shoe`}),string:{bare:!0,books:()=>[`g_bits`],words:()=>[`TWANG!`,`TAPE FIXES IT.`,[`x3`,130],[`GUM WORKS TOO.`,130,v3]],start(e,t,n){e.big(`TWANG!`),X.play(`whip`,{gain:.8}),X.play(`boing`,{gain:.7}),e.shake(.5),e.at(1.35,()=>{t.over||t.dead||(e.caps(t,[n.lane],{y:330}),t.caps[0].x=-90,e.big(`x3`,{size:130,x:95,y:330,sec:1.6}))}),t.row=0,t.a=1,t.left=14},on(e,t,n,r){!t.over&&r.note&&r.note.lane===t.o.lane&&(n===`hit`?(t.row++,X.play(`boing`,{gain:.35,rate:1+t.row*.15}),t.caps[0]&&(t.caps[0].hop=1),t.row>=3&&(t.fix=5,e.win(t,`TAPE FIXES IT.`,300),X.play(`tape_in`,{gain:.9}))):n===`miss`&&(t.row=0))},frame(e,t,n,r){let i=t.o.lane,a=e.hw.add;return t.left-=r,t.left<0&&!t.over&&(t.fix=7,e.fail(t,`GUM WORKS TOO.`),X.play(`splat`,{gain:.5})),(n>3.2||t.over)&&t.caps.forEach(e=>{e.on=!1}),t.a=m3(t.a,t.over?0:1-t.row*.27,1-Math.exp(-r*7)),a.lanesY[i]=-.07*t.a,e.hw.U.pluck.value.setComponent(i,(e.calm?.08:.34)*t.a*(1+1.2*Math.exp(-n*3))),t.over&&(t.end2=(t.end2??0)+r,!t.patch&&e.books.g_bits&&(t.patch=e.act(t,`g_bits`,{order:2.4,edge:`#120d14`,edgeW:4}),t.patch.frame=t.fix),t.patch&&(e.place(t.patch,i,1.5,1.15),t.patch.r=.12,t.patch.s*=1+.6*Math.exp(-t.end2*14),t.patch.alpha=p3((3.6-t.end2)*2))),t.end2>3.7},end(e,t){e.hw.add.lanesY[t.o.lane]=0,e.hw.U.pluck.value.setComponent(t.o.lane,0)}},hair:{books:()=>[`g_hair`],words:()=>[`CAL'S HAIR!`,`GREAT HAIR.`,[`BLOW!`,130],[`ACHOO!`,150,v3]],start(e,t){t.f=e.act(t,`g_hair`,{order:8}),t.n=0,t.y=-1,t.gust=0,e.big(`CAL'S HAIR!`,{sec:1.3}),e.at(1.1,()=>{t.dead||(e.caps(t,[1],{y:330,s:1.1}),t.caps[0].x=-205,e.big(`BLOW!`,{size:130,x:135,y:330,sec:2.2,r:0}))}),X.play(`whoosh_slow`,{gain:.5}),e.band?.big(1,1.2)},press(e,t,n){return n!==1||t.over||e.t-t.t0<.5?!1:(t.n++,t.gust=1,X.play(`whoof`,{gain:.6,rate:1+t.n*.05}),t.caps[0]&&(t.caps[0].hop=1),t.n>=6&&(e.win(t,`GREAT HAIR.`,400),X.play(`whoosh_fast`,{gain:.8})),!0)},bot(e,t,n,r){!t.over&&n>1.8+t.n*.36&&r(1)},frame(e,t,n,r){let i=t.f;n>7.5&&!t.over&&(e.fail(t,`ACHOO!`),X.play(`cough`,{gain:1})),t.gust=Math.max(0,t.gust-r*3.5);let a=e.hw.spot(1.5,e.speed*.72,0).y*1080+165,o=t.over?t.off=(t.off??0)+r:0;return t.y=m3(t.y,0,1-Math.exp(-r*9)),i.s=a/i.book.h,i.frame=t.over?2:+(t.gust>.35),i.x=Math.sin(e.t*1.7)*10*!e.calm+o*o*900,i.y=a/2-60+t.y*a-t.n*24-t.gust*26-o*o*1900,i.sy=1+t.gust*.06,i.r=Math.sin(e.t*2.3)*.012+o*.5,t.caps.forEach(e=>{e.on=!t.over}),o>1.1}},bex:{books:()=>[`g_bex`,`g_dane`],voices:()=>[`wow`],words:()=>[`BEHAVE.`,`VERY MATURE!`,[`WOW.`,150,v3]],start(e,t,n){t.f=e.act(t,`g_bex`,{edge:`#fff3da`,edgeW:5,foot:!0,order:b3}),t.dane=e.act(t,`g_dane`,{edge:`#fff3da`,edgeW:5,foot:!0,order:-3.55}),t.x=-2.4,t.end=n.until??e.beat(t.t0+e.spb*16),t.v=7.6/Math.max(3,t.end-t.t0),X.play(`record_scratch`,{gain:.6}),e.hush(!0),e.at(.35,()=>e.big(`BEHAVE.`,{size:150,sec:1.5}))},on(e,t,n){n===`miss`&&!t.stare&&e.t<t.end-1&&(t.stare=1.6,t.bad=!0,e.at(.45,()=>{e.big(`WOW.`,{size:150,sec:1,fill:v3}),fv(`wow`)}))},frame(e,t,n,r){let i=t.f;return t.stare>0?(t.stare-=r,e.place(i,t.x,5.2,2.9),i.frame=t.stare>1.1?4:t.stare>.45?5:6):x3(e,t,i,r,{speed:t.v*(t.bad?1.3:1),d:5.2,h:2.9,fps:5}),t.dane&&(e.place(t.dane,t.x-1.9,5.6,3.1),t.dane.frame=t.stare>0?3:Math.floor(e.t*4)%3),[i,t.dane].forEach((e,t)=>{e&&(e.mesh.renderOrder=(Math.abs(e.x)<330?2.6:b3)-t*.05)}),e.t>=t.end-.02&&!t.back&&(t.back=!0,e.hush(!1),e.world.kick=1,e.shake(.7),e.world.split=e.calm?0:6,X.play(`crash`,{gain:.5}),t.bad?(t.over=`fail`,e.band?.jump(null,1.3,.6)):e.win(t,`VERY MATURE!`,500)),t.back&&(t.x+=r*5),t.back&&t.x>7},end(e,t){t.back||e.hush(!1)}},mom:{books:()=>[`g_mom`],words:()=>[`SHHH!`,`GOOD BOYS.`,[`SLIPPER!`,150,v3]],start(e,t,n){t.f=e.act(t,`g_mom`,{order:-.6,edge:`#fff3da`,edgeW:6,foot:!0}),t.end=n.until??e.beat(t.t0+e.spb*16),t.k2=0,e.big(`SHHH!`),e.band?.out(0,!0),e.band?.out(1,!0),X.play(`record_scratch`,{gain:.6}),e.hush(!0)},on(e,t,n){n===`miss`&&!t.bad&&e.t<t.end-.8&&(t.bad=!0,t.mad=1.4,e.big(`SLIPPER!`,{size:150,sec:.9,fill:v3}),X.play(`slam`,{gain:.8}),e.shake(.6),e.band?.flub(null,.8))},frame(e,t,n,r){let i=t.f;t.mad=Math.max(0,(t.mad??0)-r),t.k2=p3(t.k2+(t.back&&e.t>t.end+.7?-r*4:r*4));let a=1-(1-t.k2)**3;return i.s=720/i.book.h,i.frame=t.back&&!t.bad?2:t.mad>0?3:Math.floor(e.S.beatOf(e.t)/2)&1,i.x=-r1.x+300+(t.mad>0&&!e.calm?Math.sin(e.t*50)*5:0),i.y=1086+(1-a)*760,e.t>=t.end-.02&&!t.back&&(t.back=!0,e.hush(!1),e.world.kick=1,e.shake(.7),e.world.split=e.calm?0:6,X.play(`crash`,{gain:.5}),t.bad?(t.over=`fail`,e.band?.jump(null,1.3,.6)):e.win(t,`GOOD BOYS.`,500)),t.back&&!t.free&&e.t>t.end+.7&&(t.free=!0,e.band?.out(0,!1),e.band?.out(1,!1)),t.back&&t.k2<=0},end(e,t){e.band?.out(0,!1),e.band?.out(1,!1),t.back||e.hush(!1)}},balloon:{books:()=>[`g_balloon`],words:()=>[`BALLOON!`,[`x3`,130],`POP!`,[`PFFFFFT.`,140,v3]],start(e,t,n){e.big(`BALLOON!`,{y:292}),e.caps(t,[n.lane]),t.caps[0].x=-95,e.big(`x3`,{size:130,x:95,y:486,sec:1.9,r:0});let r=Math.max(1.5,Math.round(1.7/e.spb)*e.spb),i=[];t.times=[0,1,2].map(a=>{let o=e.gap(t.t0+2.4+a*r,{lanes:[n.lane],span:3,div:2,not:i,apart:1.15});return i.push(o),o}),t.i=0,t.f=e.act(t,`g_balloon`,{order:2.7,edge:`#fff3da`,edgeW:5}),e.target(t,t.times[0],[n.lane],{win:.24})},hit(e,t){t.i++,t.i>=3?(t.f.frame=3,t.popped=.5,t.f.x0=t.f.x,e.burst(t.f.x,t.f.y,1.6),X.play(`balloon`,{gain:1.1}),e.win(t,`POP!`,500),e.shake(.5)):(X.play(`boing`,{gain:.8,rate:.9+t.i*.15}),e.pay(50,t.f.x+190,690,!0),e.target(t,t.times[t.i],[t.o.lane],{win:.24}),e.band?.jump(null,.6),t.caps[0]&&(t.caps[0].hop=1))},miss(e,t){t.loose=0,t.fx=t.f.x,t.fy=t.f.y,t.fs=Math.max(t.f.s,330/t.f.book.h),e.fail(t,`PFFFFFT.`),X.play(`slide_down`,{gain:.7}),X.play(`whoof`,{gain:.6})},frame(e,t,n,r){let i=t.f;if(t.caps.forEach(e=>{e.on=!t.over&&n<4}),t.popped!=null)return t.popped-=r,i.alpha=p3(t.popped*4),i.s*=1+r*1.5,t.popped<0;if(t.loose!=null){t.loose+=r;let n=t.loose;return i.frame=n<1.9?4+Math.floor(n*9)%3:7,i.x=t.fx+Math.sin(n*5.2)*520*Math.min(1,n),i.y=n<1.9?t.fy-380*Math.sin(Math.min(1,n/1.4)*Math.PI/2)+Math.cos(n*7.4)*120*Math.min(1,n):i.y+620*r,i.r=n*7*(e.calm?.2:1),i.s=t.fs*(1-Math.min(.5,n*.28)),n>3}let a=t.times[t.i],o=t.i?t.times[t.i-1]:-9,s=a-e.t,c=(t.i?Math.min((e.t-o)*1.3,s):s)*e.speed*(t.i?.62:1);i.frame=t.i,e.place(i,t.o.lane,Math.max(0,c),[1.15,1.45,1.8][t.i],.62),i.x+=Math.sin(e.t*3)*5;let l=t.i?Math.exp(-(e.t-o)*9)*.25:0;return i.sx=1+l,i.sy=1-l,i.r=Math.sin(e.t*2.4)*.07,i.on=c<34,!1}},bounce:{words:e=>[e.word??`BOUNCE!`,`SEASICK YET?`],start(e,t,n){e.big(n.word??`BOUNCE!`),X.play(`boing`,{gain:.7}),t.bad=0,t.k2=0,t.last=-9},on(e,t,n,r){if(n===`miss`&&t.bad++,n===`hit`&&r.note){let n=r.note.who===3||r.note.big;if(e.t-t.last<.12)return;t.last=e.t,e.hw.ripple((n?.62:.3)*(e.calm?.25:1)),n&&e.band?.jump(null,.45,.32)}},frame(e,t,n,r){let i=t.o.len??9,a=e.hw.add;t.k2=p3(t.k2+(n<i?r:-r)*2);let o=e.S.beatOf(e.t);return e.calm||(a.curve=Math.sin(o*Math.PI/4)*.32*t.k2,a.tilt=Math.sin(o*Math.PI/4)*.03*t.k2,a.hill=Math.sin(o*Math.PI/2)*.12*t.k2),n>i&&!t.over&&(t.bad?t.over=`fail`:e.win(t,`SEASICK YET?`,400)),n>i+.6},end(e){Object.assign(e.hw.add,{curve:0,tilt:0,hill:0})}},wipe:{books:()=>[`g_mud`],words:()=>[`MUD!`,`CLEAN ENOUGH!`,[`THE RAIN GOT IT.`,130,v3]],start(e,t){X.play(`truck`,{gain:.8}),t.n=0,t.dir=-1,t.ang=-1.36,t.to=-1.36,e.at(.75,()=>{if(t.dead)return;let n=e.books.g_mud,r=document.createElement(`canvas`);r.width=960,r.height=540;let i=r.getContext(`2d`);i.drawImage(n.tex.image,0,0,n.w,n.h,-30,-75,1020,425),i.globalCompositeOperation=`destination-out`;let a=i.createLinearGradient(0,300,0,350);a.addColorStop(0,`rgba(0,0,0,0)`),a.addColorStop(1,`#000`),i.fillStyle=a,i.fillRect(200,300,560,240),t.g=i,t.pic=n1(r,1920,1080,e.world.r),t.f=e.act(t,t.pic,{order:9}),t.f.x=0,t.f.y=540,t.f.s=1;let o=e.drawn(`wiper`,60,1010,e=>{e.fillStyle=`#120d14`,e.fillRect(22,380,16,630),e.fillRect(14,0,32,620),e.fillStyle=`#4b4350`,e.fillRect(20,8,9,604)});t.arm=e.act(t,o,{order:9.5,foot:!0}),e.big(`MUD!`,{sec:1}),e.caps(t,[0,3]),X.play(`splat`,{gain:1.2}),X.play(`pour`,{gain:.5}),e.shake(.8),e.band?.flub(null,.7)})},press(e,t,n){return!t.f||t.over||n!==0&&n!==3?!1:(t.n++,t.from=t.ang,t.to=t.to<0?1.36:-1.36,t.sw=0,X.play(t.n&1?`wiper_out`:`wiper_back`,{gain:.8}),!0)},bot(e,t,n,r){t.f&&!t.over&&n>1.9+t.n*.42&&r(t.n&1?3:0)},frame(e,t,n,r){if(!t.f)return!1;if(t.sw!=null&&t.sw<1){let e=t.ang;t.sw=Math.min(1,t.sw+r/.2),t.ang=m3(t.from,t.to,h3(t.sw));let n=t.g;n.save(),n.globalCompositeOperation=`destination-out`,n.fillStyle=`#000`,n.globalAlpha=.66,n.beginPath(),n.moveTo(480,560),n.arc(480,560,620,Math.min(e,t.ang)-Math.PI/2-.02,Math.max(e,t.ang)-Math.PI/2+.02),n.fill(),n.restore(),t.pic.tex.needsUpdate=!0}t.n>=4&&t.sw>=1&&!t.over&&e.win(t,`CLEAN ENOUGH!`,400),n>9&&!t.over&&(e.fail(t,`THE RAIN GOT IT.`),X.play(`pour`,{gain:.6})),t.over?(t.off=(t.off??0)+r,t.f.alpha=p3(1-t.off*2.5)):n>5&&(t.f.alpha=p3(1-(n-5)/5));let i=t.arm;return i.x=0,i.y=1130,i.r=t.ang,i.alpha=1-p3((t.off??0)*3),t.caps.forEach(e=>{e.on=!t.over}),t.off>.6},end(e,t){t.pic?.tex.dispose()}},surf:{books:()=>[`g_surf`,`g_fists`],words:()=>[`PASS HIM ON!`,`STILL ALIVE!`,[`NOBODY CAUGHT HIM.`,130,v3]],start(e,t){e.big(`PASS HIM ON!`,{sec:1.4}),e.caps(t,[0,1,2,3],{gap:300,y:512,s:.8}),t.f=e.act(t,`g_surf`,{order:6.6,edge:`#ff4b33`,edgeW:6}),t.hands=e.act(t,`g_fists`,{order:-.6,foot:!0}),t.hands.frame=2,t.up=0;let n=e.beat(t.t0+2.5),r=e.spb*(e.spb<.36?3:2);for(let i=0;i<4;i++)e.target(t,n+i*r,[i],{win:.3,i});t.i=-1,t.step=r,e.band?.out(1,!0),X.play(`whistle`,{gain:.7})},hit(e,t,n){t.fell||(t.i=n.i,t.push=1,e.pay(100,(n.i-1.5)*300,560,!0),X.play(`hey`,{gain:.55,rate:1+n.i*.05}),n.i===3&&(e.win(t,`STILL ALIVE!`,300),X.play(`applause`,{gain:.6})))},miss(e,t,n){if(!t.fell){t.fell=.001,t.fx=t.f.x,X.play(`slide_down`,{gain:.7}),e.at(.55,()=>{X.play(`thud_big`,{gain:1}),e.shake(.8),e.fail(t,`NOBODY CAUGHT HIM.`)});for(let e of t.targets)e.state||=`off`}},frame(e,t,n,r){let i=t.f,a=t.targets[0].t;t.caps.forEach((e,n)=>{e.on=!t.fell&&t.targets[n].state!==`hit`&&t.over!==`win`,e.s=!t.targets[n].state&&(n===0||t.targets[n-1].state)?1.05:.72}),t.targets.filter(e=>e.state===`hit`).length;let o=p3((e.t-a)/t.step,-1.6,4.2);if(i.s=520/i.book.w,t.fell){t.fell+=r;let e=t.fell;i.frame=e<.55?2:3,i.x=t.fx,i.y=e<.55?330+e*e*1500:800,i.r=e<.55?e*.6:0,i.alpha=p3((2.6-e)*3)}else i.frame=Math.floor(e.t*5)&1,i.x=(o-1.5)*300+(o<-.5?(o+.5)*500:0)+(o>3.2?(o-3.2)*900:0),i.y=318-Math.abs(Math.sin(p3(o,0,4)*Math.PI))*70,i.r=Math.sin(e.t*4)*.06;t.push=Math.max(0,(t.push??0)-r*4),t.up=p3(t.up+(t.fell>.3||t.over===`win`&&e.t>t.targets[3].t+.9?-r*2.4:r*1.6));let s=t.hands;return s.s=r1.x*2.04/s.book.w,s.x=Math.sin(e.t*2)*8,s.y=1262+s.book.h*s.s*(1-h3(t.up))-t.push*26+(e.calm?0:Math.sin(e.t*9)*7),t.fell>2.6||t.over===`win`&&e.t>t.targets[3].t+1.6},end(e){e.band?.out(1,!1)}},remote:{bare:!0,books:()=>[`g_bits`],words:()=>[[`WHO HAS THE REMOTE?`,130],[`WE SAW THIS ONE.`,130],...[2,3,4,5,6,7,8,9].map(e=>[`CH `+e,120,`#8dff9a`])],start(e,t){e.big(`WHO HAS THE REMOTE?`,{size:130,sec:1.7}),e.caps(t,[3]),t.ch=1,t.n=0,t.f=e.act(t,`g_bits`,{order:6,edge:`#fff3da`,edgeW:6,s:.66}),t.f&&(t.f.frame=6),t.tex=T3.map(t=>{let n=document.createElement(`canvas`);n.width=256,n.height=256;let r=n.getContext(`2d`);t(r),r.fillStyle=`rgba(12,8,16,.38)`,r.fillRect(0,0,256,256);let i=new Tr(n);return i.flipY=!1,i.needsUpdate=!0,e.world.r.initTexture(i),i})},zap(e,t){e.t-(t.last??-9)<.16||t.over||(t.last=e.t,t.n++,t.ch=t.ch%9+1,t.ch<2&&(t.ch=2),e.hw.surface(t.tex[t.n%t.tex.length]),t.show&&t.show.f.mesh.parent&&(t.show.sec=0),t.show=e.big(`CH `+t.ch,{size:120,x:0,y:330,sec:.5,fill:`#8dff9a`,r:0}),e.judge.bonus+=50,X.play(t.n&1?`vhs_tracking`:`radio_static`,{gain:.22}),X.play(`plug_pulled`,{gain:.25}),t.k2=1,e.calm||(e.world.split=4),t.caps[0]&&(t.caps[0].hop=1))},press(e,t,n){return n!==3||e.t-t.t0<.4?!1:(w3.remote.zap(e,t),!0)},bot(e,t,n,r){n>2+t.n*1.7&&r(3)},frame(e,t,n,r){let i=t.o.len??12;return t.k2=Math.max(0,(t.k2??0)-r*4),t.caps.forEach(e=>{e.on=n>1.2&&n<5}),t.f&&(t.f.x=-r1.x+205,t.f.y=660+(e.calm?0:Math.sin(e.t*3)*8),t.f.r=.3+t.k2*.2,t.f.s=.66+t.k2*.12,t.f.alpha=p3(Math.min(n*4,(i-n)*4))),!t.over&&n>1.9&&e.t-(t.last??-9)>2.6&&n<i-1&&(t.n--,w3.remote.zap(e,t),e.judge.bonus-=50),n>i&&!t.over&&(e.hw.surface(null),t.n>1?e.win(t,`WE SAW THIS ONE.`,300,{size:130}):t.over=`fail`),n>i+.5},end(e,t){e.hw.surface(null),t.tex.forEach(e=>e.dispose())}},carla:{books:()=>[`g_carla`],voices:()=>[`bones`],words:()=>[`INSPECTION!`,`GOOD BONES!`,[`NEEDS WORK.`,140,v3]],start(e,t){t.f=e.act(t,`g_carla`,{edge:`#fff3da`,edgeW:5,foot:!0}),t.x=-2.4,t.mode=`in`,t.u=0,t.bad=0,e.big(`INSPECTION!`),X.play(`tape_measure`,{gain:.7})},on(e,t,n){n===`miss`&&!t.over&&t.bad++},frame(e,t,n,r){let i=t.f,a={d:2.3,h:2.5};return t.u+=r,t.mode===`in`?(x3(e,t,i,r,{...a,speed:1.45,fps:7}),t.x>=1.5&&(t.mode=`look`,t.u=0)):t.mode===`off`?x3(e,t,i,r,{...a,speed:1.9,fps:8}):(e.place(i,t.x,a.d,a.h),t.mode===`look`?(i.frame=4,i.x+=Math.sin(e.t*7)*3,t.u>2.2&&(t.mode=`write`,t.u=0,X.play(`tape_measure_snap`,{gain:.8}))):t.mode===`write`?(i.frame=5,t.u>1.3&&(t.mode=`say`,t.u=0,t.bad?e.fail(t,`NEEDS WORK.`,{size:140}):(e.win(t,`GOOD BONES!`,500),fv(`bones`,{gain:1.1})))):(i.frame=t.over===`win`?6:7,t.u>1.2&&(t.mode=`off`))),t.x>5.8}}},T3=[e=>{[`#e9e4d2`,`#e0c24a`,`#43b7b0`,`#4fae55`,`#b24a9c`,`#c8372f`,`#2f49b8`,`#16131c`].forEach((t,n)=>{e.fillStyle=t,e.fillRect(n*32,0,32,256)}),e.fillStyle=`#16131c`,e.fillRect(0,200,256,24)},e=>{for(let t=0;t<256;t+=4)for(let n=0;n<256;n+=4){let r=Math.sin(n*12.9+t*78.2)*43758.5%1;e.fillStyle=`hsl(250 6% ${Math.abs(r)*78+6}%)`,e.fillRect(n,t,4,4)}},e=>{e.fillStyle=`#1c4fa8`,e.fillRect(0,0,256,256),e.strokeStyle=`#8fd0ff`,e.lineWidth=7;for(let t=0;t<6;t++)e.beginPath(),e.ellipse(128,128,20+t*24,14+t*19,.5,0,7),e.stroke();e.fillStyle=`#ffd23f`,e.font=`64px Anton`,e.textAlign=`center`,e.fillText(`72°`,128,152)},e=>{e.fillStyle=`#c8233c`,e.fillRect(0,0,256,256),e.fillStyle=`#ffd23f`,e.beginPath();for(let t=0;t<24;t++){let n=t/24*6.283,r=t&1?74:118;e.lineTo(128+Math.cos(n)*r,128+Math.sin(n)*r)}e.fill(),e.fillStyle=`#16131c`,e.font=`58px Anton`,e.textAlign=`center`,e.fillText(`$19.99`,128,150)},e=>{e.fillStyle=`#0b3b2e`,e.fillRect(0,0,256,256),e.strokeStyle=`#e9f3e2`,e.lineWidth=6,e.strokeRect(20,20,216,216),e.beginPath(),e.moveTo(20,128),e.lineTo(236,128),e.stroke(),e.beginPath(),e.arc(128,128,38,0,7),e.stroke()},e=>{e.fillStyle=`#16131c`,e.fillRect(0,0,256,256),e.fillStyle=`#ff5fa8`;for(let t=0;t<4;t++)e.save(),e.translate(64+t%2*128,64+(t>>1)*128),e.beginPath(),e.moveTo(0,34),e.bezierCurveTo(-56,-8,-26,-46,0,-18),e.bezierCurveTo(26,-46,56,-8,0,34),e.fill(),e.restore()}],E3=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));async function e6({host:e,id:t,show:n={},level:r=`easy`,hud:i=null,base:a=`./`,from:s=0,bot:c=!1,flop:l=!1,onEnd:u,onPause:d,speed:f=1,story:p={},keys:m,calm:h=t4.get().calm,contrast:g=t4.get().contrast}){let y=document.createElement(`canvas`);y.className=`gm-canvas`,y.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block`,e.prepend(y);let b=await s0(n.song??t,a),x=g1({canvas:y,base:a}),S=b_(),C=[],[w]=await Promise.all([_(b,{base:a}),E4(),...Object.entries(n.scenes??{}).map(([e,t])=>x.make(e,t))]);S.look.speed={easy:7,medium:8.5,hard:10.5,expert:12.5}[r]*f,S.now(),g&&(S.look.tint=[`#00b894`,`#e0562b`,`#ffe14d`,`#3f7bff`]),x.calm=h;let T=e0(b.chart,r,{from:s}),E=new r0({notes:T,level:r,length:b.length,emit:(e,t)=>{if(ie[e]?.(t)!==!1){for(let n of C)n(e,t);D.band?.on(e,t),D.fun?.on(e,t),i?.on?.(e,t),n.on?.(D,e,t)}}}),D={id:t,song:b,level:r,notes:T,judge:E,sound:w,world:x,hw:S,hud:i,host:e,story:p,FRIENDS:r_,t:0,dt:0,beat:0,bar:0,on:e=>C.push(e),data:{},dud:!0,energy:.4,tween(e,t,n=e=>e*e*(3-2*e)){if(D.skipping)return t(n(1),D),null;let r={k:0,sec:e,f:t,ease:n};return M.push(r),r},at(e,t){N.push([e,t]),N.sort((e,t)=>e[0]-t[0])},after(e,t){N.push([D.t+e,t]),N.sort((e,t)=>e[0]-t[0])},look(e,t=4){S.look.ease=t,Object.assign(S.look,e)},lane(e,t){for(let n in t)S.look[n][e]=t[n]},notesIn(e,t){return T.filter(n=>n.t>=e&&n.t<t)},beatOf:e=>(e-b.beat0)/b.spb,timeOf:e=>b.beat0+e*b.spb};D.band=await a2({id:t,show:n,base:a,world:x,hw:S,judge:E,notes:T,song:b,calm:h}).catch(e=>(console.warn(e.message),null));let O=E.par;D.perDollar=O*T1[r]/(p.pay??12),D.money=0;let k=null,A=0,j=!!localStorage.getItem(`gm_offset`)||c,M=[],N=[],P=[...n.cues??[]].sort((e,t)=>e[0]-t[0]),F=[...n.shots??[]].sort((e,t)=>e.t-t.t),ee=0,te=0,I=!0,L=!1,ne=0,R=0,re=!1,ie={hit({note:e,q:t}){S.hit(e,t),w.join(e.who),D.energy=E3(D.energy+.02),x.kick=Math.min(1,x.kick+(t>1?.16:.08)),e.big&&(x.kick=1,x.split=6)},miss({note:e}){D.dud&&!e.soft&&(w.drop(e.who,.03,E.in[e.who]?.7:0),X.miss(e.who)),D.energy=E3(D.energy-.05)},drop({note:e}){e.catch||w.drop(e.who,.05,.5)},held(){},in({who:e,on:t}){S.friend(e,t)},ghost({lane:e}){D.dud&&D.soft!==!0&&X.miss(e)},auto({note:e}){S.hit(e,2)}};C.push(e=>{if(e!==`hit`||j||E.offs.length<12)return;j=!0;let t=E.offs.slice(-12).sort((e,t)=>e-t),n=(t[5]+t[6])/2;Math.abs(n)>.02&&t[9]-t[2]<.07&&w.nudge(n)});let ae=(b.spb<.35?4:2)*4*b.spb;D.tank=0;let oe=()=>{let e=(b.chart.power??[]).map(([e,t])=>({b:t,list:T.filter(n=>n.t>=e-.01&&n.t<t-.01&&!n.ghost&&!n.catch&&!n.auto&&!n.gift&&!n.hidden)})).filter(e=>e.list.length>2);for(let t of e)for(let e of t.list)e.star=!0,e.glow=t};C.push((e,t)=>{let r=t.note?.glow;if(r&&!r.over){if(e===`miss`){r.over=!0;for(let e of r.list)e.star=!1}else e===`hit`&&r.list.every(e=>e.state===`hit`)&&(r.over=!0,D.tank=Math.min(1,D.tank+.25),X.coin?.(3),i?.on?.(`quarter`,{tank:D.tank}),n.on?.(D,`quarter`,{tank:D.tank}))}});let z=()=>{I||L||D.frozen||n.power?.(D)===!0||E.powered>0||D.going||D.tank<.5||(D.going=!0,D.at(D.timeOf(Math.ceil(D.beatOf(D.t)+.1)),()=>{D.going=!1,D.full=E.powered=D.tank/.25*ae,X.play(`powerup`),x.kick=1,x.split=7,S.look.speed*=1,i?.on?.(`power`,{on:!0}),n.on?.(D,`power`,{on:!0})}))},se=(e,t)=>{if(D.waiting!=null){S.press(e,!0),e===D.waiting&&k?.();return}if(I)return;S.press(e,!0);let r=w.at(t);n.press?.(D,e,r)!==!0&&!D.frozen&&!D.fun?.press(e,r)&&E.press(e,r)},ce=(e,t)=>{if(S.press(e,!1),I)return;let r=w.at(t);n.release?.(D,e,r)!==!0&&E.release(e,r)},le=y1({press:se,release:ce,power:z,pause:()=>tt.pause(),tick:e=>{if(I||L||D.frozen)return;w.sample();let t=w.now(e);if(c)for(let n=E.next;n<T.length&&T[n].t<=t+.004;n++){let t=T[n];t.state||t.ghost||c<1&&t.id*7919%100/100>c||(se(t.lane,e),t.len?setTimeout(()=>ce(t.lane,performance.now()),t.len*1e3+30):setTimeout(()=>ce(t.lane,performance.now()),60))}E.step(t,0)},host:e,keys:m}),ue={ArrowLeft:`←`,ArrowDown:`↓`,ArrowUp:`↑`,ArrowRight:`→`},de=(m?.length===4?m:[`KeyD`,`KeyF`,`KeyJ`,`KeyK`]).map(e=>ue[e]??{Semicolon:`;`,Comma:`,`,Period:`.`,Slash:`/`,Quote:`'`}[e]??e.replace(/^Key|^Digit/,``).slice(0,5).toUpperCase()),fe=[`LT`,`LB`,`RB`,`RT`];D.keyName=e=>s4()?fe[e]:de[e],D.quickPress=e=>{se(e,performance.now()),setTimeout(()=>ce(e,performance.now()),60)},n.surprises&&(D.fun=await g3({S:D,id:t,show:n,base:a,world:x,hw:S,judge:E,calm:h,level:r,from:s,bot:c,flop:l}).catch(e=>(console.warn(`surprises:`,e.message),null)));let pe=e=>S.words(s4()?fe[e]:de[e],{font:`Bowlby One`,size:190,pad:30}),me=(e,t)=>{let n=Math.min(.62,.5*e.width/210);return{w:n,h:n*e.height/e.width*1.5}},he=[0,1,2,3].map(e=>{let t=pe(e);return S.lie(t,{lane:e,d:0,...me(t,e),y:.04,alpha:0,order:n.keysOver?8:2.5})}),ge=le.pad,_e=new Set,ve=(e,n)=>{try{n()}catch(n){_e.has(e)||(_e.add(e),console.error(t,e,n))}},ye=e=>{le.pad=s4(),le.pad!==ge&&(ge=le.pad,he.forEach((e,t)=>{let n=pe(t);e.swap(n),Object.assign(e,me(n,t))})),he.forEach((t,r)=>{let i=+(S.look.open[r]>.5&&!n.noKeys);t.alpha+=(i-t.alpha)*(1-Math.exp(-e*10)),t.turn=S.cur.flip>.5?-1:1})},be=0,xe=0;n.waitFor==null||c||r!==`easy`&&r!==`medium`||C.push((e,t)=>{D.t>24||D.t<be||xe>4||(e===`miss`?(xe++,be=D.t+4.2,D.tip(`MISSED. {${t.note.lane}} WHEN THE BAR TOUCHES.`,4)):e===`ghost`&&T.some(e=>!e.state&&e.lane===t.lane&&e.t>D.t&&e.t-D.t<.8)&&(xe++,be=D.t+2.6,D.tip(`TOO SOON. WAIT FOR THE BAR TO TOUCH.`,2.4)))});let Se=(v[t]??[]).filter(e=>!e[4]||r===`easy`||r===`medium`),Ce=null,we=0,Te=()=>{let e=Ce;Ce=null,e?.classList.add(`gone`),e&&setTimeout(()=>e.remove(),260)};D.tip=(t,n=3,r=20)=>{Te(),Ce=document.createElement(`div`),Ce.className=`songnote`,Ce.style.setProperty(`--y`,r+`%`);for(let e of t.split(/(\{\d\})/)){let t=/^\{(\d)\}$/.exec(e),n=document.createElement(t?`b`:`span`);n.textContent=t?D.keyName(+t[1]):e,t&&n.style.setProperty(`--c`,[`#35C46A`,`#F0382B`,`#FFC21A`,`#2E8BF0`][+t[1]]),Ce.append(n)}e.append(Ce),we=D.t+n};function Ee(e){if(re)return;ne=requestAnimationFrame(Ee);let a=Math.min(.05,Math.max(0,(e-R)/1e3));if(R=e,D.waiting!=null){A+=a;let e=A*1.6%1;for(S.press(D.waiting,e<.45);te<F.length&&F[te].t<=D.t;){let e=F[te++];x.show(e.scene,{...e,len:e.len??8})}n.idle?.(D,A,a),ye(a),D.band?.frame(D.t,a,D),S.frame(D.lead?.t??D.t,a,{notes:T,from:0,song:b,streak:0,power:0,holding:E.holding}),i?.frame?.(D.t,a,D),x.frame(A,a,1-e,S);return}if(I){x.frame(D.t,0,0,S);return}let o=w.now(performance.now());D.t=o,D.dt=a;let s=D.beatOf(o);for(D.beat=Math.exp(-((s%1+1)%1)*5),D.bar=Math.floor(s/4),E.powered>0?(E.step(o,a),D.tank=E.powered/ae*.25):c&&D.tank>=.5&&z();ee<P.length&&P[ee][0]<=o;){let e=P[ee++];ve(`cue `+e[0],()=>e[1](D,!1))}for(;N.length&&N[0][0]<=o;){let e=N.shift();ve(`later`,()=>e[1](D))}for(;te<F.length&&F[te].t<=o;){let e=F[te++];F[te]?.t<=o||(x.show(e.scene,{...e,len:e.len??Math.max(1,(F[te]?.t??b.length)-e.t)}),ve(`shot `+e.t,()=>e.do?.(D)))}for(let e=M.length-1;e>=0;e--){let t=M[e];t.k=Math.min(1,t.k+a/t.sec),t.f(t.ease(t.k),D),t.k>=1&&M.splice(e,1)}for(ve(`frame`,()=>n.frame?.(D,o,a)),ye(a),ve(`band`,()=>D.band?.frame(o,a,D)),ve(`fun`,()=>D.fun?.frame(o,a)),S.frame(o,a,{notes:T,from:Math.max(0,E.next-12),song:b,streak:E.streak,power:E.powered,holding:E.holding}),x.frame(o,a,D.beat,S),D.money=E.score/O/T1[r]*(p.pay??12),i?.money?.(D.money),i?.frame?.(o,a,D);Se.length&&Se[0][0]<=o;){let e=Se.shift();o-e[0]<.5&&D.tip(e[1],e[2],e[3])}Ce&&o>we&&Te(),!L&&o>b.length+(n.tail??.6)&&!n.endless?.(D)&&(L=!0,u?.({...E.summary(),total:E.summary().notes,money:D.money,surprises:D.fun?.tally??null,id:t,level:r,data:D.data}))}let et=new ResizeObserver(()=>{let t=e.getBoundingClientRect(),n=Math.min(2,devicePixelRatio||1);x.size(t.width*n,t.height*n),S.aspect(t.width/t.height)});et.observe(e);{let t=e.getBoundingClientRect();x.size(t.width,t.height),S.aspect(t.width/t.height)}let tt={S:D,get paused(){return I},get lag(){return w.lag},async start(t=s,r=n.count??(t>1?4:0)){for(o(),C2.follow({spb:b.spb,beat0:b.beat0,now:()=>D.t}),D.t=t,await n.start?.(D),oe(),D.skipping=!0;ee<P.length&&P[ee][0]<t-.01;)P[ee++][1](D,!0);D.skipping=!1;for(let e=0;e<4;e++)S.friend(e,E.in[e]);if(S.now(),R=performance.now(),ne||=requestAnimationFrame(Ee),n.waitFor!=null&&t<1&&!c){D.waiting=n.waitFor,D.lead=T.find(e=>e.lane===D.waiting&&e.t<2&&!e.state),le.live=!0;let i=document.createElement(`div`);i.className=`waitnote`,i.innerHTML=`<i>PRESS</i> <b style="--c:${[`#35C46A`,`#F0382B`,`#FFC21A`,`#2E8BF0`][D.waiting]}"></b><p></p>`,i.querySelector(`b`).textContent=D.keyName(D.waiting),i.querySelector(`p`).textContent=n.waitWords??``,e.append(i),await new Promise(e=>{k=e}),i.classList.add(`gone`),setTimeout(()=>i.remove(),300);let a=D.waiting;D.waiting=null,x.kick=1,D.lead?(D.t=D.lead.t,E.press(a,D.lead.t),t=D.lead.t+.25,r=0):S.press(a,!1),setTimeout(()=>S.press(a,!1),160)}await w.begin(t,r),I=!1,le.live=!0},pause(){I||L||(I=!0,le.clear(),tt.held=D.t,w.cut(),d?.())},async resume(){if(!I)return;let e=Math.max(0,tt.held-.4);await w.begin(e,3),I=!1},end(){re=!0,Ce?.remove(),C2.follow(null),cancelAnimationFrame(ne),le.end(),w.end(),et.disconnect(),n.end?.(D),D.fun?.end(),D.band?.end(),x.end(),y.remove()}};return le.live=!1,tt}var t6={mo_hold:[`r_mo_hold`,.65,1],bowl_strike:[`r_strike`,1.39,1],bowl_roll:[`r_ballroll`,1.79,1],coins:[`r_coins`,1.13,1],coin:[`r_coin`,1.12,1],plate:[`r_plate`,.64,1],glass:[`r_glass_tap`,1.9,1],ding:[`r_glass_tap`,.65,1],splat:[`r_splat`,1.9,1],thud_big:[`r_amp_drop`,1.9,1],thud_shoe:[`r_step`,1.9,1],squeak:[`r_squeak`,.57,1],creak:[`r_creak`,.79,1],door_wes:[`r_car_door`,1.48,1],door_mo:[`r_car_door`,1.7,.88],door_cal:[`r_car_door`,1.81,1.08],door_tyler:[`r_car_door`,1.32,1.16],pop:[`r_pop`,1.9,1],trash:[`r_trash`,1.86,1],camera:[`r_camera`,1.9,1],envelope:[`r_napkin`,1.07,1],pen_marker:[`r_marker`,.4,1],stamp:[`r_stamp`,1.9,1],whoosh_fast:[`r_whoosh`,.62,1],whoosh_slow:[`r_whoosh`,.42,.72],bonk:[`r_lamp_post`,1.9,1],clap_one:[`r_smack`,1.61,1],bills:[`r_bills`,1.59,1],key_turn:[`r_key`,1.06,1],wagon_dying:[`r_engine_dies`,1.9,1],punch:[`r_kick_dash`,1.9,1],cash_register:[`r_register`,1.39,1],slide_down:[`r_skid`,.55,1],tape_stop:[`r_power_off`,1.25,1],powerup:[`r_shimmer`,.95,1],boing:[`r_squeak`,1.9,1],caps:[`r_chip`,.64,1],coin_slot:[`r_payphone`,.59,1],dial:[`r_dial`,.48,1],raccoon:[`r_raccoon`,1.17,1],laugh_big:[`r_boys_laugh`,.76,1],slurp:[`r_slurp`,1.21,1],hangup:[`r_hangup`,1.06,1],mmf:[`r_mmf`,.78,1],ring:[`r_ringback`,.4,1]},n6={car_side:{at:[[443,588],[1692,588]],r:153,mud:!0},car_side_y:{at:[[443,588],[1692,588]],r:153}},r6=`#120d14`,i6=Math.PI*2;async function a6(e,t){let n=n6[e];if(!n)return t;let r=document.createElement(`canvas`);r.width=t.width,r.height=t.height;let i=r.getContext(`2d`);i.drawImage(t,0,0);for(let[e,[t,r]]of n.at.entries()){i.save(),i.translate(t,r),i.rotate(e*1.1);for(let e=0;e<5;e++)i.save(),i.rotate(e*i6/5),i.beginPath(),i.roundRect(-13,-88,26,38,7),i.fillStyle=n.mud?`#c99a6a`:`#cfd4e4`,i.fill(),i.lineWidth=6,i.strokeStyle=r6,i.stroke(),i.restore();if(n.mud){i.beginPath(),i.arc(0,0,126,0,i6),i.arc(0,0,91,0,i6,!0),i.clip(),i.fillStyle=`#5b3724`;for(let[e,t,n]of[[.5,108,27],[.72,118,19],[.3,120,13],[.95,102,10],[3.4,112,17],[3.6,103,11]])i.beginPath(),i.ellipse(Math.cos(e)*t,Math.sin(e)*t,n*1.2,n*.85,e+1.5,0,i6),i.fill()}i.restore()}return t.close?.(),createImageBitmap(r)}function o6(e,t,[n,r],i,a){e.save(),e.translate(n,r),e.beginPath(),e.arc(0,0,i,0,i6),e.clip(),e.rotate(a),e.drawImage(t,n-i,r-i,i*2,i*2,-i,-i,i*2,i*2),e.restore()}var s6=()=>window.GM_BASE??`./`??`./`,c6,l6=()=>c6??=fetch(s6()+`cast/index.json`,{cache:`no-cache`}).then(e=>e.json()),u6=new Map,d6=new Map,f6=async e=>{let t=await fetch(e);if(!t.ok||!/image/.test(t.headers.get(`content-type`)??``))throw Error(`No picture at `+e);return createImageBitmap(await t.blob())};async function p6(e){return u6.has(e)||u6.set(e,(async()=>{let t=(await l6())[e];if(!t)throw Error(`No sheet called `+e);return{name:e,...t,img:await a6(e,await f6(`${s6()}cast/${e}.webp`))}})()),u6.get(e)}async function m6(e){return d6.has(e)||d6.set(e,f6(s6()+(/\.\w+$/.test(e)?e:e.includes(`/`)?e+`.webp`:`art/${e}.webp`))),d6.get(e)}function h6(e=[]){for(let[t,n]of u6)e.includes(t)||(u6.delete(t),n.then(e=>e.img.close()).catch(()=>{}));for(let[t,n]of d6)e.includes(t)||(d6.delete(t),n.then(e=>e.close()).catch(()=>{}))}var g6={cal:{name:`CAL`,color:`#F0382B`,facing:1},wes:{name:`WES`,color:`#35C46A`,facing:1},tyler:{name:`TYLER`,color:`#FFC21A`,facing:1},mo:{name:`MO`,color:`#2E8BF0`,facing:1},june:{name:`JUNE`,color:`#12A594`,facing:1},bex:{name:`BEX`,color:`#C2255C`,facing:1},trent:{name:`TRENT`,color:`#FF7A1A`,facing:1},carla:{name:`CARLA`,color:`#8E8E9C`,facing:-1},mom:{name:`TYLER'S MOM`,color:`#D9480F`,facing:-1},dad:{name:`MO'S DAD`,color:`#A9744F`,facing:-1},ray:{name:`RAY`,color:`#9A6B43`,facing:-1},dane:{name:`DANE`,color:`#DADAE6`,facing:-1}},_6={smile:[`say`,[0],0,[0,1,2]],flat:[`say`,[3],0,[3,5],4],laugh:[`feel`,[0,1],2.6,[0,1]],shock:[`feel`,[2],0,[2]],angry:[`feel`,[3],0,[3]],sad:[`feel`,[4],0,[4,5]],stand:[`body`,[0],0,[0,1]],tell:[`body`,[1],0,[1,0]],shrug:[`body`,[2],0,[2]],jump:[`body`,[3],0,[3]],point:[`body`,[4],0,[4]],shame:[`body`,[5],0,[5]],slump:[`body`,[6],0,[6]],silly:[`body`,[7],0,[7]],run:[`run`,[0,1,2,3,4,5,6,7],12,null]},v6=new Set([`say`,`feel`]),y6=`#120d14`,b6=`#fff3da`,x6=`#FFC21A`,S6=[`#1FA552`,`#2E8BF0`,`#F0382B`],C6=[2,1,3,0],w6=1920,T6=1080,E6=1010,eb=250,tb=150,nb=e=>1+2.7*(e-1)**3+1.7*(e-1)**2,rb=e=>e<0?0:e>1?1:e;function ib(e,t,n,r,i,a){let o=a=>{e.beginPath(),e.moveTo(t+14+a,n-i/2+a),e.lineTo(t+r+14+a,n-i/2-4+a),e.lineTo(t+r-14+a,n+i/2+a),e.lineTo(t-14+a,n+i/2+3+a),e.closePath()};o(12),e.fillStyle=y6,e.fill(),o(0),e.fillStyle=a,e.fill(),e.lineWidth=8,e.strokeStyle=y6,e.stroke()}async function ab(e,t,n=`HOLD THAT
THOUGHT.`){let r=document.createElement(`canvas`),i=r.getContext(`2d`),a=n4();r.className=`hold`,e.append(r);let o=0,s=null,c=0,l,u=performance.now(),d=u,f=1,p=0,m=0,h=null,g=null,_=[],v=0,y=new Promise(e=>{l=e}),b=()=>{let t=e.getBoundingClientRect(),n=Math.min(devicePixelRatio||1,2);r.width=Math.round(t.width*n),r.height=Math.round(t.height*n),f=Math.min(r.width/w6,r.height/T6),p=(r.width-w6*f)/2,m=(r.height-T6*f)/2};b();let x=new ResizeObserver(b);x.observe(e),p6(`floor_four`).then(e=>{h={...e,t:performance.now()}}).catch(()=>{}),E4(`bowlby`,`anton`).then(()=>{let e=(e,t)=>u3(e,{font:`anton`,size:t,fill:b6,paper:b6,ink:y6,dots:.18,tight:1.04,seed:e.length*5});g=u3(n,{font:`bowlby`,size:176,fill:x6,paper:b6,ink:y6,dots:.35,seed:4}),_=t.map(t=>({on:e(t,108),off:e(t,96),k:0})),u=performance.now()}).catch(()=>{_=t.map(()=>({k:0}))});let S=(e,t,n,r,a)=>{i.save(),i.translate(t,n),i.rotate(a),i.scale(r,r),i.drawImage(e,-e.w/2,-e.h/2,e.w,e.h),i.restore()};function C(e){c=requestAnimationFrame(C);let n=Math.min(.05,(e-d)/1e3),s=(e-u)/1e3;d=e,v*=Math.exp(-n*11),i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,r.width,r.height),i.fillStyle=`rgba(18,13,20,${.72*rb(s*8+.4)})`,i.fillRect(0,0,r.width,r.height),i.setTransform(f,0,0,f,p,m),i.fillStyle=y6,i.beginPath(),i.moveTo(-2e3,846),i.lineTo(3920,802),i.lineTo(3920,2200),i.lineTo(-2e3,2200),i.fill(),i.lineWidth=9,i.strokeStyle=x6,i.beginPath(),i.moveTo(-2e3,840),i.lineTo(3920,796),i.stroke(),h&&C6.forEach((t,n)=>{let r=h.box[t],o=216/(h.box[0][3]-h.box[0][1]),c=rb(((e-h.t)/1e3-n*.07)/.3),l=c<1?420*(1-c*c):0,u=a?0:Math.sin(s*2+n)*.012;i.save(),i.translate(246+n*476,1052+l),i.scale(1,1+u),i.drawImage(h.img,t%h.c*h.w,Math.floor(t/h.c)*h.h,h.w,h.h,-h.ax*o,-r[3]*o,h.w*o,h.h*o),i.restore()}),g&&S(g,480,372,Math.min(1,800/g.w)*(a?1:.6+.4*nb(rb(s/.22))),-.035);let l=s/.62;_.forEach((e,r)=>{e.k+=(+(r===o)-e.k)*(1-Math.exp(-n*22));let c=e.k>.5?e.on:e.off,u=eb+r*tb,d=a?1:nb(rb((s-r*.06)/.26)),f=r===o&&!a?Math.exp(-(l%1)*5)*.045:0;i.save(),i.translate(E6+(1-d)*1100+e.k*26,u),i.rotate(a?0:e.k*(Math.floor(l)%2?-.014:.01));let p=1+f+(r===o?v*.07:0);i.scale(p,p),e.k>.04&&(i.save(),i.scale(e.k,1),ib(i,-44,4,860,126,S6[r%3]),i.restore()),c?i.drawImage(c,-c.w*.04,-c.h/2,c.w,c.h):(i.font=`96px Anton`,i.fillStyle=b6,i.textBaseline=`middle`,i.fillText(t[r],0,0)),i.restore()})}c=requestAnimationFrame(C);let w=e=>{(e=(e+t.length)%t.length)!==o&&(o=e,v=1)},T=e=>{let n=r.getBoundingClientRect(),i=r.width/n.width,a=((e.clientX-n.left)*i-p)/f,o=((e.clientY-n.top)*i-m)/f,s=Math.round((o-eb)/tb);return a>950&&s>=0&&s<t.length&&Math.abs(o-eb-s*tb)<72?s:-1},E=e=>{e.metaKey||e.ctrlKey||(e.stopPropagation(),e.preventDefault(),e.repeat||([`ArrowDown`,`KeyS`,`KeyJ`,`KeyK`].includes(e.code)?w(o+1):[`ArrowUp`,`KeyW`,`KeyD`,`KeyF`].includes(e.code)?w(o-1):[`Enter`,`NumpadEnter`,`Space`].includes(e.code)?l(o):[`Escape`,`Backspace`].includes(e.code)&&l(0)))};addEventListener(`keydown`,E,!0);for(let e of[`pointerdown`,`pointerup`])r.addEventListener(e,e=>e.stopPropagation());r.addEventListener(`pointermove`,e=>{let t=T(e);r.style.cursor=t<0?``:`pointer`,t>=0&&w(t)}),r.addEventListener(`click`,e=>{e.stopPropagation();let t=T(e);t>=0&&l(t)});let D=setInterval(()=>{let e=[...navigator.getGamepads?.()??[]].find(e=>e?.connected);if(!e)return;let t=[12,13,0,1].map(t=>!!e.buttons[t]?.pressed).map((t,n)=>t||n===0&&e.axes[1]<-.6||n===1&&e.axes[1]>.6);s&&(t[0]&&!s[0]&&w(o-1),t[1]&&!s[1]&&w(o+1),t[2]&&!s[2]&&l(o),t[3]&&!s[3]&&l(0)),s=t},16),O=await y;return removeEventListener(`keydown`,E,!0),clearInterval(D),cancelAnimationFrame(c),x.disconnect(),r.remove(),O}var ob=()=>window.GM_BASE??`./`??`./`,sb=(e,t,n)=>e<t?t:e>n?n:e,cb=new Map,lb=new Map,ub=9,db=(e,t,n)=>{if(!e.has(t)){let r=fetch(`${ob()}${t.includes(`/`)?``:`clips/`}${t}.${n===`json`?`json`:`bin`}`).then(e=>{if(!e.ok||n===`json`!==/json/.test(e.headers.get(`content-type`)??``))throw Error(`No clip called `+t);return e[n]()});r.catch(()=>e.delete(t)),e.set(t,r)}return e.get(t)},fb=e=>db(cb,e,`json`),pb=e=>db(lb,e,`arrayBuffer`),mb=()=>{cb.clear(),lb.clear()},hb=class{constructor(e,t,n,r){Object.assign(this,{m:e,bits:t,got:n,broken:r,next:-1,tag:0,names:new Map}),this.d=new VideoDecoder({output:e=>{let t=this.names.get(e.timestamp);this.names.delete(e.timestamp),n(t,e)},error:e=>{console.warn(`clip`,e.message),r()}}),this.d.configure({codec:e.codec,codedWidth:e.w,codedHeight:e.h,optimizeForLatency:!0})}feed(e){let{m:t,d:n}=this,r=e-e%t.gop;if(n.state===`configured`)for((this.next<0||e<this.next||r>this.next)&&(this.next=r);this.next<=e;this.next++){let e=this.next,r=++this.tag;this.names.set(r,e),n.decode(new EncodedVideoChunk({type:e%t.gop?`delta`:`key`,timestamp:r,data:new Uint8Array(this.bits,t.at[e],t.at[e+1]-t.at[e])}))}}close(){this.d.state!==`closed`&&this.d.close()}};function gb(e,t,n,{DIAL:r,until:i}){let a=new Set,o={},s=[],c=!1,l=e=>{let t=s.indexOf(e);for(let e of s.slice(t+1,t+3))pb(e).catch(()=>{})};class u extends t{constructor(t,n,r,{from:i=0,to:o,loop:s=!1,hold:c=!0,rate:l=1,on:u=!0,h:d,w:f,over:p=1.02,...m}){super(e,t,{...r.full?{x:960,y:540,z:-100,anchor:[.5,.5]}:{anchor:[r.ax/r.w,1]},...m}),Object.assign(this,{clip:n,m:r,t:i,first:i,end:Math.min(o??r.len,r.len),loop:s,hold:c,rate:l,on:u,V:null,late:0,bits:null,kept:new Map,asked:new Set,last:null,lastN:-1,over:!1}),this.s=d?d/r.h:f?f/r.w:r.full?Math.max(1920/r.w,1080/r.h)*p:1,this.done=new Promise(e=>{this.fin=e}),pb(n).then(e=>{this.bits=e}).catch(e=>console.warn(e.message)),a.add(this),this.ahead()}size(){return[this.m.w,this.m.h]}no(e=this.t){let t=this.m,n=sb(Math.floor(e*t.fps+.001),0,Math.round(t.len*t.fps)-1);return t.seq?t.seq[n]:n}ahead(){if(e.fast||this.dead)return;if(!this.bits)return void pb(this.clip).then(()=>this.bits&&this.ahead()).catch(()=>{});let t=this.m,n=new Set,r=1/t.fps;for(let e=0,t=this.t;e<ub;e++,t+=r){if(t>=this.end){if(!this.loop)break;t=this.first+(t-this.end)}n.add(this.no(t))}this.loop&&n.add(this.no(this.first));for(let[e,t]of this.kept)!n.has(e)&&t!==this.last&&(this.kept.delete(e),t.close());this.want=n;for(let e of n)this.kept.has(e)||this.asked.has(e)||(this.asked.add(e),this.film()?this.reel.feed(e):this.unpack(e,t.codec?t.still:[t.at[e],t.at[e+1]]))}unpack(e,[t,n]){createImageBitmap(new Blob([new Uint8Array(this.bits,t,n-t)],{type:`image/webp`})).then(t=>this.keep(e,t)).catch(()=>this.asked.delete(e))}keep(e,t){if(this.asked.delete(e),this.dead||!this.want.has(e)||this.kept.has(e))return t.close();this.kept.set(e,t),this.pick()}film(){if(!this.m.codec||this.flat)return!1;if(!this.reel)try{this.reel=new hb(this.m,this.bits,(e,t)=>{if(this.dead||!this.want.has(e))return t.close();createImageBitmap(t).then(t=>this.keep(e,t)).catch(()=>this.asked.delete(e)).finally(()=>t.close())},()=>{this.flat=!0,this.asked.clear()})}catch(e){console.warn(`clip`,e.message),this.flat=!0}return!this.flat}pick(){let e=this.no(),t=this.kept.get(e);if(t&&t!==this.last){let n=this.last,r=this.lastN;this.last=t,this.lastN=e,n&&this.kept.get(r)!==n&&n.close()}return this.src=this.last,!!t}follow(e,t){this.V=e?.pos?e:null,this.vAt=t??this.t,this.late=0}step(t){if(super.step(t),!this.on||this.over)return this.ahead();let n=t/r.pace,i=n*this.rate,a=this.V;if(a&&!e.fast&&e.speed===1&&!e.crawling&&t){let e=a.pos();if(a.stopped||e>a.length)this.V=null;else if(e==null)this.late+=n,this.late<.5&&(i=0);else{let t=this.vAt+e-this.t;i=Math.abs(t)>.3?t:n*sb(1+t*5,.5,1.7)}}if(this.t+=i,this.t>=this.end-1e-6){if(this.loop){let e=Math.max(.05,this.end-this.first);this.t=this.first+(this.t-this.first)%e}else if(this.t=this.end-.5/this.m.fps,this.over=!0,this.fin(),!this.hold)return this.gone()}this.ahead()}paint(e,t){if(this.pick(),!this.last)return;let n=e.imageSmoothingQuality;e.imageSmoothingQuality=`high`,super.paint(e,t),e.imageSmoothingQuality=n}at(e){return i(()=>this.dead||this.over||this.t>=e-.004)}go(){return this.on=!0,this}stop(){return this.on=!1,this}gone(){super.gone(),this.free()}free(){this.dead=!0,this.reel?.close(),a.delete(this);for(let e of new Set([...this.kept.values(),this.last]))e?.close();this.kept.clear(),this.last=this.src=null,this.fin()}as(e,t=.5,n=.3,{name:r,color:i,facing:a=1,voice:o}={}){let s=g6[e],c=this,l=this.m;return{id:e,voice:o,who:{name:r??s?.name??e.toUpperCase(),color:i??s?.color??`#8E8E9C`,facing:a},film:c,group:c.group,depth:c.depth,part:`say`,flip:!1,frames:[0],talking:null,get dead(){return!!c.dead},mouth(){let e=c.flip?-1:1,r=c.y+c.oy+(n*l.h-l.h*c.anchor[1])*c.s;return{x:c.x+c.ox+(t*l.w-l.w*c.anchor[0])*c.s*e,y:r,top:r-90,h:180}},pose(){return this},look(){return this},squash(){return Promise.resolve()}}}}let d=e=>{let t=Object.assign(e,{t:0,over:!0,done:Promise.resolve(),at:()=>Promise.resolve(),go:()=>t,stop:()=>t,follow(){},m:{w:1280,h:720},anchor:[.5,.5]});return t.as=u.prototype.as,t},f=e=>!e.group.list.includes(e)||e.group!==n&&e.group.actor&&!n.list.includes(e.group.actor);return{film(t,{in:r,...i}={}){let a=o[t],s=r??n;if(!a)return console.warn(`Clip not in this show's films: `+t),d(e.add({x:960,y:540,...i,draw(){}}));let c=new u(s,t,a,i);return s.list.push(c),l(t),c},async load(e=[]){await Promise.all(e.map(e=>fb(e).then(t=>{o[e]=t}).catch(e=>console.warn(e.message)))),s=e.filter(e=>o[e]);let t=s.slice(0,2).map(e=>pb(e).catch(()=>{}));(async()=>{for(let e of s.slice(2))c||await pb(e).catch(()=>{})})(),await Promise.all(t)},get blank(){for(let e of a)if(!e.last&&!f(e))return!0;return!1},sweep(){for(let e of[...a])f(e)&&e.free()},async ready(e=3e3){let t=performance.now();for(;;){let n=!0;for(let e of a)f(e)||(e.ahead(),e.pick()||(n=!1));if(n||performance.now()-t>e)return;await new Promise(e=>setTimeout(e,8))}},end(){c=!0;for(let e of[...a])e.free()},live:a}}var _b=`modulepreload`,vb=function(e,t){return new URL(e,t).href},yb={},bb={},xb=function(e){return e.pathname.endsWith(`.css`)},Sb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Z=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=vb(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=xb(i);return Sb(yb,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?bb[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:_b,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete bb[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(bb[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Q=`#120d14`,Cb=`#fff3da`,wb=[`#35C46A`,`#F0382B`,`#FFC21A`,`#2E8BF0`],Tb=Math.PI*2,Eb=1920,e8=1080,t8={line:e=>e,out:e=>1-(1-e)**3,in:e=>e*e*e,both:e=>e*e*(3-2*e),back:e=>1+2.7*(e-1)**3+1.7*(e-1)**2,slam:e=>e<.3?2.6-1.68*(e/.3)**2:1-.08*Math.exp(-(e-.3)*8)*Math.cos((e-.3)*24),bounce:e=>{let t=7.5625,n=2.75;return e<1/n?t*e*e:e<2/n?t*(e-=1.5/n)*e+.75:e<2.5/n?t*(e-=2.25/n)*e+.9375:t*(e-=2.625/n)*e+.984375},elastic:e=>e===0||e===1?e:2**(-10*e)*Math.sin((e*10-.75)*Tb/3)+1},n8=e=>typeof e==`function`?e:t8[e]??t8.both,r8=(e=0,t=1)=>e+Math.random()*(t-e),i8={pace:.92,shake:.4,squash:.6,hop:.65,breath:.28},a8={cut:-.15,snap:.1,normal:.25,pause:.8,long:1.3},o8=.085,s8=e=>typeof e==`number`?(e-o8)*i8.pace:(a8[e]??console.warn(`No beat called `+e),((a8[e]??a8.normal)-o8)*i8.pace),c8=(e,t=0,n=1)=>e<t?t:e>n?n:e,l8=null,u8=Object.assign({"./music.js":()=>Z(()=>import(`./music-C9dOqQxW.js`).then(e=>e.t),[],import.meta.url)}),d8=class{constructor(e,t,n){Object.assign(this,{x:960,y:1080,s:1,sx:1,sy:1,r:0,alpha:1,z:0,depth:1,flip:!1,ox:0,oy:0,anchor:[.5,1],frame:0,fps:0,visible:!0,breathe:0,n:e.count++},n),this.S=e,this.group=t,this.age=0}size(){let e=this.src;return this.sheet&&e?[e.w,e.h]:e?[e.width,e.height]:[this.w??100,this.h??100]}use(e,t=[0],n=0,r=!0){this.sheet=e,this.frames=t,this.fps=n,this.loop=r,this.fi=0,this.frame=t[0];let i=this.S.sheets[e];return i?(this.src=i,this.fit()):console.warn(`Sheet not loaded: `+e),this}fit(){let e=this.src;if(!e||!this.sheet||!this.tall)return;let t=e.box[this.fitTo??0]??[0,0,e.w,e.h];this.s=this.tall/(t[3]-t[1])}to(e,t=.4,n=`both`){let r={};for(let t in e)r[t]=this[t]??0;return this.S.tween(t,t=>{for(let n in e)this[n]=r[n]+(e[n]-r[n])*t},n,this)}hop(e=60,t=.3){return e*=i8.hop,t*=1.15,this.S.tween(t,t=>{this.oy=-Math.sin(t*Math.PI)*e,this.sy=1+Math.sin(t*Tb)*.06,t>=1&&(this.sy=1)},`line`,this)}squash(e=.25,t=.35){return e*=i8.squash,this.S.tween(t,t=>{let n=Math.exp(-t*5)*Math.cos(t*18)*e;this.sy=1-n,this.sx=1+n*.8,t>=1&&(this.sx=this.sy=1)},`line`,this)}shake(e=14,t=.4){return e*=.6,this.S.tween(t,t=>{this.ox=Math.sin(t*30)*e*(1-t),t>=1&&(this.ox=0)},`line`,this)}look(e){return this.flip=e!==(this.who?.facing??1),this}gone(){let e=this.group.list,t=e.indexOf(this);t>=0&&e.splice(t,1),this.dead=!0}step(e){if(this.age+=e,this.frames?.length>1&&this.fps){this.fi+=e*this.fps;let t=this.frames.length;!this.loop&&this.fi>=t&&(this.fi=t-1),this.frame=this.frames[Math.floor(this.fi)%t]}this.tick?.(e,this);let t=this.sheet&&n6[this.sheet];t&&(this.roll=(this.roll??0)+((this.x-(this.was0??this.x))*(this.flip?-1:1)+(this.drive??0)*e)/(t.r*this.s),this.was0=this.x)}paint(e,t){if(!this.visible||this.alpha<=.003)return;let n=this.depth,r=1+(t.z-1)*n,i=960+(this.x+this.ox-960-(t.x-960)*n)*r,a=540+(this.y+this.oy-540-(t.y-540)*n)*r;e.save(),e.translate(i,a),this.r&&e.rotate(this.r),e.globalAlpha*=c8(this.alpha);let o=this.breathe?Math.sin(this.age*2.1+this.n)*this.breathe:0;if(e.scale(this.s*this.sx*r*(this.flip?-1:1),this.s*this.sy*r*(1+o)),this.draw)this.draw(e,this);else if(this.color)e.fillStyle=this.color,e.fillRect(-(this.w??Eb)*this.anchor[0],-(this.h??e8)*this.anchor[1],this.w??Eb,this.h??e8);else if(this.sheet&&this.src){let t=this.src,n=this.frame;if(e.drawImage(t.img,n%t.c*t.w,(n/t.c|0)*t.h,t.w,t.h,-(this.ax??t.ax),-t.h*this.anchor[1],t.w,t.h),this.roll){let n=n6[this.sheet];if(n){e.translate(-(this.ax??t.ax),-t.h*this.anchor[1]);for(let r of n.at)o6(e,t.img,r,n.r,this.roll)}}}else if(this.src){let[t,n]=this.size();e.drawImage(this.src,-t*this.anchor[0],-n*this.anchor[1],t,n)}e.restore()}},f8=class extends d8{constructor(e,t,n,{pose:r,...i}){super(e,t,{breathe:.006,...i}),this.born=e?.t??0,this.id=n,this.who=g6[n]??{name:n.toUpperCase(),color:`#fff`,facing:1},this.blink=r8(1,4),this.pose(r??`smile`)}pose(e){let t=_6[e];if(!t)return console.warn(`No pose `+e),this;let n=`c_${this.id}${this.outfit??``}_${t[0]}`;this.posed=e,this.part=t[0];let r=v6.has(t[0])?this.waist??this.h:this.h;return this.tall=r,this.fitTo=0,this.use(n,t[1],t[2]),this.mouths=t[3],this.shut=t[4],this}use(e,t=[0],n=0,r=!0){let i=this.src&&this.sheet?{sheet:this.sheet,src:this.src,frame:this.frame,s:this.s,ax:this.ax,flip:this.flip}:null,a=this.S;return super.use(e,t,n,r),i&&a&&!a.fast&&!a.calm&&a.t-this.born>.12&&this.visible&&this.alpha>.3&&!(i.sheet===e&&this.alike(i.frame,this.frame))&&(this.turn?.fresh||(this.turn={t:0,was:i,k:1,fresh:!0,dip:Math.abs(this.vx??0)>60||a.t-(this.turned??-9)<.35?0:.05}),this.turned=a.t),this}alike(e,t){if(e===t)return!0;let n=this.src?.box?.[e],r=this.src?.box?.[t];return!!n&&!!r&&n.every((e,t)=>Math.abs(e-r[t])<(n[3]-n[1])*.05)}squash(e,t){return this.turn&&(this.turn.k=.35),super.squash(e,t)}paint(e,t){let n=this.turn;if(!n)return super.paint(e,t);let r={sheet:this.sheet,src:this.src,frame:this.frame,s:this.s,ax:this.ax,flip:this.flip,sx:this.sx,sy:this.sy},i=.075*i8.squash*n.k,a;if(n.t<n.dip)a=-.7*n.t/n.dip,Object.assign(this,n.was);else{let e=n.t-n.dip;a=Math.exp(-e*13)*Math.cos(e*21)}this.sy*=1+a*i,this.sx*=1-a*i*.7,super.paint(e,t),Object.assign(this,r)}speak(e){let t=this.mouths,n=Math.floor(this.S.t/i8.pace*12);if(n===this.mn)return;if(this.mn=n,t.length<2){this.frame=t[0];return}if(this.src?.box&&!this.alike(t[0],t[1])){this.lull=e>.12?0:(this.lull??9)+1;let n=t[+(this.lull<3)];n!==this.frame&&(this.frame=n,!this.turn&&!this.S.fast&&(this.turn={t:0,dip:0,k:.6}));return}let r=t.length-1,i=r===1?+(e>.36):e<=.2?0:e<.64?1:r===2?2:2+Math.min(r-2,Math.floor((e-.64)/.36*(r-1)));if(this.same=i===this.was?this.same+1:0,this.was=i,i&&this.same>=(i===r?2:3)){for(i+=i===r||Math.random()<.5?-1:1;i>0&&t[i]===this.frame;)i--;this.was=-1}this.frame=t[i]}step(e){this.vx=e?(this.x-(this.x0??this.x))/e:0,this.x0=this.x,super.step(e),this.turn&&(this.turn.fresh=!1,this.turn.t+=e,this.turn.t>this.turn.dip+.42&&(this.turn=null)),this.talking&&this.mouths?this.speak(this.talking()):this.shut!=null&&(this.blink-=e,this.blink<0&&(this.frame=this.shut,this.blink<-.12&&(this.blink=r8(1.4,4.5),this.frame=this.frames[0])))}mouth(){let e=this.src?.box?.[this.frames[0]]??[0,0,100,100],t=(e[3]-e[1])*this.s,n=this.y+this.oy-(this.src.h-e[1])*this.s,r=this.flip?-1:1,i=((e[0]+e[2])/2-this.src.ax)*this.s*r,a=v6.has(this.part);return{x:this.x+this.ox+i*(a?.4:.2)+r*(a?t*.1:t*.04),y:n+t*(a?.34:.13),top:n,h:t}}},p8=class{constructor(e,t={}){Object.assign(this,{S:e,list:[],cam:{x:960,y:540,z:1,r:0}},t)}add(e){let t=new d8(this.S,this,e);if(e.sheet)t.tall=e.h,t.use(e.sheet,e.frames??[0],e.fps??0,e.loop??!0),e.frame!=null&&(t.frame=e.frame);else if(e.pic||e.canvas){if(t.src=e.canvas??this.S.pics[e.pic],!t.src)console.warn(`Picture not loaded: `+e.pic);else{let n=e.canvas?.w?[e.canvas.w,e.canvas.h]:t.size();e.canvas?.w&&(t.size=()=>n),e.h?t.s=e.h/n[1]:e.w&&(t.s=e.w/n[0])}}return this.list.push(t),t}person(e,t={}){let n=new f8(this.S,this,e,{h:760,...t});return this.list.push(n),n}bg(e,t={}){if(typeof e==`function`)return this.add({draw:e,x:0,y:0,z:-100,depth:0,...t});if(e[0]===`#`)return this.add({color:e,x:960,y:540,anchor:[.5,.5],z:-101,depth:0,w:1960,h:1120,...t});let n=this.S.pics[e];if(!n)return console.warn(`Picture not loaded: `+e),this.bg(`#2a1b33`);let r=Math.max(Eb/n.width,e8/n.height)*(t.over??1.08);return this.add({pic:e,x:960,y:540,anchor:[.5,.5],z:-100,depth:.6,s:r,...t})}step(e){for(let t of[...this.list])t.step(e)}paint(e,t=this.cam){this.list.sort((e,t)=>e.z-t.z||e.n-t.n),t.r&&(e.translate(960,540),e.rotate(t.r),e.translate(-960,-540));for(let n of this.list)n.paint(e,t)}},m8=null;async function h8(e,t,{base:n=`./`,save:r={},last:i={},bot:a=!1,speed:s=1,onMenu:c}={}){let l=document.createElement(`div`);l.className=`show`,l.style.cssText=`position:absolute;inset:0;background:#0d0a10;overflow:hidden;z-index:5`;let u=document.createElement(`canvas`);u.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block`;let d=document.createElement(`div`);d.style.cssText=`position:absolute;inset:0;pointer-events:none`,l.append(u,d),e.append(l);let f=u.getContext(`2d`,{alpha:!1}),p=0,m=1,h=0,g=0,_=()=>{let e=l.getBoundingClientRect(),t=Math.min(devicePixelRatio||1,2),n=Math.min(1920,e.width*t)/e.width;u.width=Math.round(e.width*n),u.height=Math.round(e.height*n),m=Math.min(u.width/Eb,u.height/e8),h=(u.width-Eb*m)/2,g=(u.height-e8*m)/2};_();let v=new ResizeObserver(_);v.observe(l);let y=new p8(null),b=new p8(null),x=new Set,S=[],C=[],w=[],T=new Set,E=()=>-9,D=0,O=!1,k=0,A=!1,j,M=0,N=0,P=1,F={},ee=new Promise(e=>{j=e}),te=(e,t={})=>L.fast?C0[e]?{length:t.tight&&b0[e]?b0[e].reduce((e,[t,n])=>e+n-t,0):C0[e],at:[],stop(){}}:null:fv(e,t),I=(e,t,n)=>L.fast?{length:.3+t.length*.045,at:[],stop(){}}:yy(e,t,n),L={count:0,t:0,speed:s,host:l,cv:u,sheets:{},pics:{},base:n,save:r,last:i,bot:a,calm:n4(),root:y,cam:y.cam,show:t,m:null,INK:Q,PAPER:Cb,LANES:wb,PEOPLE:g6,rand:r8,add:e=>(e.over?b:y).add(e),person:(e,t)=>y.person(e,t),overs:()=>[...b.list],list:()=>[...y.list],bg:(e,t)=>y.bg(e,t),clear(...e){for(let t of[y])t.list=t.list.filter(t=>e.includes(t));for(let e of[...w])e.gone(void 0,t.neat);F={},Object.assign(y.cam,{x:960,y:540,z:1,r:0})},quiet(){for(let e of[...w])e.gone()},every(e){return x.add(e),()=>x.delete(e)},after(e,t){L.wait(e).then(t)},tween(e,t,n=`both`,r){return new Promise(i=>{let a={k:0,sec:Math.max(.001,e),f:t,e:n8(n),ok:i,own:r};C.push(a),t(a.e(0))})},beat:(e=1)=>{if(!L.m)return L.wait(.12);let t=L.m.now(),n=Math.ceil((t+.03)/e)*e,r=L.t+(n-t)*(L.m.spb||.4)*1.4+.3;return R(()=>!L.m||L.m.now()>=n||L.t>r)},beats:e=>{if(!L.m)return L.wait(e*.4);let t=L.m.now(),n=Math.round(t)+e,r=L.t+(n-t)*(L.m.spb||.4)*1.4+.3;return R(()=>!L.m||L.m.now()>=n||L.t>r)},onBeat(e,t=1){let n=L.m?Math.floor(L.m.now()/t):0;return L.every(()=>{if(!L.m)return;let r=Math.floor(L.m.now()/t);r>n&&(n=r,e(r*t))})},get pulse(){if(!L.m)return 0;let e=L.m.now(),t=L.m.pulse/L.m.spb||1;return Math.exp(-((e/t%1+1)%1)*5)},shot(e,t=.6,n=`both`){let r=y.cam,i={...r},a={};for(let t in e)F[t]=a;return t?L.tween(t,t=>{for(let n in e)F[n]===a&&(r[n]=i[n]+(e[n]-i[n])*t)},n,r):Object.assign(r,e)},shake(e=1){L.quake=Math.max(L.quake??0,L.calm?0:e*i8.shake)},look(e){l.dataset.look=e??``,d.className=e?`look-`+e:``,u.style.filter={noir:`grayscale(1) contrast(1.25) brightness(1.02)`,vhs:`saturate(1.35) contrast(1.05) blur(.6px)`,doc:`saturate(.85) sepia(.18)`,arcade:`saturate(1.25) contrast(1.05)`}[e]??``},async wipe(e=`slash`,t=Q,n,r=.5){let i=b.add({x:0,y:0,depth:0,z:900,k:0,draw:(n,r)=>E8[e]?.(n,r.k,t,r)});if(e===`whip`){let e=y.cam,t=e.x;await L.tween(r*.4,n=>{e.x=t+2600*n,i.k=n},`in`),await n?.();let a=y.cam.x;await L.tween(r*.6,e=>{y.cam.x=a-2600*(1-e),i.k=1-e},`out`),i.gone()}else await L.tween(r/2,e=>{i.k=e},`line`),await n?.(),await L.wait(.03),await L.tween(r/2,e=>{i.k=1+e},`line`),i.gone()},panel(e){let t=new p8(L,{bg0:`#ffffff`,slant:0,...e}),n=(e.over?b:y).add({x:0,y:0,depth:0,z:e.z??50,draw:n=>{let{x:r,y:i,w:a,h:o,slant:s}=t;n.beginPath(),n.moveTo(r+s,i),n.lineTo(r+a+s,i),n.lineTo(r+a-s,i+o),n.lineTo(r-s,i+o),n.closePath(),n.save(),n.clip(),n.fillStyle=t.color??`#120d14`,n.fillRect(r-Math.abs(s),i,a+2*Math.abs(s),o),n.save(),n.translate(r+a/2-960*t.fit,i+o/2-540*t.fit),n.scale(t.fit,t.fit),t.paint(n),n.restore(),n.restore(),n.lineWidth=e.line??14,n.strokeStyle=Q,n.lineJoin=`miter`,n.stroke()},tick:e=>t.step(e)});return t.fit??=Math.max(t.w/Eb,t.h/e8),t.actor=n,t.to=(e,n,r)=>{let i={};for(let n in e)i[n]=t[n];return L.tween(n,n=>{for(let r in e)t[r]=i[r]+(e[r]-i[r])*n},r,t)},t.gone=()=>n.gone(),e.bg&&t.bg(e.bg,e.bgo),t},big(e,{x:t=960,y:n=420,size:r=240,r:i=-.05,fill:a=`#FFC21A`,ink:o=Q,paper:s=Cb,font:c=`bowlby`,sec:l,how:u=`slam`,z:d=700,over:f=!0,...p}={}){let m=u3(String(e).split(`
`),{size:r,fill:a,ink:o,paper:s,font:c,seed:e.length*7,...p}),h=(f?b:y).add({canvas:m,x:t,y:n,r:i,z:d,anchor:[.5,.5],depth:+!f}),g=h.s;if(u===`slam`)L.tween(.3,e=>{h.s=g*e},`slam`,h),L.shake(.5);else if(u===`grow`)L.tween(.35,e=>{h.s=g*e},`back`,h);else if(u===`drop`){let e=h.y;L.tween(.5,t=>{h.y=e-900*(1-t)},`bounce`,h)}return h.leave=(e=.16)=>L.tween(e,e=>{h.alpha=1-e,h.s=g*(1+e*.25),e>=1&&h.gone()},`in`,h),l&&L.wait(l).then(()=>!h.dead&&h.leave()),h},sound(e,t,n,{size:r=110,fill:i=`#FFC21A`,sec:a=.55,...o}={}){let s=L.big(e,{x:t,y:n,size:r,fill:i,r:r8(-.2,.2),how:`grow`,z:690,over:!1,...o});return L.wait(a).then(()=>!s.dead&&s.leave(.12)),s},label(e,{x:t=960,y:n=980,size:r=52,color:i=Q,back:a=`#FFC21A`,font:o=`Anton`,r:s=0,z:c=650,pad:l=26,how:u=`grow`,sec:d,over:p=!0,align:m=`center`,max:h=1700}={}){let g=C8(f,e,`${r}px ${o}`,h),_=Math.max(...g.map(e=>e.w))+l*2,v=g.length*r*1.22+l*1.1,x=(p?b:y).add({x:t,y:n,r:s,z:c,depth:+!p,draw:e=>{let t=m===`left`?0:-_/2;a&&(e.fillStyle=Q,e.fillRect(t+9,-v/2+9,_,v),e.fillStyle=a,e.fillRect(t,-v/2,_,v),e.lineWidth=6,e.strokeStyle=Q,e.strokeRect(t,-v/2,_,v)),e.font=`${r}px ${o}`,e.textBaseline=`middle`,e.textAlign=m===`left`?`left`:`center`,e.fillStyle=i,a||(e.lineWidth=r*.2,e.lineJoin=`round`,e.strokeStyle=Q),g.forEach((t,n)=>{let i=(n-(g.length-1)/2)*r*1.22+y8(e),o=m===`left`?l:0;a||e.strokeText(t.t,o,i),e.fillText(t.t,o,i)})}});if(x.wide=_,x.high=v,u===`grow`)L.tween(.22,e=>{x.sx=e,x.sy=e},`back`,x);else if(u===`slide`){let e=x.x;L.tween(.3,t=>{x.x=e-1800*(1-t)},`out`,x)}return x.leave=(e=.14)=>L.tween(e,e=>{x.alpha=1-e,e>=1&&x.gone()},`in`,x),d&&L.wait(d).then(()=>!x.dead&&x.leave()),x},plate(e,t=``,{name:n,x:r=90,y:i=785,sec:a=2.6,size:o=150,color:s,small:c=!1}={}){let l=g6[e],u=(n??l?.name??e).toUpperCase(),d=s??l?.color??`#FFC21A`,p=c?o*.6:o,m=x8(d)<.42?Cb:Q,h=t?C8(f,t,`${p*.44}px Anton`,1500):[];f.save(),f.setTransform(1,0,0,1,0,0),f.font=`${p}px Bowlby`;let g=f.measureText(u).width+p*.7;h.length&&Math.max(...h.map(e=>e.w))+p*.5,f.restore();let _=p*1.12,v=p*.56,y=b.add({x:r,y:i,depth:0,z:670,k:0,draw:(e,t)=>{let n=(t,n,r,i,a,o=18)=>{e.beginPath(),e.moveTo(t+o,n),e.lineTo(t+r+o,n),e.lineTo(t+r-o,n+i),e.lineTo(t-o,n+i),e.closePath(),e.fillStyle=a,e.fill()},r=-2200*(1-t.k);n(r+12,14,g,_,Q),n(r,0,g,_,Q,20),n(r+8,8,g-16,_-16,d),e.font=`${p}px Bowlby`,e.textAlign=`left`,e.textBaseline=`middle`,e.fillStyle=m,e.fillText(u,r+p*.35,_/2+y8(e)),h.forEach((r,i)=>{let a=2600*(1-(t.k2??1))+26,o=_+4+i*v;n(a,o,r.w+p*.5,v+2,Q,10),e.font=`${p*.44}px Anton`,e.fillStyle=Cb,e.fillText(r.t,a+p*.22,o+v/2+y8(e))})}});return y.k2=0,L.tween(.24,e=>{y.k=e},`out`,y),L.wait(.16).then(()=>{L.tween(.26,e=>{y.k2=e},`out`,y)}),y.leave=(e=.16)=>L.tween(e,e=>{y.x=r-2300*e,e>=1&&y.gone()},`in`,y),a&&L.wait(a).then(()=>!y.dead&&y.leave()),y},stamp(e,{x:t=960,y:n=540,r=-.1,size:i=120,color:a=`#F0382B`,sec:o,z:s=695,over:c=!0}={}){let l=String(e).split(`
`),u=`${i}px Anton`;f.save(),f.setTransform(1,0,0,1,0,0),f.font=u;let d=Math.max(...l.map(e=>f.measureText(e).width))+i*.7,p=l.length*i*1.16+i*.42;f.restore();let m=(c?b:y).add({x:t,y:n,r,z:s,depth:+!c,draw:e=>{e.fillStyle=Cb,e.fillRect(-d/2,-p/2,d,p),e.lineWidth=i*.09,e.strokeStyle=a,e.strokeRect(-d/2+i*.1,-p/2+i*.1,d-i*.2,p-i*.2),e.font=u,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=a,l.forEach((t,n)=>e.fillText(t,0,(n-(l.length-1)/2)*i*1.16+y8(e)))}});return L.tween(.18,e=>{m.sx=m.sy=1+1.6*(1-e),m.alpha=Math.min(1,e*2)},`in`,m).then(()=>L.shake(.6)),L.sfx(`stamp`),m.leave=(e=.12)=>L.tween(e,e=>{m.alpha=1-e,e>=1&&m.gone()},`in`,m),o&&L.wait(o).then(()=>!m.dead&&m.leave()),m},voice(e,t,{name:n,color:r,facing:i=1}={}){let a=g6[e];return{id:a?e:`phone`,who:{name:n??a?.name??e,color:r??a?.color??`#8E8E9C`,facing:i},group:y,depth:1,part:`say`,flip:!1,frames:[0],talking:null,mouth:()=>{let e=typeof t==`function`?t():t;return{top:e.y-90,h:180,...e}},pose(){return this},squash(){},dead:!1}},shadow(e,t=`#000`){let n=e+`|`+t;if(L.sheets[n]||!L.sheets[e])return n;let r=L.sheets[e],i=document.createElement(`canvas`);i.width=r.img.width,i.height=r.img.height;let a=i.getContext(`2d`);return a.drawImage(r.img,0,0),a.globalCompositeOperation=`source-in`,a.fillStyle=t,a.fillRect(0,0,i.width,i.height),L.sheets[n]={...r,img:i},n},async say(e,n,r={}){let i=r.film??e.film;i&&r.from!=null&&await i.at(r.from);let a=oe(e,n,r);i&&i.follow(a.voice,r.from),t.tight||r.then!=null?(R(()=>a.done||e.dead).then(()=>a.gone(a.over)),await R(()=>a.over||L.t-a.t0>=(r.then==null?a.speaks+(r.gap??.08):a.last()+s8(r.then)))):(await R(()=>a.done||e.dead),a.gone(),r.cut==null&&!e.dead&&await L.wait(r.breath??i8.breath))},gap:(e=`normal`)=>R(()=>L.t>=E()+s8(e)),quip(e,t,n=1.3,r={}){let i=oe(e,t,{...r,game:!0,hold:n});return R(()=>i.done).then(()=>i.gone()),i},async tell(e,{who:t,sec:n,font:r=`Talk`,y:i=960,size:a=50,back:o=`#FFE9A8`,wait:s=!0,talk:c=`typed`,x:l=960}={}){let u=L.label(e,{x:l,y:i,size:a,font:r,back:o,max:1400,how:`grow`,z:660}),d;t&&(d=L.label(t,{x:l-u.wide/2+20,y:i-u.high/2-8,size:34,font:`Anton`,back:Q,color:Cb,align:`left`,pad:14,z:661})),c&&!L.fast&&X.talk(c,e,{gain:.6}),e.split(` `).length;let f=Math.max(n??0,ie(e));if(!s)return L.wait(f).then(()=>{u.dead||u.leave(),d?.leave()}),u;let p=ae(f);await R(()=>p.done),u.leave(),d?.leave()},async june(e,{text:n,then:r,film:i,from:a,wait:o=!0,top:s=!1,x:c=960,max:l=1360,y:u=s?118:972,sec:d=0,breath:p=.45,gap:m=.12,cues:h,who:g=`JUNE`,color:_=`#12A594`,by:v=`june`}={}){i&&a!=null&&await i.at(a);let y=Array.isArray(n)?n:null;if(y&&(n=y.join(` `)),L.event?.(`june`,e),_8(t.id,v,n??w0[e]?.text??``,e),t.neat)for(let e of[...w])e.gone();let x=w0[e],S=C0[e]?e:t.neat?rv(`june`,n??w0[e]?.text??``,t.part??t.id)??e:e,C=y??(n?[n]:x?.parts??[x?.text??``]),D=te(C0[e]?e:rv(`june`,n??w0[e]?.text??``,t.part??t.id),{tight:t.tight}),O=Math.max(D&&T.add(D)?D.length:0,d,D?0:ie(C.join(` `))),k=y&&h?[0,...h,O]:y?y.map((e,t)=>O*y.slice(0,t).join(` `).length/n.length).concat(O):[0,...x?.cuts??[],O],A=L.t,j=()=>(D?.last??O)*i8.pace,M=E();E=()=>Math.max(M,A+j()),i?.follow(D,a),L.saying={text:C.join(` `),id:S,t0:A,sec:D?.length??O,V:D},L.m?.duck?.(.45),L.talks=L.t+O*i8.pace,L.telling?.gone();let N=-1,P=[],F=0,ee=`50px Talk`,I=L.telling=b.add({x:c,y:u,z:660,depth:0,alpha:0,draw:e=>{let t=P.length*62+40;e.fillStyle=`rgba(18,13,20,.9)`,e.beginPath(),e.roundRect(-F/2-44,-t/2,F+88,t,16),e.fill(),e.font=`34px Anton`;let n=I?.tag??g,r=I?.color??_,i=Math.max(116,e.measureText(n).width+52);e.fillStyle=r,e.beginPath(),e.roundRect(-F/2-44,-t/2-40,i,48,10),e.fill(),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=x8(r)>.5?Q:Cb,e.fillText(n,-F/2-44+i/2,-t/2-16+y8(e)),e.fillStyle=Cb,e.font=ee,P.forEach((t,n)=>e.fillText(t.t,0,(n-(P.length-1)/2)*62+2))},tick:()=>{let e=k.findLastIndex(e=>L.t-A>=e*i8.pace),t=Math.min(Math.max(0,e),C.length-1);t!==N&&(N=t,P=C8(f,C[t],ee,l),F=Math.max(...P.map(e=>e.w)),I.y=u+(s?31:-31)*(P.length-1))}});L.tween(.25,e=>{I.alpha=e},`out`,I);let ne=(async()=>{await L.wait(O*i8.pace+.25),I.dead||L.tween(.25,e=>{I.alpha=1-e,e>=1&&I.gone()},`line`,I),L.telling===I&&(L.telling=null,L.m?.duck?.(1))})();return o&&r!=null?await R(()=>L.t-A>=j()+s8(r)):o&&t.tight?await L.wait(Math.max(0,O*i8.pace+m)):o&&(await ne,await L.wait(p)),I},vo(e,n,{gain:r=1.35,part:i=t.part??t.id}={}){let a=rv(e,n,i);return _8(t.id,e,n,a),a?te(a,{gain:r}):null},heard:(e,n)=>_8(t.id,e,n,rv(e,n,t.part??t.id)),async game(e,n,r=[[`go`,`GO`]],{fill:i=`#FFC21A`}={}){let a=L.t,o=u3(e.toUpperCase(),{size:e.length>16?112:140,fill:i,ink:Q,paper:Cb,font:`bowlby`,seed:e.length*5}),s=String(n).split(`
`).flatMap(e=>C8(f,e,`56px Talk`,1240)),c=s4()?`A`:`SPACE`,l=b.add({x:960,y:540,z:690,depth:0,alpha:0,draw:e=>{e.fillStyle=`rgba(12,8,13,.78)`,e.fillRect(-1e3,-600,2e3,1200),e.drawImage(o,-o.w/2,-330-o.h/2,o.w,o.h),e.font=`56px Talk`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=Cb,s.forEach((t,n)=>e.fillText(t.t,0,-150+n*72));let n=-150+s.length*72+30,i=e=>e===`go`?s4()?120:250:120,l=r.length*250;if(r.forEach(([t,r],a)=>{let o=-l/2+250*(a+.5),s=i(t);w8(e,t===`go`?c:ne(t),o-s/2,n,s,104,t===`go`?Cb:wb[t],0),e.font=`40px Anton`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=t===`go`?Cb:wb[t],e.fillText(r,o,n+168)}),L.t-a>.5){let n=c.length>1?470:340,r=1+(L.calm?0:.02+.02*Math.sin((L.t-a)*4));e.save(),e.translate(0,432),e.scale(r,r);for(let[t,r]of[[11,Q],[0,`#FFC21A`]])e.beginPath(),e.moveTo(-n/2+12+t,-54+t),e.lineTo(n/2+12+t,-58+t),e.lineTo(n/2-12+t,54+t),e.lineTo(-n/2-12+t,57+t),e.closePath(),e.fillStyle=r,e.fill(),t||(e.lineWidth=9,e.strokeStyle=Q,e.stroke());let i=c.length>1?205:88;e.save(),e.translate(-n/2+38,-42),e.scale(.8,.8),w8(e,c,0,0,i/.8,92,Cb,0),e.restore(),e.font=`62px Anton`,e.textAlign=`left`,e.textBaseline=`middle`,e.fillStyle=Q,e.fillText(t.neat?`START`:`READY`,-n/2+38+i+24,y8(e)),e.restore()}}});L.sfx(`plate`,{gain:.7}),await L.tween(.25,e=>{l.alpha=e},`out`,l),await L.wait(.45),L.bot?await L.wait(t.neat?2.6:1.4):await L.press(`go`),await L.tween(.2,e=>{l.alpha=1-e,e>=1&&l.gone()},`line`,l),await L.wait(.5)},async music(e,t={}){if(!(l8??=await u8[`./music.js`]?.().catch(()=>null)))return null;try{L.m=await l8.music(e,t),s!==1&&L.m.rate?.(s,0)}catch(t){console.warn(`music`,e,t.message),L.m=null}return L.m},sfx:(e,n)=>{if(p++,L.fast)return{stop(){}};try{let r=t.real&&t6[e];return r?X.play(r[0],{...n,gain:(n?.gain??1)*r[1],rate:(n?.rate??1)*r[2]}):X.play(e,n)}catch{return null}},room(e,t){return L.air?.stop?.(.4),L.fast?(L.air=null,L.air_=()=>{L.air_=null,L.room(e,t)},null):(L.air_=null,L.air=e?X.loop(e,t):null,L.air)},held:e=>se.has(e),onKey(e){return z.add(e),()=>z.delete(e)},press(e=`go`,t){let n=[].concat(e);return new Promise(e=>{let r=L.onKey((e,t)=>{t&&n.includes(e)&&(r(),i(e))}),i=t=>{i=()=>{},r(),e(t)};t&&L.wait(t).then(()=>i(null)),L.bot&&L.wait(r8(.35,.8)).then(()=>i(n[Math.random()*n.length|0]))})},prompt(e,t,{x:n=960,y:r=965,sub:i}={}){let a=e===`go`?s4()?`A`:`SPACE`:ne(e),o=typeof e==`number`?wb[e]:Cb,s=b.add({x:n,y:r,depth:0,z:640,verb:t,sub:i,pop:0,draw:(t,n)=>{t.font=`84px Anton`;let r=a.length>1?60+a.length*38:130,i=t.measureText(n.verb).width,s=r+34+i,c=L.held(e)||n.pop>.1?10:6*L.pulse;t.fillStyle=`rgba(18,13,20,.86)`,t.fillRect(-s/2-44,-78,s+88,156),t.translate(-s/2,0),w8(t,a,0,-58,r,104,o,c),t.font=`84px Anton`,t.textAlign=`left`,t.textBaseline=`middle`,t.fillStyle=Cb,t.fillText(n.verb,r+34,y8(t)),n.sub&&(t.font=`40px Anton`,t.textAlign=`center`,t.fillStyle=`#FFC21A`,t.lineWidth=9,t.strokeStyle=Q,t.lineJoin=`round`,t.strokeText(n.sub,s/2,-108),t.fillText(n.sub,s/2,-108))},tick:(e,t)=>{t.pop*=Math.exp(-e*12),t.sx=t.sy=t.grow*(1+t.pop*.08)}});return s.grow=1,L.tween(.25,e=>{s.grow=e},`back`,s),s.set=(e,t)=>{s.verb=e,s.sub=t,s.pop=1},s.hit=()=>{s.pop=1},s.leave=()=>L.tween(.12,e=>{s.alpha=1-e,e>=1&&s.gone()},`line`,s),s},pads(e,t,{y:n=985,at:r}={}){let i=[0,1,2,3].map(e=>({x:r?.[e]??960+(e-1.5)*300,pop:0,want:0,on:!1})),a=b.add({x:0,y:0,depth:0,z:640,k:0,verb:t,draw:(t,r)=>{i.forEach((i,a)=>{let o=r.k*(1+i.pop*.15+(i.on?.12+.05*Math.sin(L.t*22):0));if(t.save(),t.translate(i.x,n),t.scale(o,o),i.on){t.fillStyle=Cb,t.beginPath();for(let e=0;e<24;e++){let n=e/24*Tb+L.t*2,r=e%2?96:118;t.lineTo(Math.cos(n)*r,Math.sin(n)*r)}t.closePath(),t.lineWidth=8,t.strokeStyle=Q,t.stroke(),t.fill()}w8(t,ne(a),-58,-58,116,104,wb[a],L.held(a)||i.pop>.2?10:0),e?.[a]&&(t.font=`38px Anton`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineWidth=10,t.lineJoin=`round`,t.strokeStyle=Q,t.strokeText(e[a],0,72),t.fillStyle=Cb,t.fillText(e[a],0,72)),t.restore()}),r.verb&&(t.font=`64px Anton`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineWidth=16,t.lineJoin=`round`,t.strokeStyle=Q,t.strokeText(r.verb,960,n-128),t.fillStyle=`#FFC21A`,t.fillText(r.verb,960,n-128))},tick:e=>{for(let t of i)t.pop*=Math.exp(-e*11)}});return L.tween(.3,e=>{a.k=e},`back`,a),a.hit=e=>{i[e].pop=1},a.want=(e,t)=>{i[e].on=t},a.wants=e=>i[e].on,a.pads=i,a},bar({x:e=960,y:t=120,w:n=700,h:r=44,label:i=``,color:a=`#35C46A`,v:o=1,flip:s=!1}={}){return b.add({x:e,y:t,depth:0,z:630,v:o,shown:o,draw:(e,t)=>{e.fillStyle=Q,e.fillRect(-n/2-8,-r/2-8,n+16,r+16),e.fillStyle=`#4a2f3d`,e.fillRect(-n/2,-r/2,n,r);let o=n*c8(t.shown),c=n*c8(t.v);if(e.fillStyle=Cb,e.fillRect(s?n/2-o:-n/2,-r/2,o,r),e.fillStyle=t.tint??a,e.fillRect(s?n/2-c:-n/2,-r/2,c,r),i){e.font=`44px Anton`,e.textAlign=s?`right`:`left`,e.textBaseline=`bottom`,e.lineWidth=10,e.lineJoin=`round`,e.strokeStyle=Q;let t=s?n/2:-n/2;e.strokeText(i,t,-r/2-12),e.fillStyle=Cb,e.fillText(i,t,-r/2-12)}},tick:(e,t)=>{t.shown+=(t.v-t.shown)*(1-Math.exp(-e*4))}})},puff(e,t,n=7,r=Cb,i=60){for(let a=0;a<n;a++){let n=r8(0,Tb),a=r8(60,260),o=r8(16,46),s=y.add({x:e,y:t,z:i,draw:(e,t)=>{e.beginPath(),e.arc(0,0,o*t.k,0,Tb),e.fillStyle=r,e.fill(),e.lineWidth=6,e.strokeStyle=Q,e.stroke()}});s.k=1,L.tween(r8(.3,.6),r=>{s.x=e+Math.cos(n)*a*r,s.y=t+Math.sin(n)*a*r*.6-40*r,s.k=Math.max(.01,1-r),r>=1&&s.gone()},`out`,s)}},stars(e,t,n=6,r=`#FFC21A`){for(let i=0;i<n;i++){let a=i/n*Tb+r8(0,.6),o=r8(120,300),s=y.add({x:e,y:t,z:61,r:r8(0,3),draw:(e,t)=>{S8(e,0,0,5,30*t.k,13*t.k),e.fillStyle=r,e.lineWidth=7,e.strokeStyle=Q,e.stroke(),e.fill()}});s.k=1,L.tween(r8(.35,.6),n=>{s.x=e+Math.cos(a)*o*n,s.y=t+Math.sin(a)*o*n,s.r+=.1,s.k=1-n*.9,n>=1&&s.gone()},`out`,s)}},confetti(e=90,t=wb,n=600){let r=Array.from({length:e},()=>({x:r8(0,Eb),y:r8(-900,-20),v:r8(380,760),r:r8(0,6),w:r8(-5,5),c:t[Math.random()*t.length|0],s:r8(12,26),p:r8(0,6)})),i=b.add({x:0,y:0,depth:0,z:n,draw:e=>{for(let t of r)e.save(),e.translate(t.x+Math.sin(L.t*2+t.p)*40,t.y),e.rotate(t.r),e.scale(1,Math.cos(L.t*6+t.p)),e.fillStyle=t.c,e.strokeStyle=Q,e.lineWidth=3,e.fillRect(-t.s/2,-t.s/3,t.s,t.s*.66),e.strokeRect(-t.s/2,-t.s/3,t.s,t.s*.66),e.restore()},tick:e=>{let t=!1;for(let n of r)n.y+=n.v*e,n.r+=n.w*e,t||=n.y<1120;t||i.gone()}});return i},rays(e=`#F0382B`,t=`#FF7A1A`,{z:n=-90,n:r=14,x:i=960,y:a=540,spin:o=.15,alpha:s=1}={}){return y.add({x:i,y:a,z:n,depth:0,alpha:s,draw:n=>{n.fillStyle=e,n.fillRect(-2e3,-1500,4e3,3e3),n.fillStyle=t;for(let e=0;e<r;e++){let t=e/r*Tb+L.t*o;n.beginPath(),n.moveTo(0,0),n.arc(0,0,2400,t,t+Math.PI/r),n.fill()}}})},zoomlines(e=Q,t=.8){let n=Array.from({length:46},(e,t)=>[t/46*Tb+r8(0,.1),r8(.004,.022),r8(.55,.8)]);return b.add({x:960,y:540,depth:0,z:40,alpha:t,draw:t=>{t.fillStyle=e;let r=Math.floor(L.t*14);n.forEach(([e,n,i],a)=>{let o=620*(i+(a*7+r*3)%5*.06)*1.3;t.beginPath(),t.moveTo(Math.cos(e)*o*1.35,Math.sin(e)*o),t.lineTo(Math.cos(e-n)*2200,Math.sin(e-n)*2200),t.lineTo(Math.cos(e+n)*2200,Math.sin(e+n)*2200),t.fill()})}})},dots(e=`rgba(18,13,20,.18)`,{size:t=16,z:n=-80}={}){let r=document.createElement(`canvas`);r.width=r.height=t*2;let i=r.getContext(`2d`);i.fillStyle=e;for(let[e,n]of[[0,0],[t,t],[t*2,0],[0,t*2],[t*2,t*2]])i.beginPath(),i.arc(e,n,t*.42,0,Tb),i.fill();let a;return y.add({x:0,y:0,z:n,depth:0,draw:e=>{a??=e.createPattern(r,`repeat`),e.fillStyle=a,e.fillRect(0,0,Eb,e8)}})}};y.S=b.S=L;let ne=e=>s4()?[`LT`,`LB`,`RB`,`RT`][e]:r4(t4.get().keys[e]??`KeyD`).slice(0,5);function R(e,t,n){return n===void 0?new Promise(t=>S.push({f:e,ok:t})):new Promise(e=>S.push({f:()=>L.t>=n,ok:e}))}L.wait=e=>R(null,0,L.t+e),L.word=(e,n=.04)=>{let r=L.saying,i=e=>e.toLowerCase().replace(/[^a-z0-9]/g,``);if(!r)return L.wait(0);let a=r.text.split(/\s+/).filter(e=>/[a-z0-9]/i.test(e)).map(i),o=i(e),s=a.findIndex((e,t)=>a.slice(t).join(``).startsWith(o));if(s<0)return console.warn(`Nobody says "`+e+`" in: `+r.text),L.wait(0);let c=uv(r.text,r.sec,t.neat&&w0[r.id]?.heard||w0[r.id]?.w)[s]-n;return R(()=>L.saying!==r||(r.V?.pos?.()??(L.t-r.t0)/i8.pace-(r.V?.pos?.6:0))>=c)},L.freeze=(e=.1)=>{M=Math.max(M,e)},L.slow=(e=.3,t=.6)=>{P=e,N=t};let re=null,ie=e=>1+String(e).trim().split(/\s+/).length*.34;L.need=ie,L.voiceSec=e=>C0[e];let ae=e=>{let t={t0:L.t,get done(){return t.over||L.t-t.t0>e},over:!1};return re=t,t};function oe(e,n,{v:r,mood:i,pose:a,at:o,hold:s,cut:c,game:l=!1,mute:u=!1,size:d=56,max:p=680,side:m,pages:h,late:g,both:_=!1,tail:v=!0}={}){L.event?.(`say`,e.id+`|`+n),u===`soft`&&(u=!rv(e.id,n,t.part??t.id)),!u&&!(r&&C0[r])&&(r=rv(e.id,n,t.part??t.id)??r),_8(t.id,e.id,n,r,u);let x=(t.tight||t.hush)&&!u&&!(r&&C0[r]);a&&e.pose(a);for(let t of[...w])t.p===e&&t.gone();if(t.neat&&!l&&!_)for(let e of[...w])e.gone(void 0,!0);let S=/[A-Z]{3,}/.test(n)&&!/[a-z]{3,}/.test(n),C=x?{length:.5+n.split(/\s+/).length*.27}:u?{length:.25+n.length*.045}:r&&C0[r]?te(r,{tight:t.tight}):I(e.voice??e.id,n,{mood:i}),D=`${S?d*1.12:d}px Talk`,O=(h??[[0,n]]).map(([e,t])=>[e,C8(f,t,D,S?p*1.1:p),t.length]),k=O.reduce((e,t)=>t[1].length>e.length?t[1]:e,O[0][1]),A=Math.max(...O.flatMap(e=>e[1].map(e=>e.w)),90)+76,j=(S?d*1.12:d)*1.16,M=k.length*j+52,N=e.mouth(),P=m??(N.x<700?1:N.x>1220?-1:(e.flip?-1:1)*(e.who.facing??1)*-1);C?.stop&&T.add(C);let F=(C?.length??1)*(t.tight?i8.pace:1),ee=.8+n.split(/\s+/).length*.27,ne=c??(t.tight?Math.max(F+.3,ee)+(s??0):Math.max(Math.max(F+.5,ee)+(s??0),ie(n))),R=n.length*13.7,ae=o?.[0]??N.x+P*(A/2+(v6.has(e.part)?N.h*.3:70)),oe=o?.[1]??Math.min(N.y-M*.35,N.top+(v6.has(e.part)?40:-M/2-10));if(ae=c8(ae,A/2+40,Eb-A/2-40),oe=c8(oe,M/2+84,e8-M/2-40),t.tight)for(let e of[...w])Math.abs(e.x-ae)<(e.w+A)/2+20&&Math.abs(e.y-oe)<(e.h+M)/2+40&&e.gone();L.saying={text:n,id:r,t0:L.t,sec:C?.length??F/i8.pace,V:C},L.talks=L.t+F;let z={p:e,x:ae,y:oe,w:A,h:M,speaks:F,voice:C,last:()=>C?.last==null?Math.min(F,(C?.length??1)*i8.pace):C.last*i8.pace,done:!1,t0:L.t,gone(n=!t.tight,r){let i=w.indexOf(z);i>=0&&w.splice(i,1),e.talking===le&&(e.talking=null,e.frames&&(e.frame=e.frames[0])),n&&C?.stop?.(),r?fe.gone():fe.dead||L.tween(.09,e=>{fe.sx=fe.sy=1-e*.4,fe.alpha=1-e,e>=1&&fe.gone()},`line`,fe),re===z&&(re=null)}},se=dv(n,C?.length??1),ce=E(),le=()=>{let e=L.t-z.t0;return C?.open&&(e<1||C.pos()!=null)?C.open()??0:e>=F?0:se(e/i8.pace+.042)};E=()=>Math.max(ce,z.t0+z.last()),e.talking=le;let ue=e.who.color,de=x8(ue)<.5,fe=b.add({x:ae,y:oe,z:500,depth:0,r:S?-.02:0,draw:n=>{let r=e.dead?N:e.mouth(),i=e.group.cam,a=e.depth,o=1+(i.z-1)*a,s=e.group===y?null:e.group,c=960+(r.x-960-(i.x-960)*a)*o,l=540+(r.y-540-(i.y-540)*a)*o;s&&(c=s.x+s.w/2+(c-960)*s.fit,l=s.y+s.h/2+(l-540)*s.fit),c-=ae,l-=oe,e.dead?z.tail&&([c,l]=z.tail):z.tail=[c,l];let u=Math.hypot(c,l),d=Math.max(0,1-64/u),f=!v||r.off;if(t.neat){let e=Math.min(A/2/Math.max(.001,Math.abs(c/u)),M/2/Math.max(.001,Math.abs(l/u)));d=Math.min(u-(r.clear??120),e+120)/u,f||=d*u<e+22}c*=d,l*=d,t.neat&&fe.sx>1&&(c/=fe.sx,l/=fe.sx);let p=()=>{if(n.beginPath(),S){for(let e=0;e<44;e++){let t=e/44*Tb,r=e%2?1:1.13+.07*Math.sin(e*7.3+R);n.lineTo(Math.cos(t)*(A/2+22)*r*b8(t),Math.sin(t)*(M/2+18)*r*b8(t))}n.closePath()}else{for(let e=0;e<40;e++){let t=e/40*Tb,r=1+.008*Math.sin(e*2.1+R),i=Math.cos(t),a=Math.sin(t);n.lineTo(Math.sign(i)*Math.abs(i)**.42*A/2*r,Math.sign(a)*Math.abs(a)**.42*M/2*r)}n.closePath()}},m=()=>{let e=Math.atan2(l,c)+Math.PI/2,t=Math.min(34,M*.3),r=c8(c*.3,-A*.34,A*.34),i=c8(l*.3,-M*.26,M*.26);n.beginPath(),n.moveTo(r+Math.cos(e)*t,i+Math.sin(e)*t),n.quadraticCurveTo((r+c)/2,(i+l)/2+12,c,l),n.quadraticCurveTo((r+c)/2,(i+l)/2-4,r-Math.cos(e)*t,i-Math.sin(e)*t),n.closePath()},h=!f&&(Math.abs(c)>A/2||Math.abs(l)>M/2);n.lineJoin=`round`,n.lineWidth=15,n.strokeStyle=Q,p(),n.stroke(),h&&(m(),n.stroke()),n.fillStyle=`#fffdf6`,p(),n.fill(),h&&(m(),n.fill()),n.font=D,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=Q;let g=(L.t-z.t0)/i8.pace,[_,b,x]=O[Math.max(0,O.findLastIndex(e=>g>=e[0]))],C=L.whole?x:Math.min(x,Math.ceil((L.t-z.t0-_*i8.pace)*(t.neat?220:Math.max(64,x/1.1)))),w=0;b.forEach((e,t)=>{let r=e.t.slice(0,Math.max(0,C-w));w+=e.t.length+1,n.textAlign=`left`,n.fillText(r,-e.w/2,(t-(b.length-1)/2)*j+3)}),n.font=`34px Anton`;let T=n.measureText(e.who.name).width+30,E=-A/2+26+T/2,k=-M/2-(S?26:6);n.fillStyle=Q,n.fillRect(E-T/2-6,k-28,T+12,56),n.fillStyle=ue,n.fillRect(E-T/2,k-22,T,44),n.textAlign=`center`,n.fillStyle=de?`#fff`:Q,n.textBaseline=`middle`,n.fillText(e.who.name,E,k+y8(n))}});return g?(fe.visible=!1,L.wait(g*i8.pace).then(()=>{fe.visible=!0,L.tween(.2,e=>{fe.sx=fe.sy=e},`back`,fe)})):L.tween(.2,e=>{fe.sx=fe.sy=e},`back`,fe),w.push(z),S&&e.squash?.(.12,.3),l||(re=z),Object.defineProperty(z,"done",{get:()=>z.over||L.t-z.t0>ne}),z.typed=()=>L.t-z.t0>F*.8,z}let z=new Set,se=new Set,ce=[],le=(e,t,n)=>{e.addEventListener(t,n),ce.push(()=>e.removeEventListener(t,n))},ue=t4.get().keys,de=e=>{let t=ue.indexOf(e);return t>=0?t:{ArrowLeft:0,ArrowDown:1,ArrowUp:2,ArrowRight:3}[e]},fe=(e,t)=>{if(A||O)return;if(t){if(se.has(e))return;se.add(e),e===`go`&&re&&(re.over=!0)}else se.delete(e);let n=p;for(let n of[...z])n(e,t);t&&typeof e==`number`&&!L.bot&&setTimeout(()=>{n===p&&!A&&!O&&pe(e)},70)},pe=e=>{let t=[...y.list].reverse().find(t=>t.id===[`wes`,`cal`,`tyler`,`mo`][e]&&t.hop&&!t.dead&&t.visible!==!1&&(t.alpha??1)>.5&&t.sx===1&&t.sy===1&&!t.oy);t&&(t.hop(30,.22),L.sfx(`thud_shoe`,{gain:.3,rate:.85+e*.12}))};le(window,`keydown`,e=>{if(e.repeat||e.metaKey||e.ctrlKey)return;if(e.code===`Escape`||e.code===`Backspace`)return e.preventDefault(),_e();let t=de(e.code);t===void 0?[`Space`,`Enter`,`NumpadEnter`].includes(e.code)&&(e.preventDefault(),fe(`go`,!0)):(e.preventDefault(),fe(t,!0))}),le(window,`keyup`,e=>{let t=de(e.code);t===void 0?[`Space`,`Enter`,`NumpadEnter`].includes(e.code)&&fe(`go`,!1):fe(t,!1)}),le(l,`pointerdown`,()=>fe(`go`,!0)),le(window,`pointerup`,()=>fe(`go`,!1)),le(window,`blur`,()=>{for(let e of[...se])fe(e,!1)}),le(document,`visibilitychange`,()=>{document.hidden&&_e()});let me={},he={6:0,14:0,4:1,12:1,5:2,2:2,7:3,1:3,3:3,0:`go`},ge=setInterval(()=>{let e=[...navigator.getGamepads?.()??[]].find(e=>e?.connected);if(!e)return;for(let t in he){let n=(e.buttons[t]?.value??0)>.4;n!==!!me[t]&&(me[t]=n,fe(he[t],n))}let t=!!e.buttons[9]?.pressed;t&&!me.start&&_e(),me.start=t},8);ce.push(()=>clearInterval(ge));async function _e(){if(A||O||t.own)return;A=!0;let e=o();e.suspend?.();let n=await ab(l,[`KEEP WATCHING`,`SKIP THIS BIT`,`MAIN MENU`]);await e.resume?.(),A=!1,k=performance.now(),n===1?j(`skip`):n===2&&j(`menu`)}Object.defineProperty(L,"paused",{get:()=>A}),L.hold=e=>{if(!O&&(A=e,!e)){k=performance.now();for(let e of[...se])fe(e,!1)}},L.hush=()=>{for(let e of T)e.stop()},L.poke=e=>{for(let t of[...z])t(e,!0);for(let t of[...z])t(e,!1)},L.hop=e=>j(e);function ve(e){if(O)return;D=requestAnimationFrame(ve);let t=Math.min(.05,(e-k)/1e3)*s*i8.pace;if(k=e,!A){if(!xe.blank)ye=0;else if((ye+=1)<90)return;L.advance(t),be()}}let ye=0;L.advance=e=>{M>0?(M-=e,e=0):N>0&&(N-=e,e*=P),L.t+=e;for(let t of[...x])t(e,L.t);for(let t=C.length-1;t>=0;t--){let n=C[t];if(n){if(n.own?.dead)C.splice(t,1),n.ok();else if(n.k=Math.min(1,n.k+e/n.sec),n.f(n.k>=1?1:n.e(n.k)),n.k>=1){let e=C.indexOf(n);e>=0&&C.splice(e,1),n.ok()}}}for(let e of[...S])e.f()&&(S.splice(S.indexOf(e),1),e.ok());L.crawling=N>0,y.step(e),b.step(e),xe.sweep(),L.quake=(L.quake??0)*Math.exp(-e*6)};let be=L.paint=()=>{f.setTransform(1,0,0,1,0,0),f.fillStyle=`#0d0a10`,f.fillRect(0,0,u.width,u.height);let e=L.quake*26,t=()=>{f.setTransform(m,0,0,m,h,g),f.beginPath(),f.rect(0,0,Eb,e8),f.clip()};f.save(),t(),f.translate(Math.sin(L.t*61)*e,Math.sin(L.t*47+1)*e),y.paint(f),f.restore(),f.save(),t(),b.paint(f,{x:960,y:540,z:1,r:0}),f.restore()},xe=gb(L,d8,y,{DIAL:i8,until:R});L.film=xe.film,L.filmed=xe.ready,L.films=xe.live;let Se=L.voice;L.voice=(e,t,n)=>t?Se(e,t,n):te(e),L.end=()=>{O=!0,xe.end(),cancelAnimationFrame(D),ce.forEach(e=>e()),v.disconnect(),L.air?.stop?.(.3),L.m?.stop?.(.3);for(let e of[...w])e.gone(!0);for(let e of T)e.stop();l.remove()},L.ended=ee,L.skip=(e=`skip`)=>j(e),L.warm=iv,await Promise.all([E4(),T0,E0,S0,document.fonts.load(`50px Talk`,`Aa`),...[`Anton`,`Bowlby`,`Talk`,`Typed`,`Marker`,`HandTyler`,`HandMo`,`HandWes`,`HandCal`,`HandJune`,`Plate`,`Passion`,`Dymo`].map(e=>document.fonts.load(`40px ${e}`,`Aa`))]);let Ce=new Set(t.sheets??[]);for(let e of t.people??[]){let[t,n=``]=e.split(`:`);for(let e of g6[t]&&[`carla`,`mom`,`dad`,`ray`,`dane`].includes(t)?[`say`]:[`say`,`feel`,`body`,`run`])Ce.add(`c_${t}${n}_${e}`)}return await Promise.all([xe.load(t.films),...[...Ce].map(e=>p6(e).then(t=>{L.sheets[e]=t}).catch(e=>console.warn(e.message))),...(t.pics??[]).map(e=>m6(e).then(t=>{L.pics[e]=t}).catch(e=>console.warn(e.message)))]),iv(...t.voices??[],...t.june??[]),X.warm(...t.sfx??[]).catch(()=>{}),t.beds&&u8[`./music.js`]?.().then(e=>e.warmMusic?.(...t.beds)).catch(()=>{}),m8?.on(L),k=performance.now(),D=requestAnimationFrame(ve),L}async function g8(e,t,n={}){let r=await h8(e,t,n);window.stage=r;let i=await Promise.race([t.run(r).then(()=>`done`).catch(e=>(console.error(`show `+t.id,e),`done`)),r.ended]);return r.end(),i!==`hop`&&(h6(),mb()),i}var _8=(e,t,n,r,i)=>{(window.spoken??=[]).push({show:e,who:t,text:String(n),v:r??null,mute:!!i})},v8=new Map,y8=e=>{let t=v8.get(e.font);if(t===void 0){let n=e.textBaseline;e.textBaseline=`middle`;let r=e.measureText(`H`);t=(r.actualBoundingBoxAscent-r.actualBoundingBoxDescent)/2,e.textBaseline=n,v8.set(e.font,t)}return t},b8=e=>{let t=Math.abs(Math.cos(e)),n=Math.abs(Math.sin(e));return 1/(t**3.2+n**3.2)**.3125*.98},x8=e=>{let t=parseInt(e.slice(1),16);return((t>>16)*.3+(t>>8&255)*.59+(t&255)*.11)/255};function S8(e,t,n,r,i,a){e.beginPath();for(let o=0;o<r*2;o++){let s=o/r*Math.PI-Math.PI/2,c=o%2?a:i;e.lineTo(t+Math.cos(s)*c,n+Math.sin(s)*c)}e.closePath()}function C8(e,t,n,r){e.save(),e.setTransform(1,0,0,1,0,0),e.font=n;let i=[];for(let n of String(t).split(`
`)){let t=``;for(let a of n.split(` `)){let n=t?t+` `+a:a;t&&e.measureText(n).width>r?(i.push(t),t=a):t=n}i.push(t)}let a=i.map(t=>({t,w:e.measureText(t).width}));return e.restore(),a}function w8(e,t,n,r,i,a,o,s=0){e.lineWidth=8,e.strokeStyle=Q,e.fillStyle=Q,e.beginPath(),e.roundRect(n-4,r-4,i+8,a+24,24),e.fill(),e.fillStyle=T8(o),e.beginPath(),e.roundRect(n,r+6,i,a+8,20),e.fill(),e.fillStyle=o,e.beginPath(),e.roundRect(n,r+s,i,a,20),e.fill(),e.stroke(),e.font=`${t.length>1?58:76}px Bowlby`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=Q,e.fillText(t,n+i/2,r+s+a/2+y8(e))}var T8=e=>{let t=parseInt(e.slice(1),16);return`rgb(${(t>>16)*.6|0},${(t>>8&255)*.6|0},${(t&255)*.6|0})`},E8={slash(e,t,n){e.fillStyle=n;let r=t<1?[-.3,t*1.6-.3]:[(t-1)*1.6-.3,1.3];e.beginPath(),e.moveTo(r[0]*Eb+260,-10),e.lineTo(r[1]*Eb+260,-10),e.lineTo(r[1]*Eb-260,1090),e.lineTo(r[0]*Eb-260,1090),e.fill()},iris(e,t,n){e.fillStyle=n;let r=1150*Math.abs(1-t);e.beginPath(),e.rect(0,0,Eb,e8),e.arc(960,540,Math.max(0,r),0,Tb,!0),e.fill(),r>5&&(e.lineWidth=14,e.strokeStyle=Q,e.beginPath(),e.arc(960,540,r,0,Tb),e.stroke())},star(e,t,n){if(e.fillStyle=n,t<1)e.save(),e.translate(960,540),e.rotate(t*1.2),S8(e,0,0,5,3400*t*t,1500*t*t),e.fill(),e.lineWidth=20,e.strokeStyle=Q,e.stroke(),e.restore();else{e.globalAlpha=1;let n=(t-1)*1.6-.3;e.beginPath(),e.moveTo(n*Eb+260,-10),e.lineTo(Eb*1.4,-10),e.lineTo(Eb*1.4,1090),e.lineTo(n*Eb-260,1090),e.fill()}},flash(e,t){e.globalAlpha=t<1?t:2-t,e.fillStyle=`#fff`,e.fillRect(0,0,Eb,e8)},whip(e,t){e.globalAlpha=t*.7,e.fillStyle=Cb;for(let t=0;t<26;t++)e.fillRect(0,t*137%e8,Eb,3+t*7%16)},dots(e,t,n){e.fillStyle=n;let r=t<1?t:2-t;for(let n=0;n<13;n++)for(let i=0;i<23;i++){let a=74*c8(r*2.4-(t<1?i:22-i)/22*1.4);a>1&&(e.beginPath(),e.arc(i*88+n%2*44,n*88+10,a,0,Tb),e.fill())}}},ex={pitch:`_opening`,laugh:`_laugh`,bex:`_bex`,fit:`_fit`,arm:`_arm`,wheres:`_wheres`,bowl:`_bowl`,bored:`_bored`,lady:`_lady`,extra:`_extra`,jobs:`_jobs`,credits:`_credits`},tx=e=>ex[e]||e;window.GM_BASE=`./`;var nx=`./`,rx=document.getElementById(`game`),ix=new URLSearchParams(``),ax=Object.assign({"./shows/after.js":()=>Z(()=>import(`./after-DOwCrGXH.js`),[],import.meta.url),"./shows/allwegot.js":()=>Z(()=>import(`./allwegot-DOwCrGXH.js`),[],import.meta.url),"./shows/couldntcare.js":()=>Z(()=>import(`./couldntcare-DOwCrGXH.js`),[],import.meta.url),"./shows/dontwait.js":()=>Z(()=>import(`./dontwait-BXXYe5zV.js`),__vite__mapDeps([0,1]),import.meta.url),"./shows/hangout.js":()=>Z(()=>import(`./hangout-DOwCrGXH.js`),[],import.meta.url),"./shows/hatesher.js":()=>Z(()=>import(`./hatesher-DOwCrGXH.js`),[],import.meta.url),"./shows/kit.js":()=>Z(()=>import(`./kit-csDmpRT-.js`),[],import.meta.url),"./shows/lastweekend.js":()=>Z(()=>import(`./lastweekend-DOwCrGXH.js`),[],import.meta.url),"./shows/nothingtodo.js":()=>Z(()=>import(`./nothingtodo-DOwCrGXH.js`),[],import.meta.url),"./shows/potential.js":()=>Z(()=>import(`./potential-DOwCrGXH.js`),[],import.meta.url),"./shows/secondfav.js":()=>Z(()=>import(`./secondfav-DOwCrGXH.js`),[],import.meta.url),"./shows/weird.js":()=>Z(()=>import(`./weird-DOwCrGXH.js`),[],import.meta.url)}),ox=Object.assign({"./show/shows/_arm.js":()=>Z(()=>import(`./_arm-DOwCrGXH.js`),[],import.meta.url),"./show/shows/_bex.js":()=>Z(()=>import(`./_bex-DOwCrGXH.js`),[],import.meta.url),"./show/shows/_bored.js":()=>Z(()=>import(`./_bored-DOwCrGXH.js`),[],import.meta.url),"./show/shows/_bowl.js":()=>Z(()=>import(`./_bowl-DOwCrGXH.js`),[],import.meta.url),"./show/shows/_credits.js":()=>Z(()=>import(`./_credits-DOwCrGXH.js`),[],import.meta.url),"./show/shows/_extra.js":()=>Z(()=>import(`./_extra-DOwCrGXH.js`),[],import.meta.url),"./show/shows/_film.js":()=>Z(()=>import(`./_film-DOwCrGXH.js`),[],import.meta.url),"./show/shows/_fit.js":()=>Z(()=>import(`./_fit-DOwCrGXH.js`),[],import.meta.url),"./show/shows/_jobs.js":()=>Z(()=>import(`./_jobs-DOwCrGXH.js`),[],import.meta.url),"./show/shows/_lady.js":()=>Z(()=>import(`./_lady-DOwCrGXH.js`),[],import.meta.url),"./show/shows/_laugh.js":()=>Z(()=>import(`./_laugh-DOwCrGXH.js`),[],import.meta.url),"./show/shows/_opening.js":()=>Z(()=>import(`./_opening-Dc6f2evh.js`),__vite__mapDeps([2,3]),import.meta.url),"./show/shows/_wheres.js":()=>Z(()=>import(`./_wheres-DOwCrGXH.js`),[],import.meta.url),"./show/shows/arm.js":()=>Z(()=>import(`./arm-DOwCrGXH.js`),[],import.meta.url),"./show/shows/bex.js":()=>Z(()=>import(`./bex-DOwCrGXH.js`),[],import.meta.url),"./show/shows/bored.js":()=>Z(()=>import(`./bored-DOwCrGXH.js`),[],import.meta.url),"./show/shows/bowl.js":()=>Z(()=>import(`./bowl-DOwCrGXH.js`),[],import.meta.url),"./show/shows/credits.js":()=>Z(()=>import(`./credits-DOwCrGXH.js`),[],import.meta.url),"./show/shows/extra.js":()=>Z(()=>import(`./extra-DOwCrGXH.js`),[],import.meta.url),"./show/shows/fit.js":()=>Z(()=>import(`./fit-DOwCrGXH.js`),[],import.meta.url),"./show/shows/jobs.js":()=>Z(()=>import(`./jobs-DOwCrGXH.js`),[],import.meta.url),"./show/shows/jobs_kit.js":()=>Z(()=>import(`./jobs_kit-DOwCrGXH.js`),[],import.meta.url),"./show/shows/jobs_lawn.js":()=>Z(()=>import(`./jobs_lawn-DOwCrGXH.js`),[],import.meta.url),"./show/shows/jobs_letter.js":()=>Z(()=>import(`./jobs_letter-DOwCrGXH.js`),[],import.meta.url),"./show/shows/jobs_real.js":()=>Z(()=>import(`./jobs_real-DOwCrGXH.js`),[],import.meta.url),"./show/shows/jobs_road.js":()=>Z(()=>import(`./jobs_road-DOwCrGXH.js`),[],import.meta.url),"./show/shows/lady.js":()=>Z(()=>import(`./lady-DOwCrGXH.js`),[],import.meta.url),"./show/shows/laugh.js":()=>Z(()=>import(`./laugh-DOwCrGXH.js`),[],import.meta.url),"./show/shows/pitch.js":()=>Z(()=>import(`./pitch-DOwCrGXH.js`),[],import.meta.url),"./show/shows/wheres.js":()=>Z(()=>import(`./wheres-DOwCrGXH.js`),[],import.meta.url)}),sx=Object.assign({"./story/script.js":()=>Z(()=>import(`./script-t1fcYXZ7.js`),[],import.meta.url)}),cx=Object.assign({"./ui/index.js":()=>Z(()=>import(`./ui-CH6Ag599.js`),__vite__mapDeps([4,3,5]),import.meta.url)}),lx=x4.map(e=>e.id),ux=`gm_save`,dx=()=>({v:2,step:0,next:0,best:{},seen:{},fives:0,done:!1}),$;try{let e=localStorage.getItem(ux),t=JSON.parse(e??`{}`);e&&t.v!==2?(localStorage.setItem(`gm_save_v1`,e),localStorage.removeItem(ux),localStorage.removeItem(`gm_floored`),$=dx()):$={...dx(),...t}}catch{$=dx()}var fx=()=>localStorage.setItem(ux,JSON.stringify($));ix.has(`all`)&&($.next=10);var px,mx,hx=(e=>{let t;return()=>t??=e()})(async()=>{px=await cx[`./ui/index.js`]?.().catch(e=>(console.warn(`menus`,e.message),{}))??{},mx=(await sx[`./story/script.js`]?.())?.SCRIPT??{scenes:[],envelopes:[],cards:[],insong:{}}}),gx=(e=t4.get())=>function(e,t){i.music=e,i.effects=i.voices=t,u()}(e.music,e.effects);gx(),t4.on(gx);var _x;addEventListener(`pointermove`,()=>{rx.classList.remove(`quiet`),clearTimeout(_x),_x=setTimeout(()=>rx.classList.add(`quiet`),2200)});var vx=e=>e.grade??`good`,yx=(e,t)=>{!e?.hits||e.hits<40||Math.abs(e.offset)<.012||Math.abs(e.offset)>.12||localStorage.setItem(`gm_offset`,(t+e.offset*.7).toFixed(4))};async function bx(e){for(;;){let t=await xx(e);if(!i5?.again(e))return t}}async function xx(e){let t=ox[`./show/shows/${tx(e)}.js`];if(!t)return console.warn(`No show called `+e),`done`;f(1.4);try{return await g8(rx,(await t()).default,{base:nx,save:$,last:$.lately??{},bot:ix.has(`bot`),speed:+(ix.get(`fast`)??1)})}catch(t){return console.error(`show `+e,t),`done`}finally{window.showOver=performance.now(),f(1)}}async function Sx(e,t={}){for(let n=0;;n++){let r=new Set(rx.children);try{return await wx(e,t)}catch(t){console.error(`song `+e,t);try{window.play?.end?.()}catch{}if([...rx.children].forEach(e=>r.has(e)||e.remove()),!n){await f2(500);continue}if(ix.has(`bot`)||!await Cx())return null}}}var Cx=()=>new Promise(e=>{let t=document.createElement(`div`);t.className=`sorry`,t.innerHTML=`<b>THAT ONE DIDN'T LOAD.</b><p>SPACE: TRY AGAIN &nbsp; ESC: MAIN MENU</p>`,rx.append(t);let n=n=>{t.remove(),removeEventListener(`keydown`,r),e(n)},r=e=>{e.code===`Escape`?n(!1):(e.code===`Space`||e.code===`Enter`)&&n(!0)};addEventListener(`keydown`,r),t.onclick=()=>n(!0)});async function wx(e,{story:t=!0,level:n=t4.get().level}={}){window.play=null,i5?.song();let r=t4.get(),i=+(ix.get(`t`)??0),a=(await ax[`./shows/${e}.js`]?.())?.default??{},o,s,c,l=new Promise(e=>{c=e});o=await px.createHud?.({host:rx,song:e,level:n,story:t}),a.hud===!1&&o?.hide?.(),s=await e6({host:rx,id:e,show:a,level:n,hud:o,base:nx,from:i,story:{save:$,script:mx,on:t,bits:mx.insong?.[e]??[],pay:mx.envelopes?.find(t=>t.song===e)?.takings?.good?.amt??12},speed:.62+r.speed*.076,keys:r.keys,calm:r.calm,contrast:r.contrast,bot:ix.has(`bot`)?+(ix.get(`bot`)||1):!1,onEnd:e=>c(e),onPause:async()=>{let e=await o?.pause?.();e===`again`?(s.end(),o?.end?.(),c(`again`)):e===`out`?(r5=!0,c(null)):s.resume()}}),r5=!1,window.play=s,await s.start();let u=await l;return u===`again`?wx(e,{story:t,level:n}):(ix.has(`bot`)||yx(u,s.lag),s.end(),o?.end?.(),u)}var Tx=[[`pitch`,`dontwait`],[`laugh`,`secondfav`],[`bex`,`hatesher`],[`fit`,`allwegot`],[`arm`,`weird`],[`wheres`,`hangout`],[`bowl`,`couldntcare`],[`bored`,`nothingtodo`],[`lady`,`potential`],[`extra`,`lastweekend`]].flatMap(([e,t])=>[`show:`+e,`card:`+t,`song:`+t,`photo:`+t]).concat(`show:jobs`,`show:credits`);window.FLOW=Tx;var Ex=(e,t)=>{let n=$.best[e];$.best[e]={money:Math.max(n?.money??0,t.money??0),score:Math.max(n?.score??0,t.score??0),stars:Math.max(n?.stars??0,t.stars??0),hits:t.hits,total:t.total,streak:Math.max(n?.streak??0,t.best??0),lately:vx(t),level:t.level}},e5=e=>({id:e.id,money:e.money,score:e.score,stars:e.stars,hits:e.hits,total:e.total,best:e.best,level:e.level,grade:vx(e),data:e.data});async function t5(){for($.step??=0,$.step>=Tx.length&&($.step=0);;){for(;$.step<4;){let e=$.step,[t,n]=Tx[e].split(`:`),r=e=>{$.step=e,fx()},i=()=>{let e=i5?.to(Tx)??null;return e!=null&&r(e),e!=null};if(window.step=Tx[e],t===`show`){let t=await bx(n);if(i())continue;if(t===`menu`)return;r(e+1)}else if(t===`card`){let t=!$.seen?.keys,a=await px.showSongCard?.(rx,{id:n,track:lx.indexOf(n)+1,level:t4.get().level,save:$,story:!0,bot:ix.has(`bot`),again:i5?.lesson(n)});if(t&&n===`dontwait`&&i5?.lesson(n,!0),i())continue;if(a===`menu`)return;r(e+1)}else if(t===`song`){let t=await Sx(n);if(!t)return;t.data?.bet&&($.bet=t.data.bet),$.was=$.best[n],$.lately=e5(t),Ex(n,t),$.next=Math.max($.next,lx.indexOf(n)+1),r(e+1)}else{let t=await px.showPhoto?.(rx,{r:$.lately,was:$.was,track:lx.indexOf(n)+1,save:$,keep:fx,story:!0,bot:ix.has(`bot`)});if(i())continue;if(t===`menu`){r(e+1);return}r(t===`again`?e-1:e+1)}}if(window.step=`soon`,await px.showSoon?.(rx,{save:$,song:lx[0],bot:ix.has(`bot`)})!==`again`)return;$.step=2,fx()}$.done=!0,$.step=0,fx(),location.hash=``}async function n5(e,t){if(!(lx.indexOf(e)>=1)){if(ix.has(`t`))return void await Sx(e,{story:!1,level:t??t4.get().level});for(;;){if(await px.showSongCard?.(rx,{id:e,track:lx.indexOf(e)+1,level:t??t4.get().level,save:$,story:!1,bot:ix.has(`bot`)})===`menu`)return;let n=await Sx(e,{story:!1,level:t??t4.get().level});if(!n)return;let r=$.best[e];if(Ex(e,n),fx(),await px.showPhoto?.(rx,{r:e5(n),was:r,track:lx.indexOf(e)+1,save:$,keep:fx,story:!1,bot:ix.has(`bot`)})!==`again`)return}}}var r5=!1,i5,a5=()=>new Promise(e=>{if(navigator.userActivation?.hasBeenActive||ix.has(`auto`))return e();let t=()=>{removeEventListener(`keydown`,t),removeEventListener(`pointerdown`,t),e()};addEventListener(`keydown`,t),addEventListener(`pointerdown`,t)});window.up=!0,async function(){if(await hx(),o(),ix.has(`show`))await a5(),console.log(`show ended:`,await bx(ix.get(`show`)));else if(ix.has(`screen`)){await a5();let e=ix.get(`song`)??`dontwait`,t={id:e,money:9,score:48210,stars:+(ix.get(`stars`)??4),hits:311,total:352,best:96,level:`medium`,grade:`good`};console.log(`screen ended:`,await(ix.get(`screen`)===`card`?px.showSongCard?.(rx,{id:e,track:lx.indexOf(e)+1,level:`medium`,save:$,story:!0,bot:ix.has(`bot`)}):px.showPhoto?.(rx,{r:t,was:null,track:lx.indexOf(e)+1,save:$,keep:fx,story:!0,bot:ix.has(`bot`)})))}else ix.has(`song`)?(await a5(),await n5(ix.get(`song`),ix.get(`level`)??void 0)):ix.has(`from`)&&(await a5(),$.step=Math.max(0,Tx.indexOf(ix.get(`from`))),await t5());for(;;){let e=await px.showTitle?.(rx,{save:$,keep:fx,flow:Tx});e?e===`new`?($={...dx(),best:$.best,next:$.next},fx(),await t5()):e===`story`?await t5():e.startsWith(`chapter:`)?($.step=Math.max(0,lx.indexOf(e.slice(8)))*4,$.done=!1,fx(),await t5()):await n5(e):await f2(500)}}();export{u4 as A,s4 as B,p2 as C,u2 as D,c2 as E,d4 as F,C0 as G,pv as H,_2 as I,h as J,m as K,d2 as L,r4 as M,i4 as N,h2 as O,l2 as P,t4 as R,o2 as S,n4 as T,rv as U,X as V,dv as W,s as X,g as Y,t as Z,E4 as _,w8 as a,b4 as b,S8 as c,g6 as d,m6 as f,u3 as g,d3 as h,Cb as i,v2 as j,y2 as k,C8 as l,S4 as m,Q as n,h8 as o,p6 as p,o as q,wb as r,r8 as s,tx as t,Z as u,y4 as v,C2 as w,s2 as x,x4 as y,b2 as z};