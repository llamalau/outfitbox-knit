import{B as e,Y as t,q as n}from"./chart-pGgiqH4v.js";import"./profiles-DcV11-DV.js";import{$ as r,Ct as i,H as a,Ji as o,Sa as s,Tr as c,U as l,Un as u,Xn as d,Xt as f,Za as p,_r as m,br as h,di as g,er as _,go as v,ho as y,kr as b,mo as x,n as S,na as C,oo as w,pa as T,r as E,tt as D,ua as O,ui as k,wt as A,yr as j,zt as M}from"./mhrBody-CI92RUU7.js";import{a as N,g as ee,h as P,i as te,m as F,o as I,p as ne,v as re}from"./mhrIdlePose-DSFAtg1O.js";import{o as ie,t as ae}from"./panelMapping-X3arvKrz.js";import{n as oe,r as se,t as ce}from"./knitout-DtIwh-0B.js";var le=.7,L=.185,R=.25,ue=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function de(e){let t=e.pts.length/2-1,n=[0];for(let r=0;r<t;r++)n.push(n[r]+Math.hypot(e.pts[2*r+2]-e.pts[2*r],e.pts[2*r+3]-e.pts[2*r+1]));let r=1/0,i=1/0,a=-1/0,o=-1/0;for(let n=0;n<=t;n++)r=Math.min(r,e.pts[2*n]),a=Math.max(a,e.pts[2*n]),i=Math.min(i,e.pts[2*n+1]),o=Math.max(o,e.pts[2*n+1]);return{p:e,n:t,cum:n,total:n[t],bx0:r-e.r,bx1:a+e.r,by0:i-e.r,by1:o+e.r}}function fe(e,t,n){let{p:r,n:i,cum:a,total:o}=e,s=1/0,c=0,l=0,u=0;for(let e=0;e<i;e++){let i=r.pts[2*e],d=r.pts[2*e+1],f=r.pts[2*e+2]-i,p=r.pts[2*e+3]-d,m=f*f+p*p,h=Math.min(1,Math.max(0,((t-i)*f+(n-d)*p)/m)),g=t-(i+f*h),_=n-(d+p*h),v=g*g+_*_;if(v<s){s=v;let t=Math.sqrt(m);l=a[e]+h*t,c=l/o,u=(f*_-p*g)/t}}let d=r.r*r.r;if(s>=d)return 0;let f=Math.sqrt(1-s/d),p=r.hs*r.r*f*(r.lo+(1-r.lo)*ue(r.a,r.b,c));return r.dip&&(p*=1-r.dip*ue(.7,.98,c)),r.striate>0&&(p*=1+r.striate*Math.sin(6.2831853*(l/.06+u/r.r*.35))*f),p}function pe(e,t,n,r,i=14){let a=[];for(let o=0;o<=i;o++){let s=o/i,c=2*s-1;a.push(e+(t-e)*s,n+(r-n)*(1-c*c))}return a}function me(e){let t=le;if(e===0){let e=e=>{let n=[.24,.2,.235,.32,.428,.485],r=[.8899999999999999,.6649999999999999,t*.63,t*.33,t*.085,-.02];return{pts:n.flatMap((t,n)=>[e?1-t:t,r[n]+(e?.018:0)]),r:L,dip:.48,hs:.96,lo:.45,a:.03,b:.85,striate:.025}};return[e(!1),e(!0)]}if(e===1)return[{pts:pe(.1,.9,.44,.545),r:.145,hs:1,lo:1,a:0,b:1,striate:0},{pts:pe(-.42,.42,.31,.2),r:.095,hs:.8,lo:1,a:0,b:1,striate:0}];let n=(e,t)=>({pts:[e,.82,t,.09],r:.235,hs:1.12,lo:.4,a:.1,b:.8,striate:.08});return[n(.2,.44),n(.8,.56),{pts:pe(-.04,1.04,.6,.67),r:.1,hs:1.45,lo:1,a:0,b:1,striate:0}]}function he(e,t,n,r,i){let a=2*n+1;for(let r=0;r<t;r++)for(let o=0;o<t;o++){let s=0;for(let i=-n;i<=n;i++)s+=e[r*t+(o+i+t)%t];i[r*t+o]=s/a}for(let e=0;e<t;e++)for(let o=0;o<t;o++){let s=0;for(let r=-n;r<=n;r++)s+=i[(e+r+t)%t*t+o];r[e*t+o]=s/a}}function ge(e=128){let t=performance.now(),n=le,r=e*e,i=new Uint8Array(3*r*4),a=new Uint8Array(i.length),o=new Float32Array(3*r),s=[],c=[],l=new Float32Array(r),u=new Float32Array(r),d=new Float32Array(r),f=new Float32Array(r);for(let t=0;t<3;t++){let p=me(t).map(de);for(let i=0;i<e;i++){let o=(i+.5)/e*n;for(let s=0;s<e;s++){let c=(s+.5)/e,u=0,d=0,f=0;for(let e of p)for(let t=-1;t<=1;t++){let r=o-t*n;if(!(r<e.by0||r>e.by1))for(let n=-1;n<=1;n++){let i=c-n;if(i<e.bx0||i>e.bx1)continue;let a=fe(e,i,r);a>u&&(u=a,d=n,f=t)}}let m=i*e+s;if(l[m]=u,d||f){let e=f<0?0:f>0?1:d<0?2:3;a[(t*r+m)*4+e]=255}}}for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=0;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++)r+=l[(t+i+e)%e*e+(n+a+e)%e]*(a?1:2)*(i?1:2);u[t*e+n]=r/16}he(u,e,Math.round(e*.09),d,f);let m=1/e,h=n/e,g=0,_=0,v=t*r;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*e+n,a=(u[t*e+(n+1)%e]-u[t*e+(n-1+e)%e])/(2*m),s=(u[(t+1)%e*e+n]-u[(t-1+e)%e*e+n])/(2*h),c=1/Math.sqrt(a*a+s*s+1),l=Math.min(1,Math.max(.15,1-Math.max(0,d[r]-u[r])*8-(u[r]<.02?.3:0)));g+=l,_+=1-c*c,o[v+r]=u[r];let f=(v+r)*4;i[f]=Math.round((-a*c*.5+.5)*255),i[f+1]=Math.round((-s*c*.5+.5)*255),i[f+2]=Math.round(Math.min(1,u[r]/R)*255),i[f+3]=Math.round(l*255)}s.push(g/r),c.push(_/r)}return{size:e,layers:3,data:i,overlap:a,height:o,cavityMean:s,normalPower:c,ms:performance.now()-t}}var _e;function ve(){return _e??=ge()}var ye=new Map,be=Float32Array.from({length:256},(e,t)=>{let n=t/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}),xe=Uint8Array.from({length:4097},(e,t)=>{let n=t/4096;return Math.round(255*(n<=.0031308?12.92*n:1.055*n**(1/2.4)-.055))});function Se(e){let t=ye.get(e);if(t)return t;let{size:n,layers:r,overlap:i}=ve(),a=new Float32Array(r*e*e*4),o=e/n,s=o*o/255;for(let t=0;t<r;t++)for(let r=0;r<n;r++)for(let c=0;c<n;c++){let l=4*((t*e+Math.floor(r*o))*e+Math.floor(c*o)),u=4*((t*n+r)*n+c);for(let e=0;e<4;e++)a[l+e]+=i[u+e]*s}return ye.set(e,a),a}function Ce(e){let{width:t,height:n,data:r}=e,i=!1;for(let e=4;e<r.length&&!i;e+=4)i=r[e]!==r[0]||r[e+1]!==r[1]||r[e+2]!==r[2];if(!i)return;let a=Math.max(t,n),o=a<=512?4:a<=1024?2:1,s=Se(o),c=t*o,l=n*o,u=new Uint8Array(c*l*4*2),d=new Uint32Array(u.buffer),f=new Map,p=new Uint32Array(t*n),m=[],h=[];for(let e=0;e<p.length;e++){let t=4*e,n=r[t],i=r[t+1],a=r[t+2],o=n<<16|i<<8|a,s=f.get(o);s===void 0&&(s=f.size,f.set(o,s),m.push([n,i,a]),h.push([be[n],be[i],be[a]])),p[e]=s}let g=new Map,_=new Uint32Array(4);for(let e=0;e<n;e++)for(let i=0;i<t;i++){let a=e*t+i,u=p[a];_[0]=e?p[a-t]:u,_[1]=e+1<n?p[a+t]:u,_[2]=i?p[a-1]:u,_[3]=i+1<t?p[a+1]:u;let v=Math.max(1,Math.min(3,r[4*a+3])),y=v*f.size+u;if(f.size<=1024)for(let e of _)y=y*f.size+e;else y=[v,u,..._].join(`,`);let b=g.get(y);if(!b){let e=new Uint8Array(2*o*o*4);b=new Uint32Array(e.buffer);let t=_.every(e=>e===u);for(let n=0;n<2;n++){let r=n&&v<3?3-v:v;for(let i=0;i<o;i++)for(let a=0;a<o;a++){let c=4*((n*o+i)*o+a),l=4*(((r-1)*o+i)*o+(n?o-1-a:a));for(let r=0;r<3;r++){let i=h[u][r],a=i;for(let e=0;e<4;e++){let t=_[n&&e>=2?5-e:e];a+=s[l+e]*(h[t][r]-i)}e[c+r]=t?m[u][r]:xe[Math.max(0,Math.min(4096,Math.round(4096*a)))]}e[c+3]=255}}g.size<1024&&g.set(y,b)}for(let t=0;t<2;t++)for(let n=0;n<o;n++){let r=(t*l+e*o+n)*c+i*o,a=(t*o+n)*o;for(let e=0;e<o;e++)d[r+e]=b[a+e]}}return{data:u,width:c,height:l}}var we={k:1,p:2,t:3};function Te(e){let t=e.trim().replace(/^#/,``);t.length===3&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]);let n=parseInt(t.slice(0,6),16);return t.length<6||Number.isNaN(n)?[128,128,128]:[n>>16&255,n>>8&255,n&255]}function z(e,t){let n=e.width,r=e.rows.length,i=new Uint8Array(n*r*4),a=new Uint8Array(Math.max(1,t.length)*3);t.length===0&&a.fill(128),t.forEach((e,t)=>a.set(Te(e),t*3));let o=Math.max(1,t.length),s=new Int32Array(n);for(let t=0;t<r;t++){let r=e.rows[t],c=r.ops,l=r.colors,u=t*n*4,d=!1;for(let e=0;e<n;e++){let t=c[e];if(t==null)continue;d=!0;let n=l[e]??0;(n<0||n>=o)&&(n=0);let r=u+e*4;i[r]=a[n*3],i[r+1]=a[n*3+1],i[r+2]=a[n*3+2],i[r+3]=we[t]??1}if(!d){for(let e=0;e<n;e++){let t=u+e*4;i[t]=a[0],i[t+1]=a[1],i[t+2]=a[2]}continue}let f=-1;for(let e=0;e<n;e++)c[e]!=null&&(f=e),s[e]=f;let p=-1;for(let e=n-1;e>=0;e--){if(c[e]!=null&&(p=e),c[e]!=null)continue;let t=s[e],n=t<0?p:p<0||e-t<=p-e?t:p,r=u+e*4,a=u+n*4;i[r]=i[a],i[r+1]=i[a+1],i[r+2]=i[a+2]}}return{width:n,height:r,data:i}}var Ee={k:1,p:2,t:3},B=new WeakMap,V=new Map;function De(e,t){let n=e.charts.find(e=>e.panel===t);if(!n)throw Error(`Missing instruction chart for `+t);let r=oe(e,void 0,!1,[]),i=t===`front`||t===`back`?t:void 0,a=!!e.design.assembly&&e.diagnostics.some(e=>e.level===`error`),o=JSON.stringify([r.id,r.needleLayout,e.design.palette.length,e.design.shoulder,!!e.design.assembly,a,i&&e.design.panelSeams?.[i],i&&e.design.pairedSeams?.[i],e.schematics.find(e=>e.id===t)?.joins.some(e=>e.edge===`top`)]),s=B.get(n);if(s?.target===o)return s.panel;let c=n.rows.map(e=>{let t=new Uint8Array(n.width);for(let[n,r]of e.spans)for(let i=n;i<r;i++)t[i]=Ee[e.ops[i]]+4*e.colors[i];return e.role+e.spans.join(`;`)+`/`+String.fromCharCode(...t)}),l=JSON.stringify([o,t,n.width,n.stitchesPer10cm,n.rowsPer10cm,n.trimGauge,n.trimStitch,c]),u=V.get(l);return u||(u=d(),V.set(l,u),V.size>16&&V.delete(V.keys().next().value)),B.set(n,{target:o,panel:u}),u;function d(){let{width:t,rows:i,trimGauge:o,stitchesPer10cm:s,rowsPer10cm:c}=n,l=i.length,u=t*l,d=new Float64Array(l),f=new Float64Array(l),p=0;for(let e=0;e<l;e++){let t=o&&e<o.rows,n=10/(t?o.rowsPer10cm:c);d[e]=p+n/2,f[e]=10/(t?o.stitchesPer10cm:s),p+=n}let m=new Uint8Array(u),h=new Uint8Array(u),g=new Uint16Array(u),_=new Uint8Array(u),v=new Int16Array(u),y=new Int16Array(u),b={f:new Map,b:new Map},x=new Map,S=0,C=0,w={cut(e){x.delete(e)},drop(e,t){b[e].delete(t)},transfer(e,t,n,r){let i=b[e].get(t);if(!i)return;let a=b[n].get(r);b[n].set(r,a?[...new Set([...a,...i])]:i),b[e].delete(t)},form(e,n,r,i,a,o,s){let c=b[n].get(r)??[];if(e===`split`&&a!==void 0&&b[n===`f`?`b`:`f`].set(a,c),s===void 0){x.delete(i);return}s+=S,o+=C;let l=o*t+s,u=x.get(i);if(u!==void 0&&Math.floor(u/t)===o&&(y[l]=u%t-s),x.set(i,l),m[l]=e===`tuck`?3:n===`f`?1:2,h[l]=i,g[l]=1,_[l]=Math.min(255,c.length),c.length){let e=c[0],n=-1;if(c.length>1)for(let r of c){let i=Math.floor(r/t),a=(r%t-s)*(f[o]+f[i])/2,c=d[o]-d[i],l=a*a+c*c;l>n&&(e=r,n=l)}v[l]=e%t-s,g[l]=o-Math.floor(e/t)}b[n].set(r,e===`tuck`?[...c,l]:[l])}},T=[],E=a?[]:se(e,n,r,!1,T);for(let t of E)b.f.clear(),b.b.clear(),x.clear(),S=t.part?.columns[0]??0,C=t.part?.firstRow??0,T.push(...ce(t.chart,r,{palette:e.design.palette,linkTop:t.linkTop},w));let D=E.length&&!T.some(e=>e.level===`error`)?`machine`:`chart`;D===`chart`&&(m.fill(0),h.fill(0),g.fill(0),_.fill(0),v.fill(0),y.fill(0),i.forEach((e,n)=>{for(let[r,i]of e.spans)for(let a=r;a<i;a++){let r=n*t+a;m[r]=Ee[e.ops[a]],h[r]=e.colors[a],g[r]=1}}));let O=2166136261;for(let e=0;e<u;e++)O=Math.imul(O^(m[e]|_[e]<<3|g[e]<<11),16777619),O=Math.imul(O^v[e]+4096*Math.abs(y[e]),16777619);return{width:t,height:l,op:m,color:h,parentDx:v,previousDx:y,parents:_,heldRows:g,source:D,signature:[D,t,l,n.stitchesPer10cm,n.rowsPer10cm,JSON.stringify(n.trimGauge),O>>>0].join(`/`)}}}function H(e,t,n,r,i,a){let o=0,s=1;for(let e=0;e<2;e++){let t=e?r:n,c=e?a:i;if(c){let e=(-.25-t)/c,n=(1.25-t)/c;o=Math.max(o,Math.min(e,n)),s=Math.min(s,Math.max(e,n))}else if(t<-.25||t>1.25)return!1}if(s<=o)return!1;let c=e=>Math.round((e+.25)*170);return e[t]=c(n+o*i),e[t+1]=c(r+o*a),e[t+2]=c(n+s*i),e[t+3]=c(r+s*a),!0}function Oe(e,t){let{width:n,height:r,op:i,color:a,parentDx:o,heldRows:s,previousDx:c}=e,l=n*r,u=new Uint8Array(l*4),d=new Float32Array(r*4),f=[128,128,128],p=t.map(Te),m;for(let t=0;t<r;t++){let r=t*n,h=-1,g=-1,_=-1,v=-1,y=(e,t,n)=>{for(let i=e;i<t;i++)u.set(n,4*(r+i))};for(let d=0;d<n;d++){let b=r+d;if(!i[b])continue;let x=p[a[b]]??p[0]??f;if(g<0)h=d,y(0,d,x);else if(d>g+1){_=g+1,v=d;let e=Math.floor((d+g)/2)+1;y(g+1,e,p[a[r+g]]??p[0]??f),y(e,d,x)}g=d;let S=b*4;u[S]=x[0],u[S+1]=x[1],u[S+2]=x[2],u[S+3]=i[b];let C=c[b];if(Math.abs(C)>1&&d+C>=0&&d+C<n){let t=d+C,n=Math.min(d,t),o=Math.max(d,t);if(e.source===`machine`&&i[r+t]&&a[r+t]===a[b]){let e=!0;for(let t=n+1;t<o&&e;t++)e=!!i[r+t];if(e){m??=new Uint8Array(l*8);for(let e=n+1;e<o;e++){let t=(e-n)/(o-n);m[4*(r+e)+1]=a[b]+1,m[4*(r+e)+2]=Math.round(1020*t*(1-t))}}}}let w=s[b],T=o[b];if(e.source!==`machine`||!e.parents[b]||!T&&w<=1||w<1||t<w)continue;let E=b-w*n+T;if(d+T<0||d+T>=n||!i[E])continue;m??=new Uint8Array(l*8);let D=d+T+.5,O=t-w+.68,k=-T,A=w;for(let e=t-w;e<=t;e++){let t=D+k*Math.max(0,Math.min(1,(e-.25-O)/A)),r=D+k*Math.max(0,Math.min(1,(e+1.25-O)/A)),o=Math.max(0,Math.floor(Math.min(t,r)-.25)),s=Math.min(n-1,Math.floor(Math.max(t,r)+.25));for(let t=o;t<=s;t++){let r=(e*n+t)*4;i[e*n+t]&&H(m,l*4+r,D-t,O-e,k,A)&&(m[r]=a[E]+1)}}}if(g<0){y(0,n,p[0]??f);continue}y(g+1,n,p[a[r+g]]??p[0]??f);let b=(h+g+1)/2;d.set([h,_<0?b:_,v<0?b:v,g+1],t*4)}return{map:{width:n,height:r,data:u},rows:d,links:m,source:e.source,signature:e.signature}}var U=[],ke=Array.from({length:3},(e,t)=>me(t).map(e=>{let t=U.length,n=[0];for(let t=2;t<e.pts.length;t+=2)n.push(n.at(-1)+Math.hypot(e.pts[t]-e.pts[t-2],e.pts[t+1]-e.pts[t-1]));let r=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};for(let t=0;t<n.length;t++){if(n.length===15&&t%2)continue;let i=n[t]/n.at(-1),a=e.hs*(e.lo+(1-e.lo)*r((i-e.a)/(e.b-e.a)))*(1-(e.dip??0)*r((i-.7)/.28)),o=[e.pts[2*t],e.pts[2*t+1]/le,a];U.push(`vec3(`+o.map(e=>e.toFixed(6)).join(`,`)+`)`)}return[t,U.length-1]})),W=`
const vec3 kPath[${U.length}] = vec3[${U.length}](${U.join(`,`)});
struct KnitStrand {
  vec2 normal;
  vec2 owner;
  float height;
  float coverage;
};

// Convert (needles, courses) to centimetres in an orthonormal fabric frame.
// Retains shear as well as stretch. The fallback covers degenerate UV triangles.
mat2 kStitchMetric(vec2 dx, vec2 dy, vec3 screenX, vec3 screenY, vec2 pitch, out vec3 courseDir, out vec3 waleDir) {
  courseDir = vec3(0.0);
  waleDir = vec3(0.0);
  float det = dx.x*dy.y - dy.x*dx.y;
  if (abs(det) > 1e-12) {
    vec3 course = (screenX*dy.y - screenY*dx.y) / det;
    vec3 wale = (screenY*dx.x - screenX*dy.x) / det;
    float width = length(course);
    float area = length(cross(course, wale));
    if (width > .00001 && area > .0000001) {
      courseDir = course/width;
      waleDir = wale;
      return mat2(width, 0.0, dot(course, wale)/width, area/width);
    }
  }
  return mat2(pitch.x, 0.0, 0.0, pitch.y);
}

// Find the closest point on this strand in the deformed metric. Each segment is
// tiled before projection so neighbouring loops retain their owning needle.
void kYarnPath(int first, int last, vec2 cell, mat2 cm, vec2 px, vec2 py, inout KnitStrand strand) {
  float best = 1e18;
  vec2 radial = vec2(0.0), owner = vec2(0.0);
  float elevation = 0.0;
  for (int i = first; i < last; ++i) {
    vec3 a = kPath[i], b = kPath[i+1];
    vec2 tile = floor(cell - .5*(a.xy+b.xy) + .5);
    vec2 axis = cm*(b.xy-a.xy), delta = cm*(cell-tile-a.xy);
    float t = clamp(dot(delta,axis)/max(1e-12,dot(axis,axis)), 0.0, 1.0);
    vec2 offset = delta - t*axis;
    float squared = dot(offset,offset);
    if (squared < best) {
      best = squared;
      radial = offset;
      elevation = mix(a.z,b.z,t);
      owner = tile;
    }
  }
  float distanceCm = sqrt(best);
  vec2 side = radial / max(distanceCm, .000001);
  float halfPixel = max(.00001, .5*(abs(dot(side,px))+abs(dot(side,py))));
  float radius = uKnitRadiusCm;
  float coverage = clamp((radius + halfPixel - distanceCm)/(2.0*halfPixel), 0.0, min(1.0,radius/halfPixel));
  // Average the transverse normal over the portion of the tube inside this
  // pixel. A subpixel yarn contributes partial relief without a hard bright rim.
  vec2 ends = clamp((distanceCm+vec2(-halfPixel,halfPixel))/radius,-1.0,1.0);
  float rim = .5*(ends.x+ends.y);
  float meanSquared = (dot(ends,ends)+ends.x*ends.y)/3.0;
  float height = sqrt(max(0.0,1.0-meanSquared))*elevation*coverage;
  if (height > strand.height) {
    strand.normal = side*rim*coverage;
    strand.owner = owner;
    strand.height = height;
    strand.coverage = coverage;
  }
}

KnitStrand kLoopSection(int op, vec2 cell, mat2 cm, vec2 px, vec2 py) {
  KnitStrand result = KnitStrand(vec2(0.0),vec2(0.0),0.0,0.0);
  ${ke.map((e,t)=>(t?`else `:``)+`if (op == `+(t+1)+`) {
`+e.map(([e,t])=>`    kYarnPath(`+e+`,`+t+`,cell,cm,px,py,result);`).join(`
`)+`
  }`).join(` `)}
  return result;
}
`,Ae=`
uniform highp sampler2D uKnitRows;
uniform bool uKnitMapped;
uniform float uKnitTrimRows;
varying float vKnitCourse;
vec2 knitCoord(vec2 paper, vec2 size) {
  vec2 st = paper * size;
  if (!uKnitMapped) return st;
  vec4 edges = texelFetch(uKnitRows, ivec2(0, clamp(int(st.y), 0, int(size.y)-1)), 0);
  bool left = vKnitCourse < 0.5;
  vec2 span = left ? edges.xy : edges.zw;
  float t = clamp(left ? 2.0 * vKnitCourse : 2.0 * vKnitCourse - 1.0, 0.0, 1.0);
  float edge = min(t, 1.0-t) * (span.y-span.x);
  float metric = st.y < uKnitTrimRows ? 0.0 : smoothstep(0.0,3.0,edge);
  st.x = clamp(mix(mix(span.x,span.y,t),st.x,metric), span.x+0.0001, span.y-0.0001);
  return st;
}
`,je=`
#include <uv_pars_vertex>
attribute float knitCourse;
varying float vKnitUnit;
varying float vKnitCourse;
varying vec2 vKnitUv;
`,Me=`
#include <uv_vertex>
vKnitUv = uv;
vKnitUnit = length(modelViewMatrix[0].xyz);
vKnitCourse = knitCourse;
`,Ne=`
#include <uv_pars_fragment>
${Ae}
varying float vKnitUnit;
uniform sampler2D uKnitStitch;
#ifdef KNIT_INSTRUCTIONS
uniform highp sampler2DArray uKnitLinks;
uniform bool uKnitHasLinks;
uniform vec3 uKnitPalette[4];
#endif
uniform vec4 uKnitPitchCm;
uniform float uKnitRadiusCm;
${W}
uniform highp sampler2DArray uKnitCells;
uniform highp sampler2DArray uKnitDye;
uniform vec3 uKnitNormalPower;
uniform vec2 uKnitChart;
uniform vec4 uKnitYarn;
uniform vec4 uKnitTune;
uniform vec3 uKnitCavMean;
uniform bool uKnitColorwork;
uniform vec2 uKnitSeamColumns;
varying vec2 vKnitUv;

vec3 kHash3(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yzz) * p3.zyx);
}
float kVNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(kHash3(i).x, kHash3(i + vec2(1, 0)).x, f.x), mix(kHash3(i + vec2(0, 1)).x, kHash3(i + vec2(1, 1)).x, f.x), f.y);
}
// A loose staple on the yarn surface, about one stitch long. Analytic coverage
// keeps a subpixel fibre quiet in a body view and distinct under the macro light.
float kFilament(vec2 st, float footprint, float seed) {
  vec2 grid = st + vec2(seed, seed * 0.71);
  vec3 h = kHash3(floor(grid) + seed);
  vec2 p = fract(grid) - 0.5 - 0.12 * (h.yz - 0.5);
  float a = h.x * 6.283, c = cos(a), s = sin(a);
  vec2 q = vec2(c*p.x+s*p.y, -s*p.x+c*p.y);
  float len = 0.20 + 0.23*h.z;
  float taper = 1.0 - smoothstep(0.45*len, len, abs(q.x));
  float d = abs(q.y - 0.07*sin(6.5*q.x+5.0*h.y) - 0.07*(h.z-0.5));
  float width = (0.007+0.012*h.y)*taper;
  return taper * (1.0 - smoothstep(max(0.0,width-footprint),width+footprint,d)) * width / (width+0.45*footprint);
}
vec4 kFetch(ivec2 c, ivec2 sz) { return texelFetch(uKnitStitch, clamp(c, ivec2(0), sz - 1), 0); }
int kOpOf(float a, bool rev) {
  int o = int(a * 255.0 + 0.5);
  if (o < 1 || o > 3) o = 1;
  if (rev) { if (o == 1) o = 2; else if (o == 2) o = 1; }
  return o;
}
float kLvl(int o) { return o == 2 ? -1.0 : 1.0; }
// smooth relief across the cell edges: neighbours' levels blend over +-0.25 stitch around each edge
float kRel(float x, float a, float b, float c) {
  float l = mix(a, b, smoothstep(-0.4, 0.4, x));
  float r = mix(b, c, smoothstep(0.6, 1.4, x));
  return x < 0.5 ? l : r;
}
`,Pe=`
float kFuzz = uKnitYarn.x;
vec2 kSt = knitCoord(vKnitUv, uKnitChart);
vec2 kDx = dFdx(kSt), kDy = dFdy(kSt);
vec2 kFw = abs(kDx) + abs(kDy);
float kPps = 1.0 / max(max(kFw.x, kFw.y), 1e-5);          // pixels per stitch
float kDetail = smoothstep(0.7, 3.5, kPps);               // per-stitch micro detail
float kRibX = smoothstep(0.8, 3.3, 1.0 / max(kFw.x, 1e-5));  // column relief (rib period >= 2 stitches)
float kRibY = smoothstep(1.1, 3.8, 1.0 / max(kFw.y, 1e-5));  // row relief (garter / seed)
ivec2 kSz = textureSize(uKnitStitch, 0);
vec2 kFl = floor(kSt);
ivec2 kCell = clamp(ivec2(kFl), ivec2(0), kSz - 1);
vec2 kF = kSt - kFl;
bool kBack = !gl_FrontFacing;
bool kRev = (uKnitYarn.z > 0.5) != kBack;
vec4 kTC = kFetch(kCell, kSz);
vec4 kTL = kFetch(kCell + ivec2(-1, 0), kSz);
vec4 kTR = kFetch(kCell + ivec2(1, 0), kSz);
vec4 kTD = kFetch(kCell + ivec2(0, -1), kSz);
vec4 kTU = kFetch(kCell + ivec2(0, 1), kSz);
float kLodK = mix(max(mix(0.65, 1.3, kFuzz), 1.05), mix(0.65, 1.3, kFuzz), smoothstep(6.0, 24.0, kPps)); // blur more when minified
vec2 kGx = kDx * kLodK;
vec2 kGy = kDy * kLodK;
if (kRev) { kF.x = 1.0 - kF.x; vec4 kT = kTL; kTL = kTR; kTR = kT; kGx.x = -kGx.x; kGy.x = -kGy.x; }
int kOpC = kOpOf(kTC.a, kRev);
float lC = kLvl(kOpC), lL = kLvl(kOpOf(kTL.a, kRev)), lR = kLvl(kOpOf(kTR.a, kRev));
float lD = kLvl(kOpOf(kTD.a, kRev)), lU = kLvl(kOpOf(kTU.a, kRev));
vec3 kH = kHash3(vec2(kCell) + (kRev ? 17.0 : 0.0));

// per-stitch micro shape from the atlas (cell content jittered a little so no two stitches are identical)
vec2 kWarp = (vec2(kVNoise(kSt * 0.55 + 3.7), kVNoise(kSt * 0.55 + 11.3)) - 0.5) * (0.10 + 0.12 * kFuzz);
vec4 kS = textureGrad(uKnitCells, vec3(kF + kWarp * kDetail, float(kOpC - 1)), kGx, kGy);

// Fit the loop axes with the garment. Measure their cross-sections on the
// deformed surface, in centimetres, including the different pitch of a trim.
vec3 kCourseDir, kWaleDir;
vec2 kPitch = kSt.y < uKnitTrimRows ? uKnitPitchCm.zw : uKnitPitchCm.xy;
// The tiny irregularity of each loop displaces its centreline too. Include its
// gradient when converting a distance across that line back to centimetres.
vec2 kMirror = vec2(kRev ? -1.0 : 1.0,1.0);
vec2 kPathDx = kDx + kMirror*dFdx(kWarp)*kDetail;
vec2 kPathDy = kDy + kMirror*dFdy(kWarp)*kDetail;
vec3 kScreenX = dFdx(-vViewPosition)/vKnitUnit, kScreenY = dFdy(-vViewPosition)/vKnitUnit;
mat2 kCm = kStitchMetric(kPathDx,kPathDy,kScreenX,kScreenY,kPitch,kCourseDir,kWaleDir);
vec2 kPx = kCm*kPathDx, kPy = kCm*kPathDy;
float kResolved = smoothstep(1.8,4.5,kPps);
KnitStrand kStrand = KnitStrand(vec2(0.0),vec2(0.0),0.0,0.0);
if (kResolved > 0.0) {
  mat2 oriented = kCm;
  if (kRev) oriented[1].x *= -1.0;
  kStrand = kLoopSection(kOpC,kF+kWarp*kDetail,oriented,kPx*kMirror,kPy*kMirror);
  vec4 surface = vec4(.5+.5*kStrand.normal, kStrand.height, mix(.72,1.0,kStrand.coverage));
  kS = mix(kS,surface,kResolved);
}

// rib / garter / seed relief: knit stands proud, purl recedes
float kRelX = kRel(kF.x, lL, lC, lR);
float kDRelX = (kRel(kF.x + 0.03, lL, lC, lR) - kRel(kF.x - 0.03, lL, lC, lR)) / 0.06;
float kRelY = kRel(kF.y, lD, lC, lU);
float kDRelY = (kRel(kF.y + 0.03, lD, lC, lU) - kRel(kF.y - 0.03, lD, lC, lU)) / 0.06;
float kValley = max(kRibX * clamp((max(lL, max(lC, lR)) - kRelX) * 0.5, 0.0, 1.0), kRibY * 0.5 * clamp((max(lD, max(lC, lU)) - kRelY) * 0.5, 0.0, 1.0));

