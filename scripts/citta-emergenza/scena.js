
/* Modello 3D, schede e gioco della «Città dell'emergenza». Si costruisce con costruisci.mjs, che unisce dati.js, fonti.js e three.js 0.181.2 (MIT). */
import * as T from 'three';
{
const $=i=>document.getElementById(i),TAU=Math.PI*2,{sin,cos,abs,min,max,hypot,PI,exp,floor}=Math;
const cl=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
let seed=7;const R=(a=1,b)=>{seed=(seed*16807)%2147483647;const r=seed/2147483647;return b===undefined?r*a:a+r*(b-a)};
const ha=(i,j)=>{let n=(i*374761393+j*668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const no=(x,y)=>{const i=floor(x),j=floor(y),u=ss(0,1,x-i),v=ss(0,1,y-j);return mix(mix(ha(i,j),ha(i+1,j),u),mix(ha(i,j+1),ha(i+1,j+1),u),v)*2-1};
const fb=(x,y)=>no(x,y)*.55+no(x*2.1,y*2.1)*.3+no(x*4.3,y*4.3)*.15;
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,tel=min(innerWidth,innerHeight)<600;

/* ---------- interfaccia ---------- */
const ORD=[].concat(...GRU.map(g=>g[1])).map(i=>Z.find(z=>z.id===i));GRU.forEach((g,i)=>g[1].forEach(k=>Z.find(z=>z.id===k).g=i));ORD.forEach((z,i)=>z.k=i+1);let filtro=min(innerWidth,innerHeight)<600?0:-1;
Z.forEach((z,n)=>{z.n=n;z.c=CASI[z.id]||[];z.h=z.h||z.id;z.q=0;z.go=0;z.a=0});
const li=a=>a.map(x=>`<li>${x}</li>`).join('');
$('gruppi').innerHTML=GRU.map((g,i)=>`<h3>${g[0]}</h3><ol class="lista">${ORD.filter(z=>z.g===i).map(z=>`<li><button type="button" data-n="${z.n}">${z.k}. ${z.t}</button></li>`).join('')}</ol>`).join('');
/* la versione testuale completa la scrive costruisci.mjs nella pagina: si legge anche senza 3D e senza JavaScript */
$('spilli').innerHTML=ORD.map(z=>`<button type="button" data-n="${z.n}" aria-label="${z.k}. ${z.t}"><i class="g${z.g}">${z.k}</i><span>${z.t}</span></button>`).join('');
$('filtri').innerHTML=[['Tutti',0],...GRU].map((g,i)=>`<button type="button" data-f="${i-1}">${g[0]}</button>`).join('');
const vis=()=>filtro<0?ORD:ORD.filter(z=>z.g===filtro),mFil=()=>{document.body.classList.toggle('tutti',filtro<0);for(const b of $('filtri').children)b.setAttribute('aria-pressed',+b.dataset.f===filtro);for(const b of $('spilli').children)b.hidden=filtro>=0&&Z[b.dataset.n].g!==filtro};
$('filtri').onclick=e=>{const b=e.target.closest('button');if(b){filtro=+b.dataset.f;mFil()}};mFil();
const dlg=$('elenco'),apriElenco=()=>dlg.showModal?dlg.showModal():dlg.setAttribute('open','');
$('bElenco').onclick=apriElenco;$('eChiudi').onclick=()=>dlg.close?dlg.close():dlg.removeAttribute('open');

/* ---------- motore ---------- */
let ren;
/* se il 3D non parte, l'errore arriva allo script in fondo alla pagina, che mostra stabilmente la versione testuale */
ren=new T.WebGLRenderer({canvas:$('scena'),antialias:true,powerPreference:'high-performance'});
const leg=tel||(navigator.deviceMemory||8)<=4;let tetto1=1;const prMax=()=>tetto1*min(devicePixelRatio||1,tel?1.75:2,Math.sqrt((leg?1.9e6:3.7e6)/(innerWidth*innerHeight)));let pr=prMax();ren.setPixelRatio(pr);
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.08;
const S=new T.Scene(),cam=new T.PerspectiveCamera(32,1,1,600);
S.background=new T.Color('#8fc4e6');S.fog=new T.Fog('#8fc4e6',320,760);
{const s=new T.Scene(),g=new T.SphereGeometry(10,24,12),c=[],p=g.attributes.position,a=new T.Color('#3f86c4'),b=new T.Color('#fff3dc'),d=new T.Color('#6f7a58');
for(let i=0;i<p.count;i++){const y=p.getY(i)/10,k=y>0?b.clone().lerp(a,Math.pow(y,.6)):b.clone().lerp(d,cl(-y*3));c.push(k.r,k.g,k.b)}
g.setAttribute('color',new T.Float32BufferAttribute(c,3));s.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
const m=new T.PMREMGenerator(ren);S.environment=m.fromScene(s,.03).texture;S.environmentIntensity=.55}
const sole=new T.DirectionalLight('#fff0d6',3.1);sole.castShadow=true;sole.shadow.mapSize.setScalar(leg?2048:4096);sole.shadow.bias=-.0004;sole.shadow.normalBias=.04;S.add(sole,sole.target);
const lampo=new T.PointLight('#dfe9ff',0,70,1.2);lampo.position.set(-33,18,10);S.add(lampo);
const fuocoL=new T.PointLight('#ff7a22',0,19,1.4);fuocoL.position.set(-33,12,-14);S.add(fuocoL);

/* ---------- costruttore di oggetti in un solo pezzo ---------- */
const G={box:new T.BoxGeometry(1,1,1),cyl:new T.CylinderGeometry(1,1,1,12),con:new T.ConeGeometry(1,1,10),sph:new T.SphereGeometry(1,12,9),ico:new T.IcosahedronGeometry(1,1),cap:new T.CapsuleGeometry(1,2,3,8)};
G.tet=(()=>{const g=new T.BufferGeometry(),a=[-.5,0,.5],b=[.5,0,.5],c=[.5,0,-.5],d=[-.5,0,-.5],e=[-.5,1,0],f=[.5,1,0];
g.setAttribute('position',new T.Float32BufferAttribute([a,b,f,a,f,e,c,d,e,c,e,f,d,a,e,b,c,f,a,d,c,a,c,b].flat(),3));g.computeVertexNormals();return g})();
for(const k in G)if(G[k].index)G[k]=G[k].toNonIndexed();
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:0});
const matL=new T.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.1});
const V=new T.Vector3,NM=new T.Matrix3,OB=new T.Object3D,CC={};
const col=c=>CC[c]||(CC[c]=new T.Color(c));
class B{constructor(){this.p=[];this.n=[];this.c=[];this.st=[new T.Matrix4]}
 in(x=0,y=0,z=0,ry=0,s=1,rx=0,rz=0){OB.position.set(x,y,z);OB.rotation.set(rx,ry,rz);OB.scale.setScalar(s);OB.updateMatrix();this.st.push(this.st.at(-1).clone().multiply(OB.matrix));return this}
 out(){this.st.pop();return this}
 a(g,c,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,j=0){g=G[g]||g;OB.position.set(x,y,z);OB.rotation.set(rx,ry,rz);OB.scale.set(sx,sy,sz);OB.updateMatrix();
  const M=this.st.at(-1).clone().multiply(OB.matrix);NM.getNormalMatrix(M);const P=g.attributes.position,N=g.attributes.normal,k=col(c);
  for(let i=0;i<P.count;i++){V.fromBufferAttribute(P,i);if(j){const q=1+j*(ha(floor(V.x*9+x*31),floor(V.y*9+V.z*17+z*13))-.5);V.multiplyScalar(q)}V.applyMatrix4(M);this.p.push(V.x,V.y,V.z);V.fromBufferAttribute(N,i).applyMatrix3(NM).normalize();this.n.push(V.x,V.y,V.z);this.c.push(k.r,k.g,k.b)}return this}
 box(c,x,y,z,w,h,d,ry=0,rx=0,rz=0){return this.a('box',c,x,y+h/2,z,w,h,d,rx,ry,rz)}
 cyl(c,x,y,z,r,h,r2){return r2===undefined?this.a('cyl',c,x,y+h/2,z,r,h,r):this.a('cyl',c,x,y+h/2,z,r,h,r2)}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));return g}
 mesh(p=S,m=mat){const o=new T.Mesh(this.geo(),m);o.castShadow=o.receiveShadow=true;p.add(o);return o}}
const gr=(x,y,z,p=S)=>{const g=new T.Group;g.position.set(x,y,z);p.add(g);return g};

/* ---------- terreno ---------- */
const PIANI=[[0,0,7,11],[17,-8,5.6,8.5],[-13,16,5.4,4],[7,20,4.4,6],[22,34,3.7,8],[2,40,3.7,8],[-18,34,3.7,10],[0,-27,9,7],[31,9,2.5,9],[-47,27,3.7,5],[-53,-5,3.7,6.5],[18,51,3.7,6.5],[51,19,3.7,5.2],[40,40,3.7,6.8],[-1.5,53,3.7,7.5],[54,-17,3.7,7],[-37,42,3.7,5.6],[48,-1,3.7,4.8],[-20,52,3.7,5],[-48,-27,8,6],[-25,-38,7,7]];
const SENT=[[[44,-26],[48,-15],[51,-6],[52,3],[47.5,9],[46.5,14]],[[2,41],[0,47]],[[14,42.5],[15,47]],[[-16,43.6],[-19,48]],[[27,40.5],[36,43.5]],[[-28,30],[-42,28.5],[-52.5,18],[-53,2]],[[-16,-20],[-19,-28],[-22,-35]],[[-24,-34],[-36,-32],[-43,-27]]];
const FIUME=[[43,-19],[40,-12],[36.5,-3],[36.5,7],[39,17],[43,25],[50,29],[57,34],[66,41]];
const dl=(x,z,P)=>{let m=1e9;for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],u=c-a,v=d-b,t=cl(((x-a)*u+(z-b)*v)/(u*u+v*v));m=min(m,hypot(x-a-u*t,z-b-v*t))}return m};
const ga=(x,z,a,b,s)=>exp(-((x-a)**2+(z-b)**2)/(2*s*s));
function H(x,z){
 let h=3.9+fb(x*.09,z*.09)*1.1+19*ga(x,z,-4,-46,7.5)+10*ga(x,z,-17,-43,6)+13*ga(x,z,26,-37,7.5)+8*ga(x,z,-38,-20,9)+3.4*ga(x,z,0,-2,14);
 h+=fb(x*.3,z*.3)*cl((h-8)*.25)*1.6;
 for(const[a,b,y,r]of PIANI){const d=hypot(x-a,z-b);if(d<r+6)h=mix(h,y,ss(r+6,r,d))}
 const rv=dl(x,z,FIUME);if(rv<6&&hypot(x-31,z-9)>10)h=max(h,3.5);if(rv<3.4)h=mix(h,.5,ss(3.4,1.5,rv));
 if(x>26.8&&x<31.2)h=mix(h,1.55,ss(5,2.4,abs(z-9))*ss(2.2,1.5,abs(x-29)));
 if(x>38)h=mix(h,min(h,3.7),ss(4.5,2.2,abs(z-9)));{const b=hypot(x+54.5,z+8);if(b<5)h=mix(h,1.85,ss(4.6,1.4,b))}
 const lg=hypot((x+36)/1.15,z-10);if(lg<14)h=mix(h,mix(3.1,.8,ss(9.5,5,lg)),ss(14,9.6,lg));
 return h}
const bordo=t=>63+no(cos(t)*4+9,sin(t)*4)*2.2+no(cos(t)*13,sin(t)*13+5)*.8;
{const nr=leg?110:150,nt=leg?260:360,p=[],u=[],ix=[];
 for(let i=0;i<=nr;i++)for(let j=0;j<=nt;j++){const t=j/nt*TAU,r=bordo(t)*i/nr,x=cos(t)*r,z=sin(t)*r;p.push(x,H(x,z),z);u.push(x/136+.5,.5-z/136)}
 for(let i=0;i<nr;i++)for(let j=0;j<nt;j++){const a=i*(nt+1)+j,b=a+nt+1;ix.push(a,a+1,b,b,a+1,b+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();
 const o=new T.Mesh(g,new T.MeshStandardMaterial({map:pianta(),roughness:.95}));o.receiveShadow=o.castShadow=true;S.add(o);
 // rupe con strati di terra
 const q=[],c=[],iy=[],nn=46,K=['#5d7a37','#6b4a2c','#8a6238','#a8794a','#7c5a3e','#b08d63','#8d7358','#6d5c4e','#5b5048'].map(x=>new T.Color(x));
 for(let i=0;i<=nn;i++)for(let j=0;j<=nt;j++){const t=j/nt*TAU,k=i/nn,x0=cos(t),z0=sin(t),rb=bordo(t),y0=H(x0*rb,z0*rb);
  const rg=no(t*26,k*7)*.9+no(t*70,k*22)*.45+abs(no(t*11+3,k*2))*2.6*k,rr=rb*(1-.62*Math.pow(k,1.7))+(i?rg*(1.1+k*2):0),y=mix(y0,-24-5*no(t*5,2),Math.pow(k,1.05));
  q.push(x0*rr,y,z0*rr);const st=cl(k*1.25)*7.4+no(t*8,k*3)*.55+.75*(i>0),si=cl(floor(st),0,8),C=K[i<1?0:si].clone().multiplyScalar(.82+.3*ha(j,i)+.18*rg);c.push(C.r,C.g,C.b)}
 for(let i=0;i<nn;i++)for(let j=0;j<nt;j++){const a=i*(nt+1)+j,b=a+nt+1;iy.push(a,a+1,b,b,a+1,b+1)}
 let r=new T.BufferGeometry();r.setAttribute('position',new T.Float32BufferAttribute(q,3));r.setAttribute('color',new T.Float32BufferAttribute(c,3));r.setIndex(iy);r=r.toNonIndexed();r.computeVertexNormals();
 const m=new T.Mesh(r,new T.MeshStandardMaterial({vertexColors:true,roughness:1}));m.castShadow=m.receiveShadow=true;S.add(m)}
function pianta(){
 const N=leg?3072:4096,k=N/136,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),n=620,b=document.createElement('canvas');b.width=b.height=n;
 const w=b.getContext('2d'),D=w.createImageData(n,n),mx=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=(i/n-.5)*136,z=(j/n-.5)*136;let C=[108,140,62];
  if(hypot(x,z)<70){const h=H(x,z),s=hypot(H(x+.5,z)-h,H(x,z+.5)-h)*2,f=fb(x*.14,z*.14),f2=fb(x*.6,z*.6);
   C=mx([98,132,56],[150,163,78],cl(.45+f));C=mx(C,[70,104,48],ss(14,6,hypot(x+35,z+16))*.7);
   C=mx(C,[128,112,92],ss(.9,1.5,s+f2*.35));C=mx(C,[243,247,252],max(ss(9.6,11,h+f2*1.4)*ss(16,8,abs(x+6)),ss(9.5,7.5,hypot(x,z+27)+f2*2)));
   const lg=hypot((x+36)/1.15,z-10);C=mx(C,[206,186,132],ss(9.9,9,lg)*ss(-1,1,1));const rv=dl(x,z,FIUME);C=mx(C,[166,150,112],ss(3.3,2.4,rv));
   C=mx(C,[132,92,58],ss(5.5,3,abs(x-26)+f2*2)*ss(-34,-32,z)*ss(-20,-22,z)*.9)}
  const q=(j*n+i)*4;D.data[q]=C[0];D.data[q+1]=C[1];D.data[q+2]=C[2];D.data[q+3]=255}
 w.putImageData(D,0,0);g.drawImage(b,0,0,N,N);
 const X=x=>(x+68)*k,A=(x,z,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(X(x),X(z),r*k,0,TAU);g.fill()};
 for(let i=0;i<36000;i++){const x=R(-65,65),z=R(-65,65);g.fillStyle=R()<.5?`rgba(30,50,10,${R(.05,.16)})`:`rgba(255,250,200,${R(.04,.14)})`;const s=R(.05,.22)*k;g.fillRect(X(x),X(z),s,s)}
 const campo=(x,z,w,h,r,a,b,s)=>{g.save();g.translate(X(x),X(z));g.rotate(r);g.fillStyle=a;g.fillRect(-w*k/2,-h*k/2,w*k,h*k);g.fillStyle=b;for(let i=-w/2+.1;i<w/2-.1;i+=s)g.fillRect(i*k,-h*k/2,s*k*.45,h*k);g.restore()};
 campo(17,14,7,6,.3,'#a98a55','#5d7d33',.55);campo(-8,27,7,8,-.2,'#b9a45e','#d8c274',.5);campo(-3.5,11.8,4,3,.1,'#8f9d4d','#6d8a38',.4);campo(-24,-4,6,8,.4,'#b99b5c','#64863a',.55);campo(17,24,5,4,.7,'#93a951','#7b953d',.4);
 const via=(P,w,neve)=>{const d=(c,l,da=[])=>{g.strokeStyle=c;g.lineWidth=l*k;g.setLineDash(da.map(x=>x*k));g.beginPath();P.forEach(([x,z],i)=>{if(!i)return g.moveTo(X(x),X(z));const n=P[i+1];n?g.quadraticCurveTo(X(x),X(z),X((x+n[0])/2),X((z+n[1])/2)):g.lineTo(X(x),X(z))});g.stroke()};
  g.lineCap='round';g.lineJoin='round';if(neve===2){d('#b59b6c',w+.4);d('#d2bd90',w);return}d(neve?'#cfd8e2':'#c9bfa6',w+.55);d(neve?'#8d959e':'#5b6067',w);g.lineCap='butt';d('#f2f2ee',.09,[.7,.6])};
 via([[0,10],[-4,16],[-2,24],[2,32],[2,41]],1.9);via([[-31,37],[-24,43.4],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2],[9,1]],2);
 via([[13,-3],[8,-12],[8,-20],[0,-25.5]],1.9);via([[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26],[50,-22],[57,-19.5],[70,-18]],2);SENT.forEach(p=>via(p,1.1,2));via([[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-22,20],[-28,30],[-31,37]],1.9);via([[-9,-25.5],[0,-25.3],[9,-25.5]],2.3,1);
 // piazza
 A(0,1,8.8,'#b7a88f');g.strokeStyle='#cdbfa6';g.lineWidth=.12*k;g.setLineDash([]);for(let r=1;r<9;r+=1){g.beginPath();g.arc(X(0),X(4),r*k,0,TAU);g.stroke()}
 A(17,-5,6.4,'#aeb0ae');g.fillStyle='#c5c6c2';for(let i=0;i<9;i++)for(let j=0;j<9;j++)if((i+j)%2)g.fillRect(X(12.5+i),X(-9.5+j),k,k);
 // area di attesa
 g.fillStyle='#6a6f76';g.fillRect(X(16),X(28.5),12*k,9*k);g.fillStyle='#f4f4f0';for(let i=0;i<9;i++)g.fillRect(X(16.6+i*1.3),X(28.7),.09*k,2.2*k);
 g.lineWidth=.16*k;g.strokeStyle='#3ddc6a';g.strokeRect(X(16.6),X(31.6),10.8*k,5.4*k);g.fillStyle='#3ddc6a22';g.fillRect(X(16.6),X(31.6),10.8*k,5.4*k);
 // bacino in secca
 {A(-54.5,-8,4.5,'#b89a6a');A(-54.5,-8,3.6,'#a98a5c');g.strokeStyle='#6f5636';g.lineWidth=.07*k;for(let i=0;i<70;i++){let x=-54.5+R(-3.4,3.4),z=-8+R(-3.4,3.4);if(hypot(x+54.5,z+8)>3.6)continue;g.beginPath();g.moveTo(X(x),X(z));for(let j=0;j<4;j++){x+=R(-.55,.55);z+=R(-.55,.55);g.lineTo(X(x),X(z))}g.stroke()}}
 g.fillStyle='#b9764a';g.fillRect(X(-7.5),X(52.6),12.5*k,5*k);g.strokeStyle='#fff';g.lineWidth=.1*k;g.strokeRect(X(-.2),X(54.3),3.2*k,2.6*k);
 // campo sportivo
 g.fillStyle='#5f9a45';g.fillRect(X(-26),X(28),16*k,11.6*k);g.fillStyle='#6aa74e';for(let i=0;i<8;i+=2)g.fillRect(X(-26+i*2),X(28),2*k,11.6*k);g.strokeStyle='#fff';g.lineWidth=.12*k;g.strokeRect(X(-25.5),X(28.5),15*k,10.6*k);g.beginPath();g.moveTo(X(-18),X(28.5));g.lineTo(X(-18),X(39.1));g.stroke();g.beginPath();g.arc(X(-18),X(33.8),1.7*k,0,TAU);g.stroke();
 g.fillStyle='#fff';for(let i=0;i<6;i++)g.fillRect(X(-1.2+i*.42),X(37.4),.24*k,1.5*k);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}

