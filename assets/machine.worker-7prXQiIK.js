(function(){let e=(e,t,n)=>Math.min(n,Math.max(t,e)),t=(e,t,n)=>e+(t-e)*n,n=e=>Math.round(e*10)/10;function r(e){let t=[...e].sort((e,t)=>e[0]-t[0]).filter((e,t,n)=>t===0||e[0]-n[t-1][0]>1e-6),n=t.length;if(n===0)return()=>0;if(n===1)return()=>t[0][1];let r=t.map(e=>e[0]),i=t.map(e=>e[1]),a=[],o=[];for(let e=0;e<n-1;e++)a.push(r[e+1]-r[e]),o.push((i[e+1]-i[e])/a[e]);let s=Array(n);s[0]=o[0],s[n-1]=o[n-2];for(let e=1;e<n-1;e++)if(o[e-1]*o[e]<=0)s[e]=0;else{let t=2*a[e]+a[e-1],n=a[e]+2*a[e-1];s[e]=(t+n)/(t/o[e-1]+n/o[e])}return e=>{if(e<=r[0])return i[0];if(e>=r[n-1])return i[n-1];let t=0,o=n-1;for(;o-t>1;){let n=t+o>>1;r[n]>e?o=n:t=n}let c=(e-r[t])/a[t],l=c*c,u=l*c;return(2*u-3*l+1)*i[t]+(u-2*l+c)*a[t]*s[t]+(-2*u+3*l)*i[t+1]+(u-l)*a[t]*s[t+1]}}let i=[],a=[];for(let e=0;e<48;e++){let t=e/48*Math.PI*2;i.push(Math.cos(t)),a.push(Math.sin(t))}function o(e){let t=2/e.n,n=0,r=0,o=0,s=0,c=0;for(let l=0;l<48;l++){let u=i[l],d=a[l],f=e.a*Math.sign(u)*Math.abs(u)**+t,p=(d>=0?e.bf:e.bb)*Math.sign(d)*Math.abs(d)**+t;l===0?(s=f,c=p):n+=Math.hypot(f-r,p-o),r=f,o=p}return n+=Math.hypot(s-r,c-o),n*1.0007}function s(e,t){return{...e,a:e.a*t,bf:e.bf*t,bb:e.bb*t}}function c(e,t){let n=e/o({cx:0,cz:0,a:1,bf:t.bf,bb:t.bb,n:t.n});return{cx:t.cx??0,cz:t.cz??0,a:n,bf:t.bf*n,bb:t.bb*n,n:t.n}}function l(e,t,[n,r],i){let a=Math.ceil((r-n)/.4)+1,o=(r-n)/(a-1),s=new Float64Array(a*6);for(let e=0;e<a;e++){let r=t(n+e*o);s.set([r.cx,r.cz,r.a,r.bf,r.bb,r.n],e*6)}return{part:e,lo:n,hi:r,sections:s,step:o,frame:i,cos:Math.cos(i?.angle??0),sin:Math.sin(i?.angle??0)}}function u(e,t){let n=Math.min(e.sections.length/6-1,Math.max(0,(t-e.lo)/e.step)),r=Math.floor(n)*6,i=Math.min(r+6,e.sections.length-6),a=n%1,o=t=>e.sections[r+t]+(e.sections[i+t]-e.sections[r+t])*a;return{cx:o(0),cz:o(1),a:o(2),bf:o(3),bb:o(4),n:o(5)}}function d(e,t,n){return((Math.abs(t-e.cx)/e.a)**+e.n+(Math.abs(n-e.cz)/(n>=e.cz?e.bf:e.bb))**+e.n)**(1/e.n)-1}function f(e,t){let n=e.frame,r=t[0]-(n?.joint[0]??0),i=t[1]-(n?.joint[1]??0),a=t[2]-(n?.joint[2]??0),o=r*e.cos+i*e.sin,s=-r*e.sin+i*e.cos,c=u(e,s),l=Math.abs(o-c.cx)/c.a,f=Math.abs(a-c.cz)/(a>=c.cz?c.bf:c.bb),p=(l**+c.n+f**+c.n)**(1/c.n),m=.1,h=a>=c.cz?c.bf:c.bb,g=p>1e-9?p**(1-c.n):0,_=g*l**(c.n-1)*Math.sign(o-c.cx)/c.a,v=(d(u(e,s+m),o,a)-d(u(e,s-m),o,a))/(2*m),y=g*f**(c.n-1)*Math.sign(a-c.cz)/h,b=Math.hypot(_,v,y);b<1e-8&&(_=0,v=0,y=1,b=1/Math.min(c.a,c.bf,c.bb));let x=(p-1)/b,S=Math.hypot(_,v,y);_/=S,v/=S,y/=S;let C=Math.max(e.lo-s,s-e.hi),w=s<(e.lo+e.hi)/2?-1:1,T=Math.max(x,C);if(C>0&&x>0){T=Math.hypot(x,C),_=_*x/T,v=(v*x+w*C)/T,y=y*x/T;let e=Math.hypot(_,v,y);_/=e,v/=e,y/=e}else C>x&&(_=0,v=w,y=0);let E=[_*e.cos-v*e.sin,_*e.sin+v*e.cos,y];return{distance:T,normal:E,point:[t[0]-E[0]*T,t[1]-E[1]*T,t[2]-E[2]*T],part:e.part}}function p(e){let t=[l(`torso`,e.torso,e.torsoRange),l(`neck`,e.neck,e.neckRange),l(`head`,e.head,e.headRange),...e.armFrames.map(t=>l(t.side===1?`arm-left`:`arm-right`,e.arm,e.armRange,t)),...[1,-1].map(t=>l(t===1?`leg-left`:`leg-right`,n=>e.legSection(t,n),e.legRange))],n=e=>{let n=f(t[0],e);for(let r=1;r<t.length;r++){let i=f(t[r],e);i.distance<n.distance&&(n=i)}return n};return{sample:n,project(t,r=.2){let i=[...t],a=Math.max(0,Number.isFinite(r)?r:.2);for(let e=0;e<32;e++){let e=n(i);if(e.distance>=a-1e-4)break;let t=a-e.distance+.001;i[0]+=e.normal[0]*t,i[1]+=e.normal[1]*t,i[2]+=e.normal[2]*t}if(n(i).distance<a-1e-4){let r=[n(t).normal,[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]],o=1/0;for(let s of r){let r=0,c=e.m.height*2+a;for(let e=0;e<28;e++){let e=(r+c)/2,i=[t[0]+s[0]*e,t[1]+s[1]*e,t[2]+s[2]*e];n(i).distance>=a?c=e:r=e}c<o&&(o=c,i[0]=t[0]+s[0]*(c+.001),i[1]=t[1]+s[1]*(c+.001),i[2]=t[2]+s[2]*(c+.001))}}return i}}}let m={height:{min:145,max:205,label:`Height`,group:`Proportions`},inseam:{min:62,max:98,label:`Inseam`,group:`Proportions`},armLength:{min:46,max:72,label:`Arm length`,group:`Proportions`},neck:{min:28,max:48,label:`Neck`,group:`Upper body`},shoulderWidth:{min:34,max:56,label:`Shoulder width`,group:`Upper body`},chest:{min:74,max:140,label:`Chest / bust`,group:`Upper body`},underbust:{min:64,max:130,label:`Underbust`,group:`Upper body`},waist:{min:56,max:136,label:`Waist`,group:`Upper body`},upperArm:{min:22,max:46,label:`Upper arm`,group:`Arms`},wrist:{min:13,max:21,label:`Wrist`,group:`Arms`},hip:{min:78,max:144,label:`Hip`,group:`Lower body`},thigh:{min:42,max:82,label:`Thigh`,group:`Lower body`},knee:{min:30,max:50,label:`Knee`,group:`Lower body`},calf:{min:28,max:50,label:`Calf`,group:`Lower body`},ankle:{min:18,max:30,label:`Ankle`,group:`Lower body`}};function h(t){let n={...t};for(let r of Object.keys(m)){let{min:i,max:a}=m[r];n[r]=Number.isFinite(t[r])?e(t[r],i,a):(i+a)/2}return n}function g(e){let t=t=>r(e.map(e=>[e.y,e.s[t]])),n=t(`cx`),i=t(`cz`),a=t(`a`),o=t(`bf`),s=t(`bb`),c=t(`n`);return e=>({cx:n(e),cz:i(e),a:Math.max(.05,a(e)),bf:Math.max(.05,o(e)),bb:Math.max(.05,s(e)),n:c(e)})}var _=class{m;L;torso;torsoRange;arm;armRange;armFrames;deltoidR;legRange;neck;neckRange;head;headRange;legBase;legX;collider;constructor(t){t=h(t),this.m=t;let n=t.height,i=.045*n,a=t.inseam,l=i+(a-i)*.575,u=l-(l-i)*.3,d=a+.045*n,f=.818*n,p=e(Math.max(d+.08*n,.615*n),d+(f-d)*.18,f-.06*n),m=e(.675*n,p+(f-p)*.2,f-.035*n),_=e(.72*n,m+(f-m)*.2,f-.02*n),v=e(.745*n,_+(f-_)*.2,f-.012*n),y=.846*n,b=.066*n,x=n-b,S={ankleY:i,calfY:u,kneeY:l,crotchY:a,hipY:d,waistY:p,underbustY:m,bustY:_,armpitY:v,shoulderY:f,hpsY:y,neckTopY:x-b*.55,headCenterY:x,headHalfH:b,torsoBottomY:a-3.5};this.L=S;let C=e((t.chest-t.underbust-6)*.35,0,6.5),w=c(t.hip,{bf:.62,bb:.76,n:2.15}),T=c(t.waist,{bf:.74,bb:.72,n:2.1}),E=c(t.underbust,{bf:.7,bb:.68,n:2.25}),D=c(t.chest-C*1.3,{bf:.62,bb:.66,n:2.3}),O={...D,bf:D.bf+C},k=s(O,t.chest/o(O)),A=c(t.chest*.97,{bf:.58,bb:.6,n:2.45}),j={cx:0,cz:-.6,a:t.shoulderWidth/2-2.2,bf:6.4,bb:7.2,n:3.1},M=t.neck/(2*Math.PI),N={cx:0,cz:-1,a:M*2.1,bf:M*1.25,bb:M*1.45,n:2.4},P={cx:0,cz:-.8,a:M*1.3,bf:M*1.12,bb:M*1.18,n:2},F=(e,t)=>({...e,a:e.a*t,bf:e.bf*t,bb:e.bb*t}),I=c(t.hip*.9,{bf:.6,bb:.7,n:2.1});this.torso=g([{y:S.torsoBottomY,s:F(I,.08)},{y:a-1.5,s:F(I,.6)},{y:a+1.5,s:I},{y:d,s:w},{y:p,s:T},{y:S.underbustY,s:E},{y:S.bustY,s:k},{y:v,s:A},{y:f-1.8,s:j},{y:(f+y)/2,s:N},{y:y+.8,s:P},{y:y+2.5,s:F(P,.05)}]),this.torsoRange=[S.torsoBottomY,y+2.5];let L=t.thigh/(2*Math.PI),R=Math.max(L+.3,w.a-L);this.legX=r([[d+3,R],[l,R*.9],[i,R*.84],[0,R*.84]]);let z=(e,t=.96,n=1)=>c(e,{bf:t,bb:n,n:2});this.legBase=g([{y:i-4,s:z(t.ankle*.9)},{y:i,s:z(t.ankle)},{y:i+5,s:z(t.ankle*1.12,.9,1.05)},{y:u,s:z(t.calf,.9,1.12)},{y:l,s:z(t.knee,1,.95)},{y:(a+l)/2,s:z(t.thigh*.86,1,1)},{y:a-2,s:z(t.thigh)},{y:d+3,s:z(t.thigh*1.08)}]),this.legRange=[i-4,d+3];let B=t.upperArm*1.12/(2*Math.PI);this.deltoidR=B;let V=t.armLength,H=t.upperArm*.84,U=Math.max(t.wrist*1.5,H*.98),W=e=>c(e,{bf:.92,bb:.92,n:2}),G=e=>({...W(2*Math.PI*B),a:B*e,bf:B*.92*e,bb:B*.92*e});this.arm=g([{y:B*.98,s:G(.1)},{y:B*.8,s:G(.6)},{y:B*.45,s:G(.89)},{y:0,s:G(1)},{y:-V*.18,s:W(t.upperArm*1.04)},{y:-V*.32,s:W(t.upperArm)},{y:-V*.5,s:W(H)},{y:-V*.63,s:W(U)},{y:-V,s:W(t.wrist)},{y:-V-1.5,s:W(t.wrist*.95)}]),this.armRange=[-V-1.5,B*.98];let K=28*Math.PI/180,q=t.shoulderWidth/2-B*.85,ee=f-B*1.05;this.armFrames=[{side:1,joint:[q,ee,-.6],angle:K},{side:-1,joint:[-q,ee,-.6],angle:-K}],this.neck=g([{y:y-4,s:{...W(t.neck*1.05),cz:-1.2}},{y:S.neckTopY,s:{...W(t.neck),cz:.6}},{y:x-b*.2,s:{...W(t.neck*.95),cz:.6}}]),this.neckRange=[y-4,x-b*.2];let te=e(n*.047,7.2,9.2),ne=te*1.18,J=[];for(let e=0;e<=32;e++){let t=-1+2*e/32,n=Math.sqrt(Math.max(.0025,1-t*t)),r=t<0?1-.22*(-t)**1.4:1;J.push({y:x+t*b,s:{cx:0,cz:.6+(t<0?.8*-t:0),a:te*n*r,bf:ne*n*(t<0?.95:.9),bb:ne*n*1.05,n:2.05}})}this.head=g(J),this.headRange=[x-b,x+b]}legSection(e,t){return{...this.legBase(t),cx:e*this.legX(t)}}legsEnvelope(e){let t=this.legBase(e),n=this.legX(e);return{cx:0,cz:t.cz,a:n+t.a,bf:t.bf,bb:t.bb,n:2.6}}torsoGirth(e){return o(this.torso(e))}armGirth(e){return o(this.arm(-e))}legGirth(e){return o(this.legBase(e))}sampleCollision(e){return(this.collider??=p(this)).sample(e)}projectOutside(e,t=.2){return(this.collider??=p(this)).project(e,t)}footSpec(e){let t=this.legSection(e,this.L.ankleY),n=this.m.height*.15;return{side:e,ankle:[t.cx,this.L.ankleY,t.cz],turnOut:e*7*Math.PI/180,length:n,width:n*.38,heelBack:n*.22}}handSpec(){let e=this.m.wrist*.5;return{wristY:-this.m.armLength-.5,length:this.m.height*.108,palmWidth:e,palmThickness:e*.36}}};let v={years:8,daysPerYear:250,shifts:2,hoursPerShift:8,uptime:.8,operatorUsdPerHour:24,machinesPerOperator:5,powerUsdPerKwh:.18,maintenancePerYear:.04},y={kniterate:{purchaseUsd:16e3,kw:.5,service:.45},shima:{purchaseUsd:75e3,kw:1.1,service:.85}},b=e=>y[e.knitoutMachine===`Kniterate`?`kniterate`:`shima`];function x(e){let{purchaseUsd:t,kw:n}=b(e),r=v,i=r.daysPerYear*r.shifts*r.hoursPerShift*60*r.uptime;return{capital:t/(r.years*i),operator:r.operatorUsdPerHour/(60*r.machinesPerOperator*r.uptime),power:n*r.powerUsdPerKwh/60,maintenance:t*r.maintenancePerYear/i}}let S={"merino-7gg":54,"cotton-7gg":30,"acrylic-7gg":12,"cashmere-7gg":150,"alpaca-7gg":86,"recycled-7gg":15,"merino-15gg":78,"cotton-15gg":36,"acrylic-15gg":14,"cashmere-15gg":180,"alpaca-15gg":110,"recycled-15gg":18,"merino-12gg":68,"cashmere-12gg":165,"cotton-12gg":33,"acrylic-12gg":13,"alpaca-12gg":98,"recycled-12gg":17,"alpaca-5gg":82,"recycled-5gg":16,"chunky-3gg":48},C={merino:22,cotton:5,acrylic:3,"recycled-poly":5,"alpaca-blend":32,"cashmere-blend":65},w={sample:{id:`sample`,margin:.5,finishingMinutes:6,setupMinutesPerLoad:1.5,seamCmPerMinute:18,laborUsdPerHour:24,wasteUsdPerKg:12,machineUsdPerMinute:e=>e.usdPerMachineMinute,yarnUsdPerKg:e=>e.usdPerKg},production:{id:`production`,margin:.2,finishingMinutes:3,setupMinutesPerLoad:.8,seamCmPerMinute:36,laborUsdPerHour:24,wasteUsdPerKg:C.acrylic,yarnUsdPerKg:e=>C[e.fiber],machineUsdPerMinute:e=>Object.values(x(e)).reduce((e,t)=>e+t,0)}},T={tailMetres:.4,shoulderWidthFraction:.22,sleeveCapWidthFraction:1.1},E={interlock:80,minWidth:20,finishingRows:6,knitSpeed:300,transferSpeed:120,leaderRoller:400,leaderStitch:6,garmentRoller:100,garmentStitch:5},D={kniterate:{knitMmS:E.knitSpeed,transferMmS:E.transferSpeed,overrunMm:24,turnaroundS:.22},shima:{knitMmS:850,transferMmS:380,overrunMm:42,turnaroundS:.16}},O=e=>Math.round((e+2**-52)*100)/100,k=e=>Array.from({length:e},(e,t)=>String(t+1)),A=[{id:`kniterate-7`,name:`Kniterate 7G`,gauge:7,needles:252,carriers:k(6),maxRack:4,hasInsertingHook:!1,passesPerMinute:28,knitoutMachine:`Kniterate`,needleLayout:`half`,usdPerMachineMinute:b({knitoutMachine:`Kniterate`}).service},{id:`swg091n2-15`,name:`Shima Seiki SWG091N2 15G`,gauge:15,needles:540,carriers:k(10),maxRack:8,hasInsertingHook:!0,passesPerMinute:45,knitoutMachine:`SWGN2`,needleLayout:`half`,usdPerMachineMinute:b({knitoutMachine:`SWGN2`}).service},{id:`scg122sn-3`,name:`Shima Seiki SCG122SN 3G`,gauge:3,needles:144,carriers:k(9),maxRack:5,hasInsertingHook:!1,passesPerMinute:28,knitoutMachine:`SCG122SN`,needleLayout:`half`,usdPerMachineMinute:b({knitoutMachine:`SWGN2`}).service},{id:`swg091n2-5`,name:`Shima Seiki SWG091N2 5G`,gauge:5,needles:180,carriers:k(8),maxRack:6,hasInsertingHook:!0,passesPerMinute:35,knitoutMachine:`SWG091N2`,needleLayout:`half`,usdPerMachineMinute:b({knitoutMachine:`SWGN2`}).service},{id:`swg091n2-7`,name:`Shima Seiki SWG091N2 7G`,gauge:7,needles:252,carriers:k(10),maxRack:4,hasInsertingHook:!0,passesPerMinute:40,knitoutMachine:`SWG091N2`,needleLayout:`half`,usdPerMachineMinute:b({knitoutMachine:`SWGN2`}).service},{id:`nssr112-12`,name:`Shima Seiki N.SSR112 12G`,gauge:12,needles:540,carriers:k(7),maxRack:12,hasInsertingHook:!1,passesPerMinute:40,knitoutMachine:`NSSR112`,needleLayout:`half`,usdPerMachineMinute:b({knitoutMachine:`SWGN2`}).service}],j=e=>A.find(t=>t.id===e),M=e=>A.reduce((t,n)=>Math.abs(t.gauge-e)<=Math.abs(n.gauge-e)?t:n),N=e=>e.needleLayout===`half`?2:1;function P(e){let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return t}function F(e,t,n){function r(t){let n=e.findIndex(e=>e[1]>=t);if(n<=0)return n<0?e[e.length-1]:e[0];let[r,i]=[e[n-1],e[n]];return[r[0]+(i[0]-r[0])*(t-r[1])/(i[1]-r[1]),t]}return Math.abs(t-n)<1e-8?[r(t)]:[r(t),...e.filter(e=>e[1]>=t&&e[1]<n),r(n)]}function I(e){if(!e.profile.length)return[];let{id:t,marks:n,heightCm:r}=e,i=[],a=(e,n,r)=>{let a=r.filter(([e,t],n)=>n===0||Math.hypot(e-r[n-1][0],t-r[n-1][1])>1e-8),o=P(a);Number.isFinite(o)&&o>1e-7&&i.push({id:t+`:`+e,panel:t,label:n,points:a,lengthCm:o})},o=t=>e.profile.map(({y:e,spans:n})=>[t===`left`?n[0][0]:n[n.length-1][1],e]),s=o(`left`),c=o(`right`),l=s[s.length-1],u=c[c.length-1],d=t===`neckband`||t===`collar`,f=t===`front`||t===`back`;a(d?`bottom`:f?`hem`:`cuff`,d?`Attachment edge`:f?`Hem`:`Cuff`,[s[0],c[0]]);for(let e of[`left`,`right`]){let t=e===`left`?s:c,i=e===`left`?`Left`:`Right`;if(d)a(`end-`+e,i+` end`,t);else if(f){a(`side-`+e,i+` side`,F(t,0,n.armhole));let o=n.shoulder??r;a(`armhole-`+e,i+` armhole`,F(t,n.armhole,o)),n.shoulder!==void 0&&a(`shoulder-`+e,i+` shoulder`,F(t,o,r))}else{a(`underarm-`+e,i+` underarm`,F(t,0,n.underarm));let o=F(t,n.underarm,r);n.raglanDepth===void 0&&o.push([(l[0]+u[0])/2,r]),a(`cap-`+e,i+` sleeve cap`,o)}}if(d)a(`top`,`Free edge`,[l,u]);else if(f){let t=e.profile.filter(e=>e.spans.length===2);a(`neck`,`Neckline`,t.length?[...t.map(({y:e,spans:t})=>[t[0][1],e]).reverse(),...t.map(({y:e,spans:t})=>[t[1][0],e])]:[l,u])}else n.raglanDepth!==void 0&&a(`neck`,`Neckline`,[l,u]);return i}let L=e=>e.schematics.flatMap(I);function R(e){let t=L(e),n=e=>t.some(t=>t.id===e),r=e.schematics.find(e=>e.id===`collar`||e.id===`neckband`)?.id,i=[],a=(e,t=0,n=1)=>({edge:e,start:t,end:n}),o=(e,t,r)=>{n(t)&&n(r)&&i.push({id:e,a:a(t),b:a(r),mode:`ease`})};for(let e of[`left`,`right`]){let t=e===`left`?`right`:`left`;o(`side-`+e,`front:side-`+t,`back:side-`+e),o(`shoulder-`+e,`front:shoulder-`+t,`back:shoulder-`+e),o(`sleeve-`+e,`sleeve-`+e+`:underarm-left`,`sleeve-`+e+`:underarm-right`),o(`cap-front-`+e,`front:armhole-`+t,`sleeve-`+e+`:cap-`+e),o(`cap-back-`+e,`back:armhole-`+e,`sleeve-`+e+`:cap-`+t)}if(!r)return i;o(`band-ends`,r+`:end-left`,r+`:end-right`);let s=[`front`,`sleeve-left`,`back`,`sleeve-right`].flatMap(e=>t.filter(t=>t.id===e+`:neck`)),c=s.reduce((e,t)=>e+t.lengthCm,0),l=0;for(let e of s){let t=l/c;l+=e.lengthCm,i.push({id:`neck-`+e.panel,a:a(e.id),b:a(r+`:bottom`,t,l/c),mode:`ease`})}return i}let z={stockinette:{sts:1,rows:1},reverse:{sts:1,rows:1},seed:{sts:1.04,rows:1.12},moss:{sts:1.04,rows:1.1},"rib-2x2":{sts:1.18,rows:1.04},garter:{sts:1.06,rows:1.7},"half-cardigan":{sts:.88,rows:1.3}},B={"rib-1x1":{sts:1.45,rows:1.06},"rib-2x2":{sts:1.3,rows:1.04},tubular:{sts:1.05,rows:1},rolled:{sts:1,rows:1}};function V(e,t){return e===t?1:1+(B[t].sts/z[e].sts-1)/3}function H(e,t,n){let r=e===`neckband`||e===`collar`,i=r?t.neckband:e.startsWith(`sleeve`)?t.cuff:t.hem,a=B[i],o=r?a:z[t.bodyStitch];return{spc:n.stitchesPer10cm*o.sts/10,rpc:n.rowsPer10cm*o.rows/10,trimSpc:n.stitchesPer10cm*o.sts/10*(r?1:V(t.bodyStitch,i)),trimRpc:n.rowsPer10cm*a.rows/10,trim:i,body:r?i:t.bodyStitch}}function U(e,t,n){let r=n.find(e=>e.id===t.a.edge),i=n.find(e=>e.id===t.b.edge),a=r.lengthCm*(t.a.end-t.a.start)/(t.b.end-t.b.start);if(Math.abs(a-i.lengthCm)<=.02)return;if(r.panel===i.panel)return`These lengths depend on the same piece. Change the interval or ease the two lengths together.`;let o=i.points.slice(1).map(([e,t],n)=>[Math.abs(e-i.points[n][0]),Math.abs(t-i.points[n][1])]),s=e=>o.reduce((t,n)=>t+n[e],0),c=s(0)>=s(1)?0:1;if(a<=s(1-c)+1e-7)return`This edge cannot reach the requested length while preserving its perpendicular dimension. Change the interval or choose ease.`;let l=e=>o.reduce((t,n)=>t+Math.hypot(n[c]*e,n[1-c]),0),u=0,d=a/s(c);for(let e=0;e<38;e++){let e=(u+d)/2;l(e)<a?u=e:d=e}let f=(u+d)/2,p=e.schematics.find(e=>e.id===i.panel),m=H(i.panel,e.design,e.yarn),h=p.widthCm*(c===0?f:1)*Math.max(m.spc,m.trimSpc),g=p.heightCm*(c===1?f:1)*Math.max(m.rpc,m.trimRpc);if(h<2||g<2)return`Matching would make the target piece narrower than two stitches or shorter than two courses. Lengthen its interval or choose ease.`;if(h*g>1e6||Math.max(h,g)>8192)return`Matching would exceed the interactive stitch-chart capacity. Use a longer target interval or choose ease.`;let _=i.points.map(e=>e[1]);return{axis:c,factor:f,lowY:Math.min(..._),highY:Math.max(..._)}}function W(e,t){let n=[...e.profile];for(let e of t){let t=n.findIndex(t=>t.y>=e);if(t<=0||Math.abs(n[t].y-e)<1e-7)continue;let r=n[t-1],i=n[t],a=(e-r.y)/(i.y-r.y);r.spans.length===i.spans.length&&n.splice(t,0,{y:e,spans:r.spans.map(([e,t],n)=>[e+a*(i.spans[n][0]-e),t+a*(i.spans[n][1]-t)])})}return n}function G(e,t){let n=t<e.low?(t-e.below)/(e.low-e.below):t>e.high?(e.above-t)/(e.above-e.high):1;return 1+(e.factor-1)*Math.max(0,Math.min(1,n))}function K(e,t,n,r){return e+(r-1)*Math.max(0,Math.min(n,e)-t)}function q(e,t){let{axis:n,factor:r,lowY:i,highY:a}=t;if(n===1){let t=e=>K(e,i,a,r),n={axis:`y`,factor:r,low:i,high:a},o={...e.marks};for(let[n,r]of Object.entries(o))n===`raglanDepth`?o[n]=t(e.heightCm)-t(e.heightCm-r):n!==`opening`&&(o[n]=t(r));return{...e,heightCm:t(e.heightCm),marks:o,grades:[...e.grades??[],n],profile:W(e,[i,a]).map(e=>({...e,y:t(e.y)}))}}let o=e.id===`collar`||e.id===`neckband`,s=o?0:i,c=o?e.heightCm:i===0&&a===0?e.marks.trimTop:a,l=[0,e.marks.trimTop,e.marks.taper,e.marks.elbow,e.marks.underarm,e.marks.armhole,e.marks.shoulder,e.heightCm].filter(Number.isFinite),u=Math.max(0,...l.filter(e=>e<s-1e-7)),d=Math.min(e.heightCm,...l.filter(e=>e>c+1e-7)),f=e.widthCm/2,p=0,m={axis:`x`,factor:r,low:s,high:c,below:u,above:d,oldCenter:f,newCenter:0},h=W(e,[u,s,c,d]).map(({y:e,spans:t})=>{let n=G(m,e),r=t.map(([e,t])=>[(e-f)*n,(t-f)*n]);for(let[e,t]of r)p=Math.max(p,-e,t);return{y:e,spans:r}});for(let e of h)for(let t of e.spans)t[0]+=p,t[1]+=p;return m.newCenter=p,{...e,widthCm:2*p,grades:[...e.grades??[],m],profile:h}}let ee=[0,1];function te(e,t){let n=[0,...t,e.width],r=t.map(()=>!1),i=Math.min(e.rows.length-1,e.trimGauge?.rows??1);for(let a=1;a<e.rows.length;a++){let o=e.rows[a].spans,s=e.rows[a-1].spans;for(let e=0;e<t.length;e++){let n=t[e],s=o.some(([e,t])=>e<n&&t>n);if(s&&r[e]||!s&&a<=i)return!1;s||(r[e]=!0)}for(let[e,t]of o)for(let r=1;r<n.length;r++){let i=Math.max(e,n[r-1]),a=Math.min(t,n[r]);if(i<a&&!s.some(([e,t])=>e<a&&i<t))return!1}}return!0}function ne(e,t,n=!1){let r=e.rows[0]?.spans;if(r?.length!==1||!Number.isFinite(t))return[];let i=r[0][0]+4,a=r[0][1]-4,o=n?Math.max(i,e.width-a):i,s=n?Math.min(a,Math.floor((e.width-4)/2)):a;if(o>s)return[];let c=n?Math.min(t,1-t):t,l=Math.max(o,Math.min(s,Math.round(e.width*c)));for(let t=0;l-t>=o||l+t<=s;t++)for(let r of t?[l-t,l+t]:[l]){if(r<o||r>s)continue;let t=n?[r,e.width-r]:[r];if(te(e,t))return t}return[]}function J(e,t){return e.rows.flatMap((e,n)=>e.spans.some(([e,n])=>e<t&&n>t)?[n]:[])}function re(e,t,n){if(n<1||!Number.isFinite(e))return[];let r=[0];for(let i of[...t,e]){let e=r[r.length-1],t=Math.max(1,Math.ceil((i-e)/n));for(let n=1;n<=t;n++)r.push(e+Math.floor(n*(i-e)/t))}return r}function ie(e,t,n,r=!1){let i=e.panel,a=i===`front`||i===`back`?t.panelSeams?.[i]:void 0,o=i===`front`||i===`back`?t.pairedSeams?.[i]:void 0,s=a===void 0?[]:ne(e,a,o);return a!==void 0&&!s.length?[]:re(e.width,s,Math.floor(n.needles/(r?2:1)))}let Y=1e-7,ae=/^[a-zA-Z0-9._:-]{1,80}$/,oe=e=>typeof e==`string`&&ae.test(e),se=e=>Number(e.toFixed(2)),ce=(e,t)=>e.edge===t.edge&&e.start<t.end-Y&&t.start<e.end-Y,le=(e,t)=>e.lengthCm*(t.end-t.start);function ue(e){if(!e||typeof e!=`object`)return;let t=e,n=Array.isArray(t.omit)?[...new Set(t.omit.slice(0,96).filter(oe))]:[],r=/* @__PURE__ */ new Set,i=[],a=e=>!!e&&oe(e.edge)&&Number.isFinite(e.start)&&Number.isFinite(e.end)&&e.start>=0&&e.end<=1&&e.end-e.start>Y;for(let e of Array.isArray(t.joins)?t.joins.slice(0,96):[]){if(!e||!oe(e.id)||r.has(e.id)||!a(e.a)||!a(e.b)||![`match`,`ease`].includes(e.mode))continue;r.add(e.id);let t=e=>({edge:e.edge,start:e.start,end:e.end});i.push({id:e.id,a:t(e.a),b:t(e.b),mode:e.mode,...e.reverse?{reverse:!0}:{}})}return n.length||i.length?{omit:n,joins:i}:void 0}function de(e){let t=R(e),n=e.design.assembly;if(!n)return t;let r=/* @__PURE__ */ new Set([...n.omit,...n.joins.map(e=>e.id)]);return[...t.filter(e=>!r.has(e.id)),...n.joins]}let fe=e=>e.start>=0&&e.end<=1&&e.end-e.start>Y;function pe(e,t){if(!t.some(t=>t.id===e.a.edge)||!t.some(t=>t.id===e.b.edge))return`A selected edge is missing on this pattern. Choose another edge or remove the join.`;if(!fe(e.a)||!fe(e.b))return`Each seam end needs a positive interval within the selected edge.`;if(ce(e.a,e.b))return`Choose two separate stretches of fabric. These intervals overlap on the same edge.`}function me(e,t,n){let r=H(t.panel,e.design,e.yarn),i=e.schematics.find(e=>e.id===t.panel),a=t.lengthCm*n.start,o=t.lengthCm*n.end,s=0,c=0;for(let e=1;e<t.points.length;e++){let[n,l]=[t.points[e-1],t.points[e]],u=l[0]-n[0],d=l[1]-n[1],f=Math.hypot(u,d),p=Math.min(o,s+f)-Math.max(a,s);if(p>0&&f>0){let e=(n[1]+l[1])/2<i.marks.trimTop||t.panel===`collar`||t.panel===`neckband`;c+=p/f*Math.max(Math.abs(u)*(e?r.trimSpc:r.spc),Math.abs(d)*(e?r.trimRpc:r.rpc))}if(c>=.9999999)return!0;s+=f}return!1}function he(e,t,n){for(let r of[t.a,t.b]){let t=n.find(e=>e.id===r.edge);if(t&&!me(e,t,r))return`Each joined interval must cover at least one stitch or course at this yarn gauge.`}}function ge(e){let t=e.design.assembly;if(!t)return[];let n=/* @__PURE__ */ new Set,r=[];function i(e){n.add(e)}let a=de(e),o=L(e),s=a.some((e,t)=>pe(e,o)||a.slice(0,t).some(t=>[t.a,t.b].some(t=>ce(e.a,t)||ce(e.b,t))))?[]:t.joins.filter(e=>e.mode===`match`);for(let t=0;t<=Math.min(s.length,e.schematics.length);t++){let t=!1;for(let n of s){let r=L(e);if(pe(n,r))continue;let i=U(e,n,r);if(typeof i==`string`||!i)continue;let a=r.find(e=>e.id===n.b.edge).panel,o=e.schematics.findIndex(e=>e.id===a);e.schematics[o]=q(e.schematics[o],i),t=!0}if(!t)break}let c=L(e),l=de(e);for(let[n,a]of l.entries()){let s=pe(a,c);if(s)i(s);else{if(t.joins.some(e=>e.id===a.id)){let t=he(e,a,c);t&&i(t)}if(a.mode===`match`){let t=U(e,a,c);if(t)i(typeof t==`string`?t:`The length constraints on this piece conflict. Release one match or change its interval.`);else{let t=o.find(e=>e.id===a.b.edge),n=c.find(e=>e.id===a.b.edge),i=le(n,a.b);if(t&&Math.abs(i-le(t,a.b))>.02){let o=e.schematics.find(e=>e.id===n.panel).label;r.push({level:`info`,code:`assembly-linked-dimension`,panel:n.panel,message:o+` / `+n.label+`: the matched run measures `+se(i)+` cm. Its independent draft measures `+se(le(t,a.b))+` cm. The source edge drives this length until you release the match.`})}}}l.slice(0,n).some(e=>[e.a,e.b].some(e=>ce(a.a,e)||ce(a.b,e)))&&i(`Two joins use the same section of an edge. Shorten or move one interval.`)}}let u=new Map(c.map(e=>[e.id,e])),d=e=>{let t=e.split(`:`)[1];return t.startsWith(`armhole-`)?`armhole`:t===`neck`?`neck`:t.startsWith(`shoulder-`)||t.startsWith(`cap-`)||t===`top`?`top`:t.endsWith(`-left`)?`left`:t.endsWith(`-right`)?`right`:`bottom`};for(let t=0;t<e.schematics.length;t++){let n=e.schematics[t],r=[];for(let e of l)for(let[t,i]of[[e.a,e.b],[e.b,e.a]]){let a=u.get(t.edge),o=u.get(i.edge);a?.panel===n.id&&o&&r.push({joinId:e.id,edge:d(t.edge),to:o.panel,toEdge:i.edge.split(`:`)[1],run:t,mate:i,...e.reverse?{reverse:!0}:{}})}e.schematics[t]={...n,joins:r}}return[...r,...[...n].map(e=>({level:`error`,code:`assembly-constraint`,message:e}))]}function _e(e){let t=new Map(L(e).map(e=>[e.id,e]));return de(e).reduce((e,n)=>{let r=t.get(n.a.edge),i=t.get(n.b.edge);return e+(r&&i?Math.max(le(r,n.a),le(i,n.b)):0)},0)}function ve(e){let t=e.design.assembly;if(!t?.omit.length)return[];let n=de(e).flatMap(e=>[e.a,e.b]),r=[];for(let i of R(e))if(t.omit.includes(i.id))for(let e of[i.a,i.b]){let t=e.start,i=n.filter(t=>ce(t,e)).sort((e,t)=>e.start-t.start);for(let n of i)n.start>t+Y&&r.push({edge:e.edge,start:t,end:n.start}),t=Math.max(t,n.end);t<e.end-Y&&r.push({...e,start:t})}return r}function ye(e,t={needles:1/0},n=!1){let r=new Map(L(e).map(e=>[e.id,e])),i=e=>{let t=e.split(`:`)[1];return t.startsWith(`side-`)?`from the hem`:t.startsWith(`underarm-`)?`from the cuff`:t.startsWith(`armhole-`)||t.startsWith(`cap-`)?`from the underarm`:t.startsWith(`shoulder-`)?`from the armhole`:t.startsWith(`end-`)?`from the attachment edge`:`from the left end`},a=(t,n,r)=>e.schematics.find(e=>e.id===t.panel).label+` / `+t.label+` `+se(t.lengthCm*n)+` to `+se(t.lengthCm*r)+` cm `+i(t.id),o=[];for(let r of e.charts??[]){let i=ie(r,e.design,t,n);if(i.length<3)continue;let a=i.slice(1).map((e,t)=>String(i[t]+1)+`–`+e),s=e.schematics.find(e=>e.id===r.panel).label;o.push(`Assemble `+s+` first. Lay its knit strips public side up in original column order (`+a.join(`, `)+`). Link adjoining edges course for course from the cast-on to the end of their shared edge. Measure the following joins on the assembled `+s+`.`)}let s=de(e).flatMap(e=>{let t=r.get(e.a.edge),n=r.get(e.b.edge);if(!t||!n)return[];let i=a(t,e.a.start,e.a.end),o=a(n,e.reverse?e.b.end:e.b.start,e.reverse?e.b.start:e.b.end),s=le(t,e.a)-le(n,e.b),c=Math.abs(s)>.02?`. Distribute `+se(Math.abs(s))+` cm of ease from the `+(s>0?`first`:`second`)+` edge`:`. Match lengths`;return[`Link `+i+` to `+o+c+`.`]}),c=ve(e).map(e=>{let t=r.get(e.edge);return`Leave open `+a(t,e.start,e.end)+`.`});return[...o,...c,...s]}function X(e,t,n){let r=n.map(e=>Array.from(e,e=>e===`#`?1:e===`o`?2:0)).reverse();return{id:e,name:t,width:n[0].length,height:n.length,cells:r}}let be=[X(`snowflake`,`Snowflake`,[`..#...#..`,`#..#.#..#`,`.#..#..#.`,`..#####..`,`.#..#..#.`,`#..#.#..#`,`..#...#..`]),X(`heart`,`Heart`,[`..#.#..`,`.#####.`,`.#####.`,`..###..`,`...#...`]),X(`star`,`Star`,[`...#...`,`...#...`,`.#####.`,`..###..`,`.##.##.`,`.#...#.`]),X(`wave`,`Wave`,[`..##....`,`.#..#...`,`#....#..`,`......##`]),X(`checker`,`Checker`,[`##..`,`##..`,`..##`,`..##`]),X(`diamond`,`Diamond`,[`...#...`,`..#.#..`,`.#...#.`,`..#.#..`,`...#...`]),X(`flower`,`Flower`,[`..###..`,`.#####.`,`..ooo..`,`.#####.`,`..###..`,`...#...`,`.###...`,`...#...`]),X(`mountain`,`Mountains`,[`..#.....#..`,`.###...###.`,`.####.####.`,`##.##.##.##`]),X(`cat`,`Cat`,[`.#....#.`,`.##..##.`,`.######.`,`.#.##.#.`,`.######.`,`..####..`]),X(`lightning`,`Lightning`,[`..###..`,`.###...`,`.#####.`,`...###.`,`..###..`,`..##...`,`.##....`]),X(`tree`,`Fir Tree`,[`...#...`,`..###..`,`.#####.`,`..###..`,`.#####.`,`...o...`,`...o...`]),X(`peerie`,`Peerie Border`,[`..##..`,`.#..#.`,`#.##.#`,`.#..#.`,`..##..`]),X(`zigzag`,`Zigzag`,[`...#..`,`..#.#.`,`.#...#`,`#.....`]),X(`moon`,`Crescent Moon`,[`..###..`,`.##....`,`.#.....`,`.#.....`,`.##....`,`..###..`]),X(`cross`,`Cross`,[`...#...`,`...#...`,`.#####.`,`...#...`,`...#...`]),X(`dots`,`Dots`,[`..#.`,`#...`,`..#.`])];function xe(e){return be.find(t=>t.id===e)}let Se={A:[`.###.`,`#...#`,`#...#`,`#####`,`#...#`,`#...#`,`#...#`],B:[`####.`,`#...#`,`#...#`,`####.`,`#...#`,`#...#`,`####.`],C:[`.###.`,`#...#`,`#....`,`#....`,`#....`,`#...#`,`.###.`],D:[`####.`,`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`####.`],E:[`#####`,`#....`,`#....`,`####.`,`#....`,`#....`,`#####`],F:[`#####`,`#....`,`#....`,`####.`,`#....`,`#....`,`#....`],G:[`.###.`,`#...#`,`#....`,`#.###`,`#...#`,`#...#`,`.###.`],H:[`#...#`,`#...#`,`#...#`,`#####`,`#...#`,`#...#`,`#...#`],I:[`###`,`.#.`,`.#.`,`.#.`,`.#.`,`.#.`,`###`],J:[`....#`,`....#`,`....#`,`....#`,`#...#`,`#...#`,`.###.`],K:[`#...#`,`#..#.`,`#.#..`,`##...`,`#.#..`,`#..#.`,`#...#`],L:[`#....`,`#....`,`#....`,`#....`,`#....`,`#....`,`#####`],M:[`#...#`,`##.##`,`#.#.#`,`#.#.#`,`#...#`,`#...#`,`#...#`],N:[`#...#`,`##..#`,`##..#`,`#.#.#`,`#..##`,`#..##`,`#...#`],O:[`.###.`,`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`.###.`],P:[`####.`,`#...#`,`#...#`,`####.`,`#....`,`#....`,`#....`],Q:[`.###.`,`#...#`,`#...#`,`#...#`,`#.#.#`,`#..#.`,`.##.#`],R:[`####.`,`#...#`,`#...#`,`####.`,`#.#..`,`#..#.`,`#...#`],S:[`.####`,`#....`,`#....`,`.###.`,`....#`,`....#`,`####.`],T:[`#####`,`..#..`,`..#..`,`..#..`,`..#..`,`..#..`,`..#..`],U:[`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`.###.`],V:[`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`.#.#.`,`..#..`],W:[`#...#`,`#...#`,`#...#`,`#.#.#`,`#.#.#`,`##.##`,`#...#`],X:[`#...#`,`#...#`,`.#.#.`,`..#..`,`.#.#.`,`#...#`,`#...#`],Y:[`#...#`,`#...#`,`.#.#.`,`..#..`,`..#..`,`..#..`,`..#..`],Z:[`#####`,`....#`,`...#.`,`..#..`,`.#...`,`#....`,`#####`],0:[`.###.`,`#...#`,`#..##`,`#.#.#`,`##..#`,`#...#`,`.###.`],1:[`..#..`,`.##..`,`..#..`,`..#..`,`..#..`,`..#..`,`.###.`],2:[`.###.`,`#...#`,`....#`,`...#.`,`..#..`,`.#...`,`#####`],3:[`####.`,`....#`,`....#`,`.###.`,`....#`,`....#`,`####.`],4:[`#...#`,`#...#`,`#...#`,`#####`,`....#`,`....#`,`....#`],5:[`#####`,`#....`,`####.`,`....#`,`....#`,`#...#`,`.###.`],6:[`.###.`,`#....`,`#....`,`####.`,`#...#`,`#...#`,`.###.`],7:[`#####`,`....#`,`...#.`,`..#..`,`.#...`,`.#...`,`.#...`],8:[`.###.`,`#...#`,`#...#`,`.###.`,`#...#`,`#...#`,`.###.`],9:[`.###.`,`#...#`,`#...#`,`.####`,`....#`,`....#`,`.###.`]," ":[`...`,`...`,`...`,`...`,`...`,`...`,`...`],"!":[`#`,`#`,`#`,`#`,`#`,`.`,`#`],"?":[`.###.`,`#...#`,`....#`,`...#.`,`..#..`,`.....`,`..#..`],".":[`.`,`.`,`.`,`.`,`.`,`.`,`#`],",":[`..`,`..`,`..`,`..`,`..`,`.#`,`#.`],"-":[`...`,`...`,`...`,`###`,`...`,`...`,`...`],"+":[`.....`,`..#..`,`..#..`,`#####`,`..#..`,`..#..`,`.....`],"&":[`.##..`,`#..#.`,`#.#..`,`.#...`,`#.#.#`,`#..#.`,`.##.#`],"#":[`.#.#.`,`.#.#.`,`#####`,`.#.#.`,`#####`,`.#.#.`,`.#.#.`],"'":[`#`,`#`,`.`,`.`,`.`,`.`,`.`],"/":[`....#`,`....#`,`...#.`,`..#..`,`.#...`,`#....`,`#....`],":":[`.`,`#`,`.`,`.`,`.`,`#`,`.`],"*":[`.....`,`#.#.#`,`.###.`,`#####`,`.###.`,`#.#.#`,`.....`],"♥":[`.....`,`.#.#.`,`#####`,`#####`,`.###.`,`..#..`,`.....`]};function Ce(e,t){let n=``,r=0;for(let t of(typeof e==`string`?e:``).toUpperCase()){if(r>=24)break;Se[t]&&(n+=t,r++)}let i=Array.from({length:7},()=>[]);for(let e=0;e<n.length;e++){let r=Se[n[e]];for(let n=0;n<7;n++){let a=i[6-n];e>0&&a.push(0);for(let e of r[n])a.push(e===`#`?t:0)}}if(!n.length)for(let e of i)e.push(0);return{id:`text:`+n,name:n,width:i[0].length,height:7,cells:i}}let we=[];function Te(e,t,n,r,i){let a=n-t;for(let r=t;r<n;r++){let t=e[r],n=we[t];n!==void 0&&n>=0&&r-n>1&&i.push({start:n+1,length:r-n-1,color:t}),we[t]=r}for(let o=t;o<n;o++){let n=e[o],s=we[n];if(!(s<0)){if(r){let e=a-1-(s-t)+(o-t);e>0&&i.push({start:(s-t+1)%a,length:e,color:n})}we[n]=-1}}}function Ee(e,t=!1){let n=[],r=e.length,i=0;for(;i<r;){if(e[i]==null){i++;continue}let a=i+1;for(;a<r&&e[a]!=null;)a++;Te(e,i,a,t&&i===0&&a===r,n),i=a}return n.length>1&&n.sort((e,t)=>e.color-t.color||e.start-t.start),n}function De(e,t={}){let n=Number.isFinite(t.scale)?Math.max(1,Math.floor(t.scale)):1,r=t.wrap??!1,i=[];for(let[t,a]of e.cells.entries())for(let e of Ee(a,r))i.push({start:e.start*n,length:e.length*n,color:e.color,row:t});return i}function Oe(e,t){let n=0;for(let r of De(e,t))r.length>n&&(n=r.length);return n}let ke=[{name:`Oatmeal`,hex:`#d8cbb3`},{name:`Ecru`,hex:`#efe8d8`},{name:`Heather Grey`,hex:`#9a9a9e`},{name:`Charcoal`,hex:`#3a3a3c`},{name:`Black`,hex:`#1b1b1d`},{name:`Navy`,hex:`#1f2a44`},{name:`Sky`,hex:`#8fb3d9`},{name:`Forest`,hex:`#2f4a3a`},{name:`Mustard`,hex:`#c99a2e`},{name:`Rust`,hex:`#a4482a`},{name:`Burgundy`,hex:`#6b1f2e`},{name:`Blush`,hex:`#e6b7b0`}],Ae=[{name:`Chalk`,hex:`#f2efe6`},{name:`Sand`,hex:`#d9c7a6`},{name:`Sailor Navy`,hex:`#1c2b4b`},{name:`Ink`,hex:`#22232a`},{name:`Breton Red`,hex:`#b3262d`},{name:`Denim`,hex:`#4d6a8f`},{name:`Sage`,hex:`#9fae92`},{name:`Butter`,hex:`#efd98a`},{name:`Terracotta`,hex:`#c0643f`},{name:`Lilac`,hex:`#b7a6cf`}],je=[{name:`Snow`,hex:`#f7f7f5`},{name:`Jet`,hex:`#151517`},{name:`Slate`,hex:`#5b6670`},{name:`Cherry`,hex:`#c8102e`},{name:`Cobalt`,hex:`#1f4fbf`},{name:`Kelly Green`,hex:`#1f8a4c`},{name:`Sunflower`,hex:`#f2c230`},{name:`Tangerine`,hex:`#f07f2a`},{name:`Bubblegum`,hex:`#f29ac1`},{name:`Grape`,hex:`#5b2a86`}],Me=[{name:`Cream`,hex:`#f3ecdf`},{name:`Oat Heather`,hex:`#cdbfa8`},{name:`Camel`,hex:`#c19a6b`},{name:`Mink`,hex:`#8c7a6b`},{name:`Dove Grey`,hex:`#b8b6b2`},{name:`Charcoal`,hex:`#3b3b3f`},{name:`Navy`,hex:`#22304d`},{name:`Powder Blue`,hex:`#b5c9dd`},{name:`Petal`,hex:`#ecc9c3`}],Ne=[{name:`Natural`,hex:`#ece3d2`},{name:`Fawn`,hex:`#b99a7a`},{name:`Cocoa`,hex:`#6b4e3d`},{name:`Smoke`,hex:`#8d8f93`},{name:`Ink Blue`,hex:`#273150`},{name:`Teal`,hex:`#2f6b6b`},{name:`Moss`,hex:`#6f7d4f`},{name:`Ochre`,hex:`#c58b2c`},{name:`Plum`,hex:`#6e3b5a`},{name:`Rose Quartz`,hex:`#e3b9b5`}],Pe=[{name:`Shell`,hex:`#f1e6dc`},{name:`Storm`,hex:`#6c7a86`},{name:`Tide Black`,hex:`#1c1f22`},{name:`Deep Sea`,hex:`#1e3c52`},{name:`Pool`,hex:`#3a9cc0`},{name:`Seafoam`,hex:`#a8d5c6`},{name:`Kelp`,hex:`#4c5e3b`},{name:`Sunset`,hex:`#f0a63c`},{name:`Coral`,hex:`#ee7b64`}],Fe=[{id:`merino-7gg`,name:`Everyday Merino`,fiber:`merino`,machineGauge:7,stitchesPer10cm:24,rowsPer10cm:34,gramsPerMeter:.15,loopLengthM:.0175,usdPerKg:S[`merino-7gg`],fuzz:.18,sheen:.3,colors:ke},{id:`cotton-7gg`,name:`Organic Cotton`,fiber:`cotton`,machineGauge:7,stitchesPer10cm:23,rowsPer10cm:32,gramsPerMeter:.16,loopLengthM:.0183,usdPerKg:S[`cotton-7gg`],fuzz:.03,sheen:.18,colors:Ae},{id:`acrylic-7gg`,name:`Easy-Care Acrylic`,fiber:`acrylic`,machineGauge:7,stitchesPer10cm:24,rowsPer10cm:34,gramsPerMeter:.145,loopLengthM:.0175,usdPerKg:S[`acrylic-7gg`],fuzz:.22,sheen:.28,colors:je},{id:`cashmere-7gg`,name:`Cashmere Blend Lofty`,fiber:`cashmere-blend`,machineGauge:7,stitchesPer10cm:23,rowsPer10cm:32,gramsPerMeter:.15,loopLengthM:.0183,usdPerKg:S[`cashmere-7gg`],fuzz:.5,sheen:.35,colors:Me},{id:`alpaca-7gg`,name:`Alpaca Blend`,fiber:`alpaca-blend`,machineGauge:7,stitchesPer10cm:23,rowsPer10cm:32,gramsPerMeter:.16,loopLengthM:.0183,usdPerKg:S[`alpaca-7gg`],fuzz:.8,sheen:.22,colors:Ne},{id:`recycled-7gg`,name:`Ocean Recycled`,fiber:`recycled-poly`,machineGauge:7,stitchesPer10cm:24,rowsPer10cm:34,gramsPerMeter:.14,loopLengthM:.0175,usdPerKg:S[`recycled-7gg`],fuzz:.08,sheen:.3,colors:Pe},{id:`merino-15gg`,name:`Superfine Merino`,fiber:`merino`,machineGauge:15,stitchesPer10cm:44,rowsPer10cm:62,gramsPerMeter:.055,loopLengthM:.0095,usdPerKg:S[`merino-15gg`],fuzz:.1,sheen:.38,colors:ke},{id:`cotton-15gg`,name:`Mercerised Cotton`,fiber:`cotton`,machineGauge:15,stitchesPer10cm:42,rowsPer10cm:60,gramsPerMeter:.058,loopLengthM:.01,usdPerKg:S[`cotton-15gg`],fuzz:.02,sheen:.32,colors:Ae},{id:`acrylic-15gg`,name:`Fine Acrylic`,fiber:`acrylic`,machineGauge:15,stitchesPer10cm:44,rowsPer10cm:62,gramsPerMeter:.052,loopLengthM:.0095,usdPerKg:S[`acrylic-15gg`],fuzz:.15,sheen:.3,colors:je},{id:`cashmere-15gg`,name:`Cashmere Blend Fine`,fiber:`cashmere-blend`,machineGauge:15,stitchesPer10cm:43,rowsPer10cm:60,gramsPerMeter:.05,loopLengthM:.0098,usdPerKg:S[`cashmere-15gg`],fuzz:.4,sheen:.42,colors:Me},{id:`alpaca-15gg`,name:`Alpaca Silk`,fiber:`alpaca-blend`,machineGauge:15,stitchesPer10cm:42,rowsPer10cm:58,gramsPerMeter:.056,loopLengthM:.01,usdPerKg:S[`alpaca-15gg`],fuzz:.6,sheen:.35,colors:Ne},{id:`recycled-15gg`,name:`Ocean Recycled Fine`,fiber:`recycled-poly`,machineGauge:15,stitchesPer10cm:44,rowsPer10cm:62,gramsPerMeter:.05,loopLengthM:.0095,usdPerKg:S[`recycled-15gg`],fuzz:.05,sheen:.35,colors:Pe},{id:`merino-12gg`,name:`Fine Merino`,fiber:`merino`,machineGauge:12,stitchesPer10cm:36,rowsPer10cm:50,gramsPerMeter:.085,loopLengthM:.0117,usdPerKg:S[`merino-12gg`],fuzz:.12,sheen:.35,colors:[{name:`Ivory`,hex:`#f1ebdc`},{name:`Pebble`,hex:`#a9a39a`},{name:`Graphite`,hex:`#46474b`},{name:`Black`,hex:`#18181a`},{name:`Midnight`,hex:`#1a2033`},{name:`Steel Blue`,hex:`#5c7a99`},{name:`Bottle Green`,hex:`#1f3d2f`},{name:`Camel`,hex:`#b98d5b`},{name:`Oxblood`,hex:`#5a1a22`},{name:`Dusty Rose`,hex:`#c9959a`}]},{id:`cashmere-12gg`,name:`Cashmere Blend`,fiber:`cashmere-blend`,machineGauge:12,stitchesPer10cm:35,rowsPer10cm:48,gramsPerMeter:.08,loopLengthM:.012,usdPerKg:S[`cashmere-12gg`],fuzz:.45,sheen:.4,colors:Me},{id:`cotton-12gg`,name:`Fine Pima Cotton`,fiber:`cotton`,machineGauge:12,stitchesPer10cm:34,rowsPer10cm:48,gramsPerMeter:.09,loopLengthM:.0124,usdPerKg:S[`cotton-12gg`],fuzz:.025,sheen:.25,colors:Ae},{id:`acrylic-12gg`,name:`Easy-Care Fine`,fiber:`acrylic`,machineGauge:12,stitchesPer10cm:36,rowsPer10cm:50,gramsPerMeter:.08,loopLengthM:.0117,usdPerKg:S[`acrylic-12gg`],fuzz:.19,sheen:.29,colors:je},{id:`alpaca-12gg`,name:`Fine Alpaca Blend`,fiber:`alpaca-blend`,machineGauge:12,stitchesPer10cm:34,rowsPer10cm:47,gramsPerMeter:.085,loopLengthM:.0124,usdPerKg:S[`alpaca-12gg`],fuzz:.7,sheen:.28,colors:Ne},{id:`recycled-12gg`,name:`Ocean Recycled Light`,fiber:`recycled-poly`,machineGauge:12,stitchesPer10cm:36,rowsPer10cm:50,gramsPerMeter:.078,loopLengthM:.0117,usdPerKg:S[`recycled-12gg`],fuzz:.06,sheen:.33,colors:Pe},{id:`alpaca-5gg`,name:`Alpaca Cloud`,fiber:`alpaca-blend`,machineGauge:5,stitchesPer10cm:17,rowsPer10cm:24,gramsPerMeter:.34,loopLengthM:.0247,usdPerKg:S[`alpaca-5gg`],fuzz:.85,sheen:.22,colors:Ne},{id:`recycled-5gg`,name:`Ocean Recycled Chunky`,fiber:`recycled-poly`,machineGauge:5,stitchesPer10cm:17,rowsPer10cm:24,gramsPerMeter:.3,loopLengthM:.0247,usdPerKg:S[`recycled-5gg`],fuzz:.1,sheen:.3,colors:Pe},{id:`chunky-3gg`,name:`Chunky Merino`,fiber:`merino`,machineGauge:3,stitchesPer10cm:13.5,rowsPer10cm:19,gramsPerMeter:.72,loopLengthM:.0311,usdPerKg:S[`chunky-3gg`],fuzz:.3,sheen:.15,colors:[{name:`Undyed`,hex:`#e9e0cc`},{name:`Stone`,hex:`#bdb3a2`},{name:`Fog`,hex:`#c8ccd0`},{name:`Charcoal`,hex:`#38383b`},{name:`Espresso`,hex:`#3d2b22`},{name:`Marine`,hex:`#22385a`},{name:`Loden`,hex:`#4f5a3a`},{name:`Saffron`,hex:`#d49b2a`},{name:`Brick`,hex:`#9c3f2b`},{name:`Heather Plum`,hex:`#7a5470`}]}],Ie=new Map(Fe.map(e=>[e.id,e]));function Le(e){return Ie.get(e)}let Re={merino:[`merino`,`cashmere-blend`,`alpaca-blend`,`acrylic`,`cotton`,`recycled-poly`],"cashmere-blend":[`cashmere-blend`,`merino`,`alpaca-blend`,`acrylic`,`cotton`,`recycled-poly`],"alpaca-blend":[`alpaca-blend`,`cashmere-blend`,`merino`,`acrylic`,`cotton`,`recycled-poly`],cotton:[`cotton`,`acrylic`,`recycled-poly`,`merino`,`cashmere-blend`,`alpaca-blend`],acrylic:[`acrylic`,`recycled-poly`,`cotton`,`merino`,`cashmere-blend`,`alpaca-blend`],"recycled-poly":[`recycled-poly`,`acrylic`,`cotton`,`merino`,`cashmere-blend`,`alpaca-blend`]};function ze(e,t){if(e.machineGauge===t)return e;let n=Fe.filter(e=>e.machineGauge===t);for(let t of Re[e.fiber]??[e.fiber]){let r=n.filter(e=>e.fiber===t);if(!r.length)continue;if(r.length===1)return r[0];let i=r[0],a=1/0;for(let t of r){let n=0;for(let r of e.colors)n+=Ue(r.hex,We(t,r.hex));n<a&&(a=n,i=t)}return i}return n[0]}function Be(e,t){let n=t.toLowerCase();return Le(e)?.colors.find(e=>e.name.toLowerCase()===n)?.hex}function Ve(e){if(typeof e!=`string`)return;let t=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());if(!t)return;let n=t[1].length===3?t[1].replace(/./g,e=>e+e):t[1],r=parseInt(n,16);return[r>>16&255,r>>8&255,r&255]}function He(e){let t=(Ve(e)??[128,128,128]).map(e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4}),n=(t[0]*.4124+t[1]*.3576+t[2]*.1805)/.95047,r=t[0]*.2126+t[1]*.7152+t[2]*.0722,i=(t[0]*.0193+t[1]*.1192+t[2]*.9505)/1.08883,a=e=>e>216/24389?Math.cbrt(e):(24389/27*e+16)/116,o=a(n),s=a(r),c=a(i);return[116*s-16,500*(o-s),200*(s-c)]}function Ue(e,t){let n=He(e),r=He(t);return Math.hypot(n[0]-r[0],n[1]-r[1],n[2]-r[2])}function We(e,t){if(e.colors.some(e=>e.hex===t))return t;if(Ve(t)===void 0)return e.colors[0].hex;let n=e.colors[0].hex,r=1/0;for(let i of e.colors){let e=Ue(t,i.hex);e<r&&(r=e,n=i.hex)}return n}let Ge={"all-over":[`back`,`front`,`sleeve-left`,`sleeve-right`],yoke:[`back`,`front`,`sleeve-left`,`sleeve-right`],chest:[`front`],"hem-band":[`back`,`front`],sleeves:[`sleeve-left`,`sleeve-right`],"sleeve-band":[`sleeve-left`,`sleeve-right`],"center-front":[`front`]},Ke=(e,t)=>(e%t+t)%t;function qe(e,t){let n=t.rows.length,r=e=>Math.round(e*t.rpc),i=t.trimRow;switch(e){case`yoke`:return{ra:Math.max(i,t.underarmRow-r(3)),rb:n};case`chest`:{let e=Math.max(i+1,t.neckRow-r(2));return{ra:Math.max(i,Math.min(e-1,t.underarmRow-r(10))),rb:e}}case`center-front`:return{ra:i,rb:Math.max(i+1,t.neckRow)};default:return{ra:i,rb:n}}}function Je(e,t,n,r){let i=t.bands.map(t=>({color:t.color||r,rows:Math.max(1,Math.round(t.heightCm*e.rpc))})),a=i.reduce((e,t)=>e+t.rows,0);if(!a)return;let o=t.zone===`hem-band`||t.zone===`sleeve-band`,s=t.zone===`all-over`||t.zone===`sleeves`?e.underarmRow:n.ra,c=o?Math.min(n.rb,n.ra+a):n.rb,l=t.zone===`center-front`?Math.floor(e.width/3):0,u=t.zone===`center-front`?e.width-l:e.width;for(let t=n.ra;t<c;t++){let n=Ke(t-s,a),r=i[0].color;for(let e of i){if(n<e.rows){r=e.color;break}n-=e.rows}let o=e.rows[t];for(let[e,t]of o.spans)for(let n=Math.max(e,l);n<Math.min(t,u);n++)o.colors[n]=r}}function Ye(e,t,n,r,i,a){let o=0,s;for(let c=t.ra;c<t.rb;c++){if(o=e.rows[c].spans.some(([e,t])=>e<=n&&n+r<=t)?o+1:0,o<i)continue;let t=c+1-i;if((s===void 0||Math.abs(t-a)<Math.abs(s-a))&&(s=t),t>=a)break}return s}function Xe(e,t,n,r){return t===`chest`?n.rb-r:t===`hem-band`||t===`sleeve-band`||t===`yoke`?n.ra:e.panel.startsWith(`sleeve`)?Math.round(n.ra+.62*(e.underarmRow-n.ra)-r/2):Math.floor((n.ra+n.rb-r)/2)}function Ze(e,t,n,r,i,a,o,s){let c=!1,l=0,u=0;for(let d=0;d<r;d++){let f=a+d,p=f>=o.ra&&f<o.rb?e.rows[f]:void 0,m=t.cells[Math.floor(d*t.height/r)];for(let r=0;r<t.width;r++){if(!m[r])continue;let a=s&&e.mirrored?t.width-1-r:r;for(let t=0;t<n;t++){let o=i+a*n+t;p&&o>=0&&o<e.width&&p.ops[o]!==null?(s&&(l++,s.contrast[p.colors[o]]||u++),p.colors[o]=s?.ink??m[r]):c=!0}}}return{clipped:c,faint:l>0&&u>l/2}}function Qe(e,t,n){let{zone:r,motif:i,scale:a}=t,o=i.width*a,s=Math.max(i.height,Math.round(i.height*a*e.rpc/e.spc)),c=Math.floor((e.width-o)/2);if(t.layout===`single`){let t=Xe(e,r,n,s);return Ze(e,i,a,s,c,Ye(e,n,c,o,s,t)??Math.max(n.ra,Math.min(t,n.rb-s)),n).clipped}let l=r!==`center-front`,u=r===`all-over`||r===`sleeves`||r===`yoke`||r===`center-front`,d=r===`chest`?Math.max(n.ra,n.rb-s):n.ra,f=u?n.rb:Math.min(n.rb,d+s),p=r===`all-over`||r===`sleeves`?e.underarmRow:d,m=Math.floor(e.width/2),h=l&&(e.width-o)%2!=0,g=new Int16Array(e.width).fill(-1);for(let t=0;t<e.width;t++){if(!l&&(t<c||t>=c+o)||h&&e.width%2&&t===m)continue;let n=h?m+(t>m?e.width%2:0):c;g[t]=Math.floor(Ke(t-n,o)/a)}for(let t=d;t<f;t++){let n=i.cells[Math.floor(Ke(t-p,s)*i.height/s)],r=e.rows[t];for(let[e,t]of r.spans)for(let i=e;i<t;i++){let e=n[g[i]];e&&(r.colors[i]=e)}}return!u&&d+s>n.rb}function $e(e,t){let n=[];for(;e.length;){let r=e.lastIndexOf(` `,t),i=e.length<=t?e.length:r>0?r:t;n.push(Ce(e.slice(0,i),1)),e=e.slice(i).trimStart()}let r=Math.max(...n.map(e=>e.width)),i=[];for(let e of n.reverse()){i.length&&i.push(Array(r).fill(0));let t=Math.floor((r-e.width)/2);for(let n of e.cells){let e=Array(r).fill(0);n.forEach((n,r)=>{e[t+r]=n}),i.push(e)}}return{...n[0],width:r,height:i.length,cells:i}}function et(e,t,n,r,i,a){let o=Ce(t.text,1),s={ink:t.color,contrast:a.map(e=>Ue(e,a[t.color])>=12)},c,l=(r,a,o)=>{let l=r.width*a,u=(e.mirrored?Math.ceil:Math.floor)((e.width-l)/2),d=Ye(e,n,u,l,o,Xe(e,t.zone,n,o));if(d===void 0)return!1;Ze(e,r,a,o,u,d,n,s).faint&&(c={level:`info`,code:`text-low-contrast`,panel:e.panel,row:d,message:`Choose a more contrasting yarn for the letters on the ${e.label.toLowerCase()} so they stand out.`});for(let e=d;e<d+o;e++)i.set(e,t.color);return!0},u=e.rpc/e.spc;for(let t=4;t>=1;t--){let n=Math.round(o.height*t*u);if(!(t>1&&(n>14*e.rpc||Oe(o,{scale:t})>r))&&l(o,t,n))return c}for(let e=t.text.length;e>=1;e--){let n=e===t.text.length?o:$e(t.text,e);if(l(n,1,Math.round(n.height*u))||l(n,1,n.height))return c}return{level:`warn`,code:`text-needs-room`,panel:e.panel,message:`Shorten “${t.text}” or choose a larger area so every letter fits on the ${e.label.toLowerCase()}.`}}function tt(e,t,n){let r=[],i=t.panelFeeders?.[e.panel===`neckband`?`collar`:e.panel]??0;if(i)for(let t of e.rows)for(let[e,n]of t.spans)t.colors.fill(i,e,n);if(e.panel===`neckband`||e.panel===`collar`)return r;let a=Math.max(2,Math.floor(2.5*e.spc)),o=e.panel.startsWith(`sleeve`),s=!1,c=/* @__PURE__ */ new Map;for(let n of t.colorwork){if(!Ge[n.zone].includes(e.panel)||n.zone===`yoke`&&o&&!e.hasCap)continue;let l=qe(n.zone,e);if(n.kind===`motif`&&(n.zone===`hem-band`||n.zone===`sleeve-band`)&&(l.rb=Math.min(l.rb,l.ra+Math.max(n.motif.height,Math.round(n.motif.height*n.scale*e.rpc/e.spc)))),!(l.rb<=l.ra)){if(s=!0,n.kind===`stripes`)Je(e,n,l,i);else if(n.kind===`text`){let i=et(e,n,l,a,c,t.palette);i&&r.push(i)}else if(Qe(e,n,l)){let t=n.motif.name.toLowerCase()+` motif`;r.push({level:`info`,code:`motif-clipped`,message:`Part of the ${t} on the ${e.label.toLowerCase()} runs past the edge or neckline and is cut off.`,panel:e.panel})}}}if(!s)return r;let l=new Int32Array(t.palette.length),u=new Int32Array(t.palette.length),d=0,f=-1,p=0,m=-1,h=-1;for(let n=0;n<e.rows.length;n++){let r=e.rows[n];l.fill(0);let i=0;for(let[e,t]of r.spans)for(let n=e;n<t;n++)l[r.colors[n]]++===0&&i++;if(!(i<2)){if(i>2){let e=c.get(n),i=0,a=-1;for(let e=1;e<t.palette.length;e++)l[e]>l[i]&&(i=e);for(let e=0;e<t.palette.length;e++)e!==i&&(a<0||l[e]>l[a])&&(a=e);e!==void 0&&e!==i&&l[e]&&(a=e);let o=e===i?a:i;for(let[e,t]of r.spans)for(let n=e;n<t;n++){let e=r.colors[n];e!==i&&e!==a&&(r.colors[n]=o)}d++,f<0&&(f=n)}for(let[t,i]of r.spans){u.fill(-1);for(let a=t;a<i;a++){let t=r.colors[a];if(u[t]>=0){let r=a-u[t]-1;r>p&&(p=r,m=n,h=e.mirrored?e.width-a:u[t]+1)}u[t]=a}}}}return d&&r.push({level:`warn`,code:`too-many-colors-in-row`,message:`${d} row${d>1?`s`:``} of the ${e.label.toLowerCase()} now use${d===1?`s`:``} two colours so the machine can knit the pattern.`,panel:e.panel,row:f}),p>a&&r.push({level:`warn`,code:`float-too-long`,message:`One yarn crosses ${(p/e.spc).toFixed(1)} cm inside the ${e.label.toLowerCase()}. A smaller pattern or a hidden catch can shorten the strand.`,panel:e.panel,row:m,column:h}),r}let nt=(e,t)=>(e%t+t)%t;function rt(e,t){return e===`rib-1x1`?nt(t,2)===0?`k`:`p`:e===`rib-2x2`?nt(t,4)<2?`k`:`p`:`k`}function it(e,t,n){switch(e){case`stockinette`:return`k`;case`reverse`:return`p`;case`seed`:return nt(t+n,2)===0?`k`:`p`;case`moss`:return nt(t+Math.floor(n/2),2)===0?`k`:`p`;case`garter`:return nt(n,2)===0?`k`:`p`;case`half-cardigan`:return nt(t,2)===0?nt(n,2)===0?`k`:`t`:`p`;default:return rt(e,t)}}let at=(e,t)=>2*Math.round((e-t)/2+1e-9)+t;function ot(e){let t=0;return n=>{for(;t<e.length-2&&e[t+1].y<=n;)t++;let r=e[t],i=e[Math.min(t+1,e.length-1)];if(i.y<=r.y||r.spans.length!==i.spans.length)return(n>r.y?i:r).spans;let a=Math.min(1,Math.max(0,(n-r.y)/(i.y-r.y)));return r.spans.map((e,t)=>[e[0]+(i.spans[t][0]-e[0])*a,e[1]+(i.spans[t][1]-e[1])*a])}}function st(e,t){let n=e.heightCm,r=e.id===`neckband`||e.id===`collar`,i=r?n:Math.min(n,Math.max(0,e.marks.trimTop??0)),a=r?n:Math.min(n,Math.max(i,e.marks.armhole??e.marks.underarm??n)),o=Math.max(2,Math.round(i*t.trimRpc)),s=a>i?Math.max(1,Math.round((a-i)*t.rpc)):0,c=n>a?Math.max(1,Math.round((e.marks.raglanDepth??n-a)*t.rpc)):0,l=[{r0:0,n:o,y0:0,y1:i},{r0:o,n:s,y0:i,y1:a},{r0:o+s,n:c,y0:a,y1:n}].filter(e=>e.n>0);return{yAt:e=>{let t=l.find(t=>e<t.r0+t.n)??l[l.length-1];return t.y0+(e-t.r0+.5)*(t.y1-t.y0)/t.n},rowAt:e=>{let t=l.find(t=>e<=t.y1)??l[l.length-1];return t.r0+Math.round((Math.min(Math.max(e,t.y0),t.y1)-t.y0)*t.n/Math.max(1e-9,t.y1-t.y0))},trimRows:o,underarmRow:o+s,rows:o+s+c}}function ct(e,t,n,r){let i=[],a=H(e.id,t,n),o=st(e,a),s=o.rows,c=ot(e.profile),l=e.widthCm/2,u=new Float64Array(s),d=new Float64Array(s),f=new Uint8Array(s);for(let t=0;t<s;t++){let n=c(t>=s-2&&t>=o.trimRows?e.heightCm:o.yAt(t));u[t]=n.length?2*(l-n[0][0])*a.spc:0,n.length>=2&&(f[t]=1,d[t]=2*(l-n[0][1])*a.spc)}let p=e.profile[0].spans[0],m=(p[1]-p[0])*a.trimSpc,h;h=a.trim===`rib-2x2`?Math.max(4,at(m,0)):a.trim===`rib-1x1`?Math.max(3,at(m,1)):Math.max(2,Math.round(m));let g=h%2,_=g?3:2,v=g?1:2,y=e.marks.shoulder!==void 0&&f[s-1],b=e.marks.raglanDepth===void 0?4:2,x=Math.max(_,at(u[s-1],g))+(y?4:0),S=x-b,C=new Int32Array(s),w=new Int32Array(s),T=0,E=-1;for(let e=0;e<s;e++){if(e<o.trimRows)C[e]=h;else{let t=C[e-1],n=Math.max(_,at(u[e],g));y&&f[e]&&(n=Math.max(n,x)),n>t+2&&(n-t-2>T&&(T=n-t-2,E=e),n=t+2),C[e]=n}if(f[e]){let t=Math.max(v,at(d[e],g));e>0&&f[e-1]&&(t=Math.max(t,w[e-1])),w[e]=Math.min(t,C[e]-b,S),w[e]<v&&(f[e]=0)}}if(s>=2&&(C[s-1]=C[s-2],w[s-1]=w[s-2],f[s-1]=f[s-2]),T>0&&E>=0){let t=Math.round((u[E]-C[E])/2);t>1&&i.push({level:`warn`,code:`shaping-too-steep`,message:`We spread the increases on the ${e.label.toLowerCase()}. At its steepest point it is ${t} stitches narrower on each side.`,panel:e.id,row:E})}let D=0;for(let e=0;e<s;e++)D=Math.max(D,C[e]);let O=(D-h)/2,k=+(a.trim===`rib-2x2`&&h%4==0),A=+(a.body===`rib-2x2`&&h%4==0),j=Array(s);for(let e=0;e<s;e++){let t=(D-C[e])/2,n=(D+C[e])/2,r=f[e]?[[t,(D-w[e])/2],[(D+w[e])/2,n]]:[[t,n]],i;i=e===0?`cast-on`:e===s-1?`bind-off`:e<o.trimRows?`trim`:C[e-1]-C[e]>4||f[e]&&f[e-1]&&w[e]-w[e-1]>4||f[e]!==f[e-1]?`shaping`:`body`;let c=Array(D).fill(null),l=Array(D).fill(null),u=e<o.trimRows;for(let[t,n]of r)for(let r=t;r<n;r++)c[r]=u?rt(a.trim,r-O+k):it(a.body,r-O+A,e-o.trimRows),l[r]=0;j[e]={spans:r,ops:c,colors:l,role:i}}let M=e.id===`sleeve-right`,N=e.marks,P={panel:e.id,label:e.label,rows:j,width:D,spc:a.spc,rpc:a.rpc,trimRow:o.trimRows,underarmRow:o.underarmRow,neckRow:N.neck!==void 0&&N.neck<e.heightCm?o.rowAt(N.neck):s,hasCap:o.underarmRow<s,mirrored:M};if(i.push(...tt(P,t,n)),M)for(let e of j)e.ops.reverse(),e.colors.reverse(),e.spans=e.spans.map(([e,t])=>[D-t,D-e]).reverse();return{chart:{panel:e.id,trimStitch:a.trim,trimGauge:{rows:o.trimRows,stitchesPer10cm:a.trimSpc*10,rowsPer10cm:a.trimRpc*10},width:D,rows:j,stitchesPer10cm:Math.round(a.spc*100)/10,rowsPer10cm:Math.round(a.rpc*100)/10,quantity:1},diagnostics:i}}function lt(e,t,n){return Array.isArray(e)&&e.length===n&&Array.from(e).every(e=>Fe.some(n=>n.machineGauge===t.machineGauge&&n.colors.some(t=>t.hex===e)))}let ut={fit:[`fitted`,`classic`,`relaxed`,`oversized`],length:[`cropped`,`waist`,`hip`,`tunic`],shoulder:[`set-in`,`drop`,`raglan`],sleeveLength:[`short`,`elbow`,`three-quarter`,`full`,`extra-long`],sleeveShape:[`straight`,`tapered`,`balloon`],neckline:[`crew`,`v`,`mock`,`turtle`,`boat`],trim:[`rib-1x1`,`rib-2x2`,`tubular`,`rolled`],bodyStitch:[`stockinette`,`reverse`,`seed`,`moss`,`rib-2x2`,`garter`,`half-cardigan`],zone:[`all-over`,`yoke`,`chest`,`hem-band`,`sleeves`,`sleeve-band`,`center-front`],textZone:[`chest`,`center-front`,`sleeves`]},dt={hem:[2,10],cuff:[2,10],neck:{crew:[1.5,5],v:[1.5,5],boat:[1,4],mock:[4,10],turtle:[12,26]}},ft={chestEaseCm:[-6,10],bodyLengthCm:[-8,8],sleeveLengthCm:[-6,6],hemEaseCm:[-8,14],waistEaseCm:[-16,16],upperArmEaseCm:[-4,8],cuffEaseCm:[-4,8],armholeDepthCm:[-3,5],neckWidthCm:[-3,5],frontNeckDepthCm:[-3,6],backNeckDepthCm:[-1,3]},pt=[`chest`,`waist`,`hem`,`bodyLength`,`armholeDepth`,`sleeveLength`,`upperArm`,`cuff`,`neckWidth`,`frontNeckDepth`,`backNeckDepth`,`hemDepth`,`cuffDepth`,`neckbandHeight`,`acrossShoulder`],mt={hem:`hemDepth`,cuff:`cuffDepth`,neck:`neckbandHeight`},ht=1024;function gt(e,t){let n=H(e===`neckbandHeight`?`neckband`:[`cuffDepth`,`cuff`,`sleeveLength`,`upperArm`].includes(e)?`sleeve-left`:`front`,t,Le(t.yarnId)??Le(`merino-7gg`)),r=[`chest`,`hem`,`waist`].includes(e)?Math.max(n.spc,n.trimSpc)/2:[`neckWidth`,`upperArm`,`cuff`,`acrossShoulder`].includes(e)?Math.max(n.spc,n.trimSpc):Math.max(n.rpc,n.trimRpc);return Math.floor(ht/r*10)/10}function _t(e){let t=e.measurementsCm;if(!t)return e.trimDepthCm;let n=e.trimDepthCm;for(let r of[`hem`,`cuff`,`neck`]){let i=mt[r],a=t[i];if(a===void 0||!Number.isFinite(a))continue;let o=H(r===`hem`?`front`:r===`cuff`?`sleeve-left`:`neckband`,e,Le(e.yarnId)??Le(`merino-7gg`)),s=r===`neck`?dt.neck[e.neckline]:dt[r],c=a>gt(i,e)?Ot(e.trimDepthCm[r],...s):Math.max(a,Math.ceil(20/o.trimRpc)/10);n[r]!==c&&(n={...n,[r]:c})}return n}let vt=[1,48],yt=[.5,20],bt={hem:6,cuff:6},xt={crew:2.5,v:2.5,boat:2,mock:7,turtle:20};function St(e,...t){return t.map(t=>{let n=Be(e,t);if(!n)throw Error(`design: unknown stock colour ${e}/${t}`);return n})}function Ct(e){let t=xe(e);if(!t)throw Error(`design: unknown library motif ${e}`);return{...t,cells:t.cells.map(e=>e.slice())}}let wt={v:1,id:`everyday-crew`,name:`Everyday Crew`,fit:`classic`,length:`hip`,shoulder:`set-in`,sleeveLength:`full`,sleeveShape:`tapered`,neckline:`crew`,hem:`rib-2x2`,cuff:`rib-2x2`,neckband:`rib-1x1`,trimDepthCm:{hem:6,cuff:6,neck:2.5},bodyStitch:`stockinette`,yarnId:`merino-7gg`,palette:St(`merino-7gg`,`Oatmeal`),colorwork:[]};St(`chunky-3gg`,`Undyed`),St(`cotton-7gg`,`Sailor Navy`,`Chalk`),St(`merino-7gg`,`Forest`,`Ecru`,`Rust`),Ct(`snowflake`),St(`recycled-5gg`,`Storm`),St(`cotton-7gg`,`Sage`),St(`alpaca-5gg`,`Cocoa`),St(`chunky-3gg`,`Loden`),St(`merino-7gg`,`Burgundy`,`Ecru`,`Mustard`),St(`cashmere-12gg`,`Navy`),St(`acrylic-7gg`,`Snow`,`Cherry`),Ct(`heart`),St(`merino-12gg`,`Bottle Green`);let Tt=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),Et=e=>typeof e==`object`&&e&&!Array.isArray(e)?e:void 0,Z=(e,t)=>e&&Tt(e,t)?e[t]:void 0,Dt=e=>typeof e==`number`&&Number.isFinite(e),Ot=(e,t,n)=>Math.max(t,Math.min(n,e)),kt=e=>Math.round(e*10)/10+0,At=(e,t)=>Array.isArray(e)?e.slice(0,t):[],jt=(e,t,n)=>typeof e==`string`&&t.includes(e)?e:n,Mt=(e,t,n)=>{if(typeof e!=`string`)return n;let r=e.trim();return r.length>=1&&r.length<=t?r:n};function Nt(e,t){let n=Et(e);if(!n)return;let r=Z(n,`width`),i=Z(n,`height`);if(!Number.isInteger(r)||!Number.isInteger(i))return;let a=r,o=i;if(a<vt[0]||a>vt[1]||o<vt[0]||o>vt[1])return;let s=Z(n,`cells`),c=[];for(let e=0;e<o;e++){let n=Array.isArray(s)&&Array.isArray(s[e])?s[e]:[],r=[];for(let e=0;e<a;e++){let i=n[e];r.push(Number.isInteger(i)?Ot(i,0,t-1)+0:0)}c.push(r)}let l={id:Mt(Z(n,`id`),64,`custom`),name:Mt(Z(n,`name`),40,`Custom motif`),width:a,height:o,cells:c},u=Z(n,`authorId`);typeof u==`string`&&u.length>=1&&u.length<=64&&(l.authorId=u);let d=Pt(Z(n,`inks`));d&&(l.inks=d);let f=Mt(Z(n,`was`),40,``);return f&&(l.was=f),l}function Pt(e){let t={};for(let n of[1,2,3]){let r=Mt(Z(Et(e),String(n)),24,``).trim();r&&(t[n]=r)}return Object.keys(t).length?t:void 0}function Ft(e){if(typeof e!=`string`)return``;let t=``;for(let n of e.slice(0,256).replace(/\s+/gu,` `).toUpperCase())`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 !?.,-+&#'/:*♥`.includes(n)&&(t+=n);return t.replace(/ +/g,` `).trim().slice(0,16).trim()}function It(e,t,n){let r=Et(e);if(!r)return;let i=e=>Dt(e)?Ot(Math.round(e),0,t-1)+0:0,a=Z(r,`kind`);if(a===`stripes`){let e=[];for(let t of At(Z(r,`bands`),64)){let n=Et(t),r=Z(n,`heightCm`);if(n&&Dt(r)&&(e.push({color:i(Z(n,`color`)),heightCm:kt(Ot(r,yt[0],yt[1]))}),e.length>=12))break}return e.length?{kind:a,zone:jt(Z(r,`zone`),ut.zone,`all-over`),bands:e}:void 0}if(a===`motif`){let e=Nt(Z(r,`motif`),t);if(!e)return;let n=Z(r,`scale`);return{kind:a,zone:jt(Z(r,`zone`),ut.zone,`all-over`),motif:e,layout:Z(r,`layout`)===`single`?`single`:`repeat`,scale:n===2||n===3?n:1}}if(a===`text`){let e=Z(r,`text`);if(typeof e!=`string`)return;let t=n===`draft`?e.slice(0,16):Ft(e);return!t&&n===`stitches`?void 0:{kind:a,zone:jt(Z(r,`zone`),ut.textZone,`chest`),text:t,color:i(Z(r,`color`))}}}function Lt(e,t,n=`stitches`){let r=[];for(let i of At(e,64)){let e=Ve(i);if(e&&(r.push(n===`draft`?`#`+e.map(e=>e.toString(16).padStart(2,`0`)).join(``):We(t,i)),r.length>=4))break}return r.length?r:[t.colors[0].hex]}function Rt(e,t){let n=Et(e),r=e=>Z(n,e),i=wt,a=r(`yarnId`),o=(typeof a==`string`?Le(a):void 0)??Le(`merino-7gg`),s=jt(r(`neckline`),ut.neckline,i.neckline),c=Et(r(`trimDepthCm`)),l=(e,[t,n],r)=>{let i=Z(c,e);return Dt(i)?kt(Ot(i,t,n)):r},u=Lt(r(`palette`),o,t),d=[];for(let e of At(r(`colorwork`),64)){let n=It(e,u.length,t);if(n&&d.push(n),d.length>=4)break}let f={v:1,id:Mt(r(`id`),64,`design`),name:Mt(r(`name`),60,`Untitled sweater`),fit:jt(r(`fit`),ut.fit,i.fit),length:jt(r(`length`),ut.length,i.length),shoulder:jt(r(`shoulder`),ut.shoulder,i.shoulder),sleeveLength:jt(r(`sleeveLength`),ut.sleeveLength,i.sleeveLength),sleeveShape:jt(r(`sleeveShape`),ut.sleeveShape,i.sleeveShape),neckline:s,hem:jt(r(`hem`),ut.trim,i.hem),cuff:jt(r(`cuff`),ut.trim,i.cuff),neckband:jt(r(`neckband`),ut.trim,i.neckband),trimDepthCm:{hem:l(`hem`,dt.hem,bt.hem),cuff:l(`cuff`,dt.cuff,bt.cuff),neck:l(`neck`,dt.neck[s],xt[s])},bodyStitch:jt(r(`bodyStitch`),ut.bodyStitch,i.bodyStitch),yarnId:o.id,palette:u,colorwork:d},p=Et(r(`panelFeeders`));for(let e of[`front`,`back`,`sleeve-left`,`sleeve-right`,`collar`]){let t=Z(p,e);Dt(t)&&Number.isInteger(t)&&t>=0&&t<u.length&&((f.panelFeeders??={})[e]=t)}let m=Et(r(`panelPalettes`));if(m)for(let e of[`front`,`back`,`sleeve-left`,`sleeve-right`,`collar`,`neckband`]){let t=Z(m,e);lt(t,o,u.length)&&((f.panelPalettes??={})[e]=t.slice())}let h=Et(r(`measurementsCm`)),g={};for(let e of pt){let t=Z(h,e);Dt(t)&&t>=0&&t<=(2**53-1)/10&&(g[e]=kt(t))}Object.keys(g).length&&(f.measurementsCm=g,f.trimDepthCm=_t(f));let _=Et(r(`adjust`)),v={};for(let e of Object.keys(ft)){let t=Z(_,e);Dt(t)&&(v[e]=kt(Ot(t,ft[e][0],ft[e][1])))}Object.keys(v).length&&(f.adjust=v);let y=ue(r(`assembly`));y&&(f.assembly=y);let b=Et(r(`panelSeams`)),x={},S=Et(r(`pairedSeams`)),C={};for(let e of[`front`,`back`]){let t=Z(b,e);if(!Dt(t))continue;let n=Ot(t,...ee);Z(S,e)===!0&&(C[e]=!0),x[e]=Math.round((C[e]?Math.min(n,1-n):n)*1e3)/1e3}Object.keys(x).length&&(f.panelSeams=x),Object.keys(C).length&&(f.pairedSeams=C);let w=Mt(r(`was`),60,``);w&&(f.was=w);let T=Et(r(`remixOf`)),E=Mt(Z(T,`designId`),64,void 0),D=Mt(Z(T,`authorId`),64,void 0),O=Mt(Z(T,`name`),60,void 0);return E&&D&&O&&(f.remixOf={designId:E,authorId:D,name:O}),f}function zt(e,t=`stitches`){try{return Rt(e,t)}catch{return Rt(void 0,t)}}function Bt(e,t){return e.find(e=>e.key===t)?.cm??0}function Vt(e,t,n=!1){let r=e.length;if(n){let n=-1;for(let i=0;i<r&&e[i][0]<=t;i++)n=i;if(n<0)return e[0][1];if(n===r-1)return e[r-1][1];let[i,a]=e[n],[o,s]=e[n+1];return o===i?s:a+(s-a)*(t-i)/(o-i)}let i=r;for(let n=0;n<r;n++)if(e[n][0]>=t){i=n;break}if(i===0)return e[0][1];if(i===r)return e[r-1][1];let[a,o]=e[i-1],[s,c]=e[i];return s===a?c:o+(c-o)*(t-a)/(s-a)}function Ht(e,t,n,r,i=16){let a=[[t,e]];for(let o=1;o<i;o++){let s=o/i*Math.PI/2;a.push([t+(r-t)*(1-Math.cos(s)),e+(n-e)*Math.sin(s)])}return a.push([r,n]),a}function Ut(e,t,n,r,i=24){let a=[];for(let o=0;o<=i;o++){let s=o/i;a.push([t+r*s,e+(n-e)*(s+.75*Math.sin(2*Math.PI*s)/(2*Math.PI))])}return a}function Wt(e){let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return t}function Gt(e,t){return Math.PI*(3*(e+t)-Math.sqrt((3*e+t)*(e+3*t)))/2}let Kt={"rib-1x1":1.75,"rib-2x2":1.6,tubular:1.35,rolled:1.3},qt={"rib-1x1":.88,"rib-2x2":.9,tubular:.95,rolled:1};function Jt(e){return e===`mock`||e===`turtle`}function Yt(e,t,n){let r=(t-n)/2;return e===`set-in`?Math.min(5,Math.max(1.5,r*.27)):e===`drop`?Math.min(2.5,Math.max(.8,r*.12)):0}function Xt(e,t,n,r){let i=Math.max(1.5,(e-t)/2),a=Math.min(i,3.5,Math.max(1,i*.45)),o=r-Yt(`set-in`,t,n),s=Math.min(o*.6,Math.max(1.5,(i-a)*1.5));return{inset:i,b:a,armC:s,armholeLen:Gt(i-a,s)/2+o-s}}function Zt(e,t){let n=Math.max(0,e-t);return n-Math.min(4,n*.12)}function Qt(e,t,n,r,i,a){let o=e.shoulder===`raglan`,s=o?(r-t+n)/2:0,c=r-s,l=c/2,u=o?i-a:i,d=(e.neckline===`v`?2*Math.hypot(l,u):Gt(l,u))+(o?c:Gt(l,a))+2*s;return{backTop:c,sleeveTop:s,neckOpening:d,bandLen:d*qt[e.neckband]}}function $t(e,t,n,r=24){return Ut((e.Ps-e.Wu)/2+e.b,t,e.Ps/2-e.capTop/2,n,r)}function en(e,t){let n=t=>Bt(e,t),r=t.shoulder,i=n(`chest`)/2,a=n(`hem`)/2,o=a*V(t.bodyStitch,t.hem),s=e.find(e=>e.key===`hem`)?.stations??[],c=Math.max(i,a,o,...s.map(e=>e.cm/2)),l=n(`bodyLength`),u=n(`armholeDepth`),d=t.trimDepthCm.hem,f=l-u,p=Math.max(d,f-Math.min(6,(f-d)*.3)),m=n(`neckWidth`),h=n(`frontNeckDepth`),g=n(`backNeckDepth`),_=(c-i)/2,v=c/2,y=n(`acrossShoulder`),b=0,x=0,S=Yt(r,y,m),C=0,w=l,T=n(`upperArm`),{backTop:E,sleeveTop:D,neckOpening:O,bandLen:k}=Qt(t,i,T,m,h,g),A=0;r===`set-in`?({inset:b,b:x,armC:C,armholeLen:A}=Xt(i,y,m,u),y=i-2*b):r===`drop`?(y=i,A=u-S):(x=Math.min(3,Math.max(1.5,i*.05)),w=l-g,A=Math.hypot(v-E/2-(_+x),w-f));let j=l-S,M=n(`cuff`),N=M*V(t.bodyStitch,t.cuff),P=t.trimDepthCm.cuff,F=n(`sleeveLength`),I=e.find(e=>e.key===`acrossShoulder`)?.bodyCm??y,L=0,R=0,z=0,B,H;if(r===`set-in`){L=Math.min(8,Math.max(4,T*.2));let e=$t({Ps:T,Wu:T,b:x,capTop:L},0,1),t=t=>{let n=L/2;for(let r=1;r<e.length;r++)n+=Math.hypot((e[r][0]-e[r-1][0])*t,e[r][1]-e[r-1][1]);return n},n=0,r=A;for(let e=0;e<16;e++){let e=(n+r)/2;t(e)<A?n=e:r=e}R=(n+r)/2,z=t(R),B=F-(y-I)/2,H=B-R}else if(r===`drop`)B=F-(y-I)/2,H=B,z=T/2;else{let e=w-f,t=F+(I-m)/2-u;B=t+e,H=t,z=Math.hypot((T-D)/2-x,e)}let U=Math.max(T,N),W=Zt(H,P)-Math.abs(T-N)/2,G=t.sleeveShape===`balloon`?U+Math.min(U*.12,Math.max(0,W)):0,K=Math.max(U,M,G,...(e.find(e=>e.key===`cuff`)?.stations??[]).map(e=>e.cm));return{style:r,W:i,Wh:a,hemTop:o,P:c,L:l,A:u,yTrim:d,yTaper:p,yUa:f,S:y,inset:b,b:x,slope:S,yShoulder:j,armC:C,neckW:m,frontDepth:h,backDepth:g,topY:w,backTop:E,sleeveTop:D,armholeLen:A,Wu:T,Wc:M,cuffTop:N,Wb:G,Ps:K,Hs:B,ySTrim:P,ySUa:H,capTop:L,capH:R,capLen:z,neckOpening:O,bandLen:k}}let tn={fitted:{chest:2,hemMin:2,hemTaper:4,upperArm:3,cuff:2.5,armhole:1.5,shoulder:0,neck:0},classic:{chest:8,hemMin:4,hemTaper:2,upperArm:5,cuff:3.5,armhole:2.5,shoulder:.5,neck:0},relaxed:{chest:14,hemMin:8,hemTaper:0,upperArm:8,cuff:5,armhole:4.5,shoulder:1,neck:.5},oversized:{chest:26,hemMin:14,hemTaper:0,upperArm:12,cuff:7,armhole:6.5,shoulder:2,neck:1}},nn={"set-in":0,drop:2,raglan:2.5},rn={crew:{width:6,front:7.5,back:2},v:{width:5,front:0,back:2},mock:{width:4.5,front:5.5,back:1.8},turtle:{width:4,front:5,back:1.5},boat:{width:15,front:2.5,back:1.5}},an=t=>e(t*.115,16,24);function on(e,t){let n=e.L;switch(t){case`cropped`:return n.waistY+4;case`waist`:return n.waistY;case`hip`:return n.hipY;default:return n.crotchY-8}}let sn={short:.32,elbow:.5,"three-quarter":.75,full:1,"extra-long":1},cn=(e,t)=>e*sn[t]+(t===`extra-long`?6:0);function ln(e){let t=52+.03*(typeof e==`number`?e:e.m.height);return typeof e==`number`?t:Math.max(t,o(e.head(e.L.headCenterY)))}let un={chest:`Chest`,hem:`Hem`,bodyLength:`Body length`,acrossShoulder:`Across shoulder`,armholeDepth:`Armhole depth`,sleeveLength:`Sleeve length`,upperArm:`Upper arm`,cuff:`Cuff`,neckWidth:`Neck width`,frontNeckDepth:`Front neck drop`,backNeckDepth:`Back neck drop`,neckbandHeight:`Neckband`},dn={chest:2,hem:2,bodyLength:1.5,acrossShoulder:1,armholeDepth:1,sleeveLength:1.5,upperArm:1,cuff:1,neckWidth:.5,frontNeckDepth:.5,backNeckDepth:.5,neckbandHeight:.3};function fn(t,r,i,a,o,s,c,l){let u=n(r);if(u<=o[0]+1||u>=s[0]-1)return;let d=[o,...(t.stations??[]).map(e=>[e.fromEdgeCm,e.cm]),s],f=Vt(d,u);if(t.waist={fromEdgeCm:u,cm:n(f)},!a&&l===void 0)return;let p=d.filter(([e])=>e!==u),m=l===void 0?c.filter(e=>e.fromEdgeCm>o[0]&&e.fromEdgeCm!==u):[],h=Math.max(l===void 0?i+1:1,...p.map(([e,t])=>t-4*Math.abs(u-e)),...m.map(e=>e.cm-4*Math.abs(u-e.fromEdgeCm))),g=Math.min(...p.map(([e,t])=>t+4*Math.abs(u-e))),_=n(e(l??f+a,Math.min(h,f),Math.max(g,f)));t.waist.cm=_;let v=[...p,[u,_]].sort((e,t)=>e[0]-t[0]),y=new Map(v.slice(1,-1));for(let e of m)e.cm>Vt(v,e.fromEdgeCm)&&y.set(e.fromEdgeCm,e.cm);t.stations=[...y].sort((e,t)=>e[0]-t[0]).map(([e,t])=>({fromEdgeCm:e,cm:t}))}let pn={chest:`The body needs enough width to carry the neckline and shoulders.`,acrossShoulder:`The set-in shoulder must leave fabric for the neck and an underarm shelf on each side of the chest.`,waist:`The waist must fall between the hem trim and the underarm, with enough courses to shape to both adjoining widths.`,hem:`The hem needs enough live stitches and shaping courses to reach the chest.`,bodyLength:`The body must contain the armhole, hem trim and connecting courses.`,armholeDepth:`The armhole needs room for its matching sleeve cap or sleeve opening.`,sleeveLength:`The sleeve must contain the cap, cuff and connecting courses.`,upperArm:`The upper sleeve must match the armhole geometry of this shoulder construction.`,cuff:`The cuff needs enough live stitches and shaping courses to reach the upper sleeve.`,neckWidth:`The neck opening must leave fabric on each shoulder and, on a raglan, on both sleeve tops.`,frontNeckDepth:`The neckline must end above the hem trim. On a raglan the front drop starts at the back-neck height.`,backNeckDepth:`The neckline must end above the hem trim. A raglan also needs a joining edge above the underarm.`,hemDepth:`The cast-on trim needs at least two courses and must leave fabric below the armhole.`,cuffDepth:`The cuff needs at least two courses and must leave fabric below the sleeve cap.`,neckbandHeight:`The band needs a cast-on and a bind-off course.`};function mn(r,i){let{m:a,L:o}=i,s=tn[r.fit],c=_t(r);c!==r.trimDepthCm&&(r={...r,trimDepthCm:c});let l=[],u=t=>{let n=r.adjust?.[t];return Number.isFinite(n)?e(n,...ft[t]):0},d=r.measurementsCm??{},f=e=>{let t=d[e];return t!==void 0&&Number.isFinite(t)&&t>=0&&t<=gt(e,r)?t:void 0},p=Math.max(12,f(`chest`)??a.chest+s.chest+u(`chestEaseCm`)),m=p/2,h=a.shoulderWidth+s.shoulder,g=r.shoulder===`drop`?m:r.shoulder===`set-in`?e(f(`acrossShoulder`)??h,Math.min(6,m-3),m-3):h,_=o.hpsY-o.armpitY,v=f(`armholeDepth`)??Math.max(_+.5,_+s.armhole+nn[r.shoulder]+u(`armholeDepthCm`));v=Math.max(2,v);let y=o.hpsY-on(i,r.length),b=f(`bodyLength`)??y+u(`bodyLengthCm`),x=cn(a.armLength,r.sleeveLength),S=f(`sleeveLength`)??x+u(`sleeveLengthCm`),C=rn[r.neckline],w=a.neck/Math.PI,T=r.shoulder===`raglan`,E=Le(r.yarnId)??Le(`merino-7gg`),D=2/H(`front`,r,E).rpc,O=Math.floor(10*(Math.max(b,v+c.hem+2)-c.hem-D))/10,k=e(f(`backNeckDepth`)??Math.max(.5,C.back+u(`backNeckDepthCm`)),0,T?Math.min(O,v-D):O),A=r.neckline===`v`?Math.min(an(a.height),v+2):C.front+s.neck,j=f(`frontNeckDepth`),M=j===void 0?Math.max(T?k+.5:1,Math.min(v+2,A+u(`frontNeckDepthCm`))):e(j,T?k:0,O),N=f(`upperArm`),P=Math.max(6,N??a.upperArm+Math.max(1,s.upperArm+u(`upperArmEaseCm`))),F=Math.max(2,(T?m:g)-(f(`neckWidth`)===void 0?8:2)),I=e(f(`neckWidth`)??w+C.width+s.neck+u(`neckWidthCm`),2,F);T&&(I=Math.max(I,Math.min(F,P-m+8)));let L=()=>Math.max(P,m-I+6),R=ln(i),z=I,B=Math.max((R+1.5)/Kt[r.neckband],Jt(r.neckline)?a.neck+.5:0),U=Math.max(B/qt[r.neckband],(R+1.5)/1.2),W=e=>Qt(r,m,T?Math.min(Math.max(P,m-e+6),m+e-4):P,e,M,k).neckOpening;if(f(`neckWidth`)===void 0)for(;W(I)<U&&I<(T?m:g)-2;)I+=.25;W(I)<U&&l.push({level:`warn`,code:`neck-fit`,message:`The drafted pullover opening may not stretch over the head. Check the stretch of the band or widen the opening.`}),I>z&&l.push({level:`info`,code:`neck-widened`,message:`We widened the neckline so the band can stretch over your head.`});let G=T?Math.min(L(),m+I-4):P,K=Yt(r.shoulder,g,I);if(r.shoulder===`drop`)v=N!==void 0&&f(`armholeDepth`)===void 0?P/2+K:Math.max(v,(N!==void 0||f(`armholeDepth`)===void 0?P:4)/2+K),G=2*(v-K);else if(r.shoulder===`set-in`){let{b:t}=Xt(m,g,I,v),n=e(P*.2,4,8),r=Wt($t({Ps:P,Wu:P,b:t,capTop:n},0,Math.min(9,P/5)))+n/2;if(f(`armholeDepth`)!==void 0){let e=K,t=r+K+1;for(let n=0;n<18;n++){let n=(e+t)/2;Xt(m,g,I,n).armholeLen<r?e=n:t=n}v=Math.max(v,Math.ceil(t*10)/10)}else for(let e=0;e<8;e++){let e=r-Xt(m,g,I,v).armholeLen;if(e<=0)break;v+=e+.1}}let q=Math.max(b,v+c.hem+2);q>b+.05&&l.push({level:`info`,code:`body-lengthened`,message:`We added a little length to leave room between the hem and the armholes.`});let ee=o.hpsY-q,te=i.torsoGirth(e(ee,o.hipY,o.bustY)),ne=V(r.bodyStitch,r.hem),J=V(r.bodyStitch,r.cuff),re=Math.max((p-s.hemTaper)/ne,te+s.hemMin),ie=Math.max(4,f(`hem`)??Math.max(te+1,re+u(`hemEaseCm`))),Y=[],ae=(e,t,r)=>{let i=n(t),a={key:e,label:un[e],cm:i,tolCm:dn[e]};r!==void 0&&(a.bodyCm=n(r),a.easeCm=n(i-a.bodyCm)),Y.push(a)},oe=0,se=()=>{Y.length=0,ae(`chest`,p,a.chest),ae(`hem`,ie,te),ae(`bodyLength`,q,y),ae(`acrossShoulder`,g,a.shoulderWidth),ae(`armholeDepth`,v,_),ae(`sleeveLength`,S,Math.min(x,a.armLength)),ae(`upperArm`,G,a.upperArm);let n=i.armGirth(e(S,0,a.armLength)),o=n+s.cuff,l=r.sleeveShape===`straight`?t(o,Math.max(o,G),.65):r.sleeveShape===`balloon`?n+Math.max(2,s.cuff-1.5):o;ae(`cuff`,Math.max(f(`cuff`)??Math.max(n+1,l+u(`cuffEaseCm`)),oe,4),n),ae(`neckWidth`,I,w),ae(`frontNeckDepth`,M),ae(`backNeckDepth`,k),ae(`neckbandHeight`,c.neck)};se();let ce=en(Y,r),le=c.cuff+1.25;ce.ySUa<le&&(S+=le-ce.ySUa,se(),ce=en(Y,r),l.push({level:`info`,code:`sleeve-lengthened`,message:`We lengthened the sleeve to leave room for the cuff below your underarm.`}));let ue=Zt(ce.ySUa,c.cuff),de=r.sleeveShape===`balloon`?Math.min(G*.12,ue*.4):0;oe=(G-2*(ue-de))/J;let fe=f(`cuff`)===void 0?[1,.63,.5,.32,.18].map(e=>({fromEdgeCm:n(S-e*a.armLength),cm:n(i.armGirth(e*a.armLength)+2)})).filter(e=>e.fromEdgeCm>0&&e.fromEdgeCm<c.cuff+ue):[];for(let e=fe.length-1;e>=0;e--){let n=fe[e],r=fe[e+1];r&&(n.cm=Math.max(n.cm,r.cm-2*(r.fromEdgeCm-n.fromEdgeCm)));let i=t(1,J,Math.min(1,n.fromEdgeCm/c.cuff));oe=Math.max(oe,(n.cm-2*Math.max(0,n.fromEdgeCm-c.cuff))/i)}oe>ce.Wc+.1&&l.push({level:`info`,code:`cuff-widened`,message:`We widened the cuff to give your arm room at this sleeve length.`});let pe=f(`hem`)===void 0?[[o.hipY,a.hip],[o.waistY,a.waist],[o.underbustY,a.underbust],[o.bustY,a.chest]].map(([e,t])=>({fromEdgeCm:n(e-ee),cm:n(t+s.hemMin)})).filter(e=>e.fromEdgeCm>=0&&e.fromEdgeCm<ce.yTaper):[];ie=Math.max(ie,(p-4*Math.max(0,ce.yTaper-c.hem))/ne);for(let e=pe.length-1;e>=0;e--){let n=pe[e];if(e+1<pe.length){let t=pe[e+1];n.cm=Math.max(n.cm,t.cm-4*(t.fromEdgeCm-n.fromEdgeCm))}let r=t(1,ne,Math.min(1,n.fromEdgeCm/c.hem));ie=Math.max(ie,(n.cm-4*Math.max(0,n.fromEdgeCm-c.hem))/r)}se();let me=Y.find(e=>e.key===`hem`),he=pe.filter(e=>e.fromEdgeCm>c.hem&&e.cm>t(ie*ne,p,(e.fromEdgeCm-c.hem)/(ce.yTaper-c.hem)));he.length&&(me.stations=he),fn(me,o.waistY-ee,a.waist,u(`waistEaseCm`),[c.hem,me.cm*ne],[ce.yTaper,p],pe,f(`waist`));let ge=Y.find(e=>e.key===`cuff`),_e=fe.filter(e=>e.fromEdgeCm>c.cuff&&e.cm>t(ge.cm*J,G,(e.fromEdgeCm-c.cuff)/ue));_e.length&&(ge.stations=_e);for(let[e,t]of Object.entries(d)){let i=e===`waist`?me.waist?.cm:e===`hemDepth`?c.hem:e===`cuffDepth`?c.cuff:Y.find(t=>t.key===e)?.cm;if(e===`waist`&&i===void 0||e===`acrossShoulder`&&r.shoulder!==`set-in`){l.push({level:`info`,code:`inactive-`+e,message:e===`waist`?`The waist dimension is saved for a piece that crosses the natural waist.`:`The shoulder width is saved for the set-in sleeve block.`});continue}let o=e===`waist`?a.waist:Y.find(t=>t.key===e)?.bodyCm;if(o!==void 0&&i!==void 0&&[`chest`,`waist`,`hem`,`upperArm`,`cuff`].includes(e)&&i<o-.1&&l.push({level:`warn`,code:`negative-ease-`+e,message:`The finished ${e===`upperArm`?`upper arm`:e} is ${n(o-i)} cm smaller than the wearer. Check the yarn's stretch.`}),i===void 0||Math.abs(i-t)>.051){let n=t>gt(e,r)?`The interactive draft allows ${ht} stitches or courses along an axis at this gauge.`:pn[e];l.push({level:`error`,code:`measurement-`+e,message:`${n} Requested ${t} cm.${i===void 0?``:` Current draft: `+i+` cm.`}`})}}return{finished:Y,notes:l}}function hn(e,t,n,r,i){let a=/* @__PURE__ */ new Set([0,t]);for(let[e]of n)a.add(e);if(r){for(let[e]of r)a.add(e);a.add(i)}let o=[...a].filter(e=>e>=0&&e<=t).sort((e,t)=>e-t),s=(t,a)=>{let o=Vt(n,t,a);if(r&&(a?t>=i:t>i)){let n=Math.max(o,Vt(r,t,a));return[[o,n],[e-n,e-o]]}return[[o,e-o]]},c=[];for(let e of o){let n=s(e,!1),r=s(e,!0);c.push({y:e,spans:n});let i=n.length!==r.length||n.some(([e,t],n)=>Math.abs(e-r[n][0])+Math.abs(t-r[n][1])>1e-9);e<t&&i&&c.push({y:e,spans:r})}return c}function gn(e,t,n,r){let{P:i,W:a,Wh:o,L:s,yTrim:c,yTaper:l,yUa:u,b:d,inset:f,armC:p,yShoulder:m,neckW:h,topY:g}=t,_=i/2,v=(i-a)/2,y=[[0,(i-o)/2],[c,(i-t.hemTop)/2]];for(let e of r??[])y.push([e.fromEdgeCm,_-e.cm/4]);y.push([l,v]),t.style===`set-in`?y.push([u,v],...Ht(v+d,u,v+f,u+p),[m,v+f],[s,_-h/2]):t.style===`drop`?y.push([m,v],[s,_-h/2]):y.push([u,v],[u,v+d],[g,_-t.backTop/2]);let b=e===`front`,x=(t.style===`raglan`?t.backTop:h)/2,S=t.style===`raglan`?b?Math.max(0,t.frontDepth-t.backDepth):0:b?t.frontDepth:t.backDepth,C=null,w=g-S;S>0&&(C=b&&n.neckline===`v`?[[w,_],[g,_-x]]:Ht(_,w,_-x,g));let T={trimTop:c,taper:l,armhole:u,neck:w,top:g,hps:s};t.style===`set-in`&&(T.sleeveHeadInset=f),t.style===`raglan`?T.raglanDepth=g-u:T.shoulder=m;let E=t.style===`raglan`?`raglan`:t.style===`drop`?`top`:`cap`,D=b?`sleeve-right`:`sleeve-left`,O=b?`sleeve-left`:`sleeve-right`,k=b?`back`:`front`,A=Jt(n.neckline)?`collar`:`neckband`;return{id:e,label:b?`Front`:`Back`,widthCm:i,heightCm:g,profile:hn(i,g,y,C,w),marks:T,joins:[{edge:`left`,to:k,toEdge:`right`},{edge:`right`,to:k,toEdge:`left`},{edge:`armhole`,to:D,toEdge:`${E}-right`},{edge:`armhole`,to:O,toEdge:`${E}-left`},...t.style===`raglan`?[]:[{edge:`top`,to:k,toEdge:`top`}],{edge:`neck`,to:A,toEdge:`bottom`}]}}function _n(e,t,n,r){let{Ps:i,Wu:a,Wc:o,Wb:s,Hs:c,ySTrim:l,ySUa:u,b:d}=t,f=i/2,p=e=>f-e/2,m=l+Zt(u,l),h=[[0,p(o)],[l,p(t.cuffTop)]],g;s>0&&m>l&&(g=Math.max(l,Math.min(m-(s-a)/2,Math.max(l+(s-t.cuffTop)/2,l+(m-l)*.4))),h.push([g,p(s)])),h.push([m,p(a)]);for(let e of r.find(e=>e.key===`cuff`)?.stations??[]){let t=h.findIndex(([t])=>t>=e.fromEdgeCm);t>0&&p(e.cm)<Vt(h,e.fromEdgeCm)&&h.splice(t,Number(h[t][0]===e.fromEdgeCm),[e.fromEdgeCm,p(e.cm)])}u>m&&h.push([u,p(a)]),t.style===`set-in`?h.push(...$t(t,u,t.capH)):t.style===`raglan`?h.push([u,p(a)+d],[c,f-t.sleeveTop/2]):c>u&&h.push([c,p(a)]);let _=r.find(e=>e.key===`sleeveLength`),v={trimTop:l,underarm:u,top:c};if(t.style===`raglan`&&(v.raglanDepth=t.topY-t.yUa),g!==void 0&&(v.balloon=g),_?.bodyCm){let e=_.cm-_.bodyCm/sn[n.sleeveLength]*.5;e>l&&e<u&&(v.elbow=e)}let y=e===`sleeve-left`,[b,x]=y?[`front`,`back`]:[`back`,`front`],S=Jt(n.neckline)?`collar`:`neckband`;return{id:e,label:y?`Left sleeve`:`Right sleeve`,widthCm:i,heightCm:c,profile:hn(i,c,h,null,c),marks:v,joins:[{edge:`left`,to:e,toEdge:`right`},{edge:`top`,to:b,toEdge:`armhole-right`},{edge:`top`,to:x,toEdge:`armhole-left`},...t.style===`raglan`?[{edge:`top`,to:S,toEdge:`bottom`}]:[]]}}function vn(e,t){let n=Jt(t.neckline),r=e.bandLen,i=t.trimDepthCm.neck;return{id:n?`collar`:`neckband`,label:n?t.neckline===`turtle`?`Turtleneck collar`:`Mock-neck collar`:`Neckband`,widthCm:r,heightCm:i,profile:[{y:0,spans:[[0,r]]},{y:i,spans:[[0,r]]}],marks:{trimTop:i,top:i,opening:e.neckOpening},joins:[{edge:`bottom`,to:`back`,toEdge:`neck`},{edge:`bottom`,to:`front`,toEdge:`neck`},...e.style===`raglan`?[`sleeve-left`,`sleeve-right`].map(e=>({edge:`bottom`,to:e,toEdge:`top`})):[],{edge:`left`,to:n?`collar`:`neckband`,toEdge:`right`}]}}function yn(e,t,n){let r=en(t,e),i=t.find(e=>e.key===`hem`)?.stations;return[gn(`back`,r,e,i),gn(`front`,r,e,i),_n(`sleeve-left`,r,e,t),_n(`sleeve-right`,r,e,t),vn(r,e)]}function bn(e,t){let n=zt(e),r=Le(n.yarnId)??Le(`merino-7gg`),i=[];xn(n,e)||i.push({level:`info`,code:`design-normalized`,message:`Some settings were adjusted to keep this sweater knittable.`});let{finished:a,notes:o}=mn(n,t);i.push(...o);let s=yn(n,a,r);i.push(...ge({design:n,yarn:r,schematics:s}));let c=[];for(let e of s){let{chart:t,diagnostics:o}=ct(e,n,r,a);c.push(t),i.push(...o)}return{design:n,yarn:r,finished:a,schematics:s,charts:c,diagnostics:i}}function xn(e,t){try{return Sn(e,t)}catch{return!1}}function Sn(e,t){if(e===t)return!0;if(typeof e!=`object`||typeof t!=`object`||e===null||t===null||Array.isArray(e)!==Array.isArray(t))return!1;if(Array.isArray(e)){let n=t;return e.length===n.length&&e.every((e,t)=>Sn(e,n[t]))}let n=e,r=t,i=Object.keys(n).filter(e=>n[e]!==void 0),a=Object.keys(r).filter(e=>r[e]!==void 0);return i.length===a.length&&i.every(e=>Sn(n[e],r[e]))}function Cn(e,t,n,r=n.gauge){let i=Le(e.yarnId);if(!i)throw Error(`Unknown design yarn `+e.yarnId);let a=ze(i,r);if(!a)throw Error(`No stock yarn is available for `+n.gauge+`G.`);let o=bn(wn(e,a),t);return i.id===a.id||o.diagnostics.push({level:`warn`,code:`target-yarn-substitution`,message:`Drafted from the same body measurements on ${a.name} (${r}G) in place of ${i.name}. Check the target palette and washed gauge.`}),o}function wn(e,t){if(e.yarnId===t.id)return e;let n=t.colors,r=e.palette.map(e=>{let r=We({...t,colors:n},e);return n=n.filter(e=>e.hex.toLowerCase()!==r.toLowerCase()),r});return{...e,yarnId:t.id,palette:r}}function Tn(e){let t=e.length-1;for(;t>=0&&!/^outhook \d+\s*$/.test(e[t]);)--t;if(t<28)return;let n=e[t].trim().split(` `)[1],r=e.slice(t-3,t).map(e=>/^drop (f-?\d+)$/.exec(e)?.[1]);if(r.some((e,t)=>!e||t&&+e.slice(1)!=+r[0].slice(1)+2*t))return;let i=t-4;for(let t=0;t<8;++t){let a=t%2?`-`:`+`;for(let t=0;t<3;++t)if(e[i--]!==[`knit`,a,r[a===`+`?2-t:t],n].join(` `))return}let a=new Set(r);for(;i>=0;){let[t,,r,o]=e[i].split(` `);if(t!==`knit`||!a.has(r)||o!==n)break;--i}return{needles:a,start:i+1,end:t,carrier:n}}function En(e,t,n){let r=t.length===1,i=t[0]??``,a;if(e===`x-vis-color`)return t.length>=2&&t.slice(1).every(e=>n.carriers.includes(e))?`valid`:`invalid`;if(n.knitoutMachine===`Kniterate`){if(e===`x-end-pass`)a=!t.length;else if(e===`x-xfer-style`)a=r&&[`two-pass`,`four-pass`].includes(i);else if([`x-stitch-number`,`x-xfer-stitch-number`].includes(e))a=r&&/^[0-9A-F]$/.test(i);else if(e===`x-speed-number`)a=r&&/^\d+(?:\.\d+)?$/.test(i)&&+i<=600;else if([`x-roller-advance`,`x-add-roller-advance`,`x-carrier-spacing`,`x-carrier-stopping-distance`].includes(e))a=r&&/^[+-]?\d*\.?\d+$/.test(i);else return`unknown`}else if(e===`x-presser-mode`)a=r&&[`auto`,`on`,`off`].includes(i);else if(e===`x-stitch-number`)a=r&&/^\d+$/.test(i);else if(e===`x-speed-number`||e===`x-sub-roller-number`)a=r&&/^\d+$/.test(i)&&+i<=(e===`x-speed-number`?15:31);else return`unknown`;return a?`valid`:`invalid`}function Dn(e){let t=[],n=`four-pass`,r=E.knitSpeed;for(let i=0;i<e.length;){let a=e[i++];if(a.startsWith(`x-xfer-style `))continue;if(a.startsWith(`x-speed-number `)){r=Number(a.slice(15)),t.push(a);continue}if(/^(?:knit|tuck|miss|split|xfer) /.test(a)){let e=/^(?:xfer|split) /.test(a)?E.transferSpeed:E.knitSpeed;e!==r&&(t.push(`x-speed-number `+e),r=e)}if(!a.startsWith(`xfer `)){t.push(a);continue}let o=[a],s=[Number(a.split(` `)[1].slice(1))],c=a.slice(0,6);for(;i<e.length&&e[i].startsWith(c);){let t=e[i++];o.push(t),s.push(Number(t.split(` `)[1].slice(1)))}if(s.length>1){s.sort((e,t)=>e-t);let e=s.some((e,t)=>t>0&&e-s[t-1]<=1),r=s.some(e=>(e-s[0])%2!=0),i=e?`four-pass`:r?`two-pass`:n;n!==i&&(t.push(`x-xfer-style `+i),n=i)}t.push(...o)}return t}let On=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;function kn(e,t,n,r=`panels`){let i=[],a=new Map(t.carriers.map(e=>[e,{name:e,state:`out`,lastStitch:0}])),o=/* @__PURE__ */ new Map,s=/* @__PURE__ */ new Set,c=e.split(`
`),l=r===`cmu-seamless`&&t.knitoutMachine===`SWGN2`,u={rack:0,stack:0,carriers:0,skippedWales:0,guideTravel:0},d={emptyTransfers:0,emptyDrops:0,slackReleases:0,tagReleases:0,tagYarnOvers:0},f=l?Tn(c):void 0,p=t.knitoutMachine===`Kniterate`,m=!1,h=!1,g=N(t),_=1/0,v=-1/0,y=0,b=0,x=0,S=0,C=0,w,T=`Center`,E=``,D=``,O=0,k=``,A=``,j=[],M,P,F;function I(e,t,n=`error`){i.push({level:n,code:e,message:`Line ${Math.min(C+1,c.length)}. ${t}`,...w===void 0?{}:{row:w}})}let L=/^;!knitout-(\d+)$/.exec(c[0].trimEnd());for(L?+L[1]>2&&I(`knitout-version`,`This file uses a newer version of knitout.`,`warn`):I(`missing-header`,`Start the file with the knitout version header.`),L&&++C;C<c.length&&c[C].startsWith(`;;`);++C){let e=/^;;([^:]+): (.*)$/.exec(c[C].trimEnd());if(!e){I(`invalid-header`,`A header needs a name and a value.`);continue}let[,n,r]=e;if(n===`Yarn-5`&&r===`draw thread`&&(m=!0),n===`Yarn-6`&&r===`waste yarn`&&(h=!0),n===`Machine`&&r!==t.knitoutMachine&&!(t.knitoutMachine===`SWGN2`&&[`SWG091N2`,`SWG-N2`].includes(r))&&I(`machine-header-mismatch`,`This program names a different machine.`),n===`Gauge`&&+r!==t.gauge&&I(`gauge-header-mismatch`,`The program and machine gauges differ.`),n===`Width`&&(!/^\d+$/.test(r)||+r<1||+r>t.needles)&&I(`needle-out-of-range`,`The declared bed width exceeds the available needles.`),n===`Position`&&(T=r),n.startsWith(`X-`)&&I(`unsupported-extension`,`This replay ignores the `+n+` header.`,`warn`),n===`Carriers`){let e=r.split(/[ \t,;]+/).filter(Boolean);F=new Set(e),p&&!/^1 +2 +3 +4 +5 +6$/.test(r)&&I(`target-carrier-layout`,`Kniterate requires carriers 1 through 6 in rail order.`),(!e.length||F.size!==e.length||e.some(e=>!a.has(e)))&&I(`invalid-carriers-header`,`The carrier layout must name distinct carriers on this machine.`)}}if(F||I(`missing-carriers-header`,`Declare the yarn carriers in the comment header.`),[`Keep`,`Center`,`Left`,`Right`].includes(T)||I(`invalid-header`,`Unknown bed placement.`),r===`cmu-seamless`&&i.some(e=>e.code===`machine-header-mismatch`)){for(let e of c)for(let t of e.split(`;`,1)[0].matchAll(/\b[fb]s?(-?\d+)\b/g)){let e=Number(t[1]);_=Math.min(_,e),v=Math.max(v,e)}return v-_+1>t.needles&&I(`needle-out-of-range`,`The complete garment spans ${v-_+1} positions on a ${t.needles}-needle bed.`),{diagnostics:i,passes:0,transfers:0,stitches:0,carriersUsed:[],preflightFailed:!0,needleRange:_<=v?[_,v]:null}}function R(e){if(e){let n=o.get(e);if(n)return n;let r=/^([fb])(s?)([+-]?\d+)$/.exec(e);if(r&&Number.isSafeInteger(+r[3])){let n=+r[3];if(T===`Keep`&&(n<1||n>t.needles)){I(`needle-out-of-range`,`Needle ${e} is outside this bed.`);return}if(r[2]&&(t.knitoutMachine===`Kniterate`||t.knitoutMachine===`NSSR112`)){I(`unsupported-needle`,`This machine has no sliders.`);return}_=Math.min(_,n),v=Math.max(v,n);let i=r[1]+r[2]+n,a=o.get(i)??{n,back:r[1]===`b`,slider:!!r[2],loops:0,lastStitch:0,tagLinks:0};return o.set(i,a),a}}I(`invalid-needle`,`Unknown needle ${e??`(missing)`}.`)}function z(e,t){let n=[];for(let r of e){let e=a.get(r);if(!e||F&&!F.has(r)||n.includes(e)){I(`invalid-carrier`,`Carrier ${r} must be declared once in this set.`);return}if(t&&e.state===`out`){I(`carrier-not-in`,`Bring carrier ${r} in before using its yarn.`);return}n.push(e)}return n}let B=e=>e.n+(e.back?y:0);function V(e,n,r,i=!1,a=``,o=!1){let s=o?A:k;(t.knitoutMachine!==`Kniterate`||!a||!s||a===s)&&e===E&&n===D&&(i||(n===`+`?r>O:r<O))||(b+=D===n?2:1,k=A=``),a&&o&&(A=a),a&&!o&&(k=a),E=e,D=n,O=r}function H(e,r,i){let a=r.length===1?r[0].name:void 0;e.tagLinks=m&&a===`5`&&i===`knit`?r[0].lastStitch&&r[0].anchor===e&&e.lastStitch===r[0].lastStitch?e.tagLinks+1:1:0,e.yarn=a,e.lastStitch=++S;for(let a of r){s.add(a.name);let r=a.anchor,o=r?Math.max(0,Math.abs(B(e)-B(r))/g-1):0;if(u.skippedWales=Math.max(u.skippedWales,o),o>5&&I(`float-too-long`,`Carrier ${a.name} leaves more than 5 stitches unanchored.`),n){let s=n.get(a.name)??{loops:0,floatM:0,starts:0};a.lastStitch||++s.starts,s.loops+=(i===`tuck`?1.2:i===`split`?1.1:1)+(r&&r.back!==e.back?.1:0),s.floatM+=o*g*.0254/t.gauge*1.05,n.set(a.name,s)}a.anchor=a.position=e,a.lastStitch=S}M=P=void 0}for(;C<c.length;++C){let e=c[C];if(e.startsWith(`; row `)){w=Number.parseInt(e.slice(6),10);continue}let n=e.indexOf(`;`),i=(n<0?e:e.slice(0,n)).trim();if(!i)continue;let[o,...s]=i.split(/[ \t]+/);if(o===`in`||o===`inhook`||o===`releasehook`||o===`out`||o===`outhook`){if(E=``,!s.length){I(`invalid-carrier`,`Name at least one carrier.`);continue}if(o.endsWith(`hook`)&&!t.hasInsertingHook){I(`unsupported-hook`,`This machine has no yarn inserting hook.`);continue}let e=z(s,!1);if(!e)continue;if(o===`in`||o===`inhook`){if(e.some(e=>e.state!==`out`)||o===`inhook`&&j.length){I(`carrier-already-in`,`This carrier or the inserting hook is already in use.`);continue}o===`inhook`&&(j=s);for(let t of e)t.state=o===`in`?`in`:`hooked`,t.anchor=t.position=void 0,t.attachedAt=t.guideAt=void 0,t.lastStitch=0;u.carriers=Math.max(u.carriers,[...a.values()].filter(e=>e.state!==`out`).length)}else if(o===`releasehook`){if(s.length!==j.length||!e.every(e=>j.includes(e.name)&&e.lastStitch)){I(`invalid-hook-release`,`Release the same yarns after they have formed a stitch.`);continue}j=[];for(let t of e)t.state=`in`}else{if(e.some(e=>e.state!==`in`||!e.lastStitch)){I(`invalid-yarn-out`,`The yarn must be in use and released from the hook before removal.`);continue}let t=e[e.length-1];M=t.anchor?.lastStitch===t.lastStitch?t.anchor:void 0,P=void 0;for(let t of e)t.state=`out`,t.anchor=t.position=void 0;[...a.values()].some(e=>e.state!==`out`&&e.lastStitch===t.lastStitch)&&(M=void 0)}continue}if(o===`rack`){if(s.length!==1||!On.test(s[0])||Math.abs(+s[0])>t.maxRack)I(`rack-out-of-range`,`Racking must stay within ${t.maxRack} pitches.`);else{let e=+s[0],t=e-Math.floor(e);if(p&&t===.25)e+=.25;else if(t!==0&&t!==(p?.5:.25)){I(`rack-resolution`,`This target cannot represent that rack fraction.`);continue}u.rack=Math.max(u.rack,Math.abs(e)),y!==e&&(y=e,E=``)}continue}if(o===`pause`){s.length&&I(`invalid-instruction`,`Put the operator instruction in a knitout comment.`),p?I(`unsupported-pause`,`The Kniterate converter discards this operator stop.`):P=M,E=``;continue}if(o===`stitch`){p&&(s.every(e=>/^[+-]?\d+$/.test(e))||I(`invalid-instruction`,`Kniterate stitch settings take integer arguments.`),I(`ignored-stitch`,`The Kniterate converter ignores stitch. Set x-stitch-number.`,`warn`)),(s.length!==2||!s.every(e=>On.test(e)))&&I(`invalid-instruction`,`Stitch needs two numeric settings.`),E=``;continue}if(o.startsWith(`x-`)){let e=En(o,s,t);e===`invalid`&&I(`invalid-extension`,`Invalid arguments for `+o+`.`),e===`unknown`&&I(`unsupported-extension`,`This target does not model `+o+`.`,`warn`),E=``;continue}let _=o===`xfer`||o===`split`,v=o===`knit`||o===`tuck`||o===`split`||o===`miss`;if(!v&&![`xfer`,`drop`,`amiss`].includes(o)){I(`unknown-instruction`,`Unknown operation ${o}.`);continue}let b=v?s[0]:`+`;if(b!==`+`&&b!==`-`){I(`invalid-direction`,`Use + or - for the carriage direction.`);continue}let S=+!!v;if(!v&&s.length!==(_?2:1)){I(`invalid-instruction`,`Check the arguments to ${o}.`);continue}let T=R(s[S]);if(!T)continue;let D=v?s.slice(S+(_?2:1)):[];if(p&&D.length>1){I(`target-carrier-set`,`Kniterate works with one carrier per pass.`);continue}if(p&&o===`miss`&&!D.length){I(`invalid-carrier`,`Kniterate needs a carrier for a miss.`);continue}let O=z(D,!0);if(O){for(let e of O){let t=B(T);if(e.attachedAt!==void 0){let n=Math.max(Math.abs(t-e.attachedAt),Math.abs(t-e.guideAt));u.guideTravel=Math.max(u.guideTravel,n),r===`outfitbox-seamless`&&n>g*6&&I(`unanchored-carrier-travel`,`Carrier ${e.name} travels ${n} needle pitches with attached yarn. The tube limit is ${g*6}.`)}e.guideAt=t,o!==`miss`&&(e.attachedAt=t)}if(_){let e=R(s[S+1]);if(!e)continue;if(T.back===e.back||B(T)!==B(e)){I(`unaligned-transfer`,`Transfer between aligned needles on opposite beds.`);continue}if(l&&!T.loops&&!O.length){++d.emptyTransfers,++x,V(T.back?`b-f`:`f-b`,T.back?`+`:`-`,B(T),!0);continue}if(!T.loops){I(`empty-transfer`,`There is no loop on the source needle.`);continue}if(T.loops+e.loops>2){I(`stack-overflow`,`This transfer would put more than two loops on one needle.`);continue}if(O.length&&T.slider){I(`invalid-needle`,`A slider cannot form a new loop.`);continue}++x;for(let t of a.values())O.includes(t)||(t.anchor===T&&(t.anchor=e),t.position===T&&(t.position=e));if(M===T&&(M=e),P===T&&(P=e),e.yarn=e.loops&&e.yarn!==T.yarn?void 0:T.yarn,e.tagLinks=T.tagLinks=0,e.isolatedTuck=T.isolatedTuck=!1,e.lastStitch=T.lastStitch,T.lastStitch=0,e.loops+=T.loops,T.loops=+!!O.length,u.stack=Math.max(u.stack,e.loops),O.length)V(`split `+D.join(` `),b,B(T)),H(T,O,`split`);else{let e=t.knitoutMachine.startsWith(`SWG`)?T.back:!T.back;V(T.back?`b-f`:`f-b`,e?`+`:`-`,B(T),!0)}}else if(o===`miss`){for(let e of O)e.position=T;O.length&&V(D.join(` `),b,B(T))}else if(o===`drop`||o===`knit`&&!O.length){let e=p&&h&&T.yarn===`6`&&a.get(`6`)?.state===`out`,t=p&&m&&T===M&&T.yarn===`5`&&T.tagLinks>=8,n=T.yarn&&a.get(T.yarn),r=l&&T.isolatedTuck&&n&&n.lastStitch>T.lastStitch,i=f&&C>=f.end-3&&C<f.end&&f.needles.has(s[S])&&T.yarn===f.carrier;l&&T.loops===0?++d.emptyDrops:i?++d.tagReleases:r&&++d.slackReleases,!(l&&T.loops===0)&&(T.loops!==1||P!==T&&!e&&!t&&!r&&!i)&&I(`unintended-drop`,`Only release the last loop after cutting and securing its tail.`),T.loops=0,M=P=void 0,V(`drop`,`+`,B(T))}else if(O.length){if(T.slider){I(`invalid-needle`,`A slider cannot form a stitch.`);continue}let e=f&&C>=f.start&&C<f.end-3&&f.needles.has(s[S])&&D.join(` `)===f.carrier;if(o===`knit`&&!T.loops&&!e){I(`knit-empty`,`This needle needs a cast-on or an increase first.`);continue}if(o===`tuck`&&T.loops>=2){I(`stack-overflow`,`This tuck would hold more than two loops.`);continue}if(e&&!T.loops&&++d.tagYarnOvers,T.isolatedTuck=!1,l&&o===`tuck`&&!T.loops){let e=O.length===1&&O[0].state===`hooked`&&!O[0].lastStitch,t=C+1;for(;t<c.length&&/^(?:rack |x-stitch-number )/.test(c[t]);)++t;T.isolatedTuck=e||(c[t]??``).startsWith(`xfer `+(T.back?`f`:`b`)+T.n+` `)}T.loops=o===`tuck`?T.loops+1:1,u.stack=Math.max(u.stack,T.loops),V(D.join(` `),b,B(T),!1,o,T.back),H(T,O,o)}}}return w=void 0,v-_+1>t.needles&&I(`needle-out-of-range`,`Needles ${_} through ${v} require ${v-_+1} positions on a ${t.needles}-needle bed.`),[...o.values()].some(e=>e.loops)&&I(`live-loops`,`The panel ends with loops still on the bed.`),[...a.values()].some(e=>e.state!==`out`)&&I(`carrier-left-in`,`Take all working yarns out at the end of the panel.`),{diagnostics:i,passes:b,transfers:x,stitches:S,peaks:u,...l?{wholeGarmentActions:d}:{},carriersUsed:t.carriers.filter(e=>s.has(e)),needleRange:_<=v?[_,v]:null}}let An=e=>e===`f`?`b`:`f`,Q=e=>e.face+e.n,jn=e=>({face:An(e.face),n:e.n}),Mn=(e,t)=>({face:e.face,n:e.n+t}),Nn=(e,t)=>e.n-t.n,Pn=[`f`,`b`];var Fn=class{machine;palette;lines=[];feeds=[];counts=/* @__PURE__ */ new Map;tabs=/* @__PURE__ */ new Map;rises=/* @__PURE__ */ new Map;depth=/* @__PURE__ */ new Map;course=0;rack=0;constructor(e,t){this.machine=e,this.palette=t}count(e){return this.depth.get(Q(e))??0}setRack(e){if(e!==this.rack){if(Math.abs(e)>this.machine.maxRack)throw Error(`This transfer needs rack ${e}. The machine allows ±${this.machine.maxRack}.`);this.lines.push(`rack `+e),this.rack=e}}release(e){e.hooked&&=(e.lastUse=this.lines.push(`releasehook `+e.name)-1,!1)}cut(e){if(e.lane!==void 0){this.release(e),this.lines[e.lastUse]+=`
outhook `+e.name;for(let t of e.parkingMisses)this.lines[t]=``;e.parkingMisses.length=0,e.lane=void 0,e.anchor=void 0,e.parked=void 0}}cutAll(){for(let e of this.feeds)this.cut(e)}tooFar(e,t){return e.anchor!==void 0&&(Math.abs(t-e.anchor.n)>12||Math.abs(t-e.lastNeedle)>12||Math.abs(t-e.parked)>12||this.course-e.course>6)}feed(e,t,n){let r=this.feeds.find(n=>n.color===t&&n.lane===e);if(r&&this.tooFar(r,n.n)&&this.cut(r),r??=this.feeds.find(e=>e.color===t&&e.lane===void 0),!r){let e=new Set(this.feeds.map(e=>e.name)),n=e.has(this.machine.carriers[t])?this.machine.carriers.slice(this.palette.length).find(t=>!e.has(t)):this.machine.carriers[t];if(n)r={name:n,color:t,lastNeedle:0,course:0,lastUse:0,parkingMisses:[]},this.feeds.push(r);else{if(r=this.feeds.filter(e=>e.color===t).sort((e,t)=>e.lastUse-t.lastUse)[0],!r)throw Error(`The design needs ${this.palette.length} yarn colours. This machine has ${this.machine.carriers.length} feeds.`);this.cut(r)}}if(r.lane===void 0){for(let e of this.feeds)this.release(e);this.lines.push(`inhook `+r.name),r.lane=e,r.hooked=!0}return r}stitch(e,t,n,r){let i=this.count(e);if(r===`knit`&&!i||r===`tuck`&&i>1)throw Error(`Cannot ${r} ${Q(e)} with ${i} loops.`);if(n.hooked&&n.parked===void 0&&t===`+`&&this.lines.push(`miss - f${e.n} ${n.name}`),e.face===`b`)for(let r of this.feeds){if(r===n||r.parked===void 0||Math.abs(r.parked-e.n)!==.5)continue;let i=t===`+`?-1:1,a=e.n+i;if((a<1||a>this.machine.needles)&&(a=e.n-i),this.tooFar(r,a)){this.cut(r);continue}let o=a<e.n?`-`:`+`;r.parkingMisses.push(this.lines.length),this.lines.push(`miss ${o} f${a} ${r.name}`),r.parked=a+(o===`+`?.5:-.5)}n.parked=e.n+(t===`+`?.5:-.5),n.lastUse=this.lines.push(`${r} ${t} ${Q(e)} ${n.name}`)-1,n.parkingMisses.length=0,n.lastNeedle=e.n,n.course=this.course,this.depth.set(Q(e),r===`knit`?1:i+1),n.anchor=e}plain(e,t,n,r,i=`knit`){let a=this.feed(r,n,e);this.stitch(e,t,a,i),this.release(a)}xfer(e,t){this.setRack(e.face===`f`?e.n-t.n:t.n-e.n);let n=this.count(e),r=n+this.count(t);if(!n||r>2)throw Error(`Transfer ${Q(e)} to ${Q(t)} would move ${n} loops onto ${r-n}.`);this.lines.push(`xfer ${Q(e)} ${Q(t)}`);for(let n of this.feeds)n.anchor&&Q(n.anchor)===Q(e)&&(n.anchor=t);this.depth.delete(Q(e)),this.depth.set(Q(t),r)}stack(e,t){if(e.face===t.face){let n=jn(e);this.xfer(e,n),this.xfer(n,t)}else this.xfer(e,t);this.setRack(0)}relocate(e){let t=e.filter(e=>e.from.n!==e.to.n).map(e=>({...e}));for(let{from:e,to:n}of t)if(e.face!==n.face||!Number.isSafeInteger(n.n-e.n)||(n.n-e.n)%2!=0)throw Error(`The move from ${Q(e)} to ${Q(n)} must preserve the two-needle spacing of this wall.`);for(;t.some(e=>e.from.n!==e.to.n);)for(let e of Pn){let n=t.filter(t=>t.from.face===e&&t.from.n!==t.to.n);for(let e of n)this.xfer(e.from,jn(e.from));for(let e of[-2,2])for(let t of n){if(Math.sign(t.to.n-t.from.n)!==Math.sign(e))continue;let n=Mn(t.from,e);this.xfer(jn(t.from),n),t.from=n}this.setRack(0)}}sweep(e,t,n,r=!0){if(!e.length)return;let i=e.filter(e=>e.op===`p`);for(let e of i)this.count(e)&&this.xfer(e,jn(e));let a=0;for(;a<e.length;){let i=e[a],o=a+1,s=e[o]?.col-i.col===-1?-1:1;for(;o<e.length&&e[o].color===i.color&&e[o].panel===i.panel&&e[o].row===i.row&&e[o].col===e[o-1].col+s;)++o;let c=this.feed(n,i.color,i);r&&this.lines.push(`; row `+i.row,`; fabric ${i.panel} ${i.row} ${i.col} ${s}`);for(let n=a;n<o;++n){let r=e[n],i=r.op===`p`?jn(r):r;this.stitch(i,t,c,r.op===`t`||!this.count(i)?`tuck`:`knit`)}if(r){this.lines.push(`; end fabric`);let t=this.counts.get(i.panel)??[];this.counts.set(i.panel,t);let n=t[i.row]??={stitches:0,lo:1/0,hi:-1/0,centre:!1};n.stitches+=o-a,n.lo=Math.min(n.lo,i.col,e[o-1].col),n.hi=Math.max(n.hi,i.col,e[o-1].col),n.centre||=e.slice(a,o).some(e=>e.centre)}this.release(c),a=o}for(let e of i)this.xfer(jn(e),e)}courseSide(e,t,n,r,i=!0){if(r.length===1){this.sweep(e,t,n,i);return}if(r.length>2||e.some(e=>e.op!==`k`))throw Error(`Course ${e[0].row+1} on the ${e[0].panel} needs ${r.length} colours in ${e.some(e=>e.op!==`k`)?`a textured stitch`:`one pass group`}. Tubular jacquard supports 2 colours in stockinette.`);this.lines.push(`; jacquard `+e[0].face);let a=[];for(let o of r){let r=-1;for(let s=0;s<e.length;){let c=e[s];if(c.color===o){let a=s+1;for(;a<e.length&&e[a].color===o;)++a;this.sweep(e.slice(s,a),t,n,i),r=a-1,s=a}else{if(s===0||s===e.length-1||s-r===6){let e=this.feed(n,o,c);this.stitch(jn(c),t,e,`tuck`),this.release(e),a.push(c),r=s}++s}}}for(let e of a)this.xfer(jn(e),e);this.lines.push(`; end jacquard`)}cast(e,t){this.lines.push(`; open circular cast-on`,`x-stitch-number 101`);for(let n of[0,1]){let r=e.filter((e,t)=>t%2===n);for(let e of Pn){let n=r.filter(t=>t.face===e);if(!n.length)continue;let i=this.feed(t,n[0].color,n[0]);for(let t of n)this.stitch(t,e===`f`?`+`:`-`,i,`tuck`);this.release(i)}}this.lines.push(`x-stitch-number 102`)}weltAnchors(e,t){let n=[];for(let r of Pn){let i=e.filter(e=>e.face===r),a=r===`f`?`+`:`-`;if(!i.length)continue;let o=this.feed(t,i[0].color,i[0]);for(let e of i)if(this.stitch(e,a,o,`knit`),e.n%4==+(r===`f`)){let t=Mn(e,r===`f`?1:-1);this.stitch(t,a,o,`tuck`),n.push({from:t,to:e})}this.release(o)}return n}closeWelt(e){for(let t of Pn){let n=e.filter(e=>e.from.face===t);for(let e of n)this.xfer(e.from,jn(e.to));for(let e of n)this.xfer(jn(e.to),e.to)}this.setRack(0)}bind(e,t,n,r){if(!e.length)return;this.lines.push(`; chain bind-off`);let i=(e,t)=>t.n>=e.n?`+`:`-`,a=e[0];this.plain(a,i(a,e[1]??a),t,n);for(let r of e.slice(1)){let e=i(a,r);this.count(r)===2&&this.plain(r,e,t,n),this.stack(a,r),this.plain(r,e,t,n),a=r}if(r)this.count(r)===2&&this.plain(r,i(a,r),t,n),this.stack(a,r);else{let e=this.feeds.find(e=>e.lane===n&&e.color===t);this.cut(e),this.lines.push(`pause ; Pull the cut tail through the last loop on ${Q(a)}.`,`drop `+Q(a)),this.depth.delete(Q(a))}}text(){return this.cutAll(),[`;!knitout-2`,`;;Machine: `+this.machine.knitoutMachine,`;;Gauge: `+this.machine.gauge,`;;Carriers: `+this.machine.carriers.join(` `),`;;Position: Keep`,...this.feeds.map(e=>`;;Yarn-${e.name}: yarn ${this.palette[e.color]}`),`; OutfitBox half-gauge tubes`,`x-presser-mode auto`,...this.lines.filter(Boolean),``].join(`
`)}};function In(e,t){let n=e.charts.find(e=>e.panel===t),r=e.schematics.find(e=>e.id===t);if(!n||!r||!n.rows.length)throw Error(`The draft needs 1 complete ${t} chart and schematic.`);let i=H(t,e.design,e.yarn),a=st(r,i),o={...n,trimStitch:n.trimStitch??i.trim,trimGauge:n.trimGauge??{rows:a.trimRows,stitchesPer10cm:i.trimSpc*10,rowsPer10cm:i.trimRpc*10}};if(a.rows!==o.rows.length)throw Error(`The ${t} has ${o.rows.length} courses. Its schematic specifies ${a.rows}.`);return{chart:o,slots:t===`front`||t===`back`?o.width:Math.ceil(o.width/2),underarm:a.underarmRow,shoulder:r.marks.shoulder===void 0?a.rows:a.rowAt(r.marks.shoulder),trim:a.trimRows}}function Ln(e,t,n){let r=[e,t,n],i=Math.max(...r.map(e=>e.underarm)),a=[0,0,0],o=0;for(let e=0;e<i;++e){let t=r.map((t,n)=>{let r=e-i+t.underarm;if(r<0)return 0;let[o,s]=t.chart.rows[r].spans[0],c=n===0?s-o:Math.ceil((s-o)/2),l=Math.max(a[n],c);return a[n]=c,l});o=Math.max(o,t[0]+2*Math.max(t[1],t[2]))}return o+(o+e.slots)%2}let $=(e,t)=>e.filter(e=>e.face===t).sort(Nn),Rn=e=>[...$(e,`f`),...$(e,`b`).reverse()],zn=e=>e.panel+`/`+e.col;function Bn(e,t,n,r=!1){let{chart:i}=e,{panel:a,width:o}=i,s=i.rows[t],c=a===`front`||a===`back`,l=r&&t>=e.shoulder?i.rows[Math.max(e.underarm-1,e.shoulder-1)]:s,u=[],d=Math.ceil(o/2);for(let e=l.spans[0][0];e<l.spans.at(-1)[1];++e){let i=s.ops[e];if(!i&&!r)continue;let l,f;c?(l=a===`front`?`f`:`b`,f=l===`f`?e:o-1-e):a===`sleeve-right`?(l=e<d?`b`:`f`,f=e<d?d-1-e:e-d):(l=e<d?`f`:`b`,f=e<d?e:o-1-e),u.push({panel:a,row:t,col:e,color:s.colors[e]??0,centre:e===Math.floor(o/2),op:i??`k`,held:!i,face:l,n:2*(n+f)+(l===`f`?1:2)})}return u}function Vn(e,t,n,r,i=!0){let a=n?t:[...t].reverse(),o=[...new Set(t.map(e=>e.color))].sort((e,t)=>e-t);for(let t=0;t<a.length;){let s=t+1;for(;s<a.length&&a[s].face===a[t].face;)++s;let c=a.slice(t,s),l=c.length>1?c[1].n>c[0].n:c[0].face===`f`===n;e.courseSide(c,l?`+`:`-`,r,o,i),t=s}}function Hn(e,t,n){e.count(t)===2&&e.plain(t,`+`,t.color,n)}function Un(e,t,n,r){Hn(e,t,r),Hn(e,n,r),e.stack(t,n)}function Wn(e,t,n,r){let i=new Map(n.map(e=>[zn(e),e])),a=[];for(let n of Pn){let o=$(t,n),s=o.filter(e=>i.has(zn(e)));if(!s.length&&o.length)throw Error(`The ${o[0].panel} loses all ${o.length} wales on one bed.`);for(let t of[-1,1]){let n=t<0?s:[...s].reverse();if(!n.length)continue;let i=o.filter(e=>(e.n-n[0].n)*t>0).sort((e,n)=>t*(n.n-e.n));if(i.length>2||i.length>n.length)e.bind(i,n[0].color,r,n[0]);else for(let t=0;t<i.length;++t)Un(e,i[t],n[t],r)}for(let e of s)a.push({from:e,to:i.get(zn(e))})}e.relocate(a);for(let t of n)!t.held&&t.op===`t`&&Hn(e,t,r);if(t.length)for(let t of Pn){let r=$(n,t);for(let t of[0,r.length-1]){let n=r[t];if(!n||e.count(n))continue;let i=r[t===0?1:t-1];i&&e.count(i)&&e.stack(i,n)}}}let Gn=(e,t,n)=>({pieces:e,origin:t,lane:n,live:[],kept:[]}),Kn=(e,t,n=!1)=>e.pieces.flatMap(r=>Bn(r,t,e.origin,n));function qn(e,t,n,r){let i=Rn(t).map(e=>({...e,op:`k`}));e.lines.push(`; inside of folded welt`);let a=e.weltAnchors(i,r);for(let t=1;t<n;++t)++e.course,Vn(e,i,!0,r,!1);return a}function Jn(e,t,n){let r=Kn(t,n),i=t.pieces[0],a=Rn(r);n?Wn(e,t.live,r,t.lane+`-edge`):(e.cast(a,t.lane),i.chart.trimStitch===`tubular`&&(t.kept=qn(e,r,i.trim,t.lane))),Vn(e,a,!0,t.lane),n+1===i.trim&&t.kept.length&&(e.closeWelt(t.kept),t.kept=[]),t.live=r}function Yn(e,t,n,r){let i=$(t.live,n.face),a=r<0?i.at(-1):i[0],o=n.n+r*2-a.n;if(o){e.relocate(i.map(e=>({from:e,to:Mn(e,o)})));for(let e of i)e.n+=o}return a}function Xn(e,t,n,r,i){let a=Yn(e,t,n,r);Un(e,a,n,i),t.live=t.live.filter(e=>e!==a)}function Zn(e,t,n,r,i){e.lines.push(`; graft both raglan underarms`);let a=new Set(r.map(zn));for(let[r,o]of n.entries()){let n=r===0?-1:1,s=new Set(i[r].map(zn)),c=Pn.map(e=>{let r=$(t.live,e);return n>0&&r.reverse(),{section:r,count:Math.min($(o.live,e).filter(e=>!s.has(zn(e))).length,r.findIndex(e=>a.has(zn(e))))}});for(let r=0;r<Math.max(...c.map(e=>e.count));++r)for(let{section:i,count:a}of c){if(r>=a)continue;let s=i[r],c=n<0?`+`:`-`;r&&(Un(e,i[r-1],s,o.lane),e.plain(s,c,s.color,o.lane)),Xn(e,o,s,n,o.lane),e.plain(s,c,s.color,o.lane),t.live=t.live.filter(e=>e!==s)}for(let{section:t,count:n}of c)n&&Un(e,t[n-1],t[n],o.lane)}}function Qn(e,t,n){for(let r of Pn){let i=$(e,r),a=$(t,r),o=n<0?i.at(-1):i[0],s=(n<0?a[0]:a.at(-1)).n+n*2-o.n;for(let e of i)e.n+=s}}function $n(e,t,n,r){let i=Rn(t),a=i.findIndex(e=>e.held);if(a<0){Vn(e,i,!0,r);return}let o=a;for(;o+1<i.length&&i[o+1].held;)++o;let s=[...i.slice(o+1),...i.slice(0,a)];if(s.some(e=>e.held))throw Error(`This raglan course has 2 disconnected neckline openings.`);let c=n%2==0;Vn(e,s,c,r);let l=i[c?a:o];e.count(l)===1&&e.plain(l,c?`+`:`-`,s.at(c?-1:0).color,r,`tuck`)}function er(e,t){return Math.round(e.finished.find(e=>e.key===`backNeckDepth`).cm*t.chart.rowsPer10cm/10)}function tr(e,t,n){let r=t.pieces[0],i=er(n,r),a=t.lane,o=n.charts.find(e=>e.panel===`back`),s=o.rows.at(-1).spans[0],c=n.finished.find(e=>e.key===`neckWidth`),l=(s[1]-s[0])*10/o.stitchesPer10cm+t.live.length*10/r.chart.stitchesPer10cm-c.cm;if(l>c.tolCm){let n=Math.round(l*r.chart.stitchesPer10cm/10);if(n<=2)for(let i=0;i<n;++i){let n=$(t.live,Pn[i]);if(r.chart.panel===`sleeve-left`&&n.reverse(),n.length<2)break;Un(e,n[0],n[1],a),t.live=t.live.filter(e=>e!==n[0])}}let u=t.live;e.tabs.set(r.chart.panel,u.filter(t=>e.count(t)>0).length),e.rises.set(r.chart.panel,i);let d=[...u].sort((e,t)=>e.col-t.col);for(let t=0;t<i;++t){++e.course;let n=Math.min(Math.floor((u.length-2)/2),Math.floor(t*u.length/(2*i))),o=r.chart.rows[r.chart.rows.length-4+t%4],s=d.slice(n,d.length-n).map(e=>({...e,op:o.ops[e.col]??e.op}));for(let t of s)t.op===`t`&&Hn(e,t,a);e.lines.push(`; shoulder-rise ${u[0].panel} ${t}`),Vn(e,s,t%2==0,a,!1);let c=d[t%2?n-1:d.length-n],l=s[t%2?0:s.length-1];c&&e.count(c)===1&&e.plain(c,c.n>l.n?`+`:`-`,l.color,a,`tuck`)}}function nr(e,t,n){let r=Kn(n,0),i=t;for(;;){++e.course;let t=[],a=[];for(let n of Pn){let o=$(i,n),s=$(r,n);if(o.length<2||s.length<Math.ceil(o.length/2))throw Error(`This neck has ${o.length} wales on one bed. Its band calls for ${s.length}, outside the two-loop transfer limit.`);let c=Math.min(s.length,2*o.length-1),l=Math.floor((s.length-c)/2),u=s.slice(l,l+c);t.push(...o.map((e,t)=>({from:e,to:u[Math.round(t*(u.length-1)/(o.length-1))]})));for(let t of o)Hn(e,t,`neck-pickup`);a.push(...u)}if(e.relocate(t),Vn(e,Rn(a).map(e=>({...e,op:`k`})),!0,n.lane,!1),a.length===r.length)break;i=a}n.pieces[0].chart.trimStitch===`tubular`&&(n.kept=qn(e,r,n.pieces[0].trim,n.lane));for(let t=0;t<n.pieces[0].chart.rows.length;++t)++e.course,Vn(e,Rn(Kn(n,t)),!0,n.lane);n.kept.length&&e.closeWelt(n.kept),e.bind(Rn(r),r[0].color,n.lane)}function rr(e,t,n,r,i){let a=n.pieces[0],o=a.chart.rows.length-a.underarm;for(let t=0;t<o;++t){++e.course;let i=Kn(n,a.underarm+t,!0),o=r.map(e=>Kn(e,e.pieces[0].underarm+t));t||Zn(e,n,r,i,o),Wn(e,n.live,i,`body-edge`);for(let[t,n]of r.entries())Qn(o[t],i,t?1:-1),Wn(e,n.live,o[t],n.lane+`-edge`),n.live=o[t];n.live=i,$n(e,[...i,...r.flatMap(e=>e.live)],t,`yoke`)}for(let n of r)tr(e,n,t);e.cutAll(),nr(e,[...n.live,...r.flatMap(e=>e.live)],i)}function ir(e,t,n,r){let i=n.chart.rows[r];for(let[a,[o,s]]of i.spans.entries()){let i=t.filter(e=>e.panel===n.chart.panel&&e.col>=o&&e.col<s).sort(Nn),c=r%2==0,l=n.chart.panel+`-`+a,u=c?`+`:`-`;c||i.reverse(),e.courseSide(i,u,l,[...new Set(i.map(e=>e.color))].sort((e,t)=>e-t));let d=i.at(-1),f=t.find(e=>e.face===d.face&&e.held&&e.n===d.n+(c?2:-2));f&&e.count(f)===1&&e.plain(f,u,d.color,l,`tuck`)}}function ar(e,t,n){let r=t.pieces[0],i=r.shoulder-r.underarm,a=n?.map(e=>Pn.map(t=>$(e.live,t).length));for(let o=r.underarm;o<r.chart.rows.length;++o){++e.course;let s=Kn(t,o,!0);Wn(e,t.live,s,`body-edge`),n&&a&&o<r.shoulder&&n.forEach((t,n)=>Pn.forEach((c,l)=>{let u=n?1:-1,d=$(s,c),f=u<0?d[0]:d.at(-1),p=a[n][l]-Math.round(a[n][l]*(o-r.underarm+1)/i);for(;$(t.live,c).length>p;)Xn(e,t,f,u,t.lane);f.op===`t`&&Hn(e,f,t.lane)}));for(let n of t.pieces)ir(e,s,n,o);t.live=s}e.cutAll()}function or(e,t){let n=$(t.live,`f`),r=$(t.live,`b`),[[,i],[a]]=t.pieces.find(e=>e.chart.panel===`front`).chart.rows.at(-1).spans,o=[];for(let t of[-1,1]){let o=n.filter(e=>t<0?e.col<i:e.col>=a);t>0&&o.reverse();for(let t of o){let n=r.find(e=>e.n===t.n+1);if(!n)throw Error(`The shoulder is missing its back loop at needle ${t.n+1}.`);Hn(e,t,`shoulder`),Hn(e,n,`shoulder`)}for(let t of o)e.stack(r.find(e=>e.n===t.n+1),t);o.length&&e.bind(o,o[0].color,`shoulder`)}for(let t of[...n,...r])e.count(t)&&o.push(t);return o}function sr(e,t,n,r,i){let a=[n,...r],o=Math.max(...a.map(e=>e.pieces[0].underarm));for(let t=0;t<o;++t){++e.course;for(let n of a){let r=t-o+n.pieces[0].underarm;r>=0&&Jn(e,n,r)}}e.cutAll(),e.lines.push(`; join sleeves to body`),r.forEach((t,r)=>{let i=r?1:-1,a=[];for(let e of Pn){let r=$(t.live,e),o=$(n.live,e),s=(i<0?o[0].n-r.at(-1).n:o.at(-1).n-r[0].n)+2*i;a.push(...r.map(e=>({from:e,to:Mn(e,s)})))}e.relocate(a);for(let e of a)e.from.n=e.to.n}),t.design.shoulder===`raglan`?rr(e,t,n,r,i):(ar(e,n,r),nr(e,or(e,n),i))}function cr(e,t,n){let r=n.pieces[0],i=n.pieces.length===2;for(let t=0;t<r.underarm;++t)++e.course,Jn(e,n,t);if(e.cutAll(),i){if(ar(e,n),t.design.shoulder!==`raglan`)n.live=or(e,n);else{for(let t of Pn)e.bind($(n.live,t),n.live[0].color,`finish`);return}}else if(r.underarm<r.chart.rows.length){for(let t=r.underarm;t<r.chart.rows.length;++t){++e.course;let r=Kn(n,t);Wn(e,n.live,r,`cap-edge`),Vn(e,r.sort((e,t)=>e.col-t.col),t%2==0,`cap`),n.live=r}t.design.shoulder===`raglan`&&tr(e,n,t),e.bind([...n.live].sort((e,t)=>e.col-t.col),n.live[0].color,`finish`);return}e.bind(Rn(n.live),n.live[0].color,`finish`)}function lr(e,t,n){function r(e){let r=t.find(t=>t.chart.panel===e),i=n.flatMap(t=>t.counts.get(e)??[]);if(i.length!==r.chart.rows.length)throw Error(`The ${e} has ${i.length} worked courses. Its chart needs ${r.chart.rows.length}.`);let a=r.chart.trimGauge,o=r.chart.stitchesPer10cm,s=r.chart.rowsPer10cm,c=e=>10*Math.min(e,r.trim)/(a?.rowsPer10cm??s)+10*Math.max(0,e-r.trim)/s,l=i[Math.min(i.length-1,Math.max(0,r.shoulder-1))];return{rows:i,shoulder:(l.hi-l.lo+1)*10/o,total:c(i.length),lower:c(r.underarm),sg:o,rg:s,hem:10*i[0].stitches/(a?.stitchesPer10cm??o),chest:10*i[r.underarm-1].stitches/o,neckDrop:(i.length-i.filter(e=>e.centre).length)*10/s}}let i=r(`back`),a=r(`front`),o=r(`sleeve-left`),s=r(t.at(-1).chart.panel),c=a.rows.at(-1),l=e.design.shoulder===`raglan`,u=n.reduce((e,t)=>e+(t.rises.get(`sleeve-left`)??0),0)*10/o.rg,d=n.reduce((e,t)=>e+(t.tabs.get(`sleeve-left`)??0)+(t.tabs.get(`sleeve-right`)??0),0),f=l?10*i.rows.at(-1).stitches/i.sg+5*d/o.sg:10*(c.hi-c.lo+1-c.stitches)/a.sg,p=e.finished.find(e=>e.key===`acrossShoulder`),m=l?f:i.shoulder,h=o.total+u+(m-(p.bodyCm??m))/2;return{chest:i.chest+a.chest,hem:i.hem+a.hem,bodyLength:a.total+u,armholeDepth:a.total+u-a.lower,...l?{}:{acrossShoulder:m},sleeveLength:h,upperArm:o.chest,cuff:o.hem,neckWidth:f,frontNeckDepth:a.neckDrop+u,backNeckDepth:i.neckDrop+u,neckbandHeight:s.total}}function ur(e){let t=e.gauge/2;return[3,5,7,12,15].reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e)}let dr=e=>e instanceof Error?e.message:String(e);function fr(e,t){if(e.design.assembly)return{ok:!1,reason:`Custom edge joins use flat pieces. Choose panel construction to retain the linking plan.`};if(e.design.panelSeams?.front!==void 0||e.design.panelSeams?.back!==void 0)return{ok:!1,reason:`This design has a linked body seam. Use panel construction to knit the separate pieces.`};let n=ur(t);if(e.yarn.machineGauge!==n)return{ok:!1,reason:`Draft this ${t.gauge}G tube on ${n}G yarn. This chart uses ${e.yarn.machineGauge}G yarn.`};try{let{design:i}=e,a=Math.floor(t.needles/2),o=[`front`,`back`,`sleeve-right`,`sleeve-left`,i.neckline===`mock`||i.neckline===`turtle`?`collar`:`neckband`].map(t=>In(e,t)),[s,c,l,u,d]=o,f=Math.max(s.slots,c.slots),p=2*Ln(s,l,u),m=2*Math.max(f,l.slots,u.slots,d.slots);if(m>t.needles)return{ok:!1,reason:`The widest separate tube needs ${m} needles. The three tubes together need ${p}. This bed has ${t.needles}.`};if(t.gauge!==15||!t.hasInsertingHook||t.knitoutMachine!==`SWGN2`)return{ok:!1,reason:`The three tubes need ${p} needles together or ${m} separately on this ${t.needles}-needle bed. This construction requires the 15G Shima inserting hook and take-down.`};let h=e.diagnostics.find(e=>e.level===`error`);if(h)return{ok:!1,reason:`The ${n}G draft failed its fit check. ${h.message}`};let g=e=>Math.floor((a-e)/2);function r(n,r){let a=[],h=[],_=[],v=r?[{level:`info`,code:`separate-tubes`,message:r}]:[],y=0;function b(e,n){let r=new Fn(t,i.palette);n(r);let o=r.text(),s=/* @__PURE__ */ new Map,c=kn(o,t,s,`outfitbox-seamless`),l=c.diagnostics.find(e=>e.level===`error`);if(l)throw Error(l.message);v.push(...c.diagnostics);let{stitches:u,passes:d,transfers:f,carriersUsed:p,needleRange:m}=c;m&&(y=Math.max(y,m[1]-m[0]+1)),h.push({panel:e,knitout:o,stitches:u,passes:d,transfers:f,carriersUsed:p}),_.push(s),a.push(r)}if(n===`whole-garment`){let t=g(p/2);b(`front`,n=>sr(n,e,Gn([s,c],t+(p/2-f)/2,`body`),[Gn([l],t,`left`),Gn([u],t+p/2-u.slots,`right`)],Gn([d],g(d.slots),`collar`)))}else for(let t of[[s,c],[l],[u],[d]]){let n=t[0];b(n.chart.panel,r=>cr(r,e,Gn(t,g(n.slots),n.chart.panel)))}let x=lr(e,o,a);for(let t of e.finished){let e=x[t.key];if(e!==void 0&&Math.abs(e-t.cm)>t.tolCm+1e-8)throw Error(`The worked ${t.label.toLowerCase()} measures ${e.toFixed(2)} cm. The draft requires ${t.cm} ± ${t.tolCm} cm.`)}let S=e.schematics.find(e=>e.id===`sleeve-left`),C=S.profile.filter(e=>e.y>=S.marks.underarm),w=C.at(-1).spans[0],T=(i.shoulder===`raglan`?0:w[1]-w[0])+2*C.slice(1).reduce((e,t,n)=>e+Math.hypot(t.y-C[n].y,t.spans[0][0]-C[n].spans[0][0]),0),E=e.schematics.find(e=>e.id===d.chart.panel).marks.opening;return{ok:!0,construction:n,machine:t,programs:h,usage:_,diagnostics:v,finishingMinutes:6+_.reduce((e,t)=>e+[...t.values()].reduce((e,t)=>e+t.starts,0),0)*.25+(n===`tubes`?4.5+(2*T+E)/18:0),carrierColors:a.map(e=>Object.fromEntries(e.feeds.map(e=>[e.name,e.color]))),fitCm:x,bed:{whole:p,separate:m,used:y}}}let _=i.shoulder===`set-in`?`The set-in cap needs its drafted curve. Knit 4 tubes and link the two armholes and neck.`:p>t.needles?`The three tubes need ${p} needles together. The bed has ${t.needles}.`:void 0;if(!_)try{return r(`whole-garment`)}catch(e){_=dr(e)}return r(`tubes`,_)}catch(e){return{ok:!1,reason:dr(e)}}}function pr(e,t,n){let r=j(n.machineId);if(!r)throw Error(`Unknown production machine.`);return Cn(e,t,r,n.construction===`seamless`||n.halfGauge?ur(r):r.gauge)}function mr(e,t,n){if(n&&n.index>1)return n.leadingJoinCm;let r=e.schematics.find(e=>e.id===t.panel),i=n?e.charts.find(e=>e.panel===t.panel)??t:t,a=r?.widthCm??i.width*10/i.stitchesPer10cm,o=r?.heightCm??i.rows.length*10/i.rowsPer10cm;return t.panel===`front`||t.panel===`back`?o+T.shoulderWidthFraction*a:t.panel.startsWith(`sleeve`)?o+T.sleeveCapWidthFraction*a:a+o}function hr(e,t){return e.loops*t+e.floatM+e.starts*T.tailMetres}function gr(e,t,n,r,i){let a=e.design.palette.map(()=>0),o=/* @__PURE__ */ new Map,s=0,c=0,l=0;for(let t of n){if(!t.program.stitches)continue;let n=t.quantity;for(let[r,i]of t.usage){let s=hr(i,e.yarn.loopLengthM)*e.yarn.gramsPerMeter*n,c=t.colors.get(r);c===void 0?o.set(r,(o.get(r)??0)+s):a[c]+=s}s+=t.schedule.minutes*n,l+=t.schedule.passes*n,c+=n}return{yarnGrams:a.map((t,n)=>({color:n,hex:e.design.palette[n],grams:O(t)})),auxiliaryYarnGrams:[...o].map(([e,n])=>({carrier:e,grams:O(n),role:t.knitoutMachine===`Kniterate`?e===`6`?`roller and linking waste`:`draw thread and tags`:`linking waste`})),totalYarnGrams:O([...a,...o.values()].reduce((e,t)=>e+t,0)),machineMinutes:O(s),passes:l,loads:c,seamCm:r,finishingMinutes:i}}function _r(e,t,n,r){let i=w[r],a=O(e.yarnGrams.reduce((e,t)=>e+t.grams,0)*i.yarnUsdPerKg(t)/1e3),o=O(e.auxiliaryYarnGrams.reduce((e,t)=>e+t.grams,0)*i.wasteUsdPerKg/1e3),s=O(e.machineMinutes*i.machineUsdPerMinute(n)),c=O(e.finishingMinutes===void 0?e.loads?i.finishingMinutes+e.loads*i.setupMinutesPerLoad+e.seamCm/i.seamCmPerMinute:0:e.finishingMinutes*i.finishingMinutes/w.sample.finishingMinutes),l=O(c*i.laborUsdPerHour/60),u=O(a+o+s+l),d=O(u/(1-i.margin));return{...e,rate:r,linkingMinutes:c,cost:{garment:a,waste:o,yarn:O(a+o),machine:s,linking:l,total:u},price:d,margin:O(d-u)}}function vr(e,t){let n=new Set(t.flat()),r=N(e),i=Math.min(...n),a=Math.max(...n),o=Math.max(1,Math.min(i,e.needles-E.minWidth+1)),s=Math.min(e.needles,Math.max(a,o+E.minWidth-1)),c=[];for(let e=o;e<=s;++e)(n.has(e)||e<i||e>a||e===o||e===s||e-c[c.length-1]>=r*6)&&c.push(e);let l=[...c].reverse(),u=E,d=[`; roller leader`,`x-roller-advance `+u.leaderRoller,`x-stitch-number `+u.leaderStitch,`x-speed-number `+u.knitSpeed,`in 6`];for(let e of c)d.push(`tuck + f`+e+` 6`);for(let e of l)d.push(`tuck - b`+e+` 6`);for(let e=0;e<E.interlock;++e){let t=e%2==0;for(let n=0;n<c.length;++n){let r=t?n:c.length-n-1;d.push(`knit `+(t?`+ `:`- `)+((r+e)%2?`b`:`f`)+c[r]+` 6`)}}for(let e of c)d.push(`xfer b`+e+` f`+e);for(let e of c)d.push(`knit + f`+e+` 6`);d.push(`out 6`);for(let e of c)n.has(e)||d.push(`drop f`+e);d.push(`; separating draw thread`);for(let e of t){let t=e[e.length-1];d.push(`in 5`,`miss + f`+t+` 5`);for(let t=e.length-1;t>=0;--t)d.push(`knit - f`+e[t]+` 5`);d.push(`out 5`)}return d.push(`x-roller-advance `+u.garmentRoller,`x-speed-number `+u.knitSpeed,`x-stitch-number `+u.garmentStitch),d}function yr(e,t){return new Map(t.map((t,n)=>[e.carriers[n],n]))}let br=(e,t)=>(e.width-1)*t+1+(e.trimStitch===`tubular`?t-1:0),xr=e=>e.panel+(e.part?`-part-`+e.part.index:``);function Sr(e,t,n,r,i){let a=N(t),o=t.knitoutMachine===`Kniterate`,s=t.carriers.slice(0,o?4:-1),c=e.map(e=>({...e,colors:yr(t,n),quantity:e.chart.quantity})),l=c.map(i);function u(e){let[r]=e.pieces,i=1+Math.floor((t.needles-e.width)/2),c=0,l=/* @__PURE__ */ new Map,u=[],d=[],f=e.pieces.map(({chart:e,program:r})=>{let f=br(e,a),p=1+Math.floor((t.needles-f)/2),m=i;i+=f+2,d.push({panel:e.panel,start:m,width:f});let[h,g]=e.rows[0].spans[0];u.push(Array.from({length:g-h},(e,t)=>m+(h+t)*a));let _=/* @__PURE__ */ new Map;for(let e of r.carriersUsed){let r=t.carriers.indexOf(e);if(r<n.length){let t=s[c++];_.set(e,t),l.set(t,r)}}let v=o?`; alternating tuck cast-on`:`x-presser-mode auto`,y=r.knitout.indexOf(v);return r.knitout.slice(y<0?r.knitout.indexOf(`; alternating tuck cast-on`):y).replace(/\b([fb]s?)(\d+)\b/g,(e,t,n)=>t+(+n+m-p)).replace(/^(in(?:hook)?|out(?:hook)?|releasehook|knit [+-] [fb]\d+|tuck [+-] [fb]\d+|miss [+-] [fb]\d+|split [+-] [fb]\d+ [fb]\d+) (\d+)$/gm,(e,t,n)=>t+` `+(_.get(n)??n)).trimEnd().split(/\n(?=; row \d+\n(?!; shape))/)}),p=e.pieces.map(e=>xr(e.program)),m=r.program.knitout.split(`
`).slice(0,5);for(let[e,t]of l)m.push(`;;Yarn-`+e+`: yarn `+n[t]);o?m.push(`;;Yarn-5: draw thread`,`;;Yarn-6: waste yarn`,...vr(t,u)):m.push(`;;Yarn-`+t.carriers.at(-1)+`: linking waste`),m.push(`; bed load: `+p.join(` + `));for(let e=0;e<Math.max(...f.map(e=>e.length));e+=2)for(let t of f)m.push(...t.slice(e,e+2));let h=m.join(`
`),g=(o?Dn(h.split(`
`)).join(`
`):h)+`
`,_=/* @__PURE__ */ new Map,v=kn(g,t,_);if(v.diagnostics.some(e=>e.level===`error`))return;let{passes:y,transfers:b,stitches:x,carriersUsed:S}=v;return{program:{panel:r.program.panel,load:p,placements:d,knitout:g,passes:y,transfers:b,stitches:x,carriersUsed:S},usage:_,colors:l,quantity:1}}let d=[];for(let r=0;r<c.length;++r)for(let o=r+1;o<c.length;++o){let c=[e[r],e[o]];if(c.some(e=>e.chart.quantity!==1||e.chart.rows[0].spans.length!==1))continue;let f=c.map(e=>e.chart.panel),p=f.every(e=>e.startsWith(`sleeve`)),m=f.includes(`back`)&&f.includes(`front`),h=f.some(e=>e===`neckband`||e===`collar`);if(!p&&!m&&!h)continue;let g=c.reduce((e,t)=>e+br(t.chart,a),2),_=c.reduce((e,r)=>e+r.program.carriersUsed.filter(e=>t.carriers.indexOf(e)<n.length).length,0);if(g>t.needles||_>s.length)continue;let v=u({width:g,pieces:c});if(v){let e=i(v)-l[r]-l[o];Number.isFinite(e)&&d.push({a:r,b:o,load:v,extra:e})}}let f=/* @__PURE__ */ new Set,p=[];for(let e of d.sort((e,t)=>e.extra-t.extra))p.length&&e.extra>=0||f.has(e.a)||f.has(e.b)||(f.add(e.a),f.add(e.b),p.push(e.load));return p.length||r.push({level:`info`,code:`separate-loads`,message:`No compatible pair fits the available bed and yarn feeds.`}),[...p,...c.filter((e,t)=>!f.has(t))]}let Cr=e=>e.timing??D[e.knitoutMachine===`Kniterate`?`kniterate`:`shima`];function wr(e,t){let n=Cr(t),r=0,i=0,a=0;for(let o of e.split(`
`))if(o.startsWith(`FRNT:`))r=o.indexOf(`\\`)-o.indexOf(`/`)-1;else if(o.startsWith(`>> `)||o.startsWith(`<< `)){let[,e,s,c]=o.split(` `),l=r-(s===`0`?0:2);if(!(l>0)||!(+c>0))throw Error(`Invalid carriage stops or speed in KCode.`);let u=Math.min(+c,e.split(`-`).includes(`Tr`)?n.transferMmS:n.knitMmS);i+=l*25.4/t.gauge/u+n.turnaroundS,++a}if(!a)throw Error(`The native file has no carriage passes.`);return{source:`kc`,minutes:i/60,passes:a}}function Tr(e,t,n){let r=[],i={},a=``,o=0,s=0,c=`foundation`,l=``,u=``,d=t.knitoutMachine===`Kniterate`;for(let i of e.split(`
`)){if(!i)continue;if(i.startsWith(`;`)){i.startsWith(`; row `)?c=n?.rows[+i.slice(6)]?.role??`course`:i===`; shape`?c=`shaping`:i.includes(`bind-off`)||i.includes(`linking edge`)?c=`finishing`:i===`; roller leader`?c=`leader`:i===`; alternating tuck cast-on`&&(c=`foundation`);continue}let[e,f,p,m,h]=i.split(` `);if(e===`rack`){+f!==s&&(a=``),s=+f;continue}let g=e===`xfer`,_=e===`drop`,v=e===`split`;if(!(g||_||v||e===`knit`||e===`tuck`||e===`miss`)){a=``;continue}let y=g||_?f:p,b=y[0]===`b`,x=Number(y.slice(y[1]===`s`?2:1))+(b?s:0),S=g?(t.knitoutMachine.startsWith(`SWG`)?b:!b)?`+`:`-`:_?`+`:f,C=g?`xfer`+y[0]:_?e:v?e+h:m,w=e===`knit`||e===`tuck`?e:``,T=b?u:l,E=r.at(-1);!E||a!==C||S!==E.dir||!g&&(S===`+`?x<=o:x>=o)||d&&w&&T&&w!==T?(E?.dir===S&&r.push({dir:S===`+`?`-`:`+`,lo:Math.min(o,x),hi:Math.max(o,x),transfer:!1,phase:c}),E={dir:S,lo:x,hi:x,transfer:g||v,phase:c},r.push(E),l=u=``):(E.lo=Math.min(E.lo,x),E.hi=Math.max(E.hi,x)),w&&b&&(u=w),w&&!b&&(l=w),a=C,o=x}let f=Cr(t),p=0;for(let e=0;e<r.length;++e){let n=r[e],a=r[e+1];a&&n.dir===`+`&&(n.hi=a.hi=Math.max(n.hi,a.hi)),a&&n.dir===`-`&&(n.lo=a.lo=Math.min(n.lo,a.lo)),p+=((n.hi-n.lo+1)*25.4/t.gauge+f.overrunMm)/(n.transfer?f.transferMmS:f.knitMmS)+f.turnaroundS,i[n.phase]=(i[n.phase]??0)+1}return{source:`knitout`,passes:r.length,minutes:p/60,phases:i}}function Er(e,t){function n(e,t){if(arguments.length==1&&typeof arguments[0]==`string`){let e=arguments[0],t=e.match(/^([fb]s?)(-?\d+)$/);if(!t)throw`ERROR: invalid needle specification '`+e+`'.`;this.bed=t[1],this.needle=parseInt(t[2])}else if(arguments.length==2&&typeof arguments[0]==`string`&&typeof arguments[1]==`number`)this.bed=arguments[0],this.needle=arguments[1];else throw`Don't know how to construct a BedNeedle from the given arguments`}n.prototype.toString=function(){return this.bed+this.needle},n.prototype.isFront=function(){if(this.bed===`f`||this.bed===`fs`)return!0;if(this.bed===`b`||this.bed===`bs`)return!1;throw`Invalid bed in BedNeedle.`},n.prototype.isBack=function(){if(this.bed===`f`||this.bed===`fs`)return!1;if(this.bed===`b`||this.bed===`bs`)return!0;throw`Invalid bed in BedNeedle.`};function r(e){this.name=e,this.last=null,this.kick=null,this.in=null}let i=[-11.5,-9.5,-9.5,-7.5,-7.5,-7.5],a={name:`OP_SOFT_MISS`},o={name:`OP_TUCK_FRONT`,isFront:!0},s={name:`OP_TUCK_BACK`,isBack:!0},c={name:`OP_KNIT_FRONT`,isFront:!0},l={name:`OP_KNIT_BACK`,isBack:!0},u={name:`OP_KNIT_FRONT_KNIT_BACK`,isFront:!0,isBack:!0},d={name:`OP_KNIT_FRONT_TUCK_BACK`,isFront:!0,isBack:!0},f={name:`OP_KNIT_FRONT_MISS_BACK`,isFront:!0},p={name:`OP_TUCK_FRONT_KNIT_BACK`,isFront:!0,isBack:!0},m={name:`OP_TUCK_FRONT_TUCK_BACK`,isFront:!0,isBack:!0},h={name:`OP_TUCK_FRONT_MISS_BACK`,isFront:!0},g={name:`OP_MISS_FRONT_KNIT_BACK`,isBack:!0},_={name:`OP_MISS_FRONT_TUCK_BACK`,isBack:!0},v={name:`OP_MISS_FRONT_MISS_BACK`},y={name:`OP_XFER_TO_BACK`,isFront:!0},b={name:`OP_XFER_TO_FRONT`,isBack:!0},x={name:`OP_SPLIT`,isFront:!0,isBack:!0};function S(e,t,n){if(e===a)return t;if(t===a)return e;if(!n)return null;if(e===v){if(t===v)return v;if(t===_||t===s)return _;if(t===g||t===l)return g}else if(e===h||e===o){if(t===v)return h;if(t===_||t===s)return m;if(t===g||t===l)return p}else if(e===f||e===c){if(t===v)return f;if(t===_||t===s)return d;if(t===g||t===l)return u}return null}let C={},w={kcode:`Kn-Kn`},T={kcode:`Kn-Kn`},E={kcode:`Tu-Tu`},D={kcode:`Tu-Tu`},O={kcode:`Kn-Kn`},k={kcode:`Tu-Kn`},A={kcode:`Kn-Tu`},j={kcode:`Tu-Tu`},M={front:`Xf`,back:`Xf`},N={front:`Xf`,back:`Xf`},P={kcode:`Tr-Rl`},F={kcode:`Tr-Rr`},I={kcode:`Rl-Tr`},L={kcode:`Rr-Tr`};function R(e,t){if(e===t)return e;if(e===C)return t!==M&&t!==N?t:null;if(t===C)return e!==M&&e!==N?e:null;if(e===w){if(t===T||t===O)return O;if(t===D||t===A)return A;if(t===F)return F;if(t===P)return P}else if(e===T){if(t===w||t===O)return O;if(t===E||t===k)return k;if(t===L)return L;if(t===I)return I}else if(e===E){if(t===T||t===k)return k;if(t===D||t===j)return j}else if(e===D){if(t===w||t===A)return A;if(t===E||t===j)return j}else if(e===O){if(t===w||t===T)return O}else if(e===A){if(t===w||t===D)return A}else if(e===k){if(t===E||t===T)return k}else if(e===j){if(t===E||t===D)return j}else if(e===F){if(t===F||t===w)return F}else if(e===P){if(t===P||t===w)return P}else if(e===L){if(t===L||t===T)return L}else if(e===I&&(t===I||t===T))return I;return null}let z=`gripper-in`,B=`gripper-out`;function V(e){[`type`,`slots`,`direction`,`carriers`,`roller`,`gripper`,`racking`,`pause`,`speed`,`sizes`].forEach(function(t){t in e&&(this[t]=e[t])},this),`slots`in this||(this.slots={}),`sizes`in this||(this.sizes={}),`carriers`in this||(this.carriers=[]),t.assert(`type`in this,`Can't specify a pass without a type.`),t.assert(`racking`in this,`Can't specify a pass without a racking.`),t.assert(`speed`in this,`Can't specify a pass without a speed value.`)}V.prototype.hasFront=function(){t.assert(this.type===A,`It only makes sense to ask knit-tuck passes if they have front stitches.`);for(let e in this.slots)if(`isFront`in this.slots[e])return!0;return!1},V.prototype.hasBack=function(){t.assert(this.type===A,`It only makes sense to ask knit-tuck passes if they have back stitches.`);for(let e in this.slots)if(`isBack`in this.slots[e])return!0;return!1},V.prototype.append=function(e){if(e.pause||![`racking`,`speed`,`direction`,`carriers`].every(function(t){return JSON.stringify(this[t])===JSON.stringify(e[t])},this)||R(this.type,e.type)===null||(`gripper`in this||`gripper`in e)&&(this.gripper!==z||`gripper`in e)&&(`gripper`in this||e.gripper!==B))return!1;let n=this.racking-Math.floor(this.racking)!=0;if(this.direction===`+`){let t=-1/0;for(let e in this.slots)t=Math.max(t,parseInt(e));for(let r in e.slots)if(r=parseInt(r),r<t||r===t&&S(this.slots[r],e.slots[r],n)===null)return!1}else if(this.direction===`-`){let t=1/0;for(let e in this.slots)t=Math.min(t,parseInt(e));for(let r in e.slots)if(r=parseInt(r),r>t||r===t&&S(e.slots[r],this.slots[r],n)===null)return!1}else{t.assert(this.direction===``,`Direction '`+this.direction+`' must be one of the DIRECTION_* constants.`);for(let t in e.slots)if(t in this.slots&&S(this.slots[t],e.slots[t],n)===null&&S(e.slots[t],this.slots[t],n)===null)return!1}for(let t in e.sizes)if(t in this.sizes&&(`front`in e.sizes[t]&&`front`in this.sizes[t]&&e.sizes[t].front!==this.sizes[t].front||`back`in e.sizes[t]&&`back`in this.sizes[t]&&e.sizes[t].back!==this.sizes[t].back))return!1;this.type=R(this.type,e.type),t.assert(this.type!==null,`we checked that merge was valid`),!(`gripper`in this)&&`gripper`in e?this.gripper=e.gripper:t.assert(!(`gripper`in e),`we checked this`);for(let r in e.slots)if(r in this.slots){if(this.direction===`+`)this.slots[r]=S(this.slots[r],e.slots[r],n),t.assert(this.slots[r]!==null,`we pre-checked this`);else if(this.direction===`-`)this.slots[r]=S(e.slots[r],this.slots[r],n),t.assert(this.slots[r]!==null,`we pre-checked this`);else{t.assert(this.direction===``,`Direction must be one of the DIRECTION_* constants.`);let i=S(this.slots[r],e.slots[r],n);i===null&&(i=S(e.slots[r],this.slots[r],n)),this.slots[r]=i,t.assert(this.slots[r]!==null,`we pre-checked this`)}}else this.slots[r]=e.slots[r];for(let t in e.sizes)t in this.sizes||(this.sizes[t]={}),`front`in e.sizes[t]&&(this.sizes[t].front=e.sizes[t].front),`back`in e.sizes[t]&&(this.sizes[t].back=e.sizes[t].back);return!0};let H=2,U=2.5,W=!0,G=!0;function K(e,i){let u={},d=[],f=e.split(`
`),p=0,m=0;for(let e=0;e<f.length;++e)f[e].endsWith(`\r`)&&(f[e]=f[e].substr(0,f[e].length-1),m=e+1);m!==0&&t.warn(`${i}:${m} WARNING: File contains some '\\r\\n'-style line endings, this is not specification-compliant.`),(function(){let e=f[p].match(/^;!knitout-(\d+)$/);if(!e)throw`${i}:${p+1} File starts with '${f[0]}', which is not a valid knitout magic string`;parseInt(e[1])>2&&t.warn(`${i}:${p+1} WARNING: File is version ${e[1]}, but this code only knows about versions up to 2.`),++p})(),(function(){for(;p<f.length;++p){let e=f[p];if(!e.startsWith(`;;`))break;let n=e.indexOf(`: `);if(n===-1){t.warn(`Comment-header-like line '`+e+`' does not contain string ': ' -- interpreting as regular comment.`);break}let r=e.substr(2,n-2),a=e.substr(n+2);if(r in u&&t.warn(`${i}:${p+1} WARNING: header '${r}' specified more than once. Will use last value.`),r===`Carriers`)u.Carriers=a.split(/[ ]+/);else if(r===`Machine`)u.Machine=a;else if(!r.startsWith(`Yarn-`)){if(r===`Gauge`){if(/^\d+\.?\d*$/.test(a)&&parseFloat(a)>0)u.Gauge=parseFloat(a);else throw`${i}:${p+1} ERROR: Gauge header's value ('${a}') should be a number greater than zero.`}else if(r===`Width`){if(/^\d+$/.test(a)&&parseInt(a)>0)u.Width=parseInt(a);else throw`${i}:${p+1} ERROR: Width header's value should be a positive integer.`}else if(r===`Position`){if([`Left`,`Right`,`Keep`,`Center`].indexOf(a)!==-1)u.Position=a;else throw`${i}:${p+1} ERROR: Positon header's value should be 'Left', 'Right', 'Keep', or 'Center'.`}else t.warn(`${i}:${p+1} WARNING: Unknown comment header '${r}'.`)}}if(!(`Carriers`in u))throw`${i}:${p+1} ERROR: 'Carriers:' header is required.`;if(u.Carriers.join(` `)!==`1 2 3 4 5 6`)throw`${i}:${p+1} ERROR: 'Carriers:' header must be '1 2 3 4 5 6'.`;`Width`in u?t.log(`Width header indicates beds are ${u.Width} needles wide.`):(u.Width=252,t.log(`Width header not specified. Assuming beds are ${u.Width} needles wide.`));let e={Center:`center design on needle bed`,Keep:`use needle numbers as written`,Left:`left-justify design on needle bed`,Right:`right-justify design on needle bed`};`Position`in u?t.log(`Will `+e[u.Position]+` as per position header '`+u.Position+`'.`):(u.Position=`Center`,t.log(`Position header not specified. Will `+e[u.Position]+` ('`+u.Position+`').`))})();let h={},g=0,_=`5`,v=`3`,S=`four-pass`,O=100,k=!1,A=!1,j,R=100,W=0;function G(e){return e.isFront()?e.needle:e.needle+Math.floor(g)}function K(e){return G(e).toString()}function q(e,r){let i=k;k=!1;let o=A;if(A=!1,d.length===0||i||o||!d[d.length-1].append(e)){let r;for(let n in e.slots)t.assert(r===void 0,`only one slot in pass to merge`),r=parseInt(n);t.assert(r!==void 0,`exactly one slot in pass to merge`);let o={},c=!1;function s(e,t){t in o?o[t].push(e):o[t]=[e],c=!0}if(e.carriers.forEach(function(n){if(t.assert(n in h,`Carriers in passes should also be in the carrier set.`),h[n].last!==null){let i=G(h[n].kick.needle);h[n].kick.direction===`-`?e.direction===`-`?s(n,i):i>r&&s(n,r):(t.assert(h[n].kick.direction===`+`,`carrier directions are only LEFT or RIGHT.`),e.direction===`+`?s(n,i):i<r&&s(n,r))}}),c){let r;e.direction===`-`?r=`+`:e.direction===`+`?r=`-`:t.assert(!1,`Passes with carriers have either LEFT or RIGHT direction.`);for(let e in o){let t={type:C,slots:{},racking:g,roller:0,speed:O,carriers:o[e],direction:r};i&&=(t.pause=!0,t.pauseMessage=j,!1),t.slots[e]=a,q(new V(t),!0),o[e].forEach(function(t){h[t].kick={needle:new n(`f`,parseInt(e)),direction:r}})}i&&=(e.pause=!0,e.pauseMessage=j,!1),q(e,!0);return}i&&=(e.pause=!0,e.pauseMessage=j,!1),d.push(e)}}function ee(e,r){let i={};r.forEach(function(e){i[e]=!0});let o=G(e);for(let e in h){let r=h[e];if(r.name in i||r.last===null)continue;t.assert(r.kick!==null,`last and kick are always set at the same time`);let s=G(r.last.needle),c=s;r.last.direction===`-`?c-=.1:(t.assert(r.last.direction===`+`,`carriers always have direction set to LEFT or RIGHT`),c+=.1);let l=G(r.kick.needle);if(c<o){if(!(r.kick.direction===`-`&&l<=o)){let e={type:C,slots:{},racking:g,roller:0,speed:O,carriers:[r.name],direction:`-`};e.slots[K(r.last.needle)]=a,q(new V(e)),r.kick.direction=`-`,r.kick.needle=new n(`f`,s)}}else if(t.assert(c>o,`lastSlotSide will be fractional, so must be > or < needleSlot`),!(r.kick.direction===`+`&&l>=o)){let e={type:C,slots:{},racking:g,roller:0,speed:O,carriers:[r.name],direction:`+`};e.slots[K(r.last.needle)]=a,q(new V(e)),r.kick.direction=`+`,r.kick.needle=new n(`f`,s)}}}function te(e,n){if(e.length===0)return;let r=null;if(e.forEach(function(e){if(!(e in h))throw`${i}:${p+1} ERROR: using a carrier (${e}) that isn't active.`;h[e].in&&(r=h[e].in,h[e].in=null)}),r){if(JSON.stringify(r.cs)!==JSON.stringify(e))throw`${i}:${p+1} ERROR: first use of carriers ${JSON.stringify(e)} doesn't match in info ${JSON.stringify(r)}`;r.op===`in`?n.gripper=z:t.assert(!1,`inInfo.op must be 'in'`)}}function ne(e,n,r){t.assert(typeof r==`object`,`setLast needs a needle.`),e.forEach(function(e){t.assert(e in h,`We should have thrown an error already if carrier isn't in carrier set.`),h[e].last={needle:r,direction:n},h[e].kick={needle:r,direction:n}})}for(;p<f.length;++p){let e=f[p],d=e.indexOf(`;`);d>=0&&(e=e.substr(0,d));let m=e.split(/[ ]+/);if(m.length>0&&m[0]===``&&m.shift(),m.length>0&&m[m.length-1]===``&&m.pop(),m.length==0)continue;let z=m.shift(),J=m,re=!1;if(z===`amiss`?(z=`tuck`,J.unshift(`+`),re=!0):z===`drop`?(z=`knit`,J.unshift(`+`),re=!0):z===`xfer`&&(z=`split`,J.unshift(`+`),re=!0),z===`inhook`)throw`${i}:${p+1} ERROR: cannot 'inhook' on this machine.`;if(z===`in`){let e=J;if(e.length===0)throw`${i}:${p+1} ERROR: Can't bring in no carriers`;e.forEach(function(e){if(u.Carriers.indexOf(e)===-1)throw`${i}:${p+1} ERROR: Can't use carrier '${e}' which isn't named in the Carriers comment header.`}),e.forEach(function(e){if(e in h)throw`${i}:${p+1} ERROR: Can't bring in carrier '${e}' -- it is already active.`});let t={op:z,cs:e.slice()};e.forEach(function(e){let n=new r(e);n.in=t,h[e]=n})}else if(z===`releasehook`)throw`${i}:${p+1} ERROR: cannot 'releasehook' on this machine.`;else if(z===`outhook`)throw`${i}:${p+1} ERROR: cannot 'outhook' on this machine.`;else if(z===`out`){let e=J;e.forEach(function(e){if(!(e in h))throw`${i}:${p+1} ERROR: Can't bring out carrier '${e}' -- it isn't yet active.`;if(!h[e].last)throw`${i}:${p+1} ERROR: Can't bring out carrier '${e}' -- it hasn't yet stitched.`});let t=-1/0,n=null;e.forEach(function(e){let r=G(h[e].last.needle);r>t&&(t=r,n=h[e].last.needle)});let r={type:C,slots:{},racking:g,roller:0,speed:O,carriers:e,direction:`-`,gripper:B};W!==0&&(R-=W,W=0),r.slots[K(n)]=a,q(new V(r)),e.forEach(function(e){delete h[e]})}else if(z===`rack`){if(J.length!==1)throw`${i}:${p+1} ERROR: racking takes one argument.`;if(!/^[+-]?\d*\.?\d+$/.test(J[0]))throw`${i}:${p+1} ERROR: racking must be a number.`;let e=parseFloat(J.shift()),t=e-Math.floor(e);if(t==.25&&(e+=.25,t=e-Math.floor(e)),t!=0&&t!=.5)throw`${i}:${p+1} ERROR: rackings must be an integer or an integer + 0.5`;g=e}else if(z===`stitch`){if(J.length!==2)throw`${i}:${p+1} ERROR: stitch takes two arguments.`;if(!/^[+-]?\d+$/.test(J[0])||!/^[+-]?\d+$/.test(J[1]))throw`${i}:${p+1} ERROR: stitch arguments must be integers.`;parseInt(J.shift()),parseInt(J.shift()),t.warn(`${i}:${p+1} WARNING: 'stitch' command ignored; use x-stitch-number or build a proper translation table for stitch sizes.`)}else if(z===`x-presser-mode`)t.warn(`${i}:${p+1} WARNING: x-presser-mode not supported on this machine.`);else if(z===`x-end-pass`){if(J.length!==0)throw`${i}:${p+1} ERROR: x-end-pass takes no arguments.`;A=!0}else if(z===`x-xfer-style`){if(J.length!==1)throw`${i}:${p+1} ERROR: x-xfer-style takes one argument.`;if(J[0]!==`four-pass`&&J[0]!==`two-pass`)throw`${i}:${p+1} ERROR: x-xfer-style must be 'four-pass' or 'two-pass'.`;S=J[0]}else if(z===`x-speed-number`){if(J.length!==1)throw`${i}:${p+1} ERROR: x-speed-number takes one argument.`;if(!/^[+-]?\d*\.?\d+$/.test(J[0]))throw`${i}:${p+1} ERROR: x-speed-number must be a number.`;O=J[0]}else if(z===`x-stitch-number`||z===`x-xfer-stitch-number`){if(J.length!==1)throw`${i}:${p+1} ERROR: ${z} takes one argument.`;if(!/^[0-9A-Z]$/.test(J[0]))throw`${i}:${p+1} ERROR: ${z} must be a number from 0-9 or a letter A-Z.`;z===`x-stitch-number`&&(_=J[0]),z===`x-xfer-stitch-number`&&(v=J[0])}else if(z===`x-carrier-spacing`){if(J.length!==1)throw`${i}:${p+1} ERROR: x-carrier-spacing takes one argument.`;if(!/^[+-]?\d*\.?\d+$/.test(J[0]))throw`${i}:${p+1} ERROR: x-carrier-spacing must be a number.`;H=parseFloat(J.shift())}else if(z===`x-carrier-stopping-distance`){if(J.length!==1)throw`${i}:${p+1} ERROR: x-carrier-stopping-distance takes one argument.`;if(!/^[+-]?\d*\.?\d+$/.test(J[0]))throw`${i}:${p+1} ERROR: x-carrier-stopping-distance must be a number.`;U=Math.floor(parseFloat(J.shift())),U+=.5}else if(z===`x-roller-advance`){if(J.length!==1)throw`${i}:${p+1} ERROR: x-roller-advance takes one argument.`;if(!/^[+-]?\d*\.?\d+$/.test(J[0]))throw`${i}:${p+1} ERROR: x-roller-advance must be a number.`;R=parseFloat(J[0])}else if(z===`x-add-roller-advance`){if(J.length!==1)throw`${i}:${p+1} ERROR: x-add-roller-advance takes one argument.`;if(!/^[+-]?\d*\.?\d+$/.test(J[0]))throw`${i}:${p+1} ERROR: x-add-roller-advance must be a number.`;W=parseFloat(J[0]),R+=W}else if(z===`miss`||z===`tuck`||z===`knit`){let e=J.shift(),r=new n(J.shift()),u=J;if(re&&u.length!==0)throw`${i}:${p+1} ERROR: cannot amiss/drop with carriers (use tuck/knit).`;if(u.length===0){if(z===`miss`)throw`${i}:${p+1} ERROR: it makes no sense to miss with no yarns.`;e=``}z===`miss`||ee(r,u);let d;z===`knit`?d=r.isFront()?w:T:z===`tuck`?d=r.isFront()?E:D:z===`miss`&&(d=C);let f={type:d,slots:{},sizes:{},racking:g,roller:R,speed:O,carriers:u,direction:e};W!==0&&(R-=W,W=0),z===`miss`?f.slots[K(r)]=a:z===`tuck`?f.slots[K(r)]=r.isFront()?o:s:z===`knit`?f.slots[K(r)]=r.isFront()?c:l:t.assert(!1,`op was miss, tuck, or knit`),(z===`tuck`||z===`knit`)&&(f.sizes[K(r)]={},f.sizes[K(r)][r.isFront()?`front`:`back`]=_),te(u,f),q(new V(f)),ne(u,e,r)}else if(z===`split`){let e=J.shift(),t=new n(J.shift()),r=new n(J.shift()),i=J;if(re&&i.length!==0)throw`ERROR: cannot xfer with carriers (use split).`;if(t.isBack()&&r.isFront()){if(t.needle+g!==r.needle)throw`ERROR: needles '`+t+`' and '`+r+`' are not aligned at racking `+g+`.`}else if(t.isFront()&&r.isBack()){if(t.needle!==r.needle+g)throw`ERROR: needles '`+t+`' and '`+r+`' are not aligned at racking `+g+`.`}else throw`ERROR: must xfer/split front <-> back.`;let a;i.length===0?(e=``,a=S===`four-pass`?M:N,z=t.isFront()?y:b):(a=t.isFront()?e===`+`?F:P:e===`+`?L:I,z=x),ee(t,i);let o={type:a,slots:{},sizes:{},racking:g,roller:0+W,speed:O,carriers:i,direction:e};W!==0&&(R-=W,W=0),o.slots[K(t)]=z,o.sizes[K(t)]={},o.sizes[K(r)]={},o.sizes[K(t)][t.isFront()?`front`:`back`]=i.length===0?v:_,o.sizes[K(r)][r.isFront()?`front`:`back`]=i.length===0?v:_,te(i,o),q(new V(o));for(let e in h){let i=h[e];i.last&&i.last.needle.bed==t.bed&&i.last.needle.needle==t.needle&&(i.last.needle=new n(r.bed,r.needle))}ne(i,e,t)}else if(z===`pause`)k&&t.warn(`${i}:${p+1} WARNING: redundant pause instruction.`),k=!0,j=J.length>0?J.join(` `):void 0;else if(z!==`x-vis-color`){if(z.match(/^x-/))t.warn(`${i}:${p+1} WARNING: unsupported extension operation '${z}'.`);else throw`${i}:${p+1} ERROR: unsupported operation '${z}'.`}}if(Object.entries(h).length!==0)throw`${i}:${p+1} ERROR: All carriers need to be taken out, out missing on carriers: ${Object.keys(h)}.`;return{headers:u,passes:d}}function q(e,n,r){let a=1/0,o=-1/0;n.forEach(function(e){e.minSlot=1/0,e.maxSlot=-1/0;for(let t in e.slots){let n=parseInt(t);e.minSlot=Math.min(e.minSlot,n),e.maxSlot=Math.max(e.maxSlot,n)}a=Math.min(a,e.minSlot),o=Math.max(o,e.maxSlot)});let s=(function(){if(e.Position===`Center`)return Math.floor(126-.5*(o+a));if(e.Position===`Keep`)return-1;if(e.Position===`Left`)return-a;if(e.Position===`Right`)return 251-o;throw`ERROR: unrecognized position header`})();function c(e){return e-s}function l(e,t){return e+Math.floor(t)-s}let u=[],d={1:i[0],2:i[1],3:i[2],4:i[3],5:i[4],6:i[5]},f=`+`,p=-11.5,m=262.5,h=0;function g(){t.assert(p<m,`carriage move with inverted stops`);let e=``,n=``;for(let t=0;t<15;++t)e+=`.`,n+=`0`;for(let t=0;t<252;++t)e+=`_`,n+=`0`;for(let t=0;t<15;++t)e+=`.`,n+=`0`;let r={FRNT:e,STIF:n,REAR:e,STIR:n,RACK:h,direction:f,carriageLeft:p,carriageRight:m,type:`Kn-Kn`,speed:300,roller:0,comment:`automatically inserted carriage move`};u.push(r),f=f===`+`?`-`:`+`}n.forEach(function(e){e.type===C&&(e.type=j,e.comment=`(decayed from a SOFT_MISS)`);function n(n,r,i){let a=[],o=[];for(let e=0;e<15;++e)a.push(`*`),o.push(`*`);for(let t=0;t<=252;++t){let r=c(t);r in n&&`front`in n[r]?a.push(n[r].front):a.push(`*`);let i=l(t,e.racking);i in n&&`back`in n[i]?o.push(n[i].back):o.push(`*`)}for(let e=0;e<15;++e)a.push(`*`),o.push(`*`);function s(e){for(let n=0;n<e.length;){if(e[n]!==`*`){n+=1;continue}let a=n+1;for(;a<e.length&&e[a]===`*`;)++a;if(n===0&&a===e.length)for(let t=n;t<a;++t)e[t]=i;else if(n===0){t.assert(a<e.length);for(let t=n;t<a;++t)e[t]=e[a]}else if(a===e.length){t.assert(n>0);for(let t=n;t<a;++t)e[t]=e[n-1]}else if(t.assert(n>0&&a<e.length),r===`-`)for(let t=n;t<a;++t)e[t]=e[n-1];else if(r===`+`)for(let t=n;t<a;++t)e[t]=e[a];else t.assert(!1,`Pass direction always known when setting STI*`);n=a}}return s(o),s(a),{STIF:a.join(``),STIR:o.join(``)}}if(e.type===M||e.type===N){function r(r,i,a,o,s){let d={RACK:e.racking,type:`Tr-Rr`,speed:e.speed,roller:e.roller,direction:r,carriageLeft:1/0,carriageRight:-1/0};if(e.comment&&(d.comment=e.comment),e.pause&&e.pauseMessage&&(d.pauseMessage=e.pauseMessage),s!==void 0&&(`comment`in d?d.comment+=` `+s:d.comment=s),i===`f`&&a===`b`&&r===`+`)d.type=`Tr-Rr`;else if(i===`f`&&a===`b`&&r===`-`)d.type=`Tr-Rl`;else if(i===`b`&&a===`f`&&r===`+`)d.type=`Rr-Tr`;else if(i===`b`&&a===`f`&&r===`-`)d.type=`Rl-Tr`;else throw Error(`Invalid from/to/direction ${i}/${a}/${r} encountered.`);d.FRNT=``,d.REAR=``;for(let e=0;e<15;++e)d.FRNT+=`.`,d.REAR+=`.`;for(let e=0;e<=252;++e)d.FRNT+=`_`,d.REAR+=`_`;for(let e=0;e<15;++e)d.FRNT+=`.`,d.REAR+=`.`;function h(e,n){return t.assert(e[n]===`_`,`Setting unset needle`),e.substr(0,n)+`-`+e.substr(n+1)}let _={};for(let n=0;n<=252;++n)if(o(n)){if(i===`f`){d.FRNT=h(d.FRNT,15+n),d.REAR=h(d.REAR,15+n-e.racking),d.carriageLeft=Math.min(d.carriageLeft,n-U),d.carriageRight=Math.max(d.carriageRight,n+U);let r=c(n),i=l(n-e.racking,e.racking);t.assert(r in e.sizes&&`front`in e.sizes[r]),t.assert(i in e.sizes&&`back`in e.sizes[i]),r in _||(_[r]={}),i in _||(_[i]={}),_[r].front=e.sizes[r].front,_[i].back=e.sizes[i].back}else{t.assert(i===`b`,`only two options for fromBed`),d.FRNT=h(d.FRNT,15+n+e.racking),d.REAR=h(d.REAR,15+n),d.carriageLeft=Math.min(d.carriageLeft,n-U),d.carriageRight=Math.max(d.carriageRight,n+U);let r=c(n+e.racking),a=l(n,e.racking);t.assert(r in e.sizes&&`front`in e.sizes[r]),t.assert(a in e.sizes&&`back`in e.sizes[a]),r in _||(_[r]={}),a in _||(_[a]={}),_[r].front=e.sizes[r].front,_[a].back=e.sizes[a].back}}if(d.carriageLeft>d.carriageRight)return;({STIF:d.STIF,STIR:d.STIR}=n(_,d.direction,`!`)),d.direction!==f&&(t.log(`NOTE: 'wasting' a carriage move on an xfer pass.`),g(),t.assert(f===d.direction));let v=u.length>0?u[u.length-1]:null;d.direction===`-`?(m=d.carriageRight=Math.max(m,d.carriageRight),v&&(v.carriageRight=m),p=d.carriageLeft):(t.assert(d.direction===`+`),p=d.carriageLeft=Math.min(p,d.carriageLeft),v&&(v.carriageLeft=p),m=d.carriageRight),u.push(d),f=f===`+`?`-`:`+`}if(e.type==N)r(f,`f`,`b`,t=>{let n=c(t);return n in e.slots&&e.slots[n].isFront},`[front-to-back]`),r(f,`b`,`f`,t=>{let n=l(t,e.racking);return n in e.slots&&e.slots[n].isBack},`[back-to-front]`);else{let t=!0;r(f,`f`,`b`,n=>{let r=c(n);return r in e.slots&&e.slots[r].isFront?(t=!t,!t):!1},`[front-to-back, even]`),t=!0,r(f,`f`,`b`,n=>{let r=c(n);return r in e.slots&&e.slots[r].isFront?(t=!t,t):!1},`[front-to-back, odd]`),t=!0,r(f,`b`,`f`,n=>{let r=l(n,e.racking);return r in e.slots&&e.slots[r].isBack?(t=!t,!t):!1},`[back-to-front, even]`),t=!0,r(f,`b`,`f`,n=>{let r=l(n,e.racking);return r in e.slots&&e.slots[r].isBack?(t=!t,t):!1},`[back-to-front, odd]`)}}else{h=e.racking;let r={RACK:h,type:e.type.kcode,speed:e.speed,roller:e.roller};if(e.comment&&(r.comment=e.comment),e.pause&&e.pauseMessage&&(r.pauseMessage=e.pauseMessage),e.gripper===B&&(r.comment=(r.comment||``)+`; carrier out`),e.carriers.length===0)t.assert(e.direction===``),r.direction=f;else{t.assert(e.carriers.length===1,`expecting zero or one carriers per pass`),r.direction=e.direction,r.carrier=e.carriers[0],t.assert(r.carrier in d,`carrier '`+r.carrier+`' should be in carrierAt list.`);function a(e,n,r){let i=n,a=!0;for(;a;){a=!1;for(let t in d)if(t!==e&&d[t]===i){a=!0;break}if(a){let e=r;Math.abs(r)%1==.5&&(r<0?(e=W===!0?-Math.floor(-r):-Math.ceil(-r),i+e!==n&&(W=W!==!0)):(e=G===!0?Math.floor(r):Math.ceil(r),i+e!==n&&(G=G!==!0))),i+=e}}return i!==n&&t.log(`Note: bumpped carrier `+e+` from `+n+` to `+i+` to avoid other carriers.`),i}if(r.direction===`-`){if(r.carrierRight=d[r.carrier],r.carrierLeft=e.minSlot+s-U,e.gripper===B){let n=i[parseInt(e.carriers[0])-1];t.log(`Will park `+e.carriers[0]+` at `+r.carrierLeft),t.assert(n<=r.carrierLeft,`Parking spot should be left of any slots.`),r.carrierLeft=n}else r.carrierLeft=a(r.carrier,r.carrierLeft,-H);d[r.carrier]=r.carrierLeft}else t.assert(r.direction===`+`),r.carrierLeft=d[r.carrier],r.carrierRight=e.maxSlot+s+U,r.carrierRight=a(r.carrier,r.carrierRight,H),d[r.carrier]=r.carrierRight}r.direction!==f&&(g(),t.assert(f===r.direction));let o=u.length>0?u[u.length-1]:null;r.direction===`-`?(m=Math.max(m,e.maxSlot+s+U),e.carriers.length!==0&&(m=Math.max(m,r.carrierRight)),o&&(o.carriageRight=m),p=e.minSlot+s-U,r.carrierLeft&&(p=Math.min(p,r.carrierLeft))):(t.assert(r.direction===`+`),p=Math.min(p,e.minSlot+s-U),e.carriers.length!==0&&(p=Math.min(p,r.carrierLeft)),o&&(o.carriageLeft=p),m=e.maxSlot+s+U,r.carrierRight&&(m=Math.max(m,r.carrierRight))),r.carriageLeft=p,r.carriageRight=m,r.FRNT=``,r.REAR=``;for(let e=0;e<15;++e)r.FRNT+=`.`,r.REAR+=`.`;for(let t=0;t<=252;++t){let n=c(t);n in e.slots&&e.slots[n].isFront?r.FRNT+=`-`:r.FRNT+=`_`;let i=l(t,e.racking);i in e.slots&&e.slots[i].isBack?r.REAR+=`-`:r.REAR+=`_`}for(let e=0;e<15;++e)r.FRNT+=`.`,r.REAR+=`.`;({STIR:r.STIR,STIF:r.STIF}=n(e.sizes,r.direction,`0`)),u.push(r),f=f===`+`?`-`:`+`}});let _=[];function v(e){_.push(e)}v(`HOME`),v(`RACK:0`),v(`// ${r}`);let y=0;return u.forEach(function(e){`pauseMessage`in e&&v(e.pauseMessage),v(`//`),v(`//`),v(`//`),v(`//`),`comment`in e&&v(`// `+e.comment),e.RACK!=y&&(v(`RACK:`+e.RACK),y=e.RACK);let n=e.FRNT,r=e.REAR,i=e.direction===`+`?`>>`:`<<`;i+=` `+e.type,t.assert(e.carriageLeft<e.carriageRight,`properly ordered carriage stops`,e),t.assert(e.carriageLeft-Math.floor(e.carriageLeft)===.5,`carriage stop is properly fractional`),t.assert(e.carriageRight-Math.floor(e.carriageRight)===.5,`carriage stop is properly fractional`);let a=e.carriageLeft+15.5,o=e.carriageRight+15.5;if(`carrier`in e){i+=` `+e.carrier,t.assert(e.carrierLeft<e.carrierRight,`properly ordered carrier stops`),t.assert(e.carrierLeft-Math.floor(e.carrierLeft)===.5,`carrier stop is properly fractional`),t.assert(e.carrierRight-Math.floor(e.carrierRight)===.5,`carrier stop is properly fractional`),t.assert(e.carriageLeft<=e.carrierLeft,`carriage comes before carrier on the left`),t.assert(e.carrierRight<=e.carriageRight,`carrier comes before carriage on the right`,e);let s=e.carrierLeft+15.5,c=e.carrierRight+15.5;n=n.substr(0,o)+`\\`+n.substr(o),n=n.substr(0,c)+e.carrier+n.substr(c),n=n.substr(0,s)+e.carrier+n.substr(s),n=n.substr(0,a)+`/`+n.substr(a),r=r.substr(0,o)+`\\`+r.substr(o),r=r.substr(0,c)+e.carrier+r.substr(c),r=r.substr(0,s)+e.carrier+r.substr(s),r=r.substr(0,a)+`/`+r.substr(a)}else i+=` 0`,n=n.substr(0,o)+`\\`+n.substr(o),n=n.substr(0,a)+`/`+n.substr(a),r=r.substr(0,o)+`\\`+r.substr(o),r=r.substr(0,a)+`/`+r.substr(a);i+=` `+e.speed,i+=` `+e.roller,v(`FRNT:`+n),v(`STIF:`+e.STIF),v(`REAR:`+r),v(`STIR:`+e.STIR),v(i)}),_.join(`
`)+`
`}let{headers:ee,passes:te}=K(e,`input.k`);return q(ee,te,`output.kc`)}function Dr(e){if(/^[ \t]*pause(?:[ \t;]|$)/m.test(e))throw Error(`Kniterate cannot preserve a standard pause. Use a removable finishing tag.`);let t=[],n=[],r={log:(...e)=>t.push(e.join(` `)),warn:(...e)=>t.push(`Warning: `+e.join(` `)),error:(...e)=>n.push(e.join(` `)),assert:(e,t)=>{e||n.push(`Assertion failed: `+(t||`converter invariant`))}};try{let i=Er(e,r);if(n.length)throw Error([...new Set(n)].join(`
`));return{kcode:i,messages:t}}catch(e){let n=Error(String(e instanceof Error?e.message:e));throw n.messages=t,n}}var Or=`"use strict";
//parseKnitout will parse knitout, catch syntax errors, and dispatch to calls on 'machine', an abstract knitting machine:
function parseKnitout(codeText, machine, useKnitoutAsSource=false) {
	var errors = [];
	var warnings = [];

	var carrierNames = [];

	var inCommentHeader = true;
	var end = false;

	if (codeText.indexOf("\\r\\n") !== -1) {
		console.log("Found a DOS/Windows-style CRLF line ending. These aren't allowed by the knitout specification; but this parser will ignore them.");
	}

	codeText.split(/\\r?\\n/).forEach(function(line, lineNumber) {
		if (end) return;
		//console.log(lineNumber + ": " + line); //DEBUG
		function addError(info) {
			console.log("Parse Error on line " + lineNumber + ": " + info);
			errors.push({lineNumber:lineNumber, text:info});
		}
		function addWarning(info) {
			console.log("Parse Warning on line " + lineNumber + ": " + info);
			warnings.push({lineNumber:lineNumber, text:info});
		}

		//magic first line:
		if (lineNumber == 0) {
			//knitout must begin with ';!knitout-N'.
			var m = line.match(/^;!knitout-(\\d+)$/);
			if (m !== null) {
				if (parseInt(m[1]) != 2) {
					addWarning("Parsed version (" + m.groups(1) + ") is not what was expected.");
				}
			} else {
				addError("Knitout should always start with a ';!knitout-2' line.");
			}
			//nothing more to do with the first line.
			return;
		}

		//comment header lines:
		var m = line.match(/^;;([^:]+): (.*)$/);
		if (m !== null) {
			if (!inCommentHeader) {
				addWarning("Comment-header-like line outside comment header.");
			} else {
				var name = m[1];
				var value = m[2];
				//console.log("Comment header: '" + name + "' is '" + value + "'.");
				if (name === "Carriers") {
					carrierNames = value.split(" ");
					machine.setCarriers(carrierNames);
					//console.log("Carrier names (front-to-back): ", carrierNames);
				}
				//TODO: handle other comment headers.
				return; //nothing left to do with this line.
			}
		} else {
			inCommentHeader = false;
		}

		//split line into op and comment parts:
		var m = line.match(/^([^;]*)(;.*)?$/);
		if (m === null) {
			console.log("Weird, our line regex should have gotten everything.");
			return;
		}
		var tokens = m[1].split(/[ \\t]+/);
		var comment = m[2];

		//handle !source: directive in comment
		if (comment && comment.startsWith(';!source:')) {
			if ('source' in machine) {
				machine.source(comment.substr(9));
			}
		} else if (useKnitoutAsSource){
			machine.source(lineNumber);
		}

		//trim leading/trailing whitespace from operation token list:
		if (tokens.length !== 0 && tokens[0] === "") tokens.shift();
		if (tokens.length !== 0 && tokens[tokens.length-1] === "") tokens.pop();

		if (tokens.length === 0) {
			//empty operation: nothing to do
			return;
		}

		var op = tokens.shift();

		function parseCarrierSet(tokens) {
			//check that tokens are in carrierNames and aren't repeated:
			var usedAlready = {};
			tokens.forEach(function(name){
				if (carrierNames.indexOf(name) == -1) {
					throw "Carrier name does not appear in Carriers header.";
				}
				if (name in usedAlready) {
					throw "Carrier name appears twice in carrier set.";
				}
				usedAlready[name] = true;
			});
			return tokens.slice();
		}
		function parseStitchValue(token) {
			if (!/^[-+]?(\\.\\d+|\\d+.\\d*|\\d+)$/.test(token)) {
				throw "Stitch value [" + token + "] must be a simple floating point value.";
			}
			return parseFloat(token);
		}
		function parseRackingValue(token) {
			if (!/^[-+]?(\\.\\d+|\\d+.\\d*|\\d+)$/.test(token)) {
				throw "Racking value [" + token + "] must be a simple floating point value.";
			}
			return parseFloat(token);
		}
		function parseDirection(token) {
			if (!(token === '-' || token === '+')) {
				throw "Direction [" + token + "] must be '+' or '-'.";
			}
			return token;
		}
		function parseNeedle(token) {
			if (!/^([fb]s?)([-+]?\\d+)$/.test(token)) throw "Needle [" + token + "] must be f,b,fs, or bs followed by an integer.";
			return token;
		}


		//dispatch all basic knitout functions to the machine, catch anything thrown and add to errors:
		try {
			//all the in/out/hook ops take a carrierset as an argument:
			if (["in", "out", "inhook", "releasehook", "outhook"].indexOf(op) !== -1) {
				var cs = parseCarrierSet(tokens);
				machine[op](cs);
			} else if (op === "stitch") {
				if (tokens.length !== 2) throw "stitch takes exactly two arguments";
				var l = parseStitchValue(tokens[0]);
				var t = parseStitchValue(tokens[1]);
				machine.stitch(l, t);
			} else if (op === "rack") {
				if (tokens.length !== 1) throw "rack takes exactly one argument";
				var r = parseRackingValue(tokens[0]);
				machine.rack(r);
			} else if (op === "knit" || op === "drop") {
				if (op === "drop") {
					if (tokens.length !== 1) throw "drop takes exactly one argument";
					//interpret drop as "knit + N":
					tokens.unshift("+");
				}
				if (tokens.length < 2) throw "knit requires at least two arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);
				machine.knit(d, n, cs);
			} else if (op === "tuck" || op === "amiss") {
				if (op === "amiss") {
					if (tokens.length !== 1) throw "amiss takes exactly one argument";
					tokens.unshift("+");
				}
				if (tokens.length < 2) throw "tuck requires at least two arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);
				machine.tuck(d, n, cs);
			} else if (op === "split" || op === "xfer") {
				if (op === "xfer") {
					if (tokens.length !== 2) throw "xfer takes exactly two arguments";
					tokens.unshift("+");
				}
				if (tokens.length < 3) throw "split requires at least three arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var n2 = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);
				machine.split(d, n, n2, cs);
			} else if (op === "miss") {
				if (tokens.length < 2) throw "miss requires at least two arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);
				machine.miss(d, n, cs);
			} else if (op === "pause") {
				if (tokens.length !== 0) throw "pause takes no arguments";
				machine.pause();
			} else if (op === "x-end") {
				end = true;
			} else if (op === "x-yarn-in") {
				//yarn carrier stack appears just before a given location
				if (tokens.length < 3) throw "x-yarn-in requires at least three arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);

				machine.yarnInEdge(d, n, cs);
			} else if (op === "x-yarn-out") {
				//yarn carrier stack vanishes just after a given location
				if (tokens.length < 3) throw "x-yarn-out requires at least three arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);

				machine.yarnOutEdge(d, n, cs);
			} else if (op === "x-loop-in") {
				//yarn loop appears at a given location, as if made by given carriers (but not connected)
				if (tokens.length < 3) throw "x-loop-in requires at least three arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);

				machine.loopInEdge(d, n, cs);
			} else if (op === "x-loop-out") {
				//yarn loop vanishes at a given location
				if (tokens.length !== 1) throw "x-loop-out requires one argument";
				var n = parseNeedle(tokens.shift());

				machine.loopOutEdge(n);
			} else if (op.startsWith("x-")) {
				if (op in machine) {
					machine[op](...tokens);
				} else {
					addWarning("Unrecognized extension operation '" + op + "'.");
				}
			} else {
				addError("Unrecognized operation.");
			}
		} catch (e) {
			if (typeof(e) === "string") {
				addError(e);
			} else {
				addError("[error that wasn't a string]");
				throw e;
				//console.log(e); //DEBUG
			}
		}

	});
}

if (typeof(module) !== "undefined") {
	module.exports.parseKnitout = parseKnitout;
}
`,kr=`"use strict";

//--------------------------------------

function Columns() {
	this.minIndex = Infinity;
	this.maxIndex = -Infinity;
	this.storage = [];
}

Columns.prototype.getColumn = function Columns_getColumn(i,create) {
	if (typeof(create) === 'undefined') {
		create = true;
	}
	if (!create && (i < this.minIndex || i > this.maxIndex)) {
		return false;
	}

	if (this.maxIndex < this.minIndex) {
		this.minIndex = this.maxIndex = i;
		this.storage = [[]];
	}
	while (i < this.minIndex) {
		this.minIndex -= 1;
		this.storage.unshift([]);
	}
	while (i > this.maxIndex) {
		this.maxIndex += 1;
		this.storage.push([]);
	}
	return this.storage[i - this.minIndex];
};

//--------------------------------------

const NEEDLE_REGEX = /^([fb]s?)([-+]?\\d+)$/;

function previousNeedle(n) {
	let m = n.match(NEEDLE_REGEX);
	console.assert(m, "previousNeedle must be passed needle; got '" + n + "' instead.");
	return m[1] + (parseInt(m[2])-1).toString();
}

function nextNeedle(n) {
	let m = n.match(NEEDLE_REGEX);
	console.assert(m, "nextNeedle must be passed needle; got '" + n + "' instead.");
	return m[1] + (parseInt(m[2])+1).toString();
}


function needleIndex(n) {
	let m = n.match(NEEDLE_REGEX);
	console.assert(m, "needleIndex must be passed needle; got '" + n + "' instead.");
	return 2*parseInt(m[2]);
}

function needleBed(n) {
	let m = n.match(NEEDLE_REGEX);
	console.assert(m, "needleBed must be passed needle; got '" + n + "' instead.");
	return m[1];
}

//the index of the yarn column before needle n if making a stitch in direction d:
function yarnBeforeIndex(d, n) {
	if (d === '+') {
		return needleIndex(n) - 1;
	} else if (d === '-') {
		return needleIndex(n) + 1;
	} else {
		console.assert(d === '+' || d === '-', "Direction must be + or -.");
	}
}

//the index of the yarn just after needle n if making a stitch in direction d:
function yarnAfterIndex(d, n) {
	if (d === '+') {
		return needleIndex(n) + 1;
	} else if (d === '-') {
		return needleIndex(n) - 1;
	} else {
		console.assert(d === '+' || d === '-', "Direction must be + or -.");
	}
}


//--------------------------------------

function YarnCell() {
	this.y = 0;
	//port layout in cell:
	//       ^-      ^+
	//  +----|-----|----+
	//  |               |
	//- - x-   X- X+    x+ - +
	//  |               |
	//  +----|-----|----+
	//       v-      v+
	//
	// ('o' ports are in the same place as 'x' ports)
	// ('o' ports point toward us, 'x' point in)
	this.ports = {
		'^-':[], '^+':[],
		'-':[], 'x-':[], 'X-':[], 'X+':[], 'x+':[], '+':[],
		'o-':[], 'O-':[], 'O+':[], 'o+':[],
		'v-':[], 'v+':[]
	};
	this.segs = []; //like: {cn:'A', from:'^-', to:'x+'}
	this.dir = '';
}

YarnCell.prototype.addSeg = function YarnCell_addSeg(yarn, from, to) {
	console.assert((from == '') || from in this.ports, "Wanted be valid from port, got '" + from + "'.");
	console.assert((to == '') || to in this.ports, "Wanted be valid to port, got '" + to + "'.");
	this.segs.push({cn:yarn, from:from, to:to});
	if (from !== '') this.addOut_(from, yarn);
	if (to !== '') this.addOut_(to, yarn);
};

YarnCell.prototype.addOut_ = function YarnCell_addOut(dir, yarn) {
	console.assert(dir in this.ports, "Wanted be valid direction, got '" + dir + "'.");
	this.ports[dir].push(yarn);
};

YarnCell.prototype.canAbsorb = function YarnCell_canAbsorb(below) {
	//NOTE: doesn't take into account yarn starts! (Though I'm not 100% sure there is a way for this to go wrong.)
	//NOTE: doesn't take into account yarns crossing themselves! (Again, not sure this ever happens.)

	//Don't collapse if any side ports overlap:
	if (['-','+','x-','X-','X+','x+','o-','O-','O+','o+'].some(function(pn){
		return below.ports[pn].length && this.ports[pn].length;
	}, this)) {
		//console.log("  NO: overlap"); //DEBUG
		return false;
	}

	return true;
};

YarnCell.prototype.absorb = function YarnCell_absorb(below) {

	/*
	//DEBUG:
	console.log("Absorb:");
	//console.log(JSON.stringify(this.segs));
	//console.log(JSON.stringify(below.segs));
	console.log(
		"^" + JSON.stringify(this.ports['^-'])
		+ JSON.stringify(this.ports['^+'])
		+ " v"
		+ JSON.stringify(this.ports['v-'])
		+ JSON.stringify(this.ports['v+'])
		);
	console.log(
		"^" + JSON.stringify(below.ports['^-'])
		+ JSON.stringify(below.ports['^+'])
		+ " v"
		+ JSON.stringify(below.ports['v-'])
		+ JSON.stringify(below.ports['v+'])
		);
	*/


	let connect = { '-':{}, '+':{} };

	let segs = [];

	below.segs.forEach(function(seg){
		console.assert(['^-','^+'].indexOf(seg.from) === -1, "always top to");
		if (seg.to === '^-') {
			console.assert(!(seg.cn in connect['-']), "no dulicate exist please");
			connect['-'][seg.cn] = seg.from;
		} else if (seg.to === '^+') {
			console.assert(!(seg.cn in connect['+']), "no dulicate exist please");
			connect['+'][seg.cn] = seg.from;
		} else {
			segs.push(seg);
		}
	}, this);

	this.segs.forEach(function(seg){
		console.assert(['v-','v+'].indexOf(seg.to) === -1, "always bottom from");
		if (seg.from === 'v-') {
			console.assert(seg.cn in connect['-'], "must connect");
			seg.from = connect['-'][seg.cn];
			delete connect['-'][seg.cn];
		} else if (seg.from === 'v+') {
			console.assert(seg.cn in connect['+'], "must connect");
			seg.from = connect['+'][seg.cn];
			delete connect['+'][seg.cn];
		}
		segs.push(seg);
	}, this);

	for (let cn in connect['-']) {
		console.assert(false, "Segment '" + cn + "' is dangling on - side");
	}
	for (let cn in connect['+']) {
		console.assert(false, "Segment '" + cn + "' is dangling on + side");
	}

	//record port orders for later use:
	let orders = {'v-':[], 'v+':[]};
	for (let pn in this.ports) {
		if (pn === 'v-' || pn === 'v+') continue;
		orders[pn] = this.ports[pn].slice();
	}
	for (let pn in below.ports) {
		if (pn === '^-' || pn === '^+') continue;
		if (below.ports[pn].length === 0) continue;
		console.assert(orders[pn].length === 0, "no overlap");
		orders[pn] = below.ports[pn].slice();
	}

	//rebuild from segs:
	for (let pn in this.ports) {
		this.ports[pn].splice(0, this.ports[pn].length);
		console.assert(this.ports[pn].length === 0, "did clear");
	}

	this.segs.splice(0, this.segs.length);
	console.assert(this.segs.length === 0, "did clear");

	segs.forEach(function(seg){
		this.addSeg(seg.cn, seg.from, seg.to);
	}, this);

	//apply port orders:
	for (let pn in orders) {
		console.assert(this.ports[pn].length == orders[pn].length, "same count");
		this.ports[pn].forEach(function(cn){
			console.assert(orders[pn].indexOf(cn) !== -1, "same yarns");
		}, this);
		this.ports[pn] = orders[pn];
	}

	/*
	//DEBUG
	//console.log(" --> " + JSON.stringify(this.segs));
	console.log(" ---> " +
		"^" + JSON.stringify(this.ports['^-'])
		+ JSON.stringify(this.ports['^+'])
		+ " v"
		+ JSON.stringify(this.ports['v-'])
		+ JSON.stringify(this.ports['v+'])
		);
	*/

};

YarnCell.prototype.desc = function YarnCell_desc() {
	let bits = 0;
	bits |= (this.ports['-'].length ? 1 : 0);
	bits |= (this.ports['+'].length ? 2 : 0);
	bits |= (this.ports['v'].length ? 4 : 0);
	bits |= (this.ports['^'].length ? 8 : 0);
	const chars = [
		' ', '╴', '╶', '─',
		'╷', '╮', '╭', '┬',
		'╵', '╯', '╰', '┴',
		'│', '┤', '├', '┼'
	];
	return chars[bits];
};

function LoopCell(type) {
	this.type = type;
	this.y = 0;
	this.dir = '';
	this.ports = { '-':[], '+':[], 'v':[], '^':[], 'x':[], 'o':[] };
}

LoopCell.prototype.addOut = function LoopCell_addOut(dir, yarn) {
	console.assert(dir in this.ports, "Wanted be valid direction, got '" + dir + "'.");
	this.ports[dir].push(yarn);
};


LoopCell.prototype.canAbsorb = function LoopCell_canAbsorb(below) {
	return false;
};

LoopCell.prototype.desc = function LoopCell_desc() {
	const map = {
		m:'┄',
		t:'∧',
		k:'∩',
		x:'╻',
		X:'╹',
		s:'┰',
		S:'┸'
	};
	if (this.type in map) {
		return map[this.type];
	} else {
		return this.type;
	}
};

//--------------------------------------

function CellMachine() {
	this.carriers = []; //carriers, front-to-back. Each is {name:"A", after:{n:, d:}, index:}
	this.beds = {
		b:new Columns(),
		bs:new Columns(),
		fs:new Columns(),
		f:new Columns()
	};
	this.crosses = []; //<-- yarn crossings between beds
	this.topRow = 0;
	this.styles = {}; //<-- space-separated carrier sets => {color: , ...} objects; set with x-vis-color command

	this.racking = 0.0; //<-- racking, N or N + 0.25

	this.defaultStyles = {};
	this.currentSource = ""; //<-- current source line from ;!source: comments; will be passed 
};

//Helpers:

CellMachine.prototype.getCarrier = function CellMachine_getCarrier(cn) {
	let idx = -1;
	this.carriers.forEach(function(c,ci){
		if(c.name === cn){
			idx = ci;
		}
	}, this);
	console.assert(idx >= 0, "Carrier exists");
	return this.carriers[idx];
};

CellMachine.prototype.dump = function CellMachine_dump() {
	//dump to ascii grid.
	let minIndex = Infinity;
	let maxIndex = -Infinity;
	for (let bn in this.beds) {
		minIndex = Math.min(minIndex, this.beds[bn].minIndex);
		maxIndex = Math.max(maxIndex, this.beds[bn].maxIndex);
	}
	if (minIndex > maxIndex) return;
	console.log("Raster is [" + minIndex + "," + maxIndex + "]x[" + 0 + "," + this.topRow + "]:");
	
	let outRows = [];

	let rasterWidth = maxIndex+1-minIndex;
	['f','b'].forEach(function(bn) {
		let outIndex = 0;
		function outRow(row) {
			if (outIndex >= outRows.length) {
				outRows.push("");
			}
			if (outRows[outIndex] != "") outRows[outIndex] += " | ";
			outRows[outIndex] += row;
			outIndex += 1;
		}

		let raster = new Array(rasterWidth * (this.topRow+1));
		for (let i = minIndex; i <= maxIndex; ++i) {
			this.beds[bn].getColumn(i).forEach(function(c){
				let y = c.y;
				let x = i - minIndex;
				console.assert(typeof(raster[y * rasterWidth + x]) === 'undefined', "no stacks");
				raster[y * rasterWidth + x] = c.desc();
			});
		}

		let maxY = Math.min(2000, this.topRow); //DEBUG -- should be this.topRow
		for (let y = maxY; y >= 0; --y) {
			let row = "";
			for (let x = 0; x < rasterWidth; ++x) {
				if (typeof(raster[y * rasterWidth + x]) !== 'undefined') {
					row += raster[y * rasterWidth + x];
				} else {
					row += ' ';
				}
			}
			outRow(row);
		}
	}, this);

	console.log(outRows.join("\\n"));

};

CellMachine.prototype.addCells = function CellMachine_addCells(b, list, cross) {
	console.assert(b in this.beds, "Wanted valid bed, got '" + b + "'.");

	let y = this.topRow;

	if (typeof(cross) !== 'undefined') {
		let bi, fi;
        
		let bp = '';
		let fp = '';
		if (cross.b[0] === 'b' && cross.b2[0] === 'f') {
			bi = cross.i; fi = cross.i2;
			if ('port' in cross) bp = cross.port;
			if ('port2' in cross) fp = cross.port2;
		} else { console.assert(cross.b[0] === 'f' && cross.b2[0] === 'b', "must cross f <-> b");
			fi = cross.i; bi = cross.i2;
			if ('port' in cross) fp = cross.port;
			if ('port2' in cross) bp = cross.port2;
		}
		const px = {
			'':0.5,
			'o-':0.00, 'x-':0.00,
			'O-':0.25, 'X-':0.25,
			'O+':0.50, 'X+':0.50,
			'o+':0.75, 'x+':0.75
		};
		console.assert(bp in px && fp in px, "port names should exist");
        let bx = bi + px[bp];
		let fx = fi + px[fp];
		cross.bx = bx;
		cross.fx = fx;
		this.crosses.some(function(cross2){
			if (cross2.y < y) return true; //early out when reach earlier portion of list
			let bx2 = cross2.bx;
			let fx2 = cross2.fx;

			if (fx < fx2 && bx < bx2) return;
			if (fx > fx2 && bx > bx2) return;

			y = cross2.y + 1;
		});
	}

	list.forEach(function(icell){
		let bedName = ('bed' in icell ? icell.bed : b);
		{ //check column containing cell:
			let bed = this.beds[bedName];
			let column = bed.getColumn(icell.i);
			if (column.length) {
				let back = column[column.length-1];
				if (back.y >= y) {
					y = back.y;
					if (!icell.cell.canAbsorb(back)) {
						y = back.y + 1;
					}
				}
			}
		}
		{ //check sliders/hook of column containing cell:
			let bedName2 = (bedName.length == 2 ? bedName[0] : bedName + 's');
			console.assert(bedName2 in this.beds);
			let bed = this.beds[bedName2];
			let column = bed.getColumn(icell.i);
			if (column.length) {
				let back = column[column.length-1];
				if (back.y >= y) {
					y = back.y + 1;
				}
			}

		}
	}, this);

	list.forEach(function(icell){
		let bed = this.beds[('bed' in icell ? icell.bed : b)];
		icell.cell.y = y;
		icell.cell.styles = this.styles;
		let column = bed.getColumn(icell.i);

		function dump() {
			if ('v' in icell.cell.ports) {
				console.log("Adding " + JSON.stringify(icell.cell.ports['v']) + " over " + (column.length ? JSON.stringify(column[column.length-1].ports['^']) : "empty column"));
			} else {
				console.log("Adding "
					+ JSON.stringify(icell.cell.ports['v-'])
					+ " | " + JSON.stringify(icell.cell.ports['v+'])
					+ " over "
					+ (column.length ?
						JSON.stringify(column[column.length-1].ports['^-'])
						+ " | " + JSON.stringify(column[column.length-1].ports['^+'])
						: "empty column"));
			}
			return false;
		}

		//Add empty cells to hold trailing loops/yarns:
		if (icell.i % 2 === 0) {
			let cs = icell.cell.ports['v'];
			//had better be exactly the same stack from below:
			if (cs.length) {
				console.assert((column.length && JSON.stringify(column[column.length-1].ports['^']) === JSON.stringify(cs)) || dump(), "loops out should always be exactly loops in.");
				while (column[column.length-1].y + 1 < y) {
					let empty = new LoopCell('m');
					empty.y = column[column.length-1].y + 1;
					cs.forEach(function (cn) {
						empty.addOut('v', cn);
						empty.addOut('^', cn);
					});
					empty.styles = column[column.length-1].styles;
					column.push(empty);
				}
			} else {
				console.assert(column.length === 0 || column[column.length-1].ports['^'].length === 0 || dump(), "loops out should match loops in.");
			}
		} else {
			let csL = icell.cell.ports['v-'];
			let csR = icell.cell.ports['v+'];
			if (csL.length || csR.length) {
				console.assert((column.length
					&& JSON.stringify(column[column.length-1].ports['^-']) === JSON.stringify(csL)
					&& JSON.stringify(column[column.length-1].ports['^+']) === JSON.stringify(csR) ) || dump(), "yarn out should always be exactly yarn in.");
				//had better be exactly the same stack from below:
				while (column[column.length-1].y + 1 < y) {
					let empty = new YarnCell();
					empty.y = column[column.length-1].y + 1;
					csL.forEach(function (cn) {
						empty.addSeg(cn, 'v-', '^-');
					});
					csR.forEach(function (cn) {
						empty.addSeg(cn, 'v+', '^+');
					});
					empty.styles = column[column.length-1].styles;
					column.push(empty);
				}
			} else {
				console.assert(column.length === 0 || (
					column[column.length-1].ports['^-'].length === 0
					&& column[column.length-1].ports['^+'].length === 0
					) || dump(), "yarns out should always be exactly yarns in.");
			}

		}
		if (column.length) {
			let back = column[column.length-1];
			if (back.y === y) {
				icell.cell.absorb(back);
				column.pop();
			}
		}
		icell.cell.source = this.currentSource;
		column.push(icell.cell);
	}, this);

	this.topRow = y;

	if (typeof(cross) !== 'undefined') {
		cross.y = y;
		cross.styles = this.styles;
		//DEBUG: console.log(cross.b + cross.i + " -> " + cross.b2 + cross.i2 + " @ " + cross.y + " " + JSON.stringify(cross.yarns));
		this.crosses.unshift(cross); //keep list sorted in descending order
	}
};

//helper: order port based on carrier order:
CellMachine.prototype.sortPort = function(port) {
	let me = this;
	port.sort(function(a,b){ return me.getCarrier(a).index - me.getCarrier(b).index; });
	for (let i = 1; i < port.length; ++i) {
		console.assert(this.getCarrier(port[i-1]).index < this.getCarrier(port[i]).index, "port is, indeed, sorted.");
	}
};

//bring carriers to *before* n in direction d:
CellMachine.prototype.bringCarriers = function CellMachine_bringCarriers(d, n, cs) {
	cs.forEach(function(cn){
		console.assert('in' in this.getCarrier(cn), "Can only bring carriers that are in.");
	}, this);

	//New: gather up carriers and move 'em on over, ending with upward yarn on the proper needle and everything.
	if (cs.length === 0) return;

	//goal: move all carriers to the given side of the given (front bed) index:
	let targetIndex;
	let targetSide;
	//ports used in case of crossing:
	let crossFrom = '';
	let crossTo = '';
	if (needleBed(n)[0] === 'f') {
		targetIndex = yarnBeforeIndex(d, n);
		targetSide = d;
	} else { console.assert(needleBed(n)[0] === 'b', "must be on 'f*' or 'b*' bed.");
		//pick the index across from the needle's before at the current racking:
		targetIndex = yarnBeforeIndex(d, 'f' + (needleIndex(n)/2 + Math.floor(this.racking)));
		if (this.racking === Math.floor(this.racking)) {
			crossFrom = 'x' + d;
			crossTo = 'o' + d;
			targetSide = d;
		} else {
			console.assert(Math.floor(this.racking) + 0.25 === this.racking, "Integer or quarter pitch only.");
			//at quarter pitch, the bins line up a bit differently:
			//       +|b0|-      +|b1|-
			// +|f0|-      +|f1|-      +|
			if (d === '+') {
				targetIndex += 2; //(b0,+) would yield the bin left of f0, move to right
				targetSide = '-'; //target left side
				crossFrom = 'X-'; //cross on inside of lanes
				crossTo = 'o+'; //arrive at edge (not that it matters)
			} else {
				//(b0,-) would yield the bin right of f0
				targetSide = '+'; //target right side of bin
				crossFrom = 'X+'; //cross on inside of lanes
				crossTo = 'o-'; //arrive at edge (not that it matters)
			}
		}
	}

	//figure out range of where carriers are parked:
	let minIndex = targetIndex;
	let maxIndex = targetIndex;
	cs.forEach(function(cn){
		let c = this.getCarrier(cn);
		if (c.after) {
			console.assert(needleBed(c.after.n) === 'f', "Carriers must always be parked on the front.");
			let index = yarnAfterIndex(c.after.d, c.after.n);
			minIndex = Math.min(minIndex, index);
			maxIndex = Math.max(maxIndex, index);
		}
	}, this);

	let cells = [];

	//left-to-right sweep:
	let movingRight = [];
	for (let i = minIndex; i < targetIndex; ++i) {
		let front = this.beds['f'].getColumn(i);

		if (i % 2 === 0) {
			//loop tile
			let up = (front.length ? front[front.length-1].ports['^'] : []);

			let miss = new LoopCell('m');
			miss.dir = '+';
			up.forEach(function(cn){
				miss.addOut('v', cn);
				miss.addOut('^', cn);
			}, this);
			movingRight.forEach(function(cn) {
				miss.addOut('-', cn);
				miss.addOut('+', cn);
			}, this);
			cells.push({i:i, cell:miss});
		} else {
			//yarn tile
			let cell = new YarnCell();
			cell.dir = '+';
			let movingFrom = {};
			movingRight.forEach(function(cn){
				movingFrom[cn] = '-';
			});

			['-','+'].forEach(function(side){
				let up = (front.length ? front[front.length-1].ports['^'+side] : []);
				
				up.forEach(function(cn){
					if (cs.indexOf(cn) === -1) {
						cell.addSeg(cn, 'v'+side, '^'+side);
					} else {
						movingFrom[cn] = 'v'+side;
						console.assert(movingRight.indexOf(cn) === -1, "can't get a yarn twice");
						movingRight.push(cn);
					}
				}, this);
			}, this);

			movingRight.sort(function(a,b){
				return cs.indexOf(a) - cs.indexOf(b);
			});
			for (let i = 1; i < movingRight.length; ++i) {
				console.assert(cs.indexOf(movingRight[i-1]) < cs.indexOf(movingRight[i]), "the plating sort is working.");
			}
			movingRight.forEach(function(cn){
				cell.addSeg(cn, movingFrom[cn], '+');
			}, this);

			this.sortPort(cell.ports['v+']);
			this.sortPort(cell.ports['v-']);

			cells.push({i:i, cell:cell});
		}
	}

	//right-to-left sweep:
	let movingLeft = [];
	for (let i = maxIndex; i > targetIndex; --i) {
		let front = this.beds['f'].getColumn(i);

		if (i % 2 === 0) {
			//loop tile
			let up = (front.length ? front[front.length-1].ports['^'] : []);

			let miss = new LoopCell('m');
			miss.dir = '-';
			up.forEach(function(cn){
				miss.addOut('v', cn);
				miss.addOut('^', cn);
			}, this);
			movingLeft.forEach(function(cn) {
				miss.addOut('+', cn);
				miss.addOut('-', cn);
			}, this);
			cells.push({i:i, cell:miss});
		} else {
			//yarn tile
			let cell = new YarnCell();
			cell.dir = '-';
			let movingFrom = {};
			movingLeft.forEach(function(cn){
				movingFrom[cn] = '+';
			});

			['-','+'].forEach(function(side){
				let up = (front.length ? front[front.length-1].ports['^'+side] : []);
				
				up.forEach(function(cn){
					if (cs.indexOf(cn) === -1) {
						cell.addSeg(cn, 'v'+side, '^'+side);
					} else {
						movingFrom[cn] = 'v'+side;
						console.assert(movingLeft.indexOf(cn) === -1, "can't get a yarn twice");
						movingLeft.push(cn);
					}
				}, this);
			}, this);

			movingLeft.sort(function(a,b){
				return cs.indexOf(a) - cs.indexOf(b);
			});
			for (let i = 1; i < movingLeft.length; ++i) {
				console.assert(cs.indexOf(movingLeft[i-1]) < cs.indexOf(movingLeft[i]), "the plating sort is working.");
			}
			movingLeft.forEach(function(cn){
				cell.addSeg(cn, movingFrom[cn], '-');
			}, this);

			this.sortPort(cell.ports['v+']);
			this.sortPort(cell.ports['v-']);

			cells.push({i:i, cell:cell});
		}
	}

	{ //turn everything upward:
		let turn = new YarnCell();
		let front = this.beds['f'].getColumn(targetIndex);
		let upLeft = (front.length ? front[front.length-1].ports['^-'] : []);
		let upRight = (front.length ? front[front.length-1].ports['^+'] : []);

		let outSide = '^' + targetSide;
		upLeft.forEach(function(cn){
			if (cs.indexOf(cn) !== -1) {
				turn.addSeg(cn, 'v-', outSide);
			} else {
				turn.addSeg(cn, 'v-', '^-');
			}
		}, this);
		upRight.forEach(function(cn){
			if (cs.indexOf(cn) !== -1) {
				turn.addSeg(cn, 'v+', outSide);
			} else {
				turn.addSeg(cn, 'v+', '^+');
			}
		}, this);
		movingLeft.forEach(function(cn){
			turn.addSeg(cn, '+', outSide);
		}, this);
		movingRight.forEach(function(cn){
			turn.addSeg(cn, '-', outSide);
		}, this);

		//start any carriers not already mentioned:
		cs.forEach(function(cn){
			if (turn.ports[outSide].indexOf(cn) === -1) {
				turn.addSeg(cn, '', outSide);
				//add an 'after' field just to be sure:
				let c = this.getCarrier(cn);
				console.assert(!('after' in c), "if not gotten, must not have been used yet");
				c.after = {d:(targetSide === '+' ? '-' : '+'), n:'f' + Math.floor(targetIndex/2)};
			}
		}, this);
		this.sortPort(turn.ports[outSide]);
		cells.push({i:targetIndex, cell:turn});
	}
	/*
	//DEBUG:
	console.log("----");
	cells.forEach(function(cell){
		if ('^-' in cell.cell.ports) {
			console.log(
				"^" + JSON.stringify(cell.cell.ports['^-'])
				+ JSON.stringify(cell.cell.ports['^+'])
				+ " v"
				+ JSON.stringify(cell.cell.ports['v-'])
				+ JSON.stringify(cell.cell.ports['v+'])
				);
		}
	});
	console.log(cells); //DEBUG
	*/

	this.addCells('f', cells);

	//if needed, bridge to back:
	if (needleBed(n) !== 'f') {
		console.assert(needleBed(n) === 'b', "only f/b supported.");

		//make bridge to the back bed:
		let cells = [];
		let toBack = new YarnCell();
		toBack.dir = d;

		let front = this.beds['f'].getColumn(targetIndex);

		//console.log(JSON.stringify(front)); //DEBUG
		let found = 0;
		['-','+'].forEach(function(side){
			let up = (front.length ? front[front.length-1].ports['^'+side] : []);
			//console.log(side + ": " + JSON.stringify(up)); //DEBUG
			up.forEach(function(cn){
				if (cs.indexOf(cn) !== -1) {
					console.assert(targetSide === side, "all yarns should be on correct side");
					++found;
				} else {
					toBack.addSeg(cn, 'v'+side, '^'+side);
				}
			}, this);
		}, this);
		//console.log(cs); //DEBUG
		console.assert(found === cs.length, "got all carriers");

		cs.forEach(function(cn){
			toBack.addSeg(cn, 'v'+targetSide, crossFrom);
		}, this);

		cells.push({bed:'f', i:targetIndex, cell:toBack});

		let fromFront = new YarnCell();
		cs.forEach(function(cn){
			fromFront.addSeg(cn, crossTo, '^'+d); //not targetSide because of quarter pitch racking
		}, this);

		cells.push({bed:'b', i:yarnBeforeIndex(d,n), cell:fromFront});
		const cross = {
			yarns:cs.slice(),
			b:'f', i:targetIndex, port:crossFrom,
			b2:'b', i2:yarnBeforeIndex(d,n), port2:crossTo,
			type:'y'
		};
		this.addCells('f', cells, cross);
	}

	//mark carriers:
	cs.forEach(function(cn){
		let c = this.getCarrier(cn);
		console.assert('after' in c, "All moved carriers should be after something.");
		delete c.after;
		//mark all carriers as before something, since they just got moved:
		c.before = {d:d, n:n};
	}, this);
	

};

CellMachine.prototype.makeTurnBefore = function CellMachine_makeTurnBefore(d, n, cs, cells) {
	//to be used after bringCarriers -- makes a turn containing all the carriers in cs,
	//stores it into cells.

	//Turn carriers toward the needle:
	if (cs.length) {
		let turn = new YarnCell();
		turn.dir = d;

		let column = this.beds[needleBed(n)].getColumn(yarnBeforeIndex(d,n));
		console.assert(column.length, "carriers must be here already");
		let turned = 0;
		['-','+'].forEach(function(side){
			column[column.length-1].ports['^'+side].forEach(function (cn) {
				if (cs.indexOf(cn) === -1) {
					turn.addSeg(cn, 'v'+side, '^'+side);
				} else {
					console.assert(side === d, "should already be on the right side");
					++turned;
					turn.addSeg(cn, 'v'+side, d);
				}
			}, this);
		}, this);
		console.assert(turned === cs.length, "turned all the yarns");
		cells.push({i:yarnBeforeIndex(d, n), cell:turn});
	}


};


CellMachine.prototype.makeAfter = function CellMachine_makeAfter(d, n, cs, cells, cross) {
	//to be used after building the yarn face

	//turn carriers back up:
	if (cs.length) {
		let turn = new YarnCell();
		turn.dir = d;

		let column = this.beds[needleBed(n)].getColumn(yarnAfterIndex(d,n));
		if (column.length) {
			['-','+'].forEach(function(side){
				column[column.length-1].ports['^'+side].forEach(function (cn) {
					console.assert(cs.indexOf(cn) === -1, "shouldn't run into same yarn");
					turn.addSeg(cn, 'v'+side, '^'+side);
				}, this);
			}, this);
		}

		let outSide = (d === '+' ? '-' : '+');

		cs.forEach(function(cn){
			turn.addSeg(cn, outSide, '^'+outSide);
		}, this);
		this.sortPort(turn.ports['^'+outSide]);
        cells.push({i:yarnAfterIndex(d, n), cell:turn});
	}
//    if (typeof(cross) === 'undefined'){
//        this.addCells(needleBed(n), cells, cross);
//    }
	this.addCells(needleBed(n), cells, cross);

	let frontD;
	let frontN;
	let crossTo = '';
	let crossFrom = '';

	//mark carriers:
	if (needleBed(n)[0] === 'f') {
		frontD = d;
		frontN = n;
	} else { console.assert(needleBed(n)[0] === 'b', "Only f/b at the moment");
		frontD = d;
		if (this.racking === Math.floor(this.racking)) {
			//aligned racking:
			frontN = 'f' + (needleIndex(n)/2 + Math.floor(this.racking));
			crossFrom = 'o' + (d === '+' ? '-' : '+');
			crossTo   = 'x' + (d === '+' ? '-' : '+');
		} else { console.assert(Math.floor(this.racking)+0.25 === this.racking, "quarter pitch please");
			//unaligned (e.g. quarter pitch) racking:
			if (d === '+') {
				frontN = 'f' + (needleIndex(n)/2 + Math.floor(this.racking) + 1);
				frontD = '-';
				crossFrom = 'o-';
				crossTo   = 'X+';
			} else { console.assert(d === '-', "+/- only");
				frontN = 'f' + (needleIndex(n)/2 + Math.floor(this.racking));
				frontD = '+';
				crossFrom = 'o+';
				crossTo   = 'X-';
			}
		}

		if (cs.length) {
			//detour: also add bridge from back bed

			let cells = [];
			let toFront = new YarnCell();
			toFront.dir = d;
			cs.forEach(function(cn){
				toFront.addSeg(cn,'v' + (d === '+' ? '-' : '+'), crossFrom);
			}, this);

			cells.push({bed:'b', i:yarnAfterIndex(d,n), cell:toFront});

			let fromBack = new YarnCell();
			fromBack.dir = d;

			let front = this.beds['f'].getColumn(yarnAfterIndex(frontD, frontN));
			['-','+'].forEach(function(side){
				(front.length ? front[front.length-1].ports['^' + side] : []).forEach(function(cn) {
					console.assert(cs.indexOf(cn) === -1, "shouldn't be over here");
					fromBack.addSeg(cn, 'v'+side, '^'+side);
				}, this);
			}, this);

			cs.forEach(function(cn){
				fromBack.addSeg(cn, crossTo, '^' + (frontD === '+' ? '-' : '+'));
			}, this);
			this.sortPort(fromBack.ports['^' + (frontD === '+' ? '-' : '+')]);

			cells.push({bed:'f', i:yarnAfterIndex(frontD, frontN), cell:fromBack});

			const cross = {
				yarns:cs.slice(),
				b:'b', i:yarnAfterIndex(d,n), port:crossFrom,
				b2:'f', i2:yarnAfterIndex(frontD,frontN), port2:crossTo,
				type:'y'
			};
			this.addCells('f', cells, cross);
		}
	}

	//record 'after' info:
	cs.forEach(function(cn){
		let c = this.getCarrier(cn);
		console.assert('before' in c, "must have been brought");
		console.assert(!('after' in c), "must have been brought, thus no after");
		delete c.before;
		c.after = {d:frontD, n:frontN};
	}, this);


};


//Required functions:
CellMachine.prototype.source = function CellMachine_source(source) {
	this.currentSource = source;
};

CellMachine.prototype.setCarriers = function CellMachine_setCarriers(carriers) {
	function makeStyle(cn, ci) {
		//let's do rainbow around full-saturation colors, assuming 10 carriers.
		let hue = (Math.floor((ci*5.5)%10) + 0.5) / 10.0 * 6.0;
		let r, g, b;
		if (hue < 1.0) {
			r = 1.0;
			g = (hue - 0.0);
			b = 0.0
		} else if (hue < 2.0) {
			r = 1.0 - (hue - 1.0);
			g = 1.0;
			b = 0.0;
		} else if (hue < 3.0) {
			r = 0.0;
			g = 1.0;
			b = (hue - 2.0);
		} else if (hue < 4.0) {
			r = 0.0;
			g = 1.0 - (hue - 3.0);
			b = 1.0;
		} else if (hue < 5.0) {
			r = (hue - 4.0);
			g = 0.0;
			b = 1.0;
		} else { /* (hue < 6.0) */
			r = 1.0;
			g = 0.0;
			b = 1.0 - (hue - 5.0);
		}

		function h2(f) {
			let val = Math.max(0, Math.min(255, Math.round(f * 255))).toString(16);
			if (val.length < 2) val = "0" + val;
			console.assert(val.length === 2, "h2 should always produce a pair of hex digits, darn it");
			return val;
		}

		return {color:'#' + h2(r) + h2(g) + h2(b) }
	};

	console.assert(this.carriers.length === 0, "Shouldn't set carriers twice.");
	carriers.forEach(function(c,ci){
		this.carriers.push({name:c, index:ci});
		this.styles[c] = makeStyle(c, ci);
	}, this);
	this.defaultStyles = this.styles;
};

CellMachine.prototype.in = function CellMachine_in(cs) {
	cs.forEach(function(cn){
		let c = this.getCarrier(cn);
		console.assert(!('in' in c), "Can't 'in' carrier that's not out.");
		c.in = true;
	}, this);
};
CellMachine.prototype.out = function CellMachine_out(cs) {
	cs.forEach(function(cn){
		let c = this.getCarrier(cn);
		console.assert(('in' in c), "Can't 'out' carrier that's not in.");
		delete c.in;
		if ('after' in c) {
			console.assert(needleBed(c.after.n) === 'f', "carriers are always parked on the front bed.");
			let column = this.beds[needleBed(c.after.n)].getColumn(yarnAfterIndex(c.after.d,c.after.n));
			console.assert(column.length, "can't take a carrier out of an empty yarn column");
			let cell = column[column.length-1];

			//build a new cell that takes out (just) this yarn:
			let csL = cell.ports['^-'];
			let csR = cell.ports['^+'];
			let found = false;
			let newCell = new YarnCell();
			csL.forEach(function (cn2) {
				if (cn2 === cn) {
					console.assert(c.after.d === '+', "carrier in proper column");
					console.assert(!found, "only one instance of carrier");
					newCell.addSeg(cn, 'v-', '');
					found = true;
				} else {
					newCell.addSeg(cn2, 'v-', '^-');
				}
			});
			csR.forEach(function (cn2) {
				if (cn2 === cn) {
					console.assert(c.after.d === '-', "carrier in proper column");
					console.assert(!found, "only one instance of carrier");
					newCell.addSeg(cn, 'v+', '');
					found = true;
				} else {
					newCell.addSeg(cn2, 'v+', '^+');
				}
			});
			console.assert(found, "exactly one seg");
			newCell.styles = cell.styles;

			this.addCells(needleBed(c.after.n), [{i:yarnAfterIndex(c.after.d, c.after.n), cell:newCell}]);

			delete c.after;
		}
	}, this);
};
CellMachine.prototype.inhook = function CellMachine_inhook(cs) {
	this.in(cs); //hook doesn't matter for this code
};
CellMachine.prototype.releasehook = function CellMachine_releasehook(cs) { /* nothing */ };
CellMachine.prototype.outhook = function CellMachine_outhook(cs) {
	this.out(cs); //hook doesn't matter for this code
};

//yarn appears just before location n in direction d:
CellMachine.prototype.yarnInEdge = function CellMachine_yarnInEdge(d, n, cs) {

	{ //HACK: if column containing n isn't empty, bump topRow to be above it:
		const column = this.beds[needleBed(n)].getColumn(needleIndex(n));
		if (column.length) {
			this.topRow = Math.max(this.topRow, column[column.length-1].y + 1);
		}
	}

	this.in(cs);

	cs.forEach(function(cn) {
		let c = this.getCarrier(cn);
		c.before = true; //HORRIBLE HACK (makeAfter complains if carrier isn't '.before')
	}, this);
	const beforeN = (d === '-' ? nextNeedle(n) : previousNeedle(n));
	this.makeAfter(d, beforeN, cs, []);
};

//yarn vanishes just after location n in direction d:
CellMachine.prototype.yarnOutEdge = function CellMachine_yarnOutEdge(d, n, cs) {
	const afterN = (d === '+' ? nextNeedle(n) : previousNeedle(n));
	this.bringCarriers(d, afterN, cs);
	//more HACKS to fix up yarn carrier metadata:
	cs.forEach(function(cn){
		let c = this.getCarrier(cn);
		delete c.before;
		c.after = {d:(d === '+' ? '-' : '+'), n:afterN};
	}, this);
	this.out(cs);
}

CellMachine.prototype.stitch = function CellMachine_stitch(l, t) {
	//TODO: set leading / stitch values.
};
CellMachine.prototype.rack = function CellMachine_rack(r) {
	if (typeof(r) !== "number") throw "Racking must be a number.";
	if (!(Math.floor(r) === r || Math.floor(r) + 0.25 === r)) throw "Racking must be an integer or an integer plus 0.25";
	this.racking = r;
};

CellMachine.prototype.loopInEdge = function CellMachine_loopInEdge(d, n, cs) {
	/*this.yarnInEdge(d,n,cs);
	this.tuck(d,n,cs);
	this.yarnOutEdge(d,n,cs); //TODO: advance
	*/

	//build a special 'loop in' face:
	let cell = new LoopCell('i');

	//add loop inputs from the column:
	let c = this.beds[needleBed(n)].getColumn(needleIndex(n));
	if (c.length) {
		c[c.length-1].ports['^'].forEach(function (cn) {
			cell.addOut('v', cn);
		});
	}

	//add knit yarns:
	cs.slice().reverse().forEach(function(cn){
		cell.addOut((d === '+' ? '-' : '+'), cn);
		cell.addOut('^', cn);
		cell.addOut(d, cn);
	}, this);


	this.knitTuck('+', n, [], cell);
};

CellMachine.prototype.loopOutEdge = function CellMachine_loopOutEdge(n) {
	//build a special 'loop out' face:
	let out = new LoopCell('o');

	//add loop inputs from the column:
	let c = this.beds[needleBed(n)].getColumn(needleIndex(n));
	if (c.length) {
		c[c.length-1].ports['^'].forEach(function (cn) {
			out.addOut('v', cn);
		});
	}

	this.knitTuck('+', n, [], out);
};

CellMachine.prototype.knitTuck = function CellMachine_knitTuck(d, n, cs, knitTuck) {
	//Bring carriers on over:
	this.bringCarriers(d, n, cs);

	let cells = [];

	//Turn carriers toward the needle:
	this.makeTurnBefore(d, n, cs, cells);

	//add the face:
	cells.push({i:needleIndex(n), cell:knitTuck});

	//Do clean-up and marking:
	this.makeAfter(d, n, cs, cells);

};

CellMachine.prototype.knit = function CellMachine_knit(d, n, cs) {
	//build a knit face:
	let knit = new LoopCell('k');
	if (cs.length) knit.dir = d;

	//add loop inputs from the column:
	let c = this.beds[needleBed(n)].getColumn(needleIndex(n));
	if (c.length) {
		c[c.length-1].ports['^'].forEach(function (cn) {
			knit.addOut('v', cn);
		});
	}

	cs.slice().reverse().forEach(function(cn){
		knit.addOut((d === '+' ? '-' : '+'), cn);
		knit.addOut('^', cn);
		knit.addOut(d, cn);
	}, this);

	this.knitTuck(d, n, cs, knit);
};

CellMachine.prototype.tuck = function CellMachine_tuck(d, n, cs) {
	//build a tuck face:
	let tuck = new LoopCell('t');
	if (cs.length) tuck.dir = d;

	function addLoops() {
		//add loop inputs from the column:
		let c = this.beds[needleBed(n)].getColumn(needleIndex(n));
		//NOTE: need to mind the back-to-front ordering!
		if (c.length) {
			c[c.length-1].ports['^'].forEach(function (cn) {
				tuck.addOut('v', cn);
				tuck.addOut('^', cn);
			});
		}
	}

	if (needleBed(n) === 'b') addLoops.call(this);

	cs.slice().reverse().forEach(function(cn){
		tuck.addOut((d === '+' ? '-' : '+'), cn);
		tuck.addOut('^', cn);
		tuck.addOut(d, cn);
	}, this);

	if (needleBed(n) === 'f') addLoops.call(this);

	this.knitTuck(d, n, cs, tuck);
};

CellMachine.prototype.split = function CellMachine_split(d, n, n2, cs) {
	//TODO: splitting *nothing* is the same as tucking.

	//Bring carriers on over:
	this.bringCarriers(d, n, cs);

	let cells = [];

	//Turn carriers toward the needle:
	this.makeTurnBefore(d, n, cs, cells);

	//add a pair of faces:
	let xferFrom = new LoopCell((cs.length ? 's' : 'x'));
	if (cs.length) xferFrom.dir = d;

	cs.slice().reverse().forEach(function(cn){
		xferFrom.addOut((d === '+' ? '-' : '+'), cn);
		xferFrom.addOut('^', cn);
		xferFrom.addOut(d, cn);
	}, this);

	cells.push({i:needleIndex(n), cell:xferFrom});

	let xferTo = new LoopCell((cs.length ? 'S' : 'X'));
	if (cs.length) xferTo.dir = d;

	cells.push({bed:needleBed(n2), i:needleIndex(n2), cell:xferTo});

	let fromPort = (needleBed(n)[0] === 'f' ? 'x' : 'o');
	let toPort = (needleBed(n)[0] === 'f' ? 'o' : 'x');

	const cross = {
		yarns:[],
		b:needleBed(n), i:needleIndex(n),
		b2:needleBed(n2), i2:needleIndex(n2),
		type:(cs.length === 0 ? 'x' : 's')
	};
	console.assert('i' in cross && 'i2' in cross, "cross should have indices for from and to");

	function addToLoops() {
		//add loops under the target:
		let c2 = this.beds[needleBed(n2)].getColumn(needleIndex(n2));
		if (c2.length) {
			c2[c2.length-1].ports['^'].forEach(function (cn) {
				xferTo.addOut('v', cn);
				xferTo.addOut('^', cn);
			});
		}
	}

	if (needleBed(n2)[0] === 'b') addToLoops.call(this);

	//add loop connections from the column:
	let c = this.beds[needleBed(n)].getColumn(needleIndex(n));
	if (c.length) {
		c[c.length-1].ports['^'].forEach(function (cn) {
			xferFrom.addOut('v', cn);
			xferFrom.addOut(fromPort, cn);
			xferTo.addOut(toPort, cn);
			xferTo.addOut('^', cn);
			cross.yarns.push(cn); //<-- add yarn to crossing
		});
	}

	if (needleBed(n2)[0] === 'f') addToLoops.call(this);

	//Do clean-up and marking:
	this.makeAfter(d, n, cs, cells, cross);
};

CellMachine.prototype.miss = function CellMachine_miss(d, n, cs) {
	//build a miss face:
	let miss = new LoopCell('m');

	//add loop inputs from the column:
	let c = this.beds[needleBed(n)].getColumn(needleIndex(n));
	if (c.length) {
		c[c.length-1].ports['^'].forEach(function (cn) {
			miss.addOut('v', cn);
			miss.addOut('^', cn);
		});
	}

	cs.slice().reverse().forEach(function(cn){
		miss.addOut((d === '+' ? '-' : '+'), cn);
		miss.addOut(d, cn);
	}, this);

	this.knitTuck(d, n, cs, miss);
};

CellMachine.prototype.pause = function CellMachine_pause() { /* nothing */ };

CellMachine.prototype['x-stitch-number'] = function Cellmachine_x_stitch_number(args) { };

CellMachine.prototype['x-vis-color'] = function Cellmachine_x_vis_color(args) {
	let toks = Array.from(arguments);
	let color = toks.shift();
	let cs = toks;
	let key = cs.join(' ');

	//colors gets copied before update (so that cells can reference colors at their moment of creation):
	let oldStyles = this.styles;
	this.styles = {};
	Object.assign(this.styles, oldStyles);

	//update colors:
	if (color === 'auto') {
		if (key in this.defaultStyles) {
			this.styles[key] = this.defaultStyles[key]
		} else {
			delete this.styles[key];
		}
	} else {
		this.styles[key] = {color:color};
	}
};

//used to stretch loops/yarns to the current topRow:
CellMachine.prototype.stretchLoops = function CellMachine_stretchLoops() {
	this.topRow += 1;
	let y = this.topRow;
	for (let b in this.beds) {
		let bed = this.beds[b];
		for (let i = bed.minIndex; i <= bed.maxIndex; ++i) {
			let column = bed.getColumn(i, false);
			if (column === null) continue;
			if (column.length === 0) continue;

			if (i % 2 === 0) {
				let cs = column[column.length-1].ports['^'];
				if (cs.length === 0) continue;

				while (column[column.length-1].y < y) {
					let empty = new LoopCell('m');
					empty.y = column[column.length-1].y + 1;
					cs.forEach(function (cn) {
						empty.addOut('v', cn);
						empty.addOut('^', cn);
					});
					empty.styles = column[column.length-1].styles;
					column.push(empty);
				}
			} else {
				let csL = column[column.length-1].ports['^-'];
				let csR = column[column.length-1].ports['^+'];
				if (csL.length === 0 && csR.length === 0) continue;

				while (column[column.length-1].y < y) {
					let empty = new YarnCell();
					empty.y = column[column.length-1].y + 1;
					csL.forEach(function (cn) {
						empty.addSeg(cn, 'v-', '^-');
					});
					csR.forEach(function (cn) {
						empty.addSeg(cn, 'v+', '^+');
					});
					empty.styles = column[column.length-1].styles;
					column.push(empty);
				}
			}

		}
	}
};

if (typeof(module) !== "undefined") {
	module.exports.CellMachine = CellMachine;
}
`;function Ar(e,t,{compact:n=!0}={}){let r=[],i=[],a=0,{parseKnitout:o,CellMachine:s}=e({log(e){let t=String(e);t.startsWith(`Parse Error`)&&r.push(t),(t.startsWith(`Parse Warning`)||t.startsWith(`Found a DOS`))&&i.push(t)},warn:(...e)=>i.push(e.join(` `)),error:(...e)=>r.push(e.join(` `)),assert:(e,t)=>{e||r.push(`CellMachine line `+(a+1)+`: `+(t??`assertion`))}},void 0),c=new s,l=c.source.bind(c),u=0;c.source=e=>{if(a=e,l(e),!n||++u%256)return;let t=c.topRow;for(let e of Object.values(c.beds))for(let n of e.storage){let e=n.at(-1);e&&(n.length=1,n[0]=e,e.y<t-1&&(e.y=t-1))}let r=c.crosses.findIndex(e=>e.y<t);r>=0&&(c.crosses.length=r)};try{o(t,c,!0)}catch(e){r.push(`CellMachine exception at line `+(a+1)+`: `+String(e))}return{accepted:!r.length,errors:r,warnings:i}}let jr=Function(`console`,`module`,Or+`
`+kr+`
return {parseKnitout, CellMachine};`),Mr=e=>Ar(jr,e);function Nr(e,t,n,r){var i=!0;for(let t=0;t<e.length;t++)e[t]!=0&&(i=!1);if(!i){for(let t=0;t<e.length;t++)r(`f`,t,`b`,t);for(var a=t;a<=n;){for(let t=0;t<e.length;t++)e[t]==a&&r(`b`,t,`f`,t+a);a++}}}function Pr(e,t,n,r){let i=[],a=e.rows.map(e=>e.spans.map(()=>[])),o=(t,n,r,a)=>i.push({level:`error`,code:t,message:n,panel:e.panel,row:r,column:a}),s=N(t),c=(e.width-1)*s+1+(r&&s===2?1:0);(!Number.isInteger(e.width)||e.width<1||!e.rows.length||!e.rows[0].spans.length)&&o(`empty-chart`,`Give this panel a positive width and a cast-on edge.`),c>t.needles&&o(`bed-too-narrow`,`This panel needs ${c} needles on a ${t.needles}-needle bed.`),(!Number.isInteger(e.quantity)||e.quantity<1)&&o(`invalid-quantity`,`The panel quantity must be a positive whole number.`),e.stitchesPer10cm>0&&e.rowsPer10cm>0&&Number.isFinite(e.stitchesPer10cm+e.rowsPer10cm)||o(`invalid-chart-gauge`,`Give the chart a positive stitch and row gauge.`),(!n.length||n.length>Math.min(4,t.carriers.length)||n.some(e=>!e||/[\r\n]/.test(e)))&&o(`invalid-palette`,`Choose one to four yarn colours that fit the available carriers.`);for(let t=0;t<e.rows.length;++t){let r=e.rows[t];if(r.ops.length!==e.width||r.colors.length!==e.width){o(`invalid-row-width`,`The stitches and colours must both cover the chart width.`,t);continue}let s=0,c=!1;for(let[t,n]of r.spans)(!Number.isInteger(t)||!Number.isInteger(n)||t<s||n<=t||n>e.width)&&(c=!0),s=n;if(c){o(`invalid-span`,`Spans must be ordered, disjoint and inside the chart.`,t);continue}let l=r.spans.map(()=>/* @__PURE__ */ new Set),u=0;for(let i=0;i<e.width;++i){for(;u<r.spans.length&&i>=r.spans[u][1];)++u;let e=u<r.spans.length&&i>=r.spans[u][0],a=r.ops[i],s=r.colors[i];if(!e){if(a!==null||s!==null){o(`inactive-stitch`,`Leave stitches and colours outside the span empty.`,t,i);break}}else if(a!==`k`&&a!==`p`&&a!==`t`){o(`invalid-stitch`,`Every active column needs a knit, purl or tuck stitch.`,t,i);break}else if(s===null||!Number.isInteger(s)||s<0||s>=n.length){o(`invalid-color`,`Choose a palette colour for every active stitch.`,t,i);break}else l[u].add(s)}if(l.some(e=>e.size>2)?o(`too-many-colors-in-row`,`Use at most two yarn colours in one continuous row.`,t):l.length>1&&new Set(l.flatMap(e=>[...e])).size>2&&i.push({level:`info`,code:`too-many-colors-in-row`,panel:e.panel,row:t,message:`The separate sides of this row use different colour pairs and will be worked separately.`}),!t)continue;let d=e.rows[t-1].spans;r.spans.forEach(([e,n],r)=>{let i=d.flatMap(([t,r],i)=>e<r&&t<n?[i]:[]);i.length===1?a[t-1][i[0]].push(r):o(`unsupported-span`,`Each span must continue from one span below it. A new island or a join needs a separate panel.`,t,e)}),d.forEach(([e,n],i)=>{let s=a[t-1][i];if(!s.length)return;let c=r.spans[s[0]][0]-e,l=n-r.spans[s[s.length-1]][1];(c<-1||l<-1)&&o(`shaping-too-steep`,`An edge can grow by one stitch per row. Spread this increase over more rows.`,t,c<-1?e:n-1);let u=s.some((e,t)=>t>0&&r.spans[e][0]-r.spans[s[t-1]][1]>2);(c>2||l>2||u)&&r.role!==`shaping`&&o(`shaping-too-steep`,`Mark this large cut-in as a shaping row so its edge can be bound off.`,t)})}let l=e.rows.map(e=>e.spans.map(e=>e[1]));for(let t=e.rows.length-2;t>=0;--t)a[t].forEach((e,n)=>{for(let r of e)l[t][n]=Math.max(l[t][n],l[t+1][r])});return{diagnostics:i,children:a,futureRight:l,bedWidth:c}}let Fr=e=>e===`f`?`b`:`f`,Ir=e=>e>0?`+`:`-`;var Lr=class extends Error{code;row;column;constructor(e,t,n,r){super(t),this.code=e,this.row=n,this.column=r}};function Rr(e,t,n,r){let i=e.trimStitch===`tubular`,{diagnostics:a,children:o,futureRight:s,bedWidth:c}=Pr(e,t,n.palette,i),l=N(t),u=1+Math.floor((t.needles-c)/2),d=e=>u+l*e,f=[`;!knitout-2`,`;;Machine: `+t.knitoutMachine,`;;Gauge: `+t.gauge,`;;Carriers: `+t.carriers.join(` `),`;;Position: Keep`];n.palette.slice(0,t.carriers.length).forEach((e,n)=>f.push(`;;Yarn-${t.carriers[n]}: yarn ${e.replace(/[\r\n]/g,` `)}`));let p=t.knitoutMachine===`Kniterate`,m=t.knitoutMachine===`SWGN2`;p?f.push(`;;Yarn-5: draw thread`,`;;Yarn-6: waste yarn`):n.linkTop&&f.push(`;;Yarn-`+t.carriers.at(-1)+`: linking waste`),n.label&&f.push(`; `+n.label.replace(/[\r\n]/g,` `));let h=[...f],g=/* @__PURE__ */ new Map,_=()=>({program:{panel:e.panel,knitout:[...f,`; Panel rejected. See diagnostics.`,``].join(`
`),passes:0,transfers:0,stitches:0,carriersUsed:[]},diagnostics:a,usage:/* @__PURE__ */ new Map});if(a.some(e=>e.level===`error`))return _();let v=Array(e.width).fill(`f`),y=new Uint8Array(e.width),b=/* @__PURE__ */ new Map,x=0,S,C=0,w=()=>{S!==void 0&&(h.push(`releasehook `+t.carriers[S]),S=void 0)};function T(e){r?.cut(e),S===e&&w(),h.push((t.hasInsertingHook?`outhook `:`out `)+t.carriers[e]),b.delete(e)}function D(){for(let e of b.keys())T(e)}function O(e){x!==e&&(w(),x=e,h.push(`rack `+e))}function k(e,t,n,i){w(),r?.transfer(e,t,n,i),r||h.push(`xfer ${e}${t} ${n}${i}`);for(let r of b.values())r.bed===e&&r.at===t&&(r.bed=n,r.at=i)}function A(e,n,i,a,o,s,c){S!==void 0&&S!==o&&w();let u=b.get(o),d=a+(i===`b`?x:0);if(u&&Math.abs(u.at+(u.bed===`b`?x:0)-d)>6*l&&(T(o),u=void 0),u||(h.push((t.hasInsertingHook?`inhook `:`in `)+t.carriers[o]),t.hasInsertingHook?S=o:n===`-`&&h.push(`miss + `+i+a+` `+t.carriers[o]),u={bed:i,at:a},b.set(o,u)),r?.form(e,i,a,o,s,C,c),!r){let r=s===void 0?``:` `+Fr(i)+s;h.push(`${e} ${n} ${i}${a}${r} ${t.carriers[o]}`)}if(s!==void 0)for(let e of b.values())e!==u&&e.bed===i&&e.at===a&&(e.bed=Fr(i),e.at=s);u.bed=i,u.at=a}function j(e,t){v[e]!==t&&(k(v[e],d(e),t,d(e)),v[e]=t)}function M(e,t,n,r){A(`knit`,n,v[e],d(e),t,void 0,r),y[e]=1}function P(e,t,n){y[e]>1&&M(e,t,n)}function F([e,n],i){p&&!r&&h.push(...vr(t,[Array.from({length:n-e},(t,n)=>d(e+n))])),m&&h.push(`x-presser-mode auto`,`x-stitch-number 61`),h.push(`; alternating tuck cast-on`);for(let t=n-1;t>=e;t-=2)A(`tuck`,`-`,`f`,d(t),i);for(let t=e+(n-e)%2;t<n;t+=2)A(`tuck`,`+`,`f`,d(t),i);h.push(`miss + f${d(n-1)} ${t.carriers[i]}`),w(),m&&h.push(`x-stitch-number 63`);for(let t=n-1;t>=e;--t)M(t,i,`-`);for(let t=e;t<n;++t)M(t,i,`+`)}function I(e,t,n,r){P(e,n,r),P(t,n,r),j(t,`f`),v[e]===`f`&&k(`f`,d(e),`b`,d(e)),v[e]=`f`,O(d(t)-d(e)),k(`b`,d(e),`f`,d(t)),O(0),y[t]+=y[e],y[e]=0}function L(e,t,n){P(e,n,Ir(t-e)),j(e,`f`),A(`split`,Ir(t-e),`f`,d(e),n,d(e)),O(d(t)-d(e)),k(`b`,d(e),`f`,d(t)),O(0),y[t]=y[e],y[e]=1,v[t]=`f`}function R(e,t,n,i,a){let o=Ir(n);h.push(`; chain bind-off`),M(e,i,o);for(let r=e;r!==t;r+=n)I(r,r+n,i,o),M(r+n,i,o);if(a!==void 0)I(t,a,i,o),M(a,i,o);else{j(t,`f`),M(t,i,o===`+`?`-`:`+`),M(t,i,o);for(let e of b.keys())e!==i&&T(e);if(T(i),p){h.push(`; removable finishing tag`);for(let e=0;e<8;++e)A(`knit`,e%2?`-`:`+`,`f`,d(t),4);T(4)}else h.push(`pause ; Pull the cut tail through the last loop on f${d(t)}.`);r?.drop(`f`,d(t)),h.push(`drop f`+d(t)),y[t]=0}}function z([i,a],o){if(n.linkTop&&a-i>=10){(e.panel===`neckband`||e.panel===`collar`)&&h.push(`; free cast-on edge; link the last rib course to the neck`),D();let n=t.carriers.length-1;h.push(`; linking edge: mount the last garment course, then unravel the contrasting tab`);for(let e=i;e<a;++e)j(e,`f`);for(let e=0;e<E.finishingRows;++e)if(e%2)for(let e=a-1;e>=i;--e)M(e,n,`-`);else for(let e=i;e<a;++e)M(e,n,`+`);if(p){T(n);for(let e=i;e<a;++e)r?.drop(`f`,d(e)),h.push(`drop f`+d(e)),y[e]=0}else{let e=1;for(;e*2<=4&&e*2*l<=t.maxRack;){let t=[];for(let n=i+e;n<a;n+=2*e)t.push(n);for(let e of t)k(`f`,d(e),`b`,d(e));O(-e*l);for(let n of t)k(`b`,d(n),`f`,d(n-e)),y[n]=0,++y[n-e];O(0),e*=2;for(let t=i;t<a;t+=e)M(t,n,`+`)}let r=i;for(;r+e<a;r+=e)I(r,r+e,n,`+`),M(r+e,n,`+`);R(r,r,1,n)}return}let s=o.colors[a-1],c=b.get(s);c&&Math.abs(c.at-d(a-1))<Math.abs(c.at-d(i))?R(a-1,i,-1,s):R(i,a-1,1,o.colors[i])}function B(e,t,n,r,i){let a=(t-e)*r,o=i.colors[t],s=Ir(r);if(a===-1)L(e,t,o);else if(a>2)R(e,t-r,r,o,t);else if(a===2&&Math.abs(n-t)>=1){let t=Math.min(e,e+r);for(let e=0;e<2;++e){let n=t+e,i=n+r*2;P(n,o,s),P(i,o,s),j(n,`f`),j(i,`f`)}let n=r*2;Nr([n,n],n,n,(e,r,i,a)=>{O(e===`b`?n*l:0),k(e,d(t+r),i,d(t+a))}),O(0);for(let e=0;e<2;++e){let r=t+e,a=r+n;y[a]+=y[r],y[r]=0,i.ops[a]===`t`&&P(a,o,s)}}else for(let c=0;c<a;++c){let a=t+r*Math.min(c,Math.abs(n-t));I(e+r*c,a,o,s),i.ops[a]===`t`&&P(a,o,s)}}let V=t=>i&&(t.role===`cast-on`||t.role===`trim`||e.panel===`neckband`||e.panel===`collar`),H=l-1;function U([e,t],n,r){h.push(r?`; open tubular welt`:`; join tubular welt`);for(let i=e;i<t;++i)(r||y[i]>1)&&P(i,n.colors[i],`+`),j(i,`f`);if(O(-H),r)for(let r=t-1;r>=e;--r)A(`split`,`-`,`f`,d(r),n.colors[r],d(r)+H);else for(let n=e;n<t;++n)k(`b`,d(n)+H,`f`,d(n)),++y[n];if(O(0),!r)for(let r=e;r<t;++r)M(r,n.colors[r],`+`)}function W([n,r],i,o){let s=o||C%2?`+`:`-`,c=s===`+`?1:-1,l=c>0?n:r-1,u=c>0?r:n-1,f=/* @__PURE__ */ new Set,p=s===`+`===t.knitoutMachine.startsWith(`SWG`)?`f`:`b`;for(let e of[p,Fr(p)])for(let t=l;t!==u;t+=c){let n=i.ops[t];if(o&&!H&&n===`p`)throw new Lr(`tubular-layout`,`A purl on this tubular face needs a spare half-gauge needle.`,C,t);n===(e===`f`?`k`:`p`)&&j(t,e),e===p&&f.add(i.colors[t])}for(let e of b.keys())f.has(e)||T(e);let m=/* @__PURE__ */ new Map;for(let t of f){let n;for(let r=l;r!==u;r+=c)if(i.colors[r]===t){for(;n!==void 0&&Math.abs(r-n)>6;){let s=n+c*6;for(;s!==n&&(i.ops[s]===`t`||y[s]!==1||o&&!H);)s-=c;if(s===n)throw new Lr(`float-too-long`,`This strand crosses too many stitches without a free place to catch it.`,C,r);m.size||a.push({level:`warn`,code:`float-too-long`,panel:e.panel,row:C,column:s,message:`This motif needs a tuck inside the fabric to hold its long strand.`}),m.set(s,t),n=s}n=r}}function h(e,t){if(i.ops[e]===`t`){if(y[e]>=2)throw new Lr(`stack-overflow`,`Knit through the held tuck before tucking this stitch again.`,C,e);A(`tuck`,s,v[e],d(e),t,void 0,e),++y[e]}else M(e,t,s,e)}function g(e,t){for(let n of f){for(let r=e;r!==t;r+=c)i.colors[r]===n&&h(r,n);w()}}if(f.size===2&&!m.size&&!o&&i.ops.slice(n,r).every(e=>e===`k`)){let[e,t]=[...f],a=(e,t)=>{let a=b.get(e)?.at;if(a===void 0)return 0;let o=t?r-1:n;for(;i.colors[o]!==e;)o+=t?-1:1;return Math.abs(d(o)-a)},[o,s]=a(e,!1)+a(t,!0)<=a(t,!1)+a(e,!0)?[e,t]:[t,e];for(let e=n;e<r;++e)i.colors[e]===o&&M(e,o,`+`,e);w();for(let e=r-1;e>=n;--e)i.colors[e]===s&&M(e,s,`-`,e);w();return}let _=l;for(let e=l;e!==u&&m.size;e+=c){let t=m.get(e);if(t===void 0)continue;g(_,e);let n=Fr(v[e]);A(`tuck`,s,n,d(e),t),k(n,d(e),v[e],d(e)),++y[e],h(e,i.colors[e]),_=e+c}if(g(_,u),o){let e=i.colors[r-1];for(let t=r-1;t>=n;--t)A(`knit`,`-`,`b`,d(t)+H,e);w()}}function G(r,i,a=!1,c){for(;;++r){let u=e.rows[r],f=u.spans[i],[p,m]=f;C=r,h.push(`; row `+r);let g=V(u);g&&!a&&U(f,u,!0),W(f,u,g);let _=e.rows[r+1],x=o[r][i],S=_?.spans[x[0]],w=_?.spans[x[x.length-1]];if(a=g&&x.length===1&&S[0]===p&&S[1]===m&&V(_),g&&!a&&U(f,u,!1),!x.length){z(f,u);return}if(C=r+1,p!==S[0]||m!==w[1]||x.length>1){h.push(`; row `+C,`; shape`);let e=new Set(_.colors.slice(S[0],w[1]));for(let t of b.keys())e.has(t)||T(t)}let E=S[0]-p,A=m-w[1],j=n.linkTop?Math.floor(t.maxRack/l):2,M=E>=0&&E<=j&&A>=0&&A<=j&&m-p>=2*(E+A)&&S[1]-S[0]>=E&&w[1]-w[0]>=A?[...Array.from({length:E},(e,t)=>[p+t,E]),...Array.from({length:A},(e,t)=>[m-1-t,-A])]:[];if(M.length&&M.every(([e,t])=>y[e]===1&&y[e+t]===1&&v[e]===`f`&&v[e+t]===`f`&&_.ops[e+t]===`k`)){for(let[e]of M)k(`f`,d(e),`b`,d(e));for(let[e,t]of M)O(t*l),k(`b`,d(e),`f`,d(e+t)),y[e]=0,++y[e+t];O(0)}else B(p,S[0],Math.min(m,S[1])-1,1,_),B(m-1,w[1]-1,Math.max(p,w[0]),-1,_);if(x.length===1&&!c)i=x[0];else{for(let e=1;e<x.length;++e){let t=_.spans[x[e-1]][1],n=_.spans[x[e]][0];t<n&&R(t,n-1,1,_.colors[n],n)}if(D(),c)for(let e of x)c.push({row:r+1,span:e,tube:a});else if(x.some((e,t)=>t+1<x.length&&s[r+1][e]>_.spans[x[t+1]][0])){let e=x.map(e=>({row:r+1,span:e,tube:!1}));for(let t of e)G(t.row,t.span,t.tube,e)}else for(let e of x)G(r+1,e);return}}}try{e.rows[0].spans.forEach((t,n)=>{F(t,e.rows[0].colors[t[1]-1]),G(0,n)})}catch(t){if(!(t instanceof Lr))throw t;return a.push({level:`error`,code:t.code,message:t.message,panel:e.panel,row:t.row,column:t.column}),_()}if(r)return{diagnostics:a,usage:g,program:void 0};let K=(p?Dn(h):h).join(`
`)+`
`,q=kn(K,t,g);for(let t of q.diagnostics)a.push({...t,panel:e.panel});if(q.diagnostics.some(e=>e.level===`error`))return _();let{passes:ee,transfers:te,stitches:ne,carriersUsed:J}=q;return{program:{panel:e.panel,placements:[{panel:e.panel,start:u,width:c}],knitout:K,passes:ee,transfers:te,stitches:ne,carriersUsed:J},diagnostics:a,usage:g}}function zr(e,t,n){let r=Rr(e,t,n);return{...r,program:r.program}}function Br(e,t,n,r){if(!n.length&&e.width<=t)return[{chart:e}];let i=re(e.width,n,t),a=i.length-1;return i.slice(0,-1).flatMap((t,n)=>{let o=i[n+1],s=e.rows.map(e=>({...e,ops:e.ops.slice(t,o),colors:e.colors.slice(t,o),spans:e.spans.filter(([e,n])=>e<o&&n>t).map(([e,n])=>[Math.max(e,t)-t,Math.min(n,o)-t])})),c=s.findIndex(e=>e.spans.length);if(c<0)return[];let l=s.length-1;for(;!s[l].spans.length;)--l;return[{chart:{...e,width:o-t,rows:s.slice(c,l+1)},part:{index:n+1,count:a,columns:[t,o],firstRow:c,leadingJoinCm:n===0?0:J(e,t).reduce((e,t)=>e+r(t),0)}}]})}function Vr(e,t,n,r){let i=t??M(e.yarn.machineGauge);return i.gauge!==e.yarn.machineGauge&&!n&&r.push({level:`warn`,code:`target-yarn-swatch`,message:`The chart was sampled for ${e.yarn.machineGauge}G. Select a yarn that runs on ${i.gauge}G and match its washed stitch and row gauge before production.`}),!n&&i.needleLayout===`half`&&e.charts.some(e=>e.width*2>i.needles)&&(i={...i,needleLayout:`full`},r.push({level:`info`,code:`full-gauge-layout`,message:`This sweater uses every needle so the widest pieces fit. Swatch all pieces at this spacing.`})),i}function Hr(e,t,n,r,i){let a=t.trimStitch??(t.panel.startsWith(`sleeve`)?e.design.cuff:t.panel===`neckband`||t.panel===`collar`?e.design.neckband:e.design.hem),o=r?Math.floor(n.needles/2):n.needles;if(t.width>o){let o=Pr(t,{...n,needles:t.width*(r?2:1)},e.design.palette,a===`tubular`);if(o.diagnostics.some(e=>e.level===`error`))return i.push(...o.diagnostics),[];i.push({level:`warn`,code:`panel-linking-seam`,panel:t.panel,message:`Link the pieces of the ${t.panel} in increasing column order to assemble the full width.`})}let s=t.panel===`front`||t.panel===`back`?t.panel:void 0,c=s&&e.design.panelSeams?.[s],l=s&&e.design.pairedSeams?.[s],u=c===void 0?[]:ne(t,c,l);if(c!==void 0&&!u.length)return i.push({level:`error`,code:`invalid-panel-seam`,panel:t.panel,message:`Each join needs a continuous edge and at least four cast-on stitches per piece. Move or remove a seam.`}),[];let d=e.schematics.find(e=>e.id===t.panel),f=(u.length>0||t.width>o)&&d?st(d,H(t.panel,e.design,e.yarn)):void 0,p=e=>f?f.yAt(e+.5)-f.yAt(e-.5):10/t.rowsPer10cm;if(u.length){let e=u.map(e=>`${e}/${e+1}`).join(` and `);i.push({level:`info`,code:`authored-panel-seam`,panel:t.panel,message:`Link the ${t.panel} at column boundaries ${e}, counting from the left on the public side. Join the outer loops edge-to-edge, matching courses from the hem to the end of each shared edge.`})}return Br({...t,trimStitch:a},o,u,p).map(({chart:t,part:n})=>{let r=e.design.name+` / `+t.panel+(n?` / part ${n.index} of ${n.count}, columns ${n.columns[0]+1}-${n.columns[1]}, link pieces in column order, matching courses`:``),i=t.panel===`neckband`||t.panel===`collar`,o=i&&a.startsWith(`rib`)&&t.rows.every(e=>e.colors.every((e,n)=>e===t.rows[0].colors[n])&&e.ops.every((e,n)=>e===t.rows[0].ops[n]));return{chart:t,part:n,label:r,linkTop:!e.design.assembly&&!!d&&(o||d.joins.some(e=>e.edge===`top`)||!i&&e.design.shoulder===`raglan`)}})}let Ur=/* @__PURE__ */ new Map,Wr=0;function Gr(e){let t=Ur.get(e);if(t)return t;let n=16e6,r={};if(e.length>n)return r;for(;Wr+e.length>n||Ur.size>=64;){let e=Ur.keys().next().value;Wr-=e.length,Ur.delete(e)}return Wr+=e.length,Ur.set(e,r),r}function Kr(e,t,n,r=!1,i=!0){let a=[];return{metered:e.map(e=>{let{program:o,chart:s}=e,c=Tr(o.knitout,t,s),l=c;if(o.stitches)try{let e=t.timing?{}:Gr(o.knitout);if(t.knitoutMachine===`Kniterate`&&(l=e.schedule??=wr(Dr(o.knitout).kcode,t)),(r||i&&o.load)&&(e.oracle===void 0&&(e.oracle=Mr(o.knitout).errors[0]??null),e.oracle))throw Error(e.oracle)}catch(e){n.push({level:`error`,code:`backend-rejected`,panel:o.panel,message:String(e)})}return a.push({...l,name:o.load?.join(` + `)??o.panel,courses:s?.rows.length,chartPasses:o.passes,phases:c.phases}),{...e,schedule:l}}),audit:a}}function qr(e,t,n={}){let r=[...e.diagnostics],i=Vr(e,t,!!n.halfGauge,r),a=!!e.design.assembly,o=(a&&r.some(e=>e.level===`error`)?[]:e.charts).flatMap(t=>Hr(e,t,i,!!n.halfGauge,r).map(({chart:t,part:n,label:a,linkTop:o})=>{let s=zr(t,i,{palette:e.design.palette,label:a,linkTop:o});for(let e of s.diagnostics)r.push(n?{...e,row:e.row===void 0?void 0:e.row+n.firstRow,column:e.column===void 0?void 0:e.column+n.columns[0]}:e);return{chart:t,usage:s.usage,program:n?{...s.program,part:n}:s.program,part:n}})),s=e.design.palette,c=n.ganged&&!r.some(e=>e.level===`error`)?Sr(o,i,s,r,t=>{let r=[],{metered:a}=Kr([t],i,r,!1,!1);if(r.length)return 1/0;let o=w[n.rate??`sample`];return _r(gr(e,i,a,0),e.yarn,i,o.id).cost.total-o.finishingMinutes*o.laborUsdPerHour/60}):o.map(e=>({...e,colors:yr(i,s),quantity:e.chart.quantity})),{metered:l,audit:u}=Kr(c,i,r,n.oracle),d=gr(e,i,l,a?(o.length?_e(e):0)+o.reduce((e,t)=>e+(t.part?.leadingJoinCm??0)*t.chart.quantity,0):o.reduce((t,n)=>t+(n.program.stitches?mr(e,n.chart,n.part)*n.chart.quantity:0),0));u.forEach((t,n)=>{let r=c[n].chart;if(r){t.bodyStitch=e.design.bodyStitch,t.trimStitch=r.trimStitch,t.passesPerCourse=t.passes/r.rows.length,t.coursesByRole={};for(let e of r.rows)t.coursesByRole[e.role]=(t.coursesByRole[e.role]??0)+1}});let f=a?[`Custom assembly. Lay each piece public side up. Assemble any numbered bed-width strips in original column order before measuring an outer edge.`,...ye(e,i,n.halfGauge)].map(e=>`; `+e).join(`
`):``;return{machine:i,programs:c.map(({program:e})=>f?{...e,knitout:e.knitout.trimEnd()+`
`+f+`
`}:e),audit:u,estimate:_r(d,e.yarn,i,n.rate??`sample`),diagnostics:r}}function Jr(e,t){return{construction:t,needles:e.machine.needles,loadCount:e.estimate.loads,wasteGrams:e.estimate.auxiliaryYarnGrams.reduce((e,t)=>e+t.grams,0),loads:e.programs.flatMap(e=>e.placements?[e.placements]:[])}}function Yr(e,t,n){let r=pr(e,t,n),i=j(n.machineId),a,o=n.construction;if(n.construction===`seamless`){let e=fr(r,i);if(!e.ok)return e;o=e.construction;let t=[...r.diagnostics,...e.diagnostics],s=yr(e.machine,r.design.palette),c=e.programs.map(e=>({...e,fileName:o===`whole-garment`?`whole-garment`:(e.panel===`front`||e.panel===`back`?`body`:e.panel)+`-tube`})),{metered:l,audit:u}=Kr(c.map((t,n)=>({program:t,usage:e.usage[n],colors:e.carrierColors?.[n]?new Map(Object.entries(e.carrierColors[n])):s,quantity:1})),e.machine,t,!0),d=gr(r,e.machine,l,0,e.finishingMinutes);a={machine:e.machine,programs:c,audit:u,diagnostics:t,estimate:_r(d,r.yarn,i,n.rate)}}else{if(n.halfGauge&&i.id!==`swg091n2-15`)return{ok:!1,reason:`The thicker panel knit needs the 15G Shima.`};if(a=qr(r,i.id===`swg091n2-15`||i.id===`kniterate-7`?{...i,needleLayout:n.halfGauge?`half`:`full`}:i,{rate:n.rate,oracle:!0,ganged:n.construction===`ganged`,halfGauge:n.halfGauge}),n.construction===`ganged`&&!a.programs.some(e=>e.load))return{ok:!1,reason:`These pieces need separate loads at this width and carrier count.`}}let s=a.diagnostics.find(e=>e.level===`error`);return s||!a.programs.length?{ok:!1,reason:s?(s.panel?s.panel+` · `:``)+s.message:`No program was generated.`}:{ok:!0,build:r,result:a,construction:o}}function Xr(e,t,n){return{design:n.design?zt({...e,...n.design}):e,plan:n.plan?{...t,...n.plan}:t}}let Zr=/* @__PURE__ */ new Map;function Qr(e,t){return Zr.size>=384&&Zr.delete(Zr.keys().next().value),Zr.set(e,t),t}let $r=(e,t,n)=>JSON.stringify([e,t.m,n.machineId,n.construction,!!n.halfGauge,n.rate]);function ei(e,t,n){let r=$r(e,t,n),i=Zr.get(r);if(i)return i;let a=Yr(e,t,n);if(!a.ok)return Qr(r,a);let{build:o,result:s}=a,c=Jr(s,a.construction),l=(e,t)=>({ok:!0,point:{cost:e,price:t},visual:c,yarn:o.yarn.id,finished:o.finished,construction:a.construction});if(n.construction!==`ganged`){let r=n.rate===`sample`?`production`:`sample`,i=_r(s.estimate,o.yarn,s.machine,r);Qr($r(e,t,{...n,rate:r}),l(i.cost.total,i.price))}return Qr(r,l(s.estimate.cost.total,s.estimate.price))}function ti(e){let t=e=>Math.min(1,e);return e.kind===`stripes`?{...e,bands:e.bands.map(e=>({...e,color:t(e.color)}))}:e.kind===`motif`?{...e,motif:{...e.motif,cells:e.motif.cells.map(e=>e.map(t))}}:{...e,color:t(e.color)}}function*ni(e,t,n,r){let i=(e,t,n,r)=>({id:e,title:t,why:n,kind:`same-look`,apply:{plan:r}});if(n.rate===`sample`&&(yield i(`factory`,`Make a factory run`,`About 100 or more sweaters share machine ownership, operator time and bulk yarn purchasing.`,{rate:`production`})),n.construction!==`panels`&&(yield i(`panels`,`Use separate panels`,`A shorter carriage stroke can outweigh a shared setup for this fabric.`,{construction:`panels`})),n.construction!==`ganged`&&(yield i(`ganged`,`Share a bed load`,`Adjacent pieces use separate yarn feeds. One setup serves the load, including one roller leader on Kniterate.`,{construction:`ganged`})),n.construction!==`seamless`&&(yield i(`seamless`,`Knit without side seams`,`Join the fabric on the bed and reduce the hand work left after knitting.`,{construction:`seamless`})),r)return;let a=Le(t),o=(e,t,n,r,i)=>({id:e,title:t,why:n,kind:`changes-look`,apply:{design:r,...i?{plan:i}:{}}});for(let t of Fe.filter(e=>e.machineGauge===a.machineGauge&&[`cotton`,`acrylic`].includes(e.fiber)&&e.fiber!==a.fiber)){let n=wn(e,t);yield o(`fiber-`+t.fiber,a.name+` → `+t.name,`Changes the fibre and hand at the same machine gauge. The closest stock shade`+(n.palette.length===1?` is `:`s are `)+n.palette.map(e=>t.colors.find(t=>t.hex===e)?.name??e).join(`, `)+`.`,{yarnId:t.id,palette:n.palette})}e.colorwork.length&&(e.palette.length>2&&(yield o(`two-colors`,`Keep two colours`,`The ground and first contrast remain. Other motif, text and stripe colours become the first contrast.`,{palette:e.palette.slice(0,2),colorwork:e.colorwork.map(ti)})),yield o(`solid`,`Use one solid colour`,`Removes every stripe, motif and letter and keeps the ground colour.`,{palette:e.palette.slice(0,1),colorwork:[]})),e.bodyStitch!==`stockinette`&&(yield o(`stockinette`,e.bodyStitch+` → stockinette`,`Smooth knit Vs replace the textured body and sleeves.`,{bodyStitch:`stockinette`}));let s=[`hem`,`cuff`,`neckband`].filter(t=>e[t]===`tubular`);if(s.length&&(yield o(`rib-trims`,`Tubular → 1×1 rib`,`A single rib replaces the doubled fabric at the `+s.join(`, `)+`.`,Object.fromEntries(s.map(e=>[e,`rib-1x1`])))),e.neckline===`turtle`&&(yield o(`mock`,`Turtleneck → mock neck`,`A shorter standing collar replaces the folded turtleneck.`,{neckline:`mock`,trimDepthCm:{...e.trimDepthCm,neck:7}})),n.machineId===`swg091n2-15`&&!n.halfGauge&&a.machineGauge===15){let t=Fe.find(e=>e.machineGauge===7&&e.fiber===a.fiber);yield o(`half-gauge`,`Fine knit → thicker 7G-weight knit`,`Use every other Shima needle. Larger stitches change the fabric weight and definition.`,{yarnId:t.id,palette:wn(e,t).palette},{halfGauge:!0})}for(let t of[`set-in`,`drop`,`raglan`])t!==e.shoulder&&(yield o(`shoulder-`+t,e.shoulder+` → `+t+` shoulder`,`Changes the shoulder seam and sleeve-cap shape.`,{shoulder:t}))}let ri=(e,t)=>e===`mock`&&[`neckbandHeight`,`neckWidth`,`frontNeckDepth`,`backNeckDepth`].includes(t);function*ii(e,t,n,r=!1){let i=ei(e,t,n);if(i.ok)for(let a of ni(e,i.yarn,n,r)){let r=Xr(e,n,a.apply);if(a.id.startsWith(`shoulder-`)&&JSON.stringify(pr(r.design,t,r.plan).finished)!==JSON.stringify(i.finished))continue;let o=ei(r.design,t,r.plan),s;o.ok?a.kind===`same-look`&&o.yarn!==i.yarn?s=`This construction needs a different yarn gauge. Choose the thicker fabric separately first.`:i.finished.some((e,t)=>!ri(a.id,e.key)&&JSON.stringify(e)!==JSON.stringify(o.finished[t]))&&(s=`This would change your finished measurements.`):s=o.reason;let c=o.ok?O(i.point.price-o.point.price):0,l=o.ok?O(i.point.cost-o.point.cost):0;if(!s&&(c<=0||l<0)&&(s=`This program costs as much or more with the current plan.`),a.id.startsWith(`shoulder-`)&&s)continue;let u=a.id===`mock`&&o.ok?o.finished.flatMap((e,t)=>e.cm===i.finished[t].cm?[]:[e.label.toLowerCase()+` `+i.finished[t].cm+` → `+e.cm+` cm`]):[];yield{...a,...u.length?{why:a.why+` Changes `+u.join(`, `)+`.`}:{},...a.id===`seamless`&&o.ok&&o.construction===`tubes`?{title:`Knit the body and sleeves as tubes`,why:`Removes the side and underarm seams. The armholes and neck still need linking.`}:{},visual:o.ok?o.visual:void 0,before:i.point,after:o.ok?o.point:null,available:!s,reason:s,saving:s?0:c,costSaving:s?0:l}}}function ai(e,t,n,{keepLook:r,fixedRate:i=!1}){let a=[],o=ei(e,t,n);for(;;){let s=[...ii(e,t,n,r)].filter(e=>e.available&&!(i&&e.id===`factory`)).sort((e,t)=>t.saving-e.saving)[0];if(!s)break;({design:e,plan:n}=Xr(e,n,s.apply)),a.push(s),o=ei(e,t,n)}return{design:e,plan:n,applied:a,quote:o}}self.onmessage=e=>{let{task:t,design:n,measurements:r,plan:i}=e.data;try{let e=new _(r);if(t===`auto`){let t=ai(n,e,i,{keepLook:!0}),r=t.applied.length?Yr(n,e,t.plan):void 0;if(r&&!r.ok)throw Error(r.reason);self.postMessage({status:`applied`,plan:t.plan,applied:t.applied,checked:r?.ok?{status:`ready`,result:r.result,visual:Jr(r.result,r.construction),construction:r.construction}:void 0})}else if(t===`options`){let t=ei(n,e,i),r=[...i.rate===`production`?[{id:`factory`,title:`Factory run pricing`,why:`Bulk yarn and shared machine and operator costs.`,revert:{...i,rate:`sample`}}]:[],...i.construction===`panels`?[]:[{id:i.construction,title:i.construction===`ganged`?`Share a bed load`:`Knit without side seams`,why:t.ok&&t.construction===`tubes`?`Body and sleeve tubes still need armhole and neck linking.`:i.construction===`ganged`?`Pieces share a setup and have dedicated yarn feeds.`:`One program knits the whole garment.`,revert:{...i,construction:`panels`}}]];for(let i of r){let r=ei(n,e,i.revert);self.postMessage({status:`lever`,lever:{...i,available:r.ok,reason:r.ok?void 0:r.reason,visual:r.ok?r.visual:void 0,price:r.ok?r.point.price:void 0,saving:r.ok&&t.ok?r.point.price-t.point.price:void 0}})}for(let t of ii(n,e,i))self.postMessage({status:`option`,option:t});self.postMessage({status:`done`})}else{let t=Yr(n,e,i);self.postMessage(t.ok?{status:`ready`,result:t.result,visual:Jr(t.result,t.construction),construction:t.construction}:{status:`error`,message:t.reason})}}catch(e){self.postMessage({status:`error`,message:e instanceof Error?e.message:`Could not check this machine program.`})}}})();