vec2 kNxy = kS.xy * 2.0 - 1.0;
float kStr = uKnitTune.x * (1.0 - 0.45 * kFuzz) * kDetail;
vec2 kTilt = kNxy * kStr + (kH.zx - 0.5) * 0.05 * kDetail;
kTilt -= vec2(uKnitTune.y * kDRelX * kRibX, uKnitTune.z * kDRelY / 0.7 * kRibY);
// The stitch map stores discrete needle instructions. Dye covers actual loops,
// including strands borrowed from neighbouring courses. Filter the joined
// dye field continuously, so a pixel spanning two colours receives both.
vec3 kCol = kTC.rgb;
if (uKnitColorwork) {
  kCol = textureGrad(uKnitDye, vec3(kSt / uKnitChart, kRev ? 1.0 : 0.0),
                     kDx / uKnitChart, kDy / uKnitChart).rgb;
  float macro = smoothstep(4.0, 12.0, kPps);
  if (macro > 0.0) {
    // A resolved crossing takes the dye of its uppermost strand, possibly on
    // an adjacent needle. Keep the filtered dye at a subpixel cell boundary.
    vec2 inside = smoothstep(vec2(0.0), max(vec2(.0001), .5*kFw), min(kF, 1.0-kF));
    ivec2 owner = ivec2(kStrand.owner) * ivec2(kRev ? -1 : 1,1);
    vec3 dye = kFetch(kCell+owner,kSz).rgb;
    // Close up the strand's own dye runs on across the boundary; the filtered one would draw a line there.
    kCol = mix(kCol, dye, macro * max(min(inside.x, inside.y), smoothstep(10.0, 18.0, kPps)));
  }
}
#ifdef KNIT_INSTRUCTIONS
// A displaced or held parent pulls a leg of real yarn across chart cells. Evaluate
// its clipped centreline only where the yarn can be resolved. The reverse face
// also shows the carrier strands between separated needles in the same pass.
if (uKnitHasLinks && kPps > 1.5) {
  ivec3 yarn = ivec3(texelFetch(uKnitLinks, ivec3(kCell, 0), 0).rgb * 255.0 + .5);
  vec2 cellPoint = kSt - kFl;
  vec3 linkCourse, linkWale;
  mat2 linkCm = kStitchMetric(kDx,kDy,kScreenX,kScreenY,kPitch,linkCourse,linkWale);
  vec2 side = vec2(0.0, 1.0);
  float signedDistance = 0.0, along = 0.0;
  int yarnId = 0;
  if (kRev && yarn.g > 0) {
    // The float sags toward the centre of the unworked needles. Neighbouring
    // centres supply a continuous arc across the chart's discrete cells.
    int neighbourCol = clamp(kCell.x + (cellPoint.x < .5 ? -1 : 1), 0, kSz.x - 1);
    vec2 next = texelFetch(uKnitLinks, ivec3(neighbourCol, kCell.y, 0), 0).gb;
    float neighbourSag = int(next.x * 255.0 + .5) == yarn.g ? next.y : 0.0;
    float sag = mix(float(yarn.b)/255.0, neighbourSag, abs(cellPoint.x - .5));
    float slope = -.17 * (neighbourSag - float(yarn.b)/255.0) * sign(cellPoint.x-.5);
    vec2 tangent = normalize(linkCm*vec2(1.0,slope));
    side = vec2(-tangent.y,tangent.x);
    signedDistance = dot(linkCm*vec2(0.0,cellPoint.y - (.58 - .17*sag)),side);
    along = kSt.x;
    yarnId = yarn.g;
  } else if (yarn.r > 0) {
    vec4 ends = texelFetch(uKnitLinks, ivec3(kCell, 1), 0) * 1.5 - .25;
    vec2 start = linkCm*ends.xy;
    vec2 axis = linkCm*(ends.zw - ends.xy);
    float len = max(length(axis), .0001);
    axis /= len;
    side = vec2(-axis.y, axis.x);
    vec2 delta = linkCm*cellPoint - start;
    float t = dot(delta, axis);
    signedDistance = dot(delta, side);
    float beyond = max(max(-t, t-len), 0.0);
    signedDistance = (signedDistance < 0.0 ? -1.0 : 1.0) * length(vec2(signedDistance, beyond));
    along = dot(linkCm*cellPoint, axis)/uKnitRadiusCm;
    yarnId = yarn.r;
  }
  if (yarnId > 0) {
    float radius = uKnitRadiusCm;
    float halfPixel = max(.00001,.5*(abs(dot(side,kPx))+abs(dot(side,kPy))));
    float coverage = (1.0 - smoothstep(radius-halfPixel, radius+halfPixel, abs(signedDistance)))
                     * min(1.0,radius/halfPixel) * smoothstep(1.5, 6.0, kPps);
    float rim = clamp(signedDistance/radius, -.93, .93);
    vec2 yarnNormal = side * rim;
    if (kRev) yarnNormal.x = -yarnNormal.x;
    float ply = .02 * cos(6.283 * (3.0 * along + rim));
    kTilt = mix(kTilt, yarnNormal * .82 + side * ply, coverage);
    kS.b = mix(kS.b,sqrt(1.0-rim*rim),coverage);
    kS.a = mix(kS.a,1.0,coverage);
    kCol = mix(kCol, uKnitPalette[clamp(yarnId-1,0,3)] * (.9 + .1 * sqrt(1.0-rim*rim) + ply), coverage);
  }
}
#endif
float kHeather = kVNoise(kSt * vec2(.46,.22) + 5.0) - .5;
float kHeatherPass = 1.0 - smoothstep(.3, 1.0, max(.46*kFw.x, .22*kFw.y));
kCol *= .98 + (.13 + .14*kFuzz)*kHeather*kHeatherPass;
// No spun yarn is even: it runs a little thicker, thinner, lighter and darker along each course.
float kUneven = kVNoise(vec2(kSt.x*.09 + 31.7*kFl.y, kFl.y*7.3)) - .5;
kCol *= 1.0 + .16*kUneven*(1.0 - smoothstep(.45,1.1,kFw.y));
kCol *= 1.0 - (1.0 - kS.b) * (0.46 + 0.10 * (1.0 - kFuzz)) * kDetail;
kCol *= 1.0 + 0.14 * kDetail;
kCol *= (1.0 + (kH.x - 0.5) * 0.06 * kDetail) * (1.0 + (kH.y - 0.5) * 0.06 * vec3(1.0, 0.0, -1.0) * kDetail);
// fibre noise: octaves fade out once their period drops under ~2.5 px (no shimmer at distance)
float kFib = 0.0; vec2 kFibN = vec2(0.0);
{
  // A ply winds along each leg; purl loop heads run across the course. Fine
  // fibres vary continuously along those strands and soften at their edges.
  vec2 local = kF + kWarp;
  float leg = local.x < 0.5 ? -1.0 : 1.0;
  vec2 strand = kOpC == 2 ? vec2(local.y + 0.12 * cos(6.283 * local.x), local.x)
    : vec2(local.x - leg * 0.31 * local.y, local.y);
  // A yarn twist and its individual fibres have different spatial frequencies.
  // Fade each once the footprint approaches a cycle, including at grazing angles.
  vec2 span = kOpC == 2 ? vec2(kFw.y + abs(.754*sin(6.283*local.x))*kFw.x, kFw.x)
                        : vec2(kFw.x + .31*kFw.y, kFw.y);
  float twistSpan = 2.8*span.y + 3.2*span.x;
  float plyPass = 1.0 - smoothstep(.25, .85, twistSpan);
  float napPass = 1.0 - smoothstep(.25, .85, max(19.0*span.x + 5.65*twistSpan, 2.4*span.y));
  float twist = sin(6.283 * (2.8 * strand.y + 3.2 * strand.x + kH.z * 0.32));
  vec2 fibres = vec2(19.0 * strand.x + 0.9 * twist, 2.4 * strand.y) + 53.0 * kH.xy;
  float nap = kVNoise(fibres) - 0.5;
  float ply = twist * 0.5 * kS.b;
  kFibN = vec2(nap*napPass, ply*plyPass);
  kFib = dot(vec2(.58, .42), kFibN);
}
kCol *= 1.0 + kFib * (0.25 + 0.65 * kFuzz);
kTilt += kFibN * (0.17 + 0.25 * kFuzz);
if (kPps > 6.0 && kFuzz > 0.1) {
  float w = 0.55 / kPps;
  float nap = kFilament(kSt*0.78,w,17.1) + kFilament(kSt*1.17,w,31.7) + kFilament(kSt,w,3.4);
  kCol = mix(kCol, sqrt(kCol)*0.9+0.05, clamp(nap*kFuzz*0.76*smoothstep(6.0,14.0,kPps),0.0,0.8));
}
#ifndef FLAT_SHADED
float kFres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.5);
kCol += (vec3(1.0) - kCol) * (0.055 + 0.035 * kFib) * kFuzz * kFres;
#endif
if (kRev) kTilt.x = -kTilt.x;
// A linked join draws adjacent wales into a slight groove. Integrate the
// profile over the pixel width so the stitch-scale relief survives zooming.
if (uKnitSeamColumns.x >= 0.0) {
  vec4 row = texelFetch(uKnitRows, ivec2(0, kCell.y), 0);
  // Ordinary courses are represented by two touching half-spans. A real
  // neckline separates them and terminates the join at its bound-off edge.
  for (int join = 0; join < 2; join++) {
    float column = uKnitSeamColumns[join];
    bool linked = column > row.x && column < row.w &&
                  (row.y == row.z || column < row.y || column > row.z);
    if (!linked) continue;
    float edge = kSt.x - column;
    float footprint = max(0.002, kFw.x);
    vec2 ends = (edge + vec2(-0.5, 0.5) * footprint) / 0.70;
    vec2 bounded = clamp(ends, -1.0, 1.0);
    vec2 area = bounded * (1.0 - 0.5 * abs(bounded));
    float groove = 0.70 * (area.y - area.x) / footprint;
    vec2 height = max(vec2(0.0), 1.0 - abs(ends));
    kCol *= 1.0 - 0.19 * groove;
    kTilt.x += 0.20 * (height.y - height.x) / footprint;
  }
}
vec3 kMapN = normalize(vec3(kTilt, mix(1.0, max(sqrt(max(0.0, 1.0 - dot(kNxy, kNxy))), 0.2), kDetail)));

float kOccNear = clamp(kS.a * (0.93 / max(0.3, uKnitCavMean[kOpC - 1])), 0.0, 1.05);
kOccNear = mix(kOccNear, 1.0, 0.5 * kFuzz);
float kOcc = mix(0.93, kOccNear, kDetail) * (1.0 - uKnitTune.w * kValley);
diffuseColor.rgb *= kCol * kOcc * (kBack ? 0.82 : 1.0);
// Unresolved loop normals broaden the specular lobe. Their mean square
// comes from the same atlas used for the resolved highlights.
float kBaseRough = clamp(uKnitYarn.w + (1.0 - kOcc) * .12, .3, 1.0);
float kPower = mix(dot(uKnitNormalPower, vec3(1.0/3.0)), uKnitNormalPower[kOpC-1], kDetail);
float kMissingVariance = kPower * pow(uKnitTune.x*(1.0-.45*kFuzz), 2.0) * (1.0-smoothstep(1.5,8.0,kPps));
float kRough = pow(min(1.0, pow(kBaseRough,4.0) + .5*kMissingVariance), .25);
`,Fe=`float roughnessFactor = kRough;`,Ie=`
// Reconstruct the same orthonormal frame used to measure the circular yarn.
vec3 courseTangent = kCourseDir - normal*dot(normal,kCourseDir);
if (dot(courseTangent,courseTangent) > 1e-8) {
  courseTangent = normalize(courseTangent);
  vec3 waleTangent = cross(normal,courseTangent);
  waleTangent *= sign(dot(waleTangent,kWaleDir));
  normal = normalize(mat3(courseTangent,waleTangent,normal)*kMapN);
} else {
  normal = normalize(tbn*kMapN);
}
`,Le=`
#include <lights_physical_fragment>
#ifdef USE_SHEEN
  material.sheenColor = mix(diffuseColor.rgb, vec3(1.0), 0.22) * uKnitYarn.y * (0.55 + 0.9 * kS.b * kDetail + 0.45 * (1.0 - kDetail));