/* ---------- case, persone, mezzi ---------- */
const MURI=['#e9c98f','#e2a878','#f0dcb4','#d98f6a','#efd0a0','#e8b9a0','#f3e6cc'],TEG=['#b2543a','#a3492f','#bd6545'],PERS=['#c0392b','#2e86ab','#f2b134','#6a4c93','#3b8f5a','#e07a5f','#4a6fa5','#d9d4c7'];
const pick=a=>a[floor(R(a.length))];
function finestra(b,x,y,z,ry,pers='#3f6b4f'){b.in(x,y,z,ry);b.box('#f6efe2',0,-.07,.0,.62,.94,.07);b.box('#2d4154',0,0,.02,.44,.78,.08);b.box('#f6efe2',0,0,.045,.05,.78,.07);b.box(pers,-.4,0,.03,.26,.8,.07);b.box(pers,.4,0,.03,.26,.8,.07);b.box('#d9cdb8',0,-.13,.06,.8,.08,.16);b.out()}
function tetto(b,w,d,y,c,neve){const h=d*.32;b.a('tet',c,0,y,0,w+.5,h,d+.6);b.box('#8f5a3c',0,y-.1,0,w+.36,.12,d+.46);for(let i=-w/2;i<=w/2;i+=.42)for(const s of[1,-1])b.a('box',c,i,y+h*.5+.05,s*(d+.6)*.25,.07,.07,hypot(h,(d+.6)/2),s*Math.atan2(h,(d+.6)/2),0,0);b.box(c,0,y+h-.05,0,w+.5,.13,.18);if(neve)b.a('tet','#f7faff',0,y+.12,0,w+.55,h+.12,d+.5)}
function edificio(b,x,y,z,ry,w,d,pi,o={}){b.in(x,y,z,ry);const h=pi*1.55,m=o.m||pick(MURI),P=o.p||pick(['#3f6b4f','#7b4a34','#56738a']);
 b.box(m,0,-1.2,0,w,h+1.2,d);b.box('#b9aa92',0,-1.2,0,w+.1,1.65,d+.1);for(let i=1;i<pi;i++)b.box('#f5ead6',0,i*1.55-.04,0,w+.08,.09,d+.08);b.box('#f5ead6',0,h-.16,0,w+.18,.16,d+.18);
 const nx=max(1,floor(w/1.45)),nz=max(1,floor(d/1.5));
 for(let f=0;f<pi;f++){const yy=f*1.55+.42;for(let i=0;i<nx;i++){const xx=(i-(nx-1)/2)*w/nx;if(!(f===0&&i===floor(nx/2)&&!o.np))finestra(b,xx,yy,d/2,0,P);finestra(b,xx,yy,-d/2,PI,P)}for(let i=0;i<nz;i++){const zz=(i-(nz-1)/2)*d/nz;finestra(b,w/2,yy,zz,PI/2,P);finestra(b,-w/2,yy,zz,-PI/2,P)}}
 if(!o.np){const xx=(floor(nx/2)-(nx-1)/2)*w/nx;b.box('#d8cbb2',xx,0,d/2,.86,1.3,.12);b.box('#5a3825',xx,0,d/2+.03,.62,1.16,.12);b.box('#cbbca2',xx,0,d/2+.2,1,.1,.4)}
 if(o.piatto){b.box('#cfc4b0',0,h,0,w+.2,.1,d+.2);for(const s of[1,-1]){b.box(m,0,h,s*d/2,w+.2,.42,.14);b.box(m,s*w/2,h,0,.14,.42,d+.2)}}else{tetto(b,w,d,h,o.t||pick(TEG),o.neve);b.box('#b98d6c',w*.27,h+d*.08,-d*.18,.36,d*.3+.25,.36);b.box('#8a4b33',w*.27,h+d*.38+.2,-d*.18,.46,.1,.46)}b.out()}
const PELLE=['#f0c9a4','#d9a07a','#a86f4b','#f3d3b5'],CAP=['#3a2a20','#6b4426','#1f1a18','#b58a4c','#8c8c8c'];
function persona(b,x,y,z,ry=0,o={}){const s=o.s||1,sk=o.pe||pick(PELLE),c=o.c||pick(PERS),g=o.g||pick(['#34435e','#4c4a48','#6a5641','#2f4b3e']);b.in(x,y,z,ry,s,o.rx||0);
 const sed=o.k==='giu',L=sed?.2:.44;
 if(sed){for(const q of[-.09,.09]){b.a('cap',g,q,.16,.12,.075,.1,.075,1.35);b.a('cap',g,q,.13,.02,.07,.07,.07)}}
 else{const p=o.k==='cam'?.45:0;for(const q of[-1,1]){b.a('cap',g,q*.085,.24,q*p*.18,.075,.1,.075,-q*p);b.box('#2b2624',q*.085,0,q*p*.34+.04,.12,.08,.22)}}
 b.a('cyl',c,0,L+.22,0,.165,.42,.115);b.a('sph',c,0,L+.41,0,.165,.08,.115);
 if(o.v){b.a('cyl',o.v,0,L+.24,0,.178,.34,.128);b.a('cyl','#f4f6f8',0,L+.18,0,.182,.05,.132)}
 const br={su:[2.6,2.6],tel:[2.35,.1],cam:[.6,-.6],av:[1.25,1.25],giu:[2.7,2.7]}[o.k]||[.12,-.12],hy=L+.38;
 br.forEach((a,i)=>{const q=i?1:-1;b.a('cap',c,q*.2,hy-cos(a)*.15,sin(a)*.15,.052,.085,.052,-a,0,q*.13);b.a('sph',sk,q*(.23),hy-cos(a)*.33,sin(a)*.33,.055,.055,.055)});
 b.a('cyl',sk,0,L+.47,0,.055,.1,.055);b.a('sph',sk,0,L+.63,.005,.135,.15,.135);
 for(const q of[-.05,.05])b.a('sph','#1d1d22',q,L+.645,.127,.017,.02,.012);
 if(o.e){b.a('sph',o.e,0,L+.69,0,.165,.12,.165);b.a('cyl',o.e,0,L+.665,.02,.19,.025,.2)}else{const h=o.h||pick(CAP);b.a('sph',h,0,L+.69,-.025,.148,.115,.145);if(o.lu)b.a('sph',h,0,L+.58,-.08,.13,.17,.08)}
 if(o.z){b.a('box',o.z,0,L+.24,-.17,.24,.32,.14)}b.out()}
const vol=(b,x,y,z,ry,k)=>persona(b,x,y,z,ry,{k,c:'#16479a',g:'#16479a',v:'#ff7a1a',e:R()<.6?'#ffffff':0,s:1.05});
function ruote(b,l,w,r=.2){for(const x of l)for(const q of[-1,1]){b.a('cyl','#1b1c1f',x,r,q*w,r,.16,r,PI/2);b.a('cyl','#b9bec5',x,r,q*(w+.07),r*.5,.04,r*.5,PI/2)}}
function auto(b,x,y,z,ry,c){b.in(x,y,z,ry);b.box(c,0,.16,0,1.75,.36,.84);b.box(c,-.08,.5,0,1,.32,.74);b.box('#27323f',-.08,.53,0,1.03,.25,.66);b.box('#27323f',-.08,.53,0,.84,.25,.76);b.box(c,-.08,.77,0,.94,.05,.72);b.box('#fff6cf',.86,.3,.27,.05,.12,.18);b.box('#fff6cf',.86,.3,-.27,.05,.12,.18);b.box('#c22',-.86,.3,.27,.05,.12,.18);b.box('#c22',-.86,.3,-.27,.05,.12,.18);ruote(b,[-.53,.55],.38);b.out()}
function furgone(b,c,fa,croce){b.box(c,-.2,.22,0,2.1,1.12,1);b.box(c,1.02,.22,0,.5,.58,.98);b.a('box',c,.92,.98,0,.44,.62,.94,0,0,-.5);b.a('box','#26313e',1.02,.99,0,.36,.44,.84,0,0,-.5);b.box('#26313e',.62,.8,0,.42,.36,1.02);b.box(fa,-.2,.52,0,2.12,.2,1.02);if(croce){b.box(croce,-.5,.82,.51,.36,.12,.03);b.box(croce,-.5,.7,.51,.12,.36,.03);b.box(croce,-.5,.82,-.51,.36,.12,.03);b.box(croce,-.5,.7,-.51,.12,.36,.03)}b.box('#2a6bff',.45,1.34,.24,.2,.13,.3);b.box('#2a6bff',.45,1.34,-.24,.2,.13,.3);b.box('#fff6cf',1.27,.45,.3,.04,.14,.2);b.box('#fff6cf',1.27,.45,-.3,.04,.14,.2);ruote(b,[-.75,.85],.46,.24)}
function camion(b,c){b.box('#24272c',0,.3,0,3.3,.16,.9);b.box(c,1.25,.36,0,.9,1.1,1.08);b.box('#26313e',1.55,.88,0,.34,.42,.98);b.box('#26313e',1.3,.88,0,.5,.4,1.1);b.box('#fff6cf',1.71,.5,.34,.04,.14,.2);b.box('#fff6cf',1.71,.5,-.34,.04,.14,.2);b.box('#2a6bff',1.2,1.46,0,.22,.13,.8);ruote(b,[-1.05,-.55,1.15],.48,.27)}

