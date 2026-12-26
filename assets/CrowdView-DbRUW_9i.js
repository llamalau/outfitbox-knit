import{a as e,n as t,t as n}from"./jsx-runtime-Wy9s6hX0.js";import{t as r}from"./body-DyOEhTSv.js";import{t as i}from"./bodies-BCwMYcL-.js";import{at as a,m as o}from"./chart-C2vQxHBY.js";import{t as s}from"./compile-Wp-oiipY.js";import{Br as c,Ki as l,So as u,ba as d,dr as f,fo as p,gr as m,hr as h,mr as g,n as _,po as v,r as y,rn as b,zr as x}from"./mhrBody-5lFGXjSZ.js";import{c as S,n as C,r as w,s as T,t as E,v as D}from"./mhrIdlePose-CfFcEC_y.js";import{C as O,S as ee,a as k,b as A,d as j,i as M,m as N,n as te,o as ne,r as re,s as ie,t as ae,u as oe}from"./world-CkRLkQIC.js";var P=e(t(),1),F={period:12,restDeg:7,swingDeg:22,swingHz:.7,flexDeg:24,acrossDeg:78,forwardDeg:16,snapDeg:70,snapSeconds:.25},I=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},L=(e,t,n,r=1)=>I((e-t)/r)*I((n-e)/r);function R(e){let t=(e%F.period+F.period)%F.period;return{t,down:L(t,1,11.5,.8),swing:L(t,1.5,6,.7)*Math.sin(2*Math.PI*F.swingHz*(t-1.5)),across:L(t,6,9.4,.9),snap:I((t-9.8)/F.snapSeconds)*I((11.2-t)/.8)}}function z(e){let t=y(e),n=_,r=e=>new v().setFromMatrixPosition(t.frame.joints[e]).applyMatrix4(t.frame.skinMatrices[e].clone().invert()),i=e=>{let t=[];for(let r=0;r<n.parents.length;r++){let i=r;for(;i>=0&&i!==e;)i=n.parents[i];i===e&&t.push(r)}return t},a=[`l`,`r`].map(e=>{let t=t=>n.jointIds.get(e+`_`+t),a=t(`uparm`),o=t(`lowarm`),s=t(`wrist`);return{sign:e===`l`?1:-1,upper:a,lower:o,wrist:s,bindUpper:r(a),bindLower:r(o),bindWrist:r(s),arm:i(a),fore:i(o)}}),o=new v,s=new v,c=new g,l=new g,u=new g,d=new g,f=new v(1,0,0),p=new v(0,1,0),m=new v(0,0,1),h=Math.PI/180;function b(e,t,n,r){u.makeTranslation(n.x,n.y,n.z),d.makeTranslation(-n.x,-n.y,-n.z),l.multiplyMatrices(u,r).multiply(d);for(let n of t)e[n].premultiply(l)}return function(e,t){let n=R(t);if(n.down<=0)return n;for(let t of a){o.copy(t.bindUpper).applyMatrix4(e[t.upper]),s.copy(t.bindWrist).applyMatrix4(e[t.wrist]);let r=Math.atan2(t.sign*(s.x-o.x),o.y-s.y);b(e,t.arm,o,c.makeRotationAxis(m,-t.sign*(r-F.restDeg*h)*n.down));let i=t.sign*F.swingDeg*n.swing+(t.sign>0?F.flexDeg*n.across:0);b(e,t.arm,o,c.makeRotationAxis(f,-i*h)),o.copy(t.bindLower).applyMatrix4(e[t.lower]),t.sign>0&&n.across>0&&(b(e,t.fore,o,c.makeRotationAxis(m,-t.sign*F.acrossDeg*h*n.across)),b(e,t.fore,o,c.makeRotationAxis(p,t.sign*F.forwardDeg*h*n.across))),t.sign<0&&n.snap>0&&b(e,t.fore,o,c.makeRotationAxis(f,-F.snapDeg*h*n.snap))}return n}}var se=new m,B,ce=()=>B??=i.map(e=>new r(e.measurements)),le=(()=>{let e=(t,n)=>n?e(n,t%n):t;return o.length*i.length/e(o.length,i.length)})(),ue=[1,2,4];function V(e,t,n){let r=[1/0,1/0,1/0,1/0],i=[0,0,0,0];for(let n=0;n<t.length/3;n++){let a=(t[3*n]-e.x)**2+(t[3*n+1]-e.y)**2+(t[3*n+2]-e.z)**2;if(a>=r[3])continue;let o=3;for(;o>0&&r[o-1]>a;)r[o]=r[o-1],i[o]=i[o-1],o--;r[o]=a,i[o]=n}let a=0,o=r.map(e=>{let t=1/(e+1e-4);return a+=t,t});n.ids=i,n.weights=o.map(e=>e/a)}function H(e,t,n,r){let i=t-1,a=Math.floor(n/t)-1,o=new Int32Array(2*i*Math.max(0,a)).fill(-1),s=[],c=0,l=0;for(let n=0;n<e.length;n+=3){let r=e[n],u=e[n+1],d=e[n+2],f=Math.min(Math.floor(r/t),Math.floor(u/t),Math.floor(d/t)),p=Math.min(r%t,u%t,d%t),m=[r,u,d].every(e=>{let n=Math.floor(e/t)-f,r=e%t-p;return n>=0&&n<=1&&r>=0&&r<=1}),h=2*(f*i+p);if(!m||p>=i||f>=a||o[h+1]>=0){s.push(r,u,d);continue}o[o[h]<0?h:h+1]=n;let g=(u%t-r%t)*(Math.floor(d/t)-Math.floor(r/t))-(d%t-r%t)*(Math.floor(u/t)-Math.floor(r/t));c+=+(g<0),l++}let u=s,d=c*2>l,f=(e,t)=>o[2*(e*i+t)+1]>=0,p=e=>{for(let t=0;t<i;t++)if(!f(e,t))return!1;return!0},m=(t,n)=>{for(let r=0;r<2;r++){let a=o[2*(t*i+n)+r];a>=0&&u.push(e[a],e[a+1],e[a+2])}};for(let e=0;e<a;){if(!p(e)){for(let t=0;t<i;t++)m(e,t);e++;continue}let n=e+1;for(;n<a&&n<e+r&&p(n);)n++;for(let a=0;a<i;a+=r){let o=Math.min(i,a+r),s=e*t+a,c=e*t+o,l=n*t+a,f=n*t+o;d?u.push(s,l,c,c,l,f):u.push(s,c,l,c,f,l)}e=n}return u}function de(e,t,n,r,i=28){let a=e.length/3,o=t.length/3,s=new Float32Array(a).fill(1),c=new Uint8Array(a),l=new Float32Array(3*o),u=new Float32Array(o),d=new Float32Array(3*a);for(let n=0;n<o;n++){let r=3*t[3*n],i=3*t[3*n+1],a=3*t[3*n+2];for(let t=0;t<3;t++)l[3*n+t]=(e[r+t]+e[i+t]+e[a+t])/3;u[n]=Math.sqrt(Math.max(...[r,i,a].map(t=>(e[t]-l[3*n])**2+(e[t+1]-l[3*n+1])**2+(e[t+2]-l[3*n+2])**2)));let o=e[i]-e[r],s=e[i+1]-e[r+1],c=e[i+2]-e[r+2],f=e[a]-e[r],p=e[a+1]-e[r+1],m=e[a+2]-e[r+2];for(let e of[r,i,a])d[e]+=s*m-c*p,d[e+1]+=c*f-o*m,d[e+2]+=o*p-s*f}let f=[];for(let[e,t,n]of[[4,.436,.4],[8,1.08,0]])for(let r=0;r<e;r++){let i=n+2*Math.PI*r/e;f.push([Math.sin(t)*Math.cos(i),Math.sin(t)*Math.sin(i),Math.cos(t)])}let p=f.reduce((e,t)=>e+t[2],0),m=[],h=[new Float32Array(a),new Float32Array(a)],g=new Map;for(let s=0;s<2;s++)for(let c=0;c<a;c++){let a=s?-1:1,d=a*n[3*c],_=a*n[3*c+1],v=a*n[3*c+2],y=Math.hypot(d,_,v);if(y<1e-6)continue;d/=y,_/=y,v/=y;let b=_,x=-d,S=0;Math.abs(v)>.9&&(b=0,x=v,S=-_);let C=Math.hypot(b,x,S);b/=C,x/=C,S/=C;let w=_*S-v*x,T=v*b-d*S,E=d*x-_*b,D=e[3*c]+.6*d,O=e[3*c+1]+.6*_,ee=e[3*c+2]+.6*v;m.length=0;for(let e=0;e<o;e++){if(t[3*e]===c||t[3*e+1]===c||t[3*e+2]===c)continue;let n=l[3*e]-D,r=l[3*e+1]-O,a=l[3*e+2]-ee,o=i+u[e];n*n+r*r+a*a>o*o||n*d+r*_+a*v<-u[e]||m.push(e)}if(!m.length)continue;let k=0;for(let n of f){let r=n[0]*b+n[1]*w+n[2]*d,a=n[0]*x+n[1]*T+n[2]*_,o=n[0]*S+n[1]*E+n[2]*v,s=1/0;for(let n of m){let i=l[3*n]-D,c=l[3*n+1]-O,d=l[3*n+2]-ee,f=i*r+c*a+d*o;if(f<-u[n]||i*i+c*c+d*d-f*f>u[n]*u[n])continue;let p=3*t[3*n],m=3*t[3*n+1],h=3*t[3*n+2],g=e[m]-e[p],_=e[m+1]-e[p+1],v=e[m+2]-e[p+2],y=e[h]-e[p],b=e[h+1]-e[p+1],x=e[h+2]-e[p+2],S=a*x-o*b,C=o*y-r*x,w=r*b-a*y,T=g*S+_*C+v*w;if(Math.abs(T)<1e-9)continue;let E=D-e[p],k=O-e[p+1],A=ee-e[p+2],j=(E*S+k*C+A*w)/T;if(j<0||j>1)continue;let M=k*v-A*_,N=A*g-E*v,te=E*_-k*g,ne=(r*M+a*N+o*te)/T;if(ne<0||j+ne>1)continue;let re=(y*M+b*N+x*te)/T;re>0&&re<s&&(s=re)}s<i&&(k+=n[2]*(1-(s/i)**2))}h[s][c]=k/p,g.set(r[c],(g.get(r[c])??0)+a*k)}for(let e=0;e<a;e++){let t=(g.get(r[e])??0)>0,i=t?-1:1;s[e]=1-h[+!!t][e],c[e]=+(i*(d[3*e]*n[3*e]+d[3*e+1]*n[3*e+2-1]+d[3*e+2]*n[3*e+2])<0)}return{open:s,inward:c}}var fe=e=>e%i.length;function pe(e,t=fe(e)){let n=ce(),r=i[e%n.length],c=n[e%n.length],l=o[e%o.length],u=s(l,c),f=S(u,c),p=new b,m=new Map;for(let e of f.parts){let t=new h(e.geometry,se);t.name=`knit:`+e.id,m.set(t.name,e),p.add(t)}w(p,c,u);let g=C(c,u),_=oe(j(p),u),y=ne(_,N(u.yarn,u.design.bodyStitch),c,t),x=_.sources.length,O=new Float32Array(3*x);_.sources.forEach(({panel:e,vertex:t},n)=>{let r=e.mesh.geometry.getAttribute(`position`);O[3*n]=r.getX(t),O[3*n+1]=r.getY(t),O[3*n+2]=r.getZ(t)});let te=new Map(_.maps.map(e=>[e.mesh,e])),re=p.children.filter(e=>e instanceof d&&e.name.startsWith(`knit:`)),ie=re.reduce((e,t)=>e+t.geometry.getAttribute(`position`).count,0),ae=new ArrayBuffer(ie*72),P=new DataView(ae),F=[],I=[],L=new v,R={ids:[0,0,0,0],weights:[1,0,0,0]},z=new Float32Array(3*x);for(let e of re){let t=te.get(e),n=e.geometry.getAttribute(`normal`);if(t)for(let e=0;e<n.count;e++)for(let r=0;r<4;r++){let i=t.ids[4*e+r],a=t.weights[4*e+r];z[3*i]+=a*n.getX(e),z[3*i+1]+=a*n.getY(e),z[3*i+2]+=a*n.getZ(e)}}let B=[...new Set(_.sources.map(e=>e.panel))],le=de(O,_.triangles,z,_.sources.map(e=>B.indexOf(e.panel))),pe=0;for(let e of re){let{geometry:t}=e,n=t.getAttribute(`position`),r=t.getAttribute(`normal`),i=t.getAttribute(`uv`),o=t.getAttribute(`skinIndex`),s=t.getAttribute(`skinWeight`),c=te.get(e);for(let e=0;e<n.count;e++){if(L.fromBufferAttribute(n,e),c)for(let t=0;t<4;t++)R.ids[t]=c.ids[4*e+t],R.weights[t]=c.weights[4*e+t];else V(L,O,R);let t=(pe+e)*72,a=L.x,l=L.y,u=L.z,d=0;for(let n=0;n<4;n++){let r=R.ids[n],i=R.weights[n];a-=i*O[3*r],l-=i*O[3*r+1],u-=i*O[3*r+2],d+=i*le.open[r],P.setUint16(t+2*n,r,!0),P.setUint16(t+8+2*n,o.getComponent(e,n),!0),P.setFloat32(t+16+4*n,i,!0),P.setFloat32(t+32+4*n,s.getComponent(e,n),!0)}P.setFloat32(t+48,a,!0),P.setFloat32(t+52,l,!0),P.setFloat32(t+56,u,!0),P.setInt8(t+60,Math.round(127*r.getX(e))),P.setInt8(t+61,Math.round(127*r.getY(e))),P.setInt8(t+62,Math.round(127*r.getZ(e))),P.setFloat32(t+64,i.getX(e),!0),P.setFloat32(t+68,i.getY(e),!0)}let l=t.index.array,d=m.get(e.name),f=u.charts.find(e=>e.panel===d.panel),p=t.userData.drapeGrid,h=ue.map(e=>{let t=e===1||!p?l:H(l,p.columns+1,n.count,e),r=F.length;for(let e=0;e<t.length;e++)F.push(pe+t[e]);return{firstIndex:r,indexCount:t.length}});I.push({id:d.id,lods:h,wrongSide:!!d.wrongSide,stitch:ee(f,a(u.design,d.panel))}),pe+=n.count}let me=D(c),he=Uint32Array.from(T(c,u,me).array),ge=U(me.index.array,he,me.getAttribute(`position`).count);me.dispose();let _e=g.sampleNative(0).length,ve=g.morphWeights.length,W=_e*12+4*Math.ceil(ve/4),ye=new Float32Array(576*W);for(let e=0;e<576;e++)M(ye,e*W,_e,g.sampleNative(e*E/576),g.morphWeights,ve);return{id:`${l.id}@${r.id}`,sweater:l.name,wearer:r.id,body:c,skinTone:r.skinTone,garment:y,bodyBind:k(c),nodeCount:x,nodeTriangles:Uint32Array.from(_.triangles),vertices:ae,vertexCount:ie,indices:Uint32Array.from(F),parts:I,skinIndices:he,skinShade:ge,yarn:A(u.yarn),nodeInward:le.inward,clip:ye,clipStride:W,duration:E,source:{group:p,topology:_,capture:g}}}function U(e,t,n,r=.5,i=4){let a=new Uint8Array(n),o=new Int8Array(n).fill(-1),s=new Set,c=(e,t,r)=>(e*n+t)*n+r;for(let e=0;e<t.length;e+=3)s.add(c(t[e],t[e+1],t[e+2])),a[t[e]]=a[t[e+1]]=a[t[e+2]]=1;let l=!1;for(let t=0;t<e.length;t+=3)if(!s.has(c(e[t],e[t+1],e[t+2])))for(let n=0;n<3;n++)a[e[t+n]]&&(o[e[t+n]]=0,l=!0);for(let e=0;l&&e<i;e++){let n=[];for(let r=0;r<t.length;r+=3){let i=t[r],a=t[r+1],s=t[r+2];if(o[i]===e||o[a]===e||o[s]===e)for(let e of[i,a,s])o[e]<0&&n.push(e)}for(let t of n)o[t]=e+1}return Float32Array.from(o,e=>e<0?1:r+(1-r)*e/i)}function me(e,t,n,r){let{clip:i,clipStride:a}=e,o=i.length/a,s=(t%e.duration+e.duration)%e.duration*o/e.duration,c=Math.floor(s)%o,l=s-Math.floor(s),u=c*a,d=(c+1)%o*a;if(l===0)n.set(i.subarray(u,u+a),r);else for(let e=0;e<a;e++)n[r+e]=i[u+e]+(i[d+e]-i[u+e])*l}var he=e=>e*.37;function ge(e){let t=Math.max(1,Math.ceil(Math.sqrt(e*1.6))),n=Math.ceil(e/t),r={x:95,z:110};return{columns:t,rows:n,spacing:r,origin:{x:-(t-1)*r.x/2,z:-(n-1)*r.z/2},at:e=>[(e%t-(t-1)/2)*r.x,0,(Math.floor(e/t)-(n-1)/2)*r.z]}}var _e=e=>{let t=parseInt(e.replace(`#`,``),16);return[t>>16&255,t>>8&255,t&255].map(e=>e/255).map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4)};function ve(e){return`
const X: u32 = ${e.X}u;
const TCUR: u32 = ${e.TCUR}u;
const NODE_TOTAL: u32 = ${e.nodeTotal}u;
struct Frame { view_projection: mat4x4f, light_projection: mat4x4f, eye: vec4f, light: vec4f, grid: vec4f, crowd: vec4f }
// eye.w: distance at which haze starts; light.w: garment depth bias, cm; crowd: columns, count, shadow map on, its texel in uv.
struct Instance { offset: vec3f, node_first: u32, skin_first: u32, pose_first: u32, highlight: f32, pad: u32 }
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> dyn: array<vec4f>;
@group(0) @binding(2) var<storage, read> pose: array<vec4f>;
@group(0) @binding(3) var<storage, read> node_normals: array<vec4f>;
@group(0) @binding(4) var<storage, read> instances: array<Instance>;
@group(0) @binding(5) var<storage, read> order: array<u32>;
@group(2) @binding(0) var shadow_map: texture_depth_2d;
@group(2) @binding(1) var shadow_sampler: sampler_comparison;
@group(2) @binding(2) var cells: texture_2d_array<f32>;
@group(2) @binding(3) var cell_sampler: sampler;

// ---- node normals -------------------------------------------------------------------------------------------
@group(0) @binding(0) var<storage, read> n_dyn: array<vec4f>;
@group(0) @binding(1) var<storage, read> n_info: array<vec4u>;
@group(0) @binding(2) var<storage, read> n_rings: array<u32>;
@group(0) @binding(3) var<storage, read_write> n_out: array<vec4f>;
fn unit(v: vec3f) -> vec3f { let l = length(v); if (l > 1e-12) { return v / l; } return vec3f(0.0); }
@compute @workgroup_size(64)
fn normals(@builtin(global_invocation_id) id: vec3u) {
  let n = id.x;
  if (n >= NODE_TOTAL) { return; }
  let info = n_info[n];
  let p = n_dyn[X + n].xyz; let q = n_dyn[TCUR + n].xyz;
  var a = vec3f(0.0); var r = vec3f(0.0); var mean = vec3f(0.0); var span = 0.0;
  for (var i = 0u; i < info.z; i++) {
    let b = info.x + n_rings[info.y + 2u * i]; let c = info.x + n_rings[info.y + 2u * i + 1u];
    let e = n_dyn[X + b].xyz - p;
    a += cross(e, n_dyn[X + c].xyz - p);
    r += cross(n_dyn[TCUR + b].xyz - q, n_dyn[TCUR + c].xyz - q);
    mean += e; span += length(e);
  }
  // w: how deep the node sits in a fold seen from outside: its neighbours' mean offset along the outward normal, in
  // mean edge lengths (positive in a valley). info.w bit 1: this node's triangle fan faces inward.
  let out = unit(a) * select(1.0, -1.0, (info.w & 2u) != 0u);
  n_out[n] = vec4f(select(vec3f(0.0), unit(a) - unit(r), (info.w & 1u) != 0u), select(0.0, dot(mean, out) / span, span > 0.0));
}

// ---- shared -------------------------------------------------------------------------------------------------
struct Varying {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) uv: vec2f,
  @location(3) @interpolate(flat) highlight: f32,
  // x: baked occlusion (1: open); y: fold depth (positive in a valley seen from outside).
  @location(4) shade: vec2f,
}
struct Rows { a: vec3f, b: vec3f, c: vec3f }
fn skin_rows(pose_first: u32, joints: vec4u, weights: vec4f) -> Rows {
  var rows = Rows(vec3f(0.0), vec3f(0.0), vec3f(0.0));
  for (var k = 0u; k < 4u; k++) {
    let at = pose_first + joints[k] * 3u; let w = weights[k];
    rows.a += w * pose[at].xyz; rows.b += w * pose[at + 1u].xyz; rows.c += w * pose[at + 2u].xyz;
  }
  return rows;
}
fn turn(rows: Rows, v: vec3f) -> vec3f { return vec3f(dot(rows.a, v), dot(rows.b, v), dot(rows.c, v)); }

/** How much of the key light reaches a point: four comparison taps of the shadow map about it, offset along the normal. */
fn key_light(world: vec3f, n: vec3f) -> f32 {
  if (frame.crowd.z == 0.0) { return 1.0; }
  let l = normalize(frame.light.xyz);
  let p = frame.light_projection * vec4f(world + n * (0.9 + 1.6 * (1.0 - abs(dot(n, l)))), 1.0);
  let uv = vec2f(0.5 + 0.5 * p.x, 0.5 - 0.5 * p.y); let t = 0.75 * frame.crowd.w;
  if (any(uv < vec2f(0.0)) || any(uv > vec2f(1.0)) || p.z > 1.0) { return 1.0; }
  let z = p.z - 0.0006;
  return 0.25 * (textureSampleCompareLevel(shadow_map, shadow_sampler, uv + vec2f(-t, -t), z) + textureSampleCompareLevel(shadow_map, shadow_sampler, uv + vec2f(t, -t), z)
    + textureSampleCompareLevel(shadow_map, shadow_sampler, uv + vec2f(-t, t), z) + textureSampleCompareLevel(shadow_map, shadow_sampler, uv + vec2f(t, t), z));
}
struct Surface { exposure: f32, albedo: vec3f, normal: vec3f, geometric: vec3f, occlusion: f32, gloss: f32, roughness: f32, sheen: vec3f, sheen_roughness: f32 }
/** A key light with a shadow, a fill from the other side, sky and ground bounce under the occlusion, a small gloss and
 * the fabric sheen of the app's material (Charlie distribution, Neubelt visibility). */
fn lit(s: Surface, world: vec3f) -> vec3f {
  let v = normalize(frame.eye.xyz - world);
  let n = s.normal; let l = normalize(frame.light.xyz);
  let nv = max(0.0, dot(n, v)); let nl_raw = dot(n, l);
  let wrap = 0.12;
  let sun = key_light(world, s.geometric);
  let direct = max(0.0, (nl_raw + wrap) / (1.0 + wrap)) * sun * mix(1.0, s.occlusion, 0.35);
  let fill_dir = normalize(vec3f(-l.x, 0.35, -l.z * 0.4 + 0.6));
  let fill = 0.2 * max(0.0, 0.5 + 0.5 * dot(n, fill_dir));
  let sky = mix(vec3f(0.30, 0.27, 0.25), vec3f(0.62, 0.66, 0.74), 0.5 + 0.5 * n.y) * 0.62;
  let key = vec3f(1.0, 0.96, 0.9) * 1.2;
  // The stitch cells take about a fifth off a yarn's colour (cavities, the shaded flanks of the loops): the lights make up for it, as the studio's do.
  var colour = s.albedo * (key * direct + (vec3f(fill) + sky) * s.occlusion) * s.exposure;
  let h = normalize(l + v); let nh = max(0.0, dot(n, h)); let nl = max(0.0, nl_raw);
  // Gloss: a GGX lobe at the yarn's roughness.
  let r2 = s.roughness * s.roughness; let a2 = r2 * r2; let dn = nh * nh * (a2 - 1.0) + 1.0;
  if (s.gloss > 0.0) { colour += key * (s.gloss * 0.04 * a2 / (3.14159 * dn * dn) * nl * sun); }
  if (s.sheen_roughness > 0.0) {
    // The sky's sheen, stronger towards grazing view; the key light's lobe only where stitches are resolved (gloss is zero beyond).
    let graze = 1.0 - nv;
    var lobe = 0.0;
    if (s.gloss > 0.0) {
      let inv = 1.0 / (s.sheen_roughness * s.sheen_roughness);
      let d = (2.0 + inv) * pow(max(1.0 - nh * nh, 0.0078125), 0.5 * inv) / 6.28318;
      lobe = min(d / (4.0 * (nl + nv - nl * nv) + 1.0e-4), 4.0) * nl * sun;
    } else { lobe = 0.2 * nl * sun; }
    colour += s.sheen * (key * lobe + sky * (0.10 + 0.55 * graze * graze * graze));
  }
  return colour;
}
fn shade_out(colour: vec3f, world: vec3f) -> vec4f {
  // Distance haze into the backdrop, then display encoding.
  let d = distance(world, frame.eye.xyz);
  let haze = 1.0 - exp(-max(0.0, d - frame.eye.w) / (4.0 * frame.eye.w));
  let c = mix(colour, vec3f(0.66, 0.65, 0.63), haze);
  return vec4f(pow(clamp(c, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2)), 1.0);
}

// ---- garments -----------------------------------------------------------------------------------------------
// yarn: sheen amount, base roughness, sheen roughness, lustre (knitMaterial.yarnShading).
struct Part { chart: vec2f, wrong: f32, fuzz: f32, yarn: vec4f }
@group(1) @binding(0) var stitch: texture_2d<f32>;
@group(1) @binding(1) var stitch_sampler: sampler;
@group(1) @binding(2) var<uniform> part: Part;
struct GarmentVertex {
  @location(0) ids: vec4u, @location(1) joints: vec4u, @location(2) weights: vec4f, @location(3) skin_weights: vec4f,
  @location(4) residual: vec3f, @location(5) normal: vec4f, @location(6) uv: vec2f,
}
struct Stitch { p: vec3f, dn: vec3f, fold: f32, rows: Rows }
fn garment_point(in: GarmentVertex, slot: u32) -> Stitch {
  let inst = instances[order[slot]];
  var p = vec3f(0.0); var dn = vec4f(0.0);
  for (var k = 0u; k < 4u; k++) {
    let node = inst.node_first + in.ids[k];
    p += in.weights[k] * dyn[X + node].xyz;
    dn += in.weights[k] * node_normals[node];
  }
  let rows = skin_rows(inst.pose_first, in.joints, in.skin_weights);
  return Stitch(p + turn(rows, in.residual) + inst.offset, dn.xyz, dn.w, rows);
}
@vertex
fn garment_vertex(in: GarmentVertex, @builtin(instance_index) slot: u32) -> Varying {
  let s = garment_point(in, slot); let p = s.p;
  var out: Varying;
  out.clip = frame.view_projection * vec4f(p, 1.0);
  // Depth only: as if the stitch were a little nearer the eye.
  let nearer = frame.view_projection * vec4f(p + frame.light.w * normalize(frame.eye.xyz - p), 1.0);
  out.clip.z = nearer.z * out.clip.w / nearer.w;
  out.world = p;
  out.normal = normalize(turn(s.rows, in.normal.xyz)) + s.dn;
  out.uv = in.uv;
  out.highlight = instances[order[slot]].highlight;
  out.shade = vec2f(in.normal.w, s.fold);
  return out;
}
@vertex
fn garment_caster(in: GarmentVertex, @builtin(instance_index) slot: u32) -> @builtin(position) vec4f {
  return frame.light_projection * vec4f(garment_point(in, slot).p, 1.0);
}
// The app's knit shading (knitShader.ts), ported: the measured stitch-cell atlas for normal, height and cavity, rib and
// garter relief from the neighbouring stitches, heather, ply and fibre noise, loose filaments, fuzz and sheen.
// Not ported: the analytic yarn cross-section of the macro view, dye bleed between courses, the fashioned-edge needle
// mapping, seam grooves and the instruction overlay.
fn hash3(p: vec2f) -> vec3f {
  var p3 = fract(vec3f(p.xyx) * vec3f(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yzz) * p3.zyx);
}
fn vnoise(p: vec2f) -> f32 {
  let i = floor(p); var f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash3(i).x, hash3(i + vec2f(1.0, 0.0)).x, f.x), mix(hash3(i + vec2f(0.0, 1.0)).x, hash3(i + vec2f(1.0, 1.0)).x, f.x), f.y);
}
fn filament(st: vec2f, footprint: f32, seed: f32) -> f32 {
  let grid = st + vec2f(seed, seed * 0.71);
  let h = hash3(floor(grid) + seed);
  let p = fract(grid) - 0.5 - 0.12 * (h.yz - 0.5);
  let a = h.x * 6.283; let c = cos(a); let s = sin(a);
  let q = vec2f(c * p.x + s * p.y, -s * p.x + c * p.y);
  let len = 0.20 + 0.23 * h.z;
  let taper = 1.0 - smoothstep(0.45 * len, len, abs(q.x));
  let d = abs(q.y - 0.07 * sin(6.5 * q.x + 5.0 * h.y) - 0.07 * (h.z - 0.5));
  let width = (0.007 + 0.012 * h.y) * taper;
  return taper * (1.0 - smoothstep(max(0.0, width - footprint), width + footprint, d)) * width / (width + 0.45 * footprint);
}
fn op_of(a: f32, reverse: bool) -> i32 {
  var o = i32(a * 255.0 + 0.5);
  if (o < 1 || o > 3) { o = 1; }
  if (reverse) { if (o == 1) { o = 2; } else if (o == 2) { o = 1; } }
  return o;
}
fn level(o: i32) -> f32 { return select(1.0, -1.0, o == 2); }
fn relief(x: f32, a: f32, b: f32, c: f32) -> f32 {
  return select(mix(b, c, smoothstep(0.6, 1.4, x)), mix(a, b, smoothstep(-0.4, 0.4, x)), x < 0.5);
}
const CAVITY_MEAN = vec3f(CAVITY_MEAN_VALUES);
@fragment
fn garment_fragment(in: Varying, @builtin(front_facing) front: bool) -> @location(0) vec4f {
  let fuzz = part.fuzz;
  let st = in.uv * part.chart;
  let dx = dpdx(st); let dy = dpdy(st);
  let px = dpdx(in.world); let py = dpdy(in.world);
  let fw = abs(dx) + abs(dy);
  let pps = 1.0 / max(max(fw.x, fw.y), 1e-5);
  // The app's ramp starts at 0.7 pixels per stitch; here its first tenth is cut off, so the far rows of a crowd skip the stitch work.
  let detail = max(0.0, smoothstep(0.7, 3.5, pps) - 0.1) / 0.9;
  let rib_x = smoothstep(0.8, 3.3, 1.0 / max(fw.x, 1e-5)); let rib_y = smoothstep(1.1, 3.8, 1.0 / max(fw.y, 1e-5));
  let filtered = textureSample(stitch, stitch_sampler, in.uv);
  let size = vec2i(textureDimensions(stitch));
  let fl = floor(st);
  let cell = clamp(vec2i(fl), vec2i(0), size - 1);
  let texel = textureLoad(stitch, cell, 0);
  var colour = mix(filtered.rgb, texel.rgb, smoothstep(3.0, 8.0, pps));
  let back = !front;
  let reverse = (part.wrong > 0.5) != back;
  // Far away a rib reads as a slightly darker fabric: its purl columns sit in shadow.
  let purl_share = clamp(filtered.a * 255.0 - 1.0, 0.0, 1.0);
  colour *= 1.0 - 0.16 * purl_share * (1.0 - rib_x);
  let view = normalize(frame.eye.xyz - in.world);
  var ng = normalize(in.normal);
  if (dot(ng, view) < 0.0) { ng = -ng; }
  var n = ng; var occ = 0.93; var height = 0.5; var fib = 0.0;
  // Everything below costs nothing once a stitch is smaller than a pixel: the crowd's far rows.
  let heather_pass = 1.0 - smoothstep(0.3, 1.0, max(0.46 * fw.x, 0.22 * fw.y));
  var heather = 0.0;
  if (heather_pass > 0.0) { heather = vnoise(st * vec2f(0.46, 0.22) + 5.0) - 0.5; }
  colour *= 0.96 + (0.075 + 0.10 * fuzz) * heather * heather_pass;
  if (detail > 0.0) {
    var f = st - fl;
    var tl = textureLoad(stitch, clamp(cell + vec2i(-1, 0), vec2i(0), size - 1), 0).a; var tr = textureLoad(stitch, clamp(cell + vec2i(1, 0), vec2i(0), size - 1), 0).a;
    let td = textureLoad(stitch, clamp(cell + vec2i(0, -1), vec2i(0), size - 1), 0).a; let tu = textureLoad(stitch, clamp(cell + vec2i(0, 1), vec2i(0), size - 1), 0).a;
    let blur = mix(max(mix(0.65, 1.3, fuzz), 1.05), mix(0.65, 1.3, fuzz), smoothstep(6.0, 24.0, pps));
    var gx = dx * blur; var gy = dy * blur;
    if (reverse) { f.x = 1.0 - f.x; let t = tl; tl = tr; tr = t; gx.x = -gx.x; gy.x = -gy.x; }
    let op = op_of(texel.a, reverse);
    let lc = level(op); let ll = level(op_of(tl, reverse)); let lr = level(op_of(tr, reverse)); let ld = level(op_of(td, reverse)); let lu = level(op_of(tu, reverse));
    let h = hash3(vec2f(cell) + select(0.0, 17.0, reverse));
    // Cell content jittered a little so that no two stitches are identical.
    let warp = (vec2f(vnoise(st * 0.55 + 3.7), vnoise(st * 0.55 + 11.3)) - 0.5) * (0.10 + 0.12 * fuzz);
    let c = textureSampleGrad(cells, cell_sampler, f + warp * detail, op - 1, gx, gy);
    // Rib, garter and seed relief: knit stands proud, purl recedes.
    let rel_x = relief(f.x, ll, lc, lr); let d_rel_x = (relief(f.x + 0.03, ll, lc, lr) - relief(f.x - 0.03, ll, lc, lr)) / 0.06;
    let rel_y = relief(f.y, ld, lc, lu); let d_rel_y = (relief(f.y + 0.03, ld, lc, lu) - relief(f.y - 0.03, ld, lc, lu)) / 0.06;
    let valley = max(rib_x * clamp((max(ll, max(lc, lr)) - rel_x) * 0.5, 0.0, 1.0), rib_y * 0.5 * clamp((max(ld, max(lc, lu)) - rel_y) * 0.5, 0.0, 1.0));
    let nxy = c.xy * 2.0 - 1.0;
    var tilt = nxy * (0.78 * (1.0 - 0.45 * fuzz) * detail) + (h.zx - 0.5) * 0.05 * detail;
    tilt -= vec2f(0.13 * d_rel_x * rib_x, 0.08 * d_rel_y / 0.7 * rib_y);
    colour *= 1.0 - (1.0 - c.b) * (0.22 + 0.10 * (1.0 - fuzz)) * detail;
    colour *= (1.0 + (h.x - 0.5) * 0.06 * detail) * (1.0 + (h.y - 0.5) * 0.06 * vec3f(1.0, 0.0, -1.0) * detail);
    if (pps > 2.5) {
      // A ply winds along each leg; purl loop heads run across the course. Each octave fades once its period nears the pixel.
      let local = f + warp;
      let leg = select(1.0, -1.0, local.x < 0.5);
      let strand = select(vec2f(local.x - leg * 0.31 * local.y, local.y), vec2f(local.y + 0.12 * cos(6.283 * local.x), local.x), op == 2);
      let span = select(vec2f(fw.x + 0.31 * fw.y, fw.y), vec2f(fw.y + abs(0.754 * sin(6.283 * local.x)) * fw.x, fw.x), op == 2);
      let twist_span = 2.8 * span.y + 3.2 * span.x;
      let ply_pass = 1.0 - smoothstep(0.25, 0.85, twist_span);
      let nap_pass = 1.0 - smoothstep(0.25, 0.85, max(19.0 * span.x + 5.65 * twist_span, 2.4 * span.y));
      let twist = sin(6.283 * (2.8 * strand.y + 3.2 * strand.x + h.z * 0.32));
      let nap = vnoise(vec2f(19.0 * strand.x + 0.9 * twist, 2.4 * strand.y) + 53.0 * h.xy) - 0.5;
      let fib_n = vec2f(nap * nap_pass, twist * 0.5 * c.b * ply_pass);
      fib = dot(vec2f(0.58, 0.42), fib_n);
      colour *= 1.0 + fib * (0.25 + 0.65 * fuzz);
      tilt += fib_n * (0.17 + 0.25 * fuzz);
      if (pps > 6.0 && fuzz > 0.1) {
        let w = 0.55 / pps;
        let loose = filament(st * 0.78, w, 17.1) + filament(st * 1.17, w, 31.7) + filament(st, w, 3.4);
        colour = mix(colour, sqrt(colour) * 0.9 + 0.05, clamp(loose * fuzz * 0.76 * smoothstep(6.0, 14.0, pps), 0.0, 0.8));
      }
    }
    if (reverse) { tilt.x = -tilt.x; }
    let map_n = normalize(vec3f(tilt, mix(1.0, max(sqrt(max(0.0, 1.0 - dot(nxy, nxy))), 0.2), detail)));
    var near = clamp(c.a * (0.93 / max(0.3, CAVITY_MEAN[op - 1])), 0.0, 1.05);
    near = mix(near, 1.0, 0.5 * fuzz);
    occ = mix(0.93, near, detail) * (1.0 - 0.32 * valley);
    height = c.b;
    // Surface directions of the course and the wale from screen derivatives, made orthonormal about the normal.
    let det = dx.x * dy.y - dx.y * dy.x;
    if (abs(det) > 1e-12) {
      var course = (px * dy.y - py * dx.y) / det; let wale_dir = (py * dx.x - px * dy.x) / det;
      course -= ng * dot(ng, course);
      if (dot(course, course) > 1e-12) {
        course = normalize(course);
        var wale = cross(ng, course);
        wale *= select(-1.0, 1.0, dot(wale, wale_dir) >= 0.0);
        n = normalize(course * map_n.x + wale * map_n.y + ng * map_n.z);
      }
    }
  }
  // Loose fibre catches light at grazing angles.
  colour += (vec3f(1.0) - colour) * (0.055 + 0.035 * fib) * fuzz * pow(1.0 - abs(dot(ng, view)), 2.5);
  colour = mix(colour, vec3f(1.0, 0.82, 0.3), 0.18 * in.highlight);
  // Occlusion at the scale of the garment: baked under the arms and inside the sleeves, and the folds of the drape.
  // The inside of the garment, seen through a hem, a cuff or the neck, is in its own shade.
  let fold = 1.0 - clamp(1.3 * max(select(in.shade.y, -in.shade.y, back), 0.0), 0.0, 0.38);
  var s: Surface;
  s.exposure = 1.2;
  s.albedo = colour * occ * select(1.0, 0.82, back);
  s.normal = n; s.geometric = ng;
  s.occlusion = mix(0.4, 1.0, smoothstep(0.0, 0.85, in.shade.x)) * fold * select(1.0, 0.5, back);
  // At a yarn's roughness the gloss is a few thousandths of the key light: only where stitches are resolved.
  s.gloss = (0.2 + 0.2 * part.yarn.w) * detail; s.roughness = part.yarn.y;
  s.sheen = mix(s.albedo, vec3f(1.0), 0.22) * part.yarn.x * (0.55 + 0.9 * height * detail + 0.45 * (1.0 - detail)) * select(1.0, 0.5, back);
  s.sheen_roughness = part.yarn.z;
  return shade_out(lit(s, in.world), in.world);
}

// ---- wearers ------------------------------------------------------------------------------------------------
struct Wearer { colour: vec4f }
@group(1) @binding(0) var<uniform> wearer: Wearer;
@vertex
fn wearer_vertex(@location(0) joints: vec4u, @location(1) weights: vec4f, @location(2) normal: vec3f, @location(3) shade: f32,
                 @builtin(vertex_index) vertex: u32, @builtin(instance_index) slot: u32) -> Varying {
  let inst = instances[order[slot]];
  let p = dyn[inst.skin_first + vertex].xyz + inst.offset;
  var out: Varying;
  out.clip = frame.view_projection * vec4f(p, 1.0);
  out.world = p;
  out.normal = turn(skin_rows(inst.pose_first, joints, weights), normal);
  out.uv = vec2f(0.0);
  out.highlight = 0.0;
  out.shade = vec2f(shade, 0.0);
  return out;
}
// Large crowds: no skinned normal (twelve pose reads a vertex); the fragment takes the face normal from screen derivatives.
// It also passes on only what skin needs: the wearers are most of a large crowd's triangles, and every interpolant is stored per vertex.
struct SkinVarying { @builtin(position) clip: vec4f, @location(0) world: vec4f }
@vertex
fn wearer_vertex_flat(@location(3) shade: f32, @builtin(vertex_index) vertex: u32, @builtin(instance_index) slot: u32) -> SkinVarying {
  let inst = instances[order[slot]];
  let p = dyn[inst.skin_first + vertex].xyz + inst.offset;
  return SkinVarying(frame.view_projection * vec4f(p, 1.0), vec4f(p, shade));
}
@vertex
fn wearer_caster(@builtin(vertex_index) vertex: u32, @builtin(instance_index) slot: u32) -> @builtin(position) vec4f {
  let inst = instances[order[slot]];
  return frame.light_projection * vec4f(dyn[inst.skin_first + vertex].xyz + inst.offset, 1.0);
}
fn skin(world: vec3f, shade: f32, n: vec3f, gloss: f32) -> vec4f {
  var s: Surface;
  // Skin at the edge of the knit sits in the cloth's contact shade.
  s.exposure = 1.0;
  s.albedo = wearer.colour.rgb * mix(0.8, 1.0, shade);
  s.normal = n; s.geometric = n; s.occlusion = shade;
  s.gloss = gloss; s.roughness = 0.62; s.sheen = vec3f(0.0); s.sheen_roughness = 0.0;
  return shade_out(lit(s, world), world);
}
@fragment
fn wearer_fragment(in: Varying) -> @location(0) vec4f { return skin(in.world, in.shade.x, normalize(in.normal), 1.0); }
@fragment
fn wearer_fragment_flat(in: SkinVarying) -> @location(0) vec4f {
  var n = normalize(cross(dpdx(in.world.xyz), dpdy(in.world.xyz)));
  if (dot(n, frame.eye.xyz - in.world.xyz) < 0.0) { n = -n; }
  let l = normalize(frame.light.xyz);
  let direct = max(0.0, (dot(n, l) + 0.12) / 1.12) * key_light(in.world.xyz, n);
  let sky = mix(vec3f(0.30, 0.27, 0.25), vec3f(0.62, 0.66, 0.74), 0.5 + 0.5 * n.y) * 0.62 + vec3f(0.1);
  return shade_out(wearer.colour.rgb * mix(0.8, 1.0, in.world.w) * (vec3f(1.2, 1.15, 1.08) * direct + sky * in.world.w), in.world.xyz);
}

// ---- grip marker --------------------------------------------------------------------------------------------
// The cloth a pinch holds (a ring at the held nodes' weighted centre, read from the solver's buffer), where the pointer
// wants it (a dot) and a line between them: the line grows when the fabric has no more to give.
// offset.w: number of held nodes; view: viewport width and height in pixels.
struct Marker { nodes: array<vec4u, 3>, shares: array<vec4f, 3>, offset: vec4f, goal: vec4f, view: vec4f }
@group(1) @binding(0) var<uniform> marker: Marker;
struct MarkerVarying { @builtin(position) clip: vec4f, @location(0) uv: vec2f, @location(1) @interpolate(flat) part: u32 }
@vertex
fn marker_vertex(@builtin(vertex_index) vertex: u32, @builtin(instance_index) part: u32) -> MarkerVarying {
  let corner = vec2f(f32(vertex & 1u), f32((vertex >> 1u) & 1u)) * 2.0 - 1.0;
  var grip = marker.offset.xyz;
  for (var k = 0u; k < u32(marker.offset.w); k++) { grip += marker.shares[k >> 2u][k & 3u] * dyn[X + marker.nodes[k >> 2u][k & 3u]].xyz; }
  let a = frame.view_projection * vec4f(grip, 1.0); let b = frame.view_projection * vec4f(marker.goal.xyz, 1.0);
  let pa = a.xy / a.w; let pb = b.xy / b.w; let pixel = 2.0 / marker.view.xy;
  var ndc: vec2f;
  if (part == 0u) {
    let along = (pb - pa) / pixel; let dir = along / max(length(along), 1.0e-3);
    ndc = mix(pa, pb, (corner.x + 1.0) * 0.5) + vec2f(-dir.y, dir.x) * corner.y * 1.5 * pixel;
  } else if (part == 1u) { ndc = pb + corner * 5.0 * pixel; } else { ndc = pa + corner * 12.0 * pixel; }
  var out: MarkerVarying;
  // Drawn over everything; nothing when the grip is behind the eye.
  out.clip = select(vec4f(ndc, 0.0, 1.0), vec4f(2.0, 2.0, 2.0, 1.0), a.w <= 0.0 || b.w <= 0.0); out.uv = corner; out.part = part;
  return out;
}
@fragment
fn marker_fragment(in: MarkerVarying) -> @location(0) vec4f {
  let r = length(in.uv); let ink = vec4f(0.02, 0.02, 0.02, 1.0);
  if (in.part == 0u) { return ink; }
  if (in.part == 1u) { if (r > 1.0) { discard; } return ink; }
  if (r > 1.0 || r < 0.5) { discard; }
  // A white ring with a dark rim, readable on any yarn.
  return select(vec4f(1.0), ink, r > 0.87 || r < 0.63);
}

// ---- floor --------------------------------------------------------------------------------------------------
@vertex
fn floor_vertex(@builtin(vertex_index) vertex: u32) -> Varying {
  let corner = vec2f(f32(vertex & 1u), f32((vertex >> 1u) & 1u)) * 2.0 - 1.0;
  let p = vec3f(corner.x * 30000.0, 0.0, corner.y * 30000.0);
  var out: Varying;
  out.clip = frame.view_projection * vec4f(p, 1.0);
  out.world = p; out.normal = vec3f(0.0, 1.0, 0.0); out.uv = vec2f(0.0); out.highlight = 0.0; out.shade = vec2f(1.0, 0.0);
  return out;
}
@fragment
fn floor_fragment(in: Varying) -> @location(0) vec4f {
  // Each wearer stands at a grid point: darken the floor under the nearest one (the whole shadow without a shadow map,
  // the contact shade under the feet with one).
  let cell = round((in.world.xz - frame.grid.xy) / frame.grid.zw);
  let index = cell.y * frame.crowd.x + cell.x;
  let inside = cell.x >= 0.0 && cell.x < frame.crowd.x && cell.y >= 0.0 && index < frame.crowd.y;
  let d = (in.world.xz - (frame.grid.xy + cell * frame.grid.zw)) / vec2f(26.0, 17.0);
  let blob = select(0.0, exp(-dot(d, d)), inside);
  let sun = key_light(in.world, vec3f(0.0, 1.0, 0.0));
  let base = vec3f(0.70, 0.69, 0.66);
  return shade_out(base * (1.0 - mix(0.42, 0.2, frame.crowd.z) * blob) * mix(0.66, 1.0, sun), in.world);
}
`.replace(`CAVITY_MEAN_VALUES`,e.cavityMean.map(e=>e.toFixed(5)).join(`, `))}function W(e){let t=[e];for(;t[t.length-1].width>1||t[t.length-1].height>1;){let e=t[t.length-1],n=Math.max(1,e.width>>1),r=Math.max(1,e.height>>1),i=new Uint8Array(n*r*4);for(let t=0;t<r;t++)for(let r=0;r<n;r++)for(let a=0;a<4;a++){let o=Math.min(e.width-1,2*r),s=Math.min(e.width-1,2*r+1),c=Math.min(e.height-1,2*t),l=Math.min(e.height-1,2*t+1);i[(t*n+r)*4+a]=e.data[(c*e.width+o)*4+a]+e.data[(c*e.width+s)*4+a]+e.data[(l*e.width+o)*4+a]+e.data[(l*e.width+s)*4+a]+2>>2}t.push({width:n,height:r,data:i})}return t}async function ye(e,t,n){let r=n.samples??4,i=n.depthBiasCm??1.5,a=Math.max(0,Math.round(n.shadowMapSize??0)),o=O(),{world:s,outfits:c,rig:l}=n,{packing:u}=s,{layout:d,dynamic:f,pose:p}=s.gpu,m=u.instanceCount,h=t.getContext(`webgpu`);if(!h)throw Error(`This canvas has no WebGPU context.`);let g=navigator.gpu.getPreferredCanvasFormat();h.configure({device:e,format:g,alphaMode:`opaque`}),e.pushErrorScope(`validation`);let _=e.createShaderModule({code:ve({X:d.X,TCUR:d.TCUR,nodeTotal:u.nodeTotal,cavityMean:o.cavityMean}),label:`knit crowd`}),v=(await _.getCompilationInfo()).messages.filter(e=>e.type===`error`);if(v.length)throw Error(`Knit crowd WGSL: `+v.map(e=>`${e.lineNum}:${e.linePos} ${e.message}`).join(`
`));let y=[];function b(t,n,r,i=r.byteLength){let a=e.createBuffer({label:t,size:Math.max(16,Math.ceil(i/4)*4),usage:n,mappedAtCreation:!0});return new Uint8Array(a.getMappedRange()).set(r instanceof ArrayBuffer?new Uint8Array(r):new Uint8Array(r.buffer,r.byteOffset,r.byteLength)),a.unmap(),y.push(a),a}let{STORAGE:x,VERTEX:S,INDEX:C,UNIFORM:w,COPY_DST:T}=GPUBufferUsage,E=new ArrayBuffer(m*32),D=new Float32Array(E),ee=new Uint32Array(E);for(let e=0;e<m;e++)D.set(n.positions[e],8*e),ee[8*e+3]=u.nodeFirst[e],ee[8*e+4]=d.SKIN+e*l.vertexCount,ee[8*e+5]=e*u.poseStride/4;let k=b(`crowd instances`,x|T,E),A=[],j=c.map((e,t)=>{let r=A.length;for(let e=0;e<m;e++)n.instances[e]===t&&A.push(e);return{first:r,count:A.length-r}}),M=b(`crowd draw order`,x,Uint32Array.from(A.length?A:[0])),N=[],te=[],ne=c.map(e=>{let t=Array.from({length:e.nodeCount},()=>[]),n=e.nodeTriangles;for(let e=0;e<n.length;e+=3)for(let r=0;r<3;r++)t[n[e+r]].push(n[e+(r+1)%3],n[e+(r+2)%3]);let r=N.length;for(let e of t)N.push(te.length,e.length/2),te.push(...e);return r}),re=new Uint32Array(u.nodeTotal*4);for(let e=0;e<m;e++){let t=n.instances[e],r=c[t],i=u.nodeFirst[e];for(let e=0;e<r.nodeCount;e++)re.set([i,N[ne[t]+2*e],N[ne[t]+2*e+1],+(r.garment.freedom[e]>0)|(r.nodeInward[e]?2:0)],4*(i+e))}let ie=b(`crowd node rings index`,x,re),ae=b(`crowd node rings`,x,Uint32Array.from(te.length?te:[0])),oe=e.createBuffer({label:`crowd node normals`,size:Math.max(16,u.nodeTotal*16),usage:x});y.push(oe);let P=new Float32Array(48),F=e.createBuffer({label:`crowd frame`,size:P.byteLength,usage:w|T});y.push(F);let I=(e,t)=>({binding:e,visibility:t,buffer:{type:`read-only-storage`}}),L=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}},...[1,2,3,4,5].map(e=>I(e,GPUShaderStage.VERTEX))]}),R=e.createBindGroup({layout:L,entries:[F,f,p,oe,k,M].map((e,t)=>({binding:t,resource:{buffer:e}}))}),z=e.createBindGroupLayout({entries:[I(0,GPUShaderStage.COMPUTE),I(1,GPUShaderStage.COMPUTE),I(2,GPUShaderStage.COMPUTE),{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:`storage`}}]}),se=e.createBindGroup({layout:z,entries:[f,ie,ae,oe].map((e,t)=>({binding:t,resource:{buffer:e}}))}),B=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}]}),ce=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}]}),le=e.createBindGroupLayout({entries:[]}),ue=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`depth`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`comparison`}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{viewDimension:`2d-array`}},{binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]}),V=e.createTexture({label:`crowd shadow map`,size:[Math.max(1,a),Math.max(1,a)],format:`depth32float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),H=[{size:o.size,data:o.data}];for(;H[H.length-1].size>1;){let e=H[H.length-1],t=e.size>>1,n=new Uint8Array(o.layers*t*t*4);for(let r=0;r<o.layers;r++)for(let i=0;i<t;i++)for(let a=0;a<t;a++)for(let o=0;o<4;o++){let s=(t,n)=>e.data[((r*e.size+t)*e.size+n)*4+o];n[((r*t+i)*t+a)*4+o]=s(2*i,2*a)+s(2*i,2*a+1)+s(2*i+1,2*a)+s(2*i+1,2*a+1)+2>>2}H.push({size:t,data:n})}let de=e.createTexture({label:`crowd stitch cells`,size:[o.size,o.size,o.layers],format:`rgba8unorm`,mipLevelCount:H.length,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});H.forEach((t,n)=>e.queue.writeTexture({texture:de,mipLevel:n},t.data,{bytesPerRow:t.size*4,rowsPerImage:t.size},[t.size,t.size,o.layers]));let fe=e.createBindGroup({layout:ue,entries:[{binding:0,resource:V.createView()},{binding:1,resource:e.createSampler({compare:`less-equal`,magFilter:`linear`,minFilter:`linear`})},{binding:2,resource:de.createView({dimension:`2d-array`})},{binding:3,resource:e.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`,maxAnisotropy:8})}]}),pe=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:`uniform`}}]}),U={targets:[{format:g}]},me={format:`depth24plus`,depthWriteEnabled:!0,depthCompare:`less`},he={count:r},ge=[{arrayStride:72,attributes:[{shaderLocation:0,offset:0,format:`uint16x4`},{shaderLocation:1,offset:8,format:`uint16x4`},{shaderLocation:2,offset:16,format:`float32x4`},{shaderLocation:3,offset:32,format:`float32x4`},{shaderLocation:4,offset:48,format:`float32x3`},{shaderLocation:5,offset:60,format:`snorm8x4`},{shaderLocation:6,offset:64,format:`float32x2`}]}],ye=e.createPipelineLayout({bindGroupLayouts:[L]}),be={format:`depth32float`,depthWriteEnabled:!0,depthCompare:`less`,depthBias:2,depthBiasSlopeScale:2.5},[xe,Se]=a?await Promise.all([e.createRenderPipelineAsync({label:`crowd garment shadows`,layout:ye,vertex:{module:_,entryPoint:`garment_caster`,buffers:ge},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:be}),e.createRenderPipelineAsync({label:`crowd wearer shadows`,layout:ye,vertex:{module:_,entryPoint:`wearer_caster`},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:be})]):[void 0,void 0],[Ce,we,Te,Ee,De]=await Promise.all([e.createComputePipelineAsync({label:`crowd normals`,layout:e.createPipelineLayout({bindGroupLayouts:[z]}),compute:{module:_,entryPoint:`normals`}}),e.createRenderPipelineAsync({label:`crowd garments`,layout:e.createPipelineLayout({bindGroupLayouts:[L,B,ue]}),vertex:{module:_,entryPoint:`garment_vertex`,buffers:ge},fragment:{module:_,entryPoint:`garment_fragment`,...U},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:me,multisample:he}),e.createRenderPipelineAsync({label:`crowd wearers`,layout:e.createPipelineLayout({bindGroupLayouts:[L,ce,ue]}),vertex:n.flatWearers?{module:_,entryPoint:`wearer_vertex_flat`,buffers:[{arrayStride:4,attributes:[{shaderLocation:3,offset:0,format:`float32`}]}]}:{module:_,entryPoint:`wearer_vertex`,buffers:[{arrayStride:8,attributes:[{shaderLocation:0,offset:0,format:`uint16x4`}]},{arrayStride:16,attributes:[{shaderLocation:1,offset:0,format:`float32x4`}]},{arrayStride:12,attributes:[{shaderLocation:2,offset:0,format:`float32x3`}]},{arrayStride:4,attributes:[{shaderLocation:3,offset:0,format:`float32`}]}]},fragment:{module:_,entryPoint:n.flatWearers?`wearer_fragment_flat`:`wearer_fragment`,...U},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:me,multisample:he}),e.createRenderPipelineAsync({label:`crowd floor`,layout:e.createPipelineLayout({bindGroupLayouts:[L,le,ue]}),vertex:{module:_,entryPoint:`floor_vertex`},fragment:{module:_,entryPoint:`floor_fragment`,...U},primitive:{topology:`triangle-strip`},depthStencil:me,multisample:he}),e.createRenderPipelineAsync({label:`crowd grip marker`,layout:e.createPipelineLayout({bindGroupLayouts:[L,pe]}),vertex:{module:_,entryPoint:`marker_vertex`},fragment:{module:_,entryPoint:`marker_fragment`,...U},primitive:{topology:`triangle-strip`},depthStencil:{format:`depth24plus`,depthWriteEnabled:!1,depthCompare:`always`},multisample:he})]),G=new ArrayBuffer(144),K=new Uint32Array(G),Oe=new Float32Array(G),ke=e.createBuffer({label:`crowd grip marker`,size:G.byteLength,usage:w|T});y.push(ke);let Ae=e.createBindGroup({layout:pe,entries:[{binding:0,resource:{buffer:ke}}]}),q=!1,je=e.createBindGroup({layout:le,entries:[]}),Me=e.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:8,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),Ne=b(`crowd rig joints`,S,Uint16Array.from(l.skinIndices)),Pe=b(`crowd rig weights`,S,Float32Array.from(l.skinWeights)),J=new Map;function Fe(e){let t=J.get(e);if(t)return t;let n=new Float32Array(e.length),r=l.indices;for(let t=0;t<r.length;t+=3){let i=3*r[t],a=3*r[t+1],o=3*r[t+2],s=e[a]-e[i],c=e[a+1]-e[i+1],l=e[a+2]-e[i+2],u=e[o]-e[i],d=e[o+1]-e[i+1],f=e[o+2]-e[i+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;for(let e of[i,a,o])n[e]+=p,n[e+1]+=m,n[e+2]+=h}for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e],n[e+1],n[e+2])||1;n[e]/=t,n[e+1]/=t,n[e+2]/=t}return J.set(e,t=b(`crowd wearer normals`,S,n)),t}let Ie=0,Le=c.map((t,r)=>{let i=b(`crowd garment vertices`,S,t.vertices),a=b(`crowd garment indices`,C,t.indices),o=t.parts.map(i=>{let a=W(i.stitch),o=e.createTexture({label:`crowd stitches`,size:[i.stitch.width,i.stitch.height],format:`rgba8unorm-srgb`,mipLevelCount:a.length,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});y.push(o),a.forEach((t,n)=>e.queue.writeTexture({texture:o,mipLevel:n},t.data,{bytesPerRow:t.width*4},[t.width,t.height]));let s=b(`crowd part`,w,new Float32Array([i.stitch.width,i.stitch.height,+!!i.wrongSide,t.yarn.fuzz,t.yarn.sheen,t.yarn.roughness,t.yarn.sheenRoughness,t.yarn.lustre])),c=i.lods[Math.min(n.lod,i.lods.length-1)];return Ie+=c.indexCount/3*j[r].count,{range:c,coarse:i.lods[i.lods.length-1],group:e.createBindGroup({layout:B,entries:[{binding:0,resource:o.createView()},{binding:1,resource:Me},{binding:2,resource:{buffer:s}}]})}}),s=b(`crowd wearer indices`,C,t.skinIndices);Ie+=t.skinIndices.length/3*j[r].count;let c=b(`crowd wearer colour`,w,new Float32Array([..._e(t.skinTone),1]));return{vertices:i,indices:a,parts:o,skin:s,skinCount:t.skinIndices.length,normals:Fe(t.bodyBind),shade:b(`crowd wearer shade`,S,t.skinShade),wearer:e.createBindGroup({layout:ce,entries:[{binding:0,resource:{buffer:c}}]})}}),Y=await e.popErrorScope();if(Y)throw Error(`Knit crowd pipelines: `+Y.message);let X=e.features.has(`timestamp-query`),Z=X?e.createQuerySet({type:`timestamp`,count:2}):void 0,Re=X?e.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}):void 0,Q=X?e.createBuffer({size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}):void 0,ze=!1,Be,Ve=!1,He,Ue;function We(){let n=Math.max(1,t.width),i=Math.max(1,t.height);return(He?.width!==n||He.height!==i)&&(He?.destroy(),Ue?.destroy(),He=e.createTexture({size:[n,i],format:g,sampleCount:r,usage:GPUTextureUsage.RENDER_ATTACHMENT}),Ue=e.createTexture({size:[n,i],format:`depth24plus`,sampleCount:r,usage:GPUTextureUsage.RENDER_ATTACHMENT})),{colour:He,depth:Ue}}let Ge=[.42,.8,.43],$=new Float32Array(16);{let e=Math.hypot(...Ge),t=Ge.map(t=>t/e),r=Math.hypot(t[2],t[0]),i=[t[2]/r,0,-t[0]/r],a=[t[1]*i[2]-t[2]*i[1],t[2]*i[0]-t[0]*i[2],t[0]*i[1]-t[1]*i[0]],o=[1/0,1/0,1/0],s=[-1/0,-1/0,-1/0];for(let e of n.positions)for(let n of[-85,85])for(let r of[-85,85])for(let c of[-2,215]){let l=[e[0]+n,c,e[2]+r];[i,a,t].forEach((e,t)=>{let n=e[0]*l[0]+e[1]*l[1]+e[2]*l[2];o[t]=Math.min(o[t],n),s[t]=Math.max(s[t],n)})}let c=Math.max(s[0]-o[0],s[1]-o[1])/2,l=(o[0]+s[0])/2,u=(o[1]+s[1])/2,d=s[2]-o[2];for(let e=0;e<3;e++)$[4*e]=i[e]/c,$[4*e+1]=a[e]/c,$[4*e+2]=-t[e]/d;$[12]=-l/c,$[13]=-u/c,$[14]=s[2]/d,$[15]=1}let Ke=V.createView();y.push(V,de);let qe=new Float32Array(1),Je={r:.828,g:.822,b:.811,a:1};return{triangles:Ie,drawCalls:Le.reduce((e,t,n)=>e+(j[n].count?t.parts.length+1:0),1),setHighlight(t,n){qe[0]=n,e.queue.writeBuffer(k,t*32+24,qe)},setGrip(r){if(q=!!r&&r.nodes.length>0,!r||!q)return;let i=Math.min(12,r.nodes.length),a=n.positions[r.instance],o=0;for(let e=0;e<i;e++)o+=r.shares[e];for(let e=0;e<12;e++)K[e]=e<i?u.nodeFirst[r.instance]+r.nodes[e]:0,Oe[12+e]=e<i?r.shares[e]/(o||1):0;Oe.set([a[0],a[1],a[2],i,r.goal[0]+a[0],r.goal[1]+a[1],r.goal[2]+a[2],0,Math.max(1,t.width),Math.max(1,t.height),0,0],24),e.queue.writeBuffer(ke,0,G)},draw(t){if(Ve)return;let{grid:o}=n,s=We();P.set(t.viewProjection,0),P.set($,16),P.set([t.eye[0],t.eye[1],t.eye[2],t.hazeFrom,Ge[0],Ge[1],Ge[2],i,o.origin.x,o.origin.z,o.spacing.x,o.spacing.z,o.columns,m,+!!a,1/Math.max(1,a)],32),e.queue.writeBuffer(F,0,P);let c=e.createCommandEncoder(),l=c.beginComputePass(Z?{timestampWrites:{querySet:Z,beginningOfPassWriteIndex:0}}:{});if(l.setPipeline(Ce),l.setBindGroup(0,se),l.dispatchWorkgroups(Math.ceil(u.nodeTotal/64)),l.end(),xe&&Se){let e=c.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:Ke,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`}});e.setBindGroup(0,R),e.setPipeline(xe),Le.forEach((t,n)=>{if(j[n].count){e.setVertexBuffer(0,t.vertices),e.setIndexBuffer(t.indices,`uint32`);for(let r of t.parts)e.drawIndexed(r.coarse.indexCount,j[n].count,r.coarse.firstIndex,0,j[n].first)}}),e.setPipeline(Se),Le.forEach((t,n)=>{j[n].count&&(e.setIndexBuffer(t.skin,`uint32`),e.drawIndexed(t.skinCount,j[n].count,0,0,j[n].first))}),e.end()}let d=c.beginRenderPass({colorAttachments:[r>1?{view:s.colour.createView(),resolveTarget:h.getCurrentTexture().createView(),clearValue:Je,loadOp:`clear`,storeOp:`discard`}:{view:h.getCurrentTexture().createView(),clearValue:Je,loadOp:`clear`,storeOp:`store`}],depthStencilAttachment:{view:s.depth.createView(),depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`},...Z?{timestampWrites:{querySet:Z,endOfPassWriteIndex:1}}:{}});d.setBindGroup(0,R),d.setBindGroup(2,fe),d.setPipeline(we),Le.forEach((e,t)=>{if(j[t].count){d.setVertexBuffer(0,e.vertices),d.setIndexBuffer(e.indices,`uint32`);for(let n of e.parts)d.setBindGroup(1,n.group),d.drawIndexed(n.range.indexCount,j[t].count,n.range.firstIndex,0,j[t].first)}}),d.setPipeline(Te),n.flatWearers||(d.setVertexBuffer(0,Ne),d.setVertexBuffer(1,Pe)),Le.forEach((e,t)=>{j[t].count&&(n.flatWearers?d.setVertexBuffer(0,e.shade):(d.setVertexBuffer(2,e.normals),d.setVertexBuffer(3,e.shade)),d.setIndexBuffer(e.skin,`uint32`),d.setBindGroup(1,e.wearer),d.drawIndexed(e.skinCount,j[t].count,0,0,j[t].first))}),d.setPipeline(Ee),d.setBindGroup(1,je),d.draw(4),q&&(d.setPipeline(De),d.setBindGroup(1,Ae),d.draw(4,3)),d.end();let f=Z&&Re&&Q&&!ze;Z&&Re&&c.resolveQuerySet(Z,0,2,Re,0),f&&c.copyBufferToBuffer(Re,0,Q,0,16),e.queue.submit([c.finish()]),f&&(ze=!0,Q.mapAsync(GPUMapMode.READ).then(()=>{let e=new BigUint64Array(Q.getMappedRange());e[1]>e[0]&&(Be=Number(e[1]-e[0])/1e6),Q.unmap(),ze=!1},()=>{ze=!1}))},get gpuMs(){return Be},dispose(){if(!Ve){Ve=!0;for(let e of y)e.destroy();He?.destroy(),Ue?.destroy(),Z?.destroy(),Re?.destroy(),Q?.destroy()}}}}var be,xe=new Map,Se=new Map;function Ce(e,t){let n=Se.get(e);if(!n){let{capture:r}=t.source,i=z(t.body),a=r.sampleNative(0).length,o=r.morphWeights.length;n=new Float32Array(t.clip.length);for(let e=0;e<576;e++){let s=e*t.duration/576,c=r.sampleNative(s);i(c,s),M(n,e*t.clipStride,a,c,r.morphWeights,o)}Se.set(e,n)}return n}var we=()=>new Promise(e=>setTimeout(e));function Te(){return typeof navigator<`u`&&!!navigator.gpu}var Ee=Promise.resolve();function De(e,t,n={}){let r=Ee.then(()=>G(e,t,n));return Ee=r.catch(()=>{}),r}async function G(e,t,n){if(!Te())throw Error(`WebGPU is not available in this browser.`);let r=n.onProgress??(()=>{}),i=()=>{if(n.signal?.aborted)throw Error(`Crowd abandoned before it was built.`)};i(),r(`Starting WebGPU…`);let a=await(be??=re().then(e=>(e.lost.then(()=>{be=void 0}),e),e=>{throw be=void 0,e})),o=Math.min(t,le),s=[];for(let e=0;e<o;e++)xe.has(e)||(r(`Fitting outfit ${e+1} of ${o}…`),await we(),i(),xe.has(e)||xe.set(e,pe(e))),s.push(xe.get(e));r(`Building the knit world…`),await we(),i();let d=[];for(let e of s)d[e.garment.body]??=e.bodyBind;let m=ie(),h=Array.from({length:t},(e,t)=>t%o),_=n.openings===!1?!1:n.openings===`edges`||n.openings===`probes`||n.openings===`edge-probes`?n.openings:t<=25?`probes`:t<=50?`edge-probes`:`edges`,y=n.cuffs??!0,b=n.sleeves??!0;n.motion===`arms`&&r(`Laying the arm motion over the idle…`);let S=s.map((e,t)=>n.motion===`arms`?{...e,clip:Ce(t,e)}:e),C=Math.min(ue.length-1,n.lod??(t<=10?0:t<=25?1:2)),w=await te(a,{rig:m,bodies:d,garments:s.map(e=>e.garment),instances:h},{openings:_,cuffs:y,sleeves:b,timestampFrames:30}),T=ge(t),E=h.map((e,t)=>T.at(t)),D=await ye(a,e,{world:w,outfits:s,instances:h,positions:E,lod:C,rig:m,grid:T,samples:n.samples,shadowMapSize:n.shadows??t<=25?2048:0}),O=[],ee=e=>{O.push(e.error.message)};a.addEventListener(`uncapturederror`,ee);let k=new x(32,1,10,3e4);k.coordinateSystem=u;let A=T.columns*T.spacing.x,j=T.rows*T.spacing.z,M={target:new v(0,t===1?105:85,0),yaw:t===1?.35:.5,pitch:t===1?.08:.42,distance:400},N=new g,ne={viewProjection:N.elements,eye:[0,0,0],hazeFrom:1e3};function oe(){let n=Math.max(.2,e.width/Math.max(1,e.height)),r=Math.tan(f.degToRad(k.fov/2));M.distance=Math.max(t===1?330:420,.5*Math.max((A+60)/n,j*.75+230)/r)}function P(){let t=Math.min(2,window.devicePixelRatio||1),n=Math.max(1,Math.round(e.clientWidth*t)),r=Math.max(1,Math.round(e.clientHeight*t));(e.width!==n||e.height!==r)&&(e.width=n,e.height=r)}function F(){P(),M.pitch=f.clamp(M.pitch,-.2,1.45);let t=Math.cos(M.pitch);k.position.set(M.target.x+M.distance*t*Math.sin(M.yaw),M.target.y+M.distance*Math.sin(M.pitch),M.target.z+M.distance*t*Math.cos(M.yaw)),k.lookAt(M.target),k.aspect=e.width/Math.max(1,e.height),k.near=Math.max(5,M.distance/200),k.far=M.distance+2e4,k.updateProjectionMatrix(),k.updateMatrixWorld(),N.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ne.eye=k.position.toArray(),ne.hazeFrom=M.distance*1.3+Math.hypot(A,j)*.25}P(),oe(),F();let I=0,L=NaN,R=0;function z(e=I){if(L===e)return;let n=performance.now();for(let n=0;n<t;n++)me(S[h[n]],he(n)+e,w.pose,n*w.packing.poseStride);L=e,R=performance.now()-n}z(),w.reset();let se=new Float64Array(120),B={pose:new Float64Array(120),step:new Float64Array(120),draw:new Float64Array(120)},ce=[],V=[],H=0,de=0,fe=!1,U=!1,_e=0,ve=0,W=0,Se,Ee=0,De=!1,G=n.pacing===`unthrottled`,K=Math.max(1,Math.min(3,Math.round(n.inFlight??1))),Oe=0,ke=0;function Ae(e){Oe++;let t=performance.now();F();let n=0,r=0;for(let i=0;i<e;i++){I+=ae,z();let e=performance.now();w.step(),ce.push(t),Ee++,n+=R,r+=performance.now()-e}let i=Y&&w.pinchState(Y.handle);D.setGrip(i?{instance:i.instance,goal:i.target,nodes:i.rows.flatMap(e=>e.hit.ids.filter((t,n)=>e.hit.weights[n]>0)),shares:i.rows.flatMap(e=>e.hit.weights.filter(e=>e>0).map(t=>t*e.share))}:null);let o=performance.now();D.draw(ne);let s=performance.now(),c=de++%120;z(I+ae),B.pose[c]=n,B.step[c]=r,B.draw[c]=s-o,a.queue.onSubmittedWorkDone().then(()=>{let e=performance.now();se[c]=e-Math.max(t,ke),ke=e,H++,V.push(e),Oe--,Ee>=30&&!De&&!U&&(De=!0,Ee=0,w.readPassTimes().then(e=>{e&&(Se=e.total)},()=>{}).finally(()=>{De=!1})),G&&fe&&setTimeout(q,0)},()=>{Oe--}),G&&fe&&Oe<K&&setTimeout(q,0)}function q(){if(!fe||U||(G||(_e=requestAnimationFrame(q)),Oe>=(G?K:2)))return;let e=performance.now();W=Math.min(2.5*ae,W+(e-ve)/1e3),ve=e;let t=H>10&&je(se)<6?2:1,n=G?1:Math.min(t,Math.floor(W/ae+.02));W=Math.max(0,W-n*ae),Ae(n)}let je=e=>{let t=Math.min(H,120),n=0;for(let r=0;r<t;r++)n+=e[r];return t?n/t:0},Me=new l,Ne=new p,Pe=new c,J=new v,Fe=new v;function Ie(t,n){let r=e.getBoundingClientRect();return Ne.set((t-r.left)/r.width*2-1,1-(n-r.top)/r.height*2),Me.origin.copy(k.position),Me.direction.set(Ne.x,Ne.y,.5).applyMatrix4(k.projectionMatrixInverse).applyMatrix4(k.matrixWorld).sub(Me.origin).normalize(),Me}async function Le(e,n){let r=Ie(e,n).clone(),i=[];for(let e=0;e<t;e++){J.set(E[e][0],105,E[e][2]);let t=J.clone().sub(r.origin).dot(r.direction);t>0&&r.distanceSqToPoint(J)<9025&&i.push({instance:e,along:t})}i.sort((e,t)=>e.along-t.along);let a=null;for(let{instance:e,along:t}of i.slice(0,12)){if(a&&t-95>a.distance)break;let n=E[e],i=await w.pick(e,s[h[e]].nodeTriangles,[r.origin.x-n[0],r.origin.y-n[1],r.origin.z-n[2]],r.direction.toArray());i&&(!a||i.distance<a.distance)&&(a={instance:e,...i})}return a}let Y=null,X=`idle`,Z=-1,Re=0,Q=0,ze=0,Be=null;function Ve(e,t){if(!Y||!Ie(e,t).intersectPlane(Pe,J))return;let n=E[Y.instance];w.movePinch(Y.handle,[J.x-n[0],J.y-n[1],J.z-n[2]])}function He(){Y&&=(w.releasePinch(Y.handle),D.setHighlight(Y.instance,0),null),e.style.cursor=`grab`}async function Ue(t){if(X!==`idle`)return;if(Z=t.pointerId,Re=t.clientX,Q=t.clientY,e.setPointerCapture?.(Z),t.button!==0||t.shiftKey){X=t.button===0?`pan`:`orbit`,t.button===2&&(X=`pan`);return}X=`pending`;let n=++ze,r=await Le(t.clientX,t.clientY).catch(()=>null);if(n!==ze||X!==`pending`||U)return;if(!r){X=`orbit`,e.style.cursor=`grabbing`;return}let i=E[r.instance];Y={handle:w.pinch(r.instance,{ids:r.ids,weights:r.weights},r.point,r.patch),instance:r.instance},Be={instance:r.instance,outfit:s[h[r.instance]].id,readbackMs:r.readbackMs},D.setHighlight(r.instance,1),Pe.setFromNormalAndCoplanarPoint(k.getWorldDirection(Fe),J.set(r.point[0]+i[0],r.point[1]+i[1],r.point[2]+i[2])),X=`pinch`,e.style.cursor=`grabbing`,Ve(Re,Q)}function We(t){if(t.pointerId!==Z||X===`idle`)return;let n=t.clientX-Re,r=t.clientY-Q;if(Re=t.clientX,Q=t.clientY,X===`pinch`)Ve(t.clientX,t.clientY);else if(X===`orbit`)M.yaw-=n*.006,M.pitch+=r*.005;else if(X===`pan`){let t=M.distance*Math.tan(f.degToRad(k.fov/2))*2/Math.max(1,e.clientHeight),i=new v().setFromMatrixColumn(k.matrixWorld,0),a=new v().setFromMatrixColumn(k.matrixWorld,1);M.target.addScaledVector(i,-n*t).addScaledVector(a,r*t),M.target.y=Math.max(0,M.target.y)}}function Ge(t){t.pointerId===Z&&(ze++,He(),X=`idle`,Z=-1,e.releasePointerCapture?.(t.pointerId))}function $(e){e.preventDefault(),M.distance=f.clamp(M.distance*Math.exp(e.deltaY*.0012),60,6e3)}let Ke=e=>e.preventDefault();return e.addEventListener(`pointerdown`,Ue),e.addEventListener(`pointermove`,We),e.addEventListener(`pointerup`,Ge),e.addEventListener(`pointercancel`,Ge),e.addEventListener(`wheel`,$,{passive:!1}),e.addEventListener(`contextmenu`,Ke),e.style.cursor=`grab`,e.style.touchAction=`none`,{outfits:s,world:w,errors:O,orbit:M,start(){fe||U||(fe=!0,ve=performance.now(),W=0,q())},stop(){fe=!1,cancelAnimationFrame(_e)},resetView(){M.target.set(0,t===1?105:85,0),oe()},resetCloth(){He(),L=NaN,z(),w.reset()},stats(){let e=performance.now(),n=Math.min(H,120),r=Float64Array.from(se.subarray(0,n)).sort();for(;ce.length&&ce[0]<e-1e3;)ce.shift();for(;V.length&&V[0]<e-1e3;)V.shift();return{garments:t,uniqueOutfits:o,openings:_,cuffs:w.options.cuffs,sleeves:w.options.sleeves,lodStep:ue[C],nodes:w.packing.nodeTotal,triangles:D.triangles,drawCalls:D.drawCalls,frames:H,fps:V.length,wallMs:je(se),wallP95Ms:n?r[Math.min(n-1,Math.floor(n*.95))]:0,poseMs:je(B.pose),stepMs:je(B.step),drawMs:je(B.draw),solverGpuMs:Se,renderGpuMs:D.gpuMs,simSpeed:ce.length*ae,pinching:!!Y}},debug:{pick:Le,get lastPick(){return Be},get mode(){return X},project(t,n){let r=E[t],i=e.getBoundingClientRect();return J.set(n[0]+r[0],n[1]+r[1],n[2]+r[2]).applyMatrix4(N),[i.left+(J.x+1)/2*i.width,i.top+(1-J.y)/2*i.height]},readInstance:e=>w.readInstance(e),position:e=>E[e]},dispose(){U||(U=!0,fe=!1,cancelAnimationFrame(_e),e.removeEventListener(`pointerdown`,Ue),e.removeEventListener(`pointermove`,We),e.removeEventListener(`pointerup`,Ge),e.removeEventListener(`pointercancel`,Ge),e.removeEventListener(`wheel`,$),e.removeEventListener(`contextmenu`,Ke),a.removeEventListener(`uncapturederror`,ee),D.dispose(),w.dispose())}}}var K=n(),Oe=[1,10,25,50,100],ke=1e3/60;function Ae(){let e=new URLSearchParams(window.location.hash.split(`?`)[1]??``),t=Number(e.get(`n`)),n=t=>e.get(t)===null?void 0:e.get(t)!==`0`;return{n:Number.isInteger(t)&&t>=1&&t<=200?t:25,openings:e.get(`openings`)===`edges`||e.get(`openings`)===`probes`||e.get(`openings`)===`edge-probes`?e.get(`openings`):n(`openings`),cuffs:n(`cuffs`),sleeves:n(`sleeves`),motion:e.get(`motion`)===`arms`?`arms`:void 0,lod:e.get(`lod`)===null?void 0:Number(e.get(`lod`)),samples:e.get(`samples`)===`1`?1:void 0,shadows:n(`shadows`),pacing:e.get(`pacing`)===`unthrottled`?`unthrottled`:void 0,inFlight:e.get(`inflight`)===null?void 0:Number(e.get(`inflight`))}}var q=e=>e===void 0?`—`:e.toFixed(1);function je(){let e=(0,P.useRef)(null),t=(0,P.useRef)(null),[n,r]=(0,P.useState)(Ae),[i,a]=(0,P.useState)({loading:`Starting…`}),[o,s]=(0,P.useState)(null),c=Te();(0,P.useEffect)(()=>{let e=()=>r(Ae());return window.addEventListener(`hashchange`,e),()=>window.removeEventListener(`hashchange`,e)},[]),(0,P.useEffect)(()=>{if(!c||!e.current)return;let r=!0,i,o=new AbortController,l=window.__knitCrowd={ready:!1};a({loading:`Starting…`}),s(null),De(e.current,n.n,{openings:n.openings,cuffs:n.cuffs,sleeves:n.sleeves,motion:n.motion,lod:n.lod,samples:n.samples,shadows:n.shadows,pacing:n.pacing,inFlight:n.inFlight,signal:o.signal,onProgress:e=>{r&&a({loading:e})}}).then(e=>{r?(i=t.current=e,l.crowd=e,l.ready=!0,e.start(),a({})):e.dispose()},e=>{r&&(l.error=String(e?.message??e),a({error:l.error}))});let u=window.setInterval(()=>{i&&s(i.stats())},500);return()=>{r=!1,o.abort(),window.clearInterval(u),i?.dispose(),t.current=null}},[n.n,n.openings,n.cuffs,n.sleeves,n.motion,n.lod,n.samples,n.shadows,n.pacing,n.inFlight,c]);let l=e=>{window.location.hash=`#/knit/crowd?n=${e}`},u=o&&o.solverGpuMs!==void 0&&o.renderGpuMs!==void 0?o.solverGpuMs+o.renderGpuMs:void 0;return(0,K.jsxs)(`div`,{className:`knit-crowd`,children:[c&&(0,K.jsx)(`canvas`,{ref:e,"aria-label":`Dressed bodies; drag a sweater to pinch and pull it, drag elsewhere to orbit`}),(0,K.jsxs)(`aside`,{className:`kc-panel`,children:[(0,K.jsxs)(`header`,{children:[(0,K.jsx)(`a`,{href:`#/knit`,className:`kc-back`,children:`← Atelier`}),(0,K.jsx)(`h1`,{children:`Crowd drape`})]}),(0,K.jsx)(`div`,{className:`kc-counts`,role:`group`,"aria-label":`Number of outfits`,children:Oe.map(e=>(0,K.jsx)(`button`,{"aria-pressed":n.n===e,onClick:()=>l(e),children:e},e))}),!c&&(0,K.jsx)(`p`,{className:`kc-message`,role:`alert`,children:`This view needs WebGPU, which this browser does not provide. Try a current Chrome, Edge or Safari on a device with a supported GPU. The rest of the atelier works without it.`}),i.error&&(0,K.jsxs)(`p`,{className:`kc-message`,role:`alert`,children:[`Could not start the knit world: `,i.error]}),i.loading&&c&&!i.error&&(0,K.jsx)(`p`,{className:`kc-message`,role:`status`,children:i.loading}),o&&!i.loading&&!i.error&&(0,K.jsxs)(`dl`,{className:`kc-readout`,"aria-live":`off`,children:[(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`dt`,{children:`Garments`}),(0,K.jsx)(`dd`,{"data-stat":`garments`,children:o.garments})]}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`dt`,{children:`Frames per second`}),(0,K.jsx)(`dd`,{"data-stat":`fps`,children:o.fps})]}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`dt`,{children:`Wall ms / frame`}),(0,K.jsx)(`dd`,{"data-stat":`wall`,className:o.wallMs>ke?`kc-over`:void 0,children:q(o.wallMs)})]}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`dt`,{children:`GPU ms / frame`}),(0,K.jsx)(`dd`,{"data-stat":`gpu`,children:u===void 0?`not exposed`:`${q(u)} (cloth ${q(o.solverGpuMs)} + draw ${q(o.renderGpuMs)})`})]}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`dt`,{children:`CPU ms / frame`}),(0,K.jsx)(`dd`,{children:q(o.poseMs+o.stepMs+o.drawMs)})]}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`dt`,{children:`Simulation speed`}),(0,K.jsxs)(`dd`,{"data-stat":`speed`,className:o.simSpeed<.97?`kc-over`:void 0,children:[o.simSpeed.toFixed(2),`× real time`]})]})]}),o&&(0,K.jsxs)(`p`,{className:`kc-fine`,children:[o.uniqueOutfits,` distinct sweater-and-body presets`,o.garments>o.uniqueOutfits?`, repeated with their own motion`:``,`. `,o.nodes.toLocaleString(),` cloth nodes, `,Math.round(o.triangles/1e3).toLocaleString(),`k triangles`,o.lodStep>1?` (stitch mesh drawn every ${o.lodStep} stitches)`:``,`. Hems and cuffs are kept off skin and hands `,o.openings===`probes`?`by drawn-stitch probes`:o.openings===`edge-probes`?`at their nodes and by probes on their deepest stitches`:o.openings===`edges`?`at their nodes`:`by nothing`,`; cuff openings `,o.cuffs?`hold their limb`:`are off`,`; sleeves `,o.sleeves?`collide with the torso`:`pass through the torso`,`.`]}),(0,K.jsxs)(`div`,{className:`kc-actions`,children:[(0,K.jsx)(`button`,{onClick:()=>t.current?.resetCloth(),disabled:!o,children:`Reset cloth`}),(0,K.jsx)(`button`,{onClick:()=>t.current?.resetView(),disabled:!o,children:`Reset view`})]}),(0,K.jsx)(`p`,{className:`kc-fine`,children:`Drag a sweater to pinch and pull it. Drag the floor or background to orbit, shift-drag or right-drag to pan, scroll to zoom.`}),(0,K.jsxs)(`details`,{className:`kc-fine`,children:[(0,K.jsx)(`summary`,{children:`What is simplified here`}),(0,K.jsxs)(`ul`,{children:[(0,K.jsx)(`li`,{children:`Sleeves collide with the side of the torso at the cloth's nodes, not at every stitch, and not with each other. Above 25 garments hems and cuffs are kept off skin and hands at their nodes only, so a few stitches of a wide cuff can still dip into a moving hand.`}),(0,K.jsx)(`li`,{children:`A pinch holds a small patch of cloth and follows the pointer until the fabric is taut; then the pointer leads. After release the pinched point returns to within about 1 cm, but a fold elsewhere on the garment, usually down the back, can stay up to 4 cm from where it was for a few seconds.`}),(0,K.jsx)(`li`,{children:`Stitches are drawn from the cloth nodes without the studio view’s per-stitch skin fit, and with a simpler knit shader.`})]})]})]})]})}export{Oe as CROWD_COUNTS,je as default};