#endif
`,G={lastStitchMapMs:0,totalStitchMapMs:0,atlasMs:0,stitchMapsBuilt:0},K=new Map,Re=new Map,ze=new WeakMap,Be=1,Ve,He,Ue={panel:`front`,width:1,stitchesPer10cm:24,rowsPer10cm:34,quantity:1,rows:[{spans:[[0,1]],ops:[`k`],colors:[0],role:`body`}]};function We(e){let t=ze.get(e);return t??ze.set(e,t=Be++),t}function Ge(){if(!Ve){let e=ve();G.atlasMs=e.ms;let t=new i(e.data,e.size,e.size,e.layers);t.format=g,t.type=w,t.colorSpace=``,t.wrapS=t.wrapT=C,t.magFilter=d,t.minFilter=_,t.generateMipmaps=!0,t.anisotropy=8,t.needsUpdate=!0,Ve=t}return Ve}function Ke(){return He||(He=new A(new Uint8Array([128,128,255,255]),1,1,g),He.needsUpdate=!0),He}var qe=new WeakMap;function Je(e,t,n){let r=qe.get(e);r||qe.set(e,r=new Map),r.set(t,n)}function Ye(e,t,n){let a=new A(e.data,e.width,e.height,g,w);a.colorSpace=O,a.magFilter=b,a.minFilter=b,a.generateMipmaps=!1,a.wrapS=a.wrapT=r,a.flipY=!1,a.needsUpdate=!0;let o=n.length>1?Ce(e):void 0,s;o&&(s=new i(o.data,o.width,o.height,2),s.colorSpace=O,s.magFilter=d,s.minFilter=_,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0);let c=new A(t,1,e.height,g,f);return c.needsUpdate=!0,{tex:a,rows:c,dye:s}}function Xe(e,t,n,r,a,o){let s=Re.get(n);if(!s){let c=performance.now(),l=a??(o?Oe(o,t):void 0),u=l?.map??z(e,t),d=r&&l?.links?new i(l.links,u.width,u.height,2):void 0;d&&(d.magFilter=d.minFilter=b,d.needsUpdate=!0);let f=r?`${We(e)}|${t.join(`,`)}`:void 0,{tex:p,rows:m,dye:h}=(f?[...Re.values()].find(e=>e.dyeKey===f&&u.data.every((t,n)=>t===e.tex.image.data[n])):void 0)??Ye(u,l?.rows??ae(e),t);G.lastStitchMapMs=performance.now()-c,G.totalStitchMapMs+=G.lastStitchMapMs,G.stitchMapsBuilt++;let g=globalThis.__knitHarness;g?.stats&&(g.stats.textureMs=G.lastStitchMapMs),s={tex:p,rows:m,dye:h,dyeKey:f,links:d,refs:0,source:l?.source??`chart`},Re.set(n,s)}return s.refs++,s}function Ze(e){let t=K.get(e);if(!t)return;K.delete(e),t.material.dispose();let n=Re.get(t.texKey);!n||--n.refs>0||(Re.delete(t.texKey),n.links?.dispose(),(!n.dyeKey||![...Re.values()].some(e=>e.tex===n.tex))&&(n.tex.dispose(),n.rows.dispose(),n.dye?.dispose()))}function Qe(e){let t=Math.min(1,Math.max(0,e.fuzz)),n=Math.min(1,Math.max(0,e.sheen));return{fuzz:t,roughness:Math.min(.97,.96-.2*n+.03*t),sheen:.08+.42*n+.33*t,sheenRoughness:.62+.3*t,lustre:n}}function $e(e,t,n,r,i,a,o,s,l,u){let d=Qe(n),f=new D(t[0]??`#cccccc`),p=new c({color:16777215,roughness:d.roughness,metalness:0,specularIntensity:.2+.2*d.lustre,sheen:1,sheenRoughness:d.sheenRoughness,sheenColor:f.clone().lerp(new D(1,1,1),.4),side:2,normalMap:Ke()});p.name=`knit:${e.panel}${r?`:wrong`:``}`;let{cavityMean:m,normalPower:h}=ve(),g=Xe(e,t,i,a,l,u),_=e.trimGauge??e,b={...a&&{uKnitLinks:{value:g.links??Ge()},uKnitHasLinks:{value:!!g.links},uKnitPalette:{value:Array.from({length:4},(e,n)=>new D(t[n]??t[0]??`#808080`))}},uKnitRadiusCm:{value:L*10/n.stitchesPer10cm},uKnitPitchCm:{value:new v(10/e.stitchesPer10cm,10/e.rowsPer10cm,10/_.stitchesPer10cm,10/_.rowsPer10cm)},uKnitSeamColumns:{value:new x(s[0]??-1,s[1]??-1)},uKnitTrimRows:{value:ie(e)},uKnitStitch:{value:g.tex},uKnitRows:{value:g.rows},uKnitMapped:{value:o},uKnitColorwork:{value:!!g.dye},uKnitDye:{value:g.dye??Ge()},uKnitCells:{value:Ge()},uKnitChart:{value:new x(e.width,e.rows.length)},uKnitYarn:{value:new v(d.fuzz,d.sheen,+!!r,d.roughness)},uKnitTune:{value:new v(1.05,.13,.08,.32)},uKnitNormalPower:{value:new y(...h)},uKnitCavMean:{value:new y(m[0],m[1],m[2])}};p.userData.knit=b,p.userData.instructionSource=g.source,p.userData.previewMode=a?`instructions`:`standard`,p.customProgramCacheKey=()=>a?`knit-instruction-material-v3`:`knit-material-v7`;let S=a?`#define KNIT_INSTRUCTIONS
`:``;return p.onBeforeCompile=e=>{Object.assign(e.uniforms,b),e.vertexShader=e.vertexShader.replace(`#include <uv_pars_vertex>`,S+je).replace(`#include <uv_vertex>`,Me),e.fragmentShader=e.fragmentShader.replace(`#include <uv_pars_fragment>`,S+Ne).replace(`#include <map_fragment>`,Pe).replace(`#include <roughnessmap_fragment>`,Fe).replace(`#include <normal_fragment_maps>`,Ie).replace(`#include <lights_physical_fragment>`,Le)},p}function et(n,r,i={}){let a=n.charts.find(e=>e.panel===r)??Ue,o=t(n.design,r),s=!!i.wrongSide,c=n.previewMode===`instructions`,l=qe.get(n)?.get(r),u=c&&!l&&a!==Ue?De(n,r):void 0,d=c?`instructions|`+(l?.signature??u?.signature??`missing`):`standard`,f=`${We(a)}|${d}|${o.join(`,`)}`,p=n.schematics.some(e=>e.id===r),m=[];if(r===`front`||r===`back`){let t=n.design.panelSeams?.[r];t!==void 0&&(m=e(a,t,n.design.pairedSeams?.[r]))}let h=`${f}|${n.yarn.stitchesPer10cm},${n.yarn.fuzz},${n.yarn.sheen}|${s}|${p}|${m.join(`,`)}`,g=K.get(h);if(g)return K.delete(h),K.set(h,g),g.material;let _=$e(a,o,n.yarn,s,f,c,p,m,l,u);return K.set(h,{material:_,texKey:f}),nt(_),_}var tt=new WeakMap;function nt(e){if(!(K.size<=48)){for(let[t,n]of K)if(!(n.material===e||tt.get(n.material))&&(Ze(t),K.size<=48))break}}function rt(e,t=!1){return tt.set(e,(tt.get(e)??0)+1),()=>{let n=tt.get(e)-1;if(tt.set(e,n),!n&&t){for(let[t,n]of K)if(n.material===e){Ze(t);break}}nt()}}var it=4;function at(e,t,n){let{width:r,height:i,op:a,parentDx:o,heldRows:s,previousDx:c}=e,l=Math.ceil(r/it),u=Math.ceil(i/it),d=new Float32Array(l*u*5),f=10/t.stitchesPer10cm,p=10/t.rowsPer10cm,m=t.trimGauge,h=100*n.loopLengthM,g=2*Math.sqrt(n.gramsPerMeter/(50*Math.PI));for(let e=0;e<i;e++){let n=m&&e<m.rows,i=n?10/m.stitchesPer10cm:f,u=n?10/m.rowsPer10cm:p,_=n&&t.trimStitch===`tubular`?2:1,v=Math.floor(e/it)*l;for(let t=0;t<r;t++){let n=e*r+t,l=a[n];if(!l)continue;let m=t>0?a[n-1]:0,y=Math.max(1,s[n]),b=t+o[n],x=b>=0&&b<r&&y<=e?a[(e-y)*r+b]:0,S=m&&m!==l&&m!==3&&l!==3,C=x&&x!==l&&x!==3&&l!==3,w=S?Math.hypot(i,g):i,T=Math.hypot(y*u,C?g:0,o[n]*i),E=Math.max(0,Math.abs(c[n])-1),D=_*h+w-i+T-u+E*i,O=(v+Math.floor(t/it))*5;d[O]++,d[O+1]+=_*(i/w)**3*(i/f)**2,d[O+2]+=_*(u/T)**3*(u/p)**2,d[O+3]+=D/h*f*p/(i*u),d[O+4]+=Math.min(5,E)}}return function(e,t,n,r){let i=(e,t)=>Math.max(0,Math.min(t,Math.floor(e/it))),a=i(e-n,l-1),o=i(e+n,l-1),s=i(t-r,u-1),c=i(t+r,u-1),f=0,p=0,m=0,h=0,g=0;for(let e=s;e<=c;e++)for(let t=a;t<=o;t++){let n=(e*l+t)*5;f+=d[n],p+=d[n+1],m+=d[n+2],h+=d[n+3],g+=d[n+4]}return f?{course:p/f,wale:m/f,mass:h/f,floatCoverage:Math.min(1,g/f)}:{course:1,wale:1,mass:1,floatCoverage:0}}}var ot=9.80665,st={knit:[120,65,12,.012],plain:[9e3,6500,70,.02],oxford:[1e4,7500,90,.025],twill:[8e3,5500,60,.027],denim:[14e3,1e4,110,.035],linen:[1e4,7500,65,.022],cord:[1e4,6500,80,.032],satin:[7e3,4500,35,.014],crepe:[5e3,3500,30,.013],flannel:[6500,4500,55,.023]};function ct(e){let[t,n,r,i]=st[e.weave],a=e.weave===`knit`,o=e=>a?[{strain:0,tensionNPerM:0},{strain:.1,tensionNPerM:e*.1},{strain:.3,tensionNPerM:e*.5},{strain:.6,tensionNPerM:e*2.3}]:[{strain:0,tensionNPerM:0},{strain:.01,tensionNPerM:e*.005},{strain:.03,tensionNPerM:e*.03},{strain:.08,tensionNPerM:e*.18}],s=e.gsm/1e3*ot*i**3,c=Object.fromEntries([`density`,`thickness`,`warp`,`weft`,`shear`,`bendingWarp`,`bendingWeft`,`bendingBias`,`frictionStatic`,`frictionKinetic`].map(e=>[e,{status:`estimated`,method:e===`density`||e===`thickness`?`Catalog nominal value; not a tested sample.`:`Illustrative construction-family prior; requires swatch calibration.`}]));return{schemaVersion:1,label:`${e.name} · estimated`,arealDensityGsm:e.gsm,thicknessMm:e.thicknessCm*10,warp:o(t),weft:o(n),shear:[{strain:0,tensionNPerM:0},{strain:.15,tensionNPerM:r*.15},{strain:.5,tensionNPerM:r*1.5}],bendingRigidityNm:{warp:s,weft:s*.8,bias:s*.55},friction:{static:.45,kinetic:.35},provenance:c,assumptions:[`Unmeasured priors can vary substantially within one fabric family.`,`Loading curves are elastic and rate independent; no hysteresis, permanent creasing or tearing.`,`Beyond the tested range, the final segment slope is extrapolated; this is not a measured breaking limit.`,`Compression uses numerical regularization rather than a measured compression test.`]}}function lt(e,t,n=10){if(!Array.isArray(e)||e.length<2||e.length>64)throw Error(`${t}: supply 2–64 response points.`);let r=-1,i=-1;for(let a of e){if(!a||!Number.isFinite(a.strain)||!Number.isFinite(a.tensionNPerM)||a.strain<0||a.strain>n||a.strain<=r||a.tensionNPerM<i||a.tensionNPerM<0||a.tensionNPerM>1e8)throw Error(`${t}: strain must increase and loading tension must be finite, nonnegative and nondecreasing.`);r=a.strain,i=a.tensionNPerM}if(e[0].strain!==0||e[0].tensionNPerM!==0||i<=0)throw Error(`${t}: start at unloaded (0, 0) and include a positive load.`)}function ut(e){if(!e||e.schemaVersion!==1||typeof e.label!=`string`||!e.label.trim()||e.label.length>200)throw Error(`Unsupported or unnamed fabric profile.`);if(!Number.isFinite(e.arealDensityGsm)||e.arealDensityGsm<=0||e.arealDensityGsm>1e4||!Number.isFinite(e.thicknessMm)||e.thicknessMm<=0||e.thicknessMm>100)throw Error(`Fabric mass and thickness must be positive finite values.`);lt(e.warp,`Warp`),lt(e.weft,`Weft`),lt(e.shear,`Shear`,Math.PI/2-1e-4);let t=e.bendingRigidityNm;if(!t||![t.warp,t.weft,t.bias].every(e=>Number.isFinite(e)&&e>0&&e<=10))throw Error(`Bending rigidity must be positive and finite in N·m.`);if(2*t.bias-.5*(t.warp+t.weft)<=-Math.sqrt(t.warp*t.weft))throw Error(`Directional bending tests give a nonpositive interpolated rigidity. Recheck the swatches.`);if(!e.friction||![e.friction.static,e.friction.kinetic].every(e=>Number.isFinite(e)&&e>=0&&e<=3)||e.friction.static<e.friction.kinetic)throw Error(`Friction requires 0 ≤ kinetic ≤ static ≤ 3.`);if(!e.provenance||!Array.isArray(e.assumptions)||!e.assumptions.every(e=>typeof e==`string`&&e.length<=2e3)||e.assumptions.length>100)throw Error(`Missing fabric evidence or assumptions.`);for(let t of Object.keys(dt)){let n=e.provenance[t];if(!n||![`estimated`,`measured`,`derived`].includes(n.status)||typeof n.method!=`string`||n.method.length>2e3)throw Error(`Missing ${t} measurement provenance.`)}}var dt={density:!0,thickness:!0,warp:!0,weft:!0,shear:!0,bendingWarp:!0,bendingWeft:!0,bendingBias:!0,frictionStatic:!0,frictionKinetic:!0};function ft(e){let t=e.mechanics??ct(e);return ut(t),t}function pt(e){if(!Number.isFinite(e.gsm)||e.gsm<=0||!Number.isFinite(e.thicknessCm)||e.thicknessCm<0||!Number.isFinite(e.stretch)||e.stretch<0||!Number.isFinite(e.drape)||e.drape<0||e.drape>1)throw Error(`Cloth fabric requires positive GSM and finite thickness, stretch and drape.`);let t=ft(e),n=e=>e.find(e=>e.strain>0&&e.tensionNPerM>0).tensionNPerM/e.find(e=>e.strain>0&&e.tensionNPerM>0).strain;return{gsm:t.arealDensityGsm,warpNPerM:n(t.warp),weftNPerM:n(t.weft),shearNPerM:n(t.shear),bendingNPerM:.001,bendingRigidityNm:{...t.bendingRigidityNm},warpResponse:t.warp,weftResponse:t.weft,shearResponse:t.shear,compressionRatio:.01,thicknessCm:t.thicknessMm/10,friction:t.friction.kinetic,staticFriction:t.friction.static}}var q=Object.freeze({stiffnessNPerM:1500,maxForceN:40,maxTargetSpeedCmPerS:150,maxPointSpeedCmPerS:50,patchRadiusCm:4,patchNodes:12,heldReachScale:1.355,gripMassFactor:20,reachEaseSeconds:.2});function mt(e,t){if(!(e&&e.ids?.length===4&&e.weights?.length===4&&e.ids.every(e=>Number.isInteger(e)&&e>=0&&e<t)&&e.weights.every(e=>Number.isFinite(e)&&e>=0&&e<=1)&&Math.abs(e.weights[0]+e.weights[1]+e.weights[2]+e.weights[3]-1)<1e-4&&e.ids.every((t,n)=>!e.weights[n]||e.ids.indexOf(t)===n)))throw Error(`Invalid knit pinch.`);return{ids:[e.ids[0],e.ids[1],e.ids[2],e.ids[3]],weights:[e.weights[0],e.weights[1],e.weights[2],e.weights[3]]}}function ht(e,t,n){let r=t[0]-e[0],i=t[1]-e[1],a=t[2]-e[2],o=Math.hypot(r,i,a),s=o?Math.min(1,q.maxTargetSpeedCmPerS*n/o):0;return[e[0]+r*s,e[1]+i*s,e[2]+a*s]}function gt(e,t,n=q){return{alpha:1/(n.stiffnessNPerM*e*e),maxMultiplier:n.maxForceN*100*e*e,maxTravel:n.maxPointSpeedCmPerS*e/t}}function _t(e,t,n,r=q.patchRadiusCm,i=q.patchNodes){let a=new Map,o=(e,t)=>{let n=a.get(e);n||a.set(e,n=new Set),n.add(t)};for(let e=0;e<t.length;e+=3)for(let n=0;n<3;n++)o(t[e+n],t[e+(n+1)%3]),o(t[e+(n+1)%3],t[e+n]);let s=(t,n)=>Math.hypot(e[3*t]-e[3*n],e[3*t+1]-e[3*n+1],e[3*t+2]-e[3*n+2]),c=new Map,l=new Set;n.ids.forEach((t,r)=>{n.weights[r]&&(c.set(t,Math.hypot(e[3*t]-n.point[0],e[3*t+1]-n.point[1],e[3*t+2]-n.point[2])),l.add(t))});let u=[],d=new Set(l);for(;l.size&&u.length<i;){let e=-1;for(let t of l)(e<0||c.get(t)<c.get(e))&&(e=t);if(l.delete(e),c.get(e)>r&&!d.has(e)){if([...l].some(e=>d.has(e)))continue;break}u.push(e);for(let t of a.get(e)??[]){let n=c.get(e)+s(e,t);n<(c.get(t)??1/0)&&!u.includes(t)&&(c.set(t,n),l.add(t))}}let f=u.map(e=>Math.max(.05,(1-Math.min(1,c.get(e)/r)**2)**2)),p=f.reduce((e,t)=>e+t,0);return{ids:u,offsets:u.flatMap(t=>[e[3*t]-n.point[0],e[3*t+1]-n.point[1],e[3*t+2]-n.point[2]]),shares:f.map(e=>e/p)}}function vt(e,t,n,r,i,a,o){let s=0,c=0,l=0,u=0;for(let r=0;r<4;r++){let i=n.weights[r],a=3*n.ids[r];s+=i*e[a],c+=i*e[a+1],l+=i*e[a+2],u+=i*i*t[n.ids[r]]}if(!(u>0))return;let d=n.start[0]+r*(n.end[0]-n.start[0])-s,f=n.start[1]+r*(n.end[1]-n.start[1])-c,p=n.start[2]+r*(n.end[2]-n.start[2])-l,m=n.share??1,h=o.alpha/m,g=o.maxMultiplier*m,_=i[a],v=i[a+1],y=i[a+2],b=1/(u+h),x=_+(d-h*_)*b,S=v+(f-h*v)*b,C=y+(p-h*y)*b,w=Math.hypot(x,S,C);if(w>g){let e=g/w;x*=e,S*=e,C*=e}let T=x-_,E=S-v,D=C-y,O=Math.hypot(T,E,D)*u;if(O>o.maxTravel){let e=o.maxTravel/O;T*=e,E*=e,D*=e}i[a]=_+T,i[a+1]=v+E,i[a+2]=y+D;for(let r=0;r<4;r++){let i=n.ids[r],a=3*i,o=n.weights[r]*t[i];e[a]+=T*o,e[a+1]+=E*o,e[a+2]+=D*o}}function yt(e,t,n,r){let i=Math.hypot(r[0],r[1],r[2]),a=r[0]/i,o=r[1]/i,s=r[2]/i,c=1/0,l=null;for(let r=0;r<t.length;r+=3){let i=3*t[r],u=3*t[r+1],d=3*t[r+2],f=e[u]-e[i],p=e[u+1]-e[i+1],m=e[u+2]-e[i+2],h=e[d]-e[i],g=e[d+1]-e[i+1],_=e[d+2]-e[i+2],v=o*_-s*g,y=s*h-a*_,b=a*g-o*h,x=f*v+p*y+m*b;if(Math.abs(x)<1e-12)continue;let S=n[0]-e[i],C=n[1]-e[i+1],w=n[2]-e[i+2],T=(S*v+C*y+w*b)/x;if(T<0||T>1)continue;let E=C*m-w*p,D=w*f-S*m,O=S*p-C*f,k=(a*E+o*D+s*O)/x;if(k<0||T+k>1)continue;let A=(h*E+g*D+_*O)/x;A<=0||A>=c||(c=A,l={ids:[t[r],t[r+1],t[r+2],t[r]],weights:[1-T-k,T,k,0],point:[n[0]+a*A,n[1]+o*A,n[2]+s*A],distance:A})}return l}var J=pt(ee.find(e=>e.id===`jersey-cotton`)),bt={gsm:J.gsm,courseNPerM:J.weftNPerM,waleNPerM:J.warpNPerM,shearNPerM:J.shearNPerM,bendingNm:J.bendingRigidityNm.warp},xt=(()=>{let e=J.weftResponse.filter(e=>e.strain>0),t=e[0].tensionNPerM/e[0].strain;return e.map(e=>({strain:e.strain,factor:e.tensionNPerM/(e.strain*t)}))})();function St(e){let t=xt;if(e<=t[0].strain)return 1;for(let n=1;n<t.length;n++)if(e<=t[n].strain)return t[n-1].factor+(t[n].factor-t[n-1].factor)*(e-t[n-1].strain)/(t[n].strain-t[n-1].strain);return t[t.length-1].factor}function Ct(e,t){let r=n[t],i=e.stitchesPer10cm*r.sts*e.rowsPer10cm*r.rows*100*e.loopLengthM*e.gramsPerMeter;return{gsm:i,courseNPerM:J.weftNPerM/(r.sts*r.sts),waleNPerM:J.warpNPerM/(r.rows*r.rows),shearNPerM:J.shearNPerM/(r.sts*r.rows),bendingNm:bt.bendingNm*i/J.gsm}}function wt(e,t,n,r,i){let a=2166136261,o=e=>{a=Math.imul(a^e,16777619)};for(let n of[e,t])for(let e of new Uint32Array(n.buffer,n.byteOffset,n.length))o(e);let s={course:1,wale:2,shear:3,bend:4,reach:5},c=new Float32Array(1),l=new Uint32Array(c.buffer);for(let{a:e,b:t,kind:r,mid:a,restCm:u,fabric:d}of n)o(e),o(t),o(s[r]),o(a??-1),c[0]=u??-1,o(l[0]),i&&(c[0]=d?.mass??1,o(l[0]),c[0]=d?.modulus??1,o(l[0]),c[0]=d?.floatCoverage??0,o(l[0]));let u=Float64Array.of(r.gsm,r.courseNPerM,r.waleNPerM,r.shearNPerM,r.bendingNm);for(let e of new Uint32Array(u.buffer))o(e);return a>>>0}var Y=1/120,Tt=Math.exp(-5*Y),Et=xt[0].strain,Dt=2e-4,Ot=J.compressionRatio,kt={step:Y,damping:Tt,iterations:8,gravityCmPerS2:981};function At(e,t,n){return Math.hypot(e[t]-e[n],e[t+1]-e[n+1],e[t+2]-e[n+2])}function jt({rest:e,freedom:t,links:n,material:r=bt}){let i=t.length,a=n.some(e=>e.fabric!==void 0),o=new Float64Array(i),s=new Float64Array(i),c=a?{weight:new Float64Array(i),total:new Float64Array(i)}:void 0,l=e=>Number.isInteger(e)&&e>=0&&e<i;for(let{a:t,b:r,mid:i,kind:a,restCm:u,fabric:d}of n){if(!l(t)||!l(r)||t===r||i!==void 0&&(!l(i)||i===t||i===r))throw Error(`Invalid knit drape link.`);if(u!==void 0&&(!Number.isFinite(u)||u<0))throw Error(`Invalid knit rest length.`);if(d&&(!(d.modulus>0)||!(d.mass>0)||!Number.isFinite(d.mass+d.modulus+(d.floatCoverage??0))))throw Error(`Invalid instruction-derived material.`);if(a!==`course`&&a!==`wale`)continue;let n=a===`course`?o:s,f=(u??At(e,3*t,3*r))/2;if(n[t]+=f,n[r]+=f,c){c.weight[t]+=f,c.weight[r]+=f;let e=f*(d?.mass??1);c.total[t]+=e,c.total[r]+=e}}let u=new Float64Array(i);for(let e=0;e<i;e++){o[e]||=s[e]||3,s[e]||=o[e];let n=c?.weight[e]?c.total[e]/c.weight[e]:1,i=o[e]*s[e]*r.gsm*1e-7*n;u[e]=t[e]?1/i:0}let d=[];for(let[t,{a:i,b:a,mid:c,kind:l,restCm:f,fabric:p}]of n.entries()){let n=3*i,m=3*a,h=c===void 0?n:3*c,g=f??At(e,n,m);if(g<.001)continue;let _=l===`course`?(s[i]+s[a])/2:l===`wale`?(o[i]+o[a])/2:Math.sqrt((o[i]*s[i]+o[a]*s[a])/2),v=1,y=-1,b=0,x=g,S;if(l===`reach`)S=1/0;else if(l===`bend`){if(S=64*r.bendingNm*_/g**3*1e4,c!==void 0){let t=At(e,n,h),r=At(e,h,m);v=-r/(t+r),y=-t/(t+r),b=1,x=0}}else S=(l===`course`?r.courseNPerM:l===`wale`?r.waleNPerM:r.shearNPerM)*_/g*(p?.modulus??1);let C=u[i]*v,w=u[a]*y,T=c===void 0?0:u[c]*b,E=C*v+w*y+T*b;if(!E)continue;let D=1/(S*Y*Y),O=g*(l===`bend`?1/0:l===`wale`?1.45:1.6-.5*(p?.floatCoverage??0)),k=l===`course`||l===`wale`||l===`shear`,A=k?D/J.compressionRatio:D;d.push({link:t,a:n,b:m,mid:h,ca:v,cb:y,cm:b,wa:C,wb:w,wm:T,length:x,weight:E,stretchLimit:O,lambda:0,membrane:k,alpha:D,inverseDenominator:1/(E+D),compressionAlpha:A,compressionInverseDenominator:1/(E+A),reachSquared:l===`reach`?x*x:0})}return{inverseMass:u,constraints:d}}var Mt=class{positions;offsets;grid;x;prior;velocity;lastTarget;reference;freedom;constraints;limited;iterations;hardLimit;limitPasses;stiffening;moved;inverseMass;pinches=[];pinchMultipliers=new Float64Array;reach;reachSpan;reachScale=1;remainder=0;constructor({rest:e,freedom:t,links:n,material:r=bt},i={}){let a=t.length;if(!a||e.length!==3*a||!e.every(Number.isFinite)||!t.every(e=>e===0||e===1)||!Object.values(r).every(e=>Number.isFinite(e)&&e>0))throw Error(`Invalid knit drape grid or material.`);let o=n.some(e=>e.fabric!==void 0);this.grid=wt(e,t,n,r,o),this.x=e.slice(),this.prior=e.slice(),this.velocity=new Float32Array(e.length),this.lastTarget=e.slice(),this.reference=e.slice(),this.positions=e.slice(),this.offsets=new Float32Array(e.length),this.freedom=t.slice();let s=jt({rest:e,freedom:t,links:n,material:r});if(this.constraints=s.constraints,this.inverseMass=s.inverseMass,this.iterations=i.iterations??8,this.hardLimit=i.hardStretchLimit??!0,this.limitPasses=i.limitPasses??16,this.stiffening=i.stiffening??!0,!Number.isInteger(this.iterations)||this.iterations<1||!Number.isInteger(this.limitPasses)||this.limitPasses<0)throw Error(`Invalid knit drape solver options.`);this.moved=new Uint8Array(e.length/3),this.limited=this.constraints.filter(e=>Number.isFinite(e.stretchLimit)&&!e.reachSquared&&e.weight>0),this.reach=this.constraints.filter(e=>e.reachSquared>0),this.reachSpan=Float64Array.from(this.reach,e=>e.length)}reset(e,t){if(e.length!==this.x.length||!e.every(Number.isFinite))throw Error(`Invalid knit drape targets.`);this.x.set(e),this.lastTarget.set(e),this.reference.set(e),t?.(this.x,this.reference,1),this.hardLimit&&this.limitStretch(t,1,1,!0,8*this.limitPasses),this.prior.set(this.x),this.positions.set(this.x),this.velocity.fill(0),this.remainder=0;for(let t=0;t<e.length;t++)this.offsets[t]=this.x[t]-e[t]}saveState(){return{grid:this.grid,remainder:this.remainder,particles:this.x.slice(),velocity:this.velocity.slice(),target:this.lastTarget.slice(),published:this.positions.slice()}}restoreState(e){if(e.grid!==this.grid||!(e.remainder>=0&&e.remainder<Y)||![e.particles,e.velocity,e.target,e.published].every(e=>e.length===this.x.length&&e.every(Number.isFinite)))return!1;this.x.set(e.particles),this.velocity.set(e.velocity),this.lastTarget.set(e.target),this.positions.set(e.published),this.remainder=e.remainder;for(let e=0;e<this.x.length;e++)this.offsets[e]=this.positions[e]-this.lastTarget[e];return!0}advance(e,t,n,r=!1,i=[]){this.pinches=i;let a=i.reduce((e,t)=>Math.max(e,t.reachScale??1),1);if(a!==this.reachScale&&(this.reachScale=a,this.reach.forEach((e,t)=>{e.length=this.reachSpan[t]*a,e.reachSquared=e.length*e.length})),t.length!==this.x.length||!Number.isFinite(e)||e<0)throw Error(`Invalid knit drape frame.`);if(e===0){if(t.every((e,t)=>e===this.lastTarget[t]))return;for(let e=0;e<t.length;e++){let n=t[e]-this.lastTarget[e];this.x[e]+=n,this.positions[e]+=n}this.lastTarget.set(t),this.reference.set(t),n?.(this.positions,t,1);for(let e=0;e<t.length;e++){let n=this.x[e]+this.velocity[e]*this.remainder;this.x[e]+=this.positions[e]-n,this.offsets[e]=this.positions[e]-t[e]}return}if(e>.25){this.reset(t,n);return}let o=Math.min(e,.1),s=this.remainder+o,c=Math.floor((s+1e-10)/Y);for(let e=0;e<c;e++){let i=Math.min(1,((e+1)*Y-this.remainder)/o);for(let e=0;e<t.length;e++)this.reference[e]=this.lastTarget[e]+i*(t[e]-this.lastTarget[e]);let a=!r&&c<=2||e%2==1||e===c-1;this.substep(n,i,Y/o,a)}this.remainder=Math.max(0,s-c*Y);for(let e=0;e<t.length;e++)this.positions[e]=this.freedom[e/3|0]===0?t[e]:this.x[e]+this.velocity[e]*this.remainder;this.remainder>1e-8&&n?.(this.positions,t,1);for(let e=0;e<t.length;e++)this.offsets[e]=this.positions[e]-t[e];this.lastTarget.set(t)}substep(e,t,n,r){let i=this.x,a=this.prior,o=this.reference;a.set(i);for(let e=0;e<this.freedom.length;e++){let t=3*e;for(let n=t;n<t+3;n++)i[n]=this.freedom[e]===0?o[n]:i[n]+this.velocity[n]*Tt*Y;this.freedom[e]!==0&&(i[t+1]-=981*Y*Y)}for(let e of this.constraints)e.lambda=0;let s=this.pinches,c=s.length?s.map(e=>gt(Y,this.iterations,e.settings)):void 0,l=this.hardLimit;c&&(this.pinchMultipliers.length===3*s.length?this.pinchMultipliers.fill(0):this.pinchMultipliers=new Float64Array(3*s.length));for(let e=0;e<this.iterations;e++){for(let e of this.constraints){let{a:t,b:n,mid:r,ca:a,cb:o,cm:s}=e,c,u,d;s?(c=a*i[t]+o*i[n]+i[r],u=a*i[t+1]+o*i[n+1]+i[r+1],d=a*i[t+2]+o*i[n+2]+i[r+2]):(c=i[t]-i[n],u=i[t+1]-i[n+1],d=i[t+2]-i[n+2]);let f=c*c+u*u+d*d;if(f<1e-14||f<=e.reachSquared)continue;let p=Math.sqrt(f),m=p-e.length,h=e.weight*e.lambda>m,g=h?e.compressionAlpha:e.alpha,_=h?e.compressionInverseDenominator:e.inverseDenominator;!h&&e.membrane&&this.stiffening&&m>Et*e.length&&(g/=St(m/e.length),_=1/(e.weight+g));let v=(-m-g*e.lambda)*_;l||(e.lambda+=v),p+v*e.weight>e.stretchLimit&&(v=(e.stretchLimit-p)/e.weight),l&&(e.lambda+=v);let y=v/p,b=e.wa*y,x=e.wb*y,S=e.wm*y;i[t]+=b*c,i[t+1]+=b*u,i[t+2]+=b*d,i[n]+=x*c,i[n+1]+=x*u,i[n+2]+=x*d,s&&(i[r]+=S*c,i[r+1]+=S*u,i[r+2]+=S*d)}if(c)for(let e=0;e<s.length;e++)vt(i,this.inverseMass,s[e],t,this.pinchMultipliers,3*e,c[e])}e?.(i,o,t,a,n,r),l&&this.limitStretch(e,t,n,r);for(let e=0;e<i.length;e++)this.velocity[e]=(i[e]-a[e])/Y}limitStretch(e,t,n,r,i=this.limitPasses){let a=this.x,o=this.moved;for(let s=0;s<i;s++){let i=0;o.fill(0);for(let e of this.limited){let{a:t,b:n}=e,r=a[t]-a[n],s=a[t+1]-a[n+1],c=a[t+2]-a[n+2],l=r*r+s*s+c*c;if(l<=e.stretchLimit*e.stretchLimit)continue;let u=Math.sqrt(l),d=(e.stretchLimit-u)/(e.weight*u);i=Math.max(i,u/e.stretchLimit-1);let f=e.wa*d,p=e.wb*d;a[t]+=f*r,a[t+1]+=f*s,a[t+2]+=f*c,a[n]+=p*r,a[n+1]+=p*s,a[n+2]+=p*c,o[t/3]=o[n/3]=1}if(i<=2e-4)return;e?.(a,this.reference,t,void 0,n,r,o)}}};function Nt(e,t){if(t.design.neckline!==`turtle`)return;let n=e.getObjectByName(`knit:collar`),r=e.getObjectByName(`knit:collar-turn`);if(!(n instanceof m&&r instanceof m)||n instanceof s||r instanceof s)return;let i=[n,r].map(({geometry:e})=>{let t=e.getAttribute(`position`);return{geometry:e,position:t,pinned:t.array.slice()}}),a=i[0].pinned,o=n.geometry.getAttribute(`knitCourse`),c=1;for(;c<o.count&&o.getX(c)>0;)c++;let l=o.count/c-1,u=c-1;if(!Number.isInteger(l)||l<2||u<3||i[1].pinned.length!==a.length)return;let d=Math.min(24,u),f=Math.max(3,Math.round(l/4)),p=new Float32Array(d*(f+1)).fill(1,d),h=new Float32Array(p.length*3),g=[];for(let e=0;e<=f;e++)for(let t=0;t<d;t++){let n=e*d+t,r=e*d+(t+1)%d,i=3*(Math.round(e*l/f)*c+Math.round(t*u/d));h.set(a.subarray(i,i+3),3*n),g.push({a:n,b:r,kind:`course`}),e&&(g.push({a:n,b:n-d,kind:`wale`},{a:n,b:r-d,kind:`shear`},{a:r,b:n-d,kind:`shear`}),e>1&&g.push({a:n,mid:n-d,b:n-2*d,kind:`bend`}))}let _=t.design.neckband.startsWith(`rib`)?`rib-2x2`:`stockinette`,v=Ct(t.yarn,_),b=new Mt({rest:h,freedom:p,links:g,material:{gsm:v.gsm*2,courseNPerM:v.courseNPerM*2,waleNPerM:v.waleNPerM*2,shearNPerM:v.shearNPerM*2,bendingNm:v.bendingNm*2}}),x=n.geometry.boundingBox.getCenter(new y);function S(e){for(let t=d*3;t<e.length;t+=3){let n=h[t]-x.x,r=h[t+2]-x.z,i=Math.hypot(n,r)||1,a=h[t+1]-h[t%(d*3)+1],o=Math.max(0,Math.min(Math.max(0,a*.22),h[t+1]-e[t+1])),s=Math.max(.25*o,((e[t]-h[t])*n+(e[t+2]-h[t+2])*r)/i);e[t]=h[t]+s*n/i,e[t+1]=h[t+1]-o,e[t+2]=h[t+2]+s*r/i}}function C(){let e=b.offsets;for(let[t,n]of i.entries()){let{position:r,geometry:i,pinned:a}=n;for(let n=0;n<=l;n++){let i=(t?l-n:n)*f/l,o=Math.min(f-1,Math.floor(i)),s=i-o;for(let t=0;t<c;t++){let i=t*d/u,l=Math.floor(i),f=i-l,p=3*(o*d+l%d),m=3*(o*d+(l+1)%d);for(let i=0;i<3;i++){let o=3*(n*c+t)+i,l=e[p+i]*(1-f)+e[m+i]*f,u=e[p+d*3+i]*(1-f)+e[m+d*3+i]*f;r.array[o]=a[o]+(l*(1-s)+u*s)}}}r.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere()}}return{reset(){b.reset(h),C()},advance(e,t){for(let n=0;n<e;n++)b.advance(t,h,S,!0);C()}}}function Pt(e){let t=e.map(()=>new y),n=new y,r=new P,i=new o,a=new u,s=new y,c=new y,l=new y,d=new y;function f(r,a){n.set(0,0,0);for(let i=0;i<e.length;i++)n.add(t[i].fromArray(r,3*e[i]));n.multiplyScalar(1/t.length);for(let e=1;e<a.length;e++){i.origin.copy(a[e-1]),i.direction.subVectors(a[e],i.origin);let r=i.direction.length();if(!(r<1e-6)){i.direction.multiplyScalar(1/r);for(let e=0;e<t.length;e++){let a=i.intersectTriangle(n,t[e],t[(e+1)%t.length],!1,s);if(a&&a.distanceToSquared(i.origin)<=r*r)return!0}}}return!1}function p(i,o){if(f(i,o))return;let u=1/0;for(let e=1;e<o.length;e++){a.set(o[e-1],o[e]);for(let e=0;e<t.length;e++){r.set(n,t[e],t[(e+1)%t.length]);let i=r.closestPointToSegment(a,s,c);i>=u||(u=i,d.subVectors(n,s).clampLength(0,.15),l.subVectors(c,s).sub(d))}}if(Number.isFinite(u))for(let t of e){let e=t*3;i[e]+=l.x,i[e+1]+=l.y,i[e+2]+=l.z}}function m(e,t){f(e,t);let r=1/0;for(let e=1;e<t.length;e++)r=Math.min(r,a.set(t[e-1],t[e]).closestPointToPoint(n,!0,c).distanceTo(n));return r}return Object.assign(p,{through:f,offAxis:m})}function Ft(e){return e.filter(e=>e.mesh.name.startsWith(`knit:sleeve`)).map(e=>{let t=e.mesh.name.endsWith(`left`)?`l`:`r`,n=new Set;for(let t=0;t<e.mesh.geometry.userData.drapeGrid.columns*4;t++)e.weights[t]===1&&n.add(e.ids[t]);let r=It.map(e=>S.jointIds.get(t+`_`+e));return{side:t,indices:[...n],joints:r}})}var It=[`uparm`,`lowarm`,`wrist`,`middle1`,`middle2`,`middle3`,`middle_null`];function Lt(e,t){let n=E(e);return t.map(e=>new y().setFromMatrixPosition(n.frame.joints[e]).applyMatrix4(n.frame.skinMatrices[e].clone().invert()))}function Rt(e,t){let n=Ft(e).map(({indices:e,joints:n})=>{let r=Lt(t,n);return{joints:n,bind:r,current:r.map(e=>e.clone()),previous:r.map(e=>e.clone()),interpolated:r.map(e=>e.clone()),project:Pt(e)}}),r=!1;return{update(e,t){for(let i of n)for(let n=0;n<i.joints.length;n++)i.previous[n].copy(i.current[n]),i.current[n].copy(i.bind[n]).applyMatrix4(e[i.joints[n]]),(t||!r)&&i.previous[n].copy(i.current[n]);r=!0},project(e,t){for(let r of n){for(let e=0;e<r.joints.length;e++)r.interpolated[e].lerpVectors(r.previous[e],r.current[e],t);r.project(e,r.interpolated)}},measure(e){return n.map(t=>({through:t.project.through(e,t.current),offAxisCm:t.project.offAxis(e,t.current)}))}}}var zt=ft(ee.find(e=>e.id===`jersey-cotton`)).friction,Bt={friction:zt,clearanceCm:.2};function Vt(e,t,n=E(e).positions){let r=1/0,i=-1/0;for(let e=1;e<t.length;e+=3)r=Math.min(r,t[e]),i=Math.max(i,t[e]);let a=.08*e.m.height,o=re(),s=[];for(let e=0;e<S.indices.length;e+=3){let t=S.indices[e],c=S.indices[e+1],l=S.indices[e+2],u=n[3*t+1],d=n[3*c+1],f=n[3*l+1];!o[t]&&!o[c]&&!o[l]&&(Math.max(u,d,f)<r-a||Math.min(u,d,f)>i+a)||s.push(t,c,l)}return s}function Ht(e,t,n){let r=new l,i=n?n.getAttribute(`position`).array:E(e).positions,o=new a(Float32Array.from(i),3),s=o.array.slice();if(r.setAttribute(`position`,o),n)n.index?r.setIndex(n.index.clone()):r.setIndex(Array.from({length:o.count},(e,t)=>t));else{let n=Vt(e,t,o.array);r.setIndex(n)}let c=new F(r,{strategy:2,maxLeafTris:6}),u=new ne(r,c),d=r.index,f=n?void 0:new Float32Array(o.array.length),m=new y,h=new y,g=new p,_=new y,v=new y,b=new y,x=new y,S=new y,C={point:new y,faceIndex:0,distance:0},w=t,T=!1,D=0,O=!1;function k(e,t){if(!u.closestPointToPoint(e,C,void 0,t))return 1/0;let n=C.faceIndex*3;g.setFromAttributeAndIndices(o,d.getX(n),d.getX(n+1),d.getX(n+2)),g.getNormal(h);let r=e.x-C.point.x,i=e.y-C.point.y,a=e.z-C.point.z,s=h.x*r+h.y*i+h.z*a>=0;return C.distance>1e-6&&h.set(r,i,a).multiplyScalar((s?1:-1)/C.distance),s?C.distance:-C.distance}function A(e,t,n,i){let a=k(e,n),o=a-t;if(o>=0)return o;if(S.copy(C.point).addScaledVector(h,t),i!==void 0&&a<0&&g.getBarycoord(C.point,_)){O||=(r.computeVertexNormals(),!0);let n=r.getAttribute(`normal`),s=C.faceIndex*3;b.set(0,0,0);for(let e=0;e<3;e++)b.addScaledVector(x.fromBufferAttribute(n,d.getX(s+e)),_.getComponent(e));b.normalize();let c=Math.max(0,h.dot(b)),l=Math.min(1,-a/t)*Math.min(1,2*c);b.lerp(h,1-l).normalize(),e.addScaledVector(b,-o/Math.max(.65,h.dot(b)));let u=k(e,i);if(u>=t)return o;if(u>=0)return S.copy(e),e.copy(C.point).addScaledVector(h,t),k(e,i)<u&&e.copy(S),o}return e.copy(S),o}function j(e,t,n){return A(e,t,n)<0}return{get posedSkin(){return o.array},projectPoint:j,separate:A,get skinTravel(){return D},resetMotion(){s.set(o.array)},update(t,r,i){if(w=i,n)return;s.set(o.array),I(e,t,r,o.array,f);let a=0,l=o.array;for(let e=0;e<s.length;e+=3){let t=l[e]-s[e],n=l[e+1]-s[e+1],r=l[e+2]-s[e+2];a=Math.max(a,t*t+n*n+r*r)}let d=Math.sqrt(a);D+=d,T||=(s.set(l),!0),d>0&&(O=!1),c.refit(),u.refit(d)},project(e,t,n=.2,r,i,a=1){let c=t*3;m.fromArray(e,c),r&&(m.x+=w[c]-r[c],m.y+=w[c+1]-r[c+1],m.z+=w[c+2]-r[c+2]);let l=m.x,u=m.y,f=m.z;if(!j(m,n,t))return!1;if(i&&g.getBarycoord(C.point,_)){let r=Math.hypot(m.x-l,m.y-u,m.z-f);v.set(e[c]-i[c],e[c+1]-i[c+1],e[c+2]-i[c+2]);for(let e=0;e<3;e++){let t=d.getX(3*C.faceIndex+e),n=_.getComponent(e)*a;v.x-=n*(o.getX(t)-s[3*t]),v.y-=n*(o.getY(t)-s[3*t+1]),v.z-=n*(o.getZ(t)-s[3*t+2])}v.addScaledVector(h,-v.dot(h));let p=v.length();if(p>1e-6){let e=p<=zt.static*r?1:zt.kinetic*r/p;m.addScaledVector(v,-e),j(m,n,t)}}return e[c]+=m.x-l,e[c+1]+=m.y-u,e[c+2]+=m.z-f,!0},dispose(){r.dispose()}}}var X=[],Ut=X,Wt=Math.PI*(3-Math.sqrt(5));for(let e=0;e<32;e++){let t=(e+.5)/32,n=Math.sqrt(1-t*t),r=e*Wt,i=n*Math.cos(r),a=n*Math.sin(r);X.push(i,t,a,-i,-t,-a)}function Gt(e){let t=S,n=new Uint8Array(t.parents.length),r=t.jointIds.get(e+`_wrist`);for(let e=0;e<n.length;e++)n[e]=e===r||t.parents[e]>=0&&n[t.parents[e]]?1:0;let i=[],a=t.asset.influencesPerVertex;for(let e=0;e<t.asset.vertexCount;e++){let r=0;for(let i=e*a;i<(e+1)*a;i++)r+=n[t.skinIndices[i]]*t.skinWeights[i];r>=.5&&i.push(e)}return i}function Kt(e){let t=Gt(e).map(e=>3*e),n=new Float64Array(X.length/3),r=new y,i=new y;return{update(e){n.fill(-1/0),r.setScalar(1/0),i.setScalar(-1/0);for(let a of t){let t=e[a],o=e[a+1],s=e[a+2];r.x=Math.min(r.x,t),r.y=Math.min(r.y,o),r.z=Math.min(r.z,s),i.x=Math.max(i.x,t),i.y=Math.max(i.y,o),i.z=Math.max(i.z,s);for(let e=0,r=0;e<n.length;e++,r+=3)n[e]=Math.max(n[e],X[r]*t+X[r+1]*o+X[r+2]*s)}},project(e,t){if(e.x<r.x-t||e.x>i.x+t||e.y<r.y-t||e.y>i.y+t||e.z<r.z-t||e.z>i.z+t)return!1;let a=-1/0,o=0;for(let r=0,i=0;r<n.length;r++,i+=3){let s=X[i]*e.x+X[i+1]*e.y+X[i+2]*e.z-n[r];if(s>=t)return!1;s>a&&(a=s,o=i)}let s=t-a;return e.x+=X[o]*s,e.y+=X[o+1]*s,e.z+=X[o+2]*s,!0}}}var qt={handCm:.5,skinCm:.22};function Jt(e,t,n=!0){let r=[];for(let i of e){let e=i.mesh.name.startsWith(`knit:sleeve`),{columns:a,rows:o}=i.mesh.geometry.userData.drapeGrid,s=a+1,c=n&&e?i.mesh.name.endsWith(`left`)?`left`:`right`:void 0;function l(e,n=!0){let a=0;for(let n=e*4;n<e*4+4;n++)a+=i.weights[n]**2*t[i.ids[n]];a>0&&r.push({panel:i,vertex:e,inverseMass:a,side:c,exactSkin:n})}for(let t=0;t<=a;t++){if(l((o+1)*s+t),t%2!=0&&t!==a)continue;let n=Math.min(o,e?18:8);for(let e=0;e<=n;e+=2)l(e*s+t);if(e)for(let e=n+2;e<o;e+=2)l(e*s+t,!1)}}return r}function Yt(e,t,n,r=!0,i){let a=r?{left:Kt(`l`),right:Kt(`r`)}:void 0,o=Jt(t,n,r).map(({panel:e,vertex:t,inverseMass:n,side:r,exactSkin:i})=>({panel:e,vertex:t,inverseMass:n,hand:a&&r?a[r]:void 0,exactSkin:i})),s=i?Array.from(i,e=>o[e]):o,c=new Float32Array(s.length*3),l=new y;return{update(){a&&(a.left.update(e.posedSkin),a.right.update(e.posedSkin));for(let e=0;e<s.length;e++){let t=s[e];t.panel.readPose(t.vertex,l).toArray(c,e*3)}},project(t,r,i){for(let a=0;a<s.length;a++){let{panel:{ids:o,weights:u},vertex:d,inverseMass:f,hand:p,exactSkin:m}=s[a];if(!i&&!p)continue;l.fromArray(c,a*3);let h=d*4;for(let e=h;e<h+4;e++){let n=o[e]*3,i=u[e];l.x+=i*(t[n]-r[n]),l.y+=i*(t[n+1]-r[n+1]),l.z+=i*(t[n+2]-r[n+2])}let g=l.x,_=l.y,v=l.z,y=p?.project(l,qt.handCm),b=i&&m&&e.projectPoint(l,qt.skinCm,n.length+a);if(!y&&!b)continue;let x=(l.x-g)/f,S=(l.y-_)/f,C=(l.z-v)/f;for(let e=h;e<h+4;e++){let r=o[e],i=r*3,a=n[r]*u[e];t[i]+=a*x,t[i+1]+=a*S,t[i+2]+=a*C}}}}}function Xt(e,t){let n=[],r=[],i=[];for(let t of e){let{mesh:e}=t,{columns:a,rows:o,lipRows:s}=e.geometry.userData.drapeGrid,c=a+1,l=e.geometry.getAttribute(`fittedPosition`),u=new Map;function d(e,r){let i=e*c+r,a=u.get(i);return a===void 0&&(a=n.length,u.set(i,a),n.push({panel:t,vertex:i})),a}let f=(e,t,n)=>{let r=[];for(let i=e;i<t;i+=n)r.push(i);return r.push(t),r};if(e.name.startsWith(`knit:sleeve`)){let t=e.name.endsWith(`left`)?1:-1;for(let e of f(0,o-1,3))for(let n of f(0,a,2))Math.min(n,a-n)>a*.28||r.push({index:d(e,n),side:t,gap:.38*Math.min(1,(o-e)/4)})}else if(e.name===`knit:front`||e.name===`knit:back`){let e=o+s+2,t=l.count/c-1;for(let[n,r]of[[0,o],[e,t]]){let e=f(n,r,3);for(let t of[0,a]){let r=Math.sign(l.getX(n*c+t)),o=Math.ceil(a*.35),s=f(t?a-o:0,t?a:o,2);for(let t=1;t<e.length;t++)for(let n=1;n<s.length;n++){let a=d(e[t-1],s[n-1]),o=d(e[t-1],s[n]),c=d(e[t],s[n-1]),l=d(e[t],s[n]);i.push({a,b:o,c,side:r},{a:o,b:l,c,side:r})}}}}}let a=new Float32Array(n.length*3),o=new Float32Array(a.length),s=new y,c=new Float32Array(t.length),l=new Uint16Array(t.length),u=new Int32Array(16),d=new Float64Array(16),f=new Map,p=[],m=(e,t,n)=>(e+1024)*2048+t+(n>0?8388608:0);function h(e,s,h){for(let t=0;t<n.length;t++){let{panel:r,vertex:i}=n[t],c=3*t,l=a[c],u=a[c+1],d=a[c+2];for(let t=i*4;t<i*4+4;t++){let n=3*r.ids[t],i=r.weights[t];l+=i*(e[n]-s[n]),u+=i*(e[n+1]-s[n+1]),d+=i*(e[n+2]-s[n+2])}o[c]=l,o[c+1]=u,o[c+2]=d}for(let e of p)f.get(e).length=0;p.length=0;for(let e=0;e<i.length;e++){let t=i[e],n=t.a*3,r=t.b*3,a=t.c*3,s=o[n+1],c=o[r+1],l=o[a+1],u=o[n+2],d=o[r+2],h=o[a+2],g=Math.floor(Math.min(s,c,l)/4),_=Math.floor(Math.max(s,c,l)/4),v=Math.floor(Math.min(u,d,h)/4),y=Math.floor(Math.max(u,d,h)/4);for(let n=g;n<=_;n++)for(let r=v;r<=y;r++){let i=m(n,r,t.side),a=f.get(i);a||(a=[],f.set(i,a)),a.length||p.push(i),a.push(e)}}c.fill(0),l.fill(0);for(let{index:e,side:a,gap:s}of r){let r=e*3,p=o[r],g=o[r+1],_=o[r+2],v=f.get(m(Math.floor(g/4),Math.floor(_/4),a));if(!v)continue;let y=-1/0,b=-1,x=0,S=0;for(let e of v){let t=i[e],n=3*t.a,r=3*t.b,s=3*t.c,c=o[n+1],l=o[n+2],u=o[r+1]-c,d=o[r+2]-l,f=o[s+1]-c,p=o[s+2]-l,m=u*p-d*f;if(Math.abs(m)<1e-5)continue;let h=((g-c)*p-(_-l)*f)/m,v=(u*(_-l)-d*(g-c))/m;if(h<0||v<0||h+v>1)continue;let C=o[r]-o[n],w=o[s]-o[n],T=a*(o[n]+h*C+v*w);T>y&&(y=T,b=e,x=h,S=v)}if(b<0)continue;let C=y-a*p+s;if(h){C>0&&h.touching++,C>s+.05&&h.crossing++,h.deepestCm=Math.max(h.deepestCm,C-s);continue}if(C<=0)continue;let w=0;function T(e,r){let{panel:i,vertex:a}=n[e];for(let e=a*4;e<a*4+4;e++){let n=i.ids[e],a=r*i.weights[e];if(!a||!t[n])continue;let o=0;for(;o<w&&u[o]!==n;)o++;o===w&&(u[w]=n,d[w++]=0),d[o]+=a}}let E=i[b];T(e,1),T(E.a,x+S-1),T(E.b,-x),T(E.c,-S);let D=0;for(let e=0;e<w;e++)D+=t[u[e]]*d[e]**2;let O=Math.min(C,1.2)/(D+.005);for(let e=0;e<w;e++){let n=u[e],r=t[n]*d[e]*O;c[n]+=r*a,l[n]++}}if(!h)for(let t=0;t<l.length;t++)l[t]&&(e[t*3]+=c[t]/l[t])}return{update(){for(let e=0;e<n.length;e++){let{panel:t,vertex:r}=n[e];t.readPose(r,s).toArray(a,e*3)}},project(e,t){h(e,t)},measure(e,t){let n={probes:r.length,touching:0,crossing:0,deepestCm:-1/0};return h(e,t,n),n},sizes:{samples:n.length,probes:r.length,faces:i.length}}}function Zt(e){let t={box:new Float32Array(6),count:e.length};if(e.length<=6)return t.faces=e,t;let n=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let t of e)for(let e=0;e<3;e++){let i=t.box[e]+t.box[e+3];n[e]=Math.min(n[e],i),r[e]=Math.max(r[e],i)}let i=r.map((e,t)=>e-n[t]),a=i.indexOf(Math.max(...i)),o=(n[a]+r[a])/2,s=[],c=[];for(let t of e)(t.box[a]+t.box[a+3]<o?s:c).push(t);if(Math.min(s.length,c.length)*8<e.length){e.sort((e,t)=>e.box[a]+e.box[a+3]-t.box[a]-t.box[a+3]);let t=e.length>>1;s=e.slice(0,t),c=e.slice(t)}return t.left=Zt(s),t.right=Zt(c),t}function Qt(e){let t=e.box;if(e.faces){t[0]=t[1]=t[2]=1/0,t[3]=t[4]=t[5]=-1/0;for(let n of e.faces)for(let e=0;e<3;e++)t[e]=Math.min(t[e],n.box[e]),t[e+3]=Math.max(t[e+3],n.box[e+3])}else{let n=e.left,r=e.right;Qt(n),Qt(r);for(let e=0;e<3;e++)t[e]=Math.min(n.box[e],r.box[e]),t[e+3]=Math.max(n.box[e+3],r.box[e+3])}}function $t(e,t,n){return t[4]>=e[1]&&t[1]<=e[4]&&t[5]>=e[2]&&t[2]<=e[5]&&(n>0?t[3]+.1>=e[0]&&t[0]-4<=e[3]:t[0]-.1<=e[3]&&t[3]+4>=e[0])}function en(e,t,n=!1){let r=.035,i=4.5,a=[],o=[-1,1].map(e=>({side:e,sleeves:[],torso:[]})),s=new Map,c=[],l=[],u=[],d=[],f=new y,p=new y,m=[];for(let t of e){let e=t.mesh,n=e.geometry.userData.drapeGrid,r=n.columns+1,i=e.name.startsWith(`knit:sleeve`),h=e.geometry.getAttribute(`fittedPosition`),g=n.rows+n.lipRows+2,_=new Map;function v(e,o,v,y){let b=e*r+o,x=_.get(b);if(x!==void 0)return x;f.fromBufferAttribute(h,b);let S=f.toArray().map(e=>Math.round(e*1e3)).join(`,`),C=s.get(S),w=i?n.rows:e>=g?e:n.rows,T=i?o:y,E=f.distanceTo(p.fromBufferAttribute(h,w*r+T)),D=Math.min(1,E/1.5),O=i?1:2;C===void 0?(C=s.size,s.set(S,C),c.push(D),l.push(i?v:-v),u.push(O),m.push(a.length),d.push([])):(u[C]|=O,c[C]=u[C]===3?0:Math.min(c[C],D));let k=a.length;return _.set(b,k),a.push({panel:t,vertex:b,group:C}),k}let y=[[0,n.rows],[n.rows+1,g-1]];i||y.push([g,h.count/r-1]);for(let[t,s]of y)for(let c of[0,n.columns]){let l=i?e.name.endsWith(`left`)?1:-1:Math.sign(h.getX(t*r+c)),u=i?n.columns/2:Math.ceil(n.columns*.3),m=c?n.columns-u:0,g=o[+(l===1)],_=i?g.sleeves:g.torso,y=Math.ceil(u/4),b=_.length;for(let e=t;e<s;e++)for(let n=m;n<m+u;n++){let r=v(e,n,l,c),i=v(e,n+1,l,c),o=v(e+1,n,l,c),s=v(e+1,n+1,l,c),u=b+Math.floor((e-t)/4)*y+Math.floor((n-m)/4);(_[u]??={box:new Float32Array(6),faces:[],vertices:[],frame:-1}).faces.push({points:[r,i,o],side:l,box:new Float32Array(6),uy:0,uz:0,vy:0,vz:0,valid:!1},{points:[i,o,s],side:l,box:new Float32Array(6),uy:0,uz:0,vy:0,vz:0,valid:!1});for(let[e,t]of[[r,i],[r,o]]){let n=a[e],r=a[t];f.fromBufferAttribute(h,n.vertex),p.fromBufferAttribute(h,r.vertex);let i=.42*f.distanceTo(p);d[n.group].push({group:r.group,falloff:i}),d[r.group].push({group:n.group,falloff:i})}}}}let h=new Float32Array(3*a.length),g=new Float32Array(s.size);for(let e of o)for(let t of[...e.torso,...e.sleeves])t.vertices=[...new Set(t.faces.flatMap(e=>e.points))];let _=[],v=[],b=0,x=new Float64Array(9),S=new Float64Array(3),C=new Uint32Array(6),w=new Float64Array(6),T=new Float64Array(6),E=new Float64Array(6);function D(e){let t=e;for(let e=0;e<6;e++){let n=C[e];t+=r*w[e]*M[n],T[e]=0}if(t<=0)return;let a=n?2:1;for(let e=0;e<a&&!(n&&t<1e-5);e++){for(let t=0;t<6;t++){let n=C[t];E[t]=i*(e===0?Math.min(M[n],c[n]):c[n])}for(let e=0;e<6;e++){let e=0;for(let t=0;t<6;t++)T[t]<E[t]&&(e+=w[t]*w[t]*M[C[t]]);if(e<1e-10)break;let n=t/e,r=0;for(let e=0;e<6;e++){let t=Math.min(E[e]-T[e],n*w[e]*M[C[e]]);T[e]+=t,r+=w[e]*t}if(t-=r,t<1e-5)break}}for(let e=0;e<6;e++){let t=C[e];g[t]=Math.max(g[t],T[e])}}function O(e,t){let n=e.points,i=t.points,o=3*n[0],s=3*i[0],c=h[o],l=h[o+1],u=h[o+2],d=h[s],f=h[s+1],p=h[s+2],m=h[3*n[1]]-c,g=h[3*n[2]]-c,_=h[3*i[1]]-d,v=h[3*i[2]]-d,y=-1/0;for(let r=0;r<3;r++){let i=3*n[r],a=h[i+1]-f,o=h[i+2]-p,s=a*t.uy+o*t.uz,c=a*t.vy+o*t.vz;x[3*r]=1-s-c,x[3*r+1]=s,x[3*r+2]=c,S[r]=e.side*(d+s*_+c*v-h[i]),y=Math.max(y,S[r])}if(y<-2*r)return;for(let e=0;e<3;e++)if(x[e]<0&&x[3+e]<0&&x[6+e]<0)return;for(let e=0;e<3;e++)C[e]=a[n[e]].group,C[e+3]=a[i[e]].group;let b=0;function T(e,t,n){let i=S[e]+n*(S[t]-S[e]);if(!(i<=-2*r)){if(n===0||n===1){let r=1<<(n===0?e:t);if(b&r)return;b|=r}for(let r=0;r<3;r++){w[r]=r===e?1-n:r===t?n:0;let i=x[3*e+r],a=x[3*t+r];w[3+r]=Math.max(0,i+n*(a-i))}D(i)}}for(let e=0;e<3;e++){let t=(e+1)%3,n=0,r=1;for(let i=0;i<3;i++){let a=x[3*e+i],o=x[3*t+i];if(a<0&&o<0){n=1/0;break}a<0?n=Math.max(n,a/(a-o)):o<0&&(r=Math.min(r,a/(a-o)))}n>r||(T(e,t,n),r>n&&T(e,t,r))}for(let t=0;t<3;t++){let n=3*i[t],a=h[n+1]-l,o=h[n+2]-u,s=a*e.uy+o*e.uz,d=a*e.vy+o*e.vz;if(s<0||d<0||s+d>1)continue;let f=e.side*(h[n]-c-s*m-d*g);f<=-2*r||(w[0]=1-s-d,w[1]=s,w[2]=d,w.fill(0,3),w[3+t]=1,D(f))}}let k=[],A=new Uint8Array(s.size);function j(){k.length=0;for(let e=0;e<g.length;e++)g[e]>0&&(k.push(e),A[e]=1);for(let e=0;e<k.length;e++){let t=k[e],n=g[t];A[t]=0;for(let{group:e,falloff:r}of d[t]){let t=Math.fround(Math.min(n-r,i*Math.min(c[e],M[e])));t<=g[e]||(g[e]=t,A[e]||(k.push(e),A[e]=1))}}}let M=Float32Array.from(c),N=new Float32Array(s.size);function ee(){if(!t)return!1;let e=!1;for(let n=0;n<g.length;n++){let r=g[n];if(r<.001||r<=N[n])continue;let a=m[n]*3,o=l[n],s=2e5+n;if(f.set(h[a]+o*r,h[a+1],h[a+2]),!t.projectPoint(f,.18,s)){N[n]=r;continue}let u=N[n],d=r;for(let e=0;e<6;e++){let e=(u+d)/2;f.set(h[a]+o*e,h[a+1],h[a+2]),t.projectPoint(f,.18,s)?d=e:u=e}c[n]=u/i,N[n]=1/0,e=!0}return e}function P(e,t,n){if($t(e.box,t.box,n)){if(e.faces&&t.faces){for(let r of e.faces)if(r.valid)for(let e of t.faces)e.valid&&$t(r.box,e.box,n)&&O(r,e)}else!t.faces&&(e.faces||t.count>e.count)?(P(e,t.left,n),P(e,t.right,n)):(P(e.left,t,n),P(e.right,t,n))}}function te(e){if(e.frame!==b){e.frame=b;for(let t of e.faces){let e=t.points,n=3*e[0],r=3*e[1],i=3*e[2],a=h[r+1]-h[n+1],o=h[r+2]-h[n+2],s=h[i+1]-h[n+1],c=h[i+2]-h[n+2],l=a*c-o*s;t.valid=Math.abs(l)>1e-9,t.valid&&(t.uy=c/l,t.uz=-s/l,t.vy=-o/l,t.vz=a/l);for(let e=0;e<3;e++)t.box[e]=Math.min(h[n+e],h[r+e],h[i+e]),t.box[e+3]=Math.max(h[n+e],h[r+e],h[i+e])}e.tree?Qt(e.tree):e.tree=Zt(e.faces)}}function F(e){let t=e.box;t[0]=t[1]=t[2]=1/0,t[3]=t[4]=t[5]=-1/0;for(let n of e.vertices){let e=n*3;for(let n=0;n<3;n++){let r=h[e+n];t[n]=Math.min(t[n],r),t[n+3]=Math.max(t[n+3],r)}}}return{update(){b++;for(let e=0;e<a.length;e++){let{panel:t,vertex:n}=a[e],r=n*3,i=e*3;h[i]=t.surfacePositions[r],h[i+1]=t.surfacePositions[r+1],h[i+2]=t.surfacePositions[r+2]}_.length=0;for(let{side:e,sleeves:t,torso:n}of o){for(let e of t)F(e);for(let e of n)F(e);t.sort((e,t)=>e.box[1]-t.box[1]),n.sort((e,t)=>e.box[1]-t.box[1]),v.length=0;let r=0;for(let i of t){for(;r<n.length&&n[r].box[1]<=i.box[4];)v.push(n[r++]);let t=0;for(let n of v)n.box[4]<i.box[1]||(v[t++]=n,$t(i.box,n.box,e)&&(te(i),te(n),_.push(i,n)));v.length=t}}for(let e=0;e<c.length;e++)c[e]=n&&M[e]>0?1:M[e];if(N.fill(0),_.length){for(let e=0;e<3;e++){g.fill(0);for(let e=0;e<_.length;e+=2){let t=_[e];P(t.tree,_[e+1].tree,t.faces[0].side)}if(j(),!ee())break}for(let{panel:e,vertex:t,group:n}of a)e.contactOffsets[3*t]+=l[n]*Math.min(g[n],i*c[n])}}}}function tn(e,t){let n=new y,r=.23,i=e.map(({surfacePositions:e})=>new Float64Array(4*e.length/3)),a=e.reduce((e,t)=>e+t.surfacePositions.length/3,0);return function(o){let s=8192,c=t.skinTravel;for(let[l,{mesh:u,contactOffsets:d,surfacePositions:f}]of e.entries()){let e=i[l],p=o?.drawn[l],m=o?.posed[l],h=o?.still[l];d.fill(0);for(let i=0,o=0,l=0;o<f.length;i++,o+=3,l+=4,s++){let g,_,v;p?(g=p[o],_=p[o+1],v=p[o+2]):(u.getVertexPosition(i,n),g=n.x,_=n.y,v=n.z);let y=g,b=_,x=v,S=e[l+3]-c,C=g-e[l],w=_-e[l+1],T=v-e[l+2];if(S<=0||C*C+w*w+T*T>=S*S){let o=t.separate(n.set(g,_,v),h?r+Math.min(0,h[i]):r,s,s+a);e[l]=g,e[l+1]=_,e[l+2]=v,e[l+3]=c+o-1e-4,o<0&&(y=n.x,b=n.y,x=n.z)}m?(d[o]=y-m[o],d[o+1]=b-m[o+1],d[o+2]=x-m[o+2]):(d[o]=y-g,d[o+1]=b-_,d[o+2]=x-v),f[o]=y,f[o+1]=b,f[o+2]=x}}}}var nn={least:.55,most:1.6};function rn(e,t,n){n.fill(0);for(let r=0;r<t.length;r+=3){let i=3*t[r],a=3*t[r+1],o=3*t[r+2],s=e[a]-e[i],c=e[a+1]-e[i+1],l=e[a+2]-e[i+2],u=e[o]-e[i],d=e[o+1]-e[i+1],f=e[o+2]-e[i+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;n[i]+=p,n[i+1]+=m,n[i+2]+=h,n[a]+=p,n[a+1]+=m,n[a+2]+=h,n[o]+=p,n[o+1]+=m,n[o+2]+=h}for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e],n[e+1],n[e+2])||1;n[e]/=t,n[e+1]/=t,n[e+2]/=t}}function an(e,t,n){let r=e.length/3,i=Float32Array.from(e),a=Array.from({length:r},()=>new Set);for(let e=0;e<t.length;e+=3)for(let n=0;n<3;n++){let r=t[e+n],i=t[e+(n+1)%3];r!==i&&(a[r].add(i),a[i].add(r))}let o=new Float64Array(3*r),s=new Float64Array(3*r);rn(i,t,o);let c=new Uint32Array(r+1),l=[],u=[],d=new Float64Array(6*r),f=new Uint8Array(r);for(let e=0;e<r;e++){let t=o[3*e],n=o[3*e+1],r=o[3*e+2],s=Math.abs(t)<.6?[1,0,0]:[0,1,0],p=s[0]*t+s[1]*n+s[2]*r,m=s[0]-p*t,h=s[1]-p*n,g=s[2]-p*r,_=Math.hypot(m,h,g)||1;m/=_,h/=_,g/=_;let v=n*g-r*h,y=r*m-t*g,b=t*h-n*m;d.set([m,h,g,v,y,b],6*e);let x=0,S=0,C=0,w=[];for(let t of a[e]){let n=i[3*t]-i[3*e],r=i[3*t+1]-i[3*e+1],a=i[3*t+2]-i[3*e+2],o=n*m+r*h+a*g,s=n*v+r*y+a*b,c=1/Math.max(1e-4,n*n+r*r+a*a);x+=c*o*o,S+=c*o*s,C+=c*s*s,w.push([t,o,s,c])}let T=x*C-S*S;f[e]=+(T>.02*(x+C)**2&&t*t+n*n+r*r>.5);for(let[t,n,r,i]of w)l.push(t),u.push(f[e]?i*(C*n-S*r)/T:0,f[e]?i*(x*r-S*n)/T:0);c[e+1]=l.length}let p=n.map(({weights:e})=>{let t=new Float32Array(e.length);for(let n=0;n<t.length;n+=4){let r=e[n+1]+e[n+3],i=e[n+2]+e[n+3];r=r*r*(3-2*r),i=i*i*(3-2*i),t[n]=(1-r)*(1-i),t[n+1]=r*(1-i),t[n+2]=(1-r)*i,t[n+3]=r*i}return t}),m=new Float64Array(12*r);function h(e){rn(e,t,s);for(let t=0;t<r;t++){let n=3*t,r=s[n],a=s[n+1],f=s[n+2],p=6*t,h=0,g=0,_=0,v=0,y=0,b=0;for(let r=c[t];r<c[t+1];r++){let t=3*l[r],i=u[2*r],a=u[2*r+1],o=e[t]-e[n],s=e[t+1]-e[n+1],c=e[t+2]-e[n+2];h+=i*o,g+=i*s,_+=i*c,v+=a*o,y+=a*s,b+=a*c}let x=h*r+g*a+_*f;h-=x*r,g-=x*a,_-=x*f,x=v*r+y*a+b*f,v-=x*r,y-=x*a,b-=x*f;let S=Math.hypot(h,g,_),C=Math.hypot(v,y,b);if(S<1e-6||C<1e-6||r*r+a*a+f*f<.5)m.set([1,0,0,0,1,0,0,0,1],12*t);else{let e=Math.min(nn.most,Math.max(nn.least,S))/S,i=Math.min(nn.most,Math.max(nn.least,C))/C;h*=e,g*=e,_*=e,v*=i,y*=i,b*=i;let s=d[p],c=d[p+1],l=d[p+2],u=d[p+3],x=d[p+4],w=d[p+5],T=o[n],E=o[n+1],D=o[n+2],O=12*t;m[O]=h*s+v*u+r*T,m[O+1]=h*c+v*x+r*E,m[O+2]=h*l+v*w+r*D,m[O+3]=g*s+y*u+a*T,m[O+4]=g*c+y*x+a*E,m[O+5]=g*l+y*w+a*D,m[O+6]=_*s+b*u+f*T,m[O+7]=_*c+b*x+f*E,m[O+8]=_*l+b*w+f*D}let w=12*t,T=i[n],E=i[n+1],D=i[n+2];m[w+9]=e[n]-(m[w]*T+m[w+1]*E+m[w+2]*D),m[w+10]=e[n+1]-(m[w+3]*T+m[w+4]*E+m[w+5]*D),m[w+11]=e[n+2]-(m[w+6]*T+m[w+7]*E+m[w+8]*D)}}return{update(e,t){h(e),n.forEach(({ids:e,rest:n},r)=>{let i=t[r],a=p[r];for(let t=0,r=0,o=0;r<i.length;t++,r+=3,o+=4){let t=n[r],s=n[r+1],c=n[r+2],l=0,u=0,d=0;for(let n=o;n<o+4;n++){let r=a[n];if(!r)continue;let i=12*e[n];l+=r*(m[i]*t+m[i+1]*s+m[i+2]*c+m[i+9]),u+=r*(m[i+3]*t+m[i+4]*s+m[i+5]*c+m[i+10]),d+=r*(m[i+6]*t+m[i+7]*s+m[i+8]*c+m[i+11])}i[r]=l,i[r+1]=u,i[r+2]=d}})}}}function on({mesh:e,surfacePositions:t,contactOffsets:n},r){let{columns:i,rows:a,lipRows:o,armholeSteps:s}=e.geometry.userData.drapeGrid,c=e.geometry.getAttribute(`knitPattern`),l=e.geometry.getAttribute(`knitAssemblyPin`),u=i+1,d=t.slice(),f=[1,u,u-1,-1,-u,1-u],m=new y,h=new y,g=new y,_=new p,v=new y,b=new y;function x(e,a){let o=e*u,s=(a+1)*u,p=new Float32Array(s*f.length),y=new Float32Array(s*3),x=new Float64Array(f.length),S=new Float64Array(f.length),C=[];for(let e=2;e<a-1;e++)for(let t=2;t<i-1;t++){let n=e*u+t,r=n+o;if(l?.getX(r))continue;let i=c.getX(r),a=c.getY(r),s=0,m=!0;for(let e=0;e<f.length;e++){let t=r+f[e],n=r+f[(e+1)%f.length],o=c.getX(t)-i,l=c.getY(t)-a,u=c.getX(n)-i,d=c.getY(n)-a,p=o*d-l*u,h=Math.sign(p);if(Math.abs(p)<1e-9||s&&h!==s){m=!1;break}s=h,x[e]=Math.hypot(o,l),S[e]=Math.abs(p)/(x[e]*Math.hypot(u,d)+o*u+l*d)}if(!m)continue;let h=0;for(let e=0;e<f.length;e++){let t=(S[e]+S[(e+f.length-1)%f.length])/x[e];p[n*f.length+e]=t,h+=t}if(!(!Number.isFinite(h)||h<=0)){for(let e=0;e<f.length;e++)p[n*f.length+e]/=h;v.fromArray(d,3*(r+1)).sub(g.fromArray(d,3*(r-1))),b.fromArray(d,3*(r+u)).sub(g.fromArray(d,3*(r-u))).cross(v),!(b.lengthSq()<1e-12)&&(b.normalize().toArray(y,3*n),C.push(n))}}let w=new Float32Array(s*3);for(let e=0;e<22;e++){let e=0;for(let n of C){let r=3*n,i=3*o+r,a=0,s=0,c=0;for(let e=0;e<f.length;e++){let r=p[n*f.length+e],o=i+3*f[e];a+=r*(t[o]-t[i]),s+=r*(t[o+1]-t[i+1]),c+=r*(t[o+2]-t[i+2])}b.fromArray(y,r),v.set(a,s,c),v.addScaledVector(b,-b.dot(v)),e=Math.max(e,v.lengthSq()),v.multiplyScalar(.75).toArray(w,r)}if(e<1e-8)break;for(let e of C){let n=3*e,r=3*o+n;t[r]+=w[n],t[r+1]+=w[n+1],t[r+2]+=w[n+2]}}for(let e of C){let s=o+e,c=3*s;m.fromArray(t,c);let l=m.distanceToSquared(g.fromArray(d,c));if(l<1e-12)continue;let p=s;for(;;){let e=Math.floor((p-o)/u),t=(p-o)%u;if(e<=1||e>=a-1||t<=1||t>=i-1)break;let n=p;for(let e of f){let t=m.distanceToSquared(g.fromArray(d,3*(p+e)));t<l&&(l=t,n=p+e)}if(n===p)break;p=n}h.fromArray(d,3*p),_.a.copy(h);for(let e=0;e<f.length;e++){_.b.fromArray(d,3*(p+f[e])),_.c.fromArray(d,3*(p+f[(e+1)%f.length])),_.closestPointToPoint(m,g);let t=m.distanceToSquared(g);t<l&&(l=t,h.copy(g))}r.projectPoint(h,.23),h.toArray(t,c),n[c]+=h.x-d[c],n[c+1]+=h.y-d[c+1],n[c+2]+=h.z-d[c+2]}}x(0,a),e.name.startsWith(`knit:sleeve`)||x(a+o+2,s)}function sn(e){let{geometry:t}=e,n=t.getAttribute(`position`).array,r=t.getAttribute(`skinIndex`).array,i=t.getAttribute(`skinWeight`).array,a=(t.morphAttributes.position??[]).map(e=>e.array),o=new Float64Array(n.length),c=new Uint32Array(n.length/3),l=3*a.length,u=new Uint32Array(c.length),d=[],f=0,p=[],m=[],h=0;return{beginFrame(e,t){p=e,m=t,h++},readPose(t,g){if(!p.length)return s.prototype.getVertexPosition.call(e,t,g);let _=t*3;if(c[t]===h)return g.fromArray(o,_);let v=u[t]?u[t]-1:f++,y=Math.floor(v/128),b=v%128*l,x=d[y]??=new Float32Array(128*l);if(!u[t]){u[t]=v+1;for(let e=0,t=b;e<a.length;e++,t+=3)x[t]=a[e][_],x[t+1]=a[e][_+1],x[t+2]=a[e][_+2]}let S=0,C=0,w=0;for(let e=0,t=b;e<a.length;e++,t+=3){let n=m[e];S+=x[t]*n,C+=x[t+1]*n,w+=x[t+2]*n}let T=n[_]+S,E=n[_+1]+C,D=n[_+2]+w,O=0,k=0,A=0;for(let e=t*4;e<t*4+4;e++){let t=i[e];if(!t)continue;let n=p[r[e]].elements;O+=t*(n[0]*T+n[4]*E+n[8]*D+n[12]),k+=t*(n[1]*T+n[5]*E+n[9]*D+n[13]),A+=t*(n[2]*T+n[6]*E+n[10]*D+n[14])}return o[_]=O,o[_+1]=k,o[_+2]=A,c[t]=h,g.set(O,k,A)}}}function cn(e,t,n=[]){let r=Math.min(e,Math.max(1,t)),i=Array.from({length:r+1},(t,n)=>Math.round(n*e/r));return[...new Set([...i,...n])].sort((e,t)=>e-t)}function ln(e){let t=new Uint16Array(e[e.length-1]+1);for(let n=0;n<e.length-1;n++)t.fill(n,e[n],e[n+1]+1);return t}function un(e,t,n){return Math.hypot(e.getX(t)-e.getX(n),e.getY(t)-e.getY(n),e.getZ(t)-e.getZ(n))}function dn(e,t,n,r,i,a){for(let o=1;o<i.length;o++){let s=n+i[o-1]*r,c=n+i[o]*r,l=0;for(let n=s+r;n<=c;n+=r)l+=un(e,t+n-r,t+n),a[n]=l;for(let e=s+r;e<c;e+=r)a[e]=l>1e-7?a[e]/l:(e-s)/(c-s);a[c]=+(o===i.length-1)}}function fn(e,t){let n=t.charts.find(t=>t.panel===e.name.slice(5)),r=De(t,n.panel),i=at(r,n,t.yarn),a=ae(n),o=ie(n),s=e.geometry.getAttribute(`uv`),c=e.geometry.getAttribute(`knitCourse`);return function(e,t,n,l){let u=t.length*n.length,d=new Float32Array(u),f=new Float32Array(u);for(let i=0;i<u;i++){let u=(e+t[Math.floor(i/n.length)])*l+n[i%n.length],p=Math.max(0,Math.min(r.height-1,s.getY(u)*r.height));f[i]=p;let m=c.getX(u),h=m<.5,g=Math.floor(p)*4+(h?0:2),_=a[g],v=a[g+1],y=Math.min(1,Math.max(0,h?m*2:m*2-1)),b=Math.min(1,Math.min(y,1-y)*(v-_)/3),x=p<o?0:b*b*(3-2*b);d[i]=Math.max(_,Math.min(v-1e-4,(_+y*(v-_))*(1-x)+s.getX(u)*r.width*x))}return function(e,t,n){let r=i((d[e]+d[t])/2,(f[e]+f[t])/2,Math.max(2,Math.abs(d[e]-d[t])/2),Math.max(2,Math.abs(f[e]-f[t])/2)),a=r.course*(1+r.floatCoverage);return{modulus:n===`course`?a:n===`wale`?r.wale:Math.sqrt(a*r.wale),mass:r.mass,floatCoverage:n===`course`?r.floatCoverage:0}}}}function pn(e,t){let n=[],r=[],i=[],a=[],o=new Map,s=[],c=new Set,l=[],u=new y;function d(e,t,n,r,i,a){if(e===t)return;let o=Math.min(e,t)+`:`+Math.max(e,t)+`:`+n;c.has(o)||(c.add(o),s.push({a:e,b:t,kind:n,mid:r,restCm:i,fabric:a}))}for(let s of e){let e=s.geometry.userData.drapeGrid,c=e.columns+1,f=s.geometry.getAttribute(`fittedPosition`),p=s.name.startsWith(`knit:sleeve`),m=s.geometry.getAttribute(`knitPattern`),h=s.geometry.getAttribute(`knitAssemblyPin`),g=t.previewMode===`instructions`?fn(s,t):void 0,_=new Uint16Array(f.count*4),v=new Float32Array(_.length),y={mesh:s,ids:_,weights:v,contactOffsets:new Float32Array(f.count*3),surfacePositions:new Float32Array(f.count*3),...sn(s)};r.push(y);let{shoulderColumns:b}=e,x=cn(e.columns,16,[2,e.columns-2,e.armholeSteps,e.columns-e.armholeSteps,b,e.columns-b]),S=x.filter(t=>t<=e.armholeSteps),C=p?[e.rows-1,e.rows-3,e.rows-5]:[];function w(t,r,s){let S=x.length,C=r.length,w=new Uint16Array(S*C);for(let[l,d]of r.entries())for(let[r,m]of x.entries()){let g=(t+d)*c+m;u.fromBufferAttribute(f,g);let _=[u.x,u.y,u.z].map(e=>Math.round(e*1e3)).join(`,`),v=o.get(_);if(v===void 0){v=n.length,o.set(_,v),n.push({panel:y,vertex:g}),i.push(u.x,u.y,u.z);let t=Math.min(m,e.columns-m),r=s&&d===e.armholeSteps&&t>=b,c=p&&d===e.rows&&b===0&&t>=e.armholeSteps;a.push(r||c?0:1)}h?.getX(g)&&(a[v]=0),w[l*S+r]=v}function T(n,i){let a=r[Math.floor(n/S)],o=r[Math.floor(i/S)],s=(t+a)*c+x[n%S],l=(t+o)*c+x[i%S];return t===0&&Math.max(a,o)<=e.patternRows?Math.hypot(m.getX(s)-m.getX(l),m.getY(s)-m.getY(l)):un(f,s,l)}let E=g?.(t,r,x,c);function D(e,t,n){d(w[e],w[t],n,void 0,T(e,t),E?.(e,t,n))}for(let e of[1,S]){let t=e===1?S:C,n=e===1?C:S,r=new Float64Array(t);for(let i=0;i<n;i++){let n=e===1?i*S:i;for(let i=1;i<t;i++)r[i]=r[i-1]+T(n+(i-1)*e,n+i*e);for(let i=2;i<t;i*=2)for(let a=0;a+i<t;a+=i/2){let t=1.07*(r[a+i]-r[a]);d(w[n+a*e],w[n+(a+i)*e],`reach`,void 0,t)}}}for(let e=0;e<C;e++)for(let t=0;t<S;t++){let n=e*S+t,r=w[n];if(t+1<S&&D(n,n+1,`course`),e+1<C&&D(n,n+S,`wale`),t+2<S&&d(r,w[n+2],`bend`,w[n+1]),e+2<C&&d(r,w[n+2*S],`bend`,w[n+S]),t+1===S||e+1===C)continue;let i=w[n+1],a=w[n+S],o=w[n+S+1];D(n,n+S+1,`shear`),D(n+1,n+S,`shear`),p?l.push(r,i,a,i,o,a):l.push(r,a,i,i,a,o)}let O=ln(x),k=ln(r),A=t*c,j=new Float32Array(c*k.length),M=new Float32Array(j.length);for(let e=0;e<k.length;e++)dn(f,A,e*c,1,x,j);for(let e=0;e<c;e++)dn(f,A,e,c,r,M);for(let e=0;e<k.length;e++)for(let n=0;n<c;n++){let r=e*c+n,i=j[r],a=M[r],o=k[e]*S+O[n],s=((t+e)*c+n)*4;_[s]=w[o],_[s+1]=w[o+1],_[s+2]=w[o+S],_[s+3]=w[o+S+1],v[s]=(1-i)*(1-a),v[s+1]=i*(1-a),v[s+2]=(1-i)*a,v[s+3]=i*a}}w(0,cn(e.rows,Math.round(e.rows/7),C),!1);let T=e.rows+1,E=T+e.lipRows+1;for(let e=T;e<E;e++)_.copyWithin(e*c*4,0,c*4),v.copyWithin(e*c*4,0,c*4);p||w(E,S,!0)}return{sources:n,maps:r,rest:Float32Array.from(i),freedom:Float32Array.from(a),links:s,triangles:l}}function mn(e,t,n){n.fill(0);for(let r=0;r<t.length;r+=3){let i=t[r]*3,a=t[r+1]*3,o=t[r+2]*3,s=e[a]-e[i],c=e[a+1]-e[i+1],l=e[a+2]-e[i+2],u=e[o]-e[i],d=e[o+1]-e[i+1],f=e[o+2]-e[i+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;for(let e=r;e<r+3;e++){let r=t[e]*3;n[r]+=p,n[r+1]+=m,n[r+2]+=h}}for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e],n[e+1],n[e+2])||1;n[e]/=t,n[e+1]/=t,n[e+2]/=t}}var hn=`
attribute vec4 knitDrapeIds;
attribute vec4 knitDrapeWeights;
attribute vec3 knitDrapeContact;
uniform sampler2D knitDrape;
vec3 knitDrapeField(int row) {
  vec3 sum = vec3(0.);
  for (int i = 0; i < 4; i++)
    sum += knitDrapeWeights[i] * texelFetch(knitDrape, ivec2(int(knitDrapeIds[i]),row),0).xyz;
  return sum;
}
`;function gn(e,t,n,r=!1){let i=t.onBeforeCompile,a=t.customProgramCacheKey();e.onBeforeCompile=(e,a)=>{i.call(t,e,a),e.uniforms.knitDrape={value:n};let o=`normalize(objectNormal) + knitDrapeField(1)`,s=r?`dot(knitSettledNormal, knitSettledNormal) > 0.25 ? knitSettledNormal : `+o:o;e.vertexShader=(r?`attribute vec3 knitSettledNormal;
`:``)+hn+e.vertexShader.replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
transformed += knitDrapeField(0) + knitDrapeContact;`).replace(`#include <skinnormal_vertex>`,`#include <skinnormal_vertex>
objectNormal = `+s+`;`)},e.customProgramCacheKey=()=>a+(r?`:drape-settled`:`:drape-1`)}function _n({mesh:e,ids:t,weights:n,contactOffsets:r},i,a,o){let s=e.getVertexPosition;return e.getVertexPosition=function(e,s){i(e,s);for(let r=e*4;r<e*4+4;r++){let e=t[r]*o,i=n[r];s.x+=a[e]*i,s.y+=a[e+1]*i,s.z+=a[e+2]*i}return s.x+=r[3*e],s.y+=r[3*e+1],s.z+=r[3*e+2],s},()=>{e.getVertexPosition=s}}function vn({mesh:e,ids:t,weights:n,contactOffsets:r,settledNormals:i},o,s,c){let l=e.material,u=e.customDepthMaterial,d=e.customDistanceMaterial,f=Object.create(l,{userData:{value:{}}}).clone();f.userData=l.userData,f instanceof T&&l instanceof T&&(f.uniforms={...l.uniforms}),gn(f,l,o,!!i),i&&e.geometry.setAttribute(`knitSettledNormal`,new a(i,3)),e.material=f,e.customDepthMaterial=s,e.customDistanceMaterial=c,e.geometry.setAttribute(`knitDrapeIds`,new a(t,4)),e.geometry.setAttribute(`knitDrapeWeights`,new a(n,4)),e.geometry.setAttribute(`knitDrapeContact`,new a(r,3).setUsage(M));let p=e.raycast,m=e.boundingSphere;e.geometry.boundingSphere&&(e.boundingSphere=e.geometry.boundingSphere.clone());let h=-1;return e.raycast=function(e,t){h!==o.version&&(this.computeBoundingSphere(),this.boundingBox&&this.computeBoundingBox(),h=o.version),p.call(this,e,t)},()=>{e.raycast=p,e.material=l,e.boundingSphere=m,e.customDepthMaterial=u,e.customDistanceMaterial=d,e.geometry.dispose(),e.geometry.deleteAttribute(`knitDrapeIds`),e.geometry.deleteAttribute(`knitDrapeWeights`),e.geometry.deleteAttribute(`knitDrapeContact`),i&&e.geometry.deleteAttribute(`knitSettledNormal`),f.dispose()}}function yn(e,t,n){let r=new A(t,n,2,g,f);r.needsUpdate=!0;let i=new j({depthPacking:k}),a=new h;gn(i,i,r),gn(a,a,r);let o=e.map(e=>vn(e,r,i,a)),s=e.map(({mesh:e})=>e.geometry.getAttribute(`knitDrapeContact`));return{update(){r.needsUpdate=!0;for(let e of s)e.clearUpdateRanges(),e.needsUpdate=!0},dispose(){o.splice(0).forEach(e=>e()),r.dispose(),i.dispose(),a.dispose()}}}function bn(e){let t=[];return e.traverse(e=>{e instanceof s&&e.geometry.userData.drapeGrid&&t.push(e)}),t}function xn(e,t){let n=[e[0].geometry.userData.drapeShapeKey,t.yarn.id,t.design.bodyStitch,Ct(t.yarn,t.design.bodyStitch)];return t.previewMode===`instructions`&&n.push(`instructions`,e.map(e=>De(t,e.name.slice(5)).signature)),JSON.stringify(n)}var Sn=60,Z=48;function Cn(e,t){return 2*L*10/e.stitchesPer10cm*(t===`tubular`?4:t===`rolled`?2:3)}function wn(e,t,n,r,i){if(!e.length)return null;let{sources:a,maps:o,rest:s,freedom:c,links:l,triangles:u}=i??pn(e,n),d=Ct(n.yarn,n.design.bodyStitch),f=xn(e,n),p=new Mt({rest:s,freedom:c,links:l,material:d}),m=new Float32Array(s.length),h=new Float32Array(s.length),g=new Float32Array(s.length),_=a.length,v=new Float32Array(_*4*2),b=o.map(e=>_n(e,e.readPose,p.offsets,3)),x=Ht(t,s,r),S=new y,C=r?void 0:Rt(o,t),w=Yt(x,o,c,!r),T=Xt(o,c),E=en(o,x,n.previewMode===`instructions`),D=tn(o,x);function O(e,t,n=!1){C?.update(e,n);for(let n of o)n.beginFrame(e,t);a.forEach(({panel:e,vertex:t},n)=>{e.readPose(t,S).toArray(m,n*3)}),x.update(e,t,m),w.update(),T.update()}function k(e,t,n,r,i,a=!0,o){if(o)for(let n=0;n<_;n++)o[n]&&c[n]&&x.project(e,n,void 0,t);else{C?.project(e,n),T.project(e,t);for(let n=0;n<_;n++)c[n]&&x.project(e,n,void 0,t,r,i);w.project(e,t,a)}}function A(e=!1){if(D(),e&&r)for(let e of o)on(e,x);E.update(),r&&ee(),mn(m,u,h),mn(p.positions,u,g);for(let e=0;e<_;e++)for(let t=0;t<3;t++){let n=e*3+t;v[e*4+t]=p.offsets[n],v[(e+_)*4+t]=c[e]>0?g[n]-h[n]:0}}let j=o.map(({mesh:e})=>{let{columns:t,rows:r,lipRows:i}=e.geometry.userData.drapeGrid,a=t+1,o=(r+1)*a,s=o+i*a,c=e.geometry.getAttribute(`fittedPosition`),l=Cn(n.yarn,e.name.startsWith(`knit:sleeve`)?n.design.cuff:n.design.hem),u=Math.floor(t/2),d=un(c,o+u,s+u);return{first:o,edge:s,stride:a,scale:d>.05?Math.min(2,l/d):1}}),M=new y,N=new y;function ee(){o.forEach(({mesh:e,contactOffsets:t},n)=>{let{first:r,edge:i,stride:a,scale:o}=j[n];for(let n=r;n<i;n++)e.getVertexPosition(i+(n-r)%a,M),e.getVertexPosition(n,N).sub(M).multiplyScalar(o-1),t[3*n]+=N.x,t[3*n+1]+=N.y,t[3*n+2]+=N.z})}let P;function te(){let e=o.map(({mesh:e,surfacePositions:t})=>{let n=new Float32Array(t.length);for(let t=0;t<n.length/3;t++)e.getVertexPosition(t,S).toArray(n,3*t);return n}),t=o.map(({readPose:e,surfacePositions:t})=>{let n=new Float32Array(t.length);for(let t=0;t<n.length/3;t++)e(t,S).toArray(n,3*t);return n}),n=8192,r=e.map(e=>Float32Array.from({length:e.length/3},(t,r)=>x.separate(S.fromArray(e,3*r),.23,n++)));P={surface:an(p.positions,u,o.map(({ids:t,weights:n},r)=>({ids:t,weights:n,rest:e[r]}))),drawn:e.map(e=>e.slice()),posed:t,still:r}}function F(e){P||te();let{surface:t,drawn:n,posed:r}=P;return p.positions.set(e),t.update(e,n),p.offsets.fill(0),v.fill(0),D(P),E.update(),o.forEach(({contactOffsets:e},t)=>{for(let i=0;i<e.length;i++)n[t][i]=r[t][i]+e[i]}),n}function I(e,t){P=void 0;for(let t=0;t<e;t+=6)p.advance(Math.min(6,e-t)/Sn,m,k,!!r);A(t)}return{key:f,count:_,field:v,surfaces:o,target:m,triangles:u,settle:I,hold:te,follow:F,adopt(e,t=!1){P=void 0,p.positions.set(e);for(let e=0;e<m.length;e++)p.offsets[e]=p.positions[e]-m[e];A(t)},reset(e,t,n=!1){O(e,t,!0),x.resetMotion(),p.reset(m,k),I(n?Z:0,n)},advance(e,t,n,r){O(t,n),p.advance(e,m,k,!1,r),A()},saveState:()=>({motion:p.saveState(),shapeAndMaterial:f}),restoreState:e=>e.shapeAndMaterial===f&&p.restoreState(e.motion),getStats(){let e=0,t=0;for(let n=0;n<p.offsets.length;n+=3){let r=p.offsets[n]**2+p.offsets[n+1]**2+p.offsets[n+2]**2;e=Math.max(e,r),t+=r}return{previewMode:n.previewMode??`standard`,nodes:_,links:l.length,maxOffsetCm:Math.sqrt(e),rmsOffsetCm:Math.sqrt(t/_)}},dispose(){b.splice(0).forEach(e=>e()),x.dispose()}}}function Tn(e){let t=new y,n=new y,r=new y,i=e.map(({mesh:e})=>new Float32Array(3*e.geometry.getAttribute(`position`).count)),a=i.map(e=>new Float32Array(e.length)),o;function s(){let t=new Map;return e.forEach(({mesh:e},n)=>{let{columns:r,rows:a,lipRows:o}=e.geometry.userData.drapeGrid,s=r+1,c=i[n].length/3;for(let e=0;e<c;e++){let l=Math.floor(e/s),u=e%s;if(!(u===0||u===r||l===0||l===a||l===a+1||l===a+o+1||l===a+o+2||e>=c-s))continue;let d=i[n],f=3*e,p=Math.round(d[f]*1e3)+`,`+Math.round(d[f+1]*1e3)+`,`+Math.round(d[f+2]*1e3),m=t.get(p);m?m.push([n,f]):t.set(p,[[n,f]])}}),[...t.values()].filter(e=>e.length>1)}return function(c){let l=i;c&&(i=c),e.forEach(({mesh:e},n)=>{if(!c)for(let r=0;r<i[n].length/3;r++)e.getVertexPosition(r,t).toArray(i[n],3*r);mn(i[n],e.geometry.index.array,a[n])}),(!c||!o)&&(o=s());for(let e of o){r.set(0,0,0);for(let[t,i]of e)r.add(n.fromArray(a[t],i));r.normalize();for(let[t,n]of e)r.toArray(a[t],n)}return i=l,a}}var En=e=>Tn(e)();function Dn(e,t,n,r,i,a){let o=pn(bn(e),n),s=wn(bn(e),t,n,r,o);if(!s)return null;let c=Nt(e,n),l=s.surfaces.map(e=>({...e,settledNormals:new Float32Array(e.contactOffsets.length)})),u=yn(l,s.field,s.count),d=0,f=0,p=!1,m=Tn(l);function h(e){l.forEach(({mesh:t,settledNormals:n},r)=>{e?n.set(e[r]):n.fill(0),t.geometry.getAttribute(`knitSettledNormal`).needsUpdate=!0})}return s.reset(i,a),{pin(){d===Z&&h(),d&&(s.reset(i,a),c?.reset(),u.update()),d=f=0,p=!1},release(e){if(d===Z)return!1;f=e===void 0?Z:f+e*Sn;let t=Math.min(Z,Math.floor(f+1e-8));return t===d||(s.settle(t-d,t===Z),c?.advance(t-d,1/Sn),d=t,d===Z&&h(m()),u.update(),d<Z)},get settled(){return d===Z},topology:o,field:s.field,show(e){d===Z&&(p?(h(m(s.follow(e))),u.update()):(s.hold(),p=!0))},dispose(){u.dispose(),s.dispose()}}}function On(e,t,n,r,i,a){let o=wn(bn(e),t,n,r);if(!o)return null;try{o.reset(i,a,!0);let e=En(o.surfaces);return{key:o.key,field:o.field,stats:o.getStats(),panels:o.surfaces.map(({ids:t,weights:n,contactOffsets:r},i)=>({ids:t,weights:n,contactOffsets:r,settledNormals:e[i]}))}}finally{o.dispose()}}function kn(e,t,n){let{field:r}=t,i=e.map((e,n)=>({mesh:e,...t.panels[n]})),a=i.map(e=>{let i=sn(e.mesh);return i.beginFrame(t.frame,n),_n(e,i.readPose,r,4)}),o=yn(i,r,t.stats.nodes);return{state:t,dispose(){o.dispose(),a.forEach(e=>e())}}}function An(e,t,n,r,i,a){if(!a||a.form!==n||a.frame!==r)return null;let o=bn(e);return!o.length||a.key!==xn(o,t)?null:kn(o,a,i)}function jn(e,t,n,r,i,a,o){let s=An(e,n,r,i,a,o);if(s)return s;let c=On(e,t,n,r,i,a);return c&&kn(bn(e),{...c,form:r,frame:i},a)}function Mn(e,t,n,r,i,a,o){let s=wn(bn(e),t,n,r,o);if(!s)return null;s.reset(i,a);let c=s.surfaces.map(e=>({...e,settledNormals:new Float32Array(e.contactOffsets.length)})),l=yn(c,s.field,s.count),u=Tn(c),d=!1;return{count:s.count,target:s.target,triangles:s.triangles,show(e){let t=d?s.follow(e):void 0;d||(s.adopt(e,!0),s.hold()),u(t).forEach((e,t)=>{c[t].settledNormals.set(e),c[t].mesh.geometry.getAttribute(`knitSettledNormal`).needsUpdate=!0}),d=!0,l.update()},dispose(){l.dispose(),s.dispose()}}}var Nn={body:!0,cuffs:!0,sleeves:!0,openings:!0};function Pn(){let{asset:e}=S;if(e.influencesPerVertex!==4)throw Error(`The knit GPU world expects four skin influences per vertex.`);return{vertexCount:e.vertexCount,jointCount:e.jointNames.length,skinIndices:S.skinIndices,skinWeights:S.skinWeights,modes:N,indices:S.indices,clusterPositions:S.base,hands:{vertices:[Gt(`l`),Gt(`r`)],directions:Ut}}}function Fn(e){return te(E(e))}function In(e){let t=e.length,n=N.length,r=new Float32Array(3*t),i=new Uint16Array(4*t),a=new Float32Array(4*t),o=new Float32Array(3*t*n);return e.forEach(({panel:{mesh:e},vertex:t},s)=>{let{geometry:c}=e,l=c.getAttribute(`position`).array,u=c.getAttribute(`skinIndex`).array,d=c.getAttribute(`skinWeight`).array,f=c.morphAttributes.position??[];if(f.length!==n)throw Error(`Knit panel is not bound to the idle correctives.`);for(let e=0;e<3;e++)r[3*s+e]=l[3*t+e];for(let e=0;e<4;e++)i[4*s+e]=u[4*t+e],a[4*s+e]=d[4*t+e];for(let e=0;e<n;e++)for(let r=0;r<3;r++)o[(s*n+e)*3+r]=f[e].array[3*t+r]}),{base:r,joints:i,weights:a,morphs:o}}function Ln(e,t,n){let r=Jt(e,t),i=n?r.filter((e,t)=>n.has(t)):r,a=i.length,o=new Uint16Array(4*a),s=new Float32Array(4*a);return i.forEach(({panel:e,vertex:t},n)=>{for(let r=0;r<4;r++)o[4*n+r]=e.ids[4*t+r],s[4*n+r]=e.weights[4*t+r]}),{ids:o,weights:s,inverseMass:Float32Array.from(i,e=>e.inverseMass),hand:Uint8Array.from(i,e=>e.side===`left`?1:e.side===`right`?2:0),exactSkin:Uint8Array.from(i,e=>+e.exactSkin),skin:In(i)}}function Rn(e,t,n,r,i=4){let a=n.length,o=new Float32Array(a),s=new Uint8Array(a),c=Array.from({length:a},()=>new Map),l=Ht(r,t),u=new y,d=new Float32Array(a).fill(NaN),f=(e,t,n)=>l.separate(u.set(e,t,n),0),p=e=>Number.isNaN(d[e])?d[e]=f(t[3*e],t[3*e+1],t[3*e+2]):d[e];for(let[t,{panel:r,vertex:i,side:a,exactSkin:l}]of Jt(e,n).entries()){let e=4*i;if(a)for(let t=e;t<e+4;t++)r.weights[t]>.05&&(s[r.ids[t]]=a===`left`?1:2);if(!l)continue;let n=r.mesh.geometry.getAttribute(`fittedPosition`),u=0;for(let t=e;t<e+4;t++)r.weights[t]&&(u+=r.weights[t]*p(r.ids[t]));let d=u-f(n.getX(i),n.getY(i),n.getZ(i))+qt.skinCm-Bt.clearanceCm;for(let n=e;n<e+4;n++)if(r.weights[n]>=.2){let e=r.ids[n];o[e]=Math.max(o[e],Math.min(1,d));let a=d+.001*r.weights[n],s=Math.floor(i/(r.mesh.geometry.userData.drapeGrid.columns+1)),l=c[e].get(s);(!l||a>l.depth)&&c[e].set(s,{depth:a,index:t})}}return l.dispose(),{clearance:o,hand:s,worst:c.flatMap(e=>[...e.values()].sort((e,t)=>t.depth-e.depth).slice(0,i).map(e=>e.index))}}function zn(e){let t=e.mesh.geometry.userData.drapeGrid.columns+1,n=new Map;for(let t=0;t<e.ids.length/4;t++)for(let r=4*t;r<4*t+4;r++)e.weights[r]===1&&n.set(t,e.ids[r]);return{stride:t,rows:[...new Set([...n.keys()].map(e=>Math.floor(e/t)))].sort((e,t)=>e-t),columns:[...new Set([...n.keys()].map(e=>e%t))].sort((e,t)=>e-t),node:(e,r)=>n.get(e*t+r)}}function Bn(e,t){let n=new Int16Array(t).fill(-1);for(let t of e){if(t.mesh.name!==`knit:front`&&t.mesh.name!==`knit:back`)continue;let e=zn(t);e.rows.forEach((t,r)=>{for(let i of e.columns){let a=e.node(t,i);a!==void 0&&(n[a]<0||r<n[a])&&(n[a]=r)}})}return n}function Vn(e,t){return Ft(e).map(({indices:e,joints:n})=>({ring:e,joints:n,bind:Lt(t,n).flatMap(e=>[e.x,e.y,e.z])}))}function Hn(e,t){let n=[],r=[],i=new Set;for(let t of e){let e=t.mesh.name;if(e!==`knit:front`&&e!==`knit:back`)continue;let{columns:n,rows:a,lipRows:o}=t.mesh.geometry.userData.drapeGrid,s=zn(t),c=t.mesh.geometry.getAttribute(`fittedPosition`),l=a+o+2,u=c.count/s.stride-1,d=Math.ceil(n*.35);for(let[e,t]of[[0,a],[l,u]]){let a=s.rows.filter(n=>n>=e&&n<=t);for(let t of[0,n]){let o=Math.sign(c.getX(e*s.stride+t)),l=s.columns.filter(e=>t?e>=n-d:e<=d);for(let e=1;e<a.length;e++){let t=[];for(let n=1;n<l.length;n++){let r=s.node(a[e-1],l[n-1]),o=s.node(a[e-1],l[n]),c=s.node(a[e],l[n-1]),u=s.node(a[e],l[n]);if(r!==void 0&&o!==void 0&&c!==void 0&&u!==void 0){r!==o&&o!==c&&r!==c&&t.push(r,o,c),o!==u&&u!==c&&o!==c&&t.push(o,u,c);for(let e of[r,o,c,u])i.add(e)}}t.length&&o&&r.push({side:o,faces:t})}}}}for(let r of e){if(!r.mesh.name.startsWith(`knit:sleeve`))continue;let{columns:e,rows:a}=r.mesh.geometry.userData.drapeGrid,o=zn(r),s=r.mesh.name.endsWith(`left`)?1:-1,c=new Set;for(let r of o.rows)for(let l of o.columns){let u=o.node(r,l);u===void 0||r>a-1||Math.min(l,e-l)>e*.28||!t[u]||i.has(u)||c.has(u)||(c.add(u),n.push({node:u,side:s,gap:.38*Math.min(1,(a-r)/4)}))}}return{probes:n,strips:r}}function Un(e,t,n,r,i={}){let{maps:a}=e;if(!a)throw Error(`The knit GPU world needs the garment panels for its contact stages.`);let o=Nn.openings?Rn(a,e.rest,e.freedom,n,i.edgeProbesPerNode):void 0;return{rest:e.rest,freedom:e.freedom,links:e.links,material:t,skin:In(e.sources),body:r,contactTriangles:Vt(n,e.rest),openings:Nn.openings&&i.probes!==!1?Ln(a,e.freedom):void 0,hemRows:Bn(a,e.freedom.length),edges:o,edgeProbes:o&&Ln(a,e.freedom,new Set(o.worst)),cuffs:Nn.cuffs?Vn(a,n):void 0,sleeves:Nn.sleeves?Hn(a,e.freedom):void 0}}var Wn=3e38;function Gn(e,t){let n=new Uint32Array(t*3),r=[],i=new Uint32Array(3);return e.forEach((e,t)=>{i.fill(0);for(let t of e)for(let e=0;e<3;e++)i[e]|=n[t*3+e];let a=-1;for(let e=0;e<r.length&&e<96;e++)i[e>>5]>>>(e&31)&1||(a<0||r[e].length<r[a].length)&&(a=e);if(a<0){if(r.length>=96)throw Error(`Knit grid needs more constraint colours than supported.`);a=r.length,r.push([])}r[a].push(t);for(let t of e)n[t*3+(a>>5)]|=1<<(a&31)}),r}function Kn(e,t,n){let r=t.length/3,i=new Float64Array(r*3);for(let n=0;n<r;n++)for(let r=0;r<3;r++)i[3*n+r]=(e[3*t[3*n]+r]+e[3*t[3*n+1]+r]+e[3*t[3*n+2]+r])/3;let a=[],o=[];return(function e(t,r){if(r===n){o.push(a.length,t.length),a.push(...t);return}let s=0,c=-1;for(let e=0;e<3;e++){let n=1/0,r=-1/0;for(let a of t)n=Math.min(n,i[3*a+e]),r=Math.max(r,i[3*a+e]);r-n>c&&(c=r-n,s=e)}t.sort((e,t)=>i[3*e+s]-i[3*t+s]||e-t);let l=t.length>>1;e(t.slice(0,l),r+1),e(t.slice(l),r+1)})(Array.from({length:r},(e,t)=>t),0),{order:Uint32Array.from(a),ranges:Uint32Array.from(o)}}var qn=new Float32Array(1),Jn=new Uint32Array(qn.buffer),Q=e=>(qn[0]=e,Jn[0]);function Yn(e,t,n){let r=e.openings,i=e.freedom.length,a=r?r.inverseMass.length:0,o={count:0,colours:[],skin:[],records:[],weights:[],joints:[],skinWeights:[],bases:[],morphs:[],order:new Uint32Array};if(!r||!a)return o;if(r.ids.length!==4*a||r.weights.length!==4*a||r.hand.length!==a||r.exactSkin.length!==a||r.skin.base.length!==3*a||r.skin.joints.length!==4*a||r.skin.weights.length!==4*a||r.skin.morphs.length!==3*a*t)throw Error(`Invalid knit opening probes.`);for(let t=0;t<i;t++)if(e.freedom[t]!==0&&e.freedom[t]!==1)throw Error(`Knit opening probes expect nodes that are either free or pinned.`);let s=Array.from({length:a},(e,t)=>{let a=[],o=[];for(let e=4*t;e<4*t+4;e++){let t=r.ids[e],n=r.weights[e];if(!(t>=0&&t<i)||!Number.isFinite(n))throw Error(`Invalid knit opening probe node.`);if(n===0)continue;let s=a.indexOf(t);s<0?(a.push(t),o.push(n)):o[s]+=n}if(!a.length||!(r.inverseMass[t]>0))throw Error(`A knit opening probe moves no node.`);if(r.hand[t]>2||r.hand[t]&&!n)throw Error(`Knit opening probe needs the rig's hand envelopes.`);return{ids:a,weights:o}}),c=Gn(s.map(e=>e.ids),i),l={...o,count:a,colours:[]},u=[];for(let e of c){l.colours.push(u.length,e.length);for(let n of e){let{ids:e,weights:i}=s[n],a=t=>e[t]??e[0],o=!!r.exactSkin[n],c=r.hand[n]|(o?4|l.skin.length<<3:0);o&&l.skin.push(u.length),u.push(n),l.records.push((a(0)|a(1)<<16)>>>0,(a(2)|a(3)<<16)>>>0,Q(r.inverseMass[n]),c>>>0);for(let e=0;e<4;e++)l.weights.push(Q(i[e]??0));for(let e=0;e<4;e++)l.joints.push(r.skin.joints[4*n+e]),l.skinWeights.push(Q(r.skin.weights[4*n+e]));l.bases.push(Q(r.skin.base[3*n]),Q(r.skin.base[3*n+1]),Q(r.skin.base[3*n+2]),0);for(let e=0;e<t;e++){let i=(n*t+e)*3;l.morphs.push(Q(r.skin.morphs[i]),Q(r.skin.morphs[i+1]),Q(r.skin.morphs[i+2]),0)}}}return l.order=Uint32Array.from(u),l}function Xn(e,t=!0){let n=new Map,r=e=>`${Math.min(e.a,e.b)}:${Math.max(e.a,e.b)}`;if(t)for(let t of e)t.reachSquared&&!t.cm&&t.alpha===0&&!n.has(r(t))&&n.set(r(t),t);let i=new Map;for(let t of e){let e=t.cm&&!t.reachSquared?n.get(r(t)):void 0;e&&(i.set(t,e),n.delete(r(t)))}let a=new Set(i.values()),o=e.filter(e=>!a.has(e));return{rows:o,carried:o.map(e=>i.get(e))}}function Zn(e,t,n=1024){let r=new Set,i=Math.PI*(3-Math.sqrt(5));for(let a=0;a<n;a++){let o=1-2*(a+.5)/n,s=Math.sqrt(1-o*o),c=s*Math.cos(a*i),l=s*Math.sin(a*i),u=-1/0,d=-1;for(let n=0;n<t.length;n++){let r=3*t[n],i=c*e[r]+o*e[r+1]+l*e[r+2];i>u&&(u=i,d=n)}d>=0&&r.add(d)}return[...r].sort((e,t)=>e-t).map(e=>t[e])}function Qn(e,t,n=!1){let r=e.compressionAlpha!==e.alpha;if(r&&Math.abs(e.compressionAlpha*t/e.alpha-1)>1e-9)throw Error(`Unexpected knit compression compliance.`);if(e.cm&&(e.length!==0||Math.abs(e.ca+e.cb+1)>1e-9))throw Error(`Unexpected knit bending row.`);if(!e.cm&&(e.ca!==1||e.cb!==-1))throw Error(`Unexpected knit distance row.`);let i=+!!e.cm|(e.reachSquared?2:0)|(r?4:0)|(Number.isFinite(e.stretchLimit)?0:8)|(n?16:0);if(n&&(!e.cm||Number.isFinite(e.stretchLimit)))throw Error(`Only a bending row can carry a reach row.`);return[(e.a/3|e.b/3<<16)>>>0,((e.cm?e.mid/3:0)|i<<16)>>>0,Q(e.cm?e.ca:e.length),Q(e.alpha)]}function $n(e,t={}){let{rig:n,bodies:r,garments:i}=e,a=Array.from(e.instances),o=n.modes.length,s=n.vertexCount;if(!i.length||!a.length)throw Error(`A knit world needs at least one garment and one instance.`);if(n.skinIndices.length!==4*s||n.skinWeights.length!==4*s||n.modes.some(e=>e.length!==3*s))throw Error(`Invalid knit rig.`);if(r.some(e=>e.length!==3*s))throw Error(`Invalid wearer surface.`);if(a.some(e=>!Number.isInteger(e)||e<0||e>=i.length))throw Error(`Invalid knit instance.`);let c=[],l=[],u={},d=(e,t)=>{for(let n=0;n<t.length;n++)e.push(t[n])},f=e=>{u[e]=c.length},p=e=>{u[e]=l.length},m=i.map(e=>{let i=e.freedom.length;if(i>65535)throw Error(`A knit garment is limited to 65535 nodes.`);if(e.skin.base.length!==3*i||e.skin.joints.length!==4*i||e.skin.weights.length!==4*i||e.skin.morphs.length!==3*i*o)throw Error(`Invalid knit garment skin binding.`);if(!(e.body>=0&&e.body<r.length))throw Error(`Invalid knit garment body.`);let{inverseMass:a,constraints:s}=jt(e),c=t.hemBend,l=e.hemRows;if(c&&c.scale!==1&&l)for(let e of s){let t=l[e.a/3];e.cm&&t>=0&&t<c.rows&&l[e.b/3]===t&&l[e.mid/3]===t&&(e.alpha/=c.scale,e.compressionAlpha=e.alpha)}let{rows:u,carried:d}=Xn(s,t.fuseReach??!0);return{n:i,inverseMass:a,all:s,constraints:u,carried:d,colours:Gn(u.map(e=>e.cm?[e.a/3,e.b/3,e.mid/3]:[e.a/3,e.b/3]),i),probes:Yn(e,o,!!n.hands)}}),h=Math.max(...m.map(e=>e.colours.length)),g=t.clusterDepth??Math.max(4,Math.round(Math.log2(n.indices.length/3/32)));if(g<4||g>12)throw Error(`Invalid wearer cluster depth.`);let _=Kn(n.clusterPositions,n.indices,g),v=n.indices.length/3,y=_.ranges.length/2,b=Math.ceil(v/32),x=(e,t,n)=>(e*s+t)*s+n,S=new Map;_.order.forEach((e,t)=>S.set(x(n.indices[3*e],n.indices[3*e+1],n.indices[3*e+2]),t));let C=new Uint32Array(a.length),w=new Uint32Array(a.length),T=0,E=0,D=a.map((e,t)=>{C[t]=T,w[t]=m[e].n,T+=m[e].n;let n=E;return E+=m[e].constraints.length,n}),O=new Uint32Array(a.length),k=new Uint32Array(a.length),A=new Uint32Array(a.length),j=0,M=T,N=0;a.forEach((e,t)=>{let n=m[e].probes;O[t]=j,k[t]=n.count,j+=n.count,A[t]=M,M+=n.skin.length,N=Math.max(N,m[e].n+n.skin.length)});let ee=0,P=0,te=a.map(e=>{let t=[ee,P];return ee+=i[e].sleeves?.probes.length??0,P+=i[e].sleeves?.strips.length??0,t});f(`INSTANCE`),a.forEach((e,t)=>c.push(e,C[t],D[t],O[t],A[t],te[t][0],te[t][1],0)),f(`GARMENT`);let F=c.length;for(let e=0;e<i.length*24;e++)c.push(0);let I=[],ne=0,re=0,ie=0,ae=t.compressionRatio??Ot,oe=1/0,se=0,ce=[],le=[],L=[],R=[],ue=[],de=[],fe=[],pe=[],me=[],he=[],ge=[],_e=[],ve=[],ye=[],be=[],xe=[],Se=[],Ce=[],we=[],Te=[],z=[],Ee=[],B=[],V=[],De=[];i.forEach((e,r)=>{let{n:i,inverseMass:a,all:s,constraints:l,carried:u,colours:f,probes:p}=m[r],h=[],g=s.filter(e=>Number.isFinite(e.stretchLimit)&&!e.reachSquared&&!e.cm),_=Gn(g.map(e=>[e.a/3,e.b/3]),i),v=[i,ne,re,l.length,ie,f.length,e.body,r*b,ce.length/4,le.length/2,_.length,ve.length/4,p.count,ge.length/2,p.colours.length/2,_e.length,p.skin.length],y=e.cuffs??[],C=e=>{if(!(Number.isInteger(e)&&e>=0&&e<i))throw Error(`Invalid knit contact node.`);return e};if(y.length>2||y.some(e=>e.ring.length<3||e.ring.length>65535||e.joints.length!==7||e.bind.length!==21||!e.bind.every(Number.isFinite)||e.joints.some(e=>!(e>=0&&e<n.jointCount))))throw Error(`Invalid knit cuff.`);v.push(z.length,(y[0]?.ring.length??0)|(y[1]?.ring.length??0)<<16);for(let e=0;e<2;e++){for(let t of y[e]?.ring??[])z.push(C(t));for(let t=0;t<7;t++)Ee.push(Q(y[e]?.bind[3*t]??0),Q(y[e]?.bind[3*t+1]??0),Q(y[e]?.bind[3*t+2]??0),y[e]?.joints[t]??0)}let w=e.sleeves,T=[...w?.strips??[]].sort((e,t)=>t.side-e.side),E=T.filter(e=>e.side>0).length;if(v.push(B.length/4,w?.probes.length??0,De.length/2,E|T.length-E<<16),T.length>65535||T.some(e=>e.side!==1&&e.side!==-1||e.faces.length%3))throw Error(`Invalid knit torso strips.`);for(let e of w?.probes??[]){if(e.side!==1&&e.side!==-1||!Number.isFinite(e.gap))throw Error(`Invalid knit sleeve probe.`);B.push(C(e.node),e.side>0?0:1,Q(e.gap),0)}for(let e of T){De.push(V.length/4,e.faces.length/3);for(let t=0;t<e.faces.length;t+=3)V.push(C(e.faces[t]),C(e.faces[t+1]),C(e.faces[t+2]),0)}if(e.edges&&(e.edges.clearance.length!==i||e.edges.hand.length!==i))throw Error(`Invalid knit edge nodes.`);for(let t=0;t<i;t++){let r=e.edges?.clearance[t]??0,i=e.edges?.hand[t]??0;if(!(r>=0&&r<=1.5)||i>2||i&&!n.hands)throw Error(`Invalid knit edge node.`);we.push(r),Te.push(i)}d(ge,p.colours),d(_e,p.skin),d(ve,p.records),d(ye,p.weights),d(be,p.joints),d(xe,p.skinWeights),d(Se,p.bases),d(Ce,p.morphs);let D=0;for(let e of _){le.push(D,e.length),D+=e.length;for(let t of e){let e=g[t];ce.push((e.a/3|e.b/3<<16)>>>0,Q(e.stretchLimit),0,0)}}se=Math.max(se,_.length);let O=0;for(let e of f){L.push(O,e.length),ie++,O+=e.length;let n=e=>u[e]?0:l[e].cm?1:l[e].reachSquared?3:2;for(let r of t.sortRows===!1?e:[...e].sort((e,t)=>n(e)-n(t)||e-t)){let e=l[r],t=u[r];h.push(e.link),t&&h.push(t.link),R.push(...Qn(e,ae,!!t)),ue.push(t?t.length:Math.min(e.stretchLimit,Wn)),Number.isFinite(e.stretchLimit)&&(oe=Math.min(oe,e.stretchLimit/e.length))}}I.push(Uint32Array.from(h));for(let t=0;t<i;t++){for(let n=0;n<4;n++)fe.push(e.skin.joints[4*t+n]),pe.push(Q(e.skin.weights[4*t+n]));me.push(Q(e.skin.base[3*t]),Q(e.skin.base[3*t+1]),Q(e.skin.base[3*t+2]),Q(a[t]));for(let n=0;n<o;n++){let r=(t*o+n)*3;he.push(Q(e.skin.morphs[r]),Q(e.skin.morphs[r+1]),Q(e.skin.morphs[r+2]),0)}}let k=new Uint32Array(b);if(!e.contactTriangles)k.fill(4294967295);else for(let t=0;t<e.contactTriangles.length;t+=3){let n=S.get(x(e.contactTriangles[t],e.contactTriangles[t+1],e.contactTriangles[t+2]));if(n===void 0)throw Error(`Contact triangle is not part of the rig surface.`);k[n>>5]|=1<<(n&31)}de.push(...k),v.forEach((e,t)=>{c[F+r*24+t]=e}),ne+=i,re+=l.length}),f(`COLOUR`),d(c,L),f(`LIMIT_COLOUR`),d(c,le),f(`CLUSTER`),d(c,_.ranges),f(`MASK`),d(c,de),f(`PROBE_COLOUR`),d(c,ge),f(`PROBE_SKIN`),d(c,_e);let H=n.hands,Oe=[H?.vertices[0].length??0,H?.vertices[1].length??0];if(H){let e=H.directions;if(e.length!==192)throw Error(`A knit hand envelope has 64 planes.`);for(let t=0;t<e.length;t+=6)if(e[t]!==-e[t+3]||e[t+1]!==-e[t+4]||e[t+2]!==-e[t+5])throw Error(`Knit hand planes must come in opposite pairs.`);for(let e of H.vertices)for(let t=0;t<e.length;t++)if(!(e[t]>=0&&e[t]<s))throw Error(`Invalid knit hand vertex.`)}f(`HAND_L`),H&&d(c,H.vertices[0]),f(`HAND_R`),H&&d(c,H.vertices[1]),f(`NODE_F`),d(c,Te),f(`CUFF_N`),d(c,z),f(`SLV_S`),d(c,De),p(`ROW_L`),d(l,ue),p(`NODE_C`),d(l,we);let U=e=>{u[e]=R.length/4};u.ROW=0,U(`LIMIT_ROW`),d(R,ce),U(`TRI`);for(let e of _.order)R.push(n.indices[3*e],n.indices[3*e+1],n.indices[3*e+2],0);U(`NODE_J`),d(R,fe),U(`NODE_W`),d(R,pe),U(`NODE_B`),d(R,me),U(`NODE_M`),d(R,he),U(`BODY_J`),d(R,n.skinIndices),U(`BODY_W`);for(let e=0;e<4*s;e++)R.push(Q(n.skinWeights[e]));U(`BODY_M`);for(let e=0;e<s;e++)for(let t of n.modes)R.push(Q(t[3*e]),Q(t[3*e+1]),Q(t[3*e+2]),0);U(`BODY_B`);for(let e of r)for(let t=0;t<s;t++)R.push(Q(e[3*t]),Q(e[3*t+1]),Q(e[3*t+2]),0);if(U(`PROBE_R`),d(R,ve),U(`PROBE_W`),d(R,ye),U(`PROBE_J`),d(R,be),U(`PROBE_SW`),d(R,xe),U(`PROBE_B`),d(R,Se),U(`PROBE_M`),d(R,Ce),U(`CUFF_J`),d(R,Ee),U(`SLV_P`),d(R,B),U(`SLV_F`),d(R,V),U(`HAND_D`),H)for(let e=0;e<H.directions.length;e+=6)R.push(Q(H.directions[e]),Q(H.directions[e+1]),Q(H.directions[e+2]),0);let ke=Float32Array.from(l);if(!ke.every(Number.isFinite))throw Error(`Knit world parameters exceed the Float32 range.`);return{ints:Uint32Array.from(c),floats:ke,quads:Uint32Array.from(R),layout:u,compressionScale:1/ae,limitGuard:Number.isFinite(oe)?oe*(1-1e-6):1,instanceCount:a.length,nodeTotal:T,nodeFirst:C,nodeCount:w,rowTotal:E,maxColours:h,maxLimitColours:se,limitRowTotal:ce.length/4,modeCount:o,clusterCount:y,triangleCount:v,rowLinks:I,poseStride:n.jointCount*12+4*Math.ceil(o/4),probeTotal:j,probeFirst:O,probeCount:k,maxProbeColours:Math.max(...m.map(e=>e.probes.colours.length/2)),cacheItems:M,maxCacheItems:N,handVertices:Oe,probeOrder:m.map(e=>e.probes.order),hands:Te.some(e=>e!==0),cuffs:z.length>0,sleeveProbeTotal:ee,sleeveStripTotal:P}}function er(e,t,n,r,i,a){for(let i=0;i<n;i++){let n=r[i].elements,a=t+i*12;e[a]=n[0],e[a+1]=n[4],e[a+2]=n[8],e[a+3]=n[12],e[a+4]=n[1],e[a+5]=n[5],e[a+6]=n[9],e[a+7]=n[13],e[a+8]=n[2],e[a+9]=n[6],e[a+10]=n[10],e[a+11]=n[14]}let o=t+n*12;for(let t=0;t<a;t++)e[o+t]=i[t]??0}var tr={pose:64,refresh:256,simulate:128},nr=2608,rr=4294967295;function ir(e,t,n=!1){let r=e.nodeTotal,i=e.instanceCount,a=i*t,o=e.clusterCount/16,s=6*r+2*a,c=s+i*e.triangleCount,l=c+2*i*e.clusterCount,u=l+2*i*o,d=u+e.probeTotal,f=d+e.probeTotal,p=f+(e.probeTotal||e.hands?2*i*18:0),m=p+r,h=m+32,g=h+(e.cuffs?28*i:0),_=g+e.sleeveProbeTotal;return{X:0,PRIOR:r,VEL:2*r,TCUR:3*r,TLAST:4*r,REF:5*r,SKIN:6*r,SKIN_PREV:6*r+a,SPHERE:s,AABB:c,GROUP_AABB:l,PGUIDE:u,PSTATE:d,HAND:f,RANK:p,GRIP:m,CUFFJ:h,SLVH:g,SLVB:_,SELF:_+2*e.sleeveStripTotal,size:_+2*e.sleeveStripTotal+(n?r:0)}}var ar=e=>Math.max(1,Math.ceil(e.maxCacheItems/tr.refresh)),$=e=>{let t=e.toPrecision(9);return/[.e]/.test(t)?t:t+`.0`};function or(e,t){let n=t.selfRadiusCm??0,r=ir(e,t.vertexCount,n>0),i=t.candidates,a=e.layout,o=e.probeTotal>0,s=t.sleeveOncePerFrame?`X`:`VEL`,c=e.hands,l=e.cuffs,u=e.sleeveProbeTotal>0,d=Math.max(1,t.limitPasses,t.resetLimitPasses);if(tr.pose<34)throw Error(`The pose workgroup is too small for the hand envelopes.`);return`${Object.entries({INSTANCES:e.instanceCount,INSTANCE:a.INSTANCE,GARMENT:a.GARMENT,COLOUR:a.COLOUR,ROW:a.ROW,NODE_J:a.NODE_J,NODE_W:a.NODE_W,NODE_B:a.NODE_B,BODY_J:a.BODY_J,TRI:a.TRI,LIMIT_ROW:a.LIMIT_ROW,LIMIT_COLOUR:a.LIMIT_COLOUR,LIMIT_PASSES:t.limitPasses,RESET_LIMIT_PASSES:t.resetLimitPasses,FLAGS:Math.max(1,t.limitPasses,t.resetLimitPasses),STALE:e.instanceCount*Math.max(1,t.limitPasses,t.resetLimitPasses),RUN:e.instanceCount*(1+Math.max(1,t.limitPasses,t.resetLimitPasses)),REBUILDS:e.instanceCount*(2+Math.max(1,t.limitPasses,t.resetLimitPasses)),TENSE:e.instanceCount*(2+Math.max(1,t.limitPasses,t.resetLimitPasses))+1,SEARCH_GROUPS:ar(e),CLUSTER:a.CLUSTER,MASK:a.MASK,ROW_L:a.ROW_L,NODE_M:a.NODE_M,BODY_W:a.BODY_W,BODY_M:a.BODY_M,BODY_B:a.BODY_B,X:r.X,PRIOR:r.PRIOR,VEL:r.VEL,TCUR:r.TCUR,TLAST:r.TLAST,REF:r.REF,SKIN:r.SKIN,SKIN_PREV:r.SKIN_PREV,SPHERE:r.SPHERE,AABB:r.AABB,GROUP_AABB:r.GROUP_AABB,T:e.triangleCount,GROUP:16,GROUPS:e.clusterCount/16,V:t.vertexCount,JOINTS:t.jointCount,MODES:e.modeCount,CLUSTERS:e.clusterCount,POSE_STRIDE:e.poseStride/4,MODE_QUADS:Math.ceil(e.modeCount/4),K:i,KQ:i/4,SHORT:e.cacheItems*i/4,SHORT_MAX:2,WP:tr.pose,WR:tr.refresh,W:tr.simulate,ITERATIONS:t.iterations,NONE:rr,INSTANCE_WORDS:8,GARMENT_WORDS:24,ROW_HAS_MID:1,ROW_REACH:2,ROW_MEMBRANE:4,ROW_UNLIMITED:8,ROW_FUSED:16,PGUIDE:r.PGUIDE,PSTATE:r.PSTATE,HAND:r.HAND,RANK:r.RANK,GRIP:r.GRIP,HAND_QUADS:18,HAND_PAIRS:16,PROBE_COLOUR:a.PROBE_COLOUR,PROBE_SKIN:a.PROBE_SKIN,PROBE_R:a.PROBE_R,PROBE_W:a.PROBE_W,PROBE_J:a.PROBE_J,PROBE_SW:a.PROBE_SW,PROBE_B:a.PROBE_B,PROBE_M:a.PROBE_M,HAND_D:a.HAND_D,HAND_L:a.HAND_L,HAND_R:a.HAND_R,HAND_L_COUNT:e.handVertices[0],HAND_R_COUNT:e.handVertices[1],PROBE_EXACT:4,PROBE_SLOT_SHIFT:3,NODE_F:a.NODE_F,NODE_C:a.NODE_C,CUFF_N:a.CUFF_N,CUFF_J:a.CUFF_J,SLV_P:a.SLV_P,SLV_F:a.SLV_F,SLV_S:a.SLV_S,CUFFJ:r.CUFFJ,SLVH:r.SLVH,SLVB:r.SLVB,SELF:r.SELF,CUFF_JOINTS:7,ACC:e.instanceCount*(3+d)+1}).map(([e,t])=>`const ${e}: u32 = ${t>>>0}u;`).join(`
`)}
const STEP: f32 = ${$(t.stepSeconds)};
const DAMPING: f32 = ${$(t.damping)};
const GRAVITY_STEP: f32 = ${$(t.gravityCmPerS2*t.stepSeconds*t.stepSeconds)};
const CLEARANCE: f32 = ${$(t.clearanceCm)};
const CACHE_RADIUS_SQUARED: f32 = ${$(t.cacheRadiusCm*t.cacheRadiusCm)};
/** A node that has moved this far (squared, cm²) relative to its posed stitch since its cache was built asks for a rebuild. */
const STALE_SQUARED: f32 = ${$((t.cacheRadiusCm*t.staleFraction)**2)};
const MU_STATIC: f32 = ${$(t.staticFriction)};
const MU_KINETIC: f32 = ${$(t.kineticFriction)};
const FAR: f32 = 1.0e30;
const COMPRESSION: f32 = ${$(e.compressionScale)};
const LIMIT_GUARD: f32 = ${$(e.limitGuard)};
const ALPHA_SCALE: f32 = ${$(t.alphaScale)};
const OMEGA: f32 = ${$(t.relaxation)};
/** KNIT_STIFFENING: a membrane row's stiffness in tension over its small-strain stiffness, by strain (piecewise linear). */
const STIFFENING: bool = ${t.stiffening};
const STIFFEN_FROM: f32 = ${$(xt[0].strain)};
fn stiffening(strain: f32) -> f32 {
  ${xt.slice(1).map((e,t)=>`if (strain <= ${$(e.strain)}) { return ${$(xt[t].factor)} + ${$((e.factor-xt[t].factor)/(e.strain-xt[t].strain))} * (strain - ${$(xt[t].strain)}); }`).join(`
  `)}
  return ${$(xt[xt.length-1].factor)};
}
/** Relative overshoot of a stretch limit that asks for another limit pass (KNIT_LIMIT_TOLERANCE). */
const LIMIT_TOLERANCE: f32 = ${$(1+Dt)};
const FRICTION: bool = ${t.friction};
/** An edge this far past its stretch limit (squared ratio) after a held garment's heavy limit passes marks the garment taut. */
/** Reach rows of a held garment relax fully within the first distance of the hand, and not at all beyond the second (cm). */
const REACH_NEAR: f32 = 25.0;
const REACH_FAR: f32 = 60.0;
const TAUT_SQUARED: f32 = ${$(1.1*1.1)};
/** The last limit passes that look for such an edge: before them the grip's give has had time to reach the fabric. */
const TAUT_PASSES: u32 = ${t.tautPasses??2}u;
const LIMIT_EVERY_SUBSTEP: bool = ${t.limitEverySubstep};
const SHORTLIST: bool = ${t.shortlist>0};
const SHORT_N: u32 = ${t.shortlist}u;
const RANK_TRAVEL_SQUARED: f32 = ${$(t.rankTravelCm*t.rankTravelCm)};
const RANK_EVERY_FRAME: bool = ${t.rankEveryFrame};
const HAND_CLEARANCE: f32 = ${$(t.handClearanceCm)};
/** The most of a cuff node's edge clearance that also holds it off the hand: more, and a narrow cuff cannot pass the hand within its stretch limit. */
const HAND_EDGE_MOST: f32 = ${$(t.handEdgeMostCm)};
const HAND_EXTRA: f32 = ${$(t.handNodeExtraCm)};
const PROBE_CLEARANCE: f32 = ${$(t.probeClearanceCm)};
const PROBE_ONCE: bool = ${t.probeOnce};
const PROBE_FIRST: u32 = ${t.probeFirstSubstep}u;
const SLEEVE_SEARCH_ALL: bool = ${t.sleeveSearchEverySubstep};
/** The first substep of a frame on which dress() runs. */
const DRESS_FIRST: u32 = ${t.dressFirstSubstep}u;
const PROBE_MARGIN: f32 = ${$(t.probeMarginCm)};
const PROBE_RADIUS_SQUARED: f32 = ${$(t.probeCacheRadiusCm*t.probeCacheRadiusCm)};

/** A pinch row. start.w: its compliance; end.w: its largest multiplier (its share of the grip's force);
 * owner: its instance, then (as float bits) how far that garment's reach rows are relaxed while it is held. */
struct Pinch { ids: vec4u, weights: vec4f, start: vec4f, end: vec4f, owner: vec4u }
struct Params { substeps: u32, flags: u32, frame: u32, stride: u32, colour: u32, substep: u32, pinches: u32, pad1: u32,
  /** Pinch rows: z is the largest point travel per sweep. */
  grip: vec4f, pinch: array<Pinch, 32> }
@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<storage, read> SU: array<u32>;
@group(0) @binding(2) var<storage, read> SF: array<f32>;
@group(0) @binding(3) var<storage, read> POSE: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> D: array<vec4f>;
@group(0) @binding(5) var<storage, read_write> LAM: array<f32>;
@group(0) @binding(6) var<storage, read_write> CAND: array<vec4u>;
@group(0) @binding(7) var<storage, read> SQ: array<vec4u>;
/** Per instance and limit pass: non-zero when that pass still found an over-long edge. */
@group(0) @binding(8) var<storage, read_write> FLAG: array<atomic<u32>>;

struct Garment { nodes: u32, nodeStatic: u32, rowFirst: u32, rowCount: u32, colourFirst: u32, colourCount: u32, body: u32, mask: u32, limitFirst: u32, limitColourFirst: u32, limitColourCount: u32, nodeFirst: u32, lambdaFirst: u32 }
fn garment_of(inst: u32) -> Garment {
  let i = INSTANCE + inst * INSTANCE_WORDS; let g = GARMENT + SU[i] * GARMENT_WORDS;
  return Garment(SU[g], SU[g+1u], SU[g+2u], SU[g+3u], SU[g+4u], SU[g+5u], SU[g+6u], SU[g+7u], SU[g+8u], SU[g+9u], SU[g+10u], SU[i+1u], SU[i+2u]);
}

/** Opening probes of an instance: static records, colours, the exact-skin subset, then the dynamic guide and cache slots. */
struct Probes { first: u32, count: u32, colourFirst: u32, colourCount: u32, skinFirst: u32, skinCount: u32, guide: u32, cache: u32 }
fn probes_of(inst: u32) -> Probes {
  let i = INSTANCE + inst * INSTANCE_WORDS; let g = GARMENT + SU[i] * GARMENT_WORDS;
  return Probes(SU[g+11u], SU[g+12u], SU[g+13u], SU[g+14u], SU[g+15u], SU[g+16u], SU[i+3u], SU[i+4u]);
}

fn joint_point(inst: u32, joint: u32, p: vec4f) -> vec3f {
  let at = inst * POSE_STRIDE + joint * 3u;
  return vec3f(dot(POSE[at], p), dot(POSE[at + 1u], p), dot(POSE[at + 2u], p));
}
/** Linear blend skinning of a bind point with its pose correctives: the wearer's surface and the garment's posed stitches.
 * base, modes, joints and weights index four-word records. */
fn skin_point(inst: u32, base: u32, modes: u32, joints: u32, weights: u32) -> vec3f {
  var bind = bitcast<vec4f>(SQ[base]).xyz;
  let w = inst * POSE_STRIDE + JOINTS * 3u;
  for (var q = 0u; q < MODE_QUADS; q++) {
    let morph = POSE[w + q];
    for (var k = 4u * q; k < min(MODES, 4u * q + 4u); k++) { bind += morph[k & 3u] * bitcast<vec4f>(SQ[modes + k]).xyz; }
  }
  let p = vec4f(bind, 1.0); let ids = SQ[joints]; let blend = bitcast<vec4f>(SQ[weights]);
  var sum = vec3f(0.0);
  for (var k = 0u; k < 4u; k++) { if (blend[k] != 0.0) { sum += blend[k] * joint_point(inst, ids[k], p); } }
  return sum;
}

/** Pose the wearer and the garment's stitch targets for this frame. flags bit 0: start from this pose. */
@compute @workgroup_size(WP)
fn pose(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) lid: u32) {
  let inst = wid.x; let g = garment_of(inst); let reset = (P.flags & 1u) != 0u;
  for (var v = lid; v < V; v += WP) {
    let at = SKIN + inst * V + v;
    let now = vec4f(skin_point(inst, BODY_B + g.body * V + v, BODY_M + v * MODES, BODY_J + v, BODY_W + v), 0.0);
    if (reset) { D[at + (SKIN_PREV - SKIN)] = now; } else { D[at + (SKIN_PREV - SKIN)] = D[at]; }
    D[at] = now;
  }
  for (var i = lid; i < g.nodes; i += WP) {
    let at = g.nodeFirst + i; let node = g.nodeStatic + i;
    // w: the node's clearance from the wearer, which body_contact loads with the target.
    let now = vec4f(skin_point(inst, NODE_B + node, NODE_M + node * MODES, NODE_J + node, NODE_W + node), CLEARANCE + SF[NODE_C + node]);
    if (reset) {
      D[TLAST + at] = now;
      let x = vec4f(now.xyz, bitcast<f32>(SQ[NODE_B + node].w));
      D[X + at] = x; D[PRIOR + at] = x; D[VEL + at] = vec4f(0.0);
    } else { D[TLAST + at] = D[TCUR + at]; }
    D[TCUR + at] = now;
  }
${l?`
  if (lid < 2u * CUFF_JOINTS) {
    // The joints of the two cuffs' limbs (createKnitDrapeCuffs.update).
    let rec = SQ[CUFF_J + SU[INSTANCE + inst * INSTANCE_WORDS] * 2u * CUFF_JOINTS + lid]; let at = CUFFJ + inst * 4u * CUFF_JOINTS + lid;
    let now = vec4f(joint_point(inst, rec.w, vec4f(bitcast<vec4f>(rec).xyz, 1.0)), 0.0);
    if (reset) { D[at + 2u * CUFF_JOINTS] = now; } else { D[at + 2u * CUFF_JOINTS] = D[at]; }
    D[at] = now;
  }`:``}
${o?`
  let pr = probes_of(inst);
  for (var k = lid; k < pr.count; k += WP) {
    let r = pr.first + k;
    D[PGUIDE + pr.guide + k] = vec4f(skin_point(inst, PROBE_B + r, PROBE_M + r * MODES, PROBE_J + r, PROBE_SW + r), 0.0);
  }`:``}
${o||c?`
  storageBarrier();
  // Hand envelopes (createKnitDrapeHand.update): the support of each hand's vertices along every plane normal, and their box.
  if (lid < 2u * (HAND_PAIRS + 1u)) {
    let side = lid / (HAND_PAIRS + 1u); let q = lid % (HAND_PAIRS + 1u);
    let first = select(HAND_L, HAND_R, side == 1u); let count = select(HAND_L_COUNT, HAND_R_COUNT, side == 1u);
    let at = HAND + (inst * 2u + side) * HAND_QUADS; let skin = SKIN + inst * V;
    if (q < HAND_PAIRS) {
      let a = bitcast<vec4f>(SQ[HAND_D + 2u*q]).xyz; let b = bitcast<vec4f>(SQ[HAND_D + 2u*q + 1u]).xyz;
      var s = vec4f(-FAR);
      for (var k = 0u; k < count; k++) { let v = D[skin + SU[first + k]].xyz; let pa = dot(a, v); let pb = dot(b, v); s = max(s, vec4f(pa, -pa, pb, -pb)); }
      D[at + q] = s;
    } else {
      var lo = vec3f(FAR); var hi = vec3f(-FAR);
      for (var k = 0u; k < count; k++) { let v = D[skin + SU[first + k]].xyz; lo = min(lo, v); hi = max(hi, v); }
      D[at + HAND_PAIRS] = vec4f(lo, 0.0); D[at + HAND_PAIRS + 1u] = vec4f(hi, 0.0);
    }
  }`:``}
}

// --- wearer contact -------------------------------------------------------------------------

/** A quotient that is 0 where a collapsed (zero-length or zero-area) triangle would divide by zero. */
fn ratio(n: f32, d: f32) -> f32 { if (d == 0.0) { return 0.0; } return n / d; }
/** Barycentric coordinates of the point of triangle abc closest to p (Ericson, Real-Time Collision Detection 5.1.5). */
fn closest_barycentric(p: vec3f, a: vec3f, b: vec3f, c: vec3f) -> vec3f {
  let ab = b - a; let ac = c - a; let ap = p - a;
  let d1 = dot(ab, ap); let d2 = dot(ac, ap);
  if (d1 <= 0.0 && d2 <= 0.0) { return vec3f(1.0, 0.0, 0.0); }
  let bp = p - b; let d3 = dot(ab, bp); let d4 = dot(ac, bp);
  if (d3 >= 0.0 && d4 <= d3) { return vec3f(0.0, 1.0, 0.0); }
  let vc = d1 * d4 - d3 * d2;
  if (vc <= 0.0 && d1 >= 0.0 && d3 <= 0.0) { let v = ratio(d1, d1 - d3); return vec3f(1.0 - v, v, 0.0); }
  let cp = p - c; let d5 = dot(ab, cp); let d6 = dot(ac, cp);
  if (d6 >= 0.0 && d5 <= d6) { return vec3f(0.0, 0.0, 1.0); }
  let vb = d5 * d2 - d1 * d6;
  if (vb <= 0.0 && d2 >= 0.0 && d6 <= 0.0) { let w = ratio(d2, d2 - d6); return vec3f(1.0 - w, 0.0, w); }
  let va = d3 * d6 - d5 * d4;
  if (va <= 0.0 && (d4 - d3) >= 0.0 && (d5 - d6) >= 0.0) { let w = ratio(d4 - d3, (d4 - d3) + (d5 - d6)); return vec3f(0.0, 1.0 - w, w); }
  let v = ratio(vb, va + vb + vc); let w = ratio(vc, va + vb + vc);
  return vec3f(1.0 - v - w, v, w);
}
fn triangle_vertices(slot: u32) -> vec3u { return SQ[TRI + slot].xyz; }
fn triangle_distance_squared(p: vec3f, skin: u32, slot: u32) -> f32 {
  let ids = triangle_vertices(slot);
  let a = D[skin + ids.x].xyz; let b = D[skin + ids.y].xyz; let c = D[skin + ids.z].xyz;
  let w = closest_barycentric(p, a, b, c); let q = w.x * a + w.y * b + w.z * c - p;
  return dot(q, q);
}
fn triangle_active(mask: u32, slot: u32) -> bool { return ((SU[MASK + mask + (slot >> 5u)] >> (slot & 31u)) & 1u) != 0u; }

struct SkinHit { point: vec3f, normal: vec3f, sd: f32, barycentric: vec3f, vertices: vec3u }
/** Put a triangle into a list of four sorted by distance; returns the one that falls off its end (or the newcomer). */
struct Ranked { d: f32, slot: u32 }
fn rank_insert(bd: ptr<function, vec4f>, bs: ptr<function, vec4u>, d2: f32, slot: u32) -> Ranked {
  let d = *bd; let q = *bs;
  if (d2 >= d.w) { return Ranked(d2, slot); }
  if (d2 < d.x) { *bd = vec4f(d2, d.xyz); *bs = vec4u(slot, q.xyz); }
  else if (d2 < d.y) { *bd = vec4f(d.x, d2, d.yz); *bs = vec4u(q.x, slot, q.yz); }
  else if (d2 < d.z) { *bd = vec4f(d.xy, d2, d.z); *bs = vec4u(q.xy, slot, q.z); }
  else { *bd = vec4f(d.xyz, d2); *bs = vec4u(q.xyz, slot); }
  return Ranked(d.w, q.w);
}
/** The SHORT_N cached triangles nearest to p, nearest first, written to CAND[out...]: a node's shortlist for one frame. */
fn rank_skin(p: vec3f, skin: u32, cache: u32, out: u32) {
  var bd = vec4f(FAR); var bs = vec4u(NONE); var bd2 = vec4f(FAR); var bs2 = vec4u(NONE); var quad: vec4u;
  for (var k = 0u; k < K; k++) {
    if ((k & 3u) == 0u) { quad = CAND[cache + (k >> 2u)]; }
    let slot = quad[k & 3u];
    if (slot == NONE) { break; }
    let d2 = triangle_distance_squared(p, skin, slot);
    let off = rank_insert(&bd, &bs, d2, slot);
    if (SHORT_N > 4u && off.slot != NONE) { rank_insert(&bd2, &bs2, off.d, off.slot); }
  }
  CAND[out] = bs;
  if (SHORT_N > 4u) { CAND[out + 1u] = bs2; }
}
/** Nearest of the first count triangles of a list (a cache, or a node's shortlist). The normal points from the skin
 * to the sample, flipped beneath the surface. */
fn nearest_skin(p: vec3f, skin: u32, cache: u32, count: u32) -> SkinHit {
  var best = FAR; var hit: SkinHit; hit.sd = FAR;
  var a: vec3f; var b: vec3f; var c: vec3f; var quad: vec4u;
  for (var k = 0u; k < count; k++) {
    if ((k & 3u) == 0u) { quad = CAND[cache + (k >> 2u)]; }
    let slot = quad[k & 3u];
    // The list is filled from the front by distance at its refresh: the first empty slot ends it.
    if (slot == NONE) { break; }
    let ids = triangle_vertices(slot);
    let ta = D[skin + ids.x].xyz; let tb = D[skin + ids.y].xyz; let tc = D[skin + ids.z].xyz;
    let w = closest_barycentric(p, ta, tb, tc); let q = w.x * ta + w.y * tb + w.z * tc; let e = p - q; let d2 = dot(e, e);
    if (d2 < best) { best = d2; hit.point = q; hit.barycentric = w; hit.vertices = ids; a = ta; b = tb; c = tc; }
  }
  if (best == FAR) { return hit; }
  // A collapsed triangle has no face normal: treat the sample as outside it, along the separating vector.
  let area = cross(b - a, c - a); let area2 = dot(area, area);
  var face = vec3f(0.0, 1.0, 0.0);
  if (area2 > 1.0e-24) { face = area / sqrt(area2); }
  let e = p - hit.point; let dist = sqrt(best);
  let outside = area2 <= 1.0e-24 || dot(face, e) >= 0.0;
  // On an edge the shortest separating vector need not be the face normal.
  if (dist > 1.0e-6) { hit.normal = e * (select(-1.0, 1.0, outside) / dist); } else { hit.normal = face; }
  hit.sd = select(-dist, dist, outside);
  return hit;
}

/** Keep one node the clearance away from the wearer, with Coulomb friction against the moving skin.
 * Mirrors createKnitDrapeContact.project: the node is tested in the frame-end pose of its own target.
 * rank: scan the node's whole cache and keep its nearest triangles; later tests (the friction re-test, the other
 * substeps, the stretch limit's contact) look only at those, until the node has moved away from where it was ranked.
 * edge: a hem or cuff node stands off by its own, larger clearance (the opening probes folded into the nodes); the stretch
 * limit's contact passes false, so that a cuff too narrow for that clearance is held to its limit, as the CPU's probes are. */
fn body_contact(inst: u32, node: u32, fraction: f32, friction: bool, rank: bool, edge: bool) {
  let x = D[X + node];
  if (x.w == 0.0) { return; }
  var cache = node * KQ; var count = K;
  if (SHORTLIST) { cache = SHORT + node * SHORT_MAX; count = SHORT_N; }
  let aim = D[TCUR + node]; let goal = aim.xyz; let clearance = select(CLEARANCE, aim.w, edge); let guide = D[TLAST + node].xyz + fraction * (goal - D[TLAST + node].xyz);
  let start = x.xyz + (goal - guide); let skin = SKIN + inst * V;
  if (SHORTLIST) {
    // The list is good while the node stays near where it was ranked, relative to the stitch that follows the skin.
    let offset = x.xyz - guide; let ranked = D[RANK + node]; let u = offset - ranked.xyz;
    // RANK.w is not the shortlist's: it marks a node held by a grip (solve).
    if (rank || dot(u, u) > RANK_TRAVEL_SQUARED) { rank_skin(start, skin, node * KQ, cache); D[RANK + node] = vec4f(offset, ranked.w); }
  }
  let hit = nearest_skin(start, skin, cache, count);
  if (hit.sd - clearance >= 0.0) { return; }
  var point = hit.point + hit.normal * clearance;
  if (friction) {
    let depth = length(point - start); let span = 1.0 / f32(P.substeps);
    var slip = x.xyz - D[PRIOR + node].xyz;
    for (var j = 0u; j < 3u; j++) {
      let v = skin + hit.vertices[j];
      slip -= hit.barycentric[j] * span * (D[v].xyz - D[v + (SKIN_PREV - SKIN)].xyz);
    }
    slip -= hit.normal * dot(slip, hit.normal);
    let travel = length(slip);
    if (travel > 1.0e-6) {
      var held = 1.0;
      if (travel > MU_STATIC * depth) { held = MU_KINETIC * depth / travel; }
      point -= slip * held;
      let again = nearest_skin(point, skin, cache, count);
      if (again.sd - clearance < 0.0) { point = again.point + again.normal * clearance; }
    }
  }
  D[X + node] = vec4f(x.xyz + (point - start), x.w);
}

fn box_distance_squared(p: vec3f, at: u32) -> f32 { let e = p - clamp(p, D[at].xyz, D[at + 1u].xyz); return dot(e, e); }

/** Rebuild an instance's wearer-triangle cache when it is its turn (every stride-th frame) or when one of its
 * nodes has moved too far for its cache to be trusted. Bounds first: a sphere per triangle, a box per cluster, a
 * box per group of clusters. Then each node keeps every active triangle within the cache radius; where more than
 * K lie that close the radius shrinks until they fit, and as a last resort the node keeps its single nearest. */
@compute @workgroup_size(WR)
fn refresh(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) lid: u32) {
  let inst = wid.x;
  let start = (P.flags & 1u) != 0u;
  let stale = atomicLoad(&FLAG[STALE + inst]) != 0u;
  let run = start || stale || (inst % P.stride) == (P.frame % P.stride);
  let g = garment_of(inst); let skin = SKIN + inst * V;
  let spheres = SPHERE + inst * T; let boxes = AABB + inst * CLUSTERS * 2u; let groups = GROUP_AABB + inst * GROUPS * 2u;
  if (run) {
    for (var c = lid; c < CLUSTERS; c += WR) {
      let first = SU[CLUSTER + 2u*c]; let count = SU[CLUSTER + 2u*c + 1u];
      var lo = vec3f(FAR); var hi = vec3f(-FAR);
      for (var slot = first; slot < first + count; slot++) {
        if (!triangle_active(g.mask, slot)) { D[spheres + slot] = vec4f(0.0, 0.0, 0.0, -1.0); continue; }
        let ids = triangle_vertices(slot);
        let a = D[skin + ids.x].xyz; let b = D[skin + ids.y].xyz; let c3 = D[skin + ids.z].xyz;
        let centre = (a + b + c3) / 3.0;
        D[spheres + slot] = vec4f(centre, sqrt(max(dot(a - centre, a - centre), max(dot(b - centre, b - centre), dot(c3 - centre, c3 - centre)))) * 1.0001);
        lo = min(lo, min(a, min(b, c3))); hi = max(hi, max(a, max(b, c3)));
      }
      D[boxes + 2u*c] = vec4f(lo, 0.0); D[boxes + 2u*c + 1u] = vec4f(hi, 0.0);
    }
  }
  storageBarrier();
  if (run) {
    for (var s = lid; s < GROUPS; s += WR) {
      var lo = vec3f(FAR); var hi = vec3f(-FAR);
      for (var c = s * GROUP; c < (s + 1u) * GROUP; c++) { lo = min(lo, D[boxes + 2u*c].xyz); hi = max(hi, D[boxes + 2u*c + 1u].xyz); }
      D[groups + 2u*s] = vec4f(lo, 0.0); D[groups + 2u*s + 1u] = vec4f(hi, 0.0);
    }
  }
  if (lid == 0u) {
    // search() runs next, as SEARCH_GROUPS workgroups per instance, and reads this instead of the stale flag.
    atomicStore(&FLAG[RUN + inst], u32(run));
    atomicStore(&FLAG[STALE + inst], 0u);
    if (stale && !start) { atomicAdd(&FLAG[REBUILDS], 1u); }
  }
}

/** Second half of a cache rebuild: every node's triangle search. An instance's nodes are spread over several
 * workgroups, because one node's search is long and a single workgroup would run five of them in sequence. */
@compute @workgroup_size(WR)
fn search(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) lid: u32) {
  let inst = wid.x;
  if (atomicLoad(&FLAG[RUN + inst]) == 0u) { return; }
  let start = (P.flags & 1u) != 0u;
  let g = garment_of(inst); let skin = SKIN + inst * V;
  let spheres = SPHERE + inst * T; let boxes = AABB + inst * CLUSTERS * 2u; let groups = GROUP_AABB + inst * GROUPS * 2u;
${o?`  let pr = probes_of(inst); let items = g.nodes + pr.skinCount;`:`  let items = g.nodes;`}
  for (var i = lid + WR * wid.y; i < items; i += WR * SEARCH_GROUPS) {
    var p: vec3f; var cache: u32; var reach = CACHE_RADIUS_SQUARED;
    if (i < g.nodes) {
      let node = g.nodeFirst + i; let x = D[X + node]; cache = node * KQ;
      if (x.w == 0.0) { continue; }
      let goal = D[TCUR + node].xyz;
      p = x.xyz + (goal - D[TLAST + node].xyz);
      D[REF + node] = vec4f(x.xyz - D[TLAST + node].xyz, 0.0);
    }${o?` else {
      // An exact-skin opening probe: its drawn stitch in this frame's pose, carried by its nodes' offsets.
      let slot = i - g.nodes; let k = SU[PROBE_SKIN + pr.skinFirst + slot]; cache = (pr.cache + slot) * KQ; reach = PROBE_RADIUS_SQUARED;
      let rec = SQ[PROBE_R + pr.first + k]; let w = bitcast<vec4f>(SQ[PROBE_W + pr.first + k]);
      let n0 = g.nodeFirst + (rec.x & 0xffffu); let n1 = g.nodeFirst + (rec.x >> 16u); let n2 = g.nodeFirst + (rec.y & 0xffffu); let n3 = g.nodeFirst + (rec.y >> 16u);
      p = D[PGUIDE + pr.guide + k].xyz + w.x * (D[X + n0].xyz - D[TLAST + n0].xyz) + w.y * (D[X + n1].xyz - D[TLAST + n1].xyz)
        + w.z * (D[X + n2].xyz - D[TLAST + n2].xyz) + w.w * (D[X + n3].xyz - D[TLAST + n3].xyz);
    }`:``}
    // A start may pose a stitch deep inside the wearer and projects it once: keep its single nearest triangle.
    var single = start;
    var radius = select(reach, FAR, single);
    for (var attempt = 0u; attempt < 6u; attempt++) {
      var count = 0u; var quad = vec4u(NONE); var nearest = NONE;
      for (var s = 0u; s < GROUPS; s++) {
        if (box_distance_squared(p, groups + 2u*s) >= radius) { continue; }
        for (var c = s * GROUP; c < (s + 1u) * GROUP; c++) {
          if (box_distance_squared(p, boxes + 2u*c) >= radius) { continue; }
          let first = SU[CLUSTER + 2u*c]; let end = first + SU[CLUSTER + 2u*c + 1u];
          for (var slot = first; slot < end; slot++) {
            let sphere = D[spheres + slot];
            if (sphere.w < 0.0) { continue; }
            let outside = length(p - sphere.xyz) - sphere.w;
            if (outside > 0.0 && outside * outside >= radius) { continue; }
            let d2 = triangle_distance_squared(p, skin, slot);
            if (d2 >= radius) { continue; }
            if (single) { radius = d2; nearest = slot; continue; }
            if (count < K) {
              quad[count & 3u] = slot;
              if ((count & 3u) == 3u) { CAND[cache + (count >> 2u)] = quad; quad = vec4u(NONE); }
            }
            count++;
          }
        }
      }
      if (single) { CAND[cache] = vec4u(nearest, NONE, NONE, NONE); break; }
      // Too many triangles this close (a hand): keep all within a smaller radius, never an arbitrary K of them.
      if (count > K) {
        radius *= 0.8 * f32(K) / f32(count);
        if (attempt == 4u) { single = true; radius = reach; }
        continue;
      }
      if (count < K) { CAND[cache + (count >> 2u)] = quad; }
      break;
    }
  }
}

${o||c?`/** createKnitDrapeHand.project: a point inside the hand's envelope by less than the clearance leaves through its
 * nearest plane. Returns the point, and 1 in w when it moved. */
fn hand_project(at: u32, p: vec3f, clearance: f32) -> vec4f {
  let lo = D[at + HAND_PAIRS].xyz - vec3f(clearance); let hi = D[at + HAND_PAIRS + 1u].xyz + vec3f(clearance);
  if (any(p < lo) || any(p > hi)) { return vec4f(p, 0.0); }
  var nearest = -FAR; var face = vec3f(0.0);
  for (var q = 0u; q < HAND_PAIRS; q++) {
    let s = D[at + q]; let a = bitcast<vec4f>(SQ[HAND_D + 2u*q]).xyz; let b = bitcast<vec4f>(SQ[HAND_D + 2u*q + 1u]).xyz;
    let pa = dot(a, p); let pb = dot(b, p);
    let gap = vec4f(pa, -pa, pb, -pb) - s;
    if (any(gap >= vec4f(clearance))) { return vec4f(p, 0.0); }
    if (gap.x > nearest) { nearest = gap.x; face = a; }
    if (gap.y > nearest) { nearest = gap.y; face = -a; }
    if (gap.z > nearest) { nearest = gap.z; face = b; }
    if (gap.w > nearest) { nearest = gap.w; face = -b; }
  }
  return vec4f(p + face * (clearance - nearest), 1.0);
}
`:``}
${o?`// --- opening probes -------------------------------------------------------------------------

/** Detection for one opening probe, once per frame (before the first substep's sweep): is it near enough to its hand's
 * envelope or to the skin to need a turn in this frame's sweeps? Stores the skin's tangent plane at the nearest point
 * (normal, offset; in the frame-end pose every sweep works in) and whether the hand is close. A probe without either is
 * skipped by the sweeps. The normal's length carries the hand bit: 2 with, 1 without; with no plane, w does. */
fn probe_detect(inst: u32, nodeFirst: u32, pr: Probes, k: u32) {
  let rec = SQ[PROBE_R + pr.first + k]; let side = rec.w & 3u; let exact = (rec.w & PROBE_EXACT) != 0u;
  var state = vec4f(0.0);
  if (side != 0u || exact) {
    let w = bitcast<vec4f>(SQ[PROBE_W + pr.first + k]);
    let n0 = nodeFirst + (rec.x & 0xffffu); let n1 = nodeFirst + (rec.x >> 16u); let n2 = nodeFirst + (rec.y & 0xffffu); let n3 = nodeFirst + (rec.y >> 16u);
    // VEL holds each node's guide for this substep.
    var point = D[PGUIDE + pr.guide + k].xyz + w.x * (D[X + n0].xyz - D[VEL + n0].xyz) + w.y * (D[X + n1].xyz - D[VEL + n1].xyz)
      + w.z * (D[X + n2].xyz - D[VEL + n2].xyz) + w.w * (D[X + n3].xyz - D[VEL + n3].xyz);
    var hand = false;
    if (side != 0u) {
      let at = HAND + (inst * 2u + side - 1u) * HAND_QUADS; let reach = vec3f(HAND_CLEARANCE + PROBE_MARGIN);
      hand = all(point >= D[at + HAND_PAIRS].xyz - reach) && all(point <= D[at + HAND_PAIRS + 1u].xyz + reach);
      if (hand) { point = hand_project(at, point, HAND_CLEARANCE).xyz; state.w = 1.0; }
    }
    if (exact) {
      let hit = nearest_skin(point, SKIN + inst * V, (pr.cache + (rec.w >> PROBE_SLOT_SHIFT)) * KQ, K);
      if (hit.sd < PROBE_CLEARANCE + PROBE_MARGIN) { state = vec4f(hit.normal * select(1.0, 2.0, hand), dot(hit.normal, hit.point)); }
    }
  }
  D[PSTATE + pr.guide + k] = state;
}

/** One opening probe (createKnitDrapeSurfaceContact.project): a drawn stitch of a band, carried by its nodes, is kept
 * off the hand envelope and, on a skin check, off the wearer; the separation goes back to its free nodes.
 * The skin is the plane probe_detect found for this frame: the CPU queries the nearest triangle again at each turn. */
fn probe_contact(inst: u32, nodeFirst: u32, pr: Probes, k: u32, skinCheck: bool) {
  let state = D[PSTATE + pr.guide + k]; let size = dot(state.xyz, state.xyz);
  let plane = size > 0.5; let hand = select(state.w != 0.0, size > 2.5, plane); let skin = plane && skinCheck;
  if (!skin && !hand) { return; }
  let rec = SQ[PROBE_R + pr.first + k]; let w = bitcast<vec4f>(SQ[PROBE_W + pr.first + k]);
  let n0 = nodeFirst + (rec.x & 0xffffu); let n1 = nodeFirst + (rec.x >> 16u); let n2 = nodeFirst + (rec.y & 0xffffu); let n3 = nodeFirst + (rec.y >> 16u);
  let x0 = D[X + n0]; let x1 = D[X + n1]; let x2 = D[X + n2]; let x3 = D[X + n3];
  let origin = D[PGUIDE + pr.guide + k].xyz + w.x * (x0.xyz - D[VEL + n0].xyz) + w.y * (x1.xyz - D[VEL + n1].xyz)
    + w.z * (x2.xyz - D[VEL + n2].xyz) + w.w * (x3.xyz - D[VEL + n3].xyz);
  var point = origin; var moved = false;
  if (hand) {
    let h = hand_project(HAND + (inst * 2u + (rec.w & 3u) - 1u) * HAND_QUADS, point, HAND_CLEARANCE);
    if (h.w != 0.0) { point = h.xyz; moved = true; }
  }
  if (skin) {
    let normal = state.xyz * select(1.0, 0.5, hand); let sd = dot(normal, point) - state.w;
    if (sd - PROBE_CLEARANCE < 0.0) { point += normal * (PROBE_CLEARANCE - sd); moved = true; }
  }
  if (!moved) { return; }
  let d = (point - origin) / bitcast<f32>(rec.z);
  // A padded slot repeats the first node at weight zero; a pinned node does not move.
  if (w.x != 0.0 && x0.w != 0.0) { D[X + n0] = vec4f(x0.xyz + w.x * d, x0.w); }
  if (w.y != 0.0 && x1.w != 0.0) { D[X + n1] = vec4f(x1.xyz + w.y * d, x1.w); }
  if (w.z != 0.0 && x2.w != 0.0) { D[X + n2] = vec4f(x2.xyz + w.z * d, x2.w); }
  if (w.w != 0.0 && x3.w != 0.0) { D[X + n3] = vec4f(x3.xyz + w.w * d, x3.w); }
}
/** Every opening probe once: on a frame's first sweep detection for all at once, then the probes that are near
 * something, colour by colour (probes of a colour share no node). */
fn probe_sweep(inst: u32, g: Garment, lid: u32, fraction: f32, detect: bool, skinCheck: bool) {
  let pr = probes_of(inst);
  for (var i = lid; i < g.nodes; i += W) {
    let node = g.nodeFirst + i; let last = D[TLAST + node].xyz;
    D[VEL + node] = vec4f(last + fraction * (D[TCUR + node].xyz - last), 0.0);
  }
  storageBarrier();
  if (detect) { for (var k = lid; k < pr.count; k += W) { probe_detect(inst, g.nodeFirst, pr, k); } }
  storageBarrier();
  for (var colour = 0u; colour < pr.colourCount; colour++) {
    let c = PROBE_COLOUR + (pr.colourFirst + colour) * 2u; let first = SU[c]; let count = SU[c+1u];
    for (var k = lid; k < count; k += W) { probe_contact(inst, g.nodeFirst, pr, first + k, skinCheck); }
    storageBarrier();
  }
}

/** After a substep's wearer contact: the opening probes. Hands on every substep; the skin as the CPU schedules it
 * (every substep of a one- or two-substep frame, otherwise every second substep and the last). */
@compute @workgroup_size(W)
fn probe(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) lid: u32) {
  let inst = wid.x; let g = garment_of(inst);
  let fraction = f32(P.substep + 1u) / f32(P.substeps);
  // PROBE_ONCE: the world dispatches this after the frame's last substep only.
  probe_sweep(inst, g, lid, fraction, PROBE_ONCE || P.substep == PROBE_FIRST, PROBE_ONCE || P.substeps <= 2u || (P.substep & 1u) == 1u || P.substep + 1u == P.substeps);
}
`:``}
// --- knit rows ------------------------------------------------------------------------------

/** One XPBD row: KnitDrapeSolver.substep's inner loop, with node weights taken from the particles.
 * A fused bending row then solves the reach row between its end nodes on the positions it has just computed. */
/** How far a reach row at p may stretch while a grip holds its garment: by the full factor near the hand, not at all
 * far from it. The rest of the garment keeps its shape, which on a close fit the reach rows carry. */
fn reach_give(stretch: vec4f, p: vec3f) -> f32 {
  return 1.0 + (stretch.w - 1.0) * (1.0 - smoothstep(REACH_NEAR, REACH_FAR, distance(p, stretch.xyz)));
}
fn solve_row(row: u32, nodeFirst: u32, lambda: u32, first: bool, last: bool, stretch: vec4f) {
  let r = SQ[ROW + row]; let flags = r.y >> 16u;
  let ia = X + nodeFirst + (r.x & 0xffffu); let ib = X + nodeFirst + (r.x >> 16u);
  let a = D[ia]; let b = D[ib];
  var pa = a.xyz; var pb = b.xyz;
  if ((flags & ROW_HAS_MID) != 0u) {
    let im = X + nodeFirst + (r.y & 0xffffu); let m = D[im];
    let ca = bitcast<f32>(r.z); let cb = -1.0 - ca;
    let d = ca * pa + cb * pb + m.xyz; let squared = dot(d, d);
    var moved = false;
    if (squared >= 1.0e-14) {
      let span = sqrt(squared);
      let wa = a.w * ca; let wb = b.w * cb; let weight = wa * ca + wb * cb + m.w;
      var multiplier = 0.0;
      if (!first) { multiplier = LAM[lambda]; }
      let alpha = bitcast<f32>(r.w) * ALPHA_SCALE;
      let delta = OMEGA * (-span - alpha * multiplier) / (weight + alpha);
      // Nothing reads a multiplier after the substep's last sweep.
      if (!last) { LAM[lambda] = multiplier + delta; }
      let scale = delta / span;
      pa += (wa * scale) * d; pb += (wb * scale) * d;
      D[im] = vec4f(m.xyz + (m.w * scale) * d, m.w);
      moved = true;
    }
    if ((flags & ROW_FUSED) != 0u) {
      // The reach row: rigid, engaged only in tension.
      let e = pa - pb; var reach = SF[ROW_L + row]; let squared2 = dot(e, e);
      if (stretch.w > 1.0 && squared2 > reach * reach) { reach *= reach_give(stretch, 0.5 * (pa + pb)); }
      if (squared2 > reach * reach) {
        let span = sqrt(squared2); let scale = (reach - span) / ((a.w + b.w) * span);
        pa += (a.w * scale) * e; pb -= (b.w * scale) * e;
        moved = true;
      }
    }
    if (moved) { D[ia] = vec4f(pa, a.w); D[ib] = vec4f(pb, b.w); }
    return;
  }
  let d = pa - pb; var rest = bitcast<f32>(r.z);
  if ((flags & ROW_REACH) != 0u && stretch.w > 1.0) { rest *= reach_give(stretch, 0.5 * (pa + pb)); }
  let squared = dot(d, d);
  // Most long material paths are folded or slack and need no work until the fabric pulls taut.
  if (squared < 1.0e-14 || ((flags & ROW_REACH) != 0u && squared <= rest * rest)) { return; }
  let span = sqrt(squared); let extension = span - rest;
  let weight = a.w + b.w;
  // Multipliers start every substep at zero: the first sweep neither loads nor clears them.
  var multiplier = 0.0;
  if (!first) { multiplier = LAM[lambda]; }
  var alpha = bitcast<f32>(r.w) * ALPHA_SCALE;
  if ((flags & ROW_MEMBRANE) != 0u) {
    if (weight * multiplier > extension) { alpha *= COMPRESSION; }
    else if (STIFFENING && extension > STIFFEN_FROM * rest) { alpha /= stiffening(extension / rest); }
  }
  var delta = (-extension - alpha * multiplier) / (weight + alpha);
  if ((flags & ROW_REACH) == 0u) { delta *= OMEGA; }
  // Every stretch limit is at least LIMIT_GUARD rest lengths, so shorter rows need not load theirs.
  if ((flags & ROW_UNLIMITED) == 0u && span + delta * weight > LIMIT_GUARD * rest) {
    let limit = SF[ROW_L + row];
    if (span + delta * weight > limit) { delta = (limit - span) / weight; }
  }
  // The multiplier follows the correction that is applied. Nothing reads it after the substep's last sweep.
  if (!last) { LAM[lambda] = multiplier + delta; }
  let scale = delta / span;
  D[ia] = vec4f(pa + (a.w * scale) * d, a.w);
  D[ib] = vec4f(pb - (b.w * scale) * d, b.w);
}

/** One sweep of a pinch: a compliant, force-limited attachment of a weighted surface point to the hand
 * (solvePinch in knitDrapePinch.ts). Returns the row's updated multiplier. */
fn solve_pinch(k: u32, nodeFirst: u32, fraction: f32, old: vec3f) -> vec3f {
  let ids = P.pinch[k].ids; let weights = P.pinch[k].weights;
  var point = vec3f(0.0); var inverse = 0.0; var x: array<vec4f, 4>;
  for (var j = 0u; j < 4u; j++) { x[j] = D[X + nodeFirst + ids[j]]; point += weights[j] * x[j].xyz; inverse += weights[j] * weights[j] * x[j].w; }
  if (inverse <= 0.0) { return old; }
  let goal = mix(P.pinch[k].start.xyz, P.pinch[k].end.xyz, fraction) - point;
  let alpha = P.pinch[k].start.w; let most = P.pinch[k].end.w;
  var next = old + (goal - alpha * old) / (inverse + alpha);
  let size = length(next);
  if (size > most) { next *= most / size; }
  var delta = next - old; let travel = length(delta) * inverse;
  if (travel > P.grip.z) { delta *= P.grip.z / travel; }
  for (var j = 0u; j < 4u; j++) {
    // A padded slot repeats a node at weight zero: skip it so it cannot overwrite that node's move.
    if (weights[j] != 0.0) { D[X + nodeFirst + ids[j]] = vec4f(x[j].xyz + delta * (weights[j] * x[j].w), x[j].w); }
  }
  return old + delta;
}

fn predict(g: Garment, lid: u32, fraction: f32) {
  for (var i = lid; i < g.nodes; i += W) {
    let node = g.nodeFirst + i; let x = D[X + node];
    if (x.w == 0.0) {
      D[PRIOR + node] = x;
      let last = D[TLAST + node].xyz;
      D[X + node] = vec4f(last + fraction * (D[TCUR + node].xyz - last), 0.0);
    } else {
      // The velocity is the last substep's displacement (after contact and the stretch limit): PRIOR still holds its start.
      var next = x.xyz + (x.xyz - D[PRIOR + node].xyz) * DAMPING;
      next.y -= GRAVITY_STEP;
      D[PRIOR + node] = x;
      D[X + node] = vec4f(next, x.w);
    }
  }
}
fn sweep_colour(g: Garment, lid: u32, colour: u32, first: bool, last: bool, stretch: vec4f) {
  let c = COLOUR + (g.colourFirst + colour) * 2u; let start = SU[c]; let count = SU[c+1u];
  for (var k = lid; k < count; k += W) { solve_row(g.rowFirst + start + k, g.nodeFirst, g.lambdaFirst + start + k, first, last, stretch); }
}
/** Shorten one over-long edge to its stretch limit (KnitDrapeSolver.limitStretch) and mark its nodes as moved. */
fn limit_row(row: u32, nodeFirst: u32, flag: u32, late: bool, last: bool, tense: u32) {
  let r = SQ[LIMIT_ROW + row]; let limit = bitcast<f32>(r.y);
  let na = nodeFirst + (r.x & 0xffffu); let nb = nodeFirst + (r.x >> 16u);
  let a = D[X + na]; let b = D[X + nb];
  let d = a.xyz - b.xyz; let squared = dot(d, d);
  if (squared <= limit * limit) { return; }
  var wa = a.w; var wb = b.w;
  if (late) {
    // A node in a grip is heavy; RANK.w holds by how much. In these passes it moves at its own mass again.
    let fa = D[RANK + na].w; let fb = D[RANK + nb].w;
    if (fa > 1.0) { wa *= fa; }
    if (fb > 1.0) { wb *= fb; }
    // Any edge still well past its limit after the heavy passes: the fabric is taut, and the grip stops pulling (solve).
    // Looking only at the edges under the fingers was not enough: a chest pull strained the wales at the shoulders to 0.56.
    if (last && squared > limit * limit * TAUT_SQUARED) { atomicStore(&FLAG[tense], 1u); }
  }
  let span = sqrt(squared); let scale = (limit - span) / ((wa + wb) * span);
  D[X + na] = vec4f(a.xyz + (wa * scale) * d, a.w);
  D[X + nb] = vec4f(b.xyz - (wb * scale) * d, b.w);
  // The VEL section is scratch: its w marks nodes a limit moved.
  D[VEL + na].w = 1.0; D[VEL + nb].w = 1.0;
  if (span > limit * LIMIT_TOLERANCE) { atomicStore(&FLAG[flag], 1u); }
}
/** Whether the limit pass just run found an edge beyond tolerance; one invocation copies it from the flags so that
 * the whole workgroup can leave the passes together. */
var<workgroup> limit_live: u32;
/** Limit passes: each goes over every colour of the maximum-length rows, then the moved nodes leave the wearer again
 * (no friction). They end with the first pass that finds every edge within tolerance.
 * held: a grip holds this garment. Its heavy nodes drag the cloth along in the first half of the passes; where that has
 * not brought every edge near its limit the fabric has no more to give: in the second half the grip gives instead, and
 * the garment is marked taut so that the grip does not pull on the next substep. */
fn limit_passes(inst: u32, g: Garment, lid: u32, fraction: f32, passes: u32, held: bool) {
  for (var k = 0u; k < passes; k++) {
    let flag = inst * FLAGS + k; let late = held && 2u * k >= passes;
    for (var colour = 0u; colour < g.limitColourCount; colour++) {
      let c = LIMIT_COLOUR + (g.limitColourFirst + colour) * 2u; let first = g.limitFirst + SU[c]; let count = SU[c+1u];
      for (var j = lid; j < count; j += W) { limit_row(first + j, g.nodeFirst, flag, late, k + TAUT_PASSES >= passes, TENSE + inst); }
      storageBarrier();
    }
    for (var i = lid; i < g.nodes; i += W) {
      let node = g.nodeFirst + i;
      if (D[VEL + node].w != 0.0) { D[VEL + node].w = 0.0; body_contact(inst, node, fraction, false, false, false); }
    }
    storageBarrier();
    if (lid == 0u) { limit_live = atomicLoad(&FLAG[flag]); }
    if (workgroupUniformLoad(&limit_live) == 0u) { break; }
  }
}
fn clear_flags(inst: u32, lid: u32) {
  if (lid == 0u) { for (var k = 0u; k < FLAGS; k++) { atomicStore(&FLAG[inst * FLAGS + k], 0u); } }
}

${l||u||c?`// --- cuffs, sleeve against torso, hands -------------------------------------------------------