/* ---------- alberi ---------- */
const uv={t:{value:0},tp:{value:0}};
const matA=mat.clone();matA.onBeforeCompile=s=>{s.uniforms.uT=uv.t;s.uniforms.uTp=uv.tp;s.vertexShader='uniform float uT,uTp;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vec3 ip=instanceMatrix[3].xyz;float fz=smoothstep(17.,8.,distance(ip.xz,vec2(-34.,9.)))*uTp;float k=position.y*position.y;
 transformed.x+=k*(.004*sin(uT*1.6+ip.x)+fz*(.045+.025*sin(uT*5.+ip.z)));transformed.z+=k*.004*cos(uT*1.3+ip.z);`)};
function specie(f){const b=new B;f(b);return{g:b.geo(),l:[]}}
const AL={abete:specie(b=>{b.cyl('#6b4a30',0,0,0,.12,.8);for(let i=0;i<5;i++)b.a('con',['#2f5a34','#376840','#417748','#4a8350','#55905a'][i],0,.95+i*.46,0,.86-i*.15,.85,.86-i*.15,0,i,0,.16)}),
 neve:specie(b=>{b.cyl('#5d4433',0,0,0,.12,.8);for(let i=0;i<5;i++){b.a('con','#3a6248',0,.9+i*.46,0,.86-i*.15,.8,.86-i*.15,0,i);b.a('con','#f4f8ff',0,1.06+i*.46,0,.74-i*.13,.66,.74-i*.13,0,i,0,.15)}}),
 foglia:specie(b=>{b.cyl('#6e4e34',0,0,0,.13,1.3);b.a('cyl','#6e4e34',.2,1.2,0,.06,.7,.06,0,0,-.7);[[0,1.9,0,.8,'#5c8a3a'],[.5,1.6,.2,.55,'#6b9a43'],[-.45,1.65,.25,.56,'#547f35'],[.05,1.55,-.5,.55,'#4c7631'],[.1,2.4,.05,.5,'#78a84c']].forEach(([x,y,z,r,c])=>b.a('ico',c,x,y,z,r,r*.86,r,0,x*9,0,.3))}),
 pino:specie(b=>{b.a('cyl','#8a5f42',.06,1.3,0,.1,2.7,.1,0,0,-.05);for(let i=0;i<5;i++)b.a('cyl','#7c553b',.12+cos(i*1.26)*.35,2.75,sin(i*1.26)*.35,.04,.8,.04,sin(i*1.26)*.8,0,-cos(i*1.26)*.8);[[.1,3.15,0,1.05,'#3f7038'],[.75,3.05,.3,.62,'#4a7f41'],[-.6,3.05,.2,.66,'#376533'],[.1,3.05,-.7,.62,'#366331'],[.15,3.4,.1,.6,'#5a9049']].forEach(([x,y,z,r,c])=>b.a('ico',c,x,y,z,r,r*.42,r,0,x*7,0,.28))}),
 cipresso:specie(b=>{b.cyl('#5d4433',0,0,0,.09,.5);b.a('ico','#2f5534',0,1.75,0,.36,1.5,.36,0,0,0,.22);b.a('ico','#3b6540',.05,1.5,.06,.36,1.1,.34,0,1,0,.25)}),
 secco:specie(b=>{b.cyl('#2a211d',0,0,0,.1,2);for(let i=0;i<7;i++)b.a('cyl','#2f2621',cos(i*2.1)*.22,.9+i*.2,sin(i*2.1)*.22,.03,.7-i*.05,.03,sin(i*2.1)*.9,0,-cos(i*2.1)*.9)})};
const pianta1=(k,x,z,s=1)=>AL[k].l.push([x,H(x,z)-.06,z,s*R(.8,1.2),R(TAU)]);
const LIB=Z.filter(z=>!['incendio','coc','temporale'].includes(z.id)).map(z=>{const[r,t,p]=z.cam,x=z.tg?z.tg[0]:z.p[0],q=z.tg?z.tg[2]:z.p[1],d=r*sin(p)*1.05;return[[x,q],[x+sin(t)*d,q+cos(t)*d]]});
const VIE=[...SENT,[[44,-26],[50,-22],[57,-19.5],[70,-18]],[[0,10],[-4,16],[-2,24],[2,32],[2,41]],[[-31,37],[-24,43.4],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2]],[[13,-3],[8,-12],[8,-20],[0,-25.5]],[[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26]],[[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-22,20],[-28,30],[-31,37]]];
const CAMPI=[[17,14,5],[-8,27,5.5],[-24,-4,5.5],[17,24,3.5]];
const lib=(x,z,m=1.9)=>hypot(x,z)<60.5&&dl(x,z,FIUME)>3.6&&hypot((x+36)/1.15,z-10)>10.6&&VIE.every(v=>dl(x,z,v)>m)&&CAMPI.every(([a,b,r])=>hypot(x-a,z-b)>r)&&PIANI.every(([a,b,,r])=>hypot(x-a,z-b)>r+.6)&&LIB.every(P=>dl(x,z,P)>2.7)&&hypot(x-10,z-26)>5.5&&hypot(x-27,z-20)>4;

/* ---------- parti fisse ---------- */
const F=new B;
const suolo=(x,z)=>H(x,z);
// borgo e chiesa
const MUN=[0,-3.2];
[[-7.2,1.5,.35,3,3,2],[-8,5.6,.15,2.8,2.6,2],[7.4,3.6,-.4,3,2.8,3],[8.2,-1,-.2,2.8,3,2],[-5.8,-9.6,.2,3.4,2.8,2],[3,-9.6,0,3.2,2.8,2],[-9.8,-4.6,.5,2.8,2.8,3]].forEach(([x,z,r,w,d,p])=>edificio(F,x,7,z,r,w,d,p));
F.in(-7.3,7,-2.2,.45);F.box('#efe0c2',0,-1,0,2.8,4,4.2);tetto(F,2.8,4.2,3,'#b2543a');F.box('#e6d3ae',0,-1,2.15,3,4.9,.24);F.a('tet','#e6d3ae',0,3.9,2.15,3.2,1,.3);F.box('#5a3825',0,0,2.26,.8,1.5,.12);F.a('cyl','#33506b',0,2.6,2.28,.42,.1,.42,PI/2);F.a('cyl','#f5ead6',0,2.6,2.26,.54,.08,.54,PI/2);
F.box('#efe0c2',-2,-1,-.9,1.25,7.6,1.25);F.box('#33302c',-2,5.2,-.9,.6,.9,1.3);F.box('#33302c',-2,5.2,-.9,1.3,.9,.6);F.box('#f5ead6',-2,6.5,-.9,1.5,.16,1.5);F.a('con','#b2543a',-2,7.35,-.9,1.05,1.5,1.05,0,.3);F.box('#d8b04a',-2,8.05,-.9,.05,.6,.05);F.box('#d8b04a',-2,8.35,-.9,.3,.05,.05);F.out();
// fontana, panchine, lampioni
F.cyl('#d9cdb8',0,7,5.4,1.35,.35);F.cyl('#5aa9d6',0,7.3,5.4,1.15,.08);F.cyl('#d9cdb8',0,7,5.4,.2,1.1);F.cyl('#d9cdb8',0,8,5.4,.55,.12);F.a('sph','#d9cdb8',0,8.3,5.4,.17,.22,.17);
const lamp=(x,z)=>{const y=suolo(x,z);F.cyl('#2d3b45',x,y,z,.05,1.9);F.a('sph','#fff3c4',x,y+2,z,.16,.18,.16);F.a('con','#2d3b45',x,y+2.2,z,.2,.12,.2)};
[[-3,7.5],[3,7.5],[-4,2],[4,2],[0,12.4],[-5.6,20],[.2,28],[4,35],[13,-4.5],[21,-4.5],[-4,38],[12,40.6]].forEach(a=>lamp(...a));
for(const[x,z,r]of[[-2.6,5.4,PI/2],[2.6,5.4,-PI/2],[-1.6,8,PI],[1.6,8,PI]]){F.in(x,7,z,r);F.box('#8a5a36',0,.26,0,1.1,.07,.36);F.box('#8a5a36',0,.42,-.17,1.1,.26,.06);F.box('#333',-.4,0,0,.07,.28,.3);F.box('#333',.4,0,0,.07,.28,.3);F.out()}
persona(F,-1.8,7,4.3,2,{});persona(F,2.2,7,3.4,-1,{lu:1});persona(F,1.7,7,3,1.6,{});vol(F,-2.6,7,.9,.3);vol(F,2.9,7,.8,-.4);
// case sparse
[[-7,36.5,.1,3,2.6,2],[-7.3,40,1.57,2.6,2.6,2],[9.2,37.2,-.1,3,2.8,2],[-17,22,.6,3,2.8,1],[13,28.6,.3,2.8,2.6,1],[-25,21.5,-.3,3,2.6,1],[35,-25.2,.3,2.8,2.6,2],[13.3,-21.6,.1,2.8,2.6,1],[-16,1,.4,3.2,2.8,1]].forEach(([x,z,r,w,d,p])=>edificio(F,x,min(suolo(x+w/2,z),suolo(x-w/2,z),suolo(x,z+d/2)),z,r,w,d,p));
// neve
[[-5,-30,.1,3.2,2.8,2],[4.4,-30.2,-.1,3.4,2.8,2],[0,-31.3,0,2.8,2.6,1]].forEach(([x,z,r,w,d,p])=>edificio(F,x,9,z,r,w,d,p,{neve:1}));
persona(F,-2.6,9,-28,.4,{c:'#c0392b',k:'av'});F.a('cyl','#8a5a36',-2.45,9.5,-27.6,.03,1,.03,.7);F.a('box','#7d8790',-2.3,9.12,-27.2,.34,.05,.3,.4);
F.a('sph','#fff',5.6,9.35,-27.7,.42,.42,.42);F.a('sph','#fff',5.6,9.95,-27.7,.3,.3,.3);F.a('con','#f08a24',5.6,9.98,-27.33,.05,.26,.05,PI/2);F.cyl('#222',5.6,10.2,-27.7,.22,.22);F.cyl('#222',5.6,10.2,-27.7,.32,.03);
// viadotto della ferrovia
{const zz=9;for(let x=20;x<=63;x+=1)F.box(x%2?'#c4a77d':'#b99a70',x,4.35,zz,1.01,.5,2);F.box('#9a8f80',41.5,4.85,zz,44,.14,1.7);for(const q of[-.4,.4])F.box('#5b5f66',41.5,5,zz+q,44,.08,.09);for(let x=20;x<63;x+=.7)F.box('#6b4c33',x,4.96,zz,.18,.06,1.3);
 for(const q of[-1,1])F.box('#d3bb92',41.5,4.85,zz+q,44,.3,.12);for(const x of[20.2,26,32,34,39.6,44.5,49.8,55,60.4]){F.box('#b99a70',x,-1,zz,.9,5.5,1.7);F.box('#d3bb92',x,3.9,zz,1.3,.45,1.9)}
 F.in(19,4.6,9,0);F.box('#e9c98f',-1.6,-2.5,0,3,4.6,2.6);F.in(-1.6,0,0);tetto(F,3,2.6,2.1,'#a3492f');F.out();finestra(F,-2.2,.7,1.3,0);finestra(F,-1,.7,1.3,0);F.out()}
// case lungo il fiume
edificio(F,25,2.5,13.4,.1,3.2,2.8,2,{piatto:1,m:'#f0dcb4'});edificio(F,24.6,2.5,4.4,-.1,3,2.8,2,{m:'#d98f6a'});edificio(F,33,2.5,2.6,0,2.6,2.4,2,{m:'#e9c98f'});edificio(F,33.6,min(2.5,H(33.6,19.5)),19.5,.2,2.6,2.4,2,{m:'#e8b9a0'});
persona(F,24.6,5.62,14,.6,{k:'su',c:'#c0392b'});persona(F,25.5,5.62,13.9,.9,{k:'su',c:'#f2b134',s:.72});persona(F,25.6,5.62,12.8,.8,{c:'#2e86ab',lu:1});
{F.in(27.2,2.5,14.2);F.cyl('#888',0,0,0,.05,1.9);F.a('con','#fff',0,2.2,0,.5,.8,.04,0,0,0);F.a('con','#d3202a',0,2.2,-.03,.62,.98,.04);F.out()}
// lago
{const y=suolo(-24.5,14);edificio(F,-24.8,y,13.4,-.9,3,2.6,1,{m:'#f0dcb4'});for(let i=0;i<7;i++)F.box('#9b7350',-28.2-i*.42,2.6,6.2,.36,.1,1);for(const x of[-28.2,-29.5,-30.7])for(const q of[-.42,.42])F.cyl('#6b4c33',x,1,6.2+q,.06,1.8);
 for(let i=0;i<4;i++){const x=-28-i*1.3,z=17.8+i*.5,yy=suolo(x,z);F.cyl('#ddd',x,yy,z,.03,1.2);F.a('con',i%2?'#e4572e':'#2e86ab',x,yy+1.3,z,.62,.3,.62)}persona(F,-26.6,suolo(-26.6,15.2),15.2,1.1,{k:'cam',c:'#f2b134'});persona(F,-27.5,suolo(-27.5,14.6),14.6,1.2,{k:'cam',c:'#c0392b',s:.75})}
// allerta: stazione meteo
{F.in(-13,5.4,16);F.cyl('#d5d9dd',0,-.4,0,3,.46);F.cyl('#eef1f4',0,0,0,2.7,.1);F.box('#27333f',0,0,-.5,1.7,.3,1);F.box('#27333f',0,.3,-.5,1.5,5.1,.6);
 F.in(-2,.1,.5);F.cyl('#e8ecf0',0,0,0,.05,2.4);F.box('#e8ecf0',0,2.35,0,1,.05,.05);F.a('con','#c0392b',.55,2.38,0,.12,.4,.12,0,0,-PI/2);F.box('#fff',0,1.1,0,.46,.5,.46);for(let i=0;i<4;i++)F.box('#cfd6dc',0,1.15+i*.12,0,.54,.04,.54);F.out();
 F.in(2,.1,.4);F.cyl('#9aa3ab',0,0,0,.2,.7);F.cyl('#dfe5ea',0,.7,0,.24,.16);F.out();persona(F,1,.1,1.4,-.5,{c:'#2e86ab',k:'av'});persona(F,-.6,.1,1.6,.3,{c:'#c0392b',s:.75});F.out()}
// area di attesa
{F.in(27.2,3.7,31.4);F.cyl('#9aa3ab',0,0,0,.07,3);F.box('#fff',0,2.5,.06,2.1,1.5,.08);F.box('#0a8a43',0,2.57,.1,1.96,1.36,.06);for(const[x,s]of[[-.5,.9],[0,1.1],[.5,.9]]){F.a('sph','#fff',x,3.52*s+(1-s)*2.7,.15,.12,.12,.04);F.box('#fff',x,2.85,.14,.2,.5*s,.03)}for(const[x,z,r]of[[-.86,3.75,-.8],[.86,3.75,.8],[-.86,2.75,.8],[.86,2.75,-.8]])F.box('#fff',x,z-.1,.14,.22,.07,.03,0,0,r);F.out();
 F.in(24.5,3.7,32.6);F.box('#e8ecf0',0,.55,0,1.8,.07,.7);for(const x of[-.8,.8])F.box('#8b949c',x,0,0,.06,.56,.6);F.box('#fff',-.4,.62,0,.3,.03,.4);F.box('#fff',.2,.62,.1,.3,.03,.4);F.out();vol(F,24.1,3.7,32,0);vol(F,25.1,3.7,32,0);
 F.in(24.5,3.7,32.3);for(const x of[-1.4,1.4])for(const z of[-1,1.1])F.cyl('#cdd3d8',x,0,z,.04,2.1);F.a('con','#1f5fbf',0,2.5,.05,2.05,.9,1.6,0,PI/10);F.out();
 for(const[x,c]of[[17.3,'#d9d4c7'],[19.9,'#3b6ea5']])auto(F,x,3.7,29.8,PI/2,c);
 [[18.4,33.6],[19.2,35.4],[20.6,34.2],[21.6,36],[23,35.2],[26,35.6],[18,36.2]].forEach(([x,z])=>persona(F,x,3.7,z,R(-.6,.6),{lu:R()<.5,s:R()<.25?.72:1}))}
// 112: incidente
auto(F,3.4,3.72,41.9,.5,'#c0392b');auto(F,5.6,3.72,41.1,2.6,'#e8e6df');persona(F,1.2,3.72,39.6,.25,{k:'tel',c:'#f2b134',s:1.15});F.box('#111',1.02,4.47,39.9,.07,.17,.03);persona(F,4.4,3.72,39.9,-.4,{k:'giu',c:'#2e86ab'});persona(F,4.95,3.72,40,-1,{lu:1,c:'#6a4c93'});
F.a('con','#d3202a',6.9,3.95,42.2,.3,.5,.03);
// alberi
{let n=0;for(let i=0;i<16000&&n<(leg?520:830);i++){const x=R(-61,61),z=R(-61,61);if(!lib(x,z))continue;const h=H(x,z),bosco=hypot(x+36,z+17)<14,lag=hypot(x+36,z-10)<17;
  if(h>17||hypot(x-26,z+28)<7.5&&abs(x-26)<4.6)continue;if(!bosco&&!lag&&fb(x*.12+3,z*.12)<-.02&&R()<.86)continue;
  const nv=h>9.8&&abs(x+4)<16&&z<-22;pianta1(nv?'neve':bosco?(R()<.7?'abete':'pino'):z<-20?'abete':pick(['foglia','foglia','pino','cipresso','foglia']),x,z,bosco?1.05:.95);n++}
 for(let i=0;i<9;i++){pianta1('cipresso',-6+cos(i*.7+2.4)*0-(i*.0),0,0);AL.cipresso.l.pop()}
 [[4.6,8.6],[-4.6,8.6],[6.4,6.6],[-6.6,8]].forEach(([x,z])=>pianta1('foglia',x,z,.75));for(let i=0;i<6;i++)pianta1('cipresso',-2.2+(i%2)*2.9-(i>3?1.5:0),14.5+i*1.9,.9);for(let i=0;i<5;i++)pianta1('pino',-28+i*0+R(-1,1),23+i*1.6,1);
 for(const[x,z]of[[-39.5,-9.5],[-31,-8.5],[-29.5,-12]])pianta1('secco',x,z,1.1)}
const OM=new T.Matrix4,CV=new T.Color;
for(const k in AL){const a=AL[k],m=new T.InstancedMesh(a.g,matA,max(1,a.l.length));m.count=a.l.length;a.l.forEach(([x,y,z,s,r],i)=>{OB.position.set(x,y,z);OB.rotation.set(0,r,0);OB.scale.setScalar(s);OB.updateMatrix();m.setMatrixAt(i,OB.matrix);m.setColorAt(i,CV.setHSL(.1+R(.08),.35,R(.72,1)))});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m)}
// cespugli e sassi
for(let i=0;i<520;i++){const x=R(-60,60),z=R(-60,60);if(!lib(x,z,1.3)||H(x,z)>9)continue;R()<.6?F.a('ico',pick(['#6f9a45','#5b8438','#86a852']),x,H(x,z)+.1,z,R(.2,.4),R(.16,.3),R(.2,.4),0,R(6),0,.3):F.a('ico',pick(['#9a9184','#857d72']),x,H(x,z)+.03,z,R(.12,.34),R(.1,.24),R(.12,.3),0,R(6),0,.4)}
// staccionate vigna
for(let i=0;i<8;i++)for(let j=0;j<7;j++){const x=14.2+i*.8,z=11.6+j*.8;F.a('ico','#5f8a35',x,H(x,z)+.28,z,.2,.26,.34,0,i+j,0,.3)}
F.mesh();

/* ---------- acqua ---------- */
const acq=(c,o=.86)=>new T.MeshPhysicalMaterial({color:c,roughness:.12,metalness:0,transparent:true,opacity:o,clearcoat:.6,envMapIntensity:1.5});
function specchio(g,m,y,x=0,z=0){const o=new T.Mesh(g,m);o.rotation.x=-PI/2;o.position.set(x,y,z);o.receiveShadow=true;S.add(o);return o}
const lago=specchio(new T.PlaneGeometry(25,22,40,36),acq('#2f7fa8'),2.35,-36,10);
{const p=lago.geometry.attributes.position,ix=lago.geometry.index.array,k=[];for(let i=0;i<ix.length;i+=3){let ok=1;for(let j=0;j<3;j++)if(hypot(p.getX(ix[i+j])/1.15,p.getY(ix[i+j]))>10.4||hypot(p.getX(ix[i+j])-36,10-p.getY(ix[i+j]))>60)ok=0;ok&&k.push(ix[i],ix[i+1],ix[i+2])}lago.geometry.setIndex(k)}
let fiume;{const p=[],ix=[],c=new T.CatmullRomCurve3(FIUME.map(([x,z])=>new T.Vector3(x,0,z))),n=70;for(let i=0;i<=n;i++){const a=c.getPoint(i/n),t=c.getTangent(i/n);for(let j=0;j<=6;j++){const q=(j/6-.5)*6.4*(i<4?i/4:1),x=a.x-t.z*q,z=a.z+t.x*q,r=hypot(x,z),rb=bordo(Math.atan2(z,x))+.15,l=r>rb?rb/r:1;p.push(x*l,0,z*l)}}for(let i=0;i<n;i++)for(let j=0;j<6;j++){const a=i*7+j,b=a+7;ix.push(a,b,a+1,b,b+1,a+1)}
 const b=p.length/3;p.push(30.5,0,9);for(let i=0;i<=48;i++){const t=i/48*TAU;p.push(30.5+cos(t)*10.4,0,9+sin(t)*11);if(i)ix.push(b,b+i+1,b+i)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();fiume=new T.Mesh(g,new T.MeshPhysicalMaterial({color:'#3d86a3',roughness:.14,transparent:true,opacity:.88,clearcoat:.5,side:T.DoubleSide,envMapIntensity:1.4}));fiume.receiveShadow=true;S.add(fiume)}

const onda=m=>{m.onBeforeCompile=s=>{s.uniforms.uT=uv.t;s.vertexShader='varying vec3 vMo;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMo=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader='varying vec3 vMo;uniform float uT;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec2 q=vMo.xz;vec2 w=vec2(cos(q.x*2.3+uT*1.3+sin(q.y*1.7))+.6*cos(q.x*5.1-q.y*3.+uT*2.),cos(q.y*2.7-uT*1.1+sin(q.x*1.9))+.6*cos(q.y*4.7+q.x*3.3+uT*1.7));normal=normalize(normal+(viewMatrix*vec4(w.x*.11,0.,w.y*.11,0.)).xyz);}`).replace('#include <color_fragment>',`#include <color_fragment>
 {vec2 q=vMo.xz;float f=sin(q.x*1.9+sin(q.y*2.1+uT*.7)*1.3)+sin(q.y*2.3+sin(q.x*1.6-uT*.6)*1.4);diffuseColor.rgb*=1.+.09*f;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.93,.95),smoothstep(1.62,1.95,f)*.45);}`)}};onda(lago.material);onda(fiume.material);
/* ---------- particelle ---------- */
const uS={value:1};
class Pt{constructor(n,add,nasci,muovi){this.n=n;this.v=Array.from({length:n},()=>({x:0,y:-99,z:0,s:0,a:0,r:1,g:1,b:1,l:0}));this.nasci=nasci;this.muovi=muovi;const g=this.g=new T.BufferGeometry;this.P=new Float32Array(n*3);this.C=new Float32Array(n*4);this.D=new Float32Array(n);
 g.setAttribute('position',new T.BufferAttribute(this.P,3));g.setAttribute('col',new T.BufferAttribute(this.C,4));g.setAttribute('dim',new T.BufferAttribute(this.D,1));
 this.o=new T.Points(g,new T.ShaderMaterial({uniforms:{uS},transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,vertexShader:'attribute vec4 col;attribute float dim;varying vec4 v;uniform float uS;void main(){v=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=dim*uS/-m.z;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*v.a;if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);\n#include <colorspace_fragment>\n}'}));this.o.frustumCulled=false;S.add(this.o)}
 step(dt,k){for(let i=0;i<this.n;i++){const p=this.v[i];p.l-=dt;if(p.l<=0){if(R()<k)this.nasci(p,i);else{p.a=0;p.l=R(.3)}}else this.muovi(p,dt);this.P[i*3]=p.x;this.P[i*3+1]=p.y;this.P[i*3+2]=p.z;this.C.set([p.r,p.g,p.b,p.a],i*4);this.D[i]=p.s}for(const k in this.g.attributes)this.g.attributes[k].needsUpdate=true}}
let vento=1;
const FU=[[-36,-14],[-33.5,-13],[-34.6,-16],[-31.6,-14.6],[-37.6,-16.4]];
const fuoco=new Pt(tel?130:210,1,p=>{const f=pick(FU);p.x=f[0]+R(-1.1,1.1);p.z=f[1]+R(-1.1,1.1);p.y=H(p.x,p.z)+R(0,1.4);p.m=p.l=R(.5,1.1);p.s=R(1,2);p.r=1;p.g=R(.25,.5);p.b=.05;p.a=.8},(p,d)=>{p.y+=d*2.6;p.x+=d*vento*1.3;const k=p.l/p.m;p.s*=1-d*.9;p.a=.6*k;p.g=.12+.42*k});
const fumo=new Pt(tel?110:170,0,p=>{const f=pick(FU);p.x=f[0]+R(-1,1);p.z=f[1]+R(-1,1);p.y=H(p.x,p.z)+2.4;p.m=p.l=R(3,6);p.s=2;p.q=R(.7,1.3);const c=R(.16,.4);p.r=p.g=p.b=c;p.a=0},(p,d)=>{const k=1-p.l/p.m;p.y+=d*2.1*p.q;p.x+=d*vento*(1.2+k*3.2)*p.q;p.z+=d*R(-.4,.4);p.s=2+k*5;p.a=.42*ss(0,.12,k)*(1-k)});
const neve=new Pt(tel?380:650,0,p=>{p.x=R(-13,11);p.z=R(-39,-17);p.y=R(11,21);p.l=9;p.s=R(.13,.3);p.r=p.g=p.b=1;p.a=.95;p.f=R(6);p.w=R(1.1,2)},(p,d)=>{p.y-=d*p.w;p.x+=d*sin(p.f+=d)*.6;if(p.y<9)p.l=0});
const polv=new Pt(150,0,p=>{const z=Z[5].go>.05&&sel===Z[5]?0:1;if(z){p.x=26+R(-3,3);p.z=mix(-32,-20,Z[4].q)+R(-1.5,1.5);p.y=H(p.x,p.z)+.5;p.a=Z[4].q>.02&&Z[4].q<.9?.24:0}else{p.x=17+R(-6,6);p.z=-6+R(-3,3);p.y=5.6+R(0,.4);p.a=.17}p.a0=p.a;p.m=p.l=R(1,2.2);p.s=R(1,2.4);p.r=.62;p.g=.5;p.b=.38},(p,d)=>{p.y+=d*.7;p.s+=d*1.2;p.a=p.a0*p.l/p.m});
const fumoA=new Pt(36,0,p=>{p.x=4.15;p.z=41.45;p.y=4.3;p.m=p.l=R(1.5,3);p.s=.5;p.r=p.g=p.b=.75;p.a=.4},(p,d)=>{const k=1-p.l/p.m;p.y+=d*1.1;p.x+=d*.35;p.s=.5+k*1.6;p.a=.4*(1-k)});
const PN=tel?420:700,pio=new T.LineSegments(new T.BufferGeometry,new T.LineBasicMaterial({color:'#d6e8f7',transparent:true,opacity:0}));{const a=new Float32Array(PN*6);for(let i=0;i<PN;i++){const x=R(-47,-21),z=R(-2,24),y=R(2,15);a.set([x,y,z,x+.28,y-.95,z],i*6)}pio.geometry.setAttribute('position',new T.BufferAttribute(a,3));pio.frustumCulled=false;S.add(pio)}