struct Extras { ring: u32, ring0: u32, ring1: u32, probeFirst: u32, probeCount: u32, stripFirst: u32, strips0: u32, strips1: u32, hit: u32, bound: u32 }
fn extras_of(inst: u32) -> Extras {
  let i = INSTANCE + inst * INSTANCE_WORDS; let g = GARMENT + SU[i] * GARMENT_WORDS;
  return Extras(SU[g+17u], SU[g+18u] & 0xffffu, SU[g+18u] >> 16u, SU[g+19u], SU[g+20u], SU[g+21u], SU[g+22u] & 0xffffu, SU[g+22u] >> 16u, SLVH + SU[i+5u], SLVB + 2u * SU[i+6u]);
}
/** Marks a node this dispatch moved: the w of its REF slot (the cache search writes 0 there; solve reads only xyz). */
fn mark_moved(node: u32) { D[REF + node].w = 1.0; }
`:``}
${l?`
var<workgroup> cuff_through: array<atomic<u32>, 2>;
var<workgroup> cuff_centre: array<vec3f, 2>;
fn cuff_joint(inst: u32, k: u32, fraction: f32) -> vec3f {
  let at = CUFFJ + inst * 4u * CUFF_JOINTS + k; let before = D[at + 2u * CUFF_JOINTS].xyz;
  return before + fraction * (D[at].xyz - before);
}
/** Whether the segment p..q passes through triangle abc (Ray.intersectTriangle without culling, as createCuffAperture uses it). */
fn segment_through(p: vec3f, q: vec3f, a: vec3f, b: vec3f, c: vec3f) -> bool {
  let dir = q - p; let e1 = b - a; let e2 = c - a; let n = cross(e1, e2);
  var ddn = dot(dir, n); var sgn = 1.0;
  if (ddn < 0.0) { sgn = -1.0; ddn = -ddn; } else if (ddn == 0.0) { return false; }
  let diff = p - a;
  let u = sgn * dot(dir, cross(diff, e2)); if (u < 0.0) { return false; }
  let v = sgn * dot(dir, cross(e1, diff)); if (v < 0.0 || u + v > ddn) { return false; }
  let t = -sgn * dot(diff, n);
  return t >= 0.0 && t <= ddn;
}
/** Closest points of segments p1..q1 and p2..q2 (Ericson 5.1.9): the point on the first in xyz of [0], on the second in [1]. */
fn segment_segment(p1: vec3f, q1: vec3f, p2: vec3f, q2: vec3f) -> array<vec3f, 2> {
  let d1 = q1 - p1; let d2 = q2 - p2; let r = p1 - p2;
  let a = dot(d1, d1); let e = dot(d2, d2); let f = dot(d2, r);
  var s = 0.0; var t = 0.0;
  if (a <= 1.0e-12 && e <= 1.0e-12) { return array<vec3f, 2>(p1, p2); }
  if (a <= 1.0e-12) { t = clamp(f / e, 0.0, 1.0); }
  else {
    let c = dot(d1, r);
    if (e <= 1.0e-12) { s = clamp(-c / a, 0.0, 1.0); }
    else {
      let b = dot(d1, d2); let denom = a * e - b * b;
      if (denom > 1.0e-12) { s = clamp((b * f - c * e) / denom, 0.0, 1.0); }
      t = (b * s + f) / e;
      if (t < 0.0) { t = 0.0; s = clamp(-c / a, 0.0, 1.0); } else if (t > 1.0) { t = 1.0; s = clamp((b - c) / a, 0.0, 1.0); }
    }
  }
  return array<vec3f, 2>(p1 + s * d1, p2 + t * d2);
}
/** Cuff apertures (createCuffAperture): a limb that passes through its cuff's opening is left alone; a cuff the limb
 * has left is moved, whole, to the nearest point of the limb. The crossing test is spread over the workgroup; the
 * recovery, which is rare, is one invocation's work per cuff. */