/* ---------- scene animate ---------- */
const nb=(p,f,m)=>{const b=new B;f(b);return b.mesh(p,m)};
// 1 allerta
const LUCI=['#00b84a','#ffe500','#ff7a00','#f0001c'];let livello=1;
const luci=LUCI.map((c,i)=>{const m=new T.Mesh(new T.CylinderGeometry(.5,.5,.16,28),new T.MeshBasicMaterial({color:c,toneMapped:false,fog:false}));m.rotation.x=PI/2;m.position.set(-13,10.2-i*1.22,15.86);S.add(m);return m});
// 2 casa e zaino
const interno=(b,w,d,h,mu,pav,arr)=>{b.box(pav,0,-.12,0,w,.12,d);b.box(mu,0,0,-d/2+.06,w,h,.12);for(const q of[-1,1])b.box(mu,q*(w/2-.06),0,0,.12,h,d);arr(b)};
nb(S,b=>{b.in(3.4,4.6,18.6,.12);b.box('#b9aa92',0,-1,0,5,1,3.6);interno(b,5,3.6,1.7,'#f3e2c0','#b98a5b',b=>{b.box('#fff',-1.8,0,-1.4,1,.75,.6);b.box('#c9ced3',-.9,0,-1.4,.7,1.3,.6);b.box('#8a5a36',.6,.62,-.2,1.3,.08,.8);for(const x of[.05,1.15])for(const z of[-.5,.1])b.box('#8a5a36',x,0,z,.07,.62,.07);persona(b,.6,0,-.95,0,{c:'#2e86ab',k:'av'});persona(b,1.6,0,.1,-1.3,{c:'#6a4c93',lu:1,k:'av'});persona(b,-.3,0,.3,.9,{c:'#f2b134',s:.7});b.box('#fff',.5,.7,-.15,.5,.02,.35);b.box('#5a3825',2.38,0,.9,.1,1.3,.7);b.box('#33506b',-1.4,.8,-1.7,.7,.6,.05)});
 b.in(0,1.82,0);interno(b,5,3.6,1.6,'#e7c9b0','#a87848',b=>{b.box('#eae6dc',-1.5,0,-.8,1.2,.4,1.9);b.box('#3b6ea5',-1.5,.4,-.5,1.24,.08,1.3);b.box('#fff',-1.5,.4,-1.45,.8,.14,.35);b.box('#8a5a36',1.6,0,-1.45,1,1.35,.5);b.box('#33506b',.3,.6,-1.7,.8,.7,.05);b.box('#c0392b',.7,.01,.3,1.4,.02,1)});b.in(0,1.6,-.4);tetto(b,5,3.6,0,'#b2543a');b.out();b.out();b.out()});
const zai=gr(9.9,4.45,22.6);zai.scale.setScalar(1.5);
nb(zai,b=>{b.a('cap','#e8590c',0,.55,0,.42,.24,.3);b.box('#e8590c',0,.02,0,.8,.62,.52);b.box('#c44a00',0,.1,.27,.6,.42,.14);b.box('#ffe08a',0,.36,.35,.5,.05,.02);for(const q of[-1,1])b.box('#5b2a0c',q*.22,.1,-.29,.1,.8,.06);b.cyl('#d8d2c0',0,-.06,0,1,.06)});
const KIT=[['Acqua',b=>{b.cyl('#6fc3ee',0,0,0,.12,.5);b.cyl('#1f6fb2',0,.5,0,.06,.1)}],['Torcia',b=>{b.cyl('#333',0,0,0,.08,.4);b.cyl('#f2b134',0,.4,0,.13,.14)}],['Radio a pile',b=>{b.box('#b5322a',0,0,0,.5,.32,.16);b.a('cyl','#222',-.12,.16,.09,.1,.03,.1,PI/2);b.cyl('#ddd',.2,.3,0,.012,.4)}],['Pronto soccorso',b=>{b.box('#fff',0,0,0,.5,.36,.2);b.box('#0a8a43',0,.15,.11,.24,.07,.02);b.box('#0a8a43',0,.065,.11,.07,.24,.02)}],['Medicine',b=>{b.cyl('#f08a24',0,0,0,.12,.3);b.cyl('#fff',0,.3,0,.13,.09)}],['Documenti',b=>{b.box('#1d4f91',0,0,0,.38,.5,.05);b.box('#e9d9a0',0,.18,.03,.2,.14,.01)}],['Cibo',b=>{b.cyl('#c9ced3',0,0,0,.16,.3);b.cyl('#3b8f5a',0,.05,0,.163,.2)}]].map(([n,f],i)=>{const g=gr(0,.5,0,zai);nb(g,f);const e=document.createElement('b');e.textContent=n;e.hidden=true;$('targhe').append(e);return{g,e,i}});
// 3 nuvola, fulmine, barca
const nub=gr(-34,14.5,10),matN=new T.MeshStandardMaterial({color:'#5f6b7a',roughness:1,transparent:true,opacity:0});
for(let i=0;i<26;i++){const m=new T.Mesh(G.sph,matN);m.position.set(R(-9,9),R(-.8,1.6),R(-7,7));m.scale.set(R(2,4),R(1.2,2.1),R(2,3.4));nub.add(m)}
const ful=new T.Mesh((()=>{const b=new B;let x=0,y=0;for(let i=0;i<7;i++){const nx=x+R(-1.1,1.1),ny=y-1.65,l=hypot(nx-x,ny-y);b.a('box','#fff',(x+nx)/2,(y+ny)/2,0,.16,l+.1,.16,0,0,-Math.atan2(nx-x,y-ny)*-1);x=nx;y=ny}return b.geo()})(),new T.MeshBasicMaterial({color:'#fdfbe6'}));ful.position.set(-38,14,8);S.add(ful);
const barca=gr(-37,2.35,12.5);nb(barca,b=>{b.a('sph','#f4f1ea',0,.12,0,1.1,.36,.4);b.box('#a4703f',0,.36,0,1.5,.05,.5);b.cyl('#c9ab7b',0,.3,0,.04,2.4);b.a('tet','#fff',.42,.65,0,.8,1.8,.03)});
// 4 auto nel sottopasso
const galle=gr(29,1.62,9.6);nb(galle,b=>auto(b,0,0,0,PI/2-.1,'#2f7ac0'));
const treno=gr(44,5.05,9);nb(treno,b=>{for(let i=0;i<3;i++){b.in(i*3.1,0,0);b.box('#e8ecf0',0,.18,0,2.95,1.1,1.05);b.box('#1c4f9c',0,.3,0,2.97,.22,1.08);b.box('#26313e',0,.72,0,2.6,.36,1.08);b.box('#c9ced3',0,1.28,0,2.8,.1,.9);b.out()}});
// 5 frana
const fr=[];for(let i=0;i<46;i++){const b=new B,s=R(.35,1.05);b.a('ico',pick(['#7b5637','#8f6a45','#6b4a2f','#94836d']),0,0,0,s,s*.75,s,R(3),R(3),0,.5);const m=b.mesh();fr.push({m,x:26+R(-3,3),z0:R(-34,-28.5),z1:R(-23,-17.6),k:R(.0,.35),r:R(3,9)})}
const pali=gr(29.8,H(29.8,-22.5),-22.5);nb(pali,b=>{b.cyl('#7a5a3c',0,-.3,0,.09,3.4);b.box('#7a5a3c',0,2.7,0,1.3,.1,.1)});
nb(S,b=>{const f=(x,z,r,o)=>persona(b,x,H(x,z),z,r,o);f(33,-20.6,1.4,{k:'cam',c:'#c0392b'});f(34,-21.2,1.4,{k:'cam',c:'#f2b134',s:.75});f(20.2,-17,-1.2,{k:'su',c:'#2e86ab'});auto(b,17.6,H(17.6,-18.6)+.05,-18.6,0,'#e8e6df')});
// 6 terremoto
const sism=[];[[11.6,-11,.25,3,3,3,{m:'#e2a878'}],[22.4,-10.6,-.25,3,3,3,{m:'#e9c98f'}],[23.4,-5.8,-.5,2.6,2.6,2,{m:'#f0dcb4'}]].forEach(([x,z,r,w,d,p,o])=>{const g=gr(x,5.6,z);nb(g,b=>edificio(b,0,0,0,r,w,d,p,o));sism.push(g)});
{const g=gr(17,5.6,-11);sism.push(g);nb(g,b=>{b.box('#b9aa92',0,-1,0,5.2,1,3.6);for(let f=0;f<3;f++){b.in(0,f*1.75,0);interno(b,5.2,3.6,1.63,['#f3e2c0','#dcd3e6','#d6e3d2'][f],'#b98a5b',b=>{if(!f){b.box('#8a5a36',0,.78,.4,1.9,.12,1.2);for(const x of[-.85,.85])for(const z of[-.08,.88])b.box('#6d4526',x,0,z,.13,.78,.13);persona(b,-.38,0,.5,.2,{k:'giu',c:'#c0392b',s:.86});persona(b,.4,0,.45,-.2,{k:'giu',c:'#2e86ab',s:.72});b.box('#7d5433',2.1,0,-1.3,.7,1.4,.5);b.box('#fff',-2,0,-1.35,.8,.8,.5)}else if(f==1){b.box('#eae6dc',-1.4,0,-.7,1.4,.4,2);b.box('#c0563b',-1.4,.4,-.4,1.44,.08,1.4);b.box('#7d5433',1.5,0,-1.4,1.3,1.35,.4);for(let i=0;i<5;i++)b.box(PERS[i],1.05+i*.22,.75,-1.2,.14,.4,.16)}else{b.box('#3b6ea5',0,0,-1.1,2,.45,.8);b.box('#3b6ea5',0,.45,-1.42,2,.45,.2);b.box('#222',1.9,.6,-1.68,1,.6,.06)}});b.out()}b.in(0,5.25,-.2);tetto(b,5.2,3.6,0,'#a3492f');b.out()})}
const crepe=nb(S,b=>{for(let i=0;i<4;i++){let x=13+i*2.4,z=-6.4+R(2);for(let j=0;j<6;j++){const a=R(-.7,.7)+i,l=R(.5,.9);b.box('#2b2624',x+cos(a)*l/2,5.6,z+sin(a)*l/2,l,.035,.09,-a);x+=cos(a)*l;z+=sin(a)*l}}});
const tego=[];for(let i=0;i<14;i++){const b=new B;b.box('#b2543a',0,0,0,.34,.09,.24);const m=b.mesh();tego.push({m,x:R(12.5,21.5),z:R(-8.8,-7.6),y:R(9,11),d:R(1.5),k:0})}
// 7 elicottero
const eli=gr(0,0,0);nb(eli,b=>{b.a('sph','#f2c230',0,0,0,1,.62,.6);b.a('sph','#26313e',.5,.08,0,.6,.45,.5);b.a('cyl','#d3202a',-1.5,.12,0,.12,2,.12,0,0,PI/2);b.box('#d3202a',-2.4,.1,0,.4,.7,.07);for(const q of[-.4,.4]){b.box('#444',0,-.85,q,1.6,.05,.05);b.cyl('#444',.3,-.85,q,.03,.5);b.cyl('#444',-.3,-.85,q,.03,.5)}b.cyl('#444',0,.55,0,.06,.3)});
const pala=gr(0,.88,0,eli);nb(pala,b=>{b.box('#333',0,0,0,4.8,.03,.16);b.box('#333',0,0,0,.16,.03,4.8)});
const sec=gr(0,-3,0,eli);nb(sec,b=>{b.cyl('#ff7a1a',0,0,0,.4,.6);b.cyl('#333',0,.6,0,.015,2)});
const acquaE=new Pt(70,0,p=>{p.x=eli.position.x+R(-.3,.3);p.y=eli.position.y-3.1;p.z=eli.position.z+R(-.3,.3);p.l=1.1;p.s=R(.4,.9);p.r=.75;p.g=.9;p.b=1;p.a=.6},(p,d)=>{p.y-=d*7;p.s+=d;p.a-=d*.4});
nb(S,b=>{const y=H(-22.8,-9);b.in(-22.4,y,-9.6,1.2);camion(b,'#c8202a');b.box('#c8202a',-.5,.46,0,2,1,1.04);b.box('#e8ecf0',-.5,.9,0,2.02,.12,1.06);b.box('#c9ced3',-.5,1.48,.2,2.2,.07,.1);b.box('#c9ced3',-.5,1.48,-.2,2.2,.07,.1);b.out();vol(b,-25,H(-25,-10.4),-10.4,-1.4,'av');vol(b,-25.3,H(-25.3,-9),-9,-1.5,'av')});
// 8 spazzaneve
const spz=gr(-10,9.05,-25.4);nb(spz,b=>{camion(b,'#c8202a');b.a('tet','#ff7a1a',-.75,1.75,0,1.7,-1.1,1.1);b.box('#ff7a1a',-.75,1.68,0,1.75,.12,1.14);b.box('#ff7a1a',-1.75,.45,0,.3,.6,.5);b.a('box','#ff7a1a',2.15,.42,0,.12,.72,2.1,0,.32,-.15);b.box('#444',1.9,.3,0,.4,.12,.4)});
const stra=new T.Mesh(new T.PlaneGeometry(18,2.6),new T.MeshStandardMaterial({color:'#f6f9ff',roughness:1}));stra.rotation.x=-PI/2;stra.position.set(0,9.07,-25.4);stra.receiveShadow=true;S.add(stra);
// 9 soccorsi
const amb=gr(-24,3.75,42.2),vf=gr(-24,3.75,42.8);nb(amb,b=>furgone(b,'#fbfbf8','#ff7a1a','#1f5fbf'));nb(vf,b=>{camion(b,'#c8202a');b.box('#c8202a',-.5,.46,0,2,1,1.04);b.box('#e8ecf0',-.5,.72,0,2.02,.12,1.06);b.box('#c9ced3',-.4,1.5,0,2.5,.1,.5)});
const socc=gr(0,0,0);nb(socc,b=>{persona(b,3.4,3.72,40.1,1.1,{c:'#ff7a1a',g:'#ff7a1a',v:'#e8e23a',k:'av'});persona(b,2.7,3.72,40.7,1,{c:'#ff7a1a',g:'#ff7a1a',v:'#e8e23a',k:'cam'});b.box('#d3202a',2.9,3.72,39.9,.3,.22,.2)});
const onde=[0,1,2].map(i=>{const m=new T.Mesh(new T.TorusGeometry(.5,.035,8,30),new T.MeshBasicMaterial({color:'#ffffff',transparent:true}));m.position.set(1.05,5,39.9);S.add(m);return m});
// 10 persone in cammino
const cam10=[];for(let i=0;i<7;i++){const g=gr(0,3.72,0);nb(g,b=>persona(b,0,0,0,0,{k:'cam',lu:i%2,s:i%3===2?.72:1,z:pick(['#e8590c','#3b6ea5','#3b8f5a'])}));cam10.push({g,k:i*.05,f:[19.4+(i%4)*1.25,33+floor(i/4)*1.5]})}
// 11 municipio
nb(S,b=>{b.in(MUN[0],7,MUN[1]);const w=7.4,d=5;b.box('#cbbca2',0,-1,0,w+.6,1.15,d+.6);b.box('#a88b64',0,.14,0,w,.04,d);const m='#f0c98a';b.box(m,0,.15,-d/2,w,3.2,.2);for(const q of[-1,1])b.box(m,q*w/2,.15,0,.2,3.2,d);
 b.box(m,0,2.6,d/2,w,.75,.2);for(let i=0;i<=5;i++){const x=(i/5-.5)*(w-.4);b.box('#f7ecd4',x,.15,d/2+.05,.42,2.5,.36);b.box('#e2cfa6',x,2.5,d/2+.05,.6,.14,.5)}b.box('#f7ecd4',0,3.25,d/2,w+.3,.14,.4);b.box('#f7ecd4',0,3.25,-d/2,w+.3,.14,.4);for(const q of[-1,1])b.box('#f7ecd4',q*w/2,3.25,0,.4,.14,d+.3);
 b.box('#7b5637',0,.75,-.1,3.6,.1,1.7);for(const x of[-1.6,1.6])b.box('#5d4029',x,.15,-.1,.12,.6,1.4);b.box('#8cc06a',0,.86,-.1,2.8,.02,1.2);b.box('#4a9ed0',.5,.875,-.1,.3,.02,1.2);b.box('#d3202a',-.6,.88,.1,.14,.1,.14);b.box('#ff8a00',.9,.88,-.3,.14,.1,.14);
 for(const x of[-2.4,-.8,.8,2.4]){b.box('#20303f',x,1.3,-d/2+.16,1.35,.85,.06);b.box(['#7ec8f0','#8cd19a','#f5cf6b','#f09a8a'][(x+2.4)/1.6|0],x,1.36,-d/2+.2,1.22,.73,.03)}
 vol(b,-1.4,.15,-1.35,0,'av');persona(b,0,.15,-1.4,0,{c:'#27333f',k:'av',v:0});b.a('box','#0a8a43',-.09,.85,-1.24,.05,.4,.03,0,0,-.5);b.a('box','#fff',-.04,.85,-1.24,.05,.4,.03,0,0,-.5);b.a('box','#d3202a',.01,.85,-1.24,.05,.4,.03,0,0,-.5);vol(b,1.4,.15,-1.35,0,'av');persona(b,-2.3,.15,.1,1.5,{c:'#2e86ab',k:'tel',lu:1});persona(b,2.35,.15,0,-1.5,{c:'#d9d4c7'});vol(b,-.7,.15,1.15,PI,'av');persona(b,.8,.15,1.15,PI,{c:'#b5322a',g:'#33302c',k:'av'});
 for(const[x,c]of[[-3,['#0a8a43','#fff','#d3202a']],[3,['#1746a2','#1746a2','#1746a2']]]){b.a('cyl','#c9ab7b',x,4,d/2+.6,.03,1.5,.03,.6);c.forEach((k,i)=>b.box(k,x+(i-1)*.26,3.7,d/2+1.02,.26,.62,.02))}b.out()});
const tet=gr(MUN[0],10.35,MUN[1]);nb(tet,b=>{tetto(b,7.6,5.2,.05,'#a3492f');b.box('#f0c98a',0,.2,2.2,1.9,1.7,.6);b.a('tet','#a3492f',0,1.9,2.2,2.2,.6,.9);b.a('cyl','#fff',0,1.15,2.52,.5,.06,.5,PI/2);b.box('#222',0,1.15,2.57,.05,.36,.03);b.box('#222',.1,1.12,2.57,.24,.05,.03)});
// 12 tende
const tende=[];for(let i=0;i<8;i++){const g=gr(-24.2+(i%4)*4.1,3.72,30.4+floor(i/4)*4);nb(g,b=>{b.box('#1f5fbf',0,0,0,2.6,.75,2.1);b.a('tet','#2b6fd1',0,.74,0,2.8,.85,2.4,0,0,0);b.box('#12407f',0,0,1.06,.8,1.05,.03);b.box('#fff',0,1.12,1.12,.5,.2,.02);for(const q of[-1,1]){b.a('cyl','#eee',q*1.6,.4,1.2,.015,1.1,.015,0,0,q*.75);b.a('cyl','#eee',q*1.6,.4,-1.2,.015,1.1,.015,0,0,q*.75)}});tende.push(g)}
nb(S,b=>{[[-22,32.7,.4],[-14.8,32.6,-.6],[-18.4,36.9,.1],[-11.2,36.8,-1]].forEach(([x,z,r],i)=>vol(b,x,3.72,z,r,i%2?'av':'su'));[[-20.4,32.5],[-16.4,36.8],[-13,32.8]].forEach(([x,z])=>persona(b,x,3.72,z,R(6),{lu:R()<.5}));persona(b,-19.8,3.72,32.6,1,{s:.7});
 for(const x of[-26.6,-9.3]){b.cyl('#cdd3d8',x,3.7,29,.08,4.6);b.box('#fff6cf',x,8.2,29,.9,.4,.2);b.box('#f2b134',x,3.7,29,.9,.6,.6)}b.in(-14,3.72,39.9,0);furgone(b,'#f4f6f8','#1f5fbf');b.out();b.in(-19,3.72,40.1,0);camion(b,'#1f5fbf');b.box('#3a6b4a',-.55,.46,0,2.1,1.1,1.06);b.out()});
/* ================= luoghi 13-24 ================= */
const cassa=(tx,w,h,x,y,z,ry=0,bg='#0b3a75',fg='#fff',p=S,lum=0)=>{const c=document.createElement('canvas'),k=128;c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const r=[].concat(tx),q=c.height/(r.length+.35);r.forEach((t,i)=>{let s=q*.72;g.font=`700 ${s}px "Titillium Web",Arial,sans-serif`;const m=g.measureText(t).width;if(m>c.width*.9)s*=c.width*.9/m;g.font=`700 ${s}px "Titillium Web",Arial,sans-serif`;g.fillText(t,c.width/2,(i+.68)*q)});
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),lum?new T.MeshBasicMaterial({map:t}):new T.MeshStandardMaterial({map:t,roughness:.6}));m.position.set(x,y,z);m.rotation.y=ry;p.add(m);return m};
const luceX=new T.PointLight('#ffd9a0',0,16,1.3);S.add(luceX);
const bestia=(b,x,y,z,ry,s,c,k)=>{b.in(x,y,z,ry,s);const H1=k==='cav'?1.05:.42,L=k==='cav'?.62:.36,W=k==='cav'?.26:.15;b.a('cap',c,0,H1,0,W,L*.42,W,PI/2);for(const q of[-1,1])for(const r of[-1,1]){b.a('cap',c,q*W*.6,H1*.45,r*L*.62,W*.26,H1*.2,W*.26);if(k==='cav')b.cyl('#2b2624',q*W*.6,0,r*L*.62,.085,.12)}
 b.a('cap',c,0,H1+L*.5,L*.95,W*.55,L*.24,W*.55,.7);b.a('cap',c,0,H1+L*.85,L*1.35,W*.5,L*.16,W*.45,1.9);for(const q of[-1,1]){b.a('con',c,q*W*.35,H1+L*1.12,L*1.15,W*.2,W*.7,W*.2);b.a('sph','#1d1d22',q*W*.42,H1+L*.95,L*1.35,.022,.026,.022)}
 if(k==='cav'){b.a('box','#3a2a20',0,H1+L*.75,L*.78,.06,.62,.2,.7);b.a('cap','#3a2a20',0,H1-.12,-L*1.15,.06,.16,.06,.25)}else b.a('cap',c,0,H1+.12,-L*1.05,.04,.08,.04,-.8);b.out()};
/* 13 caldo */
nb(S,b=>{const y=3.72;b.cyl('#e2d2ad',-47,3.5,27,4.6,.24);b.in(-49,y,26,0,1.9);AL.foglia.g&&0;b.cyl('#6e4e34',0,0,0,.13,1.3);[[0,1.9,0,.85,'#5c8a3a'],[.55,1.65,.2,.6,'#6b9a43'],[-.5,1.7,.25,.6,'#547f35'],[.05,1.6,-.5,.6,'#4c7631'],[.1,2.4,.05,.5,'#78a84c']].forEach(([x,yy,z,r,c])=>b.a('ico',c,x,yy,z,r,r*.86,r,0,x*9,0,.3));b.out();
 b.in(-49,y,27.5,0);b.box('#8a5a36',0,.3,0,1.7,.08,.45);b.box('#8a5a36',0,.5,-.22,1.7,.3,.06);for(const q of[-.7,.7])b.box('#333',q,0,0,.08,.3,.4);b.out();persona(b,-49.4,y+.17,27.6,0,{k:'giu',c:'#d9d4c7',h:'#d8d8d8',lu:1});persona(b,-48.4,y,28.2,-2.4,{k:'av',c:'#2e86ab'});b.cyl('#9fdcf5',-48.65,y+.72,27.95,.05,.2);
 b.cyl('#9aa3ab',-45.1,y,29.2,.28,.8);b.cyl('#6fc3ee',-45.1,y+.78,29.2,.22,.05);b.a('cyl','#777',-45.1,y+1,29,.03,.4,.03,.6);persona(b,-45.7,y,29.7,2.2,{k:'av',c:'#f2b134',s:.72});bestia(b,-46.9,y,29.6,1.2,1,'#b58a4c');b.cyl('#c0392b',-46.2,y,29.9,.16,.08);
 b.box('#f4f6f8',-45,y,25.6,1.1,5,.3);b.cyl('#f4f6f8',-45,y+.2,25.78,.42,.2);b.a('sph','#d3202a',-45,y+.75,25.8,.4,.4,.16);for(let i=0;i<7;i++)b.box('#444',-44.72,y+1.5+i*.5,25.77,.24,.05,.03);b.box('#dfe5ea',-45,y+1,25.76,.34,3.7,.03)});
const merc=nb(gr(-45,4.72,25.8),b=>b.box('#d3202a',0,0,0,.24,3.5,.05));const soleX=new T.Mesh(new T.SphereGeometry(1,24,16),new T.MeshBasicMaterial({color:'#ffe680',fog:false}));soleX.position.set(-51,16,14);S.add(soleX);
const accal=gr(-44,3.74,27.6);nb(accal,b=>persona(b,0,0,0,0,{k:'cam',c:'#c0392b',h:'#3a2a20'}));
/* 14 siccità */
const bacino=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshPhysicalMaterial({color:'#3f93b8',roughness:.12,clearcoat:.5,envMapIntensity:1.4}));bacino.rotation.x=-PI/2;bacino.position.set(-54.5,3,-8);S.add(bacino);onda(bacino.material);
nb(S,b=>{const y=3.72;b.in(-51.5,y,-1,.35);camion(b,'#1f5fbf');b.a('cyl','#c9d3da',-.6,1.05,0,.52,2.2,.52,0,0,PI/2);b.a('cyl','#1f5fbf',-.6,1.05,0,.53,.2,.53,0,0,PI/2);b.box('#777',-1.75,.5,0,.1,.3,.1);b.out();vol(b,-53.7,y,-.2,1.2,'av');
 [[-54.4,.8,0],[-55.1,1.3,1],[-55.7,.6,2]].forEach(([x,z,i])=>{persona(b,x,y,z,1.4,{lu:i%2,s:i===2?.75:1});b.box(['#2e86ab','#f2b134','#fff'][i],x+.38,y,z+.1,.2,.32,.24)});b.box('#8b949c',-50.4,y,-10.6,.5,2.2,.5);b.box('#fff',-50.4,y+2.1,-10.35,1.2,.8,.06);b.a('cyl','#3f93b8',-50.4,y+2.5,-10.3,.2,.03,.2,PI/2);b.a('con','#3f93b8',-50.4,y+2.72,-10.3,.17,.24,.03)});
/* 15 incendio in casa */
{const g=gr(17,3.72,49.4);nb(g,b=>{b.box('#b9aa92',0,-1,0,6.2,1,3.8);for(let f=0;f<3;f++){b.in(0,f*1.75,0);interno(b,6.2,3.8,1.63,['#efe2c6','#f0dcc0','#dfe3ea'][f],'#a87848',b=>{b.box('#e9dcc2',0,0,-.55,.1,1.63,2.6);if(!f){b.box('#5a3825',-1.6,0,-1.8,.8,1.3,.08);for(let i=0;i<6;i++)b.box('#9a8f80',1+i*.32,0,-1.2,.32,.22*(i+1),1)}
   if(f===1){b.box('#e8ecf0',-2.5,0,-1.5,.8,.8,.6);b.box('#33302c',-1.6,0,-1.5,.8,.8,.6);b.box('#222',-1.6,.8,-1.5,.5,.12,.4);b.box('#8a5a36',-1.7,.55,.2,1.1,.07,.7);b.box('#8a5a36',-1.7,0,.2,.12,.56,.12);b.box('#eae6dc',2.1,0,-.8,1.2,.4,1.9);b.box('#3b6ea5',2.1,.4,-.5,1.24,.08,1.3);b.box('#9fdcf5',.17,0,.95,.14,.1,.8);persona(b,1,0,.9,.1,{k:'su',c:'#c0392b'})}
   if(f===2){b.box('#7d5433',-2,0,-1.5,1.4,1.3,.45);b.box('#3b6ea5',1.8,0,-1.2,1.7,.45,.7);persona(b,.9,0,1,0,{k:'su',c:'#f2b134',lu:1})}});b.out()}b.in(0,5.25,-.2);tetto(b,6.2,3.8,0,'#a3492f');b.out()})}
const portaF=gr(17,5.47,50.2);nb(portaF,b=>b.box('#7b4a34',0,0,.45,.08,1.35,.9));
nb(S,b=>{const y=3.72;b.in(21.5,y,53.4,2.75);camion(b,'#c8202a');b.box('#c8202a',-.5,.46,0,2,1,1.04);b.box('#e8ecf0',-.5,.8,0,2.02,.12,1.06);b.a('box','#c9ced3',-.9,2.4,0,3.4,.1,.5,0,0,-.5);for(let i=0;i<8;i++)b.a('box','#8b949c',-2.2+i*.38,3.1-i*.2,0,.06,.12,.52,0,0,-.5);b.out();
 for(const[x,z,r]of[[18.8,53.4,3],[17.7,53.8,2.8]])persona(b,x,y,z,r,{c:'#2b2f38',g:'#2b2f38',v:'#e8e23a',e:'#d3202a',k:'av'});persona(b,14.6,y,53.4,2.4,{k:'tel',c:'#6a4c93',lu:1});persona(b,15.5,y,52.5,.4,{k:'cam',c:'#3b8f5a'});persona(b,15.1,y,52.8,.4,{k:'cam',c:'#e07a5f',s:.72})});
/* 16 gas */
{const g=gr(50.8,3.72,17.4);nb(g,b=>{b.box('#b9aa92',0,-1,0,5.4,1,3.8);interno(b,5.4,3.8,2,'#f3e6cc','#b98a5b',b=>{b.box('#e8ecf0',-2.1,0,-1.45,.9,.85,.7);b.box('#33302c',-1.2,0,-1.45,.85,.85,.7);for(const q of[-.2,.2])b.cyl('#111',-1.2+q,.85,-1.45,.13,.05);b.box('#e8ecf0',-.35,0,-1.45,.8,.85,.7);b.box('#fff',1.2,.95,-1.7,.62,.85,.3);b.cyl('#c9ced3',1.2,1.75,-1.7,.09,.6);b.box('#f2d21f',.72,.6,-1.72,.06,.4,.06);b.box('#d3202a',.72,.8,-1.62,.22,.06,.06);b.box('#8a5a36',.9,.62,.3,1.4,.08,.8);for(const q of[.35,1.45])b.box('#8a5a36',q,0,.3,.1,.62,.6);b.box('#bfe0f0',-1.2,1,-1.83,1,.75,.02)});b.in(0,2,-.1);tetto(b,5.4,3.8,0,'#b2543a');b.out()})}
const fin=[-1,1].map(q=>{const g=gr(50.8-1.2+q*.5,4.72,15.64);nb(g,b=>b.box('#f6efe2',-q*.25,0,0,.5,.75,.05));return g});
nb(S,b=>{const y=3.72;persona(b,48.6,y,21.2,.3,{k:'tel',c:'#2e86ab',s:1.05});persona(b,49.6,y,21.4,-.3,{c:'#e07a5f',lu:1});persona(b,50.3,y,21.3,-.5,{c:'#f2b134',s:.72});b.box('#c9ced3',54.2,y,18.4,.5,.8,.35);b.box('#f2d21f',54.2,y+.3,18.6,.3,.3,.04)});
const gasP=new Pt(80,0,p=>{const q=Z[15].q;p.x=50.8+R(-1.8,2.3);p.z=17.4+R(-1.3,1.2);p.y=3.9+R(0,1);p.m=p.l=R(1.5,3);p.s=R(.8,1.5);p.r=.82;p.g=.85;p.b=.3;p.a0=.3;p.a=0;p.u=q>.6?1:0},(p,d)=>{const k=1-p.l/p.m;if(p.u){p.x+=(49.6-p.x)*d*1.4;p.z-=d*(1.5+k*3);p.y+=(5.1-p.y)*d*2}else{p.x+=d*R(-.5,.5);p.y=min(5.4,p.y+d*.3)}p.a=p.a0*ss(0,.2,k)*(1-k)});
/* 17 blackout */
const vetri=[];{const luceF=(x,y,z,ry,w,d,pi)=>{const g=gr(x,y,z);g.rotation.y=ry;const b=new B,nx=max(1,floor(w/1.45));for(let f=0;f<pi;f++)for(let i=0;i<nx;i++)if(f||i!==floor(nx/2))b.box('#ffd77a',(i-(nx-1)/2)*w/nx,f*1.55+.42,d/2+.05,.44,.78,.05);const m=new T.Mesh(b.geo(),new T.MeshBasicMaterial({vertexColors:true}));g.add(m);vetri.push(m)};
 [[36.4,37.6,.25,3,2.8,3],[44,37.8,-.25,3,2.8,2],[40.3,36.2,0,3.2,2.8,3]].forEach(([x,z,r,w,d,p])=>{const g=gr(0,0,0);nb(g,b=>edificio(b,x,3.72,z,r,w,d,p));luceF(x,3.72,z,r,w,d,p)});
 nb(S,b=>{b.in(40.2,3.72,41.4);b.box('#b9aa92',0,-1,0,4.8,1,3.2);interno(b,4.8,3.2,1.8,'#e6d9c2','#9c7450',b=>{b.box('#3b6ea5',-1.4,0,-1,1.6,.45,.7);b.box('#3b6ea5',-1.4,.45,-1.28,1.6,.42,.16);b.box('#e8ecf0',1.9,0,-1.2,.75,1.45,.65);b.box('#8a5a36',.4,.5,-.1,1.1,.07,.7);b.box('#8a5a36',.4,0,-.1,.12,.5,.12);b.box('#b5322a',.65,.57,-.2,.36,.24,.12);persona(b,-.5,0,.3,.9,{k:'av',c:'#c0392b'});persona(b,1.2,0,.3,-1.2,{c:'#6a4c93',lu:1});persona(b,-1.5,.2,-.75,.2,{k:'giu',c:'#f2b134',s:.72});b.a('cyl','#333',-.1,.78,.62,.05,.2,.05,PI/2,0,-.8)});b.in(0,1.8,-.1);tetto(b,4.8,3.2,0,'#a3492f');b.out();b.out();for(const x of[36.6,43.9])b.cyl('#2d3b45',x,3.7,43.4,.06,2.6)})}