fn cuff_apertures(inst: u32, g: Garment, e: Extras, lid: u32, fraction: f32) {
  if (lid < 2u) {
    let first = e.ring + lid * e.ring0; let count = select(e.ring0, e.ring1, lid == 1u);
    var sum = vec3f(0.0);
    for (var i = 0u; i < count; i++) { sum += D[X + g.nodeFirst + SU[CUFF_N + first + i]].xyz; }
    cuff_centre[lid] = sum / f32(max(1u, count));
  }
  workgroupBarrier();
  for (var k = lid; k < e.ring0 + e.ring1; k += W) {
    let s = u32(k >= e.ring0); let i = k - s * e.ring0; let first = e.ring + s * e.ring0; let count = select(e.ring0, e.ring1, s == 1u);
    let a = cuff_centre[s]; let b = D[X + g.nodeFirst + SU[CUFF_N + first + i]].xyz; let c = D[X + g.nodeFirst + SU[CUFF_N + first + (i + 1u) % count]].xyz;
    var p = cuff_joint(inst, s * CUFF_JOINTS, fraction);
    for (var j = 1u; j < CUFF_JOINTS; j++) {
      let q = cuff_joint(inst, s * CUFF_JOINTS + j, fraction);
      if (segment_through(p, q, a, b, c)) { atomicStore(&cuff_through[s], 1u); }
      p = q;
    }
  }
  workgroupBarrier();
  if (lid < 2u) {
    let first = e.ring + lid * e.ring0; let count = select(e.ring0, e.ring1, lid == 1u);
    if (count != 0u && atomicLoad(&cuff_through[lid]) == 0u) {
      // Translate the rim to the nearest pair of points, with a small margin inwards so that a tangent touch does not alternate sides.
      let centre = cuff_centre[lid]; var nearest = FAR; var shift = vec3f(0.0);
      var p = cuff_joint(inst, lid * CUFF_JOINTS, fraction);
      for (var j = 1u; j < CUFF_JOINTS; j++) {
        let q = cuff_joint(inst, lid * CUFF_JOINTS + j, fraction);
        for (var i = 0u; i < count; i++) {
          let b = D[X + g.nodeFirst + SU[CUFF_N + first + i]].xyz; let c = D[X + g.nodeFirst + SU[CUFF_N + first + (i + 1u) % count]].xyz;
          var tri = array<vec3f, 3>(centre, b, c);
          var cloth = vec3f(0.0); var bone = vec3f(0.0); var best = FAR;
          for (var side = 0u; side < 3u; side++) {
            let pair = segment_segment(tri[side], tri[(side + 1u) % 3u], p, q); let d = pair[0] - pair[1]; let d2 = dot(d, d);
            if (d2 < best) { best = d2; cloth = pair[0]; bone = pair[1]; }
          }
          for (var end = 0u; end < 2u; end++) {
            let point = select(p, q, end == 1u); let w = closest_barycentric(point, centre, b, c); let on = w.x * centre + w.y * b + w.z * c; let d = point - on; let d2 = dot(d, d);
            if (d2 < best) { best = d2; cloth = on; bone = point; }
          }
          if (best < nearest) {
            nearest = best;
            var inward = centre - cloth; let size = length(inward);
            if (size > 0.15) { inward *= 0.15 / size; }
            shift = bone - cloth - inward;
          }
        }
        p = q;
      }
      if (nearest < FAR) {
        for (var i = 0u; i < count; i++) { let node = g.nodeFirst + SU[CUFF_N + first + i]; let x = D[X + node]; D[X + node] = vec4f(x.xyz + shift, x.w); mark_moved(node); }
      }
    }
  }
  storageBarrier();
}
`:``}
${u?`
/** One torso face against a sleeve probe at p, seen along the body's left-right axis: (u, v, the face's distance from the
 * centre plane there, 1) when the probe lies inside the face in y and z; zero otherwise. Positions come from the VEL scratch. */