const lampB=[36.6,43.9].map(x=>{const m=new T.Mesh(G.sph,new T.MeshBasicMaterial({color:'#ffe9a8'}));m.position.set(x,6.45,43.4);m.scale.setScalar(.26);S.add(m);return m});
const fascio=new T.Mesh(new T.ConeGeometry(.55,1.7,20,1,true),new T.MeshBasicMaterial({color:'#fff0b8',transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));fascio.position.set(40.85,4.45,42.35);fascio.rotation.set(0,0,PI/2+.15);S.add(fascio);
/* 18 scuola */
nb(S,b=>{const y=3.72;edificio(b,-2,y,49.8,0,9,4,2,{m:'#f0c98a',p:'#33698f',t:'#a3492f'});b.box('#f5ead6',-2,y,52.1,2.2,2.1,.5);b.box('#3a5a74',-2,y,52.3,1.5,1.7,.2);b.cyl('#cdd3d8',3.6,y,52.6,.05,4);['#0a8a43','#fff','#d3202a'].forEach((c,i)=>b.box(c,3.85+i*.32,y+3.2,52.6,.32,.7,.03));
 b.in(3.4,y,56.2);b.cyl('#9aa3ab',0,0,0,.06,2.4);b.out();for(let i=0;i<5;i++)b.box('#fff',-6.8+i*.5,y+.01,54.8,.4,.02,.4);b.box('#d9a441',-7.2,y,53.6,.1,1.4,1.4);b.box('#d9a441',-6,y+1.35,53.6,2.5,.08,.1);vol(b,4.4,y,56,-1.2,'av')});
cassa('SCUOLA',3,.62,-2,6.55,51.98,0,'#33698f');cassa(['PUNTO DI','RACCOLTA'],1.7,1,3.4,6,56.27,0,'#0a8a43');
const cla=[];for(let i=0;i<12;i++){const g=gr(0,3.74,0);nb(g,b=>persona(b,0,0,0,0,{k:'cam',lu:i%2,s:i?.74:1.02,c:i?undefined:'#33698f'}));cla.push({g,k:i*.055,f:i?[.4+((i-1)%4)*.72,54.9+floor((i-1)/4)*.72]:[2.6,54.4]})}
/* 19 sostanze pericolose */
nb(S,b=>{const y=3.75;b.in(55,y+.75,-19.6,.35,1.15,-1.35);camion(b,'#2b6fd1');b.a('cyl','#d9dfe4',-.6,1.1,0,.6,2.3,.6,0,0,PI/2);b.a('sph','#d9dfe4',-1.75,1.1,0,.25,.6,.6);b.box('#ff8a1a',-1,.75,.62,.6,.4,.03);b.box('#111',-1,.94,.64,.6,.03,.03);b.out();
 b.cyl('#b9c46a',53.4,y-.06,-17.8,1.5,.06);for(const[x,z,r]of[[50.4,-15.8,.8],[51.4,-14.9,.9],[52.7,-14.4,1.2]])persona(b,x,y,z,PI-r*.3,{c:'#c6d62f',g:'#c6d62f',e:'#c6d62f',k:'av',s:1.08});for(let i=0;i<6;i++){const x=48.6+i*1.5,z=-13.6-(i===0?1.2:0);b.cyl('#ddd',x,y,z,.05,.9)}b.box('#d3202a',52.3,y+.75,-13.6,7.6,.1,.03);b.box('#fff',52.3,y+.62,-13.6,7.6,.1,.03);
 b.in(47.6,y,-15.6,.7);camion(b,'#c8202a');b.box('#c8202a',-.5,.46,0,2,1,1.04);b.box('#e8ecf0',-.5,.8,0,2.02,.12,1.06);b.out();edificio(b,59.2,H(59.2,-12.6),-12.4,-.5,2.8,2.6,2,{m:'#e9c98f'})});
const nube=new Pt(tel?80:120,0,p=>{p.x=53.4+R(-.8,.8);p.z=-18+R(-.8,.8);p.y=4;p.m=p.l=R(3,6);p.s=1.2;p.q=R(.6,1.3);p.r=.74;p.g=.8;p.b=.34},(p,d)=>{const k=1-p.l/p.m;p.y+=d*.55*p.q*(1-k);p.x+=d*1.5*p.q*k*1.6;p.z-=d*.9*p.q*k;p.s=1.4+k*4.4;p.a=.4*ss(0,.1,k)*(1-k)});
/* 20 animali */
nb(S,b=>{const y=3.72;edificio(b,-40.6,y,38.6,.5,3.6,2.8,1,{m:'#c0563b',t:'#7b4a34'});for(let i=0;i<9;i++){const a=2.2+i*.42;b.cyl('#8a5a36',-37+cos(a)*4.4,y,42+sin(a)*4.4,.07,.9);const m=a+.21;if(i<8)for(const h of[.35,.7])b.box('#a5713f',-37+cos(m)*4.32,y+h,42+sin(m)*4.32,1.85,.08,.05,-m-PI/2)}
 b.in(-34.4,y,40.2,-.2);b.box('#f4f6f8',0,.35,0,2.6,1.5,1.3);b.box('#1f5fbf',0,.6,0,2.62,.22,1.32);b.box('#26313e',.5,1.2,0,.8,.35,1.32);b.a('box','#b98d6c',-1.75,.2,0,1.1,.07,1.1,0,0,.35);ruote(b,[-.4,.4],.62,.26);b.box('#666',1.7,.35,0,.9,.1,.12);b.out();auto(b,-31.6,y,39.65,-.2,'#1f5fbf');
 b.box('#9fb6c8',-36,y,44.6,.75,.5,.5);b.box('#33414e',-35.62,y+.08,44.6,.02,.34,.36);bestia(b,-34.9,y,44.7,-.4,.75,'#e07f2e');b.cyl('#c0392b',-38.6,y,44.4,.2,.1);b.box('#d8c274',-39.6,y,43.6,.9,.6,.6);persona(b,-35.4,y,43.6,-.2,{c:'#3b8f5a',lu:1,s:.8,k:'av'})});
const cav=gr(-39,3.74,42),can=gr(-38,3.74,43.4);nb(cav,b=>{bestia(b,0,0,0,0,1,'#8a5530','cav');vol(b,-.55,0,.9,0,'av')});nb(can,b=>{bestia(b,0,0,0,0,1.05,'#d9b382');vol(b,.45,0,.1,0,'cam')});
/* 21 IT-alert */
const tele=gr(48,3.8,-2.4);nb(tele,b=>{b.box('#1a1d22',0,.2,0,3.1,6,.34);b.box('#3a3f46',0,.14,0,3.22,.14,.42);b.box('#3a3f46',0,6.12,0,3.22,.14,.42)});
const sch=cassa('12:00',2.8,5.6,0,3.2,.18,0,'#16324f','#9fc3e6',tele,1),msg=(()=>{const c=document.createElement('canvas');c.width=560;c.height=700;const g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.roundRect(0,0,560,700,40);g.fill();g.fillStyle='#c44a00';g.beginPath();g.roundRect(0,0,560,130,[40,40,0,0]);g.fill();g.fillStyle='#fff';g.font='700 66px "Titillium Web",Arial';g.textAlign='center';g.fillText('IT-alert',280,88);g.fillStyle='#14253d';g.font='700 52px "Titillium Web",Arial';g.fillText('MESSAGGIO',280,225);g.fillText('DI ESEMPIO',280,285);g.font='400 42px "Titillium Web",Arial';['Leggi tutto il testo','e segui le indicazioni','delle autorità.','Avvisa chi ti è vicino.'].forEach((t,i)=>g.fillText(t,280,380+i*62));
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(2.6,3.25),new T.MeshBasicMaterial({map:t,transparent:true}));m.position.set(0,3.1,.21);tele.add(m);return m})();
nb(S,b=>{const y=3.72;b.cyl('#d5d9dd',48,3.5,-1,4.3,.26);[[46,.4,2.6,1],[47.2,1.3,3,0],[49.3,1.1,-2.8,1],[50.3,.1,-2.5,0]].forEach(([x,z,r,l],i)=>{persona(b,x,y,z,r,{k:'av',lu:l,s:i===1?.8:1});b.box('#111',x+sin(r)*.36,y+.62,z+cos(r)*.36,.1,.18,.03,r)});persona(b,48.2,y,1.9,.4,{c:'#d9d4c7',h:'#d8d8d8'})});
const cerc=[0,1,2].map(()=>{const m=new T.Mesh(new T.TorusGeometry(1,.02,8,48),new T.MeshBasicMaterial({color:'#ffffff',transparent:true}));m.position.set(48,7,-2.5);S.add(m);return m});
/* 22 defibrillatore */
nb(S,b=>{const y=3.72;b.cyl('#c9b79a',-20,3.5,52,4.4,.25);b.in(-19.3,y+.17,52.34,PI/2).in(0,0,0,0,1,-PI/2);persona(b,0,0,0,0,{c:'#2e86ab',g:'#34435e'});b.out().out();b.in(-16.9,y,50.2,-.35);b.box('#e8ecf0',0,0,0,.6,2.3,.4);b.box('#0a8a43',0,1.15,.2,.52,.9,.06);b.box('#0a8a43',0,2.3,0,.9,.55,.3);b.out();b.in(-23,y,50,.4);b.box('#8a5a36',0,.28,0,1.5,.08,.42);b.box('#8a5a36',0,.46,-.2,1.5,.28,.06);b.out();persona(b,-21.9,y,51.1,.9,{k:'tel',c:'#6a4c93',lu:1});b.box('#6fc3ee',-22.4,y,52.9,.16,.16,.3)});
cassa('DAE',.8,.42,-16.85,6.28,50.38,-.35,'#0a8a43');
const mass=gr(-20,3.72,51.72);nb(mass,b=>{const c='#c0392b',s='#f0c9a4';b.a('cap','#34435e',-.11,.12,-.1,.08,.12,.08,PI/2);b.a('cap','#34435e',.11,.12,-.1,.08,.12,.08,PI/2)});const bus=gr(0,.2,0,mass);nb(bus,b=>{const s='#f0c9a4',c='#c0392b';b.a('cyl',c,0,.24,.09,.17,.5,.12,.35);for(const q of[-1,1])b.a('cap',c,q*.11,.32,.42,.05,.1,.05,1.15,q*-.35);b.a('sph',s,0,.17,.62,.08,.07,.08);b.a('sph',s,0,.62,.24,.135,.15,.135);b.a('sph','#3a2a20',0,.68,.2,.148,.115,.145)});
const porta22=gr(-17.4,3.74,51);nb(porta22,b=>{persona(b,0,0,0,0,{k:'cam',c:'#f2b134'});b.box('#0a8a43',.3,.38,.12,.34,.28,.16);b.box('#fff',.3,.49,.21,.16,.05,.01);b.box('#fff',.3,.435,.21,.05,.16,.01)});
/* 23 dispersi */
nb(S,b=>{const y=8.02;for(const[x,z,k]of[[-51.8,-29.6,1],[-50.4,-31.2,.9],[-44.2,-31,1],[-52.6,-25.6,1.1],[-46.6,-31.6,1.1]]){b.in(x,H(x,z)-.05,z,x,1.35*k);b.cyl('#6b4a30',0,0,0,.12,.8);for(let i=0;i<5;i++)b.a('con',['#2f5a34','#376840','#417748','#4a8350','#55905a'][i],0,.95+i*.46,0,.86-i*.15,.85,.86-i*.15,0,i,0,.16);b.out()}
 persona(b,-50.7,y,-28.6,.9,{k:'giu',c:'#ff5a1f',h:'#8c8c8c'});b.a('cyl','#6b4a30',-49.6,y+.14,-29.9,.16,1.5,.16,0,.4,PI/2);b.cyl('#b98a52',-50,y,-28,.18,.16)});
const cerca=[];for(let i=0;i<5;i++){const g=gr(-44+i*.1,8.04,-22+i*0);nb(g,b=>vol(b,0,0,0,0,'cam'));const f=new T.Mesh(new T.ConeGeometry(.5,2,16,1,true),new T.MeshBasicMaterial({color:'#fff3c0',transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));f.position.set(.2,.65,1.35);f.rotation.x=-PI/2-.12;g.add(f);cerca.push(g)}
const cane=gr(0,8.04,0);nb(cane,b=>bestia(b,0,0,0,0,1.1,'#5a3a24'));const drone=gr(-48,12.4,-27);nb(drone,b=>{b.box('#2b2f38',0,0,0,.5,.18,.4);for(const q of[-1,1])for(const r of[-1,1]){b.box('#444',q*.35,.08,r*.35,.5,.05,.06,q*r*-.78);b.cyl('#c9ced3',q*.52,.16,r*.52,.3,.02)}b.a('sph','#ff7a1a',0,-.06,.1,.1,.1,.1)});
const fD=new T.Mesh(new T.ConeGeometry(1.6,4.3,24,1,true),new T.MeshBasicMaterial({color:'#dff0ff',transparent:true,opacity:.09,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));fD.position.y=-2.2;drone.add(fD);
/* 24 sede */
nb(S,b=>{const y=7.02;b.in(-26.4,y,-40.2);b.box('#b9aa92',0,-1.4,0,7.4,1.4,4.2);b.in(-1.9,0,0);interno(b,3.6,4.2,2.3,'#dfe7ee','#8b98a5',b=>{b.box('#5d6a77',0,.7,-1.2,2.8,.1,.9);for(const q of[-1.2,1.2])b.box('#5d6a77',q,0,-1.2,.1,.7,.7);for(const q of[-.9,0,.9]){b.box('#1b2733',q,.8,-1.45,.7,.5,.06);b.box(q?'#7ec8f0':'#8cd19a',q,.84,-1.41,.62,.42,.02)}b.box('#222',-1.15,.8,-1,.4,.2,.3);b.box('#222',.55,.8,-.95,.4,.2,.3);b.box('#3d7f4d',0,1.45,-2,2.2,.65,.04);vol(b,-.6,0,-.4,PI,'av');vol(b,.6,0,-.4,PI,'tel')});b.out();
  b.in(1.8,0,0);b.box('#e9eef3',0,0,-2,3.8,2.3,.12);b.box('#e9eef3',1.84,0,0,.12,2.3,4.2);b.box('#aab4be',0,-.1,0,3.8,.1,4.2);b.box('#e9eef3',0,1.85,2.04,3.8,.45,.12);b.box('#ff7a1a',0,1.72,2.08,3.7,.14,.14);b.out();b.box('#c9d2da',0,2.3,0,7.8,.22,4.6);b.box('#1746a2',0,2.5,2.1,7.8,.6,.2);b.box('#1746a2',0,2.5,-2.1,7.8,.6,.2);for(const q of[-3.8,3.8])b.box('#1746a2',q,2.5,0,.2,.6,4.4);
  for(let i=0;i<7;i++){b.cyl('#c0392b',-2.6,2.5+i*1.1,-1,.07-.004*i,.55);b.cyl('#fff',-2.6,3.05+i*1.1,-1,.07-.004*i,.55)}for(const h of[7.4,8.6]){b.box('#ddd',-2.6,h,-1,1.4,.05,.05);b.box('#ddd',-2.6,h,-1,.05,.05,1.4)}b.out();
 b.in(-20.6,y,-39.5,-1.2);furgone(b,'#f4f6f8','#1746a2');b.out();vol(b,-22.6,y,-36.6,.4);vol(b,-28.6,y,-35.4,.2,'su');vol(b,-29.6,y,-35.9,.5)});
cassa('PROTEZIONE CIVILE',5.6,.5,-26.4,9.82,-37.9,0,'#1746a2');
const usc=gr(-24.6,7.06,-40);nb(usc,b=>{b.in(0,0,0,-PI/2);auto(b,0,0,0,0,'#1746a2');b.box('#ff7a1a',0,.36,0,1.78,.08,.86);b.box('#2a6bff',-.1,.84,0,.2,.1,.6);b.out()});
const ondeR=[0,1,2].map(()=>{const m=new T.Mesh(new T.TorusGeometry(1,.03,8,40),new T.MeshBasicMaterial({color:'#ffffff',transparent:true}));m.position.set(-29,15.9,-41.2);S.add(m);return m});
const fuC=new Pt(46,1,p=>{p.x=15.2+R(-.8,.8);p.z=48.2+R(-.4,.6);p.y=5.6+R(0,.5);p.m=p.l=R(.35,.8);p.s=R(.5,1);p.r=1;p.b=.05;p.a=.6},(p,d)=>{p.y+=d*1.5;const k=p.l/p.m;p.a=.65*k;p.g=.12+.42*k;p.s*=1-d*.8});
const fmC=new Pt(70,0,p=>{const chi=Z[14].q>.5;p.u=!chi&&R()<.5?1:0;p.x=15.2+R(-.8,.8);p.z=49.4+R(-.6,.9);p.y=6.3;p.m=p.l=R(2,4);p.s=.8;const c=R(.18,.38);p.r=p.g=p.b=c},(p,d)=>{const k=1-p.l/p.m;if(p.u){p.x+=d*1.3;p.y=min(7,p.y+d*.25);p.z+=d*.35;p.s=.8+k*1.5}else{p.z+=d*1.1;p.y+=d*(k>.35?1.9:.25);p.s=.9+k*2.8}p.a=.42*ss(0,.12,k)*(1-k)});
let battP=0;
function scene2(dt,t,Q,E){
 const s=i=>sel===Z[i],vis=(o,v)=>{o.visible=v};
 {const q=Q(12);merc.parent.scale.y=.45+.55*q;const k=2.2+q*1.1+sin(t*1.5)*.06;soleX.scale.setScalar(k);soleX.visible=!sel||s(12);const n=E(cl(q*1.2));accal.position.set(mix(-43.6,-47.6,n),3.74,mix(28.6,26.6,n));accal.rotation.y=-2}
 {const q=E(Q(13));bacino.position.y=mix(3.35,2.02,q);bacino.scale.setScalar(mix(4.05,1.5,q))}
 {const q=E(Q(14));portaF.rotation.y=mix(1.45,0,q);const on=!sel||s(14);vis(fuC.o,on);vis(fmC.o,on);if(on){fuC.step(dt,1);fmC.step(dt,1)}}
 {const q=E(Q(15));fin[0].rotation.y=-q*1.7;fin[1].rotation.y=q*1.7;fin[0].position.x=49.6-.5;fin[1].position.x=49.6+.5;vis(gasP.o,s(15));if(s(15))gasP.step(dt,q>.98?.25:1)}
 {const q=s(16)?Q(16):0,n=s(16);vetri.forEach((m,i)=>{m.material.color.setScalar(n?(q>.25+i*.2?.06:1):.32)});lampB.forEach((m,i)=>m.material.color.set(n&&q<.3+i*.3?'#ffe9a8':'#6f6a58'));fascio.material.opacity=n?.5*cl(q*2-1):0}
 {const q=Q(17);for(const p of cla){const n=cl((q-p.k)/.36),a=cl(n/.3),b=cl((n-.3)/.7);p.g.visible=n>0;p.g.position.set(mix(-2,p.f[0],b),3.74+(n>0&&n<1?abs(sin(t*8+p.k*50))*.06:0),mix(mix(52,53.6,a),p.f[1],b));p.g.rotation.y=b>0?(b<1?1.2:PI*.9):0}}
 {vis(nube.o,s(18)||!sel);if(nube.o.visible)nube.step(dt,s(18)?(Q(18)>.3?1:.05):.35)}
 {const q=E(Q(19)),v=E(cl(Q(19)*1.4-.4));cav.position.set(mix(-39.2,-36.4,q),3.74+(q>0&&q<1?abs(sin(t*6))*.05:0),mix(41.6,40.5,q));cav.rotation.y=PI/2+.15;can.position.set(mix(-38.4,-36.2,v),3.74,mix(43.6,42.2,v));can.rotation.y=PI/2+.5*0}
 {const q=Q(20),n=s(20),a=n?q:0;msg.scale.setScalar(max(.001,E(cl(a*2))));msg.visible=a>.01;tele.rotation.z=calmo?0:a>.02&&a<.95?sin(t*46)*.012:0;cerc.forEach((m,i)=>{const k=(t*.45+i/3)%1;m.visible=a>.3;m.scale.setScalar(2+k*4);m.material.opacity=(1-k)*.55})}
 {const q=Q(21);{const f=(t*1.83+.75)%1;if(f<battP&&s(21)&&dt)SU.battito();battP=f}bus.rotation.x=.12+.12*sin(t*TAU*1.83);const n=E(cl(q));porta22.position.set(mix(-17.3,-19.1,n),3.74,mix(51.1,52.9,n));porta22.rotation.y=n<1?-.75:-1.6}
 {const q=s(22)?E(Q(22)):.0;cerca.forEach((g,i)=>{const x0=-44.4+i*.55,z0=-20.8-i*1.05+1.2,x1=-48.9+(i-2)*.35,z1=-26.9+abs(i-2)*-.5+(i-2)*-.75;g.position.set(mix(x0,x1,q),8.04+(q>0&&q<1?abs(sin(t*7+i))*.05:0),mix(z0,z1,q));g.rotation.y=-2.5+(1-q)*sin(t*.8+i)*.35});cane.position.set(mix(-46,-50,q),8.04,mix(-22.4,-27.8,q));cane.rotation.y=-2.4;drone.position.set(mix(-45,-50,q)+cos(t*.5)*(1-q)*2.4,12.4+sin(t*1.3)*.15,mix(-24,-28.2,q)+sin(t*.5)*(1-q)*2)}
 {const q=E(Q(23));usc.position.set(mix(-24.6,-22.9,q),7.06,mix(-40,-34.2,q));usc.rotation.y=q*.25;ondeR.forEach((m,i)=>{const k=(t*.4+i/3)%1;m.visible=s(23)||!sel;m.scale.setScalar(.3+k*2.4);m.material.opacity=(1-k)*.8;m.quaternion.copy(cam.quaternion)})}
 if(s(14)){luceX.position.set(15.2,6.6,50);luceX.color.set('#ff8a33');luceX.intensity=26+8*sin(t*11)+5*sin(t*17)}else if(s(16)){luceX.position.set(41,4.9,42.6);luceX.color.set('#ffe2a0');luceX.intensity=mix(26,9,cl(Q(16)))}else if(s(22)){luceX.position.set(-49,13,-26);luceX.color.set('#dfeaff');luceX.intensity=30}else luceX.intensity=0}
// nuvole intorno
const nuv=[];{const m=new T.MeshStandardMaterial({color:'#ffffff',roughness:1,transparent:true,opacity:.92,emissive:'#9fc3dd',emissiveIntensity:.25});for(let i=0;i<7;i++){const g=gr(0,R(-20,-7),0);for(let j=0;j<6;j++){const o=new T.Mesh(G.sph,m);o.position.set(R(-5,5),R(-.6,1),R(-2,2));o.scale.set(R(2,4),R(1.1,2),R(1.6,2.6));g.add(o)}g.userData=[i/7*TAU,R(76,92)];nuv.push(g)}}

/* ---------- umore del cielo ---------- */
const UM={calore:['#f1cd88',3.7,'#ffe09a',.6],siccita:['#ecd09a',3.3,'#ffe6b0',.55],'incendio-casa':['#a7b0ba',1.9,'#f0ece6',.5],blackout:['#22335a',.4,'#9db4e8',.2],sostanze:['#c3cba6',2.3,'#f2f0d2',.5],dispersi:['#40557e',.75,'#a9bfe8',.3],x:['#8fc4e6',3.1,'#fff0d6',.55],allerta:['#8fc4e6',3,'#fff0d6',.55],temporale:['#6d8296',1.1,'#c9d8ea',.4],alluvione:['#9db8c9',2.5,'#eef2f4',.6],frana:['#9db3bd',2.1,'#f0e8da',.5],incendio:['#d9a57c',2.4,'#ffc58a',.45],neve:['#c3d7e8',2.2,'#f3f6ff',.65],ricovero:['#f0c49a',2.8,'#ffd6a0',.5],attesa:['#a9d3ec',3.1,'#fff0d6',.55]};
const AL_UM=[['#8fc4e6',3.1],['#a9c3cf',2.4],['#9aa9b5',1.7],['#77889a',1.2]];

/* ---------- telecamera ---------- */
let partita=null,sel=null,pausa=calmo,tempo=0,W=1,HH=1,off=0;
const C={x:0,y:2,z:0,r:150,t:.35,p:1.07},D={x:0,y:1,z:0,r:150,t:.35,p:1.07};
function intera(){const a=W/HH;return a<.8?min(350,74/Math.tan(.279)/a*.92):min(250,max(178,178*(1.4/a)))}
let lim=0,zz=1;try{const v=localStorage.getItem('citta-lim');lim=v===null?(matchMedia('(pointer:coarse)').matches&&innerWidth>=1500?1:0):+v}catch(e){}
const lato=()=>W<=760&&!(HH<=520&&W>=600);
function mLim(){document.body.classList.toggle('lim',!!lim&&innerWidth>1000);$('bLim').setAttribute('aria-pressed',!!lim)}
function ridim(){W=innerWidth;HH=innerHeight;zz=W<=1000||HH<=520?1:cl(min(W/1440,HH/800),1,3)*(lim?1.16:1);document.documentElement.style.setProperty('--z',zz.toFixed(3));mLim();pr=prMax();ren.setPixelRatio(pr);ren.setSize(W,HH,false);cam.aspect=W/HH;cam.updateProjectionMatrix();uS.value=HH*pr/(2*Math.tan(cam.fov*PI/360));if(!sel)D.r=intera()*(partita&&!lato()?1.28:1)}
addEventListener('resize',ridim);
const cop=n=>/^(https|\/)/.test(n)?n:PC+n;
/* schermata d'inizio: si chiude con una scelta; dopo «Esplora» un numero vicino al centro invita a toccarlo */
/* quanto allontanarsi perché la scena stia tutta nello spazio lasciato libero dalla scheda */
function quanto(z){const e=$('scheda').getBoundingClientRect(),sotto=lato(),l=sotto?1:max(.35,1-(W-e.left)/W),h=sotto?max(.3,1-e.height/HH):1;return min(2.6,max(1,.98/(W/HH*l),.8/h)*(z.id==='casa'?1.12:1))}
function compatta(v){$('scheda').classList.toggle('compatta',v);$('leggi').setAttribute('aria-expanded',!v);$('leggi').textContent=v?'Cosa fare e cosa evitare':'Torna alla scena'}
$('leggi').onclick=()=>{compatta($('leggi').getAttribute('aria-expanded')==='true');if(sel)D.r=sel.cam[0]*quanto(sel);$('corpo').scrollTop=0};
const mostraAvvio=()=>{noGuida();document.body.classList.add('avvio');$('avvio').hidden=false;$('aTit').focus({preventScroll:true})};
/* pulsante «Menu», sempre presente: una sfida in corso chiede conferma prima di perdere i punti */
$('bMenu').onclick=()=>{const g=partita;if(g&&g.sq&&!g.finita)return chiudiGioco();if(g)esciGioco();ferma();vai(null,0);mostraAvvio()};
const viaAvvio=()=>{$('avvio').hidden=true;document.body.classList.remove('avvio')},noGuida=()=>{const g=document.querySelector('.guida');g&&g.classList.remove('guida')};
function esplora(){viaAvvio();let m=1e9,b=null;etichette();for(const e of sp){if(e.hidden)continue;const c=e.getBoundingClientRect(),d=hypot(c.left+22-W/2,c.top+22-HH/2);if(d<m){m=d;b=e}}b&&(b.classList.add('guida'),b.focus({preventScroll:true}))}
function vai(z,fuoco=1){if(z){viaAvvio();noGuida()}
 zitto();if(z!==sel)SU.volo();sel=z;SU.ambiente(z&&z.id);document.body.classList.toggle('aperta',!!z);$('scheda').hidden=!z||!!partita;$('spilli').hidden=!!z;KIT.forEach(k=>k.e.hidden=true);
 if(!z){Object.assign(D,{x:0,y:1,z:0,r:intera()*(partita&&!lato()?1.28:1),t:.35,p:1.07});try{history.replaceState(0,'',location.pathname+location.search)}catch(e){}if(fuoco)$('scena').focus({preventScroll:true});return}
 const[x,q]=z.p,[r,t,p]=z.cam;D.x=x;D.z=q;D.y=H(x,q)+1.7;if(z.tg)[D.x,D.y,D.z]=z.tg;if(z.id==='coc'){D.y=8.2;D.z=-2.4}if(z.id==='allerta')D.y=8;if(z.id==='terremoto'){D.y=7.8;D.z=-9}if(z.id==='temporale')D.y=7.6;if(z.id==='incendio')D.y=10;if(z.id==='frana')D.y=7.5;if(z.id==='casa'){D.x=9.4;D.z=22;D.y=6.3}if(z.id==='alluvione'){D.x=29.5;D.z=10;D.y=3.4}D.t=t;D.p=p;compatta(true);
 while(C.t-D.t>PI)C.t-=TAU;while(D.t-C.t>PI)C.t+=TAU;
 $('tit').textContent=z.t;$('intro').textContent=z.i;$('si').innerHTML=li(z.si);$('no').innerHTML=li(z.no);$('casi').innerHTML=z.c.map(c=>`<details><summary>${c[0]}</summary><ul>${li(c[1])}</ul></details>`).join('');$('link').innerHTML=`<a href="${cop(z.l[0])}">${z.l[1]}</a>`;$('fonti').innerHTML=(FON[z.id]||[]).map(f=>`<li><a href="${/^https/.test(f[1])?f[1]:PC+f[1]}">${f[0]}</a></li>`).join('');$('conta').textContent=`${z.k} di ${Z.length}`;$('corpo').scrollTop=0;azione(z);D.r=r*quanto(z);
 z.q=0;z.go=0;if(z.range){z.go=.75;$('acqua').value=75}else if(z.on&&z.id!=='incendio')setTimeout(()=>{if(sel===z&&!z.toc)attiva(z,1)},calmo?0:1500);z.toc=0;
 try{history.replaceState(0,'','#'+z.h)}catch(e){}if(fuoco)$('tit').focus({preventScroll:true})}
const COL=['Verde','Gialla','Arancione','Rossa'],DICO=['Verde: nessuna allerta. Non sono previsti fenomeni significativi, ma un temporale improvviso è possibile.','Gialla: criticità ordinaria. Sono possibili fenomeni localizzati, anche intensi.','Arancione: criticità moderata. I fenomeni possono essere diffusi e pericolosi.','Rossa: criticità elevata. Sono previsti fenomeni molto intensi, che possono causare gravi danni.'];
function azione(z){const a=$('azione');
 if(z.id==='allerta'){a.innerHTML=`<div class="colori" role="group" aria-label="Colori dell’allerta">${COL.map((c,i)=>`<button type="button" data-l="${i}" style="background:${['#1fa34a','#ffd21f','#ff9c2b','#c8161f'][i]};color:${i===3?'#fff':'#111'}">${c}</button>`).join('')}</div><p id="esito" role="status"></p>`;const f=i=>{livello=i;$('esito').textContent=DICO[i];a.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))};a.onclick=e=>{const b=e.target.closest('button');b&&f(+b.dataset.l)};f(livello)}
 else if(z.range){a.onclick=null;a.innerHTML=`<label for="acqua">${z.range}</label><input id="acqua" type="range" min="0" max="100" value="75">`;$('acqua').oninput=e=>{z.go=e.target.value/100;if(calmo)z.q=z.go}}
 else{a.innerHTML=`<button type="button">${z.on}</button>`;a.onclick=e=>{if(e.target.closest('button')){z.toc=1;attiva(z,z.go?0:1)}}}}