fn sleeve_face(nodeFirst: u32, f: u32, p: vec3f, s: f32) -> vec4f {
  let ids = SQ[SLV_F + f];
  let a = D[${s} + nodeFirst + ids.x].xyz; let b = D[${s} + nodeFirst + ids.y].xyz - a; let c = D[${s} + nodeFirst + ids.z].xyz - a;
  let det = b.y * c.z - b.z * c.y;
  if (abs(det) < 0.00001) { return vec4f(0.0); }
  let u = ((p.y - a.y) * c.z - (p.z - a.z) * c.y) / det; let v = (b.y * (p.z - a.z) - b.z * (p.y - a.y)) / det;
  if (u < 0.0 || v < 0.0 || u + v > 1.0) { return vec4f(0.0); }
  return vec4f(u, v, s * (a.x + u * b.x + v * c.x), 1.0);
}
fn sleeve_add(node: u32, value: f32) {
  atomicAdd(&FLAG[ACC + 2u * node], bitcast<u32>(i32(round(value * 65536.0)))); atomicAdd(&FLAG[ACC + 2u * node + 1u], 1u);
}
/** Sleeve against the side of the torso (createKnitDrapeSelfContact, at node level): each node of the inner sleeve is kept
 * outside the torso cloth of its side, seen along the left-right axis; the separation is shared with the face's nodes,
 * which average what several probes ask of them. search: look for each probe's face among the strips whose bounds hold
 * it; otherwise test only the face it found last time. */