function attiva(z,v){z.go=v;SU.attiva(z.id,v);const b=$('azione').querySelector('button');if(b)b.textContent=v?z.off:z.on;if(z.id==='incendio')vento=v?-1:1;if(calmo||pausa)z.q=v}
const passo=k=>vai(ORD[((sel?sel.k-1:-1)+k+Z.length)%Z.length]);

/* ---------- voce e visita guidata ---------- */
const vo=$('voce');let giro=0,tm=0;const NT=innerWidth<=760?'Visita':'Visita guidata';$('bTour').textContent=NT;
function zitto(){vo.pause();SU.voce(0);clearTimeout(tm);$('ascolta').textContent='Ascolta'}
function parla(){const z=sel;if(!z)return;const u='voci/'+z.h+'.mp3';if(!vo.src.endsWith(u))vo.src=u;vo.currentTime=0;$('ascolta').textContent='Ferma';SU.voce(1);vo.play().catch(()=>{SU.voce(0);$('ascolta').textContent='Ascolta';if(giro)tm=setTimeout(avanti,11000)})}
function avanti(){if(!giro)return;const L=vis(),i=L.indexOf(sel);if(i===L.length-1){ferma();vai(null);return}vai(L[i+1]);tm=setTimeout(parla,1300)}
function ferma(){giro=0;clearTimeout(tm);$('bTour').setAttribute('aria-pressed',false);$('bTour').textContent=NT}
vo.onended=()=>{SU.voce(0);$('ascolta').textContent='Ascolta';if(giro)tm=setTimeout(avanti,2200)};
$('ascolta').onclick=()=>{if(!vo.paused){ferma();zitto()}else parla()};
$('bTour').onclick=()=>{if(giro){ferma();zitto();return}giro=1;$('bTour').setAttribute('aria-pressed',true);$('bTour').textContent=innerWidth<=760?'Ferma':'Ferma visita';sel=null;avanti()};
const mano=f=>(...a)=>{ferma();f(...a)};
$('prec').onclick=mano(()=>passo(-1));$('succ').onclick=mano(()=>passo(1));$('chiudi').onclick=$('bCasa').onclick=mano(()=>vai(null));
const mPausa=()=>{SU.ferma(pausa?1:0);$('bPausa').textContent=pausa?'Riprendi':'Pausa';$('bPausa').setAttribute('aria-pressed',pausa)};$('bPausa').onclick=()=>{pausa=!pausa;mPausa()};mPausa();
for(const i of['spilli','gruppi'])$(i).onclick=e=>{const b=e.target.closest('button');if(b){$('eChiudi').click();ferma();vai(Z[b.dataset.n])}};

/* ---------- suoni ---------- */
{const p=$('pSuoni'),b=$('bSuoni'),mS=()=>{for(const x of p.querySelectorAll('[data-s]'))x.setAttribute('aria-checked',SU.on[x.dataset.s]);const v=SU.on.musica||SU.on.effetti;b.classList.toggle('muto',!v);b.setAttribute('aria-label',v?'Suoni accesi: scegli musica ed effetti':'Suoni spenti: scegli musica ed effetti')},apriS=v=>{p.hidden=!v;b.setAttribute('aria-expanded',v)};
b.onclick=()=>apriS(p.hidden);p.onclick=e=>{const x=e.target.closest('[data-s]');if(x){SU.scegli(x.dataset.s,!SU.on[x.dataset.s]);mS()}};
document.addEventListener('pointerdown',e=>{if(!p.hidden&&!$('mossa').contains(e.target))apriS(false)});p.onkeydown=b.onkeydown=e=>{if(e.key==='Escape'&&!p.hidden){apriS(false);b.focus();e.stopPropagation()}};mS()}
document.addEventListener('click',e=>{const x=e.target.closest('button');if(x&&!x.closest('.risp,#azione,#mossa'))SU.tocco()});

/* ---------- LIM, schermo intero, pulsanti di movimento ---------- */
$('bLim').onclick=()=>{lim=lim?0:1;try{localStorage.setItem('citta-lim',lim)}catch(e){}ridim()};
const root=document.documentElement;if(!document.fullscreenEnabled)$('bPieno').hidden=true;
$('bPieno').onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():root.requestFullscreen();p&&p.catch&&p.catch(()=>{$('bPieno').hidden=true})};
document.addEventListener('fullscreenchange',()=>$('bPieno').textContent=document.fullscreenElement?'Esci da schermo intero':'Schermo intero');
{let tt=0;const passoM={sx:()=>D.t-=.045,dx:()=>D.t+=.045,piu:()=>zoom(.975),meno:()=>zoom(1.026)},st=()=>{clearInterval(tt);tt=0};
 for(const b of $('mossa').querySelectorAll('[data-m]')){b.onpointerdown=()=>{st();passoM[b.dataset.m]();tt=setInterval(passoM[b.dataset.m],30)};b.onpointerup=b.onpointerleave=b.onpointercancel=st;b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{if(e.detail===0)for(let i=0;i<5;i++)passoM[b.dataset.m]()}}addEventListener('blur',st)}
/* ---------- gioco ---------- */
const misc=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SQ=[['Rossa','#b3221b','#fff'],['Blu','#0b3a75','#fff'],['Verde','#11733a','#fff'],['Gialla','#ffd21f','#14253d']],conf={s:2,d:3,t:0};
const etq=i=>`<span class="sq" style="background:${SQ[i][1]};color:${SQ[i][2]}">${SQ[i][0]}</span>`,punti=n=>n===1?'1 punto':n+' punti';
let orol=0;const fermaT=()=>{clearInterval(orol);orol=0};
function apri(t,p){$('gTit').textContent=t;$('gPunti').textContent=p||'';$('gCorpo').scrollTop=0;$('gTit').focus({preventScroll:true})}
/* scelta: da soli o a squadre */
function gioca(){viaAvvio();noGuida();fermaT();ferma();partita={menu:1};vai(null,0);document.body.classList.add('gioca');$('gioco').hidden=false;menu();apri('Come vuoi giocare?')}
function menu(){const gr=(n,k,v)=>`<div class="scelta" role="group" aria-label="${n}"><b>${n}</b><div>${v.map(([x,t])=>`<button type="button" data-c="${k}" data-v="${x}" aria-pressed="${conf[k]===x}">${t}</button>`).join('')}</div></div>`;
 $('gCorpo').innerHTML=`<button type="button" class="via largo" id="gSolo">Gioca da solo: 10 missioni</button><button type="button" class="largo" id="gApri">Gioca a squadre</button><div id="gOpz" hidden>${gr('Squadre','s',[[2,'2'],[3,'3'],[4,'4']])}${gr('Domande per squadra','d',[[3,'3'],[4,'4'],[6,'6']])}${gr('Tempo per rispondere','t',[[0,'Libero'],[30,'30 s'],[60,'60 s']])}<p class="reg">Risposta giusta: 2 punti. Se una squadra sbaglia, la successiva può rubare 1 punto.</p></div>`;
 $('gPiede').innerHTML='<button type="button" class="via" id="gSquadre" hidden>Inizia la sfida</button>'}
const inizia=sq=>{const n=sq?conf.s*conf.d:10;partita={l:misc(MIS).slice(0,n),i:0,p:0,e:[],sq:sq?Array(conf.s).fill(0):null,t:sq?conf.t:0};domanda()};
function esciGioco(){fermaT();partita=null;document.body.classList.remove('gioca');$('gioco').hidden=true;vai(null)}
/* chiudere per sbaglio non deve cancellare la sfida */
function chiudiGioco(){const g=partita;if(!g||!g.sq||g.finita)return esciGioco();if(g.chiede)return;g.chiede=[...$('gPiede').childNodes];g.sosp=1;$('gPiede').innerHTML='<p class="chiede">Vuoi uscire? I punti andranno persi.</p><button type="button" class="via" id="gResta">Continua</button><button type="button" id="gFine">Esci</button>';$('gResta').focus({preventScroll:true})}
function resta(){const g=partita;const q=$('gPiede');q.textContent='';g.chiede.forEach(n=>q.appendChild(n));g.chiede=null;g.sosp=0}
const tab=()=>{const g=partita;$('gTab').innerHTML=g.sq.map((p,i)=>`<li class="${!g.finita&&i===g.chi?'ora':''}" style="--c:${SQ[i][1]};--k:${SQ[i][2]}"><span>${SQ[i][0]}</span><b>${p}</b></li>`).join('')};
function domanda(){const g=partita,m=g.l[g.i];g.ruba=0;g.fatta=0;g.no=0;g.chi=g.sq?g.i%g.sq.length:0;vai(null,0);
 $('gCorpo').innerHTML=`${g.sq?`<ul id="gTab" aria-label="Punteggi"></ul><p id="gTurno" role="status">Tocca alla squadra ${etq(g.chi)}</p>`:''}${g.i?'':'<p class="come">Leggi e tocca la risposta giusta.</p>'}<p class="sit">${m[1]}</p><div class="risp">${misc([2,3,4]).map(k=>`<button type="button" data-k="${k}">${m[k]}</button>`).join('')}</div><div id="gEsito" role="status"></div>`;
 $('gPiede').innerHTML='';if(g.sq)tab();apri(`Missione ${g.i+1} di ${g.l.length}`,g.sq?'':`Punti: ${g.p}`);if(g.t)tempo30()}
function tempo30(){const g=partita;fermaT();let s=g.ruba?Math.ceil(g.t/2):g.t;$('gPunti').textContent=s+' s';$('gPiede').innerHTML='<button type="button" id="gStop">Ferma il tempo</button>';
 orol=setInterval(()=>{if(partita!==g||g.sosp||document.hidden)return;s--;$('gPunti').textContent=s+' s';if(s>0&&s<=5)SU.tempo();if(s<=0){fermaT();rispondi(0)}},1000)}