fn sleeve_contact(inst: u32, g: Garment, e: Extras, lid: u32, fraction: f32, search: bool) {
${t.sleeveOncePerFrame?``:`  // Every node in the frame-end pose of its own stitch, as the wearer contact sees it. (Once a frame, after its last
  // substep, the nodes are in that pose already.)
  for (var i = lid; i < g.nodes; i += W) {
    let node = g.nodeFirst + i; let goal = D[TCUR + node].xyz; let before = D[TLAST + node].xyz;
    D[VEL + node] = vec4f(D[X + node].xyz + (1.0 - fraction) * (goal - before), 0.0);
  }
  storageBarrier();
`}  if (search) {
    for (var c = lid; c < e.strips0 + e.strips1; c += W) {
      let strip = SLV_S + 2u * (e.stripFirst + c); let first = SU[strip]; let end = first + SU[strip + 1u]; let s = select(1.0, -1.0, c >= e.strips0);
      var lo = vec2f(FAR); var hi = vec2f(-FAR); var out = -FAR;
      for (var f = first; f < end; f++) {
        let ids = SQ[SLV_F + f];
        for (var k = 0u; k < 3u; k++) { let v = D[${s} + g.nodeFirst + ids[k]].xyz; lo = min(lo, v.yz); hi = max(hi, v.yz); out = max(out, s * v.x); }
      }
      D[e.bound + 2u * c] = vec4f(lo, hi); D[e.bound + 2u * c + 1u] = vec4f(out, 0.0, 0.0, 0.0);
    }
  }
  storageBarrier();
  for (var k = lid; k < e.probeCount; k += W) {
    let rec = SQ[SLV_P + e.probeFirst + k]; let node = g.nodeFirst + rec.x; let x = D[X + node];
    if (x.w == 0.0) { continue; }
    let right = rec.y == 1u; let s = select(1.0, -1.0, right); let gap = bitcast<f32>(rec.z); let p = D[${s} + node].xyz;
    var best = vec4f(0.0, 0.0, -FAR, 0.0); var hit = NONE;
    if (search) {
      let first = select(0u, e.strips0, right); let count = select(e.strips0, e.strips1, right);
      for (var c = first; c < first + count; c++) {
        let box = D[e.bound + 2u * c];
        if (any(p.yz < box.xy) || any(p.yz > box.zw) || D[e.bound + 2u * c + 1u].x + gap <= s * p.x) { continue; }
        let strip = SLV_S + 2u * (e.stripFirst + c); let f0 = SU[strip]; let f1 = f0 + SU[strip + 1u];
        for (var f = f0; f < f1; f++) { let t = sleeve_face(g.nodeFirst, f, p, s); if (t.w != 0.0 && t.z > best.z) { best = t; hit = f; } }
      }
      D[e.hit + k] = vec4f(bitcast<f32>(hit), 0.0, 0.0, 0.0);
    } else {
      hit = bitcast<u32>(D[e.hit + k].x);
      if (hit != NONE) { best = sleeve_face(g.nodeFirst, hit, p, s); if (best.w == 0.0) { hit = NONE; } }
    }
    if (hit == NONE) { continue; }
    let depth = best.z - s * p.x + gap;
    if (depth <= 0.0) { continue; }
    let ids = SQ[SLV_F + hit]; let na = g.nodeFirst + ids.x; let nb = g.nodeFirst + ids.y; let nc = g.nodeFirst + ids.z;
    let wa = best.x + best.y - 1.0; let free = vec3f(f32(D[X + na].w != 0.0), f32(D[X + nb].w != 0.0), f32(D[X + nc].w != 0.0));
    // Regularised as on the CPU, so that a face of pinned nodes does not pull a single course taut.
    let scale = s * min(depth, 1.2) / (1.0 + free.x * wa * wa + free.y * best.x * best.x + free.z * best.y * best.y + 0.005);
    D[X + node] = vec4f(x.x + scale, x.yzw); mark_moved(node);
    if (free.x != 0.0) { sleeve_add(na, wa * scale); }
    if (free.y != 0.0) { sleeve_add(nb, -best.x * scale); }
    if (free.z != 0.0) { sleeve_add(nc, -best.y * scale); }
  }
  storageBarrier();
}
/** What the sleeve probes asked of a torso node, averaged: applied in dress()'s last pass over the nodes. */
fn sleeve_apply(node: u32) {
  let count = atomicLoad(&FLAG[ACC + 2u * node + 1u]);
  if (count == 0u) { return; }
  let sum = f32(bitcast<i32>(atomicLoad(&FLAG[ACC + 2u * node]))) / 65536.0;
  atomicStore(&FLAG[ACC + 2u * node], 0u); atomicStore(&FLAG[ACC + 2u * node + 1u], 0u);
  let x = D[X + node]; D[X + node] = vec4f(x.x + sum / f32(count), x.yzw); mark_moved(node);
}
`:``}
${l||u||c?`
/** After a substep's sweeps and wearer contact (and before a start's): cuff apertures, sleeve against torso, sleeve nodes
 * off the hand envelopes; then every node these moved leaves the wearer again, without friction, so contact wins. */
@compute @workgroup_size(W)
fn dress(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) lid: u32) {
  let inst = wid.x; let g = garment_of(inst); let e = extras_of(inst);
  let reset = (P.flags & 1u) != 0u;
  let fraction = select(f32(P.substep + 1u) / f32(P.substeps), 1.0, reset);
${l?`  cuff_apertures(inst, g, e, lid, fraction);`:``}
${u?t.sleeveOncePerFrame?`  if (reset || P.substep + 1u == P.substeps) { sleeve_contact(inst, g, e, lid, fraction, true); }`:`  sleeve_contact(inst, g, e, lid, fraction, reset || SLEEVE_SEARCH_ALL || P.substep == DRESS_FIRST);`:``}
  // One pass over the nodes: no step of it reads another node's position.
  for (var i = lid; i < g.nodes; i += W) {
    let node = g.nodeFirst + i;
${u?`    sleeve_apply(node);`:``}
${c?`
    let side = SU[NODE_F + g.nodeStatic + i] & 3u; let x = D[X + node];
    if (side != 0u && x.w != 0.0) {
      // In the frame-end pose, where the envelope was built.
      let aim = D[TCUR + node]; let p = x.xyz + (1.0 - fraction) * (aim.xyz - D[TLAST + node].xyz);
      // A cuff node stands off the hand by as much more as it stands off the skin: its band's stitches sit that much inside it.
      let h = hand_project(HAND + (inst * 2u + side - 1u) * HAND_QUADS, p, HAND_CLEARANCE + HAND_EXTRA + min(HAND_EDGE_MOST, aim.w - CLEARANCE));
      if (h.w != 0.0) { D[X + node] = vec4f(x.xyz + (h.xyz - p), x.w); mark_moved(node); }
    }`:``}
    if (D[REF + node].w != 0.0) { D[REF + node].w = 0.0; body_contact(inst, node, fraction, false, reset, true); }
  }
}
`:``}
/** Start: targets were copied to the particles by pose(); separate them from the wearer within the stretch limit, at rest. */
@compute @workgroup_size(W)
fn start(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) lid: u32) {
  let inst = wid.x; let g = garment_of(inst);
  clear_flags(inst, lid);
  for (var i = lid; i < g.nodes; i += W) { body_contact(inst, g.nodeFirst + i, 1.0, false, true, true); }
  storageBarrier();
${o?`  probe_sweep(inst, g, lid, 1.0, true, true);`:``}
  limit_passes(inst, g, lid, 1.0, RESET_LIMIT_PASSES, false);
  for (var i = lid; i < g.nodes; i += W) { let node = g.nodeFirst + i; D[PRIOR + node] = D[X + node]; }
}

/** First half of substep P.substep, one garment per workgroup: prediction, every iteration and colour sweep, then
 * wearer contact with friction. The limit passes are a second dispatch: in one shader they slowed the sweeps
 * by a quarter on Apple M1 even when no limit pass ran. */
@compute @workgroup_size(W)
fn solve(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) lid: u32) {
  let inst = wid.x; let g = garment_of(inst);
  let fraction = f32(P.substep + 1u) / f32(P.substeps);
  // A garment in a grip may stretch: its reach rows are relaxed by the largest factor its pinch rows carry.
  // xyz: where the hand wants the held cloth; w: how far reach rows near it may stretch (1: no grip).
  var stretch = vec4f(0.0, 0.0, 0.0, 1.0);
  for (var k = 0u; k < P.pinches; k++) {
    if (P.pinch[k].owner.x == inst) { stretch = vec4f(P.pinch[k].end.xyz, max(stretch.w, bitcast<f32>(P.pinch[k].owner.y))); }
  }
  predict(g, lid, fraction);
  storageBarrier();
  // A garment its last limit passes left taut is not pulled further: the hand waits for the fabric.
  var taut = false;
  if (P.pinches != 0u) { taut = atomicLoad(&FLAG[TENSE + inst]) != 0u; }
  // Nor do its reach rows give for now: on a close fit they are what keeps the fabric within its limit.
  if (taut) { stretch.w = 1.0; }
  for (var iteration = 0u; iteration < ITERATIONS; iteration++) {
    for (var colour = 0u; colour < g.colourCount; colour++) {
      sweep_colour(g, lid, colour, iteration == 0u, iteration + 1u == ITERATIONS, stretch);
      storageBarrier();
    }
    if (P.pinches != 0u) {
      // Pinches of one garment may share nodes: one invocation sweeps them in order.
      if (lid == 0u && !taut) {
        for (var k = 0u; k < P.pinches; k++) {
          if (P.pinch[k].owner.x != inst) { continue; }
          // Like the knit rows' multipliers, a pinch row's starts every substep at zero.
          var old = vec3f(0.0);
          if (iteration > 0u) { old = D[GRIP + k].xyz; }
          D[GRIP + k] = vec4f(solve_pinch(k, g.nodeFirst, fraction, old), 0.0);
        }
      }
      storageBarrier();
    }
  }
  // A frame that rebuilt this instance's cache ranks every shortlist from it.
  let rank = P.substep == 0u && (RANK_EVERY_FRAME || atomicLoad(&FLAG[RUN + inst]) != 0u);
  for (var i = lid; i < g.nodes; i += W) { body_contact(inst, g.nodeFirst + i, fraction, FRICTION, rank, true); }
  if (P.substep + 1u == P.substeps) {
    // A node that has travelled far relative to its posed stitch (fast cloth, a pinch drag) may be leaving the
    // triangles it cached: rebuild this instance's cache at the start of the next frame, whatever its turn.
    var moved = false;
    for (var i = lid; i < g.nodes; i += W) {
      let node = g.nodeFirst + i; let x = D[X + node];
      if (x.w == 0.0) { continue; }
      let u = x.xyz - D[TCUR + node].xyz - D[REF + node].xyz;
      moved = moved || dot(u, u) > STALE_SQUARED;
    }
    if (moved) { atomicStore(&FLAG[STALE + inst], 1u); }
  }
}

${n>0?`
const SELF_R: f32 = ${$(n)};
const SELF_NEAR: f32 = ${$(t.selfNearFactor??.5)};
const SELF_REJECT2: f32 = ${$((t.selfRejectCm??10)**2)};
const SELF_TRIANGLES: u32 = ${t.selfTriangles??0}u;
const SELF_TRI: u32 = ${t.selfTriangleFirst??0}u;
/** Cloth against itself, after a substep's sweeps: a node within SELF_R of a triangle of its garment's cloth that it is
 * not a corner of is pushed off it to SELF_R, or to SELF_NEAR of how far it is from that point of the triangle in the
 * posed shape where that is less (cloth that lies close as worn: a seam, a sleeve at the armpit). Only the node moves:
 * the other layer's nodes meet this layer's triangles in the same pass. Every node against every triangle, one node an
 * invocation: for a few garments at a time. A node's pushes are averaged (Jacobi) and applied by selfa. */
@compute @workgroup_size(W)
fn selfc(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) lid: u32) {
  let inst = wid.x; let g = garment_of(inst); let i = wid.y * W + lid;
  if (i >= g.nodes) { return; }
  let node = g.nodeFirst + i; let x = D[X + node];
  var sum = vec3f(0.0); var count = 0.0;
  if (x.w != 0.0) {
    let tx = D[TCUR + node].xyz;
    for (var t = 0u; t < SELF_TRIANGLES; t++) {
      let corners = SQ[SELF_TRI + t]; let ia = corners.x; let ib = corners.y; let ic = corners.z;
      let a = D[X + g.nodeFirst + ia].xyz; let ea = x.xyz - a;
      if (dot(ea, ea) > SELF_REJECT2 || ia == i || ib == i || ic == i) { continue; }
      let b = D[X + g.nodeFirst + ib].xyz; let c = D[X + g.nodeFirst + ic].xyz;
      let w = closest_barycentric(x.xyz, a, b, c);
      let e = x.xyz - (w.x * a + w.y * b + w.z * c); let d2 = dot(e, e);
      if (d2 >= SELF_R * SELF_R) { continue; }
      let posed = tx - (w.x * D[TCUR + g.nodeFirst + ia].xyz + w.y * D[TCUR + g.nodeFirst + ib].xyz + w.z * D[TCUR + g.nodeFirst + ic].xyz);
      let apart = min(SELF_R, SELF_NEAR * length(posed)); let d = sqrt(d2);
      if (d >= apart) { continue; }
      // On the triangle itself there is no direction to leave by: its normal, toward the side the node came from.
      var n = e / max(d, 1.0e-6);
      if (d < 1.0e-4) { n = normalize(cross(b - a, c - a)); let came = D[PRIOR + node].xyz - a; if (dot(came, n) < 0.0) { n = -n; } }
      sum += n * (apart - d); count += 1.0;
    }
  }
  D[SELF + node] = vec4f(sum, count);
}
/** Apply selfc's pushes; a node they moved then leaves the wearer again, without friction. */
@compute @workgroup_size(W)
fn selfa(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) lid: u32) {
  let inst = wid.x; let g = garment_of(inst);
  let fraction = f32(P.substep + 1u) / f32(P.substeps);
  for (var i = lid; i < g.nodes; i += W) {
    let node = g.nodeFirst + i; let c = D[SELF + node];
    if (c.w == 0.0) { continue; }
    let x = D[X + node]; D[X + node] = vec4f(x.xyz + c.xyz / c.w, x.w);
    body_contact(inst, node, fraction, false, false, true);
  }
}
`:``}
/** Second half of a substep: the stretch limit alternated with frictionless contact. The next prediction takes
 * the substep's velocity from the positions this leaves. */
@compute @workgroup_size(W)
fn finish(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) lid: u32) {
  let inst = wid.x; let g = garment_of(inst);
  let fraction = f32(P.substep + 1u) / f32(P.substeps);
  var held = false;
  for (var k = 0u; k < P.pinches; k++) { held = held || P.pinch[k].owner.x == inst; }
  // Between a frame's substeps only cloth in a grip is held to the limit: a firm pull stretches it within a substep.
  if (!LIMIT_EVERY_SUBSTEP && P.substep + 1u != P.substeps && !held) { return; }
  clear_flags(inst, lid);
  if (lid == 0u) { atomicStore(&FLAG[TENSE + inst], 0u); }
  storageBarrier();
  limit_passes(inst, g, lid, fraction, LIMIT_PASSES, held);
}
`}var sr=1/60,cr={scale:100,rows:3},lr=[`pose`,`refresh`,`simulate`];async function ur(){let e=await navigator.gpu?.requestAdapter({powerPreference:`high-performance`});if(!e)throw Error(`No WebGPU adapter.`);return e.requestDevice({requiredFeatures:e.features.has(`timestamp-query`)?[`timestamp-query`]:[],requiredLimits:{maxBufferSize:e.limits.maxBufferSize,maxStorageBufferBindingSize:e.limits.maxStorageBufferBindingSize}})}async function dr(e,t,n={}){let r=n.edgeClearanceScale??1.5,i=n.openings===!1?!1:n.openings===`probes`||n.openings===`edge-probes`?n.openings:`edges`,a=i===`edges`||i===`edge-probes`,o=n.handHull??!0,s=t.rig.hands,c=a&&o&&s?{...t.rig,hands:{...s,vertices:[Zn(t.rig.clusterPositions,s.vertices[0]),Zn(t.rig.clusterPositions,s.vertices[1])]}}:t.rig,l=$n({...t,rig:c,garments:t.garments.map(e=>({...e,openings:i===`probes`?e.openings:i===`edge-probes`?e.edgeProbes:void 0,edges:a&&e.edges?{hand:e.edges.hand,clearance:Float32Array.from(e.edges.clearance,e=>Math.min(1.5,e*r))}:void 0,cuffs:n.cuffs===!1?void 0:e.cuffs,sleeves:n.sleeves===!1?void 0:e.sleeves}))},{fuseReach:n.fuseReach,hemBend:n.hemBend??cr,sortRows:n.sortRows}),u=n.candidates??32,d=Math.max(1,n.refreshStride??8),f=n.staleFraction??.5,p=n.cacheRadiusCm??2,m=n.settleFrames??30,h=n.shortlist??4;if(![0,4,8].includes(h))throw Error(`A knit contact shortlist holds 0, 4 or 8 triangles.`);if(u<4||u%4)throw Error(`Knit wearer cache size must be a positive multiple of four.`);let g=n.substeps??4,_=n.iterations??2,v=n.limitPasses??32,y=v?n.resetLimitPasses??64:0,b=n.limitEvery??`frame`,x=n.openingsEvery??(i===`edge-probes`?`dress`:`substep`),S=sr/g,C=Math.exp(Math.log(kt.damping)*S/kt.step),{vertexCount:w,jointCount:T}=t.rig,E=l.instanceCount,D=Math.max(1,Math.min(g,n.dressEvery??2)),O=Array.from({length:g},(e,t)=>(g-1-t)%D==0),k=Math.max(0,n.selfCollision?.thicknessCm??0),A=k>0?Uint32Array.from(n.selfCollision.triangles):new Uint32Array,j=Math.max(1,n.selfCollision?.every??1),M=ir(l,w,k>0),N=or(l,{candidates:u,relaxation:n.relaxation??1,shortlist:h,rankTravelCm:n.rankTravelCm??.1,rankEveryFrame:n.rankEveryFrame??!1,cacheRadiusCm:p,staleFraction:f,clearanceCm:Bt.clearanceCm,friction:n.friction??!0,staticFriction:n.staticFriction??Bt.friction.static,kineticFriction:n.kineticFriction??Bt.friction.kinetic,stepSeconds:S,damping:C,gravityCmPerS2:kt.gravityCmPerS2,alphaScale:(kt.step/S)**2,stiffening:n.stiffening??!0,iterations:_,limitPasses:v,resetLimitPasses:y,limitEverySubstep:b===`substep`,tautPasses:n.tautPasses,vertexCount:w,jointCount:T,probeOnce:x===`frame`,probeFirstSubstep:x===`dress`?O.indexOf(!0):0,probeMarginCm:n.probeMarginCm??(i===`edge-probes`?.5:.75),probeCacheRadiusCm:n.probeCacheRadiusCm??(i===`edge-probes`?1:1.5),handClearanceCm:qt.handCm,probeClearanceCm:qt.skinCm,sleeveSearchEverySubstep:n.sleeveEvery===`search`,sleeveOncePerFrame:(n.sleeveEvery??`frame`)===`frame`,handNodeExtraCm:n.handNodeExtraCm??.3,handEdgeMostCm:n.handEdgeMostCm??.4,dressFirstSubstep:O.indexOf(!0),selfRadiusCm:k,selfNearFactor:n.selfCollision?.nearFactor,selfTriangles:A.length/3,selfTriangleFirst:l.quads.length/4,selfRejectCm:n.selfCollision?.rejectCm});e.pushErrorScope(`validation`);let ee=e.createShaderModule({code:N,label:`knit world`}),P=(await ee.getCompilationInfo()).messages.filter(e=>e.type===`error`);if(P.length)throw Error(`Knit world WGSL: `+P.map(e=>`${e.lineNum}:${e.linePos} ${e.message}`).join(`
`));let te=[];function F(t,n,r,i){let a=e.createBuffer({label:t,size:Math.max(16,Math.ceil(n/4)*4),usage:r,mappedAtCreation:!!i});return i&&(new Uint8Array(a.getMappedRange()).set(new Uint8Array(i.buffer,i.byteOffset,i.byteLength)),a.unmap()),te.push(a),a}let I=GPUBufferUsage.STORAGE,ne=e.limits.minUniformBufferOffsetAlignment,re=Math.ceil(nr/ne)*ne,ie=F(`knit static ints`,l.ints.byteLength,I,l.ints),ae=F(`knit static floats`,l.floats.byteLength,I,l.floats),oe=new Uint32Array(l.quads.length+4*A.length/3);oe.set(l.quads);for(let e=0;e<A.length/3;e++)oe.set(A.subarray(3*e,3*e+3),l.quads.length+4*e);let se=F(`knit static records`,oe.byteLength,I,oe),ce=new Float32Array(E*l.poseStride),le=F(`knit poses`,ce.byteLength,I|GPUBufferUsage.COPY_DST),L=F(`knit dynamic`,M.size*16,I|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),R=F(`knit multipliers`,l.rowTotal*4,I),ue=F(`knit wearer cache`,(l.cacheItems*u+l.nodeTotal*4*2)*4,I,new Uint32Array(l.cacheItems*u+l.nodeTotal*4*2).fill(rr)),de=F(`knit flags`,(E*(3+Math.max(1,v,y))+1+(l.sleeveProbeTotal?2*l.nodeTotal:0))*4,I|GPUBufferUsage.COPY_SRC),fe=F(`knit params`,g*re,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),pe=new Uint32Array(g*re/4),me=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:`uniform`,hasDynamicOffset:!0,minBindingSize:nr}},...[1,2,3].map(e=>({binding:e,visibility:GPUShaderStage.COMPUTE,buffer:{type:`read-only-storage`}})),...[4,5,6].map(e=>({binding:e,visibility:GPUShaderStage.COMPUTE,buffer:{type:`storage`}})),{binding:7,visibility:GPUShaderStage.COMPUTE,buffer:{type:`read-only-storage`}},{binding:8,visibility:GPUShaderStage.COMPUTE,buffer:{type:`storage`}}]}),he=e.createBindGroup({layout:me,entries:[{binding:0,resource:{buffer:fe,size:nr}},...[ie,ae,le,L,R,ue,se,de].map((e,t)=>({binding:t+1,resource:{buffer:e}}))]}),ge=e.createPipelineLayout({bindGroupLayouts:[me]}),_e=l.probeTotal>0,ve=l.hands||l.cuffs||l.sleeveProbeTotal>0,ye=[`pose`,`refresh`,`search`,`start`,`solve`,`finish`,..._e?[`probe`]:[],...ve?[`dress`]:[],...k>0?[`selfc`,`selfa`]:[]],be=Object.fromEntries(await Promise.all(ye.map(async t=>[t,await e.createComputePipelineAsync({layout:ge,compute:{module:ee,entryPoint:t},label:`knit `+t})]))),xe=await e.popErrorScope();if(xe)throw Error(`Knit world pipelines: `+xe.message);let Se=(n.timestampFrames??0)>0&&e.features.has(`timestamp-query`);function Ce(e){let t=[],n=(e,n,r=0,i=1)=>t.push({name:e,pass:n,block:r,pipeline:be[e],x:E,y:i});if(n(`pose`,0),n(`refresh`,1),n(`search`,1,0,ar(l)),e)ve&&n(`dress`,2),n(`start`,2);else for(let e=0;e<g;e++)n(`solve`,2,e),ve&&O[e]&&n(`dress`,2,e),_e&&(x===`substep`||(x===`dress`?O[e]:e===g-1))&&n(`probe`,2,e),k>0&&(g-1-e)%j==0&&(n(`selfc`,2,e,Math.ceil(Math.max(...l.nodeCount)/tr.simulate)),n(`selfa`,2,e)),v&&n(`finish`,2,e);return t}let we=Ce(!1),Te=Ce(!0),z=Se&&!!n.profile,Ee=Se?n.timestampFrames:0,B=z?we.length:lr.length,V=Se?e.createQuerySet({type:`timestamp`,count:B*2}):void 0,De=Se?F(`knit pass stamps`,B*16,GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC):void 0,H=Se?F(`knit pass times`,Ee*B*16,GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC):void 0,Oe=0,U=0,ke=!1,W=new Map,Ae=1,je={stiffnessNPerM:n.pinch?.stiffnessNPerM??q.stiffnessNPerM,maxForceN:n.pinch?.maxForceN??q.maxForceN,maxPointSpeedCmPerS:n.pinch?.maxPointSpeedCmPerS??q.maxPointSpeedCmPerS},Me=gt(S,_,je),Ne=n.pinch?.heldReachScale??q.heldReachScale,Pe=Math.max(1,Math.round(q.reachEaseSeconds/sr)),Fe=new Uint32Array(1),Ie=new Float32Array(Fe.buffer),Le=new ArrayBuffer(nr),G=new Uint32Array(Le),K=new Float32Array(Le);K.set([0,0,Me.maxTravel,0],8);let Re=n.pinch?.gripMassFactor??q.gripMassFactor,ze=e=>l.layout.GARMENT+l.ints[l.layout.INSTANCE+e*8]*24,Be=new Float32Array(1),Ve=new Uint32Array(Be.buffer);function He(t,n=[]){let r=new Map(n.map(e=>[e,1]));for(let e of W.values())if(e.instance===t&&e.released<0){let t=Math.max(...e.rows.map(e=>e.share));for(let n of e.rows)n.hit.ids.forEach((e,i)=>{n.hit.weights[i]&&r.set(e,Math.max(r.get(e)??1,1+(Re-1)*n.share/t))})}let i=l.ints[ze(t)+1];for(let[n,a]of r)Ve[0]=l.quads[4*(l.layout.NODE_B+i+n)+3],Be[0]/=a,e.queue.writeBuffer(L,(M.X+l.nodeFirst[t]+n)*16+12,Be),Be[0]=a>1?a:0,e.queue.writeBuffer(L,(M.RANK+l.nodeFirst[t]+n)*16+12,Be)}let Ue=e=>e.rows.flatMap(e=>e.hit.ids.filter((t,n)=>e.hit.weights[n])),We=()=>{let e=0;for(let t of W.values())e+=t.released<0?t.rows.length:1;return e};function Ge(e){let t=0,n=[];if(e){let e=[...W.values()].filter(e=>e.released<0).map(e=>[e.instance,Ue(e)]);W.clear();for(let[t,n]of e)He(t,n)}else for(let[e,r]of W){if(r.released<0)r.held=Math.min(Pe,r.held+1);else if(++r.released>Pe){W.delete(e);continue}let i=r.released<0?r.held/Pe:r.held/Pe*(1-r.released/Pe);Ie[0]=1+(Ne-1)*i*i*(3-2*i);let a=ht(r.current,r.desired,sr);for(let e of r.released<0?r.rows:[{hit:{ids:[0,0,0,0],weights:[0,0,0,0]},offset:[0,0,0],share:1}]){let i=12+20*t++,o=r.current.map((t,n)=>t+e.offset[n]),s=a.map((t,n)=>t+e.offset[n]);G.set(e.hit.ids,i),K.set(e.hit.weights,i+4),K.set(o,i+8),K[i+11]=Me.alpha/e.share,K.set(s,i+12),K[i+15]=Me.maxMultiplier*e.share,G[i+16]=r.instance,G[i+17]=Fe[0],n.push({...e.hit,start:o,end:s,share:e.share,settings:je,reachScale:Ie[0],instance:r.instance})}r.current=a}return G[6]=t,n}let Ke=[];function qe(t){e.queue.writeBuffer(le,0,ce);let n=t||Oe<m?1:d;G.set([g,+!!t,Oe,n,0,0]),Ke=Ge(t);for(let e=0;e<g;e++)G[5]=e,pe.set(G,e*re/4);e.queue.writeBuffer(fe,0,pe);let r=e.createCommandEncoder(),i=t?Te:we,a,o=-1;i.forEach((e,n)=>{let i=z&&!t?n:e.pass;i!==o&&(a?.end(),o=i,a=r.beginComputePass(V&&(!z||!t)?{timestampWrites:{querySet:V,beginningOfPassWriteIndex:2*i,endOfPassWriteIndex:2*i+1}}:{})),a.setBindGroup(0,he,[e.block*re]),a.setPipeline(e.pipeline),a.dispatchWorkgroups(e.x,e.y)}),a?.end(),V&&De&&H&&(!z||!t)&&(r.resolveQuerySet(V,0,B*2,De,0),r.copyBufferToBuffer(De,0,H,U%Ee*B*16,B*16),U++),e.queue.submit([r.finish()]),t||Oe++}async function Je(t,n,r){let i=e.createBuffer({size:r,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let a=e.createCommandEncoder();return a.copyBufferToBuffer(t,n,i,0,r),e.queue.submit([a.finish()]),await i.mapAsync(GPUMapMode.READ),i.getMappedRange().slice(0)}finally{i.destroy()}}async function Ye(e,t){let n=new Float32Array(await Je(L,e*16,t*16)),r=new Float32Array(t*3);for(let e=0;e<t;e++)r[3*e]=n[4*e],r[3*e+1]=n[4*e+1],r[3*e+2]=n[4*e+2];return r}return{packing:l,options:{candidates:u,refreshStride:d,cacheRadiusCm:p,staleFraction:f,settleFrames:m,substeps:g,iterations:_,limitPasses:v,resetLimitPasses:y,limitEvery:b,openingsEvery:x,stepSeconds:S,openings:i,cuffs:l.cuffs,sleeves:l.sleeveProbeTotal>0,sleeveEvery:n.sleeveEvery??`frame`,dressEvery:D},dispatchesPerStep:we.length,pose:ce,setPose(e,t,n){er(ce,e*l.poseStride,T,t,n,l.modeCount)},reset(){Oe=0,qe(!0)},step(){qe(!1)},get frame(){return Oe},submitted:()=>e.queue.onSubmittedWorkDone(),readInstance:e=>Ye(M.X+l.nodeFirst[e],l.nodeCount[e]),readInstanceTargets:e=>Ye(M.TCUR+l.nodeFirst[e],l.nodeCount[e]),readWearer:e=>Ye(M.SKIN+e*w,w),async readProbeStates(e){let t=l.probeCount[e];if(!t)return new Uint8Array;let n=new Float32Array(await Je(L,(M.PSTATE+l.probeFirst[e])*16,Math.max(1,t)*16));return Uint8Array.from({length:t},(e,t)=>{let r=n[4*t]**2+n[4*t+1]**2+n[4*t+2]**2,i=r>.5;return(i?2:0)|(i?r>2.5:n[4*t+3]!==0)})},async readEarlyRebuilds(){return new Uint32Array(await Je(de,E*(2+Math.max(1,v,y))*4,4))[0]},async readPassTimes(){if(!H||!U)return;let e=Math.min(U,Ee),t=new BigUint64Array(await Je(H,0,e*B*16)),n=(e,n)=>Number(t[(e*B+n)*2+1]-t[(e*B+n)*2])/1e6,r=(e,t)=>z?we.reduce((r,i,a)=>r+(i.pass===t?n(e,a):0),0):n(e,t),i=e=>e.sort((e,t)=>e-t)[e.length>>1],a=t=>Array.from({length:e},(e,n)=>t(n)),o=lr.map((t,n)=>a(e=>r(e,n)).reduce((e,t)=>e+t,0)/e),s=lr.map((e,t)=>i(a(e=>r(e,t))));return U=0,{pose:o[0],refresh:o[1],simulate:o[2],total:o[0]+o[1]+o[2],median:{pose:s[0],refresh:s[1],simulate:s[2],total:i(a(e=>r(e,0)+r(e,1)+r(e,2)))},stages:z?we.map((e,t)=>({name:e.name,block:e.block,medianMs:i(a(e=>n(e,t)))})):void 0}},pinch(e,t,n,r){if(!(e>=0&&e<E)||n.length!==3||!n.every(Number.isFinite))throw Error(`Invalid knit pinch.`);let i=l.nodeCount[e],a=[{hit:mt(t,i),offset:[0,0,0],share:1}];if(r){let e=r.ids.length;if(!e||r.offsets.length!==3*e||r.shares.length!==e||!r.offsets.every(Number.isFinite)||!r.shares.every(e=>e>0&&e<=1+1e-6)||Math.abs(r.shares.reduce((e,t)=>e+t,0)-1)>1e-4)throw Error(`Invalid knit pinch patch.`);a=r.ids.map((e,t)=>({hit:mt({ids:[e,e,e,e],weights:[1,0,0,0]},i),offset:[r.offsets[3*t],r.offsets[3*t+1],r.offsets[3*t+2]],share:r.shares[t]}))}if(We()+a.length>32)throw Error(`At most 32 pinched nodes at once.`);let o=[n[0],n[1],n[2]];return W.set(Ae,{instance:e,rows:a,current:o,desired:[...o],held:0,released:-1}),He(e),Ae++},pinchState(e){let t=W.get(e);return t&&t.released<0?{instance:t.instance,hand:[...t.current],target:[...t.desired],rows:t.rows}:void 0},movePinch(e,t){let n=W.get(e);if(t.length!==3||!t.every(Number.isFinite))throw Error(`Invalid knit pinch move.`);!n||n.released>=0||(n.desired=[t[0],t[1],t[2]])},releasePinch(e){let t=W.get(e);t&&t.released<0&&(t.released=0,He(t.instance,Ue(t)))},get lastPinches(){return Ke},pinchSettings:{...q,...je},async pick(e,t,n,r){let i=performance.now(),a=await Ye(M.X+l.nodeFirst[e],l.nodeCount[e]),o=performance.now(),s=yt(a,t,n,r);return s&&{...s,patch:_t(a,t,s),readbackMs:o-i,rayMs:performance.now()-o}},gpu:{dynamic:L,layout:M,cache:ue,pose:le},dispose(){if(!ke){ke=!0;for(let e of te)e.destroy();V?.destroy()}}}}export{ve as C,z as S,et as _,Fn as a,Qe as b,jn as c,bn as d,Dn as f,yt as g,_t as h,er as i,Mn as l,Ct as m,dr as n,Un as o,An as p,ur as r,Pn as s,sr as t,pn as u,Je as v,Ae as x,rt as y};