function rispondi(k){const g=partita,m=g.l[g.i],ok=k===2,z=Z.find(z=>z.id===m[0]);if(g.fatta||g.sosp)return;fermaT();if(g.sq)$('gPunti').textContent='';
 const bt=[...$('gCorpo').querySelectorAll('.risp button')],segna=(b,c,t)=>{b.disabled=true;b.className=c;b.append(t)};
 if(g.sq&&!ok&&!g.ruba){SU.sbagliato();g.ruba=1;g.no=k;const b=bt.find(b=>+b.dataset.k===k);if(b)segna(b,'ko',' ✗');const da=g.chi;g.chi=(g.chi+1)%g.sq.length;tab();
  $('gTurno').innerHTML=`${k?'Risposta sbagliata':'Tempo scaduto'} per la squadra ${etq(da)}. La squadra ${etq(g.chi)} può rubare 1 punto.`;$('gPiede').innerHTML='';if(g.t)tempo30();$('gCorpo').scrollTop=0;$('gTit').focus({preventScroll:true});return}
 g.fatta=1;ok?SU.giusto():SU.sbagliato();let v=0;if(ok){if(g.sq){v=g.ruba?1:2;g.sq[g.chi]+=v}else g.p++}else g.e.push(z);
 for(const b of bt){const q=+b.dataset.k;if(q===2)segna(b,'ok',' ✓');else if(q===k)segna(b,'ko',' ✗');else b.disabled=true}
 $('gEsito').innerHTML=`<p><b>${ok?'Risposta giusta.':k?'Risposta sbagliata.':'Tempo scaduto.'}</b> ${m[5]}</p>`;
 if(g.sq){$('gTurno').innerHTML=ok?`${v===1?'1 punto rubato dalla':'2 punti alla'} squadra ${etq(g.chi)}`:'Nessun punto per questa missione';tab()}else $('gPunti').textContent=`Punti: ${g.p}`;
 $('gPiede').innerHTML=`<button type="button" class="via" id="gAvanti">${g.i<g.l.length-1?(g.sq?`Avanti: squadra ${SQ[(g.i+1)%g.sq.length][0]}`:'Prossima missione'):'Guarda il risultato'}</button>`;vai(z,0);$('gAvanti').focus({preventScroll:true});$('gEsito').scrollIntoView({block:'nearest'})}
const ripasso=e=>e.length?`<h3>Da ripassare</h3><ul class="lista rip">${e.map(z=>`<li><button type="button" data-n="${z.n}">${z.k}. ${z.t}</button></li>`).join('')}</ul>`:'';
function fine(){const g=partita,n=g.l.length;g.finita=1;vai(null,0);SU.fine();let h;
 if(g.sq){const M=max(...g.sq),v=g.sq.map((p,i)=>[p,i]).sort((a,b)=>b[0]-a[0]),w=v.filter(x=>x[0]===M);
  h=`<p class="vince">${M===0?'Nessun punto: ripassate e riprovate':w.length>1?`Parità fra ${w.map(x=>etq(x[1])).join(' ')}`:`Vince la squadra ${etq(w[0][1])}`}</p><ol class="clas">${v.map(([p,i])=>`<li>${etq(i)}<i><u style="width:${M?p/M*100:0}%;background:${SQ[i][1]}"></u></i><b>${punti(p)}</b></li>`).join('')}</ol>`}
 else h=`<p class="tot"><b>${g.p}</b> su ${n}</p><p>${g.p===n?'Tutte giuste. Ora spiega queste regole a chi vive con te.':g.p>=7?'Bene: conosci già molte regole importanti.':'Riguarda le schede e riprova: serve a essere pronti davvero.'}</p>`;
 $('gCorpo').innerHTML=h+ripasso(g.e);$('gPiede').innerHTML=`<button type="button" class="via" id="gAncora">${g.sq?'Rivincita':'Gioca ancora'}</button><button type="button" id="gFine">Torna al menu</button>`;apri(g.sq?'Sfida finita':'Partita finita')}
const apriSq=()=>{$('gOpz').hidden=$('gSquadre').hidden=false;$('gSolo').hidden=$('gApri').hidden=true;$('gTit').textContent='Sfida a squadre'};$('bGioca').onclick=gioca;$('aSquadre').onclick=()=>{gioca();apriSq()};$('aGioca').onclick=()=>{gioca();inizia(0)};$('aEsplora').onclick=esplora;$('gChiudi').onclick=chiudiGioco;
$('gioco').onclick=e=>{const b=e.target.closest('button'),g=partita;if(!b||!g)return;const d=b.dataset;if(d.k)rispondi(+d.k);
 else if(d.c){conf[d.c]=+d.v;for(const x of b.parentNode.children)x.setAttribute('aria-pressed',x===b)}
 else if(d.n){const z=Z[d.n];esciGioco();vai(z)}
 else({gApri:apriSq,gSolo:()=>inizia(0),gSquadre:()=>inizia(1),gAvanti:()=>{if(g.i<g.l.length-1){g.i++;domanda()}else fine()},gAncora:()=>inizia(g.sq?1:0),gFine:()=>{esciGioco();mostraAvvio()},gResta:resta,gStop:()=>{fermaT();$('gPunti').textContent='';b.remove();$('gTit').focus({preventScroll:true})}})[b.id]?.()};
/* ---------- gesti ---------- */
const cv=$('scena'),dita=new Map;let dp=0,ult=0,mosso=0;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);dita.set(e.pointerId,[e.clientX,e.clientY]);mosso=0;dp=0};
cv.onpointermove=e=>{const d=dita.get(e.pointerId);if(!d)return;const dx=e.clientX-d[0],dy=e.clientY-d[1];mosso+=abs(dx)+abs(dy);d[0]=e.clientX;d[1]=e.clientY;
 if(dita.size>1){const[a,b]=[...dita.values()],l=hypot(a[0]-b[0],a[1]-b[1]);if(dp)zoom(dp/l);dp=l;sposta(dx/2,dy/2)}else if(e.buttons&2||e.shiftKey)sposta(dx,dy);else{D.t-=dx*.0055;D.p=cl(D.p-dy*.0045,.25,1.5)}};
const via1=e=>{dita.delete(e.pointerId);dp=0};
cv.onpointerup=e=>{via1(e);if(mosso<8&&!dita.size){const n=performance.now();if(n-ult<340){tocca(e);ult=0}else ult=n}};cv.onpointercancel=via1;cv.oncontextmenu=e=>e.preventDefault();
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(exp(cl(e.deltaY,-90,90)*.0016))},{passive:false});
const zoom=k=>D.r=cl(D.r*k,8,370);
function sposta(dx,dy){const k=C.r*.0011;D.x=cl(D.x-(cos(C.t)*dx+sin(C.t)*dy)*k,-60,60);D.z=cl(D.z-(-sin(C.t)*dx+cos(C.t)*dy)*k,-60,60)}
function tocca(e){if(partita)return;let m=130,q=null;for(const z of vis()){V.set(z.p[0],H(...z.p)+1.5,z.p[1]).project(cam);const d=hypot((V.x+1)*W/2-e.clientX,(1-V.y)*HH/2-e.clientY);if(d<m){m=d;q=z}}if(q){ferma();vai(q,0)}}
addEventListener('keydown',e=>{if($('elenco').open||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='INPUT')return;const k=e.key;
 if(partita){if(k==='Escape')chiudiGioco();else if(k==='PageDown'&&$('gAvanti')){e.preventDefault();$('gAvanti').click()}return}if(k==='PageDown'||k==='PageUp'){e.preventDefault();ferma();passo(k==='PageDown'?1:-1);return}if(k==='Escape'&&sel){ferma();vai(null)}else if(k==='n'||k==='N'){ferma();passo(1)}else if(k==='p'||k==='P'){ferma();passo(-1)}
 else if(document.activeElement===cv){if(k==='ArrowLeft')D.t-=.18;else if(k==='ArrowRight')D.t+=.18;else if(k==='ArrowUp')D.p=cl(D.p-.1,.25,1.5);else if(k==='ArrowDown')D.p=cl(D.p+.1,.25,1.5);else if(k==='+'||k==='=')zoom(.86);else if(k==='-')zoom(1.16);else return;e.preventDefault()}});
const daHash=()=>{const z=Z.find(z=>'#'+z.h===location.hash);if(z&&z!==sel)vai(z,0)};addEventListener('hashchange',daHash);

/* ---------- ciclo ---------- */
const bg=new T.Color,tc=new T.Color;let fr0=0,lento=0,sba=0;
function stato(dt){
 tempo+=dt;const t=tempo;uv.t.value=t;
 for(const z of Z){const k=z===sel?1:0;z.a=mix(z.a,k,1-exp(-dt*2.2));if(calmo)z.a=k;const v={casa:.9,alluvione:.6,frana:.42,terremoto:4,neve:.17,'112':.3,attesa:.16,coc:.7,ricovero:.5,temporale:.7,incendio:2,calore:.35,siccita:.3,'incendio-casa':.8,gas:.6,blackout:.5,scuola:.13,sostanze:.5,animali:.25,'it-alert':.5,defibrillatore:.3,dispersi:.2,sede:.3}[z.id]||1;z.q+=cl(z.go-z.q,-dt*v*(z.go<z.q?2:1),dt*v)}
 const Q=i=>Z[i].q,A=i=>Z[i].a,E=x=>x*x*x*(x*(6*x-15)+10);
 luci.forEach((m,i)=>{const s=i===livello;m.material.color.set(LUCI[i]).multiplyScalar(s?1:.45);m.scale.x=m.scale.z=s?1.12+.04*sin(t*3):.94});
 {const q=E(Q(1));KIT.forEach(({g,i})=>{const a=mix(-1.45,1.45,i/6),r=q*1.5;g.position.set(sin(a)*r,.5+q*(.35+cos(a)*1.45)+sin(t*1.4+i)*.04*q,.12*q);g.scale.setScalar(.2+q*.8);g.rotation.y=t*.4*q*0+.15*sin(t*.8+i);g.visible=q>.01})}
 {const q=max(Q(2),.0),b=.3+.7*q;uv.tp.value=sel===Z[2]?q:.25;matN.opacity=cl(q*1.2)*.94;nub.visible=q>.01;pio.material.opacity=q*.55;pio.visible=q>.01;nub.position.x=-34+(1-q)*-10+sin(t*.2);if(pio.visible&&dt){const a=pio.geometry.attributes.position.array;for(let i=0;i<PN;i++){const o=i*6;let y=a[o+1]-dt*15,x=a[o]+dt*4;if(y<2.4){y=14;x=-47+((x+47+13*ha(i,3))%26)}a[o]=x;a[o+1]=y;a[o+3]=x-.26;a[o+4]=y+.95}pio.geometry.attributes.position.needsUpdate=true}
  const f=t%5.2,l=!calmo&&!pausa&&q>.7&&f<.5?ss(.5,.05,f):0;ful.visible=l>.12||calmo&&q>.7;lampo.intensity=l*420;barca.rotation.z=sin(t*(1+q))*(.03+.12*q);barca.rotation.x=sin(t*.9)*(.02+.08*q)}
 {const q=Q(3),y=1.35+q*2.05;fiume.position.y=y+sin(t*1.7)*.02;fiume.material.color.set('#3d86a3').lerp(tc.set('#a98a5c'),cl(q*1.6));fiume.material.opacity=.86+.1*q;galle.position.y=max(1.62,y-.28+sin(t*1.5)*.04);const g=cl((y-1.9)*1.5);galle.rotation.set(sin(t*1.1)*.05*g,g*.5,sin(t*1.3)*.07*g);galle.position.z=9.6+g*2.2;treno.position.x=sel===Z[3]?44:mix(22,54,.5+.5*sin(t*.12))}
 {const q=Q(4);for(const f of fr){const k=E(cl((q-f.k*.6)/(1-f.k*.6)));const z=mix(f.z0,f.z1,k);f.m.position.set(f.x+(f.x-26)*.35*k,H(f.x+(f.x-26)*.35*k,z)+.15+abs(sin(k*PI*4+f.r))*.5*sin(k*PI),z);f.m.rotation.x=k*f.r}pali.rotation.x=E(cl(q*2-.9))*1.15;pali.rotation.z=E(cl(q*2-.9))*.4}
 {const q=calmo?0:Q(5)*(sel===Z[5]?1:0),s=q*(.6+.4*sin(t*.9));sism.forEach((g,i)=>{g.rotation.z=sin(t*13+i*1.7)*.016*s;g.rotation.x=sin(t*11+i)*.009*s;g.position.x+=(([11.6,22.4,23.4,17][i]+sin(t*17+i)*.07*s)-g.position.x)});crepe.visible=Q(5)>.5;sba=q*.05;
  for(const k of tego){if(q>.5){k.k+=dt*.8;const f=max(0,k.k-k.d),y=max(5.68,k.y-9*f*f);k.m.visible=f>0;k.m.position.set(k.x,y,k.z+min(f,.65)*1.8);k.m.rotation.set(min(f,.65)*7,k.x,0);if(f>4)k.k=0}else{k.k=0;k.m.visible=false}}}
 {const a=t*.42;eli.position.set(-34+cos(a)*8,17.5+sin(a*2)*.5,-14.5+sin(a)*5);eli.rotation.y=-a-PI/2;eli.rotation.x=0;pala.rotation.y=t*24;sec.rotation.z=sin(t*2)*.1;const g=sin(a)>.1&&cos(a)>-.7;fuocoL.intensity=60+18*sin(t*9)+12*sin(t*14);
  fuoco.step(dt,1);fumo.step(dt,1);acquaE.step(dt,g?1:0)}
 {const q=Q(7);spz.position.x=mix(-11.5,11.5,q);spz.visible=q>.001&&q<.999;const w=18*(1-q);stra.scale.x=max(.001,1-q);stra.position.x=9-w/2;neve.step(dt,q>.9&&sel===Z[7]?.12:1)}
 {const q=Q(8),e=k=>1-(1-cl(k))**3;amb.position.set(mix(-30,.1,e(q*1.25)),mix(3.75,3.75,q),42.1);vf.position.set(mix(-42,-4.6,e(q)),3.75,43);amb.visible=q>.02;vf.visible=q>.05;socc.visible=q>.9;onde.forEach((m,i)=>{const k=(t*.55+i/3)%1;m.scale.setScalar(.35+k*2.1);m.material.opacity=(1-k)*.9*(1-cl(q*2));m.quaternion.copy(cam.quaternion)});fumoA.step(dt,1)}
 {const q=Q(9);for(const p of cam10){const k=E(cl((q-p.k)/(1-.35)));const n=cl((q-p.k)/.65),x=mix(11.5,p.f[0],n),z=mix(36.5-p.k*8,p.f[1],n);p.g.position.set(x,mix(H(x,z),3.72,ss(14,16,x))+(n>0&&n<1?abs(sin(t*7+p.k*40))*.07:0),z);p.g.rotation.y=n<1?PI/2+.3:p.k*9-1}}
 {const q=E(Q(10));tet.position.y=10.35+q*5.2;tet.rotation.y=q*.22}
 {tende.forEach((g,i)=>{const s=sel===Z[11]?E(cl(Q(11)*2-i*.13)):1;g.scale.set(mix(.9,1,s),max(.04,s),mix(.9,1,s))})}
 scene2(dt,t,Q,E);
 polv.step(dt,sel===Z[4]||sel===Z[5]?1:0);
 nuv.forEach((g,i)=>{const[a,r]=g.userData,k=a+t*.012;g.position.x=cos(k)*r;g.position.z=sin(k)*r});
 let u=UM[sel?sel.id:'x']||UM.x;if(sel===Z[0])u=[...AL_UM[livello],'#fff0d6',.5];if(sel===Z[2]&&Q(2)<.3)u=UM.x;
 const k=calmo?1:1-exp(-max(dt,.016)*2);bg.copy(S.background).lerp(tc.set(u[0]),k);S.background.copy(bg);S.fog.color.copy(bg);sole.intensity=mix(sole.intensity,u[1],k);sole.color.lerp(tc.set(u[2]),k);S.environmentIntensity=mix(S.environmentIntensity,u[3],k)}
function telecamera(dt){
 const k=calmo?1:1-exp(-dt*(sel?2.6:3));for(const i in C)C[i]=mix(C[i],D[i],i==='t'||i==='p'?min(1,k*2):k);if(!sel&&!pausa&&!dita.size&&!giro&&performance.now()-att>4000)D.t+=dt*.035;
 const s=sin(C.p),sx=sba*sin(tempo*31),sy=sba*sin(tempo*27);cam.position.set(C.x+C.r*s*sin(C.t)+sx,C.y+C.r*cos(C.p)+sy,C.z+C.r*s*cos(C.t));cam.lookAt(C.x+sx,C.y+sy,C.z);
 const st=lato();const pn=partita?$('gioco'):sel?$('scheda'):0,oy=pn&&st?pn.offsetHeight/2:0,ox=pn&&!st?(HH<=520?190:(partita?213:203)*zz):0;off=mix(off,1,k);ofx=mix(ofx,ox,k);ofy=mix(ofy,oy,k);cam.setViewOffset(W,HH,ofx,ofy,W,HH);
 const q=cl(C.r*.62,17,72);sole.target.position.set(C.x,3,C.z);sole.position.set(C.x-46,62,C.z+44);if(abs(q-omb)>.6){omb=q;const c=sole.shadow.camera;c.left=c.bottom=-q;c.right=c.top=q;c.near=5;c.far=230;c.updateProjectionMatrix()}
 cam.updateMatrixWorld()}
let ofx=0,ofy=0,omb=0,att=0;for(const e of['pointerdown','wheel','keydown'])addEventListener(e,()=>att=performance.now(),{passive:true});
const sp=[...$('spilli').children];
function etichette(){if(!sel)ORD.forEach((z,i)=>{V.set(z.p[0],z.y,z.p[1]).project(cam);sp[i].style.transform=`translate(${(V.x+1)*W/2}px,${(1-V.y)*HH/2}px)`});
 else if(sel===Z[1])KIT.forEach(({g,e,i})=>{const q=Z[1].q>.8;e.hidden=!q;if(q){g.getWorldPosition(V);V.y+=i===3?1.15:-.22;V.project(cam);e.style.transform=`translate(-50%,0) translate(${(V.x+1)*W/2}px,${(1-V.y)*HH/2}px)`}})}
function disegna(){ren.render(S,cam)}
let pt=0,ombre=1;
function ciclo(n){requestAnimationFrame(ciclo);const dt=min(.05,(n-pt)/1000||.016);const vero=n-pt;pt=n;stato(pausa?0:dt);telecamera(dt);if(fr0++%(tel?3:2)===0)ren.shadowMap.needsUpdate=true;disegna();etichette();
 if(fr0>8&&vero<8000&&!document.hidden){lento=mix(lento,vero>40?1:0,1-exp(-min(vero,900)/2200));if(lento>.7){lento=0;if(tetto1>.45){tetto1*=.78;ridim()}else if(ombre){ombre=0;sole.castShadow=false}}}}
ridim();Object.assign(C,{r:D.r*(calmo?1:1.35),t:calmo?D.t:D.t-.7});if(!calmo)for(let i=0;i<60;i++)stato(.05);else for(let i=0;i<60;i++)stato(.05);
$('attesa').hidden=true;window.cittaPronta=1;daHash();if(!sel)mostraAvvio();
if(self.__prova)self.P={Z,C,D,vai:n=>vai(n===null?null:Z[n]),avanza:(s)=>{for(let i=0;i<s*20;i++){stato(.05);telecamera(.05)}ren.shadowMap.needsUpdate=true;disegna();etichette()},attiva:(n,v)=>attiva(Z[n],v),info:()=>ren.info.render,suoni:SU.prova};
else requestAnimationFrame(ciclo);
}
