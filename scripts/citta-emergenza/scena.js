
/* Modello 3D, schede e gioco della «Città dell'emergenza». Si costruisce con costruisci.mjs, che unisce dati.js, fonti.js e three.js 0.181.2 (MIT). */
import * as T from 'three';
{
const $=i=>document.getElementById(i),TAU=Math.PI*2,{sign,sin,cos,abs,min,max,hypot,PI,exp,floor}=Math;
const cl=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
let seed=7;const R=(a=1,b)=>{seed=(seed*16807)%2147483647;const r=seed/2147483647;return b===undefined?r*a:a+r*(b-a)};
const ha=(i,j)=>{let n=(i*374761393+j*668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const no=(x,y)=>{const i=floor(x),j=floor(y),u=ss(0,1,x-i),v=ss(0,1,y-j);return mix(mix(ha(i,j),ha(i+1,j),u),mix(ha(i,j+1),ha(i+1,j+1),u),v)*2-1};
const fb=(x,y)=>no(x,y)*.55+no(x*2.1,y*2.1)*.3+no(x*4.3,y*4.3)*.15;
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,tel=min(innerWidth,innerHeight)<600;

/* ---------- interfaccia ---------- */
const ORD=[].concat(...GRU.map(g=>g[1])).map(i=>Z.find(z=>z.id===i));GRU.forEach((g,i)=>g[1].forEach(k=>Z.find(z=>z.id===k).g=i));ORD.forEach((z,i)=>z.k=i+1);{const g=Z.find(z=>z.id==='gas');g.p=[51,22.6];g.tg=[52,5.1,21.5]}let filtro=min(innerWidth,innerHeight)<600?0:-1;
Z.forEach((z,n)=>{z.n=n;z.c=CASI[z.id]||[];z.h=z.h||z.id;z.q=0;z.go=0;z.a=0});
const li=a=>a.map(x=>`<li>${x}</li>`).join('');
$('gruppi').innerHTML=GRU.map((g,i)=>`<h3>${g[0]}</h3><ol class="lista">${ORD.filter(z=>z.g===i).map(z=>`<li><button type="button" data-n="${z.n}">${z.k}. ${z.t}</button></li>`).join('')}</ol>`).join('');
/* la versione testuale completa la scrive costruisci.mjs nella pagina: si legge anche senza 3D e senza JavaScript */
$('spilli').innerHTML=ORD.map(z=>`<button type="button" data-n="${z.n}" aria-label="${z.k}. ${z.t}"><i class="g${z.g}">${z.k}</i><span>${z.t}</span></button>`).join('');
$('filtri').innerHTML=[['Tutti',0],...GRU].map((g,i)=>`<button type="button" data-f="${i-1}">${g[0]}</button>`).join('');
const vis=()=>filtro<0?ORD:ORD.filter(z=>z.g===filtro),mFil=()=>{document.body.classList.toggle('tutti',filtro<0);for(const b of $('filtri').children)b.setAttribute('aria-pressed',+b.dataset.f===filtro);for(const b of $('spilli').children)b.hidden=filtro>=0&&Z[b.dataset.n].g!==filtro};
$('filtri').onclick=e=>{const b=e.target.closest('button');if(b){filtro=+b.dataset.f;mFil();if(!sel)vai(null,0)}};mFil();
const dlg=$('elenco'),apriElenco=()=>dlg.showModal?dlg.showModal():dlg.setAttribute('open','');
$('bElenco').onclick=apriElenco;$('eChiudi').onclick=()=>dlg.close?dlg.close():dlg.removeAttribute('open');

/* ---------- motore ---------- */
let ren;
/* se il 3D non parte, l'errore arriva allo script in fondo alla pagina, che mostra stabilmente la versione testuale */
ren=new T.WebGLRenderer({canvas:$('scena'),antialias:true,powerPreference:'high-performance'});
const leg=tel||(navigator.deviceMemory||8)<=4;let tetto1=1;
const prBase=()=>min(devicePixelRatio||1,tel?1.75:2,Math.sqrt((leg?1.9e6:3.7e6)/(innerWidth*innerHeight)));
/* Ovunque un pixel della scena per ogni pixel CSS come minimo: niente ingrandimento di un canvas sfocato. Vale anche per i telefoni
   e per le finestre basse dei PC (meno di 600 px), che la pagina impagina come un telefono. */
const prMax=()=>max(1,tetto1*prBase());let pr=prMax();ren.setPixelRatio(pr);
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.08;
const S=new T.Scene(),cam=new T.PerspectiveCamera(32,1,1,900);
S.background=new T.Color('#8fc4e6');S.fog=new T.Fog('#8fc4e6',460,1000);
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
 /* figure animate: stanno in uno strato a parte, con perno, asse e tipo di movimento di ogni giuntura */
 vivo(){if(!this.uo){this.uo=new B;this.uo.J=null;this.uo.pv=[];this.uo.ax=[];this.uo.mv=[]}this.uo.st=this.st;return this.uo}
 in(x=0,y=0,z=0,ry=0,s=1,rx=0,rz=0){OB.position.set(x,y,z);OB.rotation.set(rx,ry,rz);OB.scale.setScalar(s);OB.updateMatrix();this.st.push(this.st.at(-1).clone().multiply(OB.matrix));return this}
 out(){this.st.pop();return this}
 a(g,c,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,j=0){g=G[g]||g;OB.position.set(x,y,z);OB.rotation.set(rx,ry,rz);OB.scale.set(sx,sy,sz);OB.updateMatrix();
  const M=this.st.at(-1).clone().multiply(OB.matrix);NM.getNormalMatrix(M);const P=g.attributes.position,N=g.attributes.normal,k=col(c);
  for(let i=0;i<P.count;i++){V.fromBufferAttribute(P,i);if(j){const q=1+j*(ha(floor(V.x*9+x*31),floor(V.y*9+V.z*17+z*13))-.5);V.multiplyScalar(q)}V.applyMatrix4(M);this.p.push(V.x,V.y,V.z);V.fromBufferAttribute(N,i).applyMatrix3(NM).normalize();this.n.push(V.x,V.y,V.z);this.c.push(k.r,k.g,k.b)}if(this.pv)giunta(this,P.count);return this}
 box(c,x,y,z,w,h,d,ry=0,rx=0,rz=0){return this.a('box',c,x,y+h/2,z,w,h,d,rx,ry,rz)}
 cyl(c,x,y,z,r,h,r2){return r2===undefined?this.a('cyl',c,x,y+h/2,z,r,h,r):this.a('cyl',c,x,y+h/2,z,r,h,r2)}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));return g}
 mesh(p=S,m=mat,u=FERMO){const o=this.p.length?new T.Mesh(this.geo(),m):new T.Group;o.castShadow=o.receiveShadow=true;p.add(o);if(this.ru)o.userData.ruote=this.ru;
  if(this.uo){const g=this.uo.geo();g.setAttribute('aP',new T.Float32BufferAttribute(this.uo.pv,4));g.setAttribute('aA',new T.Int8BufferAttribute(this.uo.ax,4,true));g.setAttribute('aF',new T.Uint8BufferAttribute(this.uo.mv,4,true));const q=new T.Mesh(g,matU(u));q.castShadow=q.receiveShadow=true;if(this.uo.fig)q.userData.figure=this.uo.fig;o.add(q)}if(this.case)o.userData.case=this.case;return o}}
/* Movimento delle figure, calcolato dalla scheda grafica. aF.x = tipo: 1 oscilla, 2 passo (segue la strada fatta), 3 gesto ogni tanto; aF.y fase, aF.z velocità, aF.w ampiezza. */
const uv={t:{value:0},tp:{value:0}},FERMO={V:{value:0},F:{value:0}},PV=new T.Vector3,PO=new T.Vector3,PU=new T.Vector3;
function giunta(b,n){const M=b.st.at(-1),J=b.J,f=b.fase||0;PO.set(0,0,0).applyMatrix4(M);PU.set(0,1,0).transformDirection(M);const sc=M.getMaxScaleOnAxis();
 if(J){PV.set(J.p[0],J.p[1],J.p[2]).applyMatrix4(M);V.set(J.a[0],J.a[1],J.a[2]).transformDirection(M)}const L=b.p.length;
 for(let i=0;i<n;i++){const o=L-(n-i)*3,h=max(0,(b.p[o]-PO.x)*PU.x+(b.p[o+1]-PO.y)*PU.y+(b.p[o+2]-PO.z)*PU.z)*(b.rigido?0:1);
  if(J){b.pv.push(PV.x,PV.y,PV.z,h);b.ax.push(V.x*127,V.y*127,V.z*127,0);b.mv.push(J.t,f*255,min(255,J.v*255),min(255,J.m*127.5))}else{b.pv.push(0,0,0,h);b.ax.push(0,0,0,0);b.mv.push(0,f*255,0,0)}}}
const fig=u=>s=>{s.uniforms.uT=uv.t;s.uniforms.uV=u.V;s.uniforms.uF=u.F;s.vertexShader='attribute vec4 aP;attribute vec4 aA;attribute vec4 aF;uniform float uT,uV,uF;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 float ff=aF.y*6.2832,ty=aF.x*255.;if(ty>.5){float w=uT*aF.z*10.+ff,g=ty<1.5?sin(w):ty<2.5?sin(uF+ff)*uV:smoothstep(.05,.85,sin(w))*(.8+.2*sin(w*5.));g*=aF.w*2.;
 vec3 q=transformed-aP.xyz,x=normalize(aA.xyz);float c=cos(g),n=sin(g);transformed=aP.xyz+q*c+cross(x,q)*n+x*dot(x,q)*(1.-c);}
 transformed.x+=aP.w*.028*sin(uT*1.3+ff);transformed.z+=aP.w*.022*sin(uT*1.05+ff*2.);`)};
const matU=u=>{if(u.m)return u.m;const m=mat.clone();m.onBeforeCompile=fig(u);return u.m=m};
const gr=(x,y,z,p=S)=>{const g=new T.Group;g.position.set(x,y,z);p.add(g);return g};

/* ---------- terreno ---------- */
const LT=198;/* lato della pianta disegnata sul terreno */
const PIANI=[[0,0,7,11],[17,-8,5.6,8.5],[-13,16,5.4,4],[7,20,4.4,6],[22,34,3.7,8],[2,40,3.7,8],[-18,34,3.7,10],[0,-27,9,7],[31,9,2.5,9],[-47,27,3.7,5],[-53,-5,3.7,6.5],[18,51,3.7,6.5],[51,19,3.7,5.2],[40,40,3.7,6.8],[-1.5,53,3.7,7.5],[54,-17,3.7,7],[-37,42,3.7,5.6],[48,-1,3.7,4.8],[-20,52,3.7,5],[-48,-27,8,6],[-25,-38,7,7],[73,-5,3.7,11],[10,75,3.7,10],[-74,12,3.7,9],[60,-51,3.7,9],[-46,-66,18,1.5],[-29,-62,5.4,4.6],[-60,47,3.7,11.5],[-63.5,21.5,3.7,3]];
/* raccordi per i mezzi di soccorso: attorno alla piazza del terremoto, piazzale delle caserme, casa in fiamme, elisuperficie */
const RACC=[[[26.4,-2.4],[23.4,-1.4],[21.6,1.6],[16.5,3.1],[10.8,2.7],[11.3,-3],[9.6,-8],[8,-12]],[[-71,43.9],[-60,43.9],[-52,43.8],[-49.8,43.2]],[[22.6,41.8],[22.7,47],[22.2,51.5]],[[-21.9,-34.2],[-19.7,-36],[-19.5,-41],[-21.6,-44.6],[-23.5,-49]],[[0,10],[4.4,8.8],[9.6,7],[12.6,2.4]],[[23.4,-1.4],[25,-2.9],[27.8,-4.8]]];
const SENT=[[[44,-26],[47.5,-21],[47.1,-14.5],[50.2,-7.5],[52.4,1],[52.4,9],[52.4,16.4],[46.5,16.4]],[[2,41],[0,47]],[[14,42.5],[15,47]],[[-16,43.6],[-19,48]],[[27,40.5],[36,43.5]],[[-28,30],[-38.5,29],[-41.2,22.2],[-52.5,18],[-53,2]],[[-16,-20],[-19,-28],[-22,-35]],[[-24,-34],[-36,-32],[-43,-27]]];
const NUOVE=[[[-97,36],[-76,52],[-44,68],[-6,75.4],[26,74.6],[44,82],[50,98]],[[27,40.5],[31,50],[30,62],[24,74.6]],[[83.4,-16.9],[83.4,-8],[80,-3.6],[66,-3.6],[64,-8],[64,-18.8]],[[-52.5,18],[-60,19],[-68,17],[-74,15]],[[38,-22],[46,-34],[56,-44]],[[-22,-44],[-26,-54],[-29,-60]],[[-31,37],[-41,33.6],[-49,42.5],[-49.3,50.2],[-49.4,52.1],[-51.4,52.1],[-66,52],[-71,54.5]]];
const FIUME=[[43,-19],[40,-12],[36.5,-3],[36.5,7],[39,17],[43,25],[50,29],[57,34],[66,41],[79,49],[96,57]];
const dl=(x,z,P)=>{let m=1e9;for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],u=c-a,v=d-b,t=cl(((x-a)*u+(z-b)*v)/(u*u+v*v));m=min(m,hypot(x-a-u*t,z-b-v*t))}return m};
const ga=(x,z,a,b,s)=>exp(-((x-a)**2+(z-b)**2)/(2*s*s));
function H(x,z){if(x>99.5)return suoloCosta(x,z);/* la costa è in mare.js */
 let h=3.9+fb(x*.09,z*.09)*1.1+19*ga(x,z,-4,-46,7.5)+10*ga(x,z,-17,-43,6)+13*ga(x,z,26,-37,7.5)+8*ga(x,z,-38,-20,9)+3.4*ga(x,z,0,-2,14)+6*ga(x,z,-60,-52,8)+7*ga(x,z,-34,-78,8)+5*ga(x,z,22,-74,10)+4*ga(x,z,-78,-28,8);
 h+=fb(x*.3,z*.3)*cl((h-8)*.25)*1.6;
 for(const[a,b,y,r]of PIANI){const d=hypot(x-a,z-b);if(d<r+6)h=mix(h,y,ss(r+6,r,d))}
 const rv=dl(x,z,FIUME);if(rv<6&&hypot(x-31,z-9)>10)h=max(h,3.5);if(rv<3.4)h=mix(h,.5,ss(3.4,1.5,rv));
 if(x>26.8&&x<31.2)h=mix(h,1.55,ss(5,2.4,abs(z-9))*ss(2.2,1.5,abs(x-29)));
 if(x>38)h=mix(h,min(h,3.7),ss(4.5,2.2,abs(z-9)));{const b=hypot(x+54.5,z+8);if(b<5)h=mix(h,1.85,ss(4.6,1.4,b))}
 const lg=hypot((x+36)/1.15,z-10);if(lg<14)h=mix(h,mix(3.1,.8,ss(9.5,5,lg)),ss(14,9.6,lg));
 return h}
/* superfici dove un mezzo può passare o fermarsi: strade, piazzole, rampe, piazzali. Si registrano mentre si disegnano, così quello che si vede e quello che vale coincidono.
   P: nastro di mezza larghezza w; r: disco; [w,d,ry]: rettangolo */
const SUPERF=[];let PITTA;const RIFAI=[];
const superficie=(x,z,m=.1)=>SUPERF.some(s=>{if(s.P)return x>s.x0-m&&x<s.x1+m&&z>s.z0-m&&z<s.z1+m&&dl(x,z,s.P)<=s.w+m;if(s.r)return hypot(x-s.x,z-s.z)<=s.r+m;const u=(x-s.x)*cos(s.ry)-(z-s.z)*sin(s.ry),v=(x-s.x)*sin(s.ry)+(z-s.z)*cos(s.ry);return abs(u)<=s.w/2+m&&abs(v)<=s.d/2+m});
const nastroS=(P,w)=>SUPERF.push({P,w,x0:min(...P.map(p=>p[0]))-w,x1:max(...P.map(p=>p[0]))+w,z0:min(...P.map(p=>p[1]))-w,z1:max(...P.map(p=>p[1]))+w});
/* la strada disegnata è una curva: stessi punti intermedi del disegno */
const curvaS=P=>{const o=[P[0]];let p=P[0];for(let i=1;i<P.length;i++){const n=P[i+1],c=P[i];if(!n){o.push(c);break}const q=[(c[0]+n[0])/2,(c[1]+n[1])/2];for(let k=1;k<=6;k++){const t=k/6,u=1-t;o.push([u*u*p[0]+2*u*t*c[0]+t*t*q[0],u*u*p[1]+2*u*t*c[1]+t*t*q[1]])}p=q}return o};
/* piazzole aggiunte dopo: terra nei boschi, asfalto in paese. Prima i bordi, poi il fondo, poi di nuovo le strade: gli attacchi restano puliti */
const terraS=(x,z)=>z<-27||x<-14&&z<20||x>40&&z<-28,piazzole=L=>{const{g,X,k,t,vie}=PITTA;g.lineCap='round';g.lineJoin='round';g.setLineDash([]);const riga=(P,c,l)=>{g.strokeStyle=c;g.lineWidth=l*k;g.beginPath();P.forEach(([x,z],i)=>g[i?'lineTo':'moveTo'](X(x),X(z)));g.stroke()};
 for(const[P,w]of L)nastroS(P,w/2+.14);for(const f of[0,1])for(const[P,w]of L){const v=terraS(...P[P.length-1]);riga(P,f?(v?'#d2bd90':'#666b72'):(v?'#b59b6c':'#c9bfa6'),f?w:w+.32)}vie.forEach(f=>f());t.needsUpdate=true};
let TERRA;const bordo=t=>92+no(cos(t)*4+9,sin(t)*4)*2.2+no(cos(t)*13,sin(t)*13+5)*.8;
{const nr=leg?150:215,nt=leg?330:480,p=[],u=[],ix=[];
 for(let i=0;i<=nr;i++)for(let j=0;j<=nt;j++){const t=j/nt*TAU,r=bordo(t)*i/nr,x=cos(t)*r,z=sin(t)*r;p.push(x,H(x,z),z);u.push(x/LT+.5,.5-z/LT)}
 for(let i=0;i<nr;i++)for(let j=0;j<nt;j++){const a=i*(nt+1)+j,b=a+nt+1;ix.push(a,a+1,b,b,a+1,b+1)}
 TERRA={p,nr,nt};const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();
 const o=new T.Mesh(g,new T.MeshStandardMaterial({map:pianta(),roughness:.95}));o.receiveShadow=o.castShadow=true;o.name='terreno';S.add(o);
 // rupe con strati di terra
 const q=[],c=[],iy=[],nn=46,K=['#5d7a37','#6b4a2c','#8a6238','#a8794a','#7c5a3e','#b08d63','#8d7358','#6d5c4e','#5b5048'].map(x=>new T.Color(x));
 for(let i=0;i<=nn;i++)for(let j=0;j<=nt;j++){const t=j/nt*TAU,k=i/nn,x0=cos(t),z0=sin(t),rb=bordo(t),y0=H(x0*rb,z0*rb);
  const rg=no(t*26,k*7)*.9+no(t*70,k*22)*.45+abs(no(t*11+3,k*2))*2.6*k,rr=rb*(1-.62*Math.pow(k,1.7))+(i?rg*(1.1+k*2):0),y=mix(y0,-24-5*no(t*5,2),Math.pow(k,1.05));
  q.push(x0*rr,y,z0*rr);const st=cl(k*1.25)*7.4+no(t*8,k*3)*.55+.75*(i>0),si=cl(floor(st),0,8),C=K[i<1?0:si].clone().multiplyScalar(.82+.3*ha(j,i)+.18*rg);c.push(C.r,C.g,C.b)}
 for(let i=0;i<nn;i++)for(let j=0;j<nt;j++){const a=i*(nt+1)+j,b=a+nt+1;iy.push(a,a+1,b,b,a+1,b+1)}
 let r=new T.BufferGeometry();r.setAttribute('position',new T.Float32BufferAttribute(q,3));r.setAttribute('color',new T.Float32BufferAttribute(c,3));r.setIndex(iy);r=r.toNonIndexed();r.computeVertexNormals();
 const m=new T.Mesh(r,new T.MeshStandardMaterial({vertexColors:true,roughness:1}));m.castShadow=m.receiveShadow=true;S.add(m)}
/* altezza del terreno come è disegnato (triangoli), non quella della formula: ci si appoggiano le ruote */
function HM(x,z){if(x>96||x>92.6&&abs(z+13.9)<1.9/* il ponte verso la costa */)return quotaCosta(x,z);const{p,nr,nt}=TERRA,n=nt+1,j=min(nt-1,floor(((Math.atan2(z,x)+TAU)%TAU)/TAU*nt)),a=(nr*n+j)*3,b=a+3,D=p[a]*p[b+2]-p[a+2]*p[b],A=(x*p[b+2]-z*p[b])/D*nr,B=(z*p[a]-x*p[a+2])/D*nr,i=min(nr-1,floor(A+B)),f=A+B-i,y=(u,v)=>p[(u*n+v)*3+1];if(i<1)return H(x,z);
 const w=B/i;if(1-w-f>=0)return y(i,j)*(1-w-f)+y(i,j+1)*w+y(i+1,j)*f;const k=(B-i*(1-f))/(i+1);return y(i,j+1)*(1-f)+y(i+1,j+1)*k+y(i+1,j)*(f-k)}
function pianta(){
 const N=leg?3584:min(5632,ren.capabilities.maxTextureSize),k=N/LT,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),n=860,b=document.createElement('canvas');b.width=b.height=n;
 const w=b.getContext('2d'),D=w.createImageData(n,n),mx=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=(i/n-.5)*LT,z=(j/n-.5)*LT;let C=[108,140,62];
  if(hypot(x,z)<99){const h=H(x,z),s=hypot(H(x+.5,z)-h,H(x,z+.5)-h)*2,f=fb(x*.14,z*.14),f2=fb(x*.6,z*.6);
   C=mx([98,132,56],[150,163,78],cl(.45+f));C=mx(C,[70,104,48],ss(14,6,hypot(x+35,z+16))*.7);
   C=mx(C,[128,112,92],ss(.9,1.5,s+f2*.35));C=mx(C,[243,247,252],max(ss(9.6,11,h+f2*1.4)*ss(16,8,abs(x+6)),ss(9.5,7.5,hypot(x,z+27)+f2*2)));
   const lg=hypot((x+36)/1.15,z-10);C=mx(C,[206,186,132],ss(9.9,9,lg)*ss(-1,1,1));const rv=dl(x,z,FIUME);C=mx(C,[166,150,112],ss(3.3,2.4,rv));
   C=mx(C,[132,92,58],ss(5.5,3,abs(x-26)+f2*2)*ss(-34,-32,z)*ss(-20,-22,z)*.9)}
  const q=(j*n+i)*4;D.data[q]=C[0];D.data[q+1]=C[1];D.data[q+2]=C[2];D.data[q+3]=255}
 w.putImageData(D,0,0);g.drawImage(b,0,0,N,N);
 const X=x=>(x+LT/2)*k,A=(x,z,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(X(x),X(z),r*k,0,TAU);g.fill()};
 for(let i=0;i<36000;i++){const x=R(-65,65),z=R(-65,65);g.fillStyle=R()<.5?`rgba(30,50,10,${R(.05,.16)})`:`rgba(255,250,200,${R(.04,.14)})`;const s=R(.05,.22)*k;g.fillRect(X(x),X(z),s,s)}
 const campo=(x,z,w,h,r,a,b,s)=>{g.save();g.translate(X(x),X(z));g.rotate(r);g.fillStyle=a;g.fillRect(-w*k/2,-h*k/2,w*k,h*k);g.fillStyle=b;for(let i=-w/2+.1;i<w/2-.1;i+=s)g.fillRect(i*k,-h*k/2,s*k*.45,h*k);g.restore()};
 campo(17,14,7,6,.3,'#a98a55','#5d7d33',.55);campo(-8,27,7,8,-.2,'#b9a45e','#d8c274',.5);campo(-3.5,11.8,4,3,.1,'#8f9d4d','#6d8a38',.4);campo(-24,-4,6,8,.4,'#b99b5c','#64863a',.55);campo(17,24,5,4,.7,'#93a951','#7b953d',.4);
 const via=(P,w,neve,rifa)=>{if(!rifa){nastroS(curvaS(P),w/2+(neve===2?.2:.275));if(!(neve===2))RIFAI.push(()=>via(P,w,neve,1))}const d=(c,l,da=[])=>{g.strokeStyle=c;g.lineWidth=l*k;g.setLineDash(da.map(x=>x*k));g.beginPath();P.forEach(([x,z],i)=>{if(!i)return g.moveTo(X(x),X(z));const n=P[i+1];n?g.quadraticCurveTo(X(x),X(z),X((x+n[0])/2),X((z+n[1])/2)):g.lineTo(X(x),X(z))});g.stroke()};
  g.lineCap='round';g.lineJoin='round';if(neve===2){d('#b59b6c',w+.4);d('#d2bd90',w);return}if(!rifa)d(neve?'#cfd8e2':'#c9bfa6',w+.55);d(neve?'#8d959e':'#5b6067',w);g.lineCap='butt';d('#f2f2ee',.09,[.7,.6])};
 via([[0,10],[-4,16],[-2,24],[2,32],[2,41]],1.9);via([[-31,37],[-28,41.6],[-23,43.6],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2],[9,1]],2);
 via([[13,-3],[8,-12],[8,-20],[0,-25.5]],1.9);via([[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26],[50,-22],[57,-19.5],[76,-18],[98,-13]],2);SENT.forEach(p=>via(p,1.1,2));via([[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-21,19.5],[-23.3,25.2],[-29.1,28.8],[-31,37]],1.9);via([[-9,-25.5],[0,-25.3],[9,-25.5]],2.3,1);via(NUOVE[1],1.9);via(NUOVE[2],1.8);via(NUOVE[3],1.2,2);via(NUOVE[4],1.4,2);via(NUOVE[5],1.2,2);via(NUOVE[6],2);via(NUOVE[0],3.6);
 // piazza
 A(0,1,8.8,'#b7a88f');SUPERF.push({x:0,z:1,r:8.8},{x:17,z:-5,r:6.4},{x:22,z:33,w:12,d:9,ry:0},{x:-1.25,z:55.1,w:12.5,d:5,ry:0});g.strokeStyle='#cdbfa6';g.lineWidth=.12*k;g.setLineDash([]);for(let r=1;r<9;r+=1){g.beginPath();g.arc(X(0),X(4),r*k,0,TAU);g.stroke()}
 A(17,-5,6.4,'#aeb0ae');g.fillStyle='#c5c6c2';for(let i=0;i<9;i++)for(let j=0;j<9;j++)if((i+j)%2)g.fillRect(X(12.5+i),X(-9.5+j),k,k);
 via(RACC[0],1.9);via(RACC[1],1.5);via(RACC[2],1.2,2);via(RACC[3],1.2,2);via(RACC[4],1.9);via(RACC[5],1.8);
 // area di attesa
 g.fillStyle='#6a6f76';g.fillRect(X(16),X(28.5),12*k,9*k);g.fillStyle='#f4f4f0';for(let i=0;i<9;i++)g.fillRect(X(16.6+i*1.3),X(28.7),.09*k,2.2*k);
 g.lineWidth=.16*k;g.strokeStyle='#3ddc6a';g.strokeRect(X(16.6),X(31.6),10.8*k,5.4*k);g.fillStyle='#3ddc6a22';g.fillRect(X(16.6),X(31.6),10.8*k,5.4*k);
 // bacino in secca
 {A(-54.5,-8,4.5,'#b89a6a');A(-54.5,-8,3.6,'#a98a5c');g.strokeStyle='#6f5636';g.lineWidth=.07*k;for(let i=0;i<70;i++){let x=-54.5+R(-3.4,3.4),z=-8+R(-3.4,3.4);if(hypot(x+54.5,z+8)>3.6)continue;g.beginPath();g.moveTo(X(x),X(z));for(let j=0;j<4;j++){x+=R(-.55,.55);z+=R(-.55,.55);g.lineTo(X(x),X(z))}g.stroke()}}
 g.fillStyle='#b9764a';g.fillRect(X(-7.5),X(52.6),12.5*k,5*k);g.strokeStyle='#fff';g.lineWidth=.1*k;g.strokeRect(X(-.2),X(54.3),3.2*k,2.6*k);
 // campo sportivo
 g.fillStyle='#5f9a45';g.fillRect(X(-26),X(28),16*k,11.6*k);g.fillStyle='#6aa74e';for(let i=0;i<8;i+=2)g.fillRect(X(-26+i*2),X(28),2*k,11.6*k);g.strokeStyle='#fff';g.lineWidth=.12*k;g.strokeRect(X(-25.5),X(28.5),15*k,10.6*k);g.beginPath();g.moveTo(X(-18),X(28.5));g.lineTo(X(-18),X(39.1));g.stroke();g.beginPath();g.arc(X(-18),X(33.8),1.7*k,0,TAU);g.stroke();
 g.fillStyle='#fff';for(let i=0;i<6;i++)g.fillRect(X(-1.2+i*.42),X(37.4),.24*k,1.5*k);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;PITTA={g,X,k,t,vie:RIFAI};return t}

/* ---------- case, persone, mezzi ---------- */
const MURI=['#e9c98f','#e2a878','#f0dcb4','#d98f6a','#efd0a0','#e8b9a0','#f3e6cc'],TEG=['#b2543a','#a3492f','#bd6545'],PERS=['#c0392b','#2e86ab','#f2b134','#6a4c93','#3b8f5a','#e07a5f','#4a6fa5','#d9d4c7'];
const pick=a=>a[floor(R(a.length))];
function finestra(b,x,y,z,ry,pers='#3f6b4f'){b.in(x,y,z,ry);b.box('#f6efe2',0,-.07,.0,.62,.94,.07);b.box('#2d4154',0,0,.02,.44,.78,.08);b.box('#f6efe2',0,0,.045,.05,.78,.07);b.box(pers,-.4,0,.03,.26,.8,.07);b.box(pers,.4,0,.03,.26,.8,.07);b.box('#d9cdb8',0,-.13,.06,.8,.08,.16);b.out()}
function tetto(b,w,d,y,c,neve){const h=d*.32;b.a('tet',c,0,y,0,w+.5,h,d+.6);b.box('#8f5a3c',0,y-.1,0,w+.36,.12,d+.46);if(!neve)for(let i=-w/2;i<=w/2;i+=.42)for(const s of[1,-1])b.a('box',c,i,y+h*.5+.05,s*(d+.6)*.25,.07,.07,hypot(h,(d+.6)/2),s*Math.atan2(h,(d+.6)/2),0,0);b.box(c,0,y+h-.05,0,w+.5,.13,.18);if(neve)b.a('tet','#f7faff',0,y+.12,0,w+.55,h+.16,d+.62)}
/* registro comune degli ingombri fissi: [x, z, rotazione, larghezza, profondità]. Lo usano i percorsi dei mezzi (liberoSoccorso) */
const INGOMBRI=[],ingombro=(b,x,z,ry,w,d)=>{const M=b.st.at(-1);V.set(x,0,z).applyMatrix4(M);INGOMBRI.push([V.x,V.z,ry+Math.atan2(-M.elements[2],M.elements[0]),w,d])};
const stanza=(b,w,d,h)=>(b.case||(b.case=[])).push({M:b.st.at(-1).clone().elements,w,d,h});
function edificio(b,x,y,z,ry,w,d,pi,o={}){if(b.stat)ingombro(b,x,z,ry,w,d);b.in(x,y,z,ry);stanza(b,w,d,pi*1.55);const h=pi*1.55,m=o.m||pick(MURI),P=o.p||pick(['#3f6b4f','#7b4a34','#56738a']);
 b.box(m,0,-1.2,0,w,h+1.2,d);b.box('#b9aa92',0,-1.2,0,w+.1,1.65,d+.1);for(let i=1;i<pi;i++)b.box('#f5ead6',0,i*1.55-.04,0,w+.08,.09,d+.08);b.box('#f5ead6',0,h-.16,0,w+.18,.16,d+.18);
 const nx=max(1,floor(w/1.45)),nz=max(1,floor(d/1.5));
 for(let f=0;f<pi;f++){const yy=f*1.55+.42;for(let i=0;i<nx;i++){const xx=(i-(nx-1)/2)*w/nx;if(!(f===0&&i===floor(nx/2)&&!o.np))finestra(b,xx,yy,d/2,0,P);finestra(b,xx,yy,-d/2,PI,P)}for(let i=0;i<nz;i++){const zz=(i-(nz-1)/2)*d/nz;finestra(b,w/2,yy,zz,PI/2,P);finestra(b,-w/2,yy,zz,-PI/2,P)}}
 if(!o.np){const xx=(floor(nx/2)-(nx-1)/2)*w/nx;b.box('#d8cbb2',xx,0,d/2,.86,1.3,.12);b.box('#5a3825',xx,0,d/2+.03,.62,1.16,.12);b.box('#cbbca2',xx,0,d/2+.2,1,.1,.4)}
 if(o.piatto){b.box('#cfc4b0',0,h,0,w+.2,.1,d+.2);for(const s of[1,-1]){b.box(m,0,h,s*d/2,w+.2,.42,.14);b.box(m,s*w/2,h,0,.14,.42,d+.2)}}else{tetto(b,w,d,h,o.t||pick(TEG),o.neve);b.box('#b98d6c',w*.27,h+d*.08,-d*.18,.36,d*.3+.25,.36);b.box('#8a4b33',w*.27,h+d*.38+.2,-d*.18,.46,.1,.46)}b.out()}
const PELLE=['#f0c9a4','#d9a07a','#a86f4b','#f3d3b5'],CAP=['#3a2a20','#6b4426','#1f1a18','#b58a4c','#8c8c8c'];
let nfig=0;const DR=new T.Vector3;
/* tratto di braccio o di gamba fra due punti */
const osso=(u,c,a,b,r)=>{DR.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const l=DR.length();DR.divideScalar(l);u.a('cap',c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,l/4+.012,r,Math.atan2(DR.z,DR.y),0,-Math.asin(cl(DR.x,-1,1)))};
/* braccia di ogni posa: angolo sinistro e destro (0 giù, 1.57 avanti, 3.14 su), quanto si chiudono verso il centro */
const POSE={su:[2.6,2.6,0],tel:[.3,2.45,.09],cam:[.05,.05,0],av:[1.2,1.2,.05],giu:[2.7,2.7,.08],ind:[.5,1.12,0],pia:[2.25,2.25,.17],sed:[.95,.95,.06],man:[.95,1.05,.07],gin:[.85,.95,.06],ste:[.08,.08,.0,-.2],naso:[.8,1.2,.12],sca:[2.5,2.1,.02],spa:[.7,1,.08],sal:[.15,2.8,0],por:[1.25,1.25,.05]};
/* squadre fisse in scena: stanno in uno strato per luogo, così compaiono solo quando arrivano i mezzi */
const SQD={},PRES={},luogoDi=(x,z)=>{let m=13,i='';for(const q of Z){const d=hypot(q.p[0]-x,q.p[1]-z);if(d<m){m=d;i=q.id}}return i==='sede'||i==='caserme'?'':i};
function persona(bb,x,y,z,ry=0,o={}){if(o.div&&bb.stat){V.set(x,y,z).applyMatrix4(bb.st.at(-1));const l=luogoDi(V.x,V.z);if(l){const q=SQD[l]||(SQD[l]=new B);q.st=[bb.st.at(-1)];bb=q}}const s=o.s||1,sk=o.pe||pick(PELLE),c=o.c||pick(PERS),g=o.g||pick(['#34435e','#4c4a48','#6a5641','#2f4b3e']),k=o.k;bb.in(x,y,z,ry,s,o.rx||0);/* dove sta ogni figura: lo legge la prova, che non ne vuole nessuna dentro un muro, il fuoco o un mezzo */(bb.vivo().fig||(bb.uo.fig=[])).push({M:bb.st.at(-1).clone().elements,h:k==='giu'||k==='gin'?.42:k==='sed'||k==='man'?.46:.66,casa:bb.dentro||0});
 const b=bb.vivo(),f=b.fase=(++nfig*.618)%1;b.rigido=o.fermo;
 const J=(p,a,t,v,m)=>{b.J=o.fermo||!m?null:{p,a,t,v:v*(.85+f*.3),m}},acc=k==='giu'||k==='gin',sed=k==='sed'||k==='man',L=acc?.2:sed?.24:.44,hy=L+.38;
 for(const q of[-1,1]){const h=[q*.085,L+.02,0];if(k==='cam'||k==='sca'||k==='por')J(h,[q,0,0],k==='sca'?1:2,.35,k==='sca'?.3:.62);else if(k==='sed')J([q*.085,L,.24],[1,0,0],1,.07,.12);else J();
  if(acc){osso(b,g,[q*.09,.24,-.04],[q*.1,.15,.2],.075);osso(b,g,[q*.1,.15,.2],[q*.1,.05,k==='gin'?-.12:.05],.065)}
  else if(sed){osso(b,g,h,[q*.095,L+.02,.24],.075);osso(b,g,[q*.095,L,.25],[q*.095,.05,.27],.065);b.box('#2b2624',q*.095,0,.31,.12,.08,.22)}
  else if(o.gam&&q>0){/* gamba piegata in avanti: [ginocchio, piede] */const[n,p]=o.gam;osso(b,g,h,n,.075);osso(b,g,n,p,.065);b.box('#2b2624',p[0],p[1]-.08,p[2]+.05,.12,.08,.22)}
  else{osso(b,g,h,[q*.085,.06,0],.075);b.box('#2b2624',q*.085,0,.04,.12,.08,.22);if(o.gi)b.box(o.gi,q*.085,.2,.03,.13,.1,.1);if(o.fa)b.box(o.fa,q*.158,.08,0,.015,.36,.05);if(o.st)b.a('cyl',o.st,q*.085,.15,0,.08,.035,.08)}}
 J();b.a('cyl',c,0,L+.22,0,.165,.42,.115);b.a('sph',o.sp||c,0,L+.41,0,.172,.085,.12);
 if(o.v){b.a('cyl',o.v,0,L+.24,0,.178,.34,.128);b.a('cyl','#f4f6f8',0,L+.18,0,.182,.05,.132)}else if(o.st)b.a('cyl',o.st,0,L+.16,0,.172,.05,.122);
 if(o.tri)['#0a8a43','#fff','#d3202a'].forEach((q,i)=>b.a('box',q,-.05+i*.05,L+.24,.118,.05,.44,.03,0,0,-.62));
 const P=POSE[k]||[.08,.08,0],inn=P[2];
 [-1,1].forEach((q,i)=>{const a=P[i],sp=[q*.19,hy,0],ma=o.mi?o.mi[i]:[q*(.23-(i&&P[3]||inn)),hy-cos(a)*.33,sin(a)*.33];
  if(k==='cam')J(sp,[-q,0,0],2,0,.5);else if(k==='por')J();else if(k==='su')J(sp,[0,0,q],1,.62,.34);else if(k==='sal')J(sp,[0,0,1],1,.55,i?.36:.05);else if(k==='av')J(sp,[-1,0,q*.2],1,.27+i*.06,.17);
  else if(k==='tel')J(sp,[-1,0,0],i?1:3,i?.12:.14,i?.05:.7);else if(k==='giu')J(sp,[1,0,0],1,1.3,.05);else if(k==='ind')i?J(sp,[0,1,.1],1,.1,.42):J(sp,[-1,0,0],1,.09,.12);
  else if(k==='pia')J(sp,[1,0,0],1,.85,.07);else if(k==='sed')J(sp,[-1,0,0],3,.09+i*.03,.35);else if(k==='man')i?J(sp,[-1,0,0],3,.2,1.2):J(sp,[-1,0,0],1,.1,.05);else if(k==='gin')J(sp,[-1,0,0],1,.42,.2);
  else if(k==='naso')J(sp,[0,1,0],1,.16,.12);else if(k==='sca')J(sp,[-q,0,0],1,.35,.4);else if(k==='spa')J(sp,[-1,0,0],1,.4,.42);else i?J(sp,[-1,0,-.15],3,.075,1.15):J(sp,[-1,0,0],1,.1,.09);
  osso(b,o.br||c,sp,ma,.052);b.a('ico',o.gu||sk,ma[0],ma[1],ma[2],.057,.057,.057);if(i&&o.ma)o.ma(b,...ma);if(!i&&o.ms)o.ms(b,...ma);if(i&&k==='tel')b.box('#111',ma[0]-.02,ma[1]-.06,ma[2],.03,.15,.07)});
 const N=[0,L+.47,0];k==='pia'?J(N,[1,0,0],1,.3,.12):k==='giu'?J(N,[1,0,0],1,.5,.06):J(N,[0,1,0],1,.07,.5);
 b.a('cyl',sk,0,L+.47,0,.055,.1,.055);b.a('sph',sk,0,L+.63,.005,.135,.15,.135);
 for(const q of[-.05,.05])b.box('#1d1d22',q,L+.625,.127,.03,.036,.02);
 if(o.e){b.a('sph',o.e,0,L+.69,0,.165,.12,.165);b.a('cyl',o.e,0,L+.665,.02,.19,.025,.2)}
 else if(o.b){b.a('cyl',o.b,0,L+.755,-.01,.165,.07,.165);if(o.bf)b.a('cyl',o.bf,0,L+.725,-.01,.158,.035,.158);b.box('#111',0,L+.7,.15,.2,.02,.12)}
 else{const h=o.h||pick(CAP);b.a('sph',h,0,L+.69,-.025,.148,.115,.145);if(o.lu)b.a('sph',h,0,L+.58,-.08,.13,.17,.08);if(o.cu)b.box('#fff',0,L+.76,-.01,.24,.14,.24)}
 if(o.cf){b.a('cyl','#222',0,L+.65,0,.155,.03,.05);b.box('#222',.1,L+.56,.12,.03,.03,.1)}
 J();if(o.cas)b.box(o.cas,0,L+.12,.36,.4,.26,.26);if(o.z){b.a('box',o.z,0,L+.24,-.17,.24,.32,.14)}b.J=null;b.rigido=0;bb.out()}
const bestia=(bb,x,y,z,ry,s,c,k)=>{bb.in(x,y,z,ry,s);const b=bb.vivo();b.fase=(++nfig*.618)%1;b.rigido=1;const J=(p,a,t,v,m)=>b.J={p,a,t,v,m},H1=k==='cav'?1.05:.42,L=k==='cav'?.62:.36,W=k==='cav'?.26:.15;b.J=null;b.a('cap',c,0,H1,0,W,L*.42,W,PI/2);
 for(const q of[-1,1])for(const r of[-1,1]){J([q*W*.6,H1*.8,r*L*.62],[q*r,0,0],2,0,.5);b.a('cap',c,q*W*.6,H1*.45,r*L*.62,W*.26,H1*.2,W*.26);if(k==='cav')b.cyl('#2b2624',q*W*.6,0,r*L*.62,.085,.12)}
 J([0,H1+W*.3,L*.6],[1,0,0],1,.12,.2);b.a('cap',c,0,H1+L*.5,L*.95,W*.55,L*.24,W*.55,.7);b.a('cap',c,0,H1+L*.85,L*1.35,W*.5,L*.16,W*.45,1.9);for(const q of[-1,1]){b.a('con',c,q*W*.35,H1+L*1.12,L*1.15,W*.2,W*.7,W*.2);b.a('sph','#1d1d22',q*W*.42,H1+L*.95,L*1.35,.022,.026,.022)}if(k==='cav')b.a('box','#3a2a20',0,H1+L*.75,L*.78,.06,.62,.2,.7);
 J([0,H1+.05,-L*.95],[0,1,0],1,k==='cav'?.2:.9,.45);if(k==='cav')b.a('cap','#3a2a20',0,H1-.12,-L*1.15,.06,.16,.06,.25);else b.a('cap',c,0,H1+.12,-L*1.05,.04,.08,.04,-.8);b.J=null;b.rigido=0;bb.out()};
/* divisa rossa e blu del Gruppo di Genzano, dalle foto dei volontari */
const PCG={div:1,c:'#c4242b',sp:'#1c2b52',g:'#b5222a',gi:'#1c2b52',st:'#dfe3e8'},vol=(b,x,y,z,ry,k,o)=>persona(b,x,y,z,ry,Object.assign({k,e:R()<.6?'#ffffff':0,s:1.05},PCG,o));
/* vigili del fuoco, Misericordia (dalle foto della Confraternita), altri enti */
const VVF={div:1,c:'#2b2f38',g:'#2b2f38',v:'#e8e23a',e:'#d3202a',st:'#e8e23a',gu:'#33302c',h:'#222',pe:'#e0b48c'},MISE={div:1,c:'#1d9ad6',g:'#1d9ad6',v:'#e3ee3a',gi:'#1b2c4a',st:'#dfe3e8',pe:'#e0b48c',h:'#3a2a20'};
/* ogni mezzo tiene nota di ruote e ingombro [dietro, davanti, mezza larghezza]: li misura la prova dei mezzi in prova-citta.cjs */
const nota=(b,l,w,ing)=>(b.ru||(b.ru=[])).push({M:b.st.at(-1).toArray(),l,w,ing});
function ruote(b,l,w,r,ing){nota(b,l,w,ing);for(const x of l)for(const q of[-1,1]){b.a('cyl','#1b1c1f',x,r,q*w,r,.16,r,PI/2);b.a('cyl','#b9bec5',x,r,q*(w+.07),r*.5,.04,r*.5,PI/2)}}
function auto(b,x,y,z,ry,c){b.in(x,y,z,ry);b.box(c,0,.16,0,1.75,.36,.84);b.box(c,-.08,.5,0,1,.32,.74);b.box('#27323f',-.08,.53,0,1.03,.25,.66);b.box('#27323f',-.08,.53,0,.84,.25,.76);b.box(c,-.08,.77,0,.94,.05,.72);b.box('#fff6cf',.86,.3,.27,.05,.12,.18);b.box('#fff6cf',.86,.3,-.27,.05,.12,.18);b.box('#c22',-.86,.3,.27,.05,.12,.18);b.box('#c22',-.86,.3,-.27,.05,.12,.18);ruote(b,[-.53,.55],.38,.2,[-.88,.89,.46]);b.out()}
function furgone(b,c,fa,croce){b.box(c,-.2,.22,0,2.1,1.12,1);b.box(c,1.02,.22,0,.5,.58,.98);b.a('box',c,.92,.98,0,.44,.62,.94,0,0,-.5);b.a('box','#26313e',1.02,.99,0,.36,.44,.84,0,0,-.5);b.box('#26313e',.62,.8,0,.42,.36,1.02);b.box(fa,-.2,.52,0,2.12,.2,1.02);if(croce){b.box(croce,-.5,.82,.51,.36,.12,.03);b.box(croce,-.5,.7,.51,.12,.36,.03);b.box(croce,-.5,.82,-.51,.36,.12,.03);b.box(croce,-.5,.7,-.51,.12,.36,.03)}b.box('#2a6bff',.45,1.34,.24,.2,.13,.3);b.box('#2a6bff',.45,1.34,-.24,.2,.13,.3);b.box('#fff6cf',1.27,.45,.3,.04,.14,.2);b.box('#fff6cf',1.27,.45,-.3,.04,.14,.2);ruote(b,[-.75,.85],.46,.24,[-1.26,1.29,.56])}
function camion(b,c){b.box('#24272c',0,.3,0,3.3,.16,.9);b.box(c,1.25,.36,0,.9,1.1,1.08);b.box('#26313e',1.55,.88,0,.34,.42,.98);b.box('#26313e',1.3,.88,0,.5,.4,1.1);b.box('#fff6cf',1.71,.5,.34,.04,.14,.2);b.box('#fff6cf',1.71,.5,-.34,.04,.14,.2);b.box('#2a6bff',1.2,1.46,0,.18,.11,.76);ruote(b,[-1.05,-.55,1.15],.48,.27,[-1.66,1.74,.58])}

/* ---------- alberi ---------- */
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
const VIE=[...SENT,...NUOVE,[[44,-26],[50,-22],[57,-19.5],[76,-18],[98,-13]],[[0,10],[-4,16],[-2,24],[2,32],[2,41]],[[-31,37],[-28,41.6],[-23,43.6],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2]],[[13,-3],[8,-12],[8,-20],[0,-25.5]],[[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26]],[[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-21,19.5],[-23.3,25.2],[-29.1,28.8],[-31,37]]];
const CAMPI=[[17,14,5],[-8,27,5.5],[-24,-4,5.5],[17,24,3.5]];
const lib=(x,z,m=1.9)=>hypot(x,z)<60.5&&dl(x,z,FIUME)>3.6&&hypot((x+36)/1.15,z-10)>10.6&&VIE.every(v=>dl(x,z,v)>m)&&CAMPI.every(([a,b,r])=>hypot(x-a,z-b)>r)&&PIANI.every(([a,b,,r])=>hypot(x-a,z-b)>r+.6)&&LIB.every(P=>dl(x,z,P)>2.7)&&hypot(x-10,z-26)>5.5&&hypot(x-27,z-20)>4;

/* ---------- parti fisse ---------- */
const F=new B;F.stat=1;
const suolo=(x,z)=>H(x,z);
// borgo e chiesa
const MUN=[0,-3.2];
[[-7.2,1.5,.35,3,3,2],[-8,5.6,.15,2.8,2.6,2],[7.4,3.6,-.4,3,2.8,3],[8.2,-1,-.2,2.8,3,2],[-5.8,-9.6,.2,3.4,2.8,2],[3,-9.6,0,3.2,2.8,2],[-9.8,-4.6,.5,2.8,2.8,3]].forEach(([x,z,r,w,d,p])=>edificio(F,x,7,z,r,w,d,p));
F.in(-7.3,7,-2.2,.45);F.box('#efe0c2',0,-1,0,2.8,4,4.2);tetto(F,2.8,4.2,3,'#b2543a');F.box('#e6d3ae',0,-1,2.15,3,4.9,.24);F.a('tet','#e6d3ae',0,3.9,2.15,3.2,1,.3);F.box('#5a3825',0,0,2.26,.8,1.5,.12);F.a('cyl','#33506b',0,2.6,2.28,.42,.1,.42,PI/2);F.a('cyl','#f5ead6',0,2.6,2.26,.54,.08,.54,PI/2);
F.box('#efe0c2',-2,-1,-.9,1.25,7.6,1.25);F.box('#33302c',-2,5.2,-.9,.6,.9,1.3);F.box('#33302c',-2,5.2,-.9,1.3,.9,.6);F.box('#f5ead6',-2,6.5,-.9,1.5,.16,1.5);F.a('con','#b2543a',-2,7.35,-.9,1.05,1.5,1.05,0,.3);F.box('#d8b04a',-2,8.05,-.9,.05,.6,.05);F.box('#d8b04a',-2,8.35,-.9,.3,.05,.05);F.out();
// fontana, panchine, lampioni
F.cyl('#d9cdb8',0,7,5.4,1.35,.35);F.cyl('#5aa9d6',0,7.3,5.4,1.15,.08);F.cyl('#d9cdb8',0,7,5.4,.2,1.1);F.cyl('#d9cdb8',0,8,5.4,.55,.12);F.a('sph','#d9cdb8',0,8.3,5.4,.17,.22,.17);
const lamp=(x,z)=>{const y=suolo(x,z);F.cyl('#2d3b45',x,y,z,.05,1.9);F.a('sph','#fff3c4',x,y+2,z,.16,.18,.16);F.a('con','#2d3b45',x,y+2.2,z,.2,.12,.2)};
[[-2.9,6.7],[2.9,6.7],[-4,2],[4,2],[1.7,12.4],[-5.6,20],[.9,28],[4,35],[9.2,-2.3],[21.9,-3.4],[-4,38],[12.4,39.4]].forEach(a=>lamp(...a));
for(const[x,z,r]of[[-2.6,5.4,PI/2],[2.6,5.4,-PI/2],[-1.1,7.35,PI],[1.1,7.35,PI]]){F.in(x,7,z,r);F.box('#8a5a36',0,.26,0,1.1,.07,.36);F.box('#8a5a36',0,.42,-.17,1.1,.26,.06);F.box('#333',-.4,0,0,.07,.28,.3);F.box('#333',.4,0,0,.07,.28,.3);F.out()}
persona(F,-1.8,7,4.3,2,{});persona(F,2.2,7,3.4,-1,{lu:1});persona(F,1.7,7,3,1.6,{});vol(F,-2.6,7,.9,.3);vol(F,2.9,7,.8,-.4);
// case sparse
[[-5.2,36.5,.1,3,2.6,2],[-5.4,40,1.57,2.6,2.6,2],[9.2,37.2,-.1,3,2.8,2],[-17,22,.6,3,2.8,1],[13,28.6,.3,2.8,2.6,1],[-25,21.5,-.3,3,2.6,1],[35,-25.2,.3,2.8,2.6,2],[13.3,-21.6,.1,2.8,2.6,1],[-16,1,.4,3.2,2.8,1]].forEach(([x,z,r,w,d,p])=>edificio(F,x,min(suolo(x+w/2,z),suolo(x-w/2,z),suolo(x,z+d/2)),z,r,w,d,p));
// neve
[[-5,-30,.1,3.2,2.8,2],[4.4,-30.2,-.1,3.4,2.8,2],[0,-31.3,0,2.8,2.6,1]].forEach(([x,z,r,w,d,p])=>edificio(F,x,9,z,r,w,d,p,{neve:1}));
persona(F,-2.6,9,-28,.4,{c:'#c0392b',k:'spa',ma:(b,x,y,z)=>{b.a('cyl','#8a5a36',x-.1,y-.1,z+.1,.02,.9,.02,.8);b.a('box','#7d8790',x-.1,y-.42,z+.44,.3,.03,.26,.4)}});
F.a('sph','#fff',5.6,9.35,-27.7,.42,.42,.42);F.a('sph','#fff',5.6,9.95,-27.7,.3,.3,.3);F.a('con','#f08a24',5.6,9.98,-27.33,.05,.26,.05,PI/2);F.cyl('#222',5.6,10.2,-27.7,.22,.22);F.cyl('#222',5.6,10.2,-27.7,.32,.03);
// viadotto della ferrovia
{const zz=9;for(let x=20;x<=92;x+=1)F.box(x%2?'#c4a77d':'#b99a70',x,4.35,zz,1.01,.5,2);F.box('#9a8f80',56,4.85,zz,73,.14,1.7);for(const q of[-.4,.4])F.box('#5b5f66',56,5,zz+q,73,.08,.09);for(let x=20;x<92;x+=.7)F.box('#6b4c33',x,4.96,zz,.18,.06,1.3);
 for(const q of[-1,1])F.box('#d3bb92',56,4.85,zz+q,73,.3,.12);for(const x of[20.2,26,32,34,39.6,44.5,49.8,55,60.4,66,71.6,77.2,82.8,88.4]){F.box('#b99a70',x,-1,zz,.9,5.5,1.7);F.box('#d3bb92',x,3.9,zz,1.3,.45,1.9)}
 F.in(19,4.6,9,0);F.box('#e9c98f',-1.6,-2.5,0,3,4.6,2.6);F.in(-1.6,0,0);tetto(F,3,2.6,2.1,'#a3492f');F.out();finestra(F,-2.2,.7,1.3,0);finestra(F,-1,.7,1.3,0);F.out()}
// case lungo il fiume
edificio(F,25,2.5,13.4,.1,3.2,2.8,2,{piatto:1,m:'#f0dcb4'});edificio(F,24.6,2.5,4.4,-.1,3,2.8,2,{m:'#d98f6a'});edificio(F,33,2.5,2.6,0,2.6,2.4,2,{m:'#e9c98f'});edificio(F,33.6,min(2.5,H(33.6,19.5)),19.5,.2,2.6,2.4,2,{m:'#e8b9a0'});
persona(F,24.6,5.62,14,.6,{k:'su',c:'#c0392b'});persona(F,25.5,5.62,13.9,.9,{k:'su',c:'#f2b134',s:.72});persona(F,25.6,5.62,12.8,.8,{c:'#2e86ab',lu:1});
{F.in(27.2,2.5,14.2);F.cyl('#888',0,0,0,.05,1.9);F.a('con','#fff',0,2.2,0,.5,.8,.04,0,0,0);F.a('con','#d3202a',0,2.2,-.03,.62,.98,.04);F.out()}
// lago
{const y=suolo(-24.5,14);edificio(new B,-25.1,y,13.4,-.9,3,2.6,1,{m:'#f0dcb4'});for(let i=0;i<7;i++)F.box('#9b7350',-28.2-i*.42,2.6,6.2,.36,.1,1);for(const x of[-28.2,-29.5,-30.7])for(const q of[-.42,.42])F.cyl('#6b4c33',x,1,6.2+q,.06,1.8);
 for(let i=0;i<4;i++){const x=-28-i*1.3,z=17.8+i*.5,yy=suolo(x,z);F.cyl('#ddd',x,yy,z,.03,1.2);F.a('con',i%2?'#e4572e':'#2e86ab',x,yy+1.3,z,.62,.3,.62)}persona(new B,0,0,0,0,{c:'#f2b134'});persona(new B,0,0,0,0,{c:'#c0392b'})}
// allerta: stazione meteo
{F.in(-13,5.4,16);F.cyl('#d5d9dd',0,-.4,0,3,.46);F.cyl('#eef1f4',0,0,0,2.7,.1);F.box('#27333f',0,0,-.5,1.7,.3,1);F.box('#27333f',0,.3,-.5,1.5,5.1,.6);
 F.in(-2,.1,.5);F.cyl('#e8ecf0',0,0,0,.05,2.4);F.box('#e8ecf0',0,2.35,0,1,.05,.05);F.a('con','#c0392b',.55,2.38,0,.12,.4,.12,0,0,-PI/2);F.box('#fff',0,1.1,0,.46,.5,.46);for(let i=0;i<4;i++)F.box('#cfd6dc',0,1.15+i*.12,0,.54,.04,.54);F.out();
 F.in(2,.1,.4);F.cyl('#9aa3ab',0,0,0,.2,.7);F.cyl('#dfe5ea',0,.7,0,.24,.16);F.out();persona(F,1,.1,1.4,PI-.4,{c:'#2e86ab',k:'av'});persona(F,-.6,.1,1.6,.3,{c:'#c0392b',s:.75});F.out()}
// area di attesa
{F.in(27.2,3.7,31.4);F.cyl('#9aa3ab',0,0,0,.07,3);F.box('#fff',0,2.5,.06,2.1,1.5,.08);F.box('#0a8a43',0,2.57,.1,1.96,1.36,.06);for(const[x,s]of[[-.5,.9],[0,1.1],[.5,.9]]){F.a('sph','#fff',x,3.52*s+(1-s)*2.7,.15,.12,.12,.04);F.box('#fff',x,2.85,.14,.2,.5*s,.03)}for(const[x,z,r]of[[-.86,3.75,-.8],[.86,3.75,.8],[-.86,2.75,.8],[.86,2.75,-.8]])F.box('#fff',x,z-.1,.14,.22,.07,.03,0,0,r);F.out();
 F.in(24.5,3.7,32.6);F.box('#e8ecf0',0,.55,0,1.8,.07,.7);for(const x of[-.8,.8])F.box('#8b949c',x,0,0,.06,.56,.6);F.box('#fff',-.4,.62,0,.3,.03,.4);F.box('#fff',.2,.62,.1,.3,.03,.4);F.out();vol(F,24.1,3.7,32,0,'man');vol(F,25.1,3.7,32,0,'man');
 F.in(24.5,3.7,32.3);for(const x of[-1.4,1.4])for(const z of[-1,1.1])F.cyl('#cdd3d8',x,0,z,.04,2.1);F.a('con','#1f5fbf',0,2.5,.05,2.05,.9,1.6,0,PI/10);F.out();
 for(const[x,c]of[[17.3,'#d9d4c7'],[19.9,'#3b6ea5']])auto(F,x,3.7,29.8,PI/2,c);
 {const X=new B;[18.4,19.2,20.6,21.6,23,26,18].forEach(x=>persona(X,x,3.7,0,R(-.6,.6),{lu:R()<.5,s:R()<.25?.72:1}))}/* le persone dell'area di attesa sono più sotto; qui si conserva solo la sequenza casuale */}
// 112: incidente
const F112=new B;persona(F112,1.2,3.72,39.6,.25,{k:'tel',c:'#f2b134',s:1.15});persona(F112,5.4,3.72,37.3,-.4,{k:'giu',c:'#2e86ab'});persona(F112,6,3.72,37.5,-1,{lu:1,c:'#6a4c93'});

// alberi
{let n=0;for(let i=0;i<16000&&n<(leg?520:830);i++){const x=R(-61,61),z=R(-61,61);if(!lib(x,z))continue;const h=H(x,z),bosco=hypot(x+36,z+17)<14,lag=hypot(x+36,z-10)<17;
  if(h>17||hypot(x-26,z+28)<7.5&&abs(x-26)<4.6)continue;if(!bosco&&!lag&&fb(x*.12+3,z*.12)<-.02&&R()<.86)continue;
  const nv=h>9.8&&abs(x+4)<16&&z<-22;pianta1(nv?'neve':bosco?(R()<.7?'abete':'pino'):z<-20?'abete':pick(['foglia','foglia','pino','cipresso','foglia']),x,z,bosco?1.05:.95);n++}
 for(let i=0;i<9;i++){pianta1('cipresso',-6+cos(i*.7+2.4)*0-(i*.0),0,0);AL.cipresso.l.pop()}
 [[4.6,8.6],[-4.6,8.6],[6.4,6.6],[-6.6,8]].forEach(([x,z])=>pianta1('foglia',x,z,.75));for(let i=0;i<6;i++)pianta1('cipresso',-2.2+(i%2)*2.9-(i>3?1.5:0),14.5+i*1.9,.9);for(let i=0;i<5;i++)pianta1('pino',-28+i*0+R(-1,1),23+i*1.6,1);
 for(const[x,z]of[[-39.5,-9.5],[-31,-8.5],[-29.5,-12]])pianta1('secco',x,z,1.1)}
/* fascia nuova: boschi a macchie, con una sequenza casuale propria per non spostare il resto */
let sm=7;const R3=(a=1,b)=>{sm=(sm*16807)%2147483647;const u=sm/2147483647;return b===undefined?u*a:a+(b-a)*u};
{let n=0;for(let i=0;i<14000&&n<(leg?300:620);i++){const a=R3(TAU),q=R3(58,bordo(a)-1.6),x=cos(a)*q,z=sin(a)*q;if(q<60.5||dl(x,z,FIUME)<=3.6||VIE.some(v=>dl(x,z,v)<=(v===NUOVE[0]?5.2:2.3))||PIANI.some(([a,b,,r])=>hypot(x-a,z-b)<=r+.8)||LIB.some(P=>dl(x,z,P)<=2.9)||abs(z-9)<3&&x>38)continue;const h=H(x,z);if(h>12.5||fb(x*.1+9,z*.1)<-.03&&R3()<.88)continue;
  const k=z<-34?(R3()<.8?'abete':'pino'):['foglia','foglia','pino','cipresso','foglia'][floor(R3(5))];AL[k].l.push([x,h-.06,z,R3(.76,1.16),R3(TAU)]);n++}}
/* pendio della valanga: niente alberi lungo la discesa e dove lavorano i soccorritori */
const VAL=[[-5.6,-43.2],[-7.4,-37.6],[-10.4,-31.4]];for(const k in AL)AL[k].l=AL[k].l.filter(([x,,z])=>dl(x,z,VAL)>3.6&&dl(x,z,[[-10.4,-31.4],[-9.4,-25.4]])>2.4&&dl(x,z,[[15,-14.5],[36,-15.5]])>2.6&&dl(x,z,[[52.4,3],[52.4,14.4],[44.6,14.4],[44.6,5]])>1.9);
const OM=new T.Matrix4,CV=new T.Color;
for(const k in AL){const a=AL[k],m=new T.InstancedMesh(a.g,matA,max(1,a.l.length));m.count=a.l.length;m.name='alberi';a.l.forEach(([x,y,z,s,r],i)=>{OB.position.set(x,y,z);OB.rotation.set(0,r,0);OB.scale.setScalar(s);OB.updateMatrix();m.setMatrixAt(i,OB.matrix);m.setColorAt(i,CV.setHSL(.1+R(.08),.35,R(.72,1)))});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;a.m=m;S.add(m)}
// cespugli e sassi: si disegnano in luoghi.js, quando si sa dove passano i mezzi
const CESP=[];
for(let i=0;i<520;i++){const x=R(-60,60),z=R(-60,60);if(!lib(x,z,1.3)||H(x,z)>9)continue;/* mai a filo di strada */const qui=(...a)=>CESP.push([x,z,a]);R()<.6?qui('ico',pick(['#6f9a45','#5b8438','#86a852']),x,H(x,z)+.1,z,R(.2,.4),R(.16,.3),R(.2,.4),0,R(6),0,.3):qui('ico',pick(['#9a9184','#857d72']),x,H(x,z)+.03,z,R(.12,.34),R(.1,.24),R(.12,.3),0,R(6),0,.4)}
// staccionate vigna
for(let i=0;i<8;i++)for(let j=0;j<7;j++){const x=14.2+i*.8,z=11.6+j*.8;F.a('ico','#5f8a35',x,H(x,z)+.28,z,.2,.26,.34,0,i+j,0,.3)}
F.mesh();

/* ---------- acqua ---------- */
const acq=(c,o=.86)=>new T.MeshPhysicalMaterial({color:c,roughness:.12,metalness:0,transparent:true,opacity:o,clearcoat:.6,envMapIntensity:1.5});
function specchio(g,m,y,x=0,z=0){const o=new T.Mesh(g,m);o.rotation.x=-PI/2;o.position.set(x,y,z);o.receiveShadow=true;S.add(o);return o}
const lago=specchio(new T.PlaneGeometry(25,22,40,36),acq('#2f7fa8'),2.35,-36,10);
{const p=lago.geometry.attributes.position,ix=lago.geometry.index.array,k=[];for(let i=0;i<ix.length;i+=3){let ok=1;for(let j=0;j<3;j++)if(hypot(p.getX(ix[i+j])/1.15,p.getY(ix[i+j]))>10.4||hypot(p.getX(ix[i+j])-36,10-p.getY(ix[i+j]))>60)ok=0;ok&&k.push(ix[i],ix[i+1],ix[i+2])}lago.geometry.setIndex(k);lago.name='acqua'}
let fiume;{const p=[],ix=[],c=new T.CatmullRomCurve3(FIUME.map(([x,z])=>new T.Vector3(x,0,z))),n=100;for(let i=0;i<=n;i++){const a=c.getPoint(i/n),t=c.getTangent(i/n);for(let j=0;j<=6;j++){const q=(j/6-.5)*6.4*(i<4?i/4:1),x=a.x-t.z*q,z=a.z+t.x*q,r=hypot(x,z),rb=bordo(Math.atan2(z,x))+.15,l=r>rb?rb/r:1;p.push(x*l,0,z*l)}}for(let i=0;i<n;i++)for(let j=0;j<6;j++){const a=i*7+j,b=a+7;ix.push(a,b,a+1,b,b+1,a+1)}
 const b=p.length/3;p.push(30.5,0,9);for(let i=0;i<=48;i++){const t=i/48*TAU;p.push(30.5+cos(t)*10.4,0,9+sin(t)*11);if(i)ix.push(b,b+i+1,b+i)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();fiume=new T.Mesh(g,new T.MeshPhysicalMaterial({color:'#3d86a3',roughness:.14,transparent:true,opacity:.88,clearcoat:.5,side:T.DoubleSide,envMapIntensity:1.4}));fiume.receiveShadow=true;fiume.name='acqua';S.add(fiume)}

const onda=m=>{m.onBeforeCompile=s=>{s.uniforms.uT=uv.t;s.vertexShader='varying vec3 vMo;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMo=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader='varying vec3 vMo;uniform float uT;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec2 q=vMo.xz;vec2 w=vec2(cos(q.x*2.3+uT*1.3+sin(q.y*1.7))+.6*cos(q.x*5.1-q.y*3.+uT*2.),cos(q.y*2.7-uT*1.1+sin(q.x*1.9))+.6*cos(q.y*4.7+q.x*3.3+uT*1.7));normal=normalize(normal+(viewMatrix*vec4(w.x*.11,0.,w.y*.11,0.)).xyz);}`).replace('#include <color_fragment>',`#include <color_fragment>
 {vec2 q=vMo.xz;float f=sin(q.x*1.9+sin(q.y*2.1+uT*.7)*1.3)+sin(q.y*2.3+sin(q.x*1.6-uT*.6)*1.4);diffuseColor.rgb*=1.+.09*f;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.93,.95),smoothstep(1.62,1.95,f)*.45);}`)}};onda(lago.material);onda(fiume.material);
/* ---------- particelle ---------- */
const uS={value:1};
class Pt{constructor(n,add,nasci,muovi){this.n=n;this.v=Array.from({length:n},()=>({x:0,y:-99,z:0,s:0,a:0,r:1,g:1,b:1,l:0,fermaP:1}));this.nasci=nasci;this.muovi=muovi;const g=this.g=new T.BufferGeometry;this.P=new Float32Array(n*3);this.C=new Float32Array(n*4);this.D=new Float32Array(n);
 g.setAttribute('position',new T.BufferAttribute(this.P,3));g.setAttribute('col',new T.BufferAttribute(this.C,4));g.setAttribute('dim',new T.BufferAttribute(this.D,1));
 this.o=new T.Points(g,new T.ShaderMaterial({uniforms:{uS},transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,vertexShader:'attribute vec4 col;attribute float dim;varying vec4 v;uniform float uS;void main(){v=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=dim*uS/-m.z;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*v.a;if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);\n#include <colorspace_fragment>\n}'}));this.o.frustumCulled=false;S.add(this.o)}
 /* fermaP: particella ferma, non ancora nata: non si muove, altrimenti la posizione diventa NaN */
 step(dt,k){for(let i=0;i<this.n;i++){const p=this.v[i];p.l-=dt;if(p.l<=0){if(R()<k){p.fermaP=0;this.nasci(p,i)}else{p.fermaP=1;p.a=0;p.l=R(.3)}}else if(!p.fermaP)this.muovi(p,dt);this.P[i*3]=p.x;this.P[i*3+1]=p.y;this.P[i*3+2]=p.z;this.C.set([p.r,p.g,p.b,p.a],i*4);this.D[i]=p.s}for(const k in this.g.attributes)this.g.attributes[k].needsUpdate=true}}
let vento=1;
const FU=[[-36,-14],[-33.5,-13],[-34.6,-16],[-31.6,-14.6],[-37.6,-16.4]];
const fuoco=new Pt(tel?130:210,1,p=>{const f=pick(FU);p.x=f[0]+R(-1.1,1.1);p.z=f[1]+R(-1.1,1.1);p.y=H(p.x,p.z)+R(0,1.4);p.m=p.l=R(.5,1.1);p.s=R(1,2);p.r=1;p.g=R(.25,.5);p.b=.05;p.a=.8},(p,d)=>{p.y+=d*2.6;p.x+=d*vento*1.3;const k=p.l/p.m;p.s*=1-d*.9;p.a=.6*k;p.g=.12+.42*k});
const fumo=new Pt(tel?110:170,0,p=>{const f=pick(FU);p.x=f[0]+R(-1,1);p.z=f[1]+R(-1,1);p.y=H(p.x,p.z)+2.4;p.m=p.l=R(3,6);p.s=2;p.q=R(.7,1.3);const c=R(.16,.4);p.r=p.g=p.b=c;p.a=0},(p,d)=>{const k=1-p.l/p.m;p.y+=d*2.1*p.q;p.x+=d*vento*(1.2+k*3.2)*p.q;p.z+=d*R(-.4,.4);p.s=2+k*5;p.a=.42*ss(0,.12,k)*(1-k)});
const neve=new Pt(tel?380:650,0,p=>{p.x=R(-13,11);p.z=R(-39,-17);p.y=R(11,21);p.l=9;p.s=R(.13,.3);p.r=p.g=p.b=1;p.a=.95;p.f=R(6);p.w=R(1.1,2)},(p,d)=>{p.y-=d*p.w;p.x+=d*sin(p.f+=d)*.6;if(p.y<9)p.l=0});
const polv=new Pt(150,0,p=>{const z=Z[5].go>.05&&sel===Z[5]?0:1;if(z){p.x=26+R(-3,3);p.z=mix(-32,-20,cl(Z[4].q*2-1))+R(-1.5,1.5);p.y=H(p.x,p.z)+.5;p.a=Z[4].q>.52&&Z[4].q<.95?.24:0}else{p.x=17+R(-6,6);p.z=-6+R(-3,3);p.y=5.6+R(0,.4);p.a=.17}p.a0=p.a;p.m=p.l=R(1,2.2);p.s=R(1,2.4);p.r=.62;p.g=.5;p.b=.38},(p,d)=>{p.y+=d*.7;p.s+=d*1.2;p.a=p.a0*p.l/p.m});
const fumoA=new Pt(36,0,p=>{p.x=4.15;p.z=41.45;p.y=4.3;p.m=p.l=R(1.5,3);p.s=.5;p.r=p.g=p.b=.75;p.a=.4},(p,d)=>{const k=1-p.l/p.m;p.y+=d*1.1;p.x-=d*.25;/* via dai feriti */p.s=.5+k*1.6;p.a=.4*(1-k)});
fuoco.o.name='fuoco del bosco';
const PN=tel?420:700,pio=new T.LineSegments(new T.BufferGeometry,new T.LineBasicMaterial({color:'#d6e8f7',transparent:true,opacity:0}));{const a=new Float32Array(PN*6);for(let i=0;i<PN;i++){const x=R(-47,-21),z=R(-2,24),y=R(2,15);a.set([x,y,z,x+.28,y-.95,z],i*6)}pio.geometry.setAttribute('position',new T.BufferAttribute(a,3));pio.frustumCulled=false;S.add(pio)}

/* ---------- scene animate ---------- */
const nb=(p,f,m,u)=>{const b=new B;b.stat=p===S&&!u;f(b);return b.mesh(p,m,u)};
/* chi si muove guarda sempre dove va e fa i passi secondo la strada che percorre; ry è dove guarda da fermo */
const GIR=(a,b,k)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return a+d*k};
const viv=(f,p=S)=>{const u={V:{value:0},F:{value:0}},g=gr(0,-60,0,p);nb(g,f,mat,u);return{g,u,r:0,v:0}};
const va=(w,x,y,z,dt,ry)=>{const o=w.g.position,dx=x-o.x,dz=z-o.z,d=hypot(dx,dz),m=dt>0&&d>.0015&&d<1.2;o.set(x,y,z);w.v=dt>0?mix(w.v,m?1:0,min(1,dt*9)):0;if(m){w.u.F.value+=d*6.2;w.r=GIR(w.r,Math.atan2(dx,dz),min(1,dt*9))}else if(ry!==undefined)w.r=dt>0?GIR(w.r,ry,min(1,dt*6)):ry;w.u.V.value=w.v;w.g.rotation.y=w.r};
/* percorsi che si ripetono: [x, z, secondi di sosta, dove guarda, che cosa fa] */
const percorso=(P,v=.95)=>{let t=0;const L=P.map((a,i)=>{const b=P[(i+1)%P.length],o={a,b,t0:t,pa:a[2]||0,tm:max(.01,hypot(b[0]-a[0],b[1]-a[1])/v)};t+=o.pa+o.tm;return o});return{L,T:t}};
const dove=(G,t)=>{t%=G.T;for(const o of G.L){const k=t-o.t0;if(k<o.pa)return{x:o.a[0],z:o.a[1],s:o.a};if(k<o.pa+o.tm){const q=(k-o.pa)/o.tm;return{x:mix(o.a[0],o.b[0],q),z:mix(o.a[1],o.b[1],q)}}}return{x:G.L[0].a[0],z:G.L[0].a[1]}};
const ATT=[];const attore=(luogo,y,P,o,off=0,v,altre={})=>{const w=viv(b=>persona(b,0,0,0,0,Object.assign({k:'cam'},o)));w.g.name='persona a '+luogo;w.G=percorso(P,v);w.off=off;w.y=y;w.luogo=luogo;w.div=o.div;w.alt={};for(const k in altre){const g=gr(0,-60,0);g.name='persona a '+luogo;nb(g,b=>altre[k](b,Object.assign({},o)));w.alt[k]=g}ATT.push(w);return w};
const recita=(t,dt)=>{for(const w of ATT){if(sel&&sel.id!==w.luogo){/* chi è di un altro luogo resta fermo dov'è, ma non in mezzo a una strada: lì passano i soccorsi */if(w.per!==sel){w.per=sel;const p=w.g.position;if(superficie(p.x,p.z,.4)){w.g.visible=false;for(const k in w.alt)w.alt[k].visible=false}}continue}w.per=0;if(w.div&&PA.id===w.luogo&&PA.s<2){w.g.visible=false;for(const k in w.alt)w.alt[k].visible=false;continue}let d=dove(w.G,t+w.off-(w.rit||0));if(PA.s&&dt>0&&PA.f&&w.per===0){const p=w.g.position;if(superficie(d.x,d.z,.2)&&(!superficie(p.x,p.z,.2)||!w.g.visible)&&PA.f.some(f=>f.va&&hypot(f.g.position.x-d.x,f.g.position.z-d.z)<16)){/* aspetta sul bordo che il mezzo sia passato */w.rit=(w.rit||0)+dt;d={x:p.x,z:p.z,s:w.ds}}}if(w.luogo==='ricovero'&&dt>0){/* nel campo non si attraversa a ridosso del fuoristrada che passa */const p=w.g.position,[a,l]=daJeep(d.x,d.z),l0=daJeep(p.x,p.z)[1];if(l<1.1&&l0>.6&&l<l0&&a<1.7&&a>-1.4){w.rit=(w.rit||0)+dt;d={x:p.x,z:p.z,s:w.ds}}}w.ds=d.s;const y=typeof w.y==='function'?w.y(d.x,d.z):w.y,q=d.s&&d.s[4];va(w,d.x,y,d.z,dt,d.s&&d.s[3]);w.g.visible=!q;for(const k in w.alt){const g=w.alt[k];g.visible=q===k;if(g.visible){g.position.set(d.x,y,d.z);g.rotation.y=d.s[3]||0}}}};
/* lungo una linea spezzata: punto a una certa frazione della strada */
const lungo=(P,k)=>{let L=0;const l=P.slice(1).map((b,i)=>{const d=hypot(b[0]-P[i][0],b[1]-P[i][1]);L+=d;return d});let t=cl(k)*L;for(let i=0;i<l.length;i++){if(t<=l[i]||i===l.length-1)return[mix(P[i][0],P[i+1][0],l[i]?cl(t/l[i]):1),mix(P[i][1],P[i+1][1],l[i]?cl(t/l[i]):1)];t-=l[i]}};
/* superficie su cui corrono i mezzi: terreno disegnato, più la rampa del passaggio a livello */
const suoloM=(x,z)=>{const h=HM(x,z);return abs(x-XP)<1.16&&z>2.8&&z<15.2?max(h,rampaY(z)-.02):h};
/* appoggia le quattro ruote: altezza, beccheggio e rollio dal suolo sotto ogni ruota. r = dove guarda il muso */
const ruoteDi=g=>{if(!g.rw){g.traverse(o=>{if(!g.rw&&o.userData.ruote){const q=o.userData.ruote[0],l=q.l;g.rw=l.length>1?[l[0],l[l.length-1],q.w]:[l[0]-.8,l[0]+.8,q.w]}});g.rw=g.rw||[-.7,.7,.45];g.rotation.order='YXZ'}return g.rw};
const appoggia=(g,x,z,r)=>{const s=g.scale.x,[a,b,w]=ruoteDi(g).map(v=>v*s),c=cos(r),n=sin(r),h=(u,v)=>suoloM(x+c*u+n*v,z-n*u+c*v),A=h(a,-w),B=h(a,w),C1=h(b,-w),D1=h(b,w),d=(A+B)/2,f=(C1+D1)/2,p=Math.atan2(f-d,b-a);g.position.set(x,mix(d,f,-a/(b-a))+.03,z);g.rotation.set(-Math.atan2((B+D1-A-C1)/2,2*w),r,p);return g.position.y};
/* inversione di marcia: i mezzi girano in tondo e tornano in avanti, mai a retromarcia. d: 0 andata, 1 ritorno */
/* manovra vera sulla strada del 112: un breve tratto indietro, poi avanti in curva larga fino alla corsia opposta. Il muso segue sempre la strada percorsa */
const INDIETRO=1.3,CURVA=.95,manovra=(g,x,z,d,ind=INDIETRO,f=.3)=>{const a=PI*cl((d-f)/(1-f)),k=cl(d/f);appoggia(g,x-ind*k*k*(3-2*k)+CURVA*sin(a),z+CURVA*(1-cos(a)),-a)};
/* inversione in due tempi, dentro la strada già percorsa: indietro in curva per un quarto di giro, avanti in curva per l'altro quarto, poi dritto fino al punto di partenza.
   d: 0 andata, 1 ritorno, 2 di nuovo pronto */
const giroT=(g,x,z,ry,d,q,RT=.86)=>{const n=floor(d),k=cl((d-n)/.72),a=PI*k,s=cl((d-n-.72)/.28),R0=ry+PI*n;/* la curva sta sempre dalla stessa parte della strada */if(n%2)q=-q;let f=0,l=0;if(d>n){f=a<=PI/2?-RT*sin(a):-RT*(2-sin(a))+2*RT*s*s*(3-2*s);l=a<=PI/2?-RT*(1-cos(a)):-RT*(1+cos(a))}l*=q;appoggia(g,x+cos(R0)*f-sin(R0)*l,z-sin(R0)*f-cos(R0)*l,R0+q*(d>n?a:0))};
/* getto d'acqua da a a b, con l'arco alto h */
const GETTI={};const getto=(a,b,h,n,sp=.35,gr0=.26)=>{const w=new Pt(tel?n*.65|0:n,0,p=>{p.m=p.l=R(.75,1);p.u=R(-1,1);p.w=R(-1,1);p.h=R(-1,1);p.x=a[0];p.y=a[1];p.z=a[2];p.r=.8;p.g=.93;p.b=1;p.s=gr0;p.a=.85},p=>{const k=1-p.l/p.m;p.x=mix(a[0],b[0],k)+p.u*sp*k;p.z=mix(a[2],b[2],k)+p.w*sp*k;p.y=mix(a[1],b[1],k)+h*4*k*(1-k)+p.h*sp*.6*k;p.s=gr0*(1+k*2.6);p.a=.85*(1-k*.75)});w.a=a;w.b=b;const l=luogoDi(a[0],a[2]);if(l)(GETTI[l]||(GETTI[l]=[])).push(w.o);return w};
const tubo=(P,c='#e3d6b0',r=.05)=>{const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(a=>new T.Vector3(...a))),40,r,6),new T.MeshStandardMaterial({color:c,roughness:.8}));m.castShadow=true;m.name='tubo';S.add(m);const l=luogoDi(P[0][0],P[0][2]);if(l)(PRES[l]||(PRES[l]=[])).push(m);return m};
const lancia=(b,x,y,z)=>{b.a('cyl','#33302c',x,y,z+.12,.035,.42,.035,PI/2-.2);b.a('cyl','#d3202a',x,y+.05,z+.34,.045,.08,.045,PI/2-.2)};
/* ---------- mezzi con le livree vere (dalle foto dei mezzi) ---------- */
const FIA={},FNT='"Titillium Web",Arial,sans-serif';
const fianco=(k,w,h,f)=>FIA[k]||(FIA[k]=(()=>{const c=document.createElement('canvas'),u=200;c.width=w*u;c.height=h*u;const g=c.getContext('2d');g.scale(u,u);f(g,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.MeshStandardMaterial({map:t,roughness:.45,transparent:true,polygonOffset:true,polygonOffsetFactor:-2});m.w=w;m.h=h;m.t=t;return m})());
const pann=(p,m,x,y,z,ry=0)=>{const o=new T.Mesh(new T.PlaneGeometry(m.w,m.h),m);o.position.set(x,y,z);o.rotation.y=ry;o.receiveShadow=true;p.add(o);return o};
const testo=(g,t,x,y,s,c,w,al='center')=>{g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.font=`700 ${s}px ${FNT}`;const m=g.measureText(t).width;if(w&&m>w)g.font=`700 ${s*w/m}px ${FNT}`;g.fillText(t,x,y)};
const stella=(g,x,y,r,c)=>{g.fillStyle=c;for(let i=0;i<3;i++){g.save();g.translate(x,y);g.rotate(i*PI/3);g.fillRect(-r*.3,-r,r*.6,r*2);g.restore()}};
const matBlu=new T.MeshBasicMaterial({color:'#2a6bff',toneMapped:false});
const blu=(p,x,y,z,w=.2,d=.7)=>{const m=new T.Mesh(G.box,matBlu);m.position.set(x,y,z);m.scale.set(w,.13,d);p.add(m)};
/* rev = fiancata sinistra, con il muso a sinistra */
const ambFia=rev=>fianco('amb'+rev,1.6,1.1,(g,w,h)=>{const X=x=>rev?w-x:x,B=(c,x0,y,x1,h)=>{g.fillStyle=c;g.fillRect(min(X(x0),X(x1)),y,abs(x1-x0),h)},P=(c,a)=>{g.fillStyle=c;g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(X(x),y):g.moveTo(X(x),y));g.fill()};
 B('#fbfbf6',0,0,w,.55);B('#f5e98e',0,.55,w,.55);B('#1b2733',.42,.2,w,.34);P('#f5e34a',[[.1,.55],[.3,.55],[.52,0],[.32,0]]);P('#35a8dc',[[.02,.55],[.1,.55],[.32,0],[.24,0]]);P('#35a8dc',[[.3,.55],[.38,.55],[.6,0],[.52,0]]);B('#ee5a24',0,.55,w,.13);
 P('#35a8dc',[[.08,.98],[.15,.98],[.25,.72],[.18,.72]]);P('#35a8dc',[[.24,.98],[.31,.98],[.41,.72],[.34,.72]]);stella(g,X(1.08),.37,.12,'#35a8dc');testo(g,'UNITÀ MOBILE DI SOCCORSO',X(1.08),.1,.1,'#1b84bd',.98);testo(g,'MISERICORDIA',X(.98),.78,.17,'#1179b5',1.06);testo(g,'ARICCIA',X(.98),.95,.17,'#1179b5',.8);B('#3a3f46',0,1.05,w,.05)});
const ambulanza=(p,aperta=false,cri=0)=>{const A1=cri?'#f7f8fa':'#f5e98e',A2=cri?'#d3202a':'#ee5a24';nb(p,b=>{if(!aperta){furgone(b,'#f5e98e','#ee5a24');b.box('#fbfbf6',-.2,.94,0,2.11,.41,1.01)}else{ /* Modello dedicato al caricamento: vano realmente aperto, pavimento, fiancate e sportelli. */
 b.box(A1,-.2,.22,0,2.1,.18,1);b.box('#fbfbf6',-.2,1.24,0,2.11,.12,1.01);for(const q of[-1,1]){b.box(A1,-.2,.40,q*.46,2.1,.84,.08);b.box(A2,-.2,.52,q*.507,2.12,.2,.04)}b.box('#fbfbf6',.81,.39,0,.09,.92,.9);b.box('#8b949c',-.3,.4,0,1.85,.04,.68);b.box(A1,1.02,.22,0,.5,.58,.98);b.a('box',A1,.92,.98,0,.44,.62,.94,0,0,-.5);b.a('box','#26313e',1.02,.99,0,.36,.44,.84,0,0,-.5);b.box('#26313e',.62,.8,0,.42,.36,1.02);ruote(b,[-.75,.85],.46,.24,[-1.72,1.29,.56]);for(const q of[-1,1])b.box('#fff6cf',1.27,.45,q*.3,.04,.14,.2)}b.box('#fbfbf6',-1.1,1.34,0,.3,.14,.9);b.box('#3a3f46',1.2,.2,0,.2,.2,1.02)});if(cri){const m=fianco('fcri',1.7,.34,(g,w,h)=>testo(g,'CROCE ROSSA',w/2,h/2,.24,'#d3202a',w*.94));for(const q of[1,-1])pann(p,m,-.36,1.02,.532*q,q>0?0:PI)}else{pann(p,ambFia(0),-.46,.8,.532);pann(p,ambFia(1),-.46,.8,-.532,PI)}blu(p,.45,1.42,0,.24,.86);
 if(aperta)p.ante=[1,-1].map(q=>{const g=gr(-1.25,0,q*.5,p);nb(g,b=>{b.box(A1,-.23,.39,0,.46,.91,.08);b.box('#26313e',-.23,.88,q*.05,.36,.25,.04)});return g});else pann(p,fianco('ambd',.96,1,(g,w)=>{g.fillStyle='#f5e98e';g.fillRect(0,0,w,1);g.fillStyle='#1b2733';g.fillRect(.08,.1,.36,.32);g.fillRect(.52,.1,.36,.32);g.fillStyle='#ee5a24';g.fillRect(0,.5,w,.12);testo(g,'MISERICORDIA',.48,.75,.14,'#1179b5',.86);testo(g,'ARICCIA',.48,.9,.12,'#1179b5',.6)}),-1.262,.8,0,-PI/2);return p};
const logo=new Image,LG=[];logo.onload=()=>LG.forEach(([m,g,x,y,r])=>{g.drawImage(logo,x-r,y-r,r*2,r*2);m.t.needsUpdate=true});
const conLogo=(k,w,h,f,x,y,r)=>FIA[k]||(()=>{let q;const m=fianco(k,w,h,(g,w,h)=>{q=g;f(g,w,h)});LG.push([m,q,x,y,r]);return m})();
/* camion con cassone: vigili del fuoco oppure Mercedes Atego del Gruppo di Genzano */
const camFia=(k,rev)=>{const X=x=>rev?2-x:x;return(k==='pc'?conLogo:fianco)(k+rev,2,1,g=>{const B=(c,x0,y,x1,h)=>{g.fillStyle=c;g.fillRect(min(X(x0),X(x1)),y,abs(x1-x0),h)};B('#c4242b',0,0,2,1);
  if(k==='pc'){B('#c9ced3',1.5,.2,1.92,.62);for(let i=0;i<9;i++)B('#a9b0b7',1.5,.24+i*.066,1.92,.02);B('#a81d24',.06,.3,1.42,.03);B('#a81d24',.06,.5,1.42,.03);testo(g,'PROTEZIONE CIVILE',X(.98),.12,.17,'#fff',1.84);testo(g,'CITTÀ DI GENZANO DI ROMA',X(.9),.68,.12,'#fff',1.02);B('#fff',0,.9,2,.05);B('#ffd21f',0,.95,2,.05)}
  else{B('#e8ecf0',0,.36,2,.26);testo(g,'VIGILI DEL FUOCO',X(1),.5,.23,'#c4242b',1.86);B('#c9ced3',.08,.68,.9,.24);B('#c9ced3',1.05,.68,1.9,.24);B('#ffd21f',0,.95,2,.05)}},X(.2),.68,.15)};
const cassone=(p,k)=>{nb(p,b=>{camion(b,'#c4242b');b.box('#c4242b',-.5,.46,0,2,1,1.04);b.box('#c9ced3',-.5,1.46,.42,2,.08,.06);b.box('#c9ced3',-.5,1.46,-.42,2,.08,.06);b.box('#e8ecf0',1.72,.33,0,.06,.16,1.04);if(k==='vf')b.box('#c9ced3',-.4,1.5,0,2.3,.08,.4);else b.a('cyl','#222',-1.2,1.55,0,.16,.4,.16,PI/2)});
 pann(p,camFia(k,0),-.5,.97,.527);pann(p,camFia(k,1),-.5,.97,-.527,PI);blu(p,1.2,1.53,0,.2,.8);
 if(k==='pc')for(const q of[1,-1])pann(p,conLogo('porta',.4,.4,()=>{},.2,.2,.19),1.02,.68,.548*q,q>0?0:PI);return p};
/* Land Rover Defender verde del Gruppo, con il modulo antincendio */
const defender=p=>{nb(p,b=>{const v='#2c4d38';b.box(v,0,.3,0,2.1,.42,.92);b.box(v,-.02,.72,0,1,.36,.88);b.box('#26313e',-.02,.76,0,1.03,.26,.78);b.box('#26313e',-.02,.76,0,.84,.26,.9);b.box('#f0ead8',-.02,1.08,0,1.06,.06,.92);b.box('#1b1c1f',1.07,.26,0,.08,.16,.94);b.box('#5b646b',1.055,.42,0,.03,.24,.5);for(const q of[-1,1]){b.box('#fff6cf',1.055,.46,q*.35,.04,.15,.15);b.box('#c22',-1.055,.42,q*.38,.03,.16,.1);b.a('cyl','#22372a',-.55,.95,q*.42,.02,.5,.02);b.a('cyl','#22372a',-1,.95,q*.42,.02,.5,.02);b.box('#22372a',-.78,1.18,q*.42,.5,.04,.04)}
  b.box('#b5222a',-.66,.72,0,.26,.34,.66);b.a('cyl','#1b1c1f',-.92,.9,0,.17,.5,.17,PI/2);b.a('cyl','#777',-.92,.9,0,.05,.56,.05,PI/2);ruote(b,[-.68,.68],.42,.26,[-1.08,1.1,.5])});
 for(const q of[1,-1]){pann(p,fianco('def',1.9,.36,(g,w)=>{testo(g,'PROTEZIONE CIVILE',w/2,.13,.2,'#fff',1.3);testo(g,'GENZANO DI ROMA',w/2,.29,.1,'#fff',1)}),0,.55,.466*q,q>0?0:PI)}
 const c=pann(p,conLogo('cofano',.46,.46,()=>{},.23,.23,.21),.78,.727,0);c.rotation.set(-PI/2,0,PI/2);blu(p,.3,1.18,.28,.12,.12);blu(p,.3,1.18,-.28,.12,.12);return p};
/* Mercedes Actros bianco: autobotte per l'acqua potabile */
const actros=p=>{nb(p,b=>{camion(b,'#eef1f4');b.box('#2f9a57',1.22,1.44,0,.86,.07,1.1);b.box('#8b949c',1.72,.32,0,.06,.24,1.04);b.a('cyl','#f4f6f8',-.6,1.05,0,.52,2.2,.52,0,0,PI/2);for(const x of[-1.4,.2])b.a('cyl','#2b6fd1',x,1.05,0,.53,.07,.53,0,0,PI/2);b.box('#777',-1.75,.5,0,.1,.3,.1)});
 for(const q of[1,-1]){pann(p,fianco('act',1.5,.4,(g,w)=>{testo(g,'PROTEZIONE CIVILE',w/2,.13,.19,'#12407f',1.44);testo(g,'ACQUA POTABILE',w/2,.31,.13,'#1d9ad6',1)}),-.6,1.08,.535*q,q>0?0:PI);pann(p,conLogo('porta',.4,.4,()=>{},.2,.2,.19),1.02,.68,.548*q,q>0?0:PI)}blu(p,1.2,1.56,0,.2,.8);return p};
const FISSI=[];const posa=(f,x,y,z,ry,s=1)=>{const g=gr(x,y,z);FISSI.push(g);g.rotation.y=ry;g.scale.setScalar(s);g.mezzo=1;const l=luogoDi(x,z);if(l)(PRES[l]||(PRES[l]=[])).push(g);f(g);if(abs(y-HM(x,z))<.4)appoggia(g,x,z,ry);return g};
// 1 allerta
const LUCI=['#00b84a','#ffe500','#ff7a00','#f0001c'];let livello=1;
const luci=LUCI.map((c,i)=>{const m=new T.Mesh(new T.CylinderGeometry(.5,.5,.16,28),new T.MeshBasicMaterial({color:c,toneMapped:false,fog:false}));m.rotation.x=PI/2;m.position.set(-13,10.2-i*1.22,15.86);S.add(m);return m});
// 2 casa e zaino
const interno=(b,w,d,h,mu,pav,arr)=>{/* il pavimento sta un dito sopra il basamento: alla stessa quota sfarfalla */b.box(pav,0,-.12,0,w,.135,d);b.box(mu,0,0,-d/2+.06,w,h,.12);for(const q of[-1,1])b.box(mu,q*(w/2-.06),0,0,.12,h,d);stanza(b,w,d,h);b.dentro=1;/* chi è disegnato con la stanza ci abita */arr(b);b.dentro=0};
nb(S,b=>{b.in(3.4,4.6,18.6,.12);b.box('#b9aa92',0,-1,0,5,1,3.6);interno(b,5,3.6,1.7,'#f3e2c0','#b98a5b',b=>{b.box('#fff',-1.8,0,-1.4,1,.75,.6);b.box('#c9ced3',-.9,0,-1.4,.7,1.3,.6);b.box('#8a5a36',.6,.62,-.2,1.3,.08,.8);for(const x of[.05,1.15])for(const z of[-.5,.1])b.box('#8a5a36',x,0,z,.07,.62,.07);persona(b,.6,0,-.95,0,{c:'#2e86ab',k:'av'});persona(b,1.6,0,.1,-1.3,{c:'#6a4c93',lu:1,k:'av'});persona(b,-.3,0,.3,.9,{c:'#f2b134',s:.7});b.box('#fff',.5,.7,-.15,.5,.02,.35);b.box('#5a3825',2.38,0,.9,.1,1.3,.7);b.box('#33506b',-1.4,.8,-1.7,.7,.6,.05)});
 b.in(0,1.82,0);interno(b,5,3.6,1.6,'#e7c9b0','#a87848',b=>{b.box('#eae6dc',-1.5,0,-.8,1.2,.4,1.9);b.box('#3b6ea5',-1.5,.4,-.5,1.24,.08,1.3);b.box('#fff',-1.5,.4,-1.45,.8,.14,.35);b.box('#8a5a36',1.6,0,-1.45,1,1.35,.5);b.box('#33506b',.3,.6,-1.7,.8,.7,.05);b.box('#c0392b',.7,.01,.3,1.4,.02,1)});b.in(0,1.6,-.4);tetto(b,5,3.6,0,'#b2543a');b.out();b.out();b.out()});
const zai=gr(9.9,4.45,22.6);zai.scale.setScalar(1.5);
nb(zai,b=>{b.a('cap','#e8590c',0,.55,0,.42,.24,.3);b.box('#e8590c',0,.02,0,.8,.62,.52);b.box('#c44a00',0,.1,.27,.6,.42,.14);b.box('#ffe08a',0,.36,.35,.5,.05,.02);for(const q of[-1,1])b.box('#5b2a0c',q*.22,.1,-.29,.1,.8,.06);b.cyl('#d8d2c0',0,-.06,0,1,.06)});
const KIT=[['Acqua',b=>{b.cyl('#6fc3ee',0,0,0,.12,.5);b.cyl('#1f6fb2',0,.5,0,.06,.1)}],['Torcia',b=>{b.cyl('#333',0,0,0,.08,.4);b.cyl('#f2b134',0,.4,0,.13,.14)}],['Radio a pile',b=>{b.box('#b5322a',0,0,0,.5,.32,.16);b.a('cyl','#222',-.12,.16,.09,.1,.03,.1,PI/2);b.cyl('#ddd',.2,.3,0,.012,.4)}],['Pronto soccorso',b=>{b.box('#fff',0,0,0,.5,.36,.2);b.box('#0a8a43',0,.15,.11,.24,.07,.02);b.box('#0a8a43',0,.065,.11,.07,.24,.02)}],['Medicine',b=>{b.cyl('#f08a24',0,0,0,.12,.3);b.cyl('#fff',0,.3,0,.13,.09)}],['Documenti',b=>{b.box('#1d4f91',0,0,0,.38,.5,.05);b.box('#e9d9a0',0,.18,.03,.2,.14,.01)}],['Cibo',b=>{b.cyl('#c9ced3',0,0,0,.16,.3);b.cyl('#3b8f5a',0,.05,0,.163,.2)}]].map(([n,f],i)=>{const g=gr(0,.5,0,zai);nb(g,f);const e=document.createElement('b');e.textContent=n;e.hidden=true;$('targhe').append(e);return{g,e,i}});
{const o={c:'#c0392b',g:'#34435e',pe:'#d9a07a',h:'#3a2a20'},y=(x,z)=>max(H(x,z),0);attore('casa',y,[[6.6,20.2,2,-2.6],[8.3,23.3,3,PI/2-.2,'gin'],[7.2,22.4]],{...o,k:'por',cas:'#6fc3ee'},0,1,{gin:b=>persona(b,0,0,0,0,{...o,k:'gin'})});attore('casa',y,[[6.9,20.9,1.5,-2.6],[11.6,24.2,3.5,-2.4,'gin'],[9.6,24.6],[7.4,22.8]],{c:'#f2b134',g:'#33698f',pe:'#d9a07a',h:'#3a2a20',s:.72,k:'por',cas:'#c9ced3'},3,1,{gin:b=>persona(b,0,0,0,0,{c:'#f2b134',g:'#33698f',pe:'#d9a07a',h:'#3a2a20',s:.72,k:'gin'})})}
// 3 nuvola, fulmine, barca
const nub=gr(-34,14.5,10),matN=new T.MeshStandardMaterial({color:'#5f6b7a',roughness:1,transparent:true,opacity:0});
for(let i=0;i<26;i++){const m=new T.Mesh(G.sph,matN);m.position.set(R(-9,9),R(-.8,1.6),R(-7,7));m.scale.set(R(2,4),R(1.2,2.1),R(2,3.4));nub.add(m)}
const ful=new T.Mesh((()=>{const b=new B;let x=0,y=0;for(let i=0;i<7;i++){const nx=x+R(-1.1,1.1),ny=y-1.65,l=hypot(nx-x,ny-y);b.a('box','#fff',(x+nx)/2,(y+ny)/2,0,.16,l+.1,.16,0,0,-Math.atan2(nx-x,y-ny)*-1);x=nx;y=ny}return b.geo()})(),new T.MeshBasicMaterial({color:'#fdfbe6'}));ful.position.set(-38,14,8);S.add(ful);
const barca=gr(-37,2.35,12.5);nb(barca,b=>{b.a('sph','#f4f1ea',0,.12,0,1.1,.36,.4);b.box('#a4703f',0,.36,0,1.5,.05,.5);b.cyl('#c9ab7b',0,.3,0,.04,2.4);b.a('tet','#fff',.42,.65,0,.8,1.8,.03)});
const LAG=[[-28.6,17,-25.7,14.6,0,{c:'#f2b134',lu:1}],[-29.4,17.6,-26.2,15.1,.05,{c:'#c0392b',s:.75}],[-30.6,18.4,-26.5,14.3,.02,{c:'#2e86ab'}],[-31.8,18.8,-26.9,15.6,.1,{c:'#3b8f5a',lu:1}]].map(([a,b,c,d,k,o])=>({...viv(q=>persona(q,0,0,0,0,{k:'cam',...o})),a,b,c,d,k}));
/* casa in riva al lago: si entra dalla porta e si resta dentro, visibili dalla finestra. lagT: secondi passati dal ritorno del sereno; si esce solo dopo l'attesa dei 30 minuti */
let rifugioLAG=0,lagT=0,lagTuono=false;const LAGATT=11;
// 4 auto nel sottopasso
const galle=gr(29,1.62,9.6);galle.name='auto alluvionata';nb(galle,b=>auto(b,0,0,0,PI/2-.1,'#2f7ac0'));
const gommone=gr(0,-60,0);nb(gommone,b=>{for(const q of[-1,1])b.a('cap','#e8590c',0,.16,q*.42,.16,.52,.16,0,0,PI/2);b.a('cap','#e8590c',.85,.2,0,.16,.18,.16,PI/2);b.box('#33302c',-.05,.06,0,1.7,.08,.7);b.box('#22272d',-1.05,.1,0,.2,.5,.26);persona(b,.45,.14,0,PI/2,{...VVF,k:'sal',v:'#ff7a1a'});persona(b,-.6,.14,.05,PI/2,{...VVF,k:'man',v:'#ff7a1a'})});
const cG=new T.CatmullRomCurve3([[45.5,24],[41,18.5],[36.6,15],[31.5,14.9],[28.4,15.4],[27.6,12.6],[29.8,11.6],[34,12.6],[38.2,15.6],[42.5,20.5]].map(([x,z])=>new T.Vector3(x,0,z)),true);
const allAuto=gr(0,0,0,galle);nb(allAuto,b=>persona(b,0,.52,0,0,{k:'sed',c:'#f2b134',g:'#34435e',s:.85}));
let gomT=0,gomE=0;const allPax=gr(0,.15,-.1,gommone);nb(allPax,b=>persona(b,0,0,0,PI/2,{k:'sed',c:'#f2b134',v:'#ff7a1a',g:'#34435e',s:.85}));allPax.visible=false;
const allPaxPass=gr(0,-60,0);nb(allPaxPass,b=>persona(b,0,0,0,0,{k:'su',c:'#f2b134',v:'#ff7a1a',g:'#34435e',s:.85}));allPaxPass.visible=false;
const allPaxTerra=viv(b=>persona(b,0,0,0,0,{k:'cam',c:'#f2b134',v:'#ff7a1a',g:'#34435e',s:.85})),allSocTerra=viv(b=>persona(b,0,0,0,0,{...VVF,k:'cam',v:'#ff7a1a'}));
/* idrovora carrellata, dalle foto del mezzo vero: rimorchio basso bianco a un asse con le sponde, timone a V con ruotino, motore e pompa bianchi a vista, palo con il faro, bocche metalliche, scritta della Regione Lazio. Davanti = +x (timone) */
const rm01=gr(0,-60,0),PIAZID=[15.9,-2.2],TRAINO=3.12;nb(rm01,b=>{nota(b,[-.15],.71,[-1.16,1.05,.8]);const w='#f1f3f4',m='#b9c0c6',n='#2b2624';b.box(w,-.1,.42,0,2.1,.08,1.2);for(const q of[-1,1]){b.box(w,-.1,.5,q*.58,2.1,.26,.05);b.box(w,-.1+q*1.03,.5,0,.05,.26,1.2);b.a('cyl',n,-.15,.29,q*.71,.29,.17,.29,PI/2);b.a('cyl','#dfe3e8',-.15,.29,q*.8,.17,.025,.17,PI/2);b.box(w,-.15,.6,q*.72,.72,.05,.24);b.a('box',m,1.33,.43,q*.24,.86,.07,.07,0,q*.52);b.box('#c22',-1.15,.46,q*.48,.03,.12,.14)}
 b.box(m,1.72,.4,0,.24,.1,.12);b.a('cyl',n,1.42,.14,.16,.14,.07,.14,PI/2);b.cyl(m,1.42,.16,.12,.03,.4);
 /* motore a vista */b.box(w,.32,.5,0,.72,.42,.5);b.box('#9aa3ab',.36,.92,0,.46,.12,.34);for(let k=0;k<4;k++)b.box('#cfd5da',.12+k*.14,.62,.27,.05,.24,.06);b.a('cyl','#8b949c',.72,.72,0,.2,.08,.2,0,0,PI/2);b.cyl('#6b747b',.5,.95,-.16,.045,.42);
 /* pompa e bocche */b.a('cyl',w,-.3,.8,0,.31,.34,.31,0,0,PI/2);b.a('cyl',m,-.56,.8,0,.17,.24,.17,0,0,PI/2);b.a('cyl',m,-.68,.8,0,.21,.05,.21,0,0,PI/2);b.cyl(m,-.3,1.02,.0,.13,.3);b.cyl(m,-.3,1.28,0,.18,.05);
 /* palo con faro */b.cyl(m,.62,.5,.4,.03,1.55);b.box('#33302c',.62,2,.4,.12,.2,.34);b.box('#fff6cf',.55,2.02,.4,.03,.15,.28)});
rm01.visible=false;let allPre=0,allTempo=0;
const cassaPoi=[],treno=gr(44,5.05,9);treno.name='treno';
/* carrozze con i finestrini veri: dentro si vedono i passeggeri */
nb(treno,b=>{for(let i=0;i<3;i++){b.in(i*3.1,0,0);b.box('#2b2f36',0,.08,0,2.7,.12,.8);b.box('#8b949c',0,.18,0,2.95,.04,1.02);for(const q of[-1,1]){b.box('#e8ecf0',0,.2,q*.5,2.95,.48,.05);b.box('#1c4f9c',0,.3,q*.515,2.97,.22,.05);b.box('#e8ecf0',0,1.12,q*.5,2.95,.18,.05);for(let k=0;k<=4;k++)b.box('#e8ecf0',-1.45+k*.725,.6,q*.5,.07,.6,.05)}for(const q of[-1,1])b.box('#e8ecf0',q*1.46,.2,0,.05,1.05,1);b.box('#c9ced3',0,1.27,0,2.97,.1,1.09);
 for(const q of[-.95,0,.95])for(const e of[-1,1]){b.a('cyl','#1b1c1f',q,.06,e*.36,.13,.06,.13,PI/2)}
 for(let k=0;k<4;k++)if((i*4+k)%5!==4)persona(b,-1.08+k*.725,.2,.12-(k%2)*.3,(k%2?.4:-.5),{s:.7,k:(i+k)%4===1?'tel':'',lu:k%2,c:PERS[(i*3+k)%PERS.length],pe:PELLE[(i+k)%4],h:CAP[(i*2+k)%5]});b.out()}
 for(const x of[-1.5,7.7])for(const q of[-.3,.3])b.box('#fff6cf',x,.4,q,.04,.12,.18);b.box('#26313e',-1.495,.72,0,.03,.4,.8);b.box('#26313e',7.695,.72,0,.03,.4,.8)});
/* ===== treno e binari: passaggio a livello, marciapiede della stazione, albero caduto, locomotore di soccorso ===== */
const XP=52.4,rampaY=z=>z<3||z>15?3.76:z<7.6?mix(3.76,5.18,(z-3)/4.6):z>10.4?mix(5.18,3.76,(z-10.4)/4.6):5.18;
nb(S,b=>{b.in(XP,0,0);b.box('#5a5f68',0,5.08,9,2.3,.1,2.84);for(const q of[-.4,.4])b.box('#9aa3ab',0,5.17,9+q,2.3,.03,.09);for(const s of[-1,1]){b.a('box','#5a5f68',0,4.42,9+s*3.7,2.3,.1,4.86,s*.3);for(let i=0;i<10;i++){const d=1.55+i*.46;b.box('#b99a70',0,3,9+s*d,2.2,max(.1,rampaY(9+s*(d+.24))-3.1),.48)}for(const q of[-1,1])b.a('box','#e8ecf0',q*1.05,4.49,9+s*3.7,.07,.02,4.8,s*.3);b.box('#5a5f68',0,3.68,9+s*6.3,2.3,.07,1);b.a('box','#fff',0,rampaY(9+s*1.95)+.06,9+s*1.95,2.1,.02,.12,s*.3)}
 for(const s of[-1,1]){const z=9+s*1.62;b.cyl('#e8ecf0',s*1.35,4.3,z,.05,2.5);for(const a of[.6,-.6])b.a('box','#fff',s*1.35,6.75,z+s*.06,.1,.62,.03,0,0,a);for(const a of[.6,-.6])b.a('box','#d3202a',s*1.35,6.75,z+s*.075,.1,.2,.02,0,0,a);b.box('#1b1c1f',s*1.35,6.05,z+s*.03,.36,.42,.08);b.box('#f2d21f',s*1.35-.0,5.45,z+s*.05,.42,.34,.03);b.box('#1b1c1f',s*1.35,5.53,z+s*.07,.3,.05,.01);b.box('#1b1c1f',s*1.35,5.64,z+s*.07,.3,.05,.01);b.box('#8b949c',s*1.2,4.7,z,.24,.75,.24)}b.out();
 /* marciapiede della stazione con la linea gialla */
 b.box('#cfc4b0',25.2,4.35,10.95,5.4,.66,1.75);b.box('#f2d21f',25.2,5.01,10.3,5.4,.02,.12);for(const x of[23,27.4])b.box('#b99a70',x,1.5,11,.6,2.9,1.2);for(const x of[23.4,26.9])b.cyl('#2d3b45',x,5,11.6,.05,1.7);b.box('#1746a2',25.15,6.45,11.6,3.7,.42,.06);b.box('#8a5a36',27.2,5.25,11.35,.9,.06,.35);for(const q of[-.35,.35])b.box('#333',27.2+q,5,11.35,.05,.25,.3);
 /* scaletta di servizio */for(let i=0;i<7;i++)b.box('#8b949c',46.7,3.75+i*.18,12.4-i*.3,.9,.05,.28);b.a('cyl','#c9ced3',47.12,4.9,11.5,.025,2.3,.025,-.98)});
cassaPoi.push(()=>cassa('STAZIONE',3.5,.36,25.15,6.67,11.64,0,'#1746a2'));
const lucePL=new T.MeshBasicMaterial({color:'#5a0008',toneMapped:false});for(const s of[-1,1]){const m=new T.Mesh(G.sph,lucePL);m.position.set(XP+s*1.35,6.27,9+s*1.7);m.scale.setScalar(.12);S.add(m)}
const astaG=s=>{const g=gr(XP+s*1.2,5.35,9+s*1.62);nb(g,b=>{for(let i=0;i<7;i++)b.box(i%2?'#fff':'#d3202a',-s*(.2+i*.34),-.04,0,.34,.08,.06)});return g},aste=[astaG(-1),astaG(1)];
const autoA=gr(0,-60,0),autoB=gr(0,-60,0);nb(autoA,b=>{auto(b,0,0,0,0,'#2f9e57');persona(b,.05,.2,-.18,PI/2,{s:.53,k:'sed',c:'#f2b134',pe:PELLE[0],h:CAP[0]})});nb(autoB,b=>auto(b,0,0,0,0,'#e8e6df'));for(const a of[autoA,autoB])a.rotation.order='YXZ';
const guida=viv(b=>persona(b,0,0,0,0,{k:'cam',c:'#f2b134',pe:PELLE[0],h:CAP[0]})),guidaT=gr(0,-60,0);nb(guidaT,b=>persona(b,0,0,0,0,{k:'tel',c:'#f2b134',pe:PELLE[0],h:CAP[0]}));
const RFI={c:'#ff7a1a',g:'#ff7a1a',st:'#f4f6f8',e:'#ffffff',pe:'#e0b48c',h:'#222'};
const locom=gr(0,-60,0);nb(locom,b=>{b.box('#2b2f36',0,.08,0,2.5,.16,.8);b.box('#e8a317',0,.24,0,2.6,.62,.98);b.box('#b5222a',0,.34,0,2.62,.14,1);b.box('#e8a317',-.4,.86,0,1.1,.5,.96);b.box('#26313e',-.4,.92,0,1.13,.3,.8);b.box('#26313e',-.4,.92,0,.85,.3,.99);b.box('#c9ced3',-.4,1.36,0,1.2,.06,1);for(const q of[-.8,0,.8])for(const e of[-1,1])b.a('cyl','#1b1c1f',q,.1,e*.38,.17,.06,.17,PI/2);b.box('#444',1.4,.24,0,.3,.1,.14);persona(b,-.4,.35,0,PI/2,{...RFI,s:.72,k:'man'})});
const locomot=[locom];
/* passeggeri che scendono in stazione e volontari che li accolgono */
const PAS=[[24.1,23.4],[24.4,24.2],[25,25.7],[25.6,26.4],[26.9,25],[27.1,27]].map(([a,c],i)=>({...viv(b=>persona(b,0,0,0,0,{k:'cam',lu:i%2,s:i===3?.72:1,c:PERS[i%PERS.length],pe:PELLE[i%4],h:CAP[(i+1)%5]})),a,c,z:10.75+(i%2)*.5,i}));
const accog=gr(0,0,0);nb(accog,b=>{persona(b,22.9,5.02,11.3,1.3,{...PCG,k:'man',ma:(b,x,y,z)=>b.cyl('#6fc3ee',x,y-.03,z+.05,.04,.18)});persona(b,26.9,5.02,11.55,-2.2,{...PCG,k:'av',lu:1});b.box('#c0563b',26.75,5.62,11.25,.4,.08,.3);b.box('#2f7ac0',22.7,5.02,11.65,.5,.35,.3)});
/* albero caduto e squadra che lo taglia */
const alb=gr(44.6,3.7,11.9),cima=gr(0,2.35,0,alb);nb(alb,b=>{b.cyl('#6b4a30',0,0,0,.17,2.4)});nb(cima,b=>{b.cyl('#6b4a30',0,0,0,.14,1.5);[[0,1.7,0,.95,'#4c7631'],[.55,1.35,.1,.65,'#5c8a3a'],[-.5,1.4,-.1,.65,'#547f35'],[0,2.3,0,.65,'#6b9a43']].forEach(([x,y,z,q,c])=>b.a('ico',c,x,y,z,q,q*.85,q,0,x*7,0,.3))});
const segaT=(b,x,y,z)=>{b.box('#e8590c',x-.1,y-.06,z+.08,.16,.18,.26);b.box('#c9ced3',x-.1,y,z+.42,.03,.09,.5)};
const TAG=[[[47.4,14],[46.7,12.6],[46.7,10.6],[45.5,9.5]],[[48,14.4],[46.7,12.6],[46.7,10.6],[43.6,9.45]],[[48.6,14.2],[46.7,12.6],[46.7,10.5],[46.5,9.3]]].map((P,i)=>{const o=i===2?RFI:VVF,w=viv(b=>persona(b,0,0,0,0,{...o,k:'cam'})),l=gr(0,-60,0);nb(l,b=>persona(b,0,0,0,0,{...o,k:i===2?'sal':'spa',ma:i<2?segaT:0}));return{w,l,P,i}});
const segat=new Pt(40,0,p=>{const e=TAG[R()<.5?0:1].l.position;p.x=e.x+(44.6-e.x)*.5;p.y=e.y+.5;p.z=e.z;p.vx=R(-1,1);p.vz=R(-1,1);p.vy=R(.5,1.6);p.m=p.l=R(.4,.8);p.s=.13;p.r=.93;p.g=.8;p.b=.55;p.a=.95},(p,d)=>{p.vy-=d*6;p.x+=p.vx*d;p.y+=p.vy*d;p.z+=p.vz*d});
const TR={n:0,q:0},TRT=[['Il treno si ferma per un guasto.','I passeggeri restano a bordo. Il personale spiega che cosa succede: nessuno scende sui binari.','Arriva un locomotore di soccorso e aggancia il treno.','Il treno viene portato in stazione, piano piano.','In stazione i volontari danno acqua e coperte a chi ha aspettato.'],
 ['Un’auto entra sui binari, ma davanti c’è la fila e non riesce a uscire.','Suona la campanella, luce rossa: le sbarre si chiudono davanti e dietro.','Che cosa fare? Avanti, abbattendo la sbarra! Così l’auto esce dai binari.','In questo esempio la sbarra rotta fa scattare i segnali e il treno si ferma prima. Non succede sempre: bisogna avvisare subito.','Ora il conducente è al sicuro e avvisa. I tecnici riparano la sbarra. Poi il treno riparte.'],
 ['Il temporale fa cadere un albero sui binari.','Il treno viene avvisato e si ferma prima dell’ostacolo.','Arrivano i vigili del fuoco e i tecnici della ferrovia. Il gestore ha fermato i treni e messo in sicurezza la linea elettrica: solo ora possono lavorare.','Tagliano l’albero con le motoseghe e liberano i binari.','Linea libera: il treno riparte piano.']];
const DUR=[24,26,24],QS=[[.14,.32,.5,.74],[.2,.36,.52,.74],[.14,.32,.48,.76]],SCT=[[{x:33,y:5.4,z:10,r:21,t:.05,p:1.03}],[{x:49.6,y:5.1,z:10,r:14.5,t:.42,p:.98}],[{x:42.8,y:5.2,z:9.8,r:13.5,t:.72,p:.9}]];let faseT=-1;
const strada=(g,z,d)=>{const a=rampaY(z-.54),b=rampaY(z+.54);g.position.set(XP,max((a+b)/2,rampaY(z)-.1)+.02,z);g.rotation.set(0,-PI/2,Math.atan2(b-a,1.08))};autoA.name='auto sui binari';autoB.name='auto in coda';aste.forEach(a=>a.name='sbarra del passaggio a livello');
/* sbarre del passaggio a livello: giù quando un treno è vicino; i mezzi aspettano (partenze in luoghi.js) */
let sbarre=0;
function ferrovia(t,dt){const v=sel&&sel.id==='treno',n=v?TR.n:0;if(!v){TR.n=TR.q=0;faseT=-1}else if(n)TR.q=calmo?1:cl(TR.q+dt/DUR[n-1]);const q=TR.q,e=x=>{x=cl(x);return x*x*(3-2*x)};
 let x=v?38:mix(22,40,.5+.5*sin(t*.12)),L=-1;if(!v)x=lineaAlluvione(dt,x);else SEGT.visible=false;/* il segnale appartiene al racconto dell'alluvione: qui il treno è fermo per emergenza e un verde direbbe il contrario */
 /* 1. guasto e soccorso */
 const s1=n===1;if(s1){x=q<.5?mix(54,36,1-(1-cl(q/.14))**2):mix(36,24.9,e((q-.52)/.2));L=q<.32?20.6:q<.5?mix(20.6,33.05,e((q-.32)/.17)):x-2.95}
 locom.visible=s1&&q>.3||!v;locom.position.set(s1?L:20.9,5.05,9);locom.visible=s1&&q>.3;accog.visible=s1;for(const w of PAS){const k=cl((q-.76-w.i*.015)/.13);va(w,mix(w.a,w.c,k),5.02,mix(9.9,w.z,k),dt,w.i%2?-.4:.5);w.g.visible=s1&&q>.76+w.i*.015}
 /* 2. passaggio a livello */
 const s2=n===2;{const giu=s2?e((q-.2)/.1):e(sbarre),rotta=s2&&q>.455&&q<.84;aste[0].rotation.z=mix(-1.4,0,giu);aste[1].rotation.z=mix(1.4,0,giu);if(rotta){const k=cl((q-.455)/.04);aste[1].rotation.order='YXZ';aste[1].rotation.set(0,k*1.4,k*.44);aste[1].position.set(XP+1.2,5.35-k*.12,10.62)}else{aste[1].position.set(XP+1.2,5.35,10.62);aste[1].rotation.x=aste[1].rotation.y=0}
  lucePL.color.set((s2&&q>.17||sbarre>.05)&&(calmo||sin(t*7)>-.3)?'#ff1030':'#5a0008');autoA.visible=s2;autoB.visible=s2;
  if(s2){const z=q<.4?mix(1.2,9.05,e(q/.15)):mix(9.05,13.7,e((q-.42)/.12)),m=cl((q-.56)/.08);strada(autoA,z);if(m>0){const[a,c]=lungo([[XP,13.7],[52.3,14.8],[51.8,15.7],[50.9,16.3],[49.4,16.4]],e(m));appoggia(autoA,a,c,mix(-PI/2,-PI,ss(.15,.75,e(m))))}
   const zb=q<.3?mix(4.6,12.1,e((q+.06)/.13)):12.1,mb=cl((q-.3)/.13);strada(autoB,zb);if(mb>0){const[a,c]=lungo([[XP,12.1],[XP,13.9],[52.6,15],[53.2,15.9],[54.2,16.4],[56.4,16.5]],e(mb));if(c<13.9)strada(autoB,c);else appoggia(autoB,a,c,mix(-PI/2,0,ss(13.9,16.4,c)))}
   x=q<.52?mix(12,20,cl(q/.52)):mix(20,41.2,1-(1-cl((q-.52)/.18))**2)+4.6*cl((q-.87)/.13)**2;if(q<.5)x=-60}
  const g=cl((q-.68)/.06),gx=mix(49,49.6,g),gz=mix(15.5,12.7,g);va(guida,gx,3.78,gz,dt,.6);guida.g.visible=s2&&q>.68&&g<1;guidaT.visible=s2&&g>=1;guidaT.position.set(49.6,3.78,12.7);guidaT.rotation.y=.7}
 for(const w of RIP){const k=cl((q-.71)/.08),[a,c]=lungo(w.P,k);va(w.w,a,max(3.78,rampaY(c)),c,dt,w.r);w.w.g.visible=s2&&k>0&&k<1;w.l.visible=s2&&k>=1;w.l.position.set(a,rampaY(c),c);w.l.rotation.y=w.r}
 /* 3. albero */
 const s3=n===3,ca=s3?e((q-.03)/.08):0,via=s3?e((q-.7)/.07):0;alb.rotation.x=-ca*.93+(s3&&q<.05||!s3?sin(t*2.1)*.02:0);cima.position.set(0,mix(2.35,4.3,via)+sin(via*PI)*.5,mix(0,-2.7,via));cima.rotation.x=-.66*ca+via*.1;cima.rotation.z=via*.5;alb.visible=true;
 if(s3)x=q<.8?mix(17,34.4,1-(1-cl((q-.1)/.2))**2):mix(34.4,43.5,((q-.8)/.2)**2);if(s3&&q<.1)x=-60;
 for(const w of TAG){const k=cl((q-.34-[.015,0,.03][w.i])/.12),b=cl((q-.77-[0,.024,.012][w.i])/.1),K=b>0?1-b*[.88,.6,.78][w.i]:k,[a,c]=lungo(w.P,K),y=c>12.5?3.76:c<10.7?5.05:mix(5.05,3.76,(c-10.7)/1.8);va(w.w,a,y,c,dt);const f=k>=1&&b<=0;w.w.g.visible=s3&&k>0&&!f;w.l.visible=s3&&f;w.l.position.set(a,y,c);w.l.rotation.y=w.i===2?-1.9:w.i?PI/2+.3:-PI/2-.3}
 segat.o.visible=s3;if(s3)segat.step(dt,q>.48&&q<.7?1:0);
 treno.position.x=x;treno.visible=x>-30;{const vic=!s2&&treno.visible&&x+7.7>48.5&&x-1.5<56.5;sbarre=s2?0:calmo||!dt?(vic?1:0):cl(sbarre+(vic?1:-1)*dt*1.4)}
 if(v&&n){const Q=QS[n-1],f=Q.filter(a=>q>=a).length;if(f!==faseT){faseT=f;const p=$('faseV');if(p)p.textContent=TRT[n-1][f];if(regiaLibera()){const o=n===1&&f===4?{x:25.2,y:5.5,z:10.7,r:9.5,t:1.1,p:.92}:n===1&&f===3?{x:29,y:5.5,z:10,r:16,t:.1,p:1.02}:SCT[n-1][0];Object.assign(D,o);D.r=o.r*quanto(sel)}}}}
const RIP=[[[56.4,12.9],[53.6,12.6],[53.5,11.4]],[[57,13.2],[54.2,13],[54.1,11.5]]].map((P,i)=>{const w=viv(b=>persona(b,0,0,0,0,{...RFI,k:'por',cas:i?0:'#d3202a'})),l=gr(0,-60,0);nb(l,b=>persona(b,0,0,0,0,{...RFI,k:'gin',lu:i}));return{w,l,P,r:PI+.3}});
// 5 frana
const fr=[];for(let i=0;i<46;i++){const b=new B,s=R(.35,1.05);b.a('ico',pick(['#7b5637','#8f6a45','#6b4a2f','#94836d']),0,0,0,s,s*.75,s,R(3),R(3),0,.5);const m=b.mesh();m.name='masso';fr.push({m,x:26+R(-3,3),z0:R(-34,-28.5),z1:R(-23,-17.6),k:R(.0,.35),r:R(3,9)})}
const pali=gr(29.8,H(29.8,-22.5),-22.5);nb(pali,b=>{b.cyl('#7a5a3c',0,-.3,0,.09,3.4);b.box('#7a5a3c',0,2.7,0,1.3,.1,.1)});
/* chi è vicino alla frana scappa di lato, fuori dal percorso dei detriti */
const FRA=[[30.4,-18.6,36.4,-18.9,0,{c:'#c0392b'}],[31,-19.5,37.2,-19.8,.05,{c:'#f2b134',s:.75}],[28.6,-16.6,36.2,-17.5,.02,{c:'#33698f',lu:1}],[22.4,-17,13.9,-17.4,.0,{c:'#2e86ab'}],[21.6,-16.2,12.4,-16.1,.06,{c:'#6a4c93',lu:1}]].map(([a,b,c,d,k,o])=>({...viv(q=>persona(q,0,0,0,0,{k:'cam',...o})),a,b,c,d,k}));
// 6 terremoto
const sism=[];[[11.6,-11,.25,3,3,3,{m:'#e2a878'}],[22.4,-10.6,-.25,3,3,3,{m:'#e9c98f'}],[23.4,-5.8,-.5,2.6,2.6,2,{m:'#f0dcb4'}]].forEach(([x,z,r,w,d,p,o])=>{const g=gr(x,5.6,z);nb(g,b=>edificio(b,0,0,0,r,w,d,p,o));sism.push(g)});
{const g=gr(17,5.6,-11);sism.push(g);nb(g,b=>{b.box('#b9aa92',0,-1,0,5.2,1,3.6);for(let f=0;f<3;f++){b.in(0,f*1.75,0);interno(b,5.2,3.6,1.63,['#f3e2c0','#dcd3e6','#d6e3d2'][f],'#b98a5b',b=>{if(!f){b.box('#8a5a36',0,.78,.4,1.9,.12,1.2);for(const x of[-.85,.85])for(const z of[-.08,.88])b.box('#6d4526',x,0,z,.13,.78,.13);b.box('#7d5433',2.1,0,-1.3,.7,1.4,.5);b.box('#fff',-2,0,-1.35,.8,.8,.5)}else if(f==1){b.box('#eae6dc',-1.4,0,-.7,1.4,.4,2);b.box('#c0563b',-1.4,.4,-.4,1.44,.08,1.4);b.box('#7d5433',1.5,0,-1.4,1.3,1.35,.4);for(let i=0;i<5;i++)b.box(PERS[i],1.05+i*.22,.75,-1.2,.14,.4,.16)}else{b.box('#3b6ea5',0,0,-1.1,2,.45,.8);b.box('#3b6ea5',0,.45,-1.42,2,.45,.2);b.box('#222',1.9,.6,-1.68,1,.6,.06)}});b.out()}b.in(0,5.25,-.2);tetto(b,5.2,3.6,0,'#a3492f');b.out()})}
/* crepe del terremoto: nessuna sotto o davanti all'ambulanza ferma in piazza */
const crepe=nb(S,b=>{for(let i=0;i<4;i++){let x=13+i*2.4,z=-6.4+R(2);for(let j=0;j<6;j++){const a=R(-.7,.7)+i,l=R(.5,.9),mx=x+cos(a)*l/2,mz=z+sin(a)*l/2;if(hypot(mx-13.4,mz+2.5)>3.2)b.box('#2b2624',mx,5.6,mz,l,.035,.09,-a);x+=cos(a)*l;z+=sin(a)*l}}});
const TER=[[17.7,-4.6,{c:'#2e86ab'}],[19.9,-4.4,{c:'#f2b134',s:.72}],[16.9,-3.6,{c:'#6a4c93',lu:1}],[20.4,-3.4,{c:'#3b8f5a'}]].map(([x,z,o],i)=>{const c={pe:PELLE[i%4],h:CAP[i],g:'#34435e',...o},g=gr(x,5.62,z);nb(g,b=>persona(b,0,0,0,i*1.4,{...c,k:'giu'}));return{g,w:viv(b=>persona(b,0,0,0,0,{...c,k:'cam'})),x,z,i}});
/* Famiglia sotto al tavolo, poi raggiunge un'area aperta quando la scossa cessa. */
let sismaHaTremato=false,sismaUscita=0;
const sismaFam=[{x:16.62,z:-10.5,o:{k:'giu',c:'#c0392b',s:.86}},{x:17.4,z:-10.55,o:{k:'giu',c:'#2e86ab',s:.72}}].map((p,i)=>{const a=gr(p.x,5.61,p.z),w=viv(b=>persona(b,0,0,0,0,{...p.o,k:'cam'}));nb(a,b=>persona(b,0,0,0,i?.4:-.4,p.o));return{...p,a,w,i}});
const sismaIngv=[{x:21.5,z:-2.0,o:{div:1,c:'#1f5fbf',g:'#34435e',v:'#e8e23a',st:'#dfe3e8'}},{x:22.3,z:-2.1,o:{div:1,c:'#1f5fbf',g:'#34435e',v:'#e8e23a',st:'#dfe3e8',lu:1}}].map((p,i)=>({...p,w:viv(b=>persona(b,0,0,0,0,{...p.o,k:'por',cas:'#22272d'})),f:gr(0,-60,0),i}));
sismaIngv.forEach((p,i)=>nb(p.f,b=>persona(b,0,0,0,0,{...p.o,k:i?'man':'gin'})));
const stazSisma=gr(20.3,H(20.3,-.8),-.8);nb(stazSisma,b=>{b.box('#8b949c',0,0,0,.58,.12,.58);b.box('#22272d',0,.12,0,.38,.28,.35);b.box('#f2b134',.45,0,0,.35,.3,.28);b.cyl('#22272d',.45,.3,.02,.025,.75);b.box('#8b949c',-.55,.42,0,.56,.05,.38);b.box('#26313e',-.55,.45,-.18,.56,.35,.05);b.box('#7ec8f0',-.55,.47,-.15,.49,.25,.02);b.box('#30343b',-.55,.02,0,.05,.4,.05)});
stazSisma.visible=false;let ingvTempo=0;
const tego=[];for(let i=0;i<14;i++){const b=new B;b.box('#b2543a',0,0,0,.34,.09,.24);const m=b.mesh();tego.push({m,x:R(12.5,21.5),z:R(-8.8,-7.6),y:R(9,11),d:R(1.5),k:0})}
// 7 elicottero
const eli=gr(0,0,0);eli.name='elicottero';nb(eli,b=>{b.a('sph','#f2c230',0,0,0,1,.62,.6);b.a('sph','#26313e',.5,.08,0,.6,.45,.5);b.a('cyl','#d3202a',-1.5,.12,0,.12,2,.12,0,0,PI/2);b.box('#d3202a',-2.4,.1,0,.4,.7,.07);for(const q of[-.4,.4]){b.box('#444',0,-.85,q,1.6,.05,.05);b.cyl('#444',.3,-.85,q,.03,.5);b.cyl('#444',-.3,-.85,q,.03,.5)}b.cyl('#444',0,.55,0,.06,.3)});
const pala=gr(0,.88,0,eli);nb(pala,b=>{b.box('#333',0,0,0,4.8,.03,.16);b.box('#333',0,0,0,.16,.03,4.8)});
/* benna appesa al cavo: si riempie solo pescando nella vasca */const sec=gr(0,-4.6,0,eli);sec.name='benna';nb(sec,b=>{b.cyl('#ff7a1a',0,0,0,.42,.56);b.cyl('#c9540a',0,.5,0,.45,.07);b.cyl('#333',0,.56,0,.018,3.5);for(const q of[-1,1])b.a('cyl','#333',q*.2,.78,0,.012,.55,.012,0,0,q*.72)});const secA=new T.Mesh(G.cyl,new T.MeshStandardMaterial({color:'#4a9ed0',roughness:.15}));secA.scale.set(.38,.02,.38);secA.position.y=.565;secA.visible=false;sec.add(secA);
const acquaE=new Pt(70,0,p=>{p.x=eli.position.x+R(-.3,.3);p.y=eli.position.y-4.6;p.z=eli.position.z+R(-.3,.3);p.l=1.1;p.s=R(.4,.9);p.r=.75;p.g=.9;p.b=1;p.a=.6},(p,d)=>{p.y-=d*7;p.s+=d;p.a-=d*.4});
posa(g=>cassone(g,'pc'),-17.6,H(-17.6,-5.6)+.04,-5.6,2.2);posa(defender,-22.6,H(-22.6,-9.2)+.05,-9.2,-.39);posa(g=>cassone(g,'vf'),-21.4,H(-21.4,-13.4)+.04,-13.4,-.25);
/* getti delle due squadre: Vigili del fuoco dal loro mezzo, volontari antincendio dal modulo sul fuoristrada (squadraBosco in luoghi.js) */
const acqB=getto([-26.95,H(-26.6,-11)+.95,-11.2],[-32.4,H(-32.4,-13.6)+1.1,-13.6],1.5,110,.7),acqVVF=getto([-26.75,H(-26.4,-14.4)+.95,-14.5],[-31.6,H(-31.6,-15.2)+.8,-15.2],1.3,90,.5,.24);
let boscoT=0;

// 8 spazzaneve
const spz=gr(-8.5,9.05,-25.4);cassone(spz,'pc');nb(spz,b=>{b.a('tet','#ff7a1a',-.75,2.05,0,1.7,-.55,1.1);b.box('#eef4fb',-.75,2,0,1.5,.1,.86);b.box('#ff7a1a',-1.68,.5,0,.24,.9,.4);b.a('box','#ff7a1a',2.15,.42,0,.12,.72,2.1,0,.32,-.15);b.box('#444',1.9,.3,0,.4,.12,.4)});
const disco=gr(-1.86,.42,0,spz);nb(disco,b=>{b.cyl('#c9ced3',0,0,0,.3,.05);for(let i=0;i<4;i++)b.box('#8b949c',cos(i*PI/2)*.15,.05,sin(i*PI/2)*.15,.26,.06,.03,-i*PI/2)});
/* sale: esce a ventaglio dal disco, cade sulla strada e ci resta qualche secondo */
const sale=new Pt(tel?260:420,0,p=>{V.set(-1.9,.5,0).applyMatrix4(spz.matrixWorld);p.x=V.x;p.y=V.y;p.z=V.z;const a=spz.rotation.y+PI+R(-1.15,1.15),v=R(1.6,4.4);p.vx=cos(a)*v;p.vz=-sin(a)*v;p.vy=R(.6,1.9);p.m=p.l=R(3,5);p.s=R(.13,.22);const c=R(.86,1);p.r=c;p.g=c*.97;p.b=c*.9;p.a=1},(p,d)=>{if(p.y>9.1){p.vy-=d*7;p.x+=p.vx*d;p.z+=p.vz*d;p.y=max(9.1,p.y+p.vy*d)}p.a=min(1,p.l*1.2)*(p.x>-7.8&&p.x<7.8?1:0)});
const stra=new T.Mesh(new T.PlaneGeometry(15.6,2.6),new T.MeshStandardMaterial({color:'#f6f9ff',roughness:1}));stra.rotation.x=-PI/2;stra.position.set(0,9.07,-25.4);stra.name='neve sulla strada';stra.receiveShadow=true;S.add(stra);
/* valanga e soccorso alpino, sulla montagna innevata */
const curvaV=k=>{const a=k<.45?k/.45:1,b=k<.45?0:(k-.45)/.55;return b?[mix(VAL[1][0],VAL[2][0],b),mix(VAL[1][1],VAL[2][1],b)]:[mix(VAL[0][0],VAL[1][0],a),mix(VAL[0][1],VAL[1][1],a)]};
const strisc=(k0,k1,w,c,o)=>{const p=[],ix=[],n=30,m=6;for(let i=0;i<=n;i++){const k=mix(k0,k1,i/n),[x,z]=curvaV(k),W=w*(.55+.45*k)*(1+.12*no(i*.7,3));for(let j=0;j<=m;j++){const u=x+(j/m-.5)*2*W;p.push(u,H(u,z)+.07,z);if(i<n&&j<m){const a=i*(m+1)+j,b=a+m+1;ix.push(a,b,a+1,b,b+1,a+1)}}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();const q=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:1,transparent:true,opacity:o,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3}));q.receiveShadow=true;S.add(q);return q};
const manto=strisc(0,.93,2.7,'#fbfdff',1),scia=strisc(0,.95,2.5,'#c9d8ea',1);scia.visible=false;
const BLN=tel?70:110,blocchi=new T.InstancedMesh(G.ico,new T.MeshStandardMaterial({color:'#f4f8fd',roughness:.95}),BLN);blocchi.castShadow=blocchi.receiveShadow=true;blocchi.frustumCulled=false;S.add(blocchi);
const BLO=Array.from({length:BLN},(_,i)=>({d:R(.34),o:R(-1,1),s:R(.14,.42),f:[-10.4+R(-3,3),-31.8+R(-2.4,1.9)],r:R(6)}));
/* accumulo in fondo al pendio */
const cumulo=(()=>{const p=[],ix=[],n=9,m=22;for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const a=j/m*TAU,e=(3.7+no(cos(a)*3,sin(a)*3+7)*.6)*i/n,x=-10.5+cos(a)*e,z=-31.9+sin(a)*e*.85;p.push(x,H(x,z)+.1+.35*(1-(i/n)**2)*(.7+.3*no(x*1.3,z*1.3)),z);if(i<n&&j<m){const q=i*(m+1)+j,b=q+m+1;ix.push(q,q+1,b,b,q+1,b+1)}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,new T.MeshStandardMaterial({color:'#eef4fb',roughness:1,side:T.DoubleSide}));o.receiveShadow=true;o.visible=false;S.add(o);return o})();
const altV=(x,z)=>{const e=hypot(x+10.5,(z+31.9)/.85)/3.7;return H(x,z)+.08+(e<1?.3*(1-e*e)*cumulo.scale.y:0)};
const polvV=new Pt(tel?90:150,0,p=>{const k=cl(VS.q/.2),[x,z]=curvaV(cl(k-R(.22)));p.x=x+R(-2.3,2.3);p.z=z+R(-.8,.8);p.y=H(p.x,p.z)+R(.2,1);p.m=p.l=R(1.2,2.8);p.s=R(1,2);p.r=p.g=p.b=1;p.a0=R(.35,.7);p.a=0;p.on=1},(p,d)=>{if(!p.on)return p.a=0;if(p.l<=d)p.on=0;const k=1-p.l/p.m;p.y+=d*.7*(1-k);p.z+=d*1.4*(1-k);p.s+=d*1.5;p.a=p.a0*ss(0,.12,k)*(1-k)});
const SA={div:1,c:'#d3202a',sp:'#1b1c1f',g:'#1b1c1f',e:'#ffffff',st:'#ffd21f',pe:'#e0b48c',h:'#222'};
const sonda=(b,x,y,z)=>{b.a('cyl','#f2b134',x-.12,y+.1,z,.016,1.7,.016);b.a('cyl','#c9ced3',x-.12,y+.95,z,.018,.1,.018)},pala3=(b,x,y,z)=>{b.a('cyl','#e8590c',x-.1,y-.1,z+.1,.02,.85,.02,.8);b.a('box','#c9ced3',x-.1,y-.42,z+.42,.26,.03,.26,.4)},artva=(b,x,y,z)=>{b.box('#f2d21f',x-.1,y-.03,z+.03,.15,.06,.2);b.box('#0b6b34',x-.1,y+.03,z+.03,.1,.01,.12)};
const VS={q:0,go:0},TROV=[-10.9,-31.3];
/* ognuno: arrivo, primo punto di ricerca, secondo punto, posto dello scavo */
const valAmb=ambulanza(gr(0,-60,0)),valAp=ambulanza(gr(-5.95,9.04,-24.6),true),valFuo=gr(0,-60,0);valAp.rotation.y=PI;valAp.name='ambulanza della valanga aperta';valAmb.visible=valAp.visible=valFuo.visible=false;
/* strada della neve: i soccorsi salgono da est, l'ambulanza riparte verso ovest senza inversioni */
const VSA=[[7.4,-25.4],[.6,-25.4],[-1.6,-24],[-4,-22.4]],VAR=[[-1.35,-25.4],[-5.95,-24.6]];let VVI=0,VAL2=0;
const valSan=[0,1].map(i=>viv(b=>persona(b,0,0,0,0,{...MISE,k:'por',lu:i})));
const valAccomp=viv(b=>persona(b,0,0,0,0,{...SA,k:'cam'}));
let valFine,valBar,valT=0;
/* consegna della persona: due soccorritori la spostano sulla slitta, i due sanitari dalla slitta alla barella; poi uno resta con lei nel vano, l'altro guida */
const valDue=o=>[0,1].map(i=>{const g=gr(0,-60,0);nb(g,b=>persona(b,0,0,0,0,{...o,lu:o===MISE?i:0,k:'gin'}));return g}),valPor=[0,1].map(()=>viv(b=>persona(b,0,0,0,0,{...SA,k:'por',z:'#e8590c'}))),valPorG=valDue(SA),valSanG=valDue(MISE),valCura=gr(0,-60,0);nb(valCura,b=>persona(b,0,0,0,0,{...MISE,k:'gin'}));valCura.scale.setScalar(.8);
/* chiavi: [secondi, valori…], in mezzo si va da una all'altra */
const chiavi=(t,K)=>{let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1];if(!b||t<=a[0])return a.slice(1);const k=(t-a[0])/(b[0]-a[0]);return a.slice(1).map((v,j)=>mix(v,b[j+1],k))};
/* slitta: scende vuota e si ferma accanto alla persona; poi va dietro l'ambulanza */
const VT1=[[-3.95,-25],[-8.4,-27.7],[-10.6,-28.7],[-12.4,-29.2],[-12.7,-30.2],[-10.85,-30.45]],VT2=[[-12.4,-30.5],[-10.85,-30.45],[-9.4,-30.2],[-8.5,-28.8],[-7.9,-27.4],[-6,-26.3],[-4.25,-25.75],[-2.8,-25.7],[-1.25,-25.7]];
const SOA=[[[-6.4,-24.2],[-12.6,-30.2],[-11.9,-31],[-12,-31.25],1.45,'sond'],[[-5.8,-24.2],[-11.4,-30],[-10.95,-32.05],[-10.95,-32.15],PI,'scav'],[[-5.2,-24.2],[-10.2,-29.9],[-9.7,-30.9],[-9.75,-31.2],-1.4,'scav'],[[-4.6,-24.2],[-8.9,-32.2],[-9.6,-32],[-9.9,-32.3],-.6,'artv'],[[-6.9,-24.6],[-11.9,-32.2],[-11.9,-32.3],[-12,-32.2],.7,'cond']].map(([a,b,c,d,ry,k])=>{const w=viv(q=>persona(q,0,0,0,0,{...SA,k:'cam',z:'#e8590c',ma:k==='sond'||k==='scav'?(q,x,y,z)=>q.a('cyl','#f2b134',x,y,z,.02,.8,.02,1.2):0})),P={};const f=(n,g)=>{const e=gr(0,-60,0);nb(e,g);P[n]=e};f('cerca',q=>persona(q,0,0,0,0,{...SA,...(k==='artv'?{k:'man',ma:artva}:k==='cond'?{k:'ind'}:{k:'spa',ma:sonda})}));f('scava',q=>persona(q,0,0,0,0,{...SA,...(k==='scav'||k==='sond'?{k:'spa',ma:pala3}:{k:'gin'})}));f('fine',q=>persona(q,0,0,0,0,{...SA,k:k==='artv'?'tel':'gin'}));return{w,P,a,b,c,d,ry,k}});
const caneV=viv(b=>{bestia(b,0,0,0,0,1.15,'#6b4426');b.box('#d3202a',0,.42,-.02,.4,.16,.42)});
const toboga=gr(0,-60,0);nb(toboga,b=>{b.box('#e8590c',0,.06,0,.62,.08,1.6);for(const q of[-1,1])b.box('#e8590c',q*.31,.1,0,.05,.16,1.6);b.box('#e8590c',0,.1,.8,.62,.24,.06)});
R();/* tiene uguale la sequenza casuale della città */const QA=new T.Quaternion,QB=new T.Quaternion,UPV=new T.Vector3(0,1,0);
const SCI=[viv(b=>persona(b,0,0,0,0,{k:'cam',c:'#2e86ab',pe:'#f0c9a4',h:'#6b4426',z:'#3b8f5a'})),viv(b=>persona(b,0,0,0,0,{k:'cam',c:'#6a4c93',pe:'#d9a07a',h:'#1f1a18',lu:1,z:'#e8590c'}))],chiama=gr(0,-60,0);nb(chiama,b=>persona(b,0,0,0,0,{k:'tel',c:'#6a4c93',pe:'#d9a07a',h:'#1f1a18',lu:1,z:'#e8590c'}));
/* la persona liberata dalla neve: prima viso e torace, poi isolante sotto e coperta sopra (IRC 2025, cap. 6 p. 42 e cap. 12 p. 19) */
const valTrov=gr(0,-60,0),valNeve=gr(0,0,0,valTrov),valCop=gr(0,0,0,valTrov);nb(valTrov,b=>{b.in(.62,.16,0,PI/2).in(0,0,0,0,1,-PI/2);persona(b,0,0,0,0,{k:'',fermo:1,c:'#2e86ab',g:(R(),'#34435e'),pe:'#f0c9a4',h:'#6b4426'});b.out().out()});nb(valNeve,b=>{for(const[x,z,r]of[[.42,.05,.3],[.12,-.06,.33],[-.1,.12,.24]])b.a('ico','#f4f8fd',x,.14,z,r,.24,r)});nb(valCop,b=>{b.box('#2b6fd1',0,.0,0,1.5,.05,.62);b.box('#f2c94c',.2,.04,0,.88,.29,.6)});
SCI[0].g.name='chi viene travolto';const FASI=['Due escursionisti attraversano un pendio ripido.','La valanga scende di colpo. Chi può, scappa di lato.','L’amica chiama il 112. Arriva il soccorso alpino con il cane.','Il cane fiuta la neve. I soccorritori cercano con l’ARTVA, un apparecchio radio, e con le sonde.','Il cane ha trovato il punto. I soccorritori scavano. Appena vedono il viso, lo liberano dalla neve.','Subito controllano se la persona risponde e respira. La muovono con delicatezza e la proteggono dal freddo.','Ritrovato! Il soccorso alpino lo protegge dal freddo e lo consegna ai sanitari dove l’ambulanza può arrivare, per le cure necessarie.'];
let faseV=-1;
function valanga(t,dt){const v=sel===Z[7],q=VS.q=v?cl(VS.q+(VS.go?dt*(VS.q>.78&&VS.q<.86?.013:VS.q>=.86?.0043:.036):-VS.q)):0;if(!v)VS.go=0;if(calmo&&VS.go)VS.q=.97;valT=v&&VS.go&&q>=.86?calmo?15.4:valT+dt:0;/* con «riduci movimento» si vede subito la consegna all'ambulanza */
 const y=altV,k=cl(q/.2),e=k*k*(3-2*k);manto.visible=q<=0;scia.visible=q>0;cumulo.visible=q>.13;{const u=ss(.13,.2,q);cumulo.scale.y=1;cumulo.position.y=-.6*(1-u)}polvV.o.visible=v&&q>0;if(polvV.o.visible)polvV.step(dt,q<.2?1:0);
 BLO.forEach((b,i)=>{const a=cl((q-b.d*.12)/.17),g=a*a*(3-2*a),[x,z]=curvaV(g*.92),w=ss(.7,1,g),X=mix(x+b.o*2.2*(.5+.5*g),b.f[0],w),Y=mix(z-b.d*3*(1-g),b.f[1],w);OB.position.set(X,H(X,Y)+.05+abs(sin(g*14+b.r))*.5*sin(g*PI),Y);OB.rotation.set(g*b.r*3,b.r,g*b.r*2);{const h=q>0?b.s*ss(0,.05,a+.001):.0001,j=1+.5*w;OB.scale.set(h*j,h*mix(1.15,.5,w),h*j)}OB.updateMatrix();blocchi.setMatrixAt(i,OB.matrix)});blocchi.instanceMatrix.needsUpdate=true;blocchi.visible=q>0;
 {/* il primo viene travolto, la seconda scappa di lato e chiama */const a=t*.12%1,c=cl((q-.02)/.09),x0=-8.4+sin(t*.25)*.9,z0=-36.2;va(SCI[0],mix(x0,-10.2,c),y(mix(x0,-10.2,c),mix(z0,-33,c)),mix(z0,-33,c),dt,.4);SCI[0].g.visible=v&&q<.1;const x=mix(x0+1.6,-3.9,c),z=mix(z0-.3,-34.6,c);va(SCI[1],x,y(x,z),z,dt,-1.3);SCI[1].g.visible=v&&q<.13;chiama.visible=v&&q>=.13;chiama.position.set(-3.9,y(-3.9,-34.6),-34.6);chiama.rotation.y=-1.1}
 for(const o of SOA){const n=q<.22?0:q<.36?1:q<.66?2:q<.88?3:4;let x,z,f=0;const u=cl((q-.22-(SOA.indexOf(o)+1)%5*.014)/.13),c=.5-.5*cos(cl((q-.38)/.27)*PI*3),m=cl((q-.66)/.05);
  if(q<.36){[x,z]=lungo([o.a,[-8.4,-27.4],o.b],u);if(u>=1)f='cerca'}else if(q<.66){x=mix(o.b[0],o.c[0],c);z=mix(o.b[1],o.c[1],c);f=(t*.5+o.ry)%2<1.4?'cerca':0}else{x=mix(o.c[0],o.d[0],m);z=mix(o.c[1],o.d[1],m);f=m<1?0:q<.78?'scava':'fine'}
  if(f==='cerca'&&q>=.36){x=o.fx===undefined?x:o.fx;z=o.fz===undefined?z:o.fz}else{/* dopo ogni sosta riprende dal punto in cui è, a passo d'uomo */const d=o.px===undefined?0:hypot(x-o.px,z-o.pz),l=dt*2.6;if(dt>0&&!calmo&&d>l&&d<9){x=o.px+(x-o.px)*l/d;z=o.pz+(z-o.pz)*l/d}o.fx=x;o.fz=z}o.px=v&&q>.22?x:undefined;o.pz=z;
  va(o.w,x,y(x,z),z,dt,f==='cerca'?PI:undefined);const altri=!(valT>0&&(o===SOA[0]||o===SOA[2]));o.w.g.visible=v&&n>0&&!f&&altri;for(const i in o.P){const g=o.P[i];g.visible=v&&n>0&&f===i&&altri;if(g.visible){g.position.set(x,y(x,z),z);g.rotation.y=i==='cerca'?PI:Math.atan2(TROV[0]-x,TROV[1]-z)}}}
 {const u=cl((q-.21)/.12),h=cl((q-.35)/.29),a=h*PI*7;let x,z;if(q<.35)[x,z]=lungo([[-4.2,-24.5],[-8.8,-28],[-10,-29.6]],u);else{const g=ss(.8,1,h);x=mix(-10.4+sin(a)*2.1,TROV[0]+.95,g);z=mix(-29.6-h*3.2+cos(a*1.7)*.4,TROV[1]+.25,g);if(q>.66){const m=ss(.66,.7,q);x=mix(x,-13.5,m);z=mix(z,-31.4,m)}}va(caneV,x,y(x,z)+(q>.6&&q<.66?abs(sin(t*9))*.12:0),z,dt,q>.6&&q<.68?-2.2:1.9);caneV.g.visible=v&&q>.22}
 {/* il fuoristrada del Soccorso alpino è già sul piazzale */valFuo.visible=v&&VS.go>0;if(valFuo.visible)guida2(valFuo,VSA,1,undefined,0);
  const T=valT,ok=v&&q>.62;
  /* slitta: la porta giù un soccorritore; seguono il pendio lei e la persona che ci sta sopra */
  const s0=1.55/lun(VT2),s1=1-1.55/lun(VT2),ks=T<4.8?0:morbido(cl((T-4.8)/6.2)),kv=s0+(s1-s0)*ks,P=T>=4.8?VT2:VT1,k=T>=4.8?kv:cl((q-.62)/.17),[x,z]=lungo(P,k),L1=.35/lun(P),p1=lungo(P,min(1,k+L1)),p0=lungo(P,max(0,k-L1)),rs=Math.atan2(p1[0]-p0[0],p1[1]-p0[1]);
  toboga.visible=ok;toboga.rotation.order='YXZ';toboga.position.set(x,y(x,z)+.03,z);toboga.rotation.y=dt>0?GIR(toboga.rotation.y,rs,min(1,dt*6)):rs;{const r=toboga.rotation.y,a=y(x+sin(r)*.7,z+cos(r)*.7),b=y(x-sin(r)*.7,z-cos(r)*.7);toboga.position.y=(a+b)/2+.04;toboga.rotation.x=-Math.atan2(a-b,1.4)}
  {const e=T>0?1:cl((q-.62)/.17),[a,b]=lungo(e<1?VT1:[[-10.85,-30.45],[-10.2,-29.2]],e<1?min(1,e+1.3/lun(VT1)):cl(T/1.5+(q-.79)/.05));valAccomp.g.visible=ok;va(valAccomp,a,y(a,b),b,dt,PI)}
  /* barella: esce dal vano, aspetta dietro il mezzo, rientra con la persona */
  const bx=chiavi(T,[[0,-5.6],[1.5,-5.6],[4.5,-2.8],[16.4,-2.8],[19.4,-5.6]])[0],dentro=ss(-4.25,-4.85,bx),by=9.04+dentro*.05;
  if(valBar){valBar.visible=v&&q>.8&&T<23.6;valBar.position.set(bx,by,-24.5);valBar.rotation.y=PI/2;valBar.gambe.scale.y=max(.04,1-dentro)}
  /* la persona: neve, slitta, barella, vano; la testa non cambia mai verso */
  {const su=chiavi(T,[[0,0],[1.5,0],[2.3,.42],[3.7,.42],[4.5,0]])[0],a=ss(2.1,3.8,T),t0=y(TROV[0]+.05,TROV[1])+.02,b=T>12.4,su2=chiavi(T,[[12.4,0],[13.2,.62],[14.6,.62],[15.3,0]])[0],a2=ss(13.1,14.7,T);
   valTrov.visible=v&&q>.74&&T<23.6;QA.setFromAxisAngle(UPV,-PI/2);QB.copy(toboga.quaternion).multiply(QA);
   if(!b){valTrov.position.set(mix(TROV[0]+.05,x,a),mix(t0,toboga.position.y+.12,a)+su,mix(TROV[1],z,a));valTrov.quaternion.identity().slerp(QB,a)}
   else{valTrov.position.set(mix(x,bx,a2),mix(toboga.position.y+.12,by+.53,a2)+su2,mix(z,-24.5,a2));QA.setFromAxisAngle(UPV,0);valTrov.quaternion.copy(QB).slerp(QA,a2)}
   valNeve.visible=q<.825;valNeve.scale.setScalar(max(.01,1-.55*ss(.745,.825,q)));valCop.visible=q>=.825}
  /* chi solleva: in ginocchio vicino a terra, in piedi quando la persona è sollevata */
  const metti=(w,g,x,z,r,giu,vis,yy)=>{const h=yy===undefined?y(x,z):yy;va(w,x,h,z,dt,r);if(r!==undefined&&dt>0&&T>0)w.r=w.g.rotation.y=GIR(w.g.rotation.y,r,min(1,dt*9));w.g.visible=vis&&!giu;if(g){g.visible=vis&&giu;g.position.set(x,h,z);g.rotation.y=r===undefined?w.r:r}};
  valPor.forEach((w,i)=>{if(!(T>0)){w.g.visible=valPorG[i].visible=false;return}
   if(T<4.8){const[a,b]=chiavi(T,i?[[0,-9.75,-31.2],[2.3,-9.72,-31.3],[3.7,-9.72,-30.45]]:[[0,-12,-31.25],[2.3,-11.98,-31.3],[3.7,-11.98,-30.45]]);metti(w,valPorG[i],a,b,i?-PI/2:PI/2,T<1.7||T>4.3,true)}
   else{/* uno davanti e uno dietro la slitta; consegnata la persona, si fanno da parte */const d=i?1.2:-1.15,[a,b]=lungo(VT2,cl(kv+d/lun(VT2))),m=ss(11,12.2,T),A=i?-2.05:-5.25,B=i?-27.2:-26.9;metti(w,valPorG[i],mix(a,A,m),mix(b,B,m),m>=1?(i?-.5:.6):m>0||ks<=0||ks>=1?PI/2:undefined,false,true)}});
  /* ambulanza: arriva, si apre, si chiude, riparte */
  const via=cl((T-24.6)/15);if(!VAL2)VAL2=[...strada2([95,-13.6],[0,-25.4],'',.75),...VAR];if(!VVI)VVI=[[-5.95,-24.6],[-7.6,-25],...strada2([-9.6,-25.6],[-70.4,54.1],'',.75).slice(1),[-73.4,56.2]];
  valAp.visible=v&&q>.8&&T<23.6;valAmb.visible=v&&q>.3&&!valAp.visible&&via<1;if(via>0)guida2(valAmb,VVI,corsaK(VVI,via),undefined,dt);else{const u=cl((q-.3)/.43);guida2(valAmb,VAL2,corsaK(VAL2,1-(1-u)**1.6),undefined,dt,PI)}
  /* sanitari: 0 alla testa, va incontro alla slitta e poi resta nel vano con la persona; 1 ai piedi, spinge la barella e va a guidare */
  if(T<=0){valSan.forEach((g,i)=>{const a=cl((q-.74-i*.02)/.08),[px,pz]=lungo(i?[[-6.85,-23.75],[-5.55,-23.6],[-3.95,-23.7],[-3.95,-24.5]]:[[-6.85,-25.45],[-5.55,-25.6],[-3.95,-25.5]],a);metti(g,valSanG[i],px,pz,a>=1?-PI/2:undefined,false,v&&q>.74+i*.02,H(px,pz)+.03)})}
  else{const zt=mix(-25.7,-24.5,ss(13.1,14.7,T)),giu=T>12.2&&T<12.65;
   const A=T<12.2||T>=15.3?chiavi(T,[[0,-3.95,-25.5],[4.5,-3.95,-25.5],[8.2,-4.55,-27.2],[8.7,-4.55,-27.2],[11,-3.55,-26.7],[11.5,-3.55,-26.7],[12.2,-4.03,-25.7],[15.3,-4.03,-24.5],[15.31,-4.03,-24.5],[16.3,-3.85,-25.5],[20,-3.85,-25.5],[20.8,-4.1,-24.95],[22,-5.3,-24.95]]):[-4.03,zt],
   B=T<12.2?chiavi(T,[[0,-3.95,-24.5],[1.5,-4.15,-24.5],[4.5,-1.65,-24.5],[11.3,-1.65,-24.5],[12.2,-1.57,-25.7]]):T<15.3?[-1.57,zt]:T<19.4?[max(-4.1,bx+1.12),-24.5]:chiavi(T,[[19.4,-4.1,-24.5],[20.2,-3.85,-23.65],[21.8,-5.55,-23.6],[23,-6.85,-23.75]]),
   en=ss(-4.25,-4.95,A[0])*(T>20?1:0),fa=T>12.1&&T<15.4;
   valSan[0].g.scale.setScalar(1-.2*en);metti(valSan[0],valSanG[0],A[0],A[1],fa?PI/2:T<4.6?-PI/2:T<8.7&&T>8.1?-1.9:T>15.3&&T<20.8&&T>16.2?0:undefined,giu,v&&T<22,9.03+en*.44);
   metti(valSan[1],valSanG[1],B[0],B[1],T<19.4?-PI/2:undefined,giu,v&&T<23,9.03);valCura.visible=v&&T>=22&&T<23.6;valCura.position.set(-5.3,9.48,-24.95);valCura.rotation.y=-.35}
  if(T<=0){valSan[0].g.scale.setScalar(1);valCura.visible=false}
  valFine.visible=v&&T>15.3}
 const f=q<=0?0:q<.2?1:q<.36?2:q<.6?3:q<.78?4:valT<4.6?5:valT<11?6:valT<20?7:valT<23.6?8:9;if(v&&f!==faseV){faseV=f;const p=$('faseV');if(p&&(VS.go||f))p.textContent=FASI[min(f,6)];if(f===3&&regiaLibera())Object.assign(D,{x:-10.6,y:10,z:-31.2,r:10*quanto(Z[7]),t:-.05,p:1});if(f===5&&regiaLibera())Object.assign(D,{x:-10.3,y:9.7,z:-30.3,r:9*quanto(Z[7]),t:-.05,p:.9});if(f===6&&regiaLibera())Object.assign(D,{x:-5.3,y:9.6,z:-26.2,r:12*quanto(Z[7]),t:.5,p:.86});if(f===7&&regiaLibera())Object.assign(D,{x:-3.65,y:9.7,z:-25,r:9.5*quanto(Z[7]),t:.75,p:.92});if(f===8&&regiaLibera())/* dentro il vano: la persona non resta sola */Object.assign(D,{x:-4.85,y:9.75,z:-24.7,r:6.6*quanto(Z[7]),t:1.3,p:1.22});if(f===9&&regiaLibera())Object.assign(D,{x:-6.4,y:9.6,z:-25,r:14*quanto(Z[7]),t:.5,p:.9})}if(!v)faseV=-1}
// 9 soccorsi
const amb=ambulanza(gr(-24,3.75,42.2)),vf=cassone(gr(-24,3.75,42.8),'vf');
/* [mezzo, andata, ritorno, posto]: sempre sulla strada, poi mezzo giro davanti all'incidente */const V112=[[amb,[[-44,43.5],[-17,43.6],[-6,43.4],[-2.4,42.3],[.1,42.1]],[[-1.2,44],[-3.4,43.6],[-5.6,43.1],[-8.5,43.15],[-12,43.5],[-17,43.6],[-44,43.5]],.1,42.1],[vf,[[-47,43.5],[-17,43.6],[-11,43.4],[-7.2,43]],[[-12.9,44.9],[-13.8,44.75],[-15.2,44.1],[-17,43.6],[-47,43.5]],-7.2,43,/* più indietro: gira prima dell'aiuola fra le due strade */5.7,.62]];
const pompa=(b,x,y,z)=>lancia(b,x,y,z),borsa=(b,x,y,z)=>{b.box('#d3202a',x,y-.3,z,.16,.24,.34);b.box('#fff',x+.085,y-.2,z,.01,.05,.14)};
const S112=[[[1.2,41.3],[4.8,37.95],b=>persona(b,0,0,0,0,{...MISE,k:'cam',ma:borsa}),b=>{persona(b,0,0,0,0,{...MISE,k:'gin'});b.box('#d3202a',.4,0,.1,.3,.22,.2)},2.2],[[.9,41],[4.6,37],b=>persona(b,0,0,0,0,{...MISE,k:'cam',lu:1}),b=>persona(b,0,0,0,0,{...MISE,k:'gin',lu:1}),1.3],
 [[-6,43.95],[6.3,43.1],b=>persona(b,0,0,0,0,{...VVF,k:'cam'}),b=>persona(b,0,0,0,0,{...VVF,k:'naso',ma:pompa}),-2.76,[[-4.8,45.1],[2.6,45.1]]]].map(([a,z,f,g,r,m])=>{const w=viv(f),l=gr(z[0],3.72,z[1]);l.rotation.y=r;nb(l,g);return{w,l,a,z,r,P:m?[a,...m,z]:[a,z]}});
const acq9=getto([6.15,4.55,42.85],[5.2,4.3,41.5],.35,60,.35,.2);
/* chi chiama il 112 e chi è coinvolto nell'incidente: si vedono solo in quella scena e nella vista intera */const CHI112=F112.mesh(S);CHI112.name='chi chiama il 112 e chi è coinvolto';CHI112.userData.solo=fumoA.o.userData.solo='112';fumoA.o.name='fumo dell’auto del 112';
const onde=[0,1,2].map(i=>{const m=new T.Mesh(new T.TorusGeometry(.5,.035,8,30),new T.MeshBasicMaterial({color:'#ffffff',transparent:true}));m.position.set(1.05,5,39.9);m.name='cerchi della chiamata al 112';m.userData.solo='112';S.add(m);return m});
// 10 persone in cammino
/* chi cammina verso l'area di attesa */const cam10=[];for(let i=0;i<7;i++)cam10.push(Object.assign(viv(b=>persona(b,0,0,0,0,{k:'cam',lu:i%2,s:i%3===2?.72:1,z:pick(['#e8590c','#3b6ea5','#3b8f5a'])})),{k:i*.05}));cam10.forEach(w=>w.g.name='persona in cammino');
{const y=3.72,sedia=(b,x,z,r)=>{b.in(x,y,z,r);b.box('#e8ecf0',0,.2,.06,.4,.05,.4);b.box('#e8ecf0',0,.25,-.14,.4,.36,.05);for(const q of[-1,1])for(const w of[-.1,.22])b.box('#8b949c',q*.17,0,w,.04,.2,.04);b.out()};
nb(S,b=>{/* chi piange e chi consola */persona(b,18.6,y,35.9,.5,{k:'pia',c:'#6a4c93',lu:1});vol(b,18.15,y,36.05,1.2,'man');persona(b,19,y,36.35,-.6,{k:'pia',c:'#f2b134',s:.72});
 /* chi si è fatto male, medicato dai soccorritori della Misericordia */sedia(b,20.9,33.7,.3);persona(b,20.9,y,33.7,.3,{k:'sed',c:'#2e86ab',g:'#4c4a48'});b.box('#fff',21.1,y+.24,33.98,.13,.14,.17,.3);persona(b,21.35,y,34.45,-2.6,{...MISE,k:'gin'});b.box('#d3202a',21.9,y,34.3,.36,.26,.24);b.box('#fff',21.9,y+.09,34.425,.18,.06,.01);b.box('#fff',21.9,y+.03,34.425,.06,.18,.01);
 /* anziani seduti, con la coperta */for(const[x,z,r,c]of[[18.1,33.3,.5,'#d9d4c7'],[18.95,33.05,.2,'#8fb0c4']]){sedia(b,x,z,r);persona(b,x,y,z,r,{k:'sed',c,h:'#e2e2e2',lu:c==='#8fb0c4'});b.box('#c0563b',x+sin(r)*.13,y+.3,z+cos(r)*.13,.42,.05,.4,r)}
 /* chi telefona a casa, una famiglia che si abbraccia, chi aspetta con il cane */persona(b,26.3,y,35.9,-.6,{k:'tel',c:'#3b8f5a'});persona(b,22.9,y,33.6,PI/2,{k:'man',c:'#c0392b'});persona(b,23.32,y,33.6,-PI/2,{k:'man',c:'#33698f',lu:1});persona(b,23.1,y,33.95,PI,{k:'man',c:'#f2b134',s:.68});persona(b,19.7,y,37.1,.4,{c:'#4c7a5a'});bestia(b,20.25,y,37.2,.6,.9,'#b58a4c')});
 attore('attesa',y,[[25.3,33.2,1.5,PI],[25.4,34.6],[22.4,34.9],[19.6,34.6,3,-2.2],[18.7,34.4,2.5,-2.6],[19.7,35.6,2,-1.3],[22.3,35.1]],{...PCG,k:'por',e:'#ffffff',cas:'#6fc3ee'},0,1)}
const palla=(()=>{const m=new T.Mesh(new T.SphereGeometry(.15,16,12),new T.MeshStandardMaterial({color:'#e8590c',roughness:.5}));m.castShadow=true;S.add(m);return m})(),palla2=palla.clone();S.add(palla2);
/* bambini che si passano la palla, in cerchio */
const CER=[[21.3,36.6],[22.9,37],[22.5,35.6]],CE2=[[-12.6,39.2],[-10.4,39],[-10.9,40.7],[-12.4,40.6]];
const gioco=(C,y)=>C.map(([x,z],i)=>{const mx=C.reduce((a,c)=>a+c[0],0)/C.length,mz=C.reduce((a,c)=>a+c[1],0)/C.length,g=gr(x,y,z);g.rotation.y=Math.atan2(mx-x,mz-z);nb(g,b=>persona(b,0,0,0,0,{k:'su',s:.72,lu:i%2,c:['#e8590c','#2e86ab','#3b8f5a','#c0392b'][i]}));return g});
const bim=gioco(CER,3.72);
const lanciaP=(m,C,y,t,B)=>{const n=C.length,k=t*.75,i=floor(k)%n,q=k%1,a=C[i],b=C[(i+1)%n];m.position.set(mix(a[0],b[0],q),y+.75+1.5*q*(1-q)*2,mix(a[1],b[1],q));B.forEach((g,j)=>g.position.y=y+(j===(i+1)%n?max(0,sin((q-.6)*PI*2.5))*.16:abs(sin(t*4+j*2))*.03))};
// 11 municipio
nb(S,b=>{b.in(MUN[0],7,MUN[1]);const w=7.4,d=5;b.box('#cbbca2',0,-1,0,w+.6,1.15,d+.6);b.box('#a88b64',0,.14,0,w,.04,d);const m='#f0c98a';b.box(m,0,.15,-d/2,w,3.2,.2);for(const q of[-1,1])b.box(m,q*w/2,.15,0,.2,3.2,d);
 b.box(m,0,2.6,d/2,w,.75,.2);for(let i=0;i<=5;i++){const x=(i/5-.5)*(w-.4);b.box('#f7ecd4',x,.15,d/2+.05,.42,2.5,.36);b.box('#e2cfa6',x,2.5,d/2+.05,.6,.14,.5)}b.box('#f7ecd4',0,3.25,d/2,w+.3,.14,.4);b.box('#f7ecd4',0,3.25,-d/2,w+.3,.14,.4);for(const q of[-1,1])b.box('#f7ecd4',q*w/2,3.25,0,.4,.14,d+.3);
 b.box('#7b5637',0,.75,-.1,3.6,.1,1.7);for(const x of[-1.6,1.6])b.box('#5d4029',x,.15,-.1,.12,.6,1.4);b.box('#8cc06a',0,.86,-.1,2.8,.02,1.2);b.box('#4a9ed0',.5,.875,-.1,.3,.02,1.2);b.box('#d3202a',-.6,.88,.1,.14,.1,.14);b.box('#ff8a00',.9,.88,-.3,.14,.1,.14);
 for(const x of[-2.4,-.8,.8,2.4]){b.box('#20303f',x,1.3,-d/2+.16,1.35,.85,.06);b.box(['#7ec8f0','#8cd19a','#f5cf6b','#f09a8a'][(x+2.4)/1.6|0],x,1.36,-d/2+.2,1.22,.73,.03)}
 /* il sindaco indica sulla mappa; attorno i responsabili degli enti, ognuno con la sua divisa */
 {const y=.15,CC1={c:'#1a2340',g:'#1a2340',fa:'#d3202a',b:'#1a2340',bf:'#d3202a'},PL={c:'#22406e',g:'#22406e',fa:'#e8ecf0',b:'#fff',bf:'#22406e'},f=(x,z,r,k,o)=>persona(b,x,y,z,r,Object.assign({k,pe:PELLE[(abs(x*10+z*7)|0)%4],h:CAP[(abs(x*13+z*5)|0)%5]},o));
 f(0,-1.14,0,'ind',{c:'#27333f',g:'#27333f',tri:1,pe:'#f0c9a4',h:'#6b6b6b',ma:(b,x,y,z)=>{b.a('cyl','#8a5a36',x-.02,y-.02,z+.36,.016,.8,.016,PI/2+.05)}});
 f(-2.15,-1.3,.35,'',CC1);f(-1.45,-1.36,.25,'av',{...PCG});f(-.72,-1.4,.1,'',PL);f(.72,-1.4,-.1,'av',{...VVF,e:0,b:'#2b2f38',bf:'#d3202a'});f(1.45,-1.36,-.25,'',{...MISE,lu:1});f(2.15,-1.3,-.35,'av',{c:'#d9d4c7',v:'#ff7a1a',e:'#fff'});
 f(-2.35,-.5,1.5,'tel',{c:'#3b6ea5',cf:1,lu:1});f(-2.4,.35,1.55,'',{c:'#5c6b7a',v:'#ff7a1a',e:'#f2d21f'});f(2.35,-.5,-1.5,'man',{c:'#8fb0c4',lu:1,ms:(b,x,y,z)=>b.box('#fff',x,y,z+.06,.24,.02,.3)});f(2.4,.35,-1.55,'av',PCG);
 f(-1.35,1.2,PI-.2,'av',{c:'#4c7a5a',lu:1});f(1.35,1.2,PI+.2,'',PCG);f(-.5,1.25,PI,'',{...VVF,b:'#2b2f38',e:0,bf:'#d3202a'});f(.5,1.28,PI,'av',{c:'#6a4c93',lu:1});
 f(-3,-1.75,PI,'av',{...PCG,cf:1});f(3,-1.75,PI,'av',{c:'#33698f',cf:1,lu:1});for(const q of[-3,3]){b.box('#5d4029',q,.15,-2.1,.9,.62,.4);b.box('#222',q,.77,-2.1,.5,.03,.24)}}
 for(const[x,c]of[[-3,['#0a8a43','#fff','#d3202a']],[3,['#1746a2','#1746a2','#1746a2']]]){b.a('cyl','#c9ab7b',x,4,d/2+.6,.03,1.5,.03,.6);c.forEach((k,i)=>b.box(k,x+(i-1)*.26,3.7,d/2+1.02,.26,.62,.02))}b.out()});
const tet=gr(MUN[0],10.35,MUN[1]);nb(tet,b=>{tetto(b,7.6,5.2,.05,'#a3492f');b.box('#f0c98a',0,.2,2.2,1.9,1.7,.6);b.a('tet','#a3492f',0,1.9,2.2,2.2,.6,.9);b.a('cyl','#fff',0,1.15,2.52,.5,.06,.5,PI/2);b.box('#222',0,1.15,2.57,.05,.36,.03);b.box('#222',.1,1.12,2.57,.24,.05,.03)});
posa(defender,-4.6,HM(-4.6,9.5),9.5,PI,.95);posa(ambulanza,5,HM(5,7.15),7.15,.36,.92);
[[[[-1.9,6.3,2,1.6],[-1.9,4.3],[-1.2,3.5],[1.2,3.5],[1.9,4.3],[1.9,6.2,2,-2],[1.9,4.3],[1.2,3.5],[-1.2,3.5],[-1.9,4.3]],{c:'#c0392b',g:'#34435e',lu:1},0],[[[1.4,2.2,3,PI],[0,2.7],[-2.4,2.6],[-3.3,4.2],[-3.4,6.2,2,1],[-3.3,4.2],[-2.4,2.6],[0,2.7]],{c:'#33698f',g:'#4c4a48'},9],[[[-3.4,1.3,2,0],[-1.4,2],[1.2,2],[3.4,2.8],[3.4,6.2,2,-1],[3.4,2.8],[1.2,2],[-1.4,2]],{c:'#f2b134',g:'#6a5641',s:.74},4],[[[-1,1.6,3,PI],[1.6,2.4],[3.5,3.4],[3.5,5.6,2,0],[3.5,3.4],[1.6,2.4]],{...PCG,e:0},14]].forEach(([P,o,f])=>attore('coc',(x,z)=>max(7,H(x,z)),P,{pe:'#d9a07a',h:'#3a2a20',...o},f));
// 12 tende
const tende=[],YC=3.72;for(let i=0;i<8;i++){const g=gr(-24.2+(i%4)*4.1,YC,26.4+floor(i/4)*3.5),ap=i===5||i===6;nb(g,b=>{if(!ap){b.box('#1f5fbf',0,0,0,2.6,.75,2.1);b.a('tet','#2b6fd1',0,.74,0,2.8,.85,2.4,0,0,0);b.box('#12407f',0,0,1.06,.8,1.05,.03);b.box('#fff',0,1.12,1.12,.5,.2,.02)}
 else{/* tenda aperta: si vedono i letti */b.box('#6d7f92',0,-.02,0,2.8,.06,2.4);for(const q of[-1,1])b.box('#1f5fbf',q*1.34,0,0,.06,.8,2.2);b.box('#1f5fbf',0,0,-1.1,2.7,.8,.06);b.a('box','#2b6fd1',0,1.16,-.6,2.8,.05,1.4,-.62);for(const q of[-1,1])b.cyl('#dfe3e8',q*1.34,0,1.08,.03,.85);
  [[-.86,i%2],[0,1],[.86,i%2^1]].forEach(([x,oc],j)=>{b.box('#8b949c',x,.1,0,.6,.07,1.6);for(const q of[-.7,.7])b.box('#5b646b',x,0,q,.5,.1,.05);b.box('#f7f9fb',x,.17,0,.58,.08,1.56);b.box('#fff',x,.25,-.62,.46,.09,.28);const co=['#c0563b','#3b6ea5','#4c7a5a'][(i+j)%3];if(oc){b.in(x,.36,.62,0,.98,-PI/2);persona(b,0,0,0,0,{c:'#d9d4c7',pe:PELLE[(i+j)%4],h:CAP[(i*2+j)%5],lu:j%2});b.out();b.box(co,x,.27,.2,.62,.27,.98)}else b.box(co,x,.25,.25,.6,.05,.9)})}
 for(const q of[-1,1]){b.a('cyl','#eee',q*1.6,.4,1.2,.015,1.1,.015,0,0,q*.75);b.a('cyl','#eee',q*1.6,.4,-1.2,.015,1.1,.015,0,0,q*.75)}});g.visible=i>0;/* la prima stava sulla strada */tende.push(g)}
const cassa=(tx,w,h,x,y,z,ry=0,bg='#0b3a75',fg='#fff',p=S,lum=0)=>{const c=document.createElement('canvas'),k=128;c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const r=[].concat(tx),q=c.height/(r.length+.35);r.forEach((t,i)=>{let s=q*.72;g.font=`700 ${s}px "Titillium Web",Arial,sans-serif`;const m=g.measureText(t).width;if(m>c.width*.9)s*=c.width*.9/m;g.font=`700 ${s}px "Titillium Web",Arial,sans-serif`;g.fillText(t,c.width/2,(i+.68)*q)});
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),lum?new T.MeshBasicMaterial({map:t}):new T.MeshStandardMaterial({map:t,roughness:.6}));m.position.set(x,y,z);m.rotation.y=ry;p.add(m);return m};
for(const f of cassaPoi)f();
for(const q of[-1,1])cassa(['REGIONE LAZIO','PROTEZIONE CIVILE'],.86,.22,.42,.635,q*.615,q>0?0:PI,'#f1f3f4','#12407f',rm01);
valFine=cassa(['AFFIDATO AI SANITARI','IN UN POSTO SICURO'],2.4,.75,-6.9,11.6,-27.9,0,'#0a8a43');valFine.visible=false;
/* cartello su due pali */
const cartello=(tx,w,h,x,z,bg='#0b3a75',y=YC,al=1.75)=>{nb(S,b=>{for(const q of[-1,1])b.cyl('#cdd3d8',x+q*(w/2-.08),y,z-.04,.03,al+h);b.box(bg,x,y+al,z-.03,w+.06,h+.04,.04)});cassa(tx,w,h,x,y+al+h/2+.02,z,0,bg)};
const sbarra=gr(-24.05,YC+.75,41.5);
{const y=YC,gazebo=(b,x,z,w,d,c)=>{b.box('#7d8b98',x,y-.02,z,w,.05,d);b.box(c,x,y,z-d/2,w,1.5,.05);for(const q of[-1,1]){b.box(c,x+q*w/2,y,z-d*.2,.05,1.5,d*.6);b.cyl('#dfe3e8',x+q*w/2,y,z+d/2,.035,1.5)}b.a('box',c,x,y+1.78,z-d*.3,w+.2,.05,d*.75,-.5)},
 tavolo=(b,x,z,w,d)=>{b.box('#e8ecf0',x,y+.5,z,w,.05,d);for(const q of[-1,1])b.box('#8b949c',x+q*(w/2-.1),y,z,.05,.5,d*.8)},panca=(b,x,z,w)=>{b.box('#a5713f',x,y+.2,z,w,.05,.26);for(const q of[-1,1])b.box('#5b646b',x+q*(w/2-.12),y,z,.05,.2,.2)};
nb(S,b=>{
 /* ingresso: sbarra per i mezzi, passaggio a parte per le persone, guardiania */
 for(let x=-28;x<=-7.8;x+=1.01){if(x<-19.6||x>-9.3&&x<-7)continue;const h=H(x,41.6);b.cyl('#5b646b',x,h,41.6,.03,.8);b.box('#c9ced3',x+.5,h+.2,41.6,1,.03,.02);b.box('#c9ced3',x+.5,h+.45,41.6,1,.03,.02);b.box('#ff7a1a',x+.5,h+.68,41.6,1,.07,.03)}
 b.box('#8b949c',-24.05,y,41.5,.22,.85,.22);b.box('#f4f6f8',-21.15,y,40.9,1.15,1.7,1);b.box('#26313e',-21.15,y+.75,41.42,.8,.5,.03);b.box('#26313e',-21.74,y+.75,40.9,.03,.5,.6);b.box('#1746a2',-21.15,y+1.7,40.9,1.3,.1,1.15);vol(b,-21.95,y,41.75,-.9,'sal',{e:0});for(const q of[-20.35,-19.35])b.cyl('#0a8a43',q,y,41.6,.05,1.5);b.box('#0a8a43',-19.85,y+1.5,41.6,1.1,.12,.12);vol(b,-20.55,y,40.75,.9,'man',{e:0,lu:1});
 /* segreteria: due volontari registrano chi arriva */
 gazebo(b,-17.2,38.6,3.4,2,'#1f5fbf');tavolo(b,-17.2,39.35,2.9,.6);for(const[x,o]of[[-18,{}],[-16.4,{lu:1}]]){b.box('#3a4653',x,y+.18,38.75,.36,.05,.36);b.box('#3a4653',x,y+.2,38.58,.36,.4,.05);vol(b,x,y,38.72,0,'sed',{e:0,...o});b.box('#222',x,y+.56,39.35,.42,.02,.28);b.box('#7ec8f0',x,y+.57,39.5,.42,.28,.02)}b.box('#fff',-17.2,y+.56,39.4,.3,.05,.22);b.box('#3b8f5a',-18.6,y,37.95,.4,1.1,.35);persona(b,-16.4,y,40.35,PI,{c:'#6a4c93',lu:1,ms:(b,x,y,z)=>b.box('#fff',x,y,z+.04,.02,.2,.15)});persona(b,-15.95,y,40.95,PI+.3,{c:'#2e86ab',s:.72});persona(b,-16.5,y,41.05,PI,{c:'#d9d4c7',h:'#e2e2e2'});
 /* infermeria della Misericordia */
 gazebo(b,-19.1,33,3.4,2.1,'#f4f6f8');b.box('#8b949c',-19.9,y+.2,33,.7,.08,1.6);b.box('#fff',-19.9,y+.28,33,.68,.08,1.56);b.box('#fff',-19.9,y+.36,32.4,.5,.1,.3);b.in(-19.9,y+.46,33.6,0,.98,-PI/2);persona(b,0,0,0,0,{c:'#c0392b',k:'',pe:PELLE[0],h:CAP[1]});b.out();b.box('#9fc3e6',-19.9,y+.38,33.35,.7,.26,.8);persona(b,-19.15,y,32.9,-PI/2,{...MISE,k:'man'});b.cyl('#c9ced3',-20.4,y,32.3,.025,1.4);b.box('#d8f0ff',-20.4,y+1.2,32.3,.16,.26,.06);b.box('#a5713f',-18,y+.2,33.1,.5,.05,.5);persona(b,-18,y,33.1,0,{k:'sed',c:'#4c7a5a',lu:1});persona(b,-17.95,y,33.95,PI,{...MISE,k:'gin',lu:1});b.box('#d3202a',-18.6,y,32.3,.5,.4,.3);b.box('#fff',-18.6,y+.17,32.46,.2,.06,.01);b.box('#fff',-18.6,y+.1,32.46,.06,.2,.01);
 /* bagni e docce, uno accessibile con la rampa */
 b.box('#e8ecf0',-25.2,y+.12,32.3,4.6,1.75,.1);for(const x of[-27.5,-26.35,-25.2,-24.05,-22.9])b.box('#e8ecf0',x,y+.12,33,.07,1.75,1.45);b.box('#c9d2da',-25.2,y,33,4.7,.12,1.6);for(const[x,c]of[[-26.92,'#1746a2'],[-25.78,'#0a8a43']]){b.box(c,x,y+.12,33.72,1.05,1.7,.05);b.box('#fff',x+.36,y+.85,33.76,.05,.14,.03)}b.box('#f4f6f8',-25.2,y+1.87,32.9,4.75,.09,1.75);
 b.a('box','#8b98a5',-25.78,y+.04,34.45,1,.06,1.5,.08);for(const x of[-24.63,-23.48]){b.box('#5aa9d6',x,y+.42,33.72,.98,.72,.04);b.cyl('#c9ced3',x,y+1.62,32.75,.03,.2);b.a('cyl','#c9ced3',x,y+1.6,32.95,.12,.04,.12);persona(b,x,y+.12,33.05,0,{k:'su',c:PELLE[x<-24?0:1],pe:PELLE[x<-24?0:1],g:'#33698f',lu:x>-24})}
 b.box('#d5dbe0',-22.4,y,33.2,.5,.55,1);b.a('cyl','#c9ced3',-22.4,y+.7,33.4,.02,.3,.02);persona(b,-21.85,y,33.35,-PI/2,{k:'man',c:'#f2b134',s:.72});
 /* cucina da campo e mensa: chi cucina, chi serve, la fila, chi mangia */
 b.box('#e8ecf0',-11.6,y,31.6,4.4,1.7,.1);b.box('#c0563b',-11.6,y+1.75,31.9,4.6,.08,1.1);for(const q of[-1,1])b.box('#e8ecf0',-11.6+q*2.2,y,32,.08,1.75,.9);b.box('#c9ced3',-11.6,y,33.5,4.2,.62,.5);b.box('#8b949c',-12.6,y,32.15,1.7,.55,.55);for(const x of[-13.05,-12.2]){b.cyl('#b9c0c7',x,y+.55,32.15,.27,.36);b.cyl('#c0563b',x,y+.88,32.15,.24,.03)}
 for(const[x,z,r,k,o]of[[-13.05,32.62,PI,'spa',{ma:(b,x,y,z)=>b.a('cyl','#c9ced3',x-.1,y,z+.1,.02,.6,.02,.5)}],[-12.2,32.62,PI,'man',{lu:1}],[-13.2,33.02,0,'av',{}],[-11.6,33,0,'man',{lu:1}],[-10.3,32.6,-PI/2,'av',{}]])persona(b,x,y,z,r,{c:'#fff',g:PCG.g,cu:1,k,...o});for(let i=0;i<5;i++)b.cyl(['#c0563b','#8cc06a','#f2b134'][i%3],-12.9+i*.62,y+.62,33.5,.18,.08);b.box('#3b8f5a',-9.9,y,32.2,.5,.9,.6);
 [['#c0392b',0],['#33698f',1],['#4c7a5a',0],['#6a4c93',1]].forEach(([c,l],i)=>persona(b,-14.35-i*.66,y,34.2+i*.03,PI/2,{c,lu:l,s:i===2?.72:1,ma:(b,x,y,z)=>0}));
 [[-12.9,35.5],[-10,35.5]].forEach(([x,z],i)=>{tavolo(b,x,z,2.2,.7);panca(b,x,z-.62,2.1);panca(b,x,z+.62,2.1);[[-.7,-1],[0,-1],[.7,-1],[-.7,1],[.6,1]].forEach(([dx,q],j)=>{if(i&&j===4)return;persona(b,x+dx,y,z+q*.68,q>0?PI:0,{k:'man',c:PERS[(i*3+j)%PERS.length],lu:j%2,s:j===2?.76:1,ma:(b,x,y,z)=>b.a('cyl','#c9ced3',x,y+.03,z+.05,.012,.16,.012,1.1)});b.cyl('#fff',x+dx,y+.55,z+q*.2,.13,.03);b.cyl('#c0563b',x+dx,y+.58,z+q*.2,.09,.02)});b.cyl('#6fc3ee',x,y+.55,z,.06,.24)});
 /* area gioco e magazzino */
 b.cyl('#8cc06a',-11.5,y-.05,39.9,1.95,.08);b.cyl('#f2d21f',-11.5,y-.045,39.9,1.55,.08);b.cyl('#8cc06a',-11.5,y-.04,39.9,1.45,.08);persona(b,-13.1,y,38.3,.9,{...PCG,k:'sal',lu:1});
 for(let i=0;i<6;i++)b.box(['#a5713f','#1f5fbf','#e8ecf0'][i%3],-9.1+(i%2)*.6,y+floor(i/2)*.42,37.6,.52,.4,.5);
 for(const[x,z]of[[-26.8,29.6],[-9.3,29.8],[-22.5,36.2]]){b.cyl('#cdd3d8',x,y,z,.06,4);b.box('#fff6cf',x,y+3.9,z,.8,.32,.18)}b.box('#f2b134',-25.4,y,28.4,.95,.7,.65);b.box('#33302c',-25.4,y+.7,28.4,.5,.05,.4);
});
nb(sbarra,b=>{for(let i=0;i<8;i++)b.box(i%2?'#fff':'#d3202a',.16+i*.27,-.04,0,.27,.08,.07)});
cartello('INGRESSO MEZZI',2.5,.34,-22.95,41.66,'#1746a2',YC,2.1);cassa('PERSONE',1.05,.26,-19.85,y+1.78,41.68,0,'#0a8a43');cassa('SEGRETERIA',2.2,.4,-17.2,y+2.2,37.75);cassa('INFERMERIA',2.2,.4,-19.1,y+2.2,32.1,0,'#fff','#1179b5');cassa('BAGNI',1.4,.3,-26.35,y+2.12,33.82);cassa('DOCCE',1.4,.3,-24.05,y+2.12,33.82);cassa('CUCINA E MENSA',2.8,.36,-11.6,y+2.02,32.5,0,'#8f3d28');cartello('AREA GIOCO',1.4,.32,-11.5,37.8,'#3b7a2f',YC,1.1);cassa('GUARDIANIA',1.05,.24,-21.15,y+1.55,41.43,0,'#1746a2')}
posa(g=>cassone(g,'pc'),-7.95,YC,39.65,PI/2,.95);
const bim2=gioco(CE2,YC);
/* la giornata del campo: ognuno fa il suo giro */
{const F1={c:'#e07a5f',g:'#4c4a48',pe:'#f0c9a4',h:'#6b4426',lu:1},PA={c:'#33698f',g:'#6a5641',pe:'#d9a07a',h:'#1f1a18'},siede=(b,o)=>persona(b,0,0,0,0,{...o,k:'man'}),A=(P,o,off,v,alt)=>attore('ricovero',YC,P,o,off,v,alt);
 const FAM=[[-19.85,45,1,PI,'h'],[-19.85,41],[-17.9,40.15,6,PI],[-19.4,40],[-19.9,36.4],[-22.3,35.6],[-22,31.7],[-24.2,31.1,9,PI,'h'],[-22,31.6],[-21.9,35],[-15.8,35.2],[-13.4,34.1,4,PI],[-14.6,34.9],[-14.7,37.2],[-19.6,38],[-19.85,41]];
 A(FAM,{...F1,z:'#e8590c'},4);A(FAM.map((a,i)=>[a[0]+(i===7?0:.45),a[1]+(i===2?.35:.1),...a.slice(2)]),{c:'#f2b134',g:'#33698f',pe:'#f0c9a4',h:'#b58a4c',s:.7},3.6);
 A([[-24.2,31.1,6,PI,'h'],[-22,31.7],[-22,35],[-24.6,34.7,5,PI,'h'],[-22,35.1],[-21.9,31.6]],{...PA,k:'por',cas:'#fff'},2);
 A([[-11.9,31.05,7,PI,'h'],[-9,31.2],[-8.8,34.4],[-11.4,34.15,4,PI],[-8.5,34.9],[-8.4,36.7],[-9.4,36.18,8,PI,'siede'],[-8.4,36.7],[-8.6,31.3]],{c:'#4c7a5a',g:'#34435e',pe:'#a86f4b',h:'#1f1a18'},9,.95,{siede});
 A([[-8.15,37.3,2,0],[-8.3,36.9],[-8.5,33],[-9.2,32.9,2,-PI/2],[-8.4,33.2],[-8.3,36.8]],{...PCG,k:'por',cas:'#a5713f'},0,1.1);A([[-8.15,37.3,2,0],[-8.2,36.8],[-8.4,33],[-9.2,32.9,2,-PI/2],[-8.3,33.2],[-8.2,36.7]],{...PCG,k:'por',cas:'#1f5fbf'},11,1.1);
 A([[-18.5,34.7,3,PI],[-18.6,37],[-19.3,39,3,PI/2],[-19.2,37]],{...MISE},2);
 A([[-22.9,34.9,3,-PI/2],[-26.9,34.9,4,PI],[-27.8,36.3],[-23.2,36.4]],{...PCG,ma:(b,x,y,z)=>{b.a('cyl','#8a5a36',x,y,z,.02,1,.02);b.box('#7ec8f0',x,y-.55,z,.3,.12,.08)}},0,.8);
 A([[-16,31.05,5,PI,'h'],[-18,31.3],[-22,31.8],[-22,35.2],[-26.9,34.7,5,PI,'h'],[-21.9,35.3],[-21.8,31.7],[-18,31.2]],{c:'#8fb0c4',g:'#4c4a48',pe:'#f3d3b5',h:'#e2e2e2',lu:1},14,.8);
 /* chi usa la carrozzina va al bagno accessibile */
 const car=viv(b=>{persona(b,0,.06,0,0,{k:'sed',c:'#c0392b',g:'#34435e',pe:'#d9a07a',h:'#3a2a20'});b.box('#22272d',0,.28,0,.38,.05,.38);b.box('#22272d',0,.3,-.18,.38,.42,.05);for(const q of[-1,1]){b.a('cyl','#33302c',q*.25,.25,-.03,.25,.04,.25,0,0,PI/2);b.a('cyl','#c9ced3',q*.25,.25,-.03,.2,.05,.2,0,0,PI/2);b.a('cyl','#33302c',q*.18,.08,.3,.08,.04,.08,0,0,PI/2)}});
 ATT.push(Object.assign(car,{G:percorso([[-21.4,36.4,3,0],[-25.6,35.8],[-25.78,34.9,5,PI],[-25.4,36.2],[-21.6,37]],.8),off:0,y:YC,luogo:'ricovero',alt:{}}));
 for(let i=0;i<2;i++)attore('ricovero',YC,[[-13.2,41.2],[-9.7,41.1],[-9.4,38.4],[-13.3,38.7]],{c:['#c0392b','#2e86ab'][i],g:'#34435e',pe:PELLE[i],h:CAP[i],s:.68,lu:i},i*3.2,1.9)}
/* il Defender entra, si ferma alla sbarra e in cucina, poi esce */
const jeep=defender(gr(0,-60,0)),cJ=new T.CatmullRomCurve3([[-23.1,41.3],[-23.2,39.5],[-24,38.3],[-25.2,38],[-26,38.7],[-25.9,39.7],[-24.9,40.4],[-23.7,40.8],[-23.1,41.9],[-22.2,43.2],[-20.4,43.9],[-15,44],[-10.4,44.3],[-8.2,45],[-6.3,44.5],[-6.2,43.2],[-7.9,42.5],[-10.6,43],[-15,43.05],[-20,43.1],[-22.2,43.3],[-23,42.8]].map(([x,z])=>new T.Vector3(x,0,z)),true),JL=cJ.getLength(),JPT=(x,z)=>{let b=0,m=1e9;for(let i=0;i<=600;i++){const p=cJ.getPointAt(i/600),d=hypot(p.x-x,p.z-z);if(d<m){m=d;b=i/600}}return b*JL},JS=[[JPT(-22.98,42.9),4],[JPT(-25.3,38),5]].sort((a,b)=>a[0]-b[0]),JV=1.7;let jD=JL*.6,jP=0,jI=0;
const vapC=new Pt(40,0,p=>{p.x=pick([-13.05,-12.2])+R(-.15,.15);p.z=32.2;p.y=YC+1;p.m=p.l=R(1,2);p.s=.3;p.r=p.g=p.b=.95;p.a=.3},(p,d)=>{const k=1-p.l/p.m;p.y+=d*.7;p.s=.3+k*.8;p.a=.35*(1-k)}),docA=new Pt(tel?60:100,0,p=>{const x=pick([-24.63,-23.48]);p.x=x+R(-.13,.13);p.z=32.98+R(-.1,.12);p.y=YC+1.55;p.m=p.l=.45;p.s=.09;p.r=.75;p.g=.9;p.b=1;p.a=.9},(p,d)=>{p.y-=d*3.2}),vapD=new Pt(24,0,p=>{p.x=pick([-24.63,-23.48])+R(-.3,.3);p.z=33;p.y=YC+1;p.m=p.l=R(1.5,2.5);p.s=.4;p.r=p.g=p.b=1;p.a=.2},(p,d)=>{const k=1-p.l/p.m;p.y+=d*.45;p.s=.4+k*.9;p.a=.25*(1-k)});
/* un punto visto dal fuoristrada: quanto è avanti, quanto è di lato. Se qualcuno attraversa davanti, il fuoristrada si ferma */
const daJeep=(x,z)=>{const r=jeep.rotation.y,a=x-jeep.position.x,b=z-jeep.position.z;return[a*cos(r)-b*sin(r),abs(a*sin(r)+b*cos(r))]},pedoni=()=>ATT.some(w=>{if(w.luogo!=='ricovero'||!w.g.visible)return false;const[a,l]=daJeep(w.g.position.x,w.g.position.z);return l<=.75&&a>1&&a<2.6});
let jFermo;nastroS(cJ.getPoints(60).map(p=>[p.x,p.z]).filter((p,i)=>i<60),.85);
function campo(t,dt){TANK.visible=!sel||sel.id==='sostanze';const v=!sel||sel===Z[11];if(!v){/* con un altro luogo aperto il fuoristrada del campo resta dentro: la strada è libera per i soccorsi */if(jFermo===undefined){let m=1e9;for(let i=0;i<400;i++){const p=cJ.getPointAt(i/400),d=hypot(p.x+25.6,p.z-38.2);if(d<m){m=d;jFermo=i/400}}}if(jD!==jFermo*JL){jD=jFermo*JL;const a=cJ.getPointAt(jFermo),q=cJ.getTangentAt(jFermo);appoggia(jeep,a.x,a.z,Math.atan2(-q.z,q.x));sbarra.rotation.z=0}}for(const p of[vapC,docA,vapD]){p.o.visible=sel===Z[11];if(p.o.visible)p.step(dt,1)}if(!v)return;
 lanciaP(palla2,CE2,YC,t+2,bim2);let near=0;if(dt){/* con i soccorsi in arrivo o in partenza il fuoristrada resta nel campo; se era fuori rientra subito */const chiama=PA.id==='ricovero'&&(PA.s<2||PA.z>0),s=JS[jI],g=(s[0]-jD+JL)%JL,V=JV*(chiama&&jeep.position.z>41.6?1.9:1),campoS=cJ.getPointAt(s[0]/JL).z<40;if(chiama&&jP<=0&&jeep.position.z<41&&jeep.position.x<-23.5&&jeep.position.x>-27)/* già dentro: aspetta lì */;else if(jP>0){if(!(chiama&&campoS)){jP-=dt;if(jP<=0)jI=(jI+1)%JS.length}}else if(g<V*dt*1.5)jP=chiama&&!campoS?.05:s[1];else if(!pedoni())jD=(jD+V*dt)%JL}
 const u=jD/JL,a=cJ.getPointAt(u),q=cJ.getTangentAt(u);appoggia(jeep,a.x,a.z,Math.atan2(-q.z,q.x));const dz=hypot(a.x+23.1,a.z-41.4);near=dz<2.6&&!(jP>1.2&&dz<2.6)?1:0;sbarra.rotation.z=mix(sbarra.rotation.z,near*1.35,dt?min(1,dt*4):1)}
/* ================= luoghi 13-24 ================= */
const luceX=new T.PointLight('#ffd9a0',0,16,1.3);S.add(luceX);
/* 13 caldo */
nb(S,b=>{const y=3.72;b.cyl('#e2d2ad',-47,3.5,27,4.8,.24);b.in(-49.6,y,28,0,2.3);b.cyl('#6e4e34',0,0,0,.14,1.5);b.a('cyl','#6e4e34',.3,1.45,.05,.07,.7,.07,0,0,-.7);b.a('cyl','#6e4e34',-.3,1.45,.05,.07,.7,.07,0,0,.7);[[0,2.1,0,.95,'#5c8a3a'],[.75,1.85,.2,.68,'#6b9a43'],[-.7,1.9,.25,.68,'#547f35'],[.05,1.8,-.7,.68,'#4c7631'],[.1,2.65,.05,.62,'#78a84c'],[.5,2.3,-.5,.6,'#639040'],[-.5,2.35,-.4,.6,'#5c8a3a']].forEach(([x,yy,z,r,c])=>b.a('ico',c,x,yy,z,r,r*.8,r,0,x*9,0,.3));b.out();
 b.in(-46.6,y,24.4,-.35);b.box('#8a5a36',0,.24,0,1.9,.08,.45);b.box('#8a5a36',0,.44,-.22,1.9,.3,.06);for(const q of[-.8,.8])b.box('#333',q,0,0,.08,.24,.4);b.out();persona(b,-47,y+.04,24.55,-.35,{k:'sed',c:'#d9d4c7',h:'#e2e2e2',lu:1,g:'#4c4a48'});persona(b,-46.05,y,24.95,-2.2,{k:'man',c:'#2e86ab',ma:(b,x,y,z)=>b.cyl('#9fdcf5',x,y-.02,z+.05,.045,.16)});
 b.cyl('#9aa3ab',-44.6,y,29.2,.28,.8);b.cyl('#6fc3ee',-44.6,y+.78,29.2,.22,.05);b.cyl('#777',-44.6,y+.75,28.98,.03,.36);b.box('#777',-44.6,y+1.08,29.07,.05,.05,.24);b.box('#777',-44.6,y+1.02,29.17,.045,.07,.045);b.cyl('#c0392b',-45.4,y,25.6,.16,.08);b.cyl('#6fc3ee',-45.4,y+.07,25.6,.13,.03);
 b.box('#f4f6f8',-43.4,y,26,1.1,5,.3);b.cyl('#f4f6f8',-43.4,y+.2,26.18,.42,.2);b.a('sph','#d3202a',-43.4,y+.75,26.2,.4,.4,.16);for(let i=0;i<7;i++)b.box('#444',-43.12,y+1.5+i*.5,26.17,.24,.05,.03);b.box('#dfe5ea',-43.4,y+1,26.16,.34,3.7,.03)});
/* prima giocano al sole, poi con il caldo vanno all'ombra e bevono */
const OMB=[[-45.2,27.4,-44.6,25.2,0,b=>persona(b,0,0,0,0,{k:'cam',c:'#c0392b',h:'#3a2a20'})],[-47.5,30.7,-45.6,24.2,.06,b=>persona(b,0,0,0,0,{k:'cam',c:'#f2b134',s:.72})],[-49.2,30.1,-48.7,24.6,.1,b=>persona(b,0,0,0,0,{k:'cam',c:'#3b8f5a',lu:1,s:.72})],[-46,30.1,-44.5,24.7,.04,b=>bestia(b,0,0,0,0,1,'#b58a4c')]].map(([a,b,c,d,k,f])=>({...viv(f),a,b,c,d,k}));
const merc=nb(gr(-43.4,4.72,26.2),b=>b.box('#d3202a',0,0,0,.24,3.5,.05));const soleX=new T.Mesh(new T.SphereGeometry(1,24,16),new T.MeshBasicMaterial({color:'#ffe680',fog:false}));soleX.position.set(-51,16,14);S.add(soleX);

/* 14 siccità */
const RUB=[-53.42,0,-.3],TAN=['#2e86ab','#f2b134','#ffffff','#e07a5f'];
[0,1,2,3].forEach(i=>{const o={c:['#6a4c93','#3b8f5a','#c0392b','#33698f'][i],g:'#4c4a48',pe:PELLE[i],h:CAP[i],lu:i%2,s:i===2?.8:1},tan=(b,x,z)=>{b.box(TAN[i],x,0,z,.24,.32,.2);b.box(TAN[i],x,.32,z,.1,.05,.08)};
 /* quattro posti in fila, 5 secondi a turno; con la tanica piena si torna indietro */
 const p=[[-56.2,2.5],[-55.5,1.85],[-54.8,1.2],[-53.95,.15]];attore('siccita',3.72,[...p.map(([x,z],j)=>[x,z,4,j===3?2.3:2.4,j===3?'riempi':0]),[-54.9,-.9],[-57.2,-.6],[-57.6,1.6]],{...o,ma:(b,x,y,z)=>{b.box(TAN[i],x,y-.36,z,.2,.3,.24);b.box(TAN[i],x,y-.07,z,.08,.06,.1)}},i*5,1,{riempi:b=>{persona(b,0,0,0,0,{...o,k:'gin'});tan(b,.05,.68)}})});
const acqR=new Pt(46,0,p=>{p.x=RUB[0]+R(-.02,.02);p.z=RUB[2]+R(-.02,.02);p.y=4.42;p.m=p.l=R(.2,.3);p.s=.13;p.r=.55;p.g=.82;p.b=1;p.a=.95},(p,d)=>{p.y-=d*1.9;if(p.y<4.02){p.y=4.02;p.a*=.6}});
const bacino=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshPhysicalMaterial({color:'#3f93b8',roughness:.12,clearcoat:.5,envMapIntensity:1.4}));bacino.rotation.x=-PI/2;bacino.position.set(-54.5,3,-8);S.add(bacino);onda(bacino.material);
nb(S,b=>{const y=3.72;posa(actros,-51.5,y,-1,.35);vol(b,-53.05,y,.35,-2.4,'man');
 b.cyl('#c9ced3',RUB[0],y+.72,RUB[2],.05,.12);b.a('cyl','#c9ced3',RUB[0]+.18,y+.8,RUB[2]-.07,.04,.42,.04,0,-.35,PI/2);b.box('#d3202a',RUB[0],y+.86,RUB[2],.14,.03,.04);b.box('#8b949c',-50.4,y,-10.6,.5,2.2,.5);b.box('#fff',-50.4,y+2.1,-10.35,1.2,.8,.06);b.a('cyl','#3f93b8',-50.4,y+2.5,-10.3,.2,.03,.2,PI/2);b.a('con','#3f93b8',-50.4,y+2.72,-10.3,.17,.24,.03)});
/* 15 incendio in casa */
{const g=gr(17,3.72,49.4);nb(g,b=>{b.box('#b9aa92',0,-1,0,6.2,1,3.8);for(let f=0;f<3;f++){b.in(0,f*1.75,0);interno(b,6.2,3.8,1.63,['#efe2c6','#f0dcc0','#dfe3ea'][f],'#a87848',b=>{b.box('#e9dcc2',0,0,-.55,.1,1.63,2.6);if(!f){b.box('#5a3825',-1.6,0,-1.8,.8,1.3,.08);for(let i=0;i<6;i++)b.box('#9a8f80',1+i*.32,0,-1.2,.32,.22*(i+1),1)}
   if(f===1){b.box('#e8ecf0',-2.5,0,-1.5,.8,.8,.6);b.box('#33302c',-1.6,0,-1.5,.8,.8,.6);b.box('#222',-1.6,.8,-1.5,.5,.12,.4);b.box('#8a5a36',-1.7,.55,.2,1.1,.07,.7);b.box('#8a5a36',-1.7,0,.2,.12,.56,.12);b.box('#eae6dc',2.1,0,-.8,1.2,.4,1.9);b.box('#3b6ea5',2.1,.4,-.5,1.24,.08,1.3);b.box('#9fdcf5',.17,0,.95,.14,.1,.8);}
   if(f===2){b.box('#7d5433',-2,0,-1.5,1.4,1.3,.45);b.box('#3b6ea5',1.8,0,-1.2,1.7,.45,.7);}});b.out()}b.in(0,5.25,-.2);tetto(b,6.2,3.8,0,'#a3492f');b.out()})}
const portaF=gr(17,5.47,50.2);nb(portaF,b=>b.box('#7b4a34',0,0,.45,.08,1.35,.9));
posa(g=>cassone(g,'vf'),21.5,3.72,53.6,2.75);const SCALA=[[21.6,5.3,53.5],[18.5,8.05,51.55]];
const ladderCasa=gr(21.6,5.3,53.5);nb(ladderCasa,b=>{for(const q of[-1,1])b.cyl('#c9ced3',q*.26,0,0,.05,1);for(let n=0;n<12;n++)b.a('cyl','#8b949c',0,n/12,0,.028,.52,.028,0,0,PI/2)});ladderCasa.visible=false;ladderCasa.name='scala dei Vigili del fuoco';
const basketCasa=gr(0,-60,0);nb(basketCasa,b=>{b.box('#8b949c',0,-.08,0,.93,.12,.76);for(const q of[-1,1]){b.box('#c9ced3',q*.43,0,0,.055,.7,.76);b.box('#c9ced3',0,.66,q*.36,.93,.055,.055)}b.box('#c9ced3',.43,.2,0,.055,.4,.76)});basketCasa.visible=false;basketCasa.name='scala dei Vigili del fuoco';
const baseScalaV=new T.Vector3(21.6,5.3,53.5),upScalaV=new T.Vector3(0,1,0),tipScalaV=new T.Vector3,dirScalaV=new T.Vector3;
const casaPers=[{x:17.9,y:7.22,z:50.4,o:{c:'#f2b134',lu:1}},{x:18,y:5.47,z:50.3,o:{c:'#c0392b'}}].map(p=>({...p,w:viv(b=>persona(b,0,0,0,0,{...p.o,k:'cam'}))}));
const casaSan=[0,1].map(i=>viv(b=>persona(b,0,0,0,0,{...MISE,lu:i,k:'por',cas:'#d3202a'})));
let casaRecT=0;
nb(S,b=>{const y=3.72;b.cyl('#8b949c',21.6,5.2,53.5,.32,.16);
 persona(b,18.5,y,53.6,-2.45,{...VVF,k:'naso',ma:lancia});persona(b,19.1,y,54.1,-2.45,{...VVF,k:'naso'});persona(b,20.4,y,54.6,-1.4,{...VVF,k:'spa'});persona(b,14.6,y,53.4,2.4,{k:'tel',c:'#6a4c93',lu:1});persona(b,15.5,y,52.5,.4,{k:'pia',c:'#3b8f5a'});persona(b,15.1,y,52.8,.4,{c:'#e07a5f',s:.72})});
const acqC=getto([18.25,4.65,53.3],[15.3,6.15,49.4],1.1,110,.5),pompS=viv(b=>persona(b,0,0,0,0,{...VVF,k:'sca'}));tubo([[20.6,4.2,54],[20,3.8,54.6],[19.3,4.2,54.3],[18.4,4.6,53.5]]);
/* 16 gas: finestre e porta vere, il gas riempie la stanza ed esce quando si aprono */
/* la casa sta indietro rispetto alla strada che scende dal passaggio a livello */const GX=50.8,GZ=21,GY=3.72,FI=[-1.3,1.05],DGZ=GZ-17.4;INGOMBRI.push([GX,GZ,0,5.6,4]);
nb(S,b=>{b.in(GX,GY,GZ);const m='#f3e6cc',w=5.4;b.box('#b9aa92',0,-1,0,w,1,3.8);b.box('#c79a68',0,-.02,0,w,.04,3.8);
 /* muro in fondo con due finestre aperte nella parete */b.box(m,0,0,-1.84,w,1,.12);b.box(m,0,1.8,-1.84,w,.25,.12);for(const[a,c]of[[-2.7,-1.85],[-.75,.5],[1.6,2.7]])b.box(m,(a+c)/2,1,-1.84,c-a,.8,.12);for(const x of FI){b.box('#fff',x,.95,-1.84,1.24,.07,.2);b.box('#fff',x,1.78,-1.84,1.24,.07,.2);for(const q of[-1,1])b.box('#fff',x+q*.585,1,-1.84,.07,.8,.2)}
 b.box(m,-2.64,0,0,.12,2.05,3.8);/* muro a destra con la porta */b.box(m,2.64,0,-.8,.12,2.05,2.2);b.box(m,2.64,0,1.62,.12,2.05,.56);b.box(m,2.64,1.6,.82,.12,.45,1.05);for(const z of[.3,1.34])b.box('#7b4a34',2.64,0,z,.18,1.62,.07);b.box('#7b4a34',2.64,1.58,.82,.18,.07,1.1);b.box('#cbbca2',2.95,-.06,.82,.6,.06,1);
 /* tetto tagliato: si vede tutta la stanza */b.a('box','#b2543a',0,2.42,-1.1,w+.5,.1,2.1,-.42);b.box('#a3492f',0,2.8,-.16,w+.5,.12,.2);b.box('#8f5a3c',0,2.02,-1.95,w+.3,.08,.25);
 b.box('#e8ecf0',-2.2,0,-1.42,.8,.85,.7);b.box('#33302c',-1.35,0,-1.42,.85,.85,.7);b.box('#5b646b',-1.35,.2,-1.06,.6,.4,.02);for(const q of[-.2,.2])b.cyl('#111',-1.35+q,.85,-1.42,.13,.05);b.cyl('#c9ced3',-1.15,.9,-1.42,.16,.16);b.box('#e8ecf0',-.5,0,-1.42,.8,.85,.7);
 b.box('#fff',2.15,1,-1.66,.55,.75,.3);b.cyl('#c9ced3',2.15,1.75,-1.66,.08,.3);b.box('#f2d21f',.15,.35,-1.75,.06,.55,.06);b.box('#d3202a',.15,.6,-1.66,.24,.07,.07);b.box('#8a5a36',.9,.62,-.1,1.3,.08,.8);for(const q of[.4,1.4])b.box('#8a5a36',q,0,-.1,.1,.62,.6);b.cyl('#fff',.7,.7,-.1,.14,.03);b.cyl('#fff',1.15,.7,0,.14,.03);
 b.out();b.box('#c9ced3',54.3,GY,15.7+DGZ,.5,.8,.35);b.box('#f2d21f',54.3,GY+.3,15.89+DGZ,.3,.3,.04)});
const matVe=new T.MeshPhysicalMaterial({color:'#bfe6fb',transparent:true,opacity:.55,roughness:.08,metalness:0});
const ante=[];for(const x of FI)for(const q of[-1,1]){const g=gr(GX+x+q*.55,GY+1.02,GZ-1.86);nb(g,b=>{for(const y of[0,.7])b.box('#fff',-q*.27,y,0,.54,.06,.05);for(const e of[.03,.51])b.box('#fff',-q*e,0,0,.06,.76,.05)});const v=new T.Mesh(G.box,matVe);v.scale.set(.46,.68,.02);v.position.set(-q*.27,.38,0);g.add(v);ante.push({g,q})}
const portaG=gr(GX+2.66,GY,GZ+.32);nb(portaG,b=>{b.box('#a5673f',0,0,.5,.07,1.56,1);b.box('#8a5232',.04,.15,.5,.02,.5,.7);b.box('#8a5232',.04,.8,.5,.02,.55,.7);b.a('sph','#d8b04a',.07,.78,.88,.05,.05,.05)});
/* rilevatore di gas: luce rossa, poi verde */
const ril=new T.Mesh(G.box,new T.MeshBasicMaterial({color:'#f0001c',toneMapped:false}));ril.position.set(GX-.12,GY+1.62,GZ-1.75);ril.scale.set(.16,.16,.05);S.add(ril);nb(S,b=>b.box('#fff',GX-.12,GY+1.48,GZ-1.77,.36,.28,.05));
const USC=[[[[49.9,16.75],[50.9,18.6],[52.6,18.25],[54.6,18.3],[54.7,20.2]],.2,{c:'#2e86ab',s:1.05}],[[[51.1,18.3],[52.6,18.25],[54.6,18.3],[55.7,20]],.12,{c:'#e07a5f',lu:1}],[[[52,18.7],[52.7,18.25],[54.7,18.3],[56.5,20.3]],.06,{c:'#f2b134',s:.72}]].map(([P0,k,o],i)=>{const P=P0.map(p=>[p[0],p[1]+DGZ]),z={pe:PELLE[1],h:CAP[0],g:'#34435e',...o},w={...viv(q=>persona(q,0,0,0,0,{k:'cam',...z})),P,k};if(!i){w.tel=gr(54.7,GY,20.2+DGZ);nb(w.tel,q=>persona(q,0,0,0,.1,{...z,k:'tel'}))}return w});
const VIEG=[[GX+FI[0],GY+1.45,GZ-2.1],[GX+FI[1],GY+1.45,GZ-2.1],[GX+3,GY+1,GZ+.82]];
const gasP=new Pt(tel?130:190,0,p=>{const q=Z[15].q;if(q>.35){p.l=.2;p.a=0;p.s=0;return}p.x=GX+R(-2.4,2.4);p.z=GZ+R(-1.4,1.5);p.y=GY+R(.25,1.75);p.m=p.l=R(2,4.5);p.s=R(1,1.7);p.r=.86;p.g=.86;p.b=.2;p.a0=R(.24,.4);p.a=0;p.u=-1;p.f=R(6)},(p,d)=>{const q=Z[15].q;if(!p.s)return;if(p.u<0&&q>.25+p.f*.03){p.u=floor(R(3));p.m=p.l=9;p.v=0;p.a1=max(p.a,.16)}
 if(p.u<0){const k=1-p.l/p.m;p.x+=sin(tempo*.9+p.f)*d*.25;p.y+=cos(tempo*.7+p.f*2)*d*.12;p.a=p.a0*ss(0,.15,k)*ss(1,.85,k)}
 else{const e=VIEG[p.u];if(!p.v){const dx=e[0]-p.x,dy=e[1]-p.y,dz=e[2]-p.z,D=hypot(dx,dy,dz),h=d*2.3/max(D,.1);p.x+=dx*h;p.y+=dy*h;p.z+=dz*h;p.s=max(.7,p.s-d*.5);if(D<.35)p.v=1}else{if(p.u===2)p.x+=d*1.5;else p.z-=d*1.5;p.y+=d*.8;p.s+=d*.9;p.a1-=d*.17;if(p.a1<=0)p.l=0}p.a=max(0,p.a1)}});
const tarG=document.createElement('b');tarG.className='avviso';tarG.hidden=true;$('targhe').append(tarG);
/* 17 blackout */
const vetri=[];{const luceF=(x,y,z,ry,w,d,pi)=>{const g=gr(x,y,z);g.rotation.y=ry;const b=new B,nx=max(1,floor(w/1.45));for(let f=0;f<pi;f++)for(let i=0;i<nx;i++)if(f||i!==floor(nx/2))b.box('#ffd77a',(i-(nx-1)/2)*w/nx,f*1.55+.42,d/2+.05,.44,.78,.05);const m=new T.Mesh(b.geo(),new T.MeshBasicMaterial({vertexColors:true}));g.add(m);vetri.push(m)};
 [[36.4,37.6,.25,3,2.8,3],[44,37.8,-.25,3,2.8,2],[40.3,36.2,0,3.2,2.8,3]].forEach(([x,z,r,w,d,p])=>{const g=gr(0,0,0);nb(g,b=>edificio(b,x,3.72,z,r,w,d,p));luceF(x,3.72,z,r,w,d,p)});
 nb(S,b=>{b.in(40.2,3.72,41.4);b.box('#b9aa92',0,-1,0,4.8,1,3.2);interno(b,4.8,3.2,1.8,'#e6d9c2','#9c7450',b=>{b.box('#3b6ea5',-1.4,0,-1,1.6,.45,.7);b.box('#3b6ea5',-1.4,.45,-1.28,1.6,.42,.16);b.box('#e8ecf0',1.9,0,-1.2,.75,1.45,.65);b.box('#8a5a36',.4,.5,-.1,1.1,.07,.7);b.box('#8a5a36',.4,0,-.1,.12,.5,.12);b.box('#b5322a',.65,.57,-.2,.36,.24,.12);persona(b,-.5,0,.3,.9,{k:'av',c:'#c0392b'});persona(b,1.2,0,.3,-1.2,{c:'#6a4c93',lu:1});persona(b,-1.5,.2,-.75,.2,{k:'giu',c:'#f2b134',s:.72});b.a('cyl','#333',-.1,.78,.62,.05,.2,.05,PI/2,0,-.8)});b.in(0,1.8,-.1);tetto(b,4.8,3.2,0,'#a3492f');b.out();b.out();for(const x of[36.6,43.9])b.cyl('#2d3b45',x,3.7,43.4,.06,2.6)})}
const lampB=[36.6,43.9].map(x=>{const m=new T.Mesh(G.sph,new T.MeshBasicMaterial({color:'#ffe9a8'}));m.position.set(x,6.45,43.4);m.scale.setScalar(.26);S.add(m);return m});
const fascio=new T.Mesh(new T.ConeGeometry(.55,1.7,20,1,true),new T.MeshBasicMaterial({color:'#fff0b8',transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));fascio.position.set(40.85,4.45,42.35);fascio.rotation.set(0,0,PI/2+.15);S.add(fascio);
/* 18 scuola: l'edificio sta in un gruppo suo e si apre in sezione soltanto mentre i Vigili del fuoco controllano le aule (provaScuola) */
const scuolaG=gr(0,0,0);INGOMBRI.push([-2,49.8,0,9,4]);nb(scuolaG,b=>{const y=3.72;edificio(b,-2,y,49.8,0,9,4,2,{m:'#f0c98a',p:'#33698f',t:'#a3492f'});b.box('#f5ead6',-2,y,52.1,2.2,2.1,.5);b.box('#3a5a74',-2,y,52.3,1.5,1.7,.2);b.box('#f5ead6',1.6,y,51.95,1.5,1.95,.4);b.box('#3a5a74',1.6,y,52.1,1.05,1.6,.2);b.box('#0a8a43',1.6,y+1.68,52.17,.9,.2,.03);b.box('#0a8a43',-2,y+1.78,52.37,.9,.2,.03)});
nb(S,b=>{const y=3.72;b.in(5.3,y,54.6);b.cyl('#9aa3ab',0,0,0,.06,2.4);b.out();for(let i=0;i<5;i++)b.box('#fff',-6.8+i*.5,y+.01,54.8,.4,.02,.4);b.box('#d9a441',-7.2,y,53.6,.1,1.4,1.4);b.box('#d9a441',-6,y+1.35,53.6,2.5,.08,.1);vol(b,6.2,y,55.6,-1.3,'su')});
cassa('SCUOLA',3,.62,-2,6.55,51.98,0,'#33698f',undefined,scuolaG);cassa(['PUNTO DI','RACCOLTA'],1.7,1,5.3,6,54.67,0,'#0a8a43');cartello(['PROVA DI','EVACUAZIONE'],2,.9,-6.4,52.7,'#0b3a75',3.72,1.3);
/* 19 sostanze pericolose */
const TUTA={div:1,c:'#c6d62f',g:'#c6d62f',e:'#c6d62f',gu:'#22272d',s:1.08,pe:'#9fb6c8'};
const TANK=gr(0,0,0);nb(TANK,b=>{const y=3.75;b.in(55,y+.75,-19.6,.35,1.15,-1.35);camion(b,'#2b6fd1');b.ru[b.ru.length-1].ing[4]='rovesciata';b.a('cyl','#d9dfe4',-.6,1.1,0,.6,2.3,.6,0,0,PI/2);b.a('sph','#d9dfe4',-1.75,1.1,0,.25,.6,.6);b.box('#ff8a1a',-1,.75,.62,.6,.4,.03);b.box('#111',-1,.94,.64,.6,.03,.03);b.out();});
nb(S,b=>{const y=3.75;
 b.cyl('#b9c46a',53.4,y-.06,-17.8,1.5,.06);persona(b,50.9,y,-15.9,2.4,{...TUTA,k:'naso',ma:lancia});persona(b,50.3,y,-15.3,2.4,{...TUTA,k:'naso'});persona(b,54.7,y,-15.4,PI+.35,{...TUTA,k:'naso',ma:lancia});persona(b,53.1,y,-18.35,.9,{...TUTA,k:'spa',ma:(b,x,y,z)=>{b.a('cyl','#8a5a36',x-.1,y-.12,z+.1,.02,.9,.02,.8);b.box('#33302c',x-.1,y-.5,z+.38,.26,.02,.3)}});persona(b,49.7,y,-14.3,.9,{...VVF,k:'tel'});for(let i=0;i<6;i++){const x=48.6+i*1.5,z=-13.6;b.cyl('#ddd',x,y,z,.05,.9)}b.box('#d3202a',52.3,y+.75,-13.6,7.6,.1,.03);b.box('#fff',52.3,y+.62,-13.6,7.6,.1,.03);
 posa(g=>cassone(g,'vf'),48.75,y,-15.9,PI/2);edificio(b,59.2,H(59.2,-12.6),-12.4,-.5,2.8,2.6,2,{m:'#e9c98f'})});
const acqD=getto([51.25,4.7,-16.25],[53.6,4.9,-18.6],.5,90,.75,.24),acqE=getto([54.55,4.7,-15.85],[53.9,5,-18.3],.5,70,.7,.24);tubo([[49.1,4.3,-15.6],[49.5,3.82,-15.4],[50.1,4.1,-15.3],[50.85,4.65,-15.85]]);tubo([[49.1,4.3,-14.9],[50.5,3.82,-14.8],[53,3.82,-14.7],[54.3,4,-14.9],[54.65,4.65,-15.35]]);
/* due operatori portano il materiale assorbente alla perdita e tornano indietro */
attore('sostanze',3.75,[[49.4,-16.4,2,PI*.7],[51,-17.4],[52.1,-18.2,4,1,'gin'],[51,-17.2]],{...TUTA,k:'por',cas:'#f2b134'},0,.8,{gin:(b,o)=>{persona(b,0,0,0,0,{...TUTA,k:'gin'});b.box('#f2b134',-.4,0,.1,.3,.24,.3)}});
attore('sostanze',3.75,[[49.6,-14.7,2,1.2],[55.6,-14.6],[56.4,-16.6,3,PI,'gin'],[55.7,-14.5]],{...TUTA,k:'por',cas:'#e8ecf0'},5,.8,{gin:b=>persona(b,0,0,0,0,{...TUTA,k:'gin'})});
const nube=new Pt(tel?80:120,0,p=>{p.x=53.4+R(-.8,.8);p.z=-18+R(-.8,.8);p.y=4;p.m=p.l=R(3,6);p.s=1.2;p.q=R(.6,1.3);p.r=.74;p.g=.8;p.b=.34},(p,d)=>{const k=1-p.l/p.m;p.y+=d*.55*p.q*(1-k);p.x+=d*1.5*p.q*k*1.6;p.z-=d*.9*p.q*k;p.s=1.4+k*4.4;p.a=.4*ss(0,.1,k)*(1-k)});
const chimFam=[{x:57.6,z:-8.6,o:{c:'#c0392b'}},{x:58.3,z:-8.8,o:{c:'#f2b134',s:.75}},{x:60.5,z:-8.9,o:{c:'#33698f',lu:1}}].map(p=>({...p,w:viv(b=>persona(b,0,0,0,0,{...p.o,k:'cam'}))}));
const chimSan=[0,1].map(i=>viv(b=>persona(b,0,0,0,0,{...MISE,lu:i,k:'por',cas:'#d3202a'})));
const chimStop=cassa(['ATTENDERE IL CESSATO ALLARME','NON USCIRE SENZA INDICAZIONI'],2.8,.78,58.9,6.2,-10.3,0,'#c44a00');chimStop.visible=false;
const chimValut=cassa(['SQUADRE DI SOCCORSO SANITARIO','IN ATTESA IN ZONA SICURA'],2.8,.8,50.4,6.15,-6.7,0,'#0b6b34');chimValut.visible=false;const chimCessato=cassa(['CESSATO ALLARME','COMUNICATO DALLE AUTORITÀ'],2.8,.78,58.9,6.2,-10.3,0,'#0a8a43');chimCessato.visible=false;let chimRif=0,chimFase=0,chimHad=false,chimCam=false;
/* 20 animali */
nb(S,b=>{const y=3.72;edificio(b,-40.6,y,38.6,.5,3.6,2.8,1,{m:'#c0563b',t:'#7b4a34'});for(let i=0;i<9;i++){const a=2.2+i*.42;b.cyl('#8a5a36',-37+cos(a)*4.4,y,42+sin(a)*4.4,.07,.9);const m=a+.21;if(i<8)for(const h of[.35,.7])b.box('#a5713f',-37+cos(m)*4.32,y+h,42+sin(m)*4.32,1.85,.08,.05,-m-PI/2)}
 /* rimorchio per il cavallo, aperto sul lato: si vede l'animale salire */
 b.in(-34.4,y,40.2,-.2);b.box('#8b949c',0,.3,0,2.7,.08,1.4);b.box('#d8c274',0,.38,0,2.5,.05,1.2);b.box('#f4f6f8',0,.38,-.66,2.7,1.9,.06);b.box('#f4f6f8',1.32,.38,0,.06,1.9,1.36);b.box('#f4f6f8',0,.38,.66,2.7,.62,.06);b.box('#1f5fbf',0,.6,.695,2.7,.2,.02);b.box('#1f5fbf',0,.6,-.695,2.7,.2,.02);for(const x of[-1.32,0,1.32])b.box('#dfe3e8',x,1,.66,.07,1.28,.07);b.box('#f4f6f8',0,2.24,-.2,2.8,.07,1);b.box('#dfe3e8',0,2.24,.66,2.7,.07,.07);ruote(b,[-.4,.4],.66,.26,[-1.36,1.36,.75,2.3,0,1.2]);b.box('#666',1.75,.35,0,.9,.1,.12);b.out();posa(defender,-31.5,y,39.65,-.2);
b.cyl('#c0392b',-38.6,y,44.4,.2,.1);b.box('#d8c274',-39.6,y,43.6,.9,.6,.6);});
const cav=viv(b=>bestia(b,0,0,0,0,.92,'#8a5530','cav')),condC=viv(b=>vol(b,0,0,0,0,'cam',{e:0})),can=viv(b=>bestia(b,0,0,0,0,1.05,'#d9b382')),condD=viv(b=>vol(b,0,0,0,0,'cam',{lu:1,e:0})),gat=viv(b=>bestia(b,0,0,0,0,.72,'#e07f2e'));for(const w of[cav,can,gat])w.g.name='carico sul mezzo';
const rampaA=gr(-34.4-1.34*cos(.2),3.72+.34,40.2-1.34*sin(.2));rampaA.rotation.order='YXZ';nb(rampaA,b=>{b.box('#b98d6c',-.75,0,0,1.5,.06,1.2);for(let i=0;i<6;i++)b.box('#8a5a36',-.2-i*.24,.06,0,.05,.03,1.15)});
/* furgone per cani e gatti, con il portellone laterale aperto */
const furA=gr(-32.7,3.72,44.1);furA.rotation.y=.12;nb(furA,b=>{const c='#f4f6f8';b.box('#8b949c',-.3,.28,0,2.3,.1,1);b.box(c,-.3,.38,-.48,2.3,1,.05);b.box(c,-1.42,.38,0,.05,1,1);b.box(c,-.3,1.36,0,2.35,.07,1.04);b.box(c,-.35,1.28,.5,1.76,.23,.05);b.box(c,.6,.38,.48,.5,1,.05);b.box(c,-1.28,.38,.48,.3,1,.05);b.box(c,.84,.38,0,.05,1,1);b.box('#dfe3e8',-1.55,.42,.56,.6,.92,.05);b.box(c,1.12,.24,0,.62,.62,1.02);b.a('box',c,1,1.03,0,.5,.62,.98,0,0,-.42);b.a('box','#26313e',1.13,1.02,0,.38,.42,.86,0,0,-.42);b.box('#26313e',.72,.86,0,.36,.36,1.04);b.box('#c4242b',-.3,.24,.515,2.3,.09,.02);b.box('#fff6cf',1.44,.42,.32,.03,.14,.18);b.box('#fff6cf',1.44,.42,-.32,.03,.14,.18);ruote(b,[-.85,.95],.47,.24,[-1.46,1.47,.56]);b.box('#8b949c',-.4,.1,.72,1.1,.06,.42)});
pann(furA,fianco('trasa',1.7,.2,(g,w)=>testo(g,'TRASPORTO ANIMALI',w/2,.1,.17,'#1c2b52',1.6)),-.35,1.395,.53);
/* trasportino del gatto */
const trasp=gr(-35.9,3.72,44.9);trasp.name='carico sul mezzo';nb(trasp,b=>{const c='#9fb6c8';b.box(c,0,0,0,.6,.05,.42);b.box(c,0,.05,-.19,.6,.36,.04);b.box(c,-.28,.05,0,.04,.36,.42);b.box(c,0,.4,0,.62,.05,.44);for(let i=0;i<6;i++)b.box('#5b7183',-.24+i*.1,.05,.19,.025,.36,.025);b.box('#5b7183',0,.45,0,.26,.05,.06)});
const griglia=gr(.29,.05,-.19,trasp);nb(griglia,b=>{for(let i=0;i<5;i++)b.box('#5b7183',0,0,.02+i*.09,.025,.35,.025);b.box('#5b7183',0,.16,.2,.03,.03,.4)});
const bimbaO={c:'#3b8f5a',g:'#34435e',pe:'#f0c9a4',h:'#6b4426',lu:1,s:.85},bimba=viv(b=>persona(b,0,0,0,0,{...bimbaO,k:'por'})),bimbaF=gr(0,-60,0);nb(bimbaF,b=>persona(b,0,0,0,0,{...bimbaO,k:'gin'}));
/* 21 IT-alert */
const tele=gr(48,3.8,-2.4);nb(tele,b=>{b.box('#1a1d22',0,.2,0,3.1,6,.34);b.box('#3a3f46',0,.14,0,3.22,.14,.42);b.box('#3a3f46',0,6.12,0,3.22,.14,.42)});
const sch=cassa('12:00',2.8,5.6,0,3.2,.18,0,'#16324f','#9fc3e6',tele,1),msg=(()=>{const c=document.createElement('canvas'),scala=tel?1:2;c.width=560*scala;c.height=700*scala;const g=c.getContext('2d');g.scale(scala,scala);g.fillStyle='#fff';g.beginPath();g.roundRect(0,0,560,700,40);g.fill();g.fillStyle='#c44a00';g.beginPath();g.roundRect(0,0,560,130,[40,40,0,0]);g.fill();g.fillStyle='#fff';g.font='700 66px "Titillium Web",Arial';g.textAlign='center';g.fillText('IT-alert',280,88);g.fillStyle='#14253d';g.font='700 52px "Titillium Web",Arial';g.fillText('MESSAGGIO',280,225);g.fillText('DI ESEMPIO',280,285);g.font='400 42px "Titillium Web",Arial';['Leggi tutto il testo','e segui le indicazioni','delle autorità.','Avvisa chi ti è vicino.'].forEach((t,i)=>g.fillText(t,280,380+i*62));
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(2.6,3.25),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));m.position.set(0,3.1,.21);tele.add(m);return m})();
nb(S,b=>{const y=3.72;b.cyl('#d5d9dd',48,3.5,-1,4.3,.26);[[46,.4,2.6,1],[47.2,1.3,3,0],[49.3,1.1,-2.8,1],[50.3,.1,-2.5,0]].forEach(([x,z,r,l],i)=>{persona(b,x,y,z,r,{k:'av',lu:l,s:i===1?.8:1});b.box('#111',x+sin(r)*.36,y+.62,z+cos(r)*.36,.1,.18,.03,r)});persona(b,48.2,y,1.9,.4,{c:'#d9d4c7',h:'#d8d8d8'})});
const cerc=[0,1,2].map(()=>{const m=new T.Mesh(new T.TorusGeometry(1,.02,8,48),new T.MeshBasicMaterial({color:'#ffffff',transparent:true}));m.position.set(48,7,-2.5);S.add(m);return m});
/* 22 defibrillatore */
nb(S,b=>{const y=3.72;b.cyl('#c9b79a',-20,3.5,52,4.4,.25);b.in(-16.9,y,50.2,-.35);b.box('#e8ecf0',0,0,0,.6,2.3,.4);b.box('#0a8a43',0,1.15,.2,.52,.9,.06);b.box('#0a8a43',0,2.3,0,.9,.55,.3);b.out();b.in(-23,y,50,.4);b.box('#8a5a36',0,.28,0,1.5,.08,.42);b.box('#8a5a36',0,.46,-.2,1.5,.28,.06);b.out();for(let i=0;i<3;i++)pick(CAP)});
cassa('DAE',.8,.42,-16.85,6.28,50.38,-.35,'#0a8a43');
/* chi fa il massaggio: in ginocchio accanto al torace, spalle sopra le mani, braccia tese, mani sovrapposte al centro del petto; ruota sulle anche, così le mani scendono con le spalle */
const mass=gr(-20,3.72,51.72);nb(mass,b=>{const g='#34435e';for(const q of[-.1,.1]){osso(b,g,[q,.4,.27],[q,.09,.33],.078);osso(b,g,[q,.09,.33],[q,.08,-.03],.066);b.box('#2b2624',q,.03,-.16,.11,.09,.2)}});
const bus=gr(0,.4,.27,mass);nb(bus,b=>{const s='#f0c9a4',c='#c0392b',sp=[0,.27,.36];b.a('cap',c,0,.13,.17,.165,.19,.125,Math.atan2(sp[2],sp[1]));for(const q of[-1,1]){osso(b,c,[q*.165,sp[1]-.01,sp[2]-.01],[q*.03,-.02,.355],.052);osso(b,s,[q*.045,.01,.355],[q*.012,-.06,.355],.04)}
 b.a('ico',s,0,-.07,.355,.075,.05,.075);b.a('ico',s,.01,-.04,.36,.065,.045,.065);b.a('cap',s,0,sp[1]+.08,sp[2]+.05,.055,.05,.055,.6);b.a('sph',s,0,sp[1]+.2,sp[2]+.13,.135,.15,.135);b.a('sph','#3a2a20',0,sp[1]+.265,sp[2]+.1,.148,.115,.145);for(const q of[-.05,.05])b.box('#1d1d22',q,sp[1]+.16,sp[2]+.252,.03,.036,.02)});
/* segnale del defibrillatore, cuore bianco con il fulmine: asse 'x' su un fianco, 'y' sul coperchio */
const cuoreDAE=(b,x,y,z,as,m=1)=>{const f=as==='x',P=(k,c,u,v,w,h,r,t)=>f?b.a(k,c,x,y+v*m,z+u*m,t,h*m,w*m,r):b.a(k,c,x+u*m,y,z-v*m,w*m,t,h*m,0,r);P('box','#fff',0,0,.1,.1,PI/4,.014);for(const q of[-1,1])P('sph','#fff',q*.035,.035,.05,.05,0,.007);for(const[u,v,w,h,r]of[[.004,.03,.018,.052,.62],[0,.004,.044,.014,0],[-.002,-.026,.017,.062,.62]])P('box','#0a8a43',u,v,w,h,f?r:-r,.02)};
const porta22=viv(b=>{persona(b,0,0,0,0,{k:'cam',c:'#f2b134',pe:(R(),PELLE[1]),g:(R(),'#4c4a48'),h:(R(),CAP[0]),ma:(b,x,y,z)=>{b.box('#0a8a43',x,y-.31,z,.16,.26,.34);b.box('#24272c',x,y-.05,z,.04,.05,.14);for(const q of[-1,1])cuoreDAE(b,x+q*.081,y-.19,z,'x')}})});
const usaD=gr(-20.05,3.72,53.25);usaD.rotation.y=PI;nb(usaD,b=>{persona(b,0,0,0,0,{k:'gin',c:'#f2b134',pe:PELLE[1],g:(R(),'#4c4a48'),h:CAP[0]});b.box('#0a8a43',-.45,0,.05,.34,.16,.28);cuoreDAE(b,-.45,.162,.05,'y')});
const PEV='#f0c9a4',CAV='#6b4426';const rcpVittima=gr(-19.3,3.89,52.34);nb(rcpVittima,b=>{b.in(0,0,0,PI/2).in(0,0,0,0,1,-PI/2);persona(b,0,0,0,0,{c:'#2e86ab',g:'#34435e',pe:(R(),PEV),h:(R(),CAV),k:'ste',fermo:1});b.out().out()});
/* quando arriva il DAE la maglietta si apre: torace nudo, braccia un poco scostate (IRC 2025, cap. 4 p. 9) */
const rcpNudo=gr(-19.3,3.89,52.34);nb(rcpNudo,b=>{b.in(0,0,0,PI/2).in(0,0,0,0,1,-PI/2);persona(b,0,0,0,0,{c:PEV,sp:PEV,br:'#2e86ab',g:'#34435e',pe:PEV,h:CAV,k:'ste',fermo:1});b.out().out();for(const q of[-1,1])b.box('#2e86ab',-.62,-.135,q*.25,.36,.03,.2)});rcpNudo.visible=false;const rcpCop=gr(0,0,0,rcpNudo);nb(rcpCop,b=>b.box('#f2c94c',-.52,-.1,0,.78,.26,.5));rcpCop.visible=false;

const rcpSan=[0,1,2].map(i=>viv(b=>persona(b,0,0,0,0,{...MISE,k:'por',cas:i===1?'#d3202a':i?'#f2b134':'#0a8a43',lu:i===1})));
/* il cambio: il soccorritore si inginocchia accanto, poi subentra; chi c'era prima resta vicino e racconta */
const rcpPronto=gr(-20.52,3.72,51.72);nb(rcpPronto,b=>persona(b,0,0,0,0,{...MISE,k:'gin'}));rcpPronto.visible=false;
const rcpCitt=[['#c0392b','#34435e'],['#f2b134','#4c4a48']].map(([c,g],i)=>viv(b=>persona(b,0,0,0,0,{k:'cam',c,g,pe:i?PELLE[1]:'#f0c9a4',h:i?CAP[0]:'#3a2a20'})));
/* alla testa: pallone e maschera */
const rcpVent=gr(-20.8,3.74,52.34),rcpVentS=gr(-20.8,3.72,52.34);for(const g of[rcpVent,rcpVentS]){g.rotation.y=PI/2;g.visible=false}nb(rcpVentS,b=>persona(b,0,0,0,0,{...MISE,k:'gin',h:CAP[1],fermo:1,mi:[[-.08,.39,.25],[.1,.46,.13]]}));nb(rcpVent,b=>persona(b,0,0,0,0,{...MISE,k:'gin',h:CAP[1],fermo:1,rx:.35,mi:[[-.075,.438,.33],[.09,.489,.19]]}));
const rcpPallone=gr(-20.37,4.03,52.34);nb(rcpPallone,b=>{b.a('cyl','#bfe3f5',0,.02,0,.06,.05,.06);b.a('cyl','#e8ecf0',-.03,.07,0,.025,.06,.025);b.a('sph','#4fa3c7',-.15,.1,0,.12,.07,.07)});rcpPallone.visible=false;
const rcpGin=gr(-19.6,3.72,53.28);nb(rcpGin,b=>{persona(b,.2,0,0,PI,{...MISE,k:'gin',lu:1});b.box('#0a8a43',-.44,0,.12,.34,.16,.28);cuoreDAE(b,-.44,.162,.12,'y')});rcpGin.visible=false;
const rcpMass=gr(-20,3.72,51.72);nb(rcpMass,b=>{for(const q of[-.1,.1]){osso(b,MISE.g,[q,.4,.27],[q,.09,.33],.078);osso(b,MISE.g,[q,.09,.33],[q,.08,-.03],.066);b.box('#2b2624',q,.03,-.16,.11,.09,.2)}});
mass.userData.figure=[{M:new T.Matrix4().makeTranslation(0,0,.42).elements.slice(),h:.62}];rcpMass.userData.figure=[{M:new T.Matrix4().makeTranslation(0,0,.42).elements.slice(),h:.62}];const rcpBus=gr(0,.4,.27,rcpMass);nb(rcpBus,b=>{const s='#f0c9a4',c=MISE.c,sp=[0,.27,.36];b.a('cap',c,0,.13,.17,.165,.19,.125,Math.atan2(sp[2],sp[1]));for(const q of[-1,1]){osso(b,c,[q*.165,sp[1]-.01,sp[2]-.01],[q*.03,-.02,.355],.052);osso(b,s,[q*.045,.01,.355],[q*.012,-.06,.355],.04)}b.a('ico',s,0,-.07,.355,.075,.05,.075);b.a('ico',s,.01,-.04,.36,.065,.045,.065);b.a('cap',s,0,sp[1]+.08,sp[2]+.05,.055,.05,.055,.6);b.a('sph',s,0,sp[1]+.2,sp[2]+.13,.135,.15,.135);b.a('sph','#3a2a20',0,sp[1]+.265,sp[2]+.1,.148,.115,.145);for(const q of[-.05,.05])b.box('#1d1d22',q,sp[1]+.16,sp[2]+.252,.03,.036,.02)});
rcpMass.visible=false;let rcpT=0;

/* il DAE lo accende chi è sul posto, senza aspettare l'ambulanza (IRC 2025, BLS adulto) */
const daeNo=cassa(['ANALISI O SCARICA DEL DAE','NON TOCCARE LA PERSONA'],1.8,.54,-19,6.3,52.9,0,'#c44a00');daeNo.visible=false;
/* placche del DAE (IRC 2025, cap. 4): una sotto la clavicola destra, l'altra sul fianco sinistro del torace, sotto l'ascella; i cavi arrivano all'apparecchio. La persona è supina, testa verso -x: la sua destra è verso +z. */
const PLACCHE=[[-20.13,3.997,52.435,.45],[-20.0,3.915,52.178,-1.35]],placche=(b,dev)=>{for(const[x,y,z,r]of PLACCHE){b.a('box','#f4f6f8',x,y,z,.095,.01,.07,r);b.a('box','#9aa4ad',x,y+.005*cos(r),z+.005*sin(r),.062,.01,.045,r)}const c=(P)=>{for(let i=1;i<P.length;i++)osso(b,'#22262c',P[i-1],P[i],.009)};c([[-20.13,4.0,52.46],[-20.14,3.98,52.56],[-20.18,3.79,52.68],dev]);c([[-19.98,3.94,52.18],[-19.83,4.02,52.27],[-19.82,4.02,52.45],[-19.8,3.8,52.7],dev])};
const placcheC=gr(0,0,0),placcheR=gr(0,0,0);nb(placcheC,b=>placche(b,[-19.62,3.82,53.0]));nb(placcheR,b=>placche(b,[-20.04,3.82,53.22]));placcheC.visible=placcheR.visible=false;
/* 23 dispersi */
nb(S,b=>{const y=8.02;for(const[x,z,k]of[[-51.8,-29.6,1],[-50.4,-31.2,.9],[-44.2,-31,1],[-52.6,-25.6,1.1],[-46.6,-31.6,1.1]]){b.in(x,H(x,z)-.05,z,x,1.35*k);b.cyl('#6b4a30',0,0,0,.12,.8);for(let i=0;i<5;i++)b.a('con',['#2f5a34','#376840','#417748','#4a8350','#55905a'][i],0,.95+i*.46,0,.86-i*.15,.85,.86-i*.15,0,i,0,.16);b.out()}
 b.a('cyl','#6b4a30',-49.6,y+.14,-29.9,.16,1.5,.16,0,.4,PI/2);b.cyl('#b98a52',-50,y,-28,.18,.16)});
const cerca=[];for(let i=0;i<5;i++){const w=viv(b=>vol(b,0,0,0,0,'cam',{e:'#ffffff'})),g=w.g;const f=new T.Mesh(new T.ConeGeometry(.5,2,16,1,true),new T.MeshBasicMaterial({color:'#fff3c0',transparent:true,opacity:.13,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));f.position.set(.2,.65,1.35);f.rotation.x=-PI/2-.12;g.add(f);cerca.push(w)}
const cane=viv(b=>bestia(b,0,0,0,0,1.1,'#5a3a24'));const drone=gr(-48,12.4,-27);drone.name='drone';nb(drone,b=>{b.box('#2b2f38',0,0,0,.5,.18,.4);for(const q of[-1,1])for(const r of[-1,1]){b.box('#444',q*.35,.08,r*.35,.5,.05,.06,q*r*-.78);b.cyl('#c9ced3',q*.52,.16,r*.52,.3,.02)}b.a('sph','#ff7a1a',0,-.06,.1,.1,.1,.1)});
const fD=new T.Mesh(new T.ConeGeometry(1.6,4.3,24,1,true),new T.MeshBasicMaterial({color:'#dff0ff',transparent:true,opacity:.09,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));fD.position.y=-2.2;drone.add(fD);
const manta=(b,y,z)=>{b.a('con','#f2c94c',0,y-.13,z,.37,.62,.31);b.a('sph','#f2c94c',0,y-.03,z,.24,.13,.2)};/* coperta sulle spalle */const disperso=viv(b=>{persona(b,0,0,0,0,{k:'cam',c:'#ff5a1f',h:'#8c8c8c'});manta(b,.86,-.01)});disperso.g.name='carico sul mezzo';const dispersoSed=gr(-50.7,8.02,-28.6);nb(dispersoSed,b=>persona(b,0,0,0,.9,{k:'sed',c:'#ff5a1f',h:'#8c8c8c'}));const dispManta=gr(0,0,0,dispersoSed);nb(dispManta,b=>manta(b.in(0,0,0,.9),.66,-.01));
/* il soccorritore che valuta la persona ritrovata, inginocchiato accanto, prima di accompagnarla */const dispVal=gr(-50.1,8.02,-28.55);nb(dispVal,b=>persona(b,0,0,0,-PI/2,{...SA,k:'gin'}));dispVal.visible=false;
const dispSoc=viv(b=>persona(b,0,0,0,0,{...SA,k:'cam'}));dispSoc.g.name='carico sul mezzo';const dispFine=cassa(['CONTROLLATA DAI SOCCORRITORI','E ACCOMPAGNATA IN ZONA SICURA'],2.6,.7,-44.2,10.7,-29.3,0,'#0a8a43');dispFine.visible=false;let dispT=0,dispU=0;const dispChiusa=cassa(['RICERCA CONCLUSA:','TUTTE LE SQUADRE RIENTRANO'],2.8,.7,-44.2,10.9,-29.3,0,'#0a8a43');dispChiusa.visible=false;
/* 24 sede */
nb(S,b=>{const y=7.02;b.in(-26.4,y,-40.2);b.box('#b9aa92',0,-1.4,0,7.4,1.4,4.2);b.in(-1.9,0,0);interno(b,3.6,4.2,2.3,'#dfe7ee','#8b98a5',b=>{b.box('#5d6a77',0,.7,-1.2,2.8,.1,.9);for(const q of[-1.2,1.2])b.box('#5d6a77',q,0,-1.2,.1,.7,.7);for(const q of[-.9,0,.9]){b.box('#1b2733',q,.8,-1.45,.7,.5,.06);b.box(q?'#7ec8f0':'#8cd19a',q,.84,-1.41,.62,.42,.02)}b.box('#222',-1.15,.8,-1,.4,.2,.3);b.box('#222',.55,.8,-.95,.4,.2,.3);b.box('#3d7f4d',0,1.45,-2,2.2,.65,.04);vol(b,-.6,0,-.4,PI,'av');vol(b,.6,0,-.4,PI,'tel')});b.out();
  b.in(1.8,0,0);b.box('#e9eef3',0,0,-2,3.8,2.3,.12);b.box('#e9eef3',1.84,0,0,.12,2.3,4.2);b.box('#aab4be',0,-.1,0,3.8,.115,4.2);b.box('#e9eef3',0,1.85,2.04,3.8,.45,.12);b.box('#ff7a1a',0,1.72,2.08,3.7,.14,.14);b.out();b.box('#c9d2da',0,2.3,0,7.8,.22,4.6);b.box('#1746a2',0,2.5,2.1,7.8,.6,.2);b.box('#1746a2',0,2.5,-2.1,7.8,.6,.2);for(const q of[-3.8,3.8])b.box('#1746a2',q,2.5,0,.2,.6,4.4);
  for(let i=0;i<7;i++){b.cyl('#c0392b',-2.6,2.5+i*1.1,-1,.07-.004*i,.55);b.cyl('#fff',-2.6,3.05+i*1.1,-1,.07-.004*i,.55)}for(const h of[7.4,8.6]){b.box('#ddd',-2.6,h,-1,1.4,.05,.05);b.box('#ddd',-2.6,h,-1,.05,.05,1.4)}b.out();
 vol(b,-29.8,y,-36.6,.7,'sal');b.box('#8a5a36',-29,y,-35.2,1.1,.5,.5);b.box('#d3202a',-29.2,y+.5,-35.2,.4,.2,.3);vol(b,-29,y,-35.9,0,'spa')});
cassa('PROTEZIONE CIVILE',5.6,.5,-26.4,9.82,-37.9,0,'#1746a2');
const usc=defender(gr(-24.6,7.06,-40)),usc2=cassone(gr(-20.7,7.02,-40.4),'pc');usc2.name='secondo camion della sede';
/* la squadra corre ai mezzi con l'attrezzatura, sale e parte; al ritorno scende e rientra */
const SQU=[[-28.4,-37,-25.3,-38.4,'por','#d3202a'],[-27.4,-36.6,-24,-38.2,'cam'],[-28,-36,-21.35,-39.3,'por','#f2b134'],[-26.6,-35.8,-20,-38.1,'cam']].map(([x,z,a,c,k,cas],i)=>Object.assign(viv(b=>vol(b,0,0,0,0,k,{cas,e:'#ffffff'})),{x,z,a,c,i}));
attore('sede',7.02,[[-26.3,-36.6,2,PI],[-26.4,-35.6],[-29,-34.6,2,-.4],[-26.6,-35.1]],{...PCG,k:'por',cas:'#8b949c',e:0},3,1);
const ondeR=[0,1,2].map(()=>{const m=new T.Mesh(new T.TorusGeometry(1,.03,8,40),new T.MeshBasicMaterial({color:'#ffffff',transparent:true}));m.position.set(-29,15.9,-41.2);S.add(m);return m});
const fuC=new Pt(46,1,p=>{p.x=15.2+R(-.8,.8);p.z=48.2+R(-.4,.6);p.y=5.6+R(0,.5);p.m=p.l=R(.35,.8);p.s=R(.5,1);p.r=1;p.b=.05;p.a=.6},(p,d)=>{p.y+=d*1.5;const k=p.l/p.m;p.a=.65*k;p.g=.12+.42*k;p.s*=1-d*.8});
fuC.o.name='fuoco nella casa';
const fmC=new Pt(70,0,p=>{const chi=Z[14].q>.5;p.u=!chi&&R()<.5?1:0;p.x=15.2+R(-.8,.8);p.z=49.4+R(-.6,.9);p.y=6.3;p.m=p.l=R(2,4);p.s=.8;const c=R(.18,.38);p.r=p.g=p.b=c},(p,d)=>{const k=1-p.l/p.m;if(p.u){p.x+=d*1.3;p.y=min(7,p.y+d*.25);p.z+=d*.35;p.s=.8+k*1.5}else{p.z+=d*1.1;p.y+=d*(k>.35?1.9:.25);p.s=.9+k*2.8}p.a=.42*ss(0,.12,k)*(1-k)});
let battP=0;
/* testo della fase sotto il pulsante, scritto solo quando cambia */
const fasiT={},faseTesto=(id,n,f)=>{if(!n){fasiT[id]='';return}if(fasiT[id]!==f){fasiT[id]=f;const p=$('faseV');if(p)p.textContent=f}};
function scene2(dt,t,Q,E){
 const s=i=>sel===Z[i],vis=(o,v)=>{o.visible=v};
 {const q=Q(12);merc.parent.scale.y=.45+.55*q;const k=2.2+q*1.1+sin(t*1.5)*.06;soleX.scale.setScalar(k);soleX.visible=!sel||s(12);for(const w of OMB){const k=cl((q-.15-w.k)/.6),g=k?0:1,a=t*.7+w.k*50;va(w,mix(w.a,w.c,k)+g*sin(a)*.8,3.74,mix(w.b,w.d,k)+g*cos(a)*.5,dt,-.5)}}
 acqR.o.visible=s(13);if(s(13))acqR.step(dt,ATT.some(w=>w.alt.riempi&&w.alt.riempi.visible)?1:0);{const q=E(Q(13));bacino.position.y=mix(3.35,2.02,q);bacino.scale.setScalar(mix(4.05,1.5,q))}
  {const q=E(Q(14));portaF.rotation.y=mix(1.45,0,q);const on=!sel||s(14),n=s(14),arr=arrivo();vis(fuC.o,on);vis(fmC.o,on);vis(acqC.o,n);if(n)acqC.step(dt,1);
   /* «Riapri la porta» fa ricominciare la scena: abitanti alle finestre, scala chiusa, soccorsi da capo */if(!n||!Z[14].go)casaRecT=0;else if(arr)casaRecT=calmo?1:cl(casaRecT+dt/24);
   const k=casaRecT,i=k<.5?0:1,u=k<.5?k*2:(k-.5)*2,p=casaPers[i],ap=[p.x,p.y,p.z+.85],grd=[23.9,3.9,53.8],m=u<.3?ss(0,.3,u):u<.52?1:1-ss(.52,.9,u);
   tipScalaV.set(mix(grd[0],ap[0],m),mix(grd[1],ap[1],m),mix(grd[2],ap[2],m));dirScalaV.copy(tipScalaV).sub(baseScalaV);ladderCasa.scale.y=max(.1,dirScalaV.length());ladderCasa.quaternion.setFromUnitVectors(upScalaV,dirScalaV.normalize());ladderCasa.visible=n&&arr;basketCasa.position.copy(tipScalaV);basketCasa.visible=n&&arr;pompS.g.position.copy(tipScalaV);pompS.g.position.x+=.22;pompS.g.rotation.y=PI/2;pompS.g.visible=n&&arr&&k<.99;
   casaPers.forEach((v,j)=>{const a=cl((k-j*.5)*2),b=ss(.30,.48,a),c=ss(.90,1,a),r=a<.52?b:a<.90?1:1-c;let x,y,z;if(a<.52){x=mix(v.x,tipScalaV.x-.17,b);y=mix(v.y,tipScalaV.y,b);z=mix(v.z,tipScalaV.z,b)}else if(a<.9){x=tipScalaV.x-.17;y=tipScalaV.y;z=tipScalaV.z}else{x=mix(grd[0]-.17,24.5+j*.5,c);y=mix(grd[1],3.72,c);z=mix(grd[2],55.1,c)}if(a===0){x=v.x;y=v.y;z=v.z}if(a>=1){x=24.5+j*.5;y=3.72;z=55.1}va(v.w,x,y,z,dt,1);v.w.g.visible=true});
   valutaCasa(k,n&&arr,casaSan);casaSan.forEach((g,j)=>{const k2=cl((k-j*.5-.35)/.15),[x,z]=lungo([[15.6+j*.4,46.9],[13.2,47],[13.2,54.8],...(j?[[23.6,56.3],[25.9,56.2],[25.9,55.5]]:[[23.6,55.5]])],k2);va(g,x,H(x,z),z,dt,1);g.g.visible=n&&arr&&k2>0&&(k2<1||k<.5+j*.5)});
   faseTesto('incendio-casa',n,!Z[14].go?'':k>=.96?'Le persone sono in zona sicura: il soccorso sanitario le visita.':k>0?'I Vigili del fuoco portano giù una persona alla volta.':'Le scale sono piene di fumo: chi è in casa chiude la porta, chiama il 112 e si fa vedere dalla finestra.');
    if(on){fuC.step(dt,n&&k>.92?0:1);fmC.step(dt,n&&k>.92?0:1)}}
 {const q=Q(15),a=E(cl(q/.28));for(const{g,q:k}of ante)g.rotation.y=k*a*1.9;portaG.rotation.y=a*1.75;ril.material.color.set(q>.93?'#00c853':sin(t*8)>-.2?'#f0001c':'#5a0008');for(const w of USC){const k=cl((q-w.k)/.68),[x,z]=lungo(w.P,k);va(w,x,GY+.02,z,dt,k>.5?.1:Math.PI-.3);if(w.tel){w.tel.visible=k>=1;w.g.visible=k<1}}vis(gasP.o,s(15));if(s(15))gasP.step(dt,1)}
 {const q=s(16)?Q(16):0,n=s(16);vetri.forEach((m,i)=>{m.material.color.setScalar(n?(q>.25+i*.2?.06:1):.32)});lampB.forEach((m,i)=>m.material.color.set(n&&q<.3+i*.3?'#ffe9a8':'#6f6a58'));fascio.material.opacity=n?.2*cl(q*2-1):0}
  provaScuola(dt);
  {const q=Q(18),n=s(18),arr=arrivo();if(!n){chimRif=0;chimFase=0;chimHad=false}else if(q>.12){chimRif=calmo?1:cl(chimRif+dt*.22);if(q>.5){chimHad=true;chimFase=0}}else if(chimHad&&arr)chimFase=chimFase<.40?min(.401,chimFase+dt*.033):calmo?1:cl(chimFase+dt*.10);/* fermata la perdita non si esce: circa 12 secondi di misure, poi il cessato allarme lo comunicano le autorità (Io non rischio, industriale) */vis(nube.o,n||!sel);vis(acqD.o,false);vis(acqE.o,false);if(nube.o.visible)nube.step(dt,n?(q>.3?1:0):.35);
   if(chimHad&&q<.12&&arr&&!chimCam){chimCam=true;if(regiaLibera())Object.assign(D,{x:58.6,y:4.9,z:-10.4,r:13*quanto(Z[18]),t:.1,p:1.08})}if(!chimHad||q>.5)chimCam=false;const clear=chimFase>.40;chimFam.forEach((p,i)=>{const k=cl(chimRif-i*.07),u=cl((chimFase-.40-i*.045)/.48),[x,z]=clear?lungo([[59.2,-11.7],[59.1,-10.5],[58.2,-9.6],[56.9+i*.42,-8.7]],u):lungo([[p.x,p.z],[59.1,-10.5],[58.95,-11.1],[59.2,-11.7]],k);va(p.w,x,H(x,z),z,dt,PI);p.w.g.visible=clear?u>.1:k<.995});chimSan.forEach((g,i)=>{const a=cl((chimFase-.40-i*.05)/.50),[x,z]=lungo([[52+i*.1,-7.2-i*.9],[54,-8.2],[56.4+i*.52,-8.1]],a);va(g,x,H(x,z),z,dt,1);g.g.visible=n&&arr});chimStop.visible=n&&chimRif>.7&&!clear;chimValut.visible=n&&arr&&!clear;chimCessato.visible=n&&clear;faseTesto('sostanze',n,clear?'Le autorità comunicano il cessato allarme: ora si può uscire. Poi si arieggia bene la casa.':chimHad&&q<.12?(chimFase>.18?'I Vigili del fuoco misurano l’aria e informano le autorità. Il cessato allarme non è ancora arrivato.':'La perdita è ferma, ma l’aria può essere ancora pericolosa: si resta al chiuso.'):q>.12?'Le autorità dicono di ripararsi al chiuso: le persone entrano nell’edificio più vicino, chiudono porte e finestre e ascoltano i canali ufficiali.':'')}
 {const q=Q(19),Y=3.74,e=x=>ss(0,1,x);
  /* cavallo: cammina fino alla rampa, sale ed entra */
  {const k=cl(q/.62),[x,z]=lungo([[-40.2,42.6],[-39,41.4],[-37.4,40.8],[-36.9,40.7],[-35.72,40.47],[-34.7,40.26]],k),a=cl((x+37.1)/1.35);va(cav,x,Y+.38*a,z,dt,1.77);const k2=cl(q/.6),[u,w]=lungo([[-40.6,43.4],[-39,42.4],[-37.2,41.75],[-36.3,41.65]],k2);va(condC,u,Y,w,dt,2.6)}
  rampaA.rotation.set(0,.2,mix(.24,-1.42,e((q-.74)/.14)));
  /* cane: arriva di corsa e salta sul furgone */
  {const k=cl((q-.12)/.4),j=cl((q-.52)/.07),[x,z]=lungo([[-38.4,44.4],[-36.6,46],[-34,46.1],[-33.1,45.6]],k);va(can,mix(x,-33.1,j),Y+(j>0?mix(0,.36,j)+sin(j*PI)*.45:0),mix(z,44.05,j),dt,j>=1?.6:PI);const k2=cl((q-.1)/.42),[u,w]=lungo([[-38.9,45],[-36.8,46.8],[-34.4,46.7]],k2);va(condD,u,Y,w,dt,2.5)}
  /* gatto: entra nel trasportino, che viene chiuso e caricato */
  {const k=cl(q/.16),[x,z]=lungo([[-34.6,45.7],[-35.1,44.95],[-35.75,44.92]],k),p=cl((q-.24)/.05),m=.36*cl((q-.3)/.14)+.64*cl((q-.61)/.17),c=cl((q-.79)/.06);griglia.rotation.y=mix(1.7,0,e((q-.16)/.05));
   const[bx,bz]=lungo([[-35.9,45.5],[-34.6,45.9],[-32.3,45.2]],m);bimbaF.visible=q<.29;bimbaF.position.set(-35.55,Y,45.55);bimbaF.rotation.y=-2.7;bimba.g.visible=q>=.29;va(bimba,bx,Y,bz,dt,PI);
   if(q<.29)trasp.position.set(-35.9,3.74,44.9),trasp.rotation.y=0;else if(c<=0){const a=bimba.r;trasp.position.set(bx+sin(a)*.38,Y+.42,bz+cos(a)*.38);trasp.rotation.y=a}else{const a=bimba.r;trasp.position.set(mix(bx+sin(a)*.38,-32.35,c),Y+mix(.42,.36,c)+sin(c*PI)*.1,mix(bz+cos(a)*.38,44.1,c));trasp.rotation.y=PI*.5+PI*.5*0}
   if(q<.24)va(gat,x,Y+(k>.8?.05:0),z,dt,-1.6);else{gat.g.position.set(trasp.position.x,trasp.position.y+.05,trasp.position.z);gat.g.rotation.y=trasp.rotation.y+PI/2;gat.u.V.value=0}}}
 {const q=Q(20),n=s(20),a=n?q:0;msg.scale.setScalar(max(.001,E(cl(a*2))));msg.visible=a>.01;tele.rotation.z=calmo?0:a>.02&&a<.95?sin(t*46)*.012:0;cerc.forEach((m,i)=>{const k=(t*.45+i/3)%1;m.visible=a>.3;m.scale.setScalar(2+k*4);m.material.opacity=(1-k)*.55})}
  arresto(dt,t);
  /* persona dispersa: la ricerca riparte da sola anche senza partenza dei mezzi (visita, gioco): vedi arrivo() */
  {const n=s(22),q=n?Q(22):0,go=q>0&&q<1;if(!n||q<.02)dispT=0;else if(calmo)dispT=.2;else if(q>.97&&arrivo())dispT=cl(dispT+dt*.078);const k=dispT,w=dispU=n&&k>=1?dispU+dt:0,sale=cl(w/1.4),via=cl((w-6.5)/10);
   faseTesto('dispersi',n,calmo||!go&&q<=0?'':w>5.5?'Il fuoristrada del Soccorso alpino la riporta a valle. Rientrano anche le altre squadre.':w>1.4?'La squadra avvisa chi guida le ricerche: la persona è stata trovata.':k>.35?'Può camminare: i soccorritori la accompagnano al fuoristrada.':k>.02?'Trovata! Un soccorritore controlla subito come sta.':'Volontari, Vigili del fuoco e Soccorso alpino cercano insieme, con il cane e il drone.');
   cerca.forEach((g,i)=>{const x0=-44.6+i*.7,z0=-19.4-i*1.35,x1=-48.4+(i-2)*.55-abs(i-2)*.3,z1=-26.9+(i-2)*-1.15,j=(t*.09+i*.37)%1,b=j<.5?j*2:2-j*2;const a=cl((k-.12)/.88),r=cl(via*1.25-(4-i)*.05),[rx,rz]=r>0?lungo([[-47.4+i*.5,-29.9+(i%2)*.4],[-45,-28.4],[-43.4,-26.9],[-38.6,-26.9],[-35.6,-27.3]],r):[mix(mix(x0-(go?0:b*.8),x1,q),-47.4+i*.5,a),mix(mix(z0-(go?0:b*.7),z1,q),-29.9+(i%2)*.4,a)];va(g,rx,max(H(rx,rz),8.04),rz,dt,a>=1?.9:-2.4);g.g.visible=r<1});
   {const a=q<=0?sin(t*.5)*.9:0;const r=cl(via*1.25-.27),[rx,rz]=r>0?lungo([[-46.2,-26.4],[-43.4,-26.7],[-38.6,-26.9],[-35.6,-27.3]],r):[mix(mix(-46,-50,q)+a,-46.2,k),mix(mix(-22.4,-27.8,q)+(q<=0?cos(t*.5)*.5:0),-26.4,k)];va(cane,rx,max(H(rx,rz),8.04),rz,dt,-2.4);cane.g.visible=r<1}
   const [x,z]=lungo([[-50.7,-28.6],[-48.8,-27.9],[-46,-27.6],[-43.4,-26.9],[-41.7,-27.2],[-41.7,-27.75]],cl((k-.35)/.65*.94+sale*.06));dispersoSed.visible=!n||k<=.35;dispManta.visible=n&&k>.16;dispVal.visible=n&&k>.12&&k<=.35;disperso.g.visible=n&&k>.35&&sale<1;dispSoc.g.visible=n&&(k<=.12||k>.35&&w<2.4);va(disperso,x,max(H(x,z),8.04),z,dt,PI/2);{const a=cl((w-1.2)/1.2),X=mix(x-.55,-42.5,a),Y=mix(z+.42,-27.75,a);/* cerca con gli altri, arriva dalla persona, la valuta in ginocchio e poi la accompagna */const c0=cl(k/.12),c1=E3(cl((k-.35)/.12)),X1=k<=.12?mix(mix(-46.2,-49.6,q),-50.1,c0):mix(-50.1,X,c1),Y1=k<=.12?mix(mix(-20.6,-26.9,q),-28.5,c0):mix(-28.2,Y,c1);va(dispSoc,X1,max(H(X1,Y1),8.04),Y1,dt,k<=.12?-2.4:PI/2)}dispFine.visible=n&&k>.9&&w<1.4;dispChiusa.visible=n&&w>=1.4;
   drone.position.set(mix(-45,-50,q)+cos(t*.5)*(1-q)*2.4,12.4+sin(t*1.3)*.15,mix(-24,-28.2,q)+sin(t*.5)*(1-q)*2);drone.visible=n&&k<.3;if(n&&k>.02&&k<.3)drone.position.y+=k*26}
 {const qui=!sel||s(23),q=qui?Q(23):0,z=Z[23],d=qui?z.d||0:0,n=cl(q/.42),m=E(cl((q-.46)/.54));/* con un altro luogo aperto la strada davanti alla sede resta libera */usc2.visible=qui;giroT(usc,-24.6,-40+m*6.4,-PI/2,d,-1);giroT(usc2,-20.7+m*1.85,-40.4+m*5.5,-1.2,d,-1);
  for(const w of SQU){const k=cl((n-w.i*.05)/.82);va(w,mix(w.x,w.a,k),7.02,mix(w.z,w.c,k),dt,.3);w.g.visible=k<1}ondeR.forEach((m,i)=>{const k=(t*.4+i/3)%1;m.visible=s(23)||!sel;m.scale.setScalar(.3+k*2.4);m.material.opacity=(1-k)*.8;m.quaternion.copy(cam.quaternion)})}
 if(s(14)){luceX.position.set(15.2,6.6,50);luceX.color.set('#ff8a33');luceX.intensity=26+8*sin(t*11)+5*sin(t*17)}else if(s(16)){luceX.position.set(41,4.9,42.6);luceX.color.set('#ffe2a0');luceX.intensity=mix(26,9,cl(Q(16)))}else if(s(22)){luceX.position.set(-49,13,-26);luceX.color.set('#dfeaff');luceX.intensity=30}else luceX.intensity=0}
// nuvole intorno
const nuv=[];{const m=new T.MeshStandardMaterial({color:'#ffffff',roughness:1,transparent:true,opacity:.92,emissive:'#9fc3dd',emissiveIntensity:.25});for(let i=0;i<7;i++){const g=gr(0,R(-20,-7),0);for(let j=0;j<6;j++){const o=new T.Mesh(G.sph,m);o.position.set(R(-5,5),R(-.6,1),R(-2,2));o.scale.set(R(2,4),R(1.1,2),R(1.6,2.6));g.add(o)}g.userData=[i/7*TAU,R(76,92)];nuv.push(g)}}

/* ---------- umore del cielo ---------- */
const UM={calore:['#f1cd88',3.7,'#ffe09a',.6],siccita:['#ecd09a',3.3,'#ffe6b0',.55],'incendio-casa':['#a7b0ba',1.9,'#f0ece6',.5],blackout:['#22335a',.4,'#9db4e8',.2],sostanze:['#c3cba6',2.3,'#f2f0d2',.5],dispersi:['#40557e',.75,'#a9bfe8',.3],x:['#8fc4e6',3.1,'#fff0d6',.55],allerta:['#8fc4e6',3,'#fff0d6',.55],temporale:['#6d8296',1.1,'#c9d8ea',.4],alluvione:['#9db8c9',2.5,'#eef2f4',.6],frana:['#9db3bd',2.1,'#f0e8da',.5],incendio:['#d9a57c',2.4,'#ffc58a',.45],neve:['#c3d7e8',2.2,'#f3f6ff',.65],ricovero:['#f0c49a',2.8,'#ffd6a0',.5],attesa:['#a9d3ec',3.1,'#fff0d6',.55]};
const AL_UM=[['#8fc4e6',3.1],['#a9c3cf',2.4],['#9aa9b5',1.7],['#77889a',1.2]];

/* ---------- telecamera ---------- */
let partita=null,sel=null,pausa=calmo,tempo=0,W=1,HH=1,off=0;
const C={x:0,y:2,z:0,r:150,t:.35,p:1.07},D={x:0,y:1,z:0,r:150,t:.35,p:1.07};
function intera(){const a=W/HH;return a<.8?min(510,107/Math.tan(.279)/a*.92):min(365,max(258,258*(1.4/a)))}
let lim=0,zz=1;try{const v=localStorage.getItem('citta-lim');lim=v===null?(matchMedia('(pointer:coarse)').matches&&innerWidth>=1500?1:0):+v}catch(e){}
const lato=()=>W<=760&&!(HH<=520&&W>=600);
function mLim(){document.body.classList.toggle('lim',!!lim&&innerWidth>1000);$('bLim').setAttribute('aria-pressed',!!lim)}
function ridim(){W=innerWidth;HH=innerHeight;zz=W<=1000||HH<=520?1:cl(min(W/1440,HH/800),1,3)*(lim?1.16:1);document.documentElement.style.setProperty('--z',zz.toFixed(3));mLim();pr=prMax();ren.setPixelRatio(pr);ren.setSize(W,HH,false);cam.aspect=W/HH;cam.updateProjectionMatrix();uS.value=HH*pr/(2*Math.tan(cam.fov*PI/360));if(!sel){const r=intera()*(partita&&!lato()?1.28:1);Object.assign(D,{r},largaMare(r))}}
addEventListener('resize',ridim);
const cop=n=>/^(https|\/)/.test(n)?n:PC+n;
/* schermata d'inizio: si chiude con una scelta; dopo «Esplora» un numero vicino al centro invita a toccarlo */
/* quanto allontanarsi perché la scena stia tutta nello spazio lasciato libero dalla scheda */
function quanto(z){const e=$('scheda').getBoundingClientRect(),sotto=lato(),l=sotto?1:max(.35,1-(W-e.left)/W),h=sotto?max(.3,1-e.height/HH):1;return min(2.6,max(1,(sotto?.79:.98)/(W/HH*l),(sotto?.7:.8)/h)*(LARGO[z.id]&&(sotto||z.id==='casa')?LARGO[z.id]:1))}
/* scene larghe: sul telefono serve un po' più di distanza */
const LARGO={frana:1.22,casa:1.2,elicottero:1.4,scuola:1.28,dispersi:1.15,incendio:1.15};
function compatta(v){$('scheda').classList.toggle('compatta',v);$('leggi').setAttribute('aria-expanded',!v);$('leggi').textContent=v?'Cosa fare e cosa evitare':'Torna alla scena'}
$('leggi').onclick=()=>{compatta($('leggi').getAttribute('aria-expanded')==='true');if(sel&&!manuale)D.r=vista(sel).r;$('corpo').scrollTop=0};
const mostraAvvio=()=>{noGuida();document.body.classList.add('avvio');$('avvio').hidden=false;$('aTit').focus({preventScroll:true})};
/* pulsante «Menu», sempre presente: una sfida in corso chiede conferma prima di perdere i punti */
$('bMenu').onclick=()=>{const g=partita;if(g&&g.sq&&!g.finita)return chiudiGioco();if(g)esciGioco();ferma();vai(null,0);mostraAvvio()};
const viaAvvio=()=>{$('avvio').hidden=true;document.body.classList.remove('avvio')},noGuida=()=>{const g=document.querySelector('.guida');g&&g.classList.remove('guida')};
function esplora(){viaAvvio();let m=1e9,b=null;etichette();for(const e of sp){if(e.hidden)continue;const c=e.getBoundingClientRect(),d=hypot(c.left+22-W/2,c.top+22-HH/2);if(d<m){m=d;b=e}}b&&(b.classList.add('guida'),b.focus({preventScroll:true}))}
function vai(z,fuoco=1){manuale=false;chiudiRuoli(false);if(z){viaAvvio();noGuida()}
 zitto();chiudiPA();presenze(z);if(z!==sel)SU.volo();sel=z;SU.ambiente(z&&z.id);document.body.classList.toggle('aperta',!!z);$('scheda').hidden=!z||!!partita;$('spilli').hidden=!!z;KIT.forEach(k=>k.e.hidden=true);
 if(!z){{const r=intera()*(partita&&!lato()?1.28:1);Object.assign(D,{x:0,y:1,z:0,r,t:.35,p:1.07},largaMare(r))}try{history.replaceState(0,'',location.pathname+location.search)}catch(e){}if(fuoco)$('scena').focus({preventScroll:true});return}
 compatta(true);Object.assign(D,vista(z));
 while(C.t-D.t>PI)C.t-=TAU;while(D.t-C.t>PI)C.t+=TAU;
 $('tit').textContent=z.t;$('intro').textContent=z.i;$('si').innerHTML=li(z.si);$('no').innerHTML=li(z.no);$('casi').innerHTML=z.c.map(c=>`<details><summary>${c[0]}</summary><ul>${li(c[1])}</ul></details>`).join('');$('link').innerHTML=`<a href="${cop(z.l[0])}">${z.l[1]}</a>`;$('fonti').innerHTML=(FON[z.id]||[]).map(f=>`<li><a href="${cop(f[1])}">${f[0]}</a></li>`).join('');$('conta').textContent=`${z.k} di ${Z.length}`;$('corpo').scrollTop=0;azione(z);riempiRuoli(z);{const v=document.createElement('div');v.id='viag';v.hidden=true;v.innerHTML='<span role="status"></span><button type="button">Salta il tragitto</button>';$('azione').append(v)}const pa=preparaPA(z);D.r=vista(z).r;
 z.q=0;z.go=0;z.d=0;if(pa&&!EV[z.id]){if(SPED[z.id].prima){setTimeout(()=>{if(sel===z&&PA.id===z.id&&!PA.s)parti(()=>{if(sel===z&&!z.toc)attiva(z,1)})},1700)}else if(!['calore','defibrillatore','blackout'].includes(z.id))/* lì i soccorsi partono quando qualcuno chiama il 112 */setTimeout(()=>{if(sel===z&&PA.id===z.id)parti()},{treno:6500}[z.id]||4600)}
 if(EV[z.id])setTimeout(()=>{if(sel===z&&!z.toc)avvia(z)},calmo?0:1300);else if(z.range){z.go=.75;$('acqua').value=75}else if(pa&&SPED[z.id].prima);else if(z.id==='treno')setTimeout(()=>{if(sel===z&&!z.toc&&!calmo){const m=manuale;$('azione').querySelector('button').click();manuale=m}},1500);else if(z.on&&z.id!=='incendio')setTimeout(()=>{if(sel===z&&!z.toc)attiva(z,1)},calmo?0:1500);z.toc=0;
 try{history.replaceState(0,'','#'+z.h)}catch(e){}if(fuoco)$('tit').focus({preventScroll:true})}
const COL=['Verde','Gialla','Arancione','Rossa'],DICO=['Verde: nessuna allerta. Non sono previsti fenomeni significativi, ma un temporale improvviso è possibile.','Gialla: criticità ordinaria. Sono possibili fenomeni localizzati, anche intensi.','Arancione: criticità moderata. I fenomeni possono essere diffusi e pericolosi.','Rossa: criticità elevata. Sono previsti fenomeni molto intensi, che possono causare gravi danni.'];
const GIROC=[['Ingresso','La guardiania registra chi entra e chi esce. Mezzi e persone hanno passaggi separati.',-21.6,5,41,10,.12,1.12],['Segreteria','Qui ti registri all’arrivo e segnali medicine, allergie e altri bisogni.',-17.2,4.9,39.4,9,.1,1.1],['Infermeria','I soccorritori della Misericordia assistono chi si è fatto male o non sta bene.',-19.1,4.8,33.2,8.5,.1,1.08],['Bagni e docce','Stanno lontani dalla cucina e si puliscono più volte al giorno. Un bagno è accessibile a chi usa la carrozzina.',-25,4.8,33.4,9.5,.1,1.12],['Cucina e mensa','I volontari cucinano e servono i pasti. Si fa la fila e si mangia insieme.',-12.4,4.8,34,10.5,.05,1.06],['Tende','Ogni famiglia ha i suoi letti e le coperte per dormire.',-18,4.8,30,10.5,.05,1.02],['Area gioco','I bambini giocano con un volontario: anche questo aiuta a stare meglio.',-11.6,4.8,39.8,8.5,.1,1.05]];
/* inquadratura di partenza di ogni luogo: la stessa quando si apre, quando si ricomincia e quando si chiudono i compiti. VISTA corregge i casi in cui case o alberi coprono la scena. */
const VISTA={coc:{y:7.9,z:-2.9},allerta:{y:8},terremoto:{y:7.8,z:-9},temporale:{x:-28.2,y:5.9,z:13.6,r:19,t:-.82,p:1.13},incendio:{x:-27.4,y:9.4,z:-11.4,r:21.5},frana:{x:26.8,y:4,z:-22.6,r:29,t:1.05,p:.8},casa:{x:9.4,y:6.3,z:22},alluvione:{x:29.5,y:3.4,z:10,p:.86}};
const AMPIO={casa:1.15,elicottero:1.15,scuola:1.16,dispersi:1.17,incendio:1.2,coc:1.18,defibrillatore:1.25,'it-alert':1.24,blackout:1.24,sede:1.25};
function vista(z){const[x,q]=z.p,[r,t,p]=z.cam,g=z.tg||[x,H(x,q)+1.7,q],v={x:g[0],y:g[1],z:g[2],r,t,p,...VISTA[z.id]};/* apertura più ampia: tutta la scena si vede prima dei primi piani, che restano com'erano */v.r*=quanto(z)*(AMPIO[z.id]||1.2);return v}
function inquadra(z){manuale=false;Object.assign(D,vista(z))}

/* Il tour dei compiti è indipendente dai comandi della simulazione. */
let ruoliAttivi=false,ruoliIndice=0;
function cameraRuoliAttiva(){return ruoliAttivi&&PA.s!==1}
function chiudiRuoli(rientra=true){ruoliAttivi=false;ruoliIndice=0;$('scheda').classList.remove('ruoli-aperti');$('ruoliPannello').hidden=true;$('ruoliApri').textContent='Chi fa cosa?';$('ruoliApri').setAttribute('aria-expanded','false');if(rientra&&sel&&PA.s!==1)inquadra(sel)}
function riempiRuoli(z){const a=$('ruoliScelta');a.textContent='';(RUOLI[z.id]||[]).forEach((r,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=r[0];a.append(o)});$('ruoli').hidden=!a.options.length}
const RUOLI_FONTI={ingv:'https://www.ingv.it/monitoraggio-e-infrastrutture/emergenze/emergenze-sismiche',mis:'https://www.ares118.it/carta-dei-servizi/il-servizio-118.html',cri:'https://www.ares118.it/carta-dei-servizi/il-servizio-118.html',sa:'https://www.cnsas.it/',ps:'https://poliziadistato.it/articolo/46-Stradale',pc:'https://volontariato.protezionecivile.gov.it/it/volontariato-di-protezione-civile/',jeep:'https://volontariato.protezionecivile.gov.it/it/volontariato-di-protezione-civile/',acqua:'https://volontariato.protezionecivile.gov.it/it/volontariato-di-protezione-civile/'};
/* accanto al nome: la divisa dell'ente, con gli stessi colori delle figure in scena; per chi non ha divisa un disegno del suo lavoro */
const SEGNI=[[/Vigili del fuoco/,'vvf'],[/Soccorso alpino/,'sa'],[/[Cc]arabinieri/,'cc'],[/Polizia locale/,'pl'],[/Polizia/,'ps'],[/anitari|elisoccorso|Elisoccorso|Misericordia/i,'mis'],[/veterinari|ospedal/i,'camice'],[/Protezione Civile|Volontari|Sala radio/,'pc'],[/Gestore|Tecnici|Centro Funzionale/,'tecnico'],[/Insegnanti/,'scuola'],[/Centrale/,'cuffie'],[/Comune|Sindaco|Autorità/,'comune']];
const segnoRuolo=r=>{const k=r[2]&&DIV[r[2]]?r[2]:(SEGNI.find(s=>s[0].test(r[0]))||[0,'persona'])[1],o=DIV[k]||{camice:{c:'#f4f6f8',st:'#8fb8d8'},tecnico:{c:'#ff7a1a',st:'#dfe3e8',e:'#f2c230'},scuola:{c:'#33698f'},cuffie:{c:'#0b3a75'},comune:{c:'#34435e'},persona:{c:'#3b8f5a'}}[k],R=(f,x,y,w,h,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`,cas=k==='jeep'&&sel&&sel.id==='incendio'?'#d3202a':o.e;
 let s=R('#dcebf8',0,0,56,64,10)+R(o.c,8,40,40,24,9)+R(o.pe||'#d9a07a',23,32,10,10,3);if(o.sp)s+=R(o.sp,8,40,40,7,5);if(o.v)s+=R(o.v,15,41,26,23,4);if(o.st)s+=R(o.st,15,53,26,4);
 s+=`<circle cx="28" cy="24" r="11" fill="${o.pe||'#d9a07a'}"/><circle cx="24" cy="25" r="1.6" fill="#1d1d22"/><circle cx="32" cy="25" r="1.6" fill="#1d1d22"/>`;
 if(cas)s+=`<path d="M15 21a13 12 0 0 1 26 0z" fill="${cas}" stroke="#5b6b7a" stroke-width=".8"/>`+R(cas,13,19.5,30,3.4,1.5);else if(o.b)s+=R(o.b,16,10,24,8,4)+R(o.bf||o.b,16,16,24,3)+R('#111',17,18.5,22,2.4,1.2);else s+=`<path d="M17 23a11 12 0 0 1 22 0q-11-7-22 0z" fill="${o.h||'#3a2a20'}"/>`;
 if(k==='cuffie')s+='<path d="M16 25a12 13 0 0 1 24 0" fill="none" stroke="#22272d" stroke-width="2.4"/>'+R('#22272d',14,22,5,9,2)+R('#22272d',37,22,5,9,2);if(k==='comune')s+='<path d="M14 42l24 22h-8L10 47z" fill="#0a8a43"/><path d="M17 41l23 21-2 2L14 43z" fill="#fff"/><path d="M20 41l22 20-2 2L17 42z" fill="#d3202a"/>';
 return`<svg viewBox="0 0 56 64" width="56" height="64" focusable="false">${s}</svg>`};
function mostraRuolo(indice,arrivo2=0){
 const z=sel,l=z&&RUOLI[z.id];if(!l||!l.length)return;
 ruoliIndice=cl(indice,0,l.length-1);const r=l[ruoliIndice],a=$('ruoliScelta');a.value=String(ruoliIndice);$('ruoliContatore').textContent='Compito '+(ruoliIndice+1)+' di '+l.length;$('ruoliNome').textContent=r[0];$('ruoliTesto').textContent=r[1];$('ruoloSegno').innerHTML=segnoRuolo(r);
 $('ruoliPrima').disabled=ruoliIndice===0;$('ruoliDopo').disabled=ruoliIndice===l.length-1;
 /* un pulsante appena disabilitato perde il fuoco: lo si riporta su «Chi fa cosa?» */if(document.activeElement&&document.activeElement.disabled)$('ruoliApri').focus();
 const f=RUOLI_FONTI[r[2]]||(z.id==='112'?'https://prefettura.interno.gov.it/it/prefetture/rieti/112-nue-numero-unico-emergenza':r[0].includes('Elisoccorso')?'https://www.ares118.it/elisoccorso.html':'https://servizio-nazionale.protezionecivile.gov.it/it/strutture-operative/');$('ruoliFonte').href=f;
 /* Non saltare a un luogo estraneo: il ruolo senza un mezzo visibile resta nella panoramica. */
 let obiettivo=r[3]||null;
 if(!obiettivo&&r[2]&&z.id==='caserme'){const sede=SEDI.find(x=>x[0]===r[2]);if(sede)obiettivo=[sede[2],sede[3]]}
 else if(!obiettivo&&r[2]&&SPED[z.id]){const m=SPED[z.id].m.find(x=>x[0]===r[2]);if(m)obiettivo=[m[1],m[2]]}
 if(PA.s===1){$('ruoliNota').textContent='I mezzi stanno arrivando: scegli il compito dopo il tragitto per vedere la squadra.';return}
 $('ruoliNota').textContent=obiettivo?'Inquadratura della zona assegnata alla squadra.':'Questo compito può svolgersi anche fuori dalla scena inquadrata.';
 if(arrivo2&&manuale)return;
 manuale=false;if(obiettivo){const[x,z1,su=1.4,lon=14,gira=z.cam[1]]=obiettivo;Object.assign(D,{x,y:H(x,z1)+su,z:z1,r:Math.max(11,lon*quanto(z)),t:gira,p:1.04})}else inquadra(z);
}
$('ruoliApri').onclick=()=>{if(ruoliAttivi){chiudiRuoli();return}if(!sel)return;ruoliAttivi=true;$('scheda').classList.add('ruoli-aperti');$('ruoliPannello').hidden=false;$('ruoliApri').setAttribute('aria-expanded','true');$('ruoliApri').textContent='Chiudi i compiti';mostraRuolo(0)};
$('ruoliScelta').onchange=e=>mostraRuolo(Number(e.target.value));
$('ruoliPrima').onclick=()=>mostraRuolo(ruoliIndice-1);
$('ruoliDopo').onclick=()=>mostraRuolo(ruoliIndice+1);
$('ruoliVista').onclick=()=>{chiudiRuoli();$('ruoliApri').focus()};

function azione(z){const a=$('azione');
 if(z.id==='allerta'){a.innerHTML=`<div class="colori" role="group" aria-label="Colori dell’allerta">${COL.map((c,i)=>`<button type="button" data-l="${i}" style="background:${['#1fa34a','#ffd21f','#ff9c2b','#c8161f'][i]};color:${i===3?'#fff':'#111'}">${c}</button>`).join('')}</div><p id="esito" role="status"></p>`;const f=i=>{livello=i;$('esito').textContent=DICO[i];a.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))};a.onclick=e=>{const b=e.target.closest('button');b&&f(+b.dataset.l)};f(livello)}
 else if(z.range){a.onclick=null;a.innerHTML=`<label for="acqua">${z.range}</label><input id="acqua" type="range" min="0" max="100" value="75"><p id="faseV" role="status"></p>`;$('acqua').oninput=e=>{z.go=e.target.value/100;if(calmo)z.q=z.go}}
 else if(z.id==='treno'){a.innerHTML=`<div class="tre" role="group" aria-label="Scene">${['Treno fermo','Auto sui binari','Albero sui binari'].map((x,i)=>`<button type="button" data-n="${i+1}">${x}</button>`).join('')}</div><p id="faseV" role="status"></p>`;a.onclick=e=>{const b=e.target.closest('button');if(!b)return;TR.n=+b.dataset.n;TR.q=0;faseT=-1;z.toc=1;a.querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',k===b));SU.attiva('treno',TR.n)}}
 else if(z.id==='neve'||z.id==='ricovero'){const C=z.id==='ricovero';a.innerHTML=`<button type="button">${z.on}</button><button type="button" id="due">${C?'Entra nel campo':'Fai scendere la valanga'}</button><p id="faseV" role="status"></p>`;let n=-1;a.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id!=='due'){z.toc=1;attiva(z,z.go?0:1);if(!C){VS.go=VS.q=0;faseV=0;$('faseV').textContent='';$('due').textContent='Fai scendere la valanga';inquadra(z)}return}
   if(C){n=(n+1)%(GIROC.length+1);const g=GIROC[n];if(!g){n=-1;inquadra(z)}else Object.assign(D,{x:g[2],y:g[3],z:g[4],r:g[5]*quanto(z),t:g[6],p:g[7]});b.textContent=g?(GIROC[n+1]?'Avanti: '+GIROC[n+1][0]:'Torna a tutto il campo'):'Entra nel campo';$('faseV').innerHTML=g?`<b>${g[0]}.</b> ${g[1]}`:''}
   else{const v=VS.go?0:1;VS.go=v;VS.q=0;faseV=-1;b.textContent=v?'Rimetti la neve sulla montagna':'Fai scendere la valanga';if(v){Object.assign(D,{x:-9,y:11.6,z:-33.2,r:16.5*quanto(z),t:-.1,p:1.12});SU.attiva('frana',1)}else{$('faseV').textContent='';inquadra(z)}}}}
 else if(EV[z.id]){a.innerHTML=`<button type="button">${z.on}</button><p id="faseV" role="status"></p>`;a.onclick=e=>{if(e.target.closest('#viag')||!e.target.closest('button'))return;z.toc=1;avvia(z)}}
 else{const r=['defibrillatore','dispersi','scuola','calore'].includes(z.id);a.innerHTML=`<button type="button">${z.on}</button>`+(z.id!=='casa'&&z.id!=='it-alert'?'<p id="faseV" role="status"></p>':'');a.onclick=e=>{if(!e.target.closest('button')||e.target.closest('#viag'))return;z.toc=1;if(r&&z.go)ricomincia(z);else attiva(z,z.go?0:1)}}}
/* arresto cardiaco e persona dispersa: «Ricomincia» riporta la scena all'inizio, paziente compreso */
function ricomincia(z){z.q=0;for(const k in CARICHI)delete CARICHI[k];dispT=dispU=scT=0;azzeraCuore();azzeraCalore();if(['calore','defibrillatore'].includes(z.id)&&!calmo){azzeraPS();preparaPA(z)}const p=$('faseV');if(p)p.textContent='';attiva(z,1)}
/* scena a fasi: (ri)comincia; se i mezzi stanno viaggiando, si salta il tragitto */
function avvia(z){const e=EV[z.id],b=$('azione').querySelector('button');if(PA.s===1){PA.dopo=0;arrivati();return}e.fatto=0;avviaEV(z.id);if(PA.id)e.viaggio=PA.s===2?1:0;if(!manuale||z.toc)inquadra(z);b.textContent='Ricomincia';SU.attiva(z.id,1)}
$('azione').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(manuale&&sel)inquadra(sel);if(b.closest('#viag')){e.stopPropagation();arrivati();return}if(PA.s===1&&!(sel&&EV[sel.id])){PA.dopo=0;arrivati()}else if(PA.id&&!PA.s&&SPED[PA.id].prima)PA.id==='dispersi'?/* il fuoristrada serve alla scena: parte subito */parti():chiudiPA()},true);
function attiva(z,v){z.go=v;SU.attiva(z.id,v);const b=$('azione').querySelector('button');if(b)b.textContent=v?z.off:z.on;if(z.id==='incendio'){vento=v?-1:1;if(boscoT>.9)boscoT=0}if(calmo||pausa)z.q=v}
const passo=k=>vai(ORD[((sel?sel.k-1:-1)+k+Z.length)%Z.length]);

/* ---------- voce e visita guidata ---------- */
const vo=$('voce');let giro=0,tm=0;const NT=innerWidth<=760?'Visita':'Visita guidata';$('bTour').textContent=NT;
function zitto(){vo.pause();diaZitto();SU.voce(0);clearTimeout(tm);$('ascolta').textContent='Ascolta'}
function parla(){const z=sel;if(!z)return;diaZitto();const u='voci/'+z.h+'.mp3?v=3';/* si alza quando si registra di nuovo una voce: il numero evita che il browser tenga la vecchia */if(!vo.src.endsWith(u))vo.src=u;vo.currentTime=0;$('ascolta').textContent='Ferma';SU.voce(1);vo.play().catch(()=>{SU.voce(0);$('ascolta').textContent='Ascolta';if(giro)tm=setTimeout(avanti,11000)})}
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
 for(const b of $('mossa').querySelectorAll('[data-m]')){b.onpointerdown=()=>{st();manuale=true;passoM[b.dataset.m]();tt=setInterval(passoM[b.dataset.m],30)};b.onpointerup=b.onpointerleave=b.onpointercancel=st;b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{manuale=true;if(e.detail===0)for(let i=0;i<5;i++)passoM[b.dataset.m]()}}addEventListener('blur',st)}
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
/* alcuni luoghi hanno due missioni: nella stessa partita se ne usa una sola, finché ci sono luoghi nuovi */
const missioni=n=>{const m=misc(MIS),v=new Set,a=m.filter(x=>!v.has(x[0])&&v.add(x[0]));return[...a,...m.filter(x=>!a.includes(x))].slice(0,n)};
const inizia=sq=>{const n=sq?conf.s*conf.d:10;partita={l:missioni(n),i:0,p:0,e:[],sq:sq?Array(conf.s).fill(0):null,t:sq?conf.t:0};domanda()};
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
const cv=$('scena'),dita=new Map;let manuale=false;let dp=0,ult=0,mosso=0;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);dita.set(e.pointerId,[e.clientX,e.clientY]);mosso=0;dp=0};
cv.onpointermove=e=>{const d=dita.get(e.pointerId);if(!d)return;const dx=e.clientX-d[0],dy=e.clientY-d[1];mosso+=abs(dx)+abs(dy);if(mosso>=8||dita.size>1)manuale=true;d[0]=e.clientX;d[1]=e.clientY;
 if(dita.size>1){const[a,b]=[...dita.values()],l=hypot(a[0]-b[0],a[1]-b[1]);if(dp)zoom(dp/l);dp=l;sposta(dx/2,dy/2)}else if(e.buttons&2||e.shiftKey)sposta(dx,dy);else{D.t-=dx*.0055;D.p=cl(D.p-dy*.0045,.25,1.5)}};
const via1=e=>{dita.delete(e.pointerId);dp=0};
cv.onpointerup=e=>{via1(e);if(mosso<8&&!dita.size){const n=performance.now();if(n-ult<340){tocca(e);ult=0}else ult=n}};cv.onpointercancel=via1;cv.oncontextmenu=e=>e.preventDefault();
cv.addEventListener('wheel',e=>{e.preventDefault();manuale=true;zoom(exp(cl(e.deltaY,-90,90)*.0016))},{passive:false});
const zoom=k=>D.r=cl(D.r*k,8,370);
function sposta(dx,dy){const k=C.r*.0011;D.x=cl(D.x-(cos(C.t)*dx+sin(C.t)*dy)*k,-88,196);D.z=cl(D.z-(-sin(C.t)*dx+cos(C.t)*dy)*k,-88,88)}
function tocca(e){if(partita)return;let m=130,q=null;for(const z of vis()){V.set(z.p[0],H(...z.p)+1.5,z.p[1]).project(cam);const d=hypot((V.x+1)*W/2-e.clientX,(1-V.y)*HH/2-e.clientY);if(d<m){m=d;q=z}}if(q){ferma();vai(q,0)}}
addEventListener('keydown',e=>{if($('elenco').open||e.ctrlKey||e.metaKey||e.altKey||(e.target instanceof Element&&(e.target.closest('input,select,textarea,[contenteditable=true]')||e.target.isContentEditable)))return;const k=e.key;
 if(partita){if(k==='Escape')chiudiGioco();else if(k==='PageDown'&&$('gAvanti')){e.preventDefault();$('gAvanti').click()}return}if(k==='PageDown'||k==='PageUp'){e.preventDefault();ferma();passo(k==='PageDown'?1:-1);return}if(k==='Escape'&&sel){ferma();vai(null)}else if(k==='n'||k==='N'){ferma();passo(1)}else if(k==='p'||k==='P'){ferma();passo(-1)}
 else if(document.activeElement===cv){if(k==='ArrowLeft')D.t-=.18;else if(k==='ArrowRight')D.t+=.18;else if(k==='ArrowUp')D.p=cl(D.p-.1,.25,1.5);else if(k==='ArrowDown')D.p=cl(D.p+.1,.25,1.5);else if(k==='+'||k==='=')zoom(.86);else if(k==='-')zoom(1.16);else return;manuale=true;e.preventDefault()}});
const daHash=()=>{const z=Z.find(z=>'#'+z.h===location.hash);if(z&&z!==sel)vai(z,0)};addEventListener('hashchange',daHash);

/* ---------- ciclo ---------- */
const bg=new T.Color,tc=new T.Color;let fr0=0,lento=0,sba=0;
/* luoghi con i mezzi che vanno e tornano: prima di tornare girano (z.d da 0 a 1), poi di nuovo per ripartire (da 1 a 2) */
let s112=1;const INV={neve:1,'112':1/* in sede i mezzi rientrano nel posto a marcia indietro, pronti a ripartire: niente giri nel piazzale */};
/*LUOGHI*/
function stato(dt){
 tempo+=dt;const t=tempo;uv.t.value=t;
 for(const z of Z){const k=z===sel?1:0;if(!k&&z.go>0&&z.id!=='incendio')z.go=0;z.a=mix(z.a,k,1-exp(-dt*2.2));if(calmo)z.a=k;const v={casa:.9,alluvione:.6,frana:.16,terremoto:4,neve:.13,'112':sel&&sel.id==='112'&&!z.go?.05:.075,attesa:.16,coc:.7,ricovero:.5,temporale:.7,incendio:2,calore:.4,siccita:.3,'incendio-casa':.8,gas:.15,blackout:.5,scuola:.13,sostanze:.5,animali:.085,'it-alert':.5,defibrillatore:.3,dispersi:.2,sede:.15}[z.id]||1;
  if(!k&&INV[z.id])/* luogo lasciato: i suoi mezzi non restano a finire il rientro */{z.q=z.d=0;if(z.id==='112')s112=1}else if(!k&&z.id==='frana')z.q=max(0,z.q-dt*1.5);else if(INV[z.id]){const m=z.go>=z.q?0:1,d=z.d||0;if(z.id==='112'&&(!m&&(!d||z.q<.5)||calmo))s112=min(1,s112+dt/5.5);if(calmo)z.d=0;else if(z.id==='neve'&&m&&!d&&codaN)/* prima passano le auto già ripartite */continue;else if(m&&z.id==='112'&&e112>0&&!(CARICHI['112']&&CARICHI['112'].t>14.4))/* l'ambulanza non si gira finché la persona è a bordo, i portelloni sono chiusi e chi guida è salito */continue;else if(m&&z.id==='112'&&!d&&z.q>.96&&s112>0){/* chi è sul posto risale sui mezzi, poi si gira */s112=max(0,s112-dt/5.5);continue}else if(z.id==='112'&&!m&&d===1&&z.q>0){/* richiamati mentre rientrano: prima tornano alla sede, poi ripartono */z.q=max(0,z.q-dt*v);continue}else if(d!==m){let n=d+dt*(z.id==='112'?.18:.3);/* richiamati a metà della manovra: prima la finiscono e rientrano, poi ripartono dalla sede */if((m||z.id==='112')&&d<1&&n>=1)n=1;else if(n>=2)n=m?n-2:0;z.d=n;continue}z.q+=cl(z.go-z.q,-dt*v,dt*v)}
  else{const g={attesa:1,scuola:1,animali:1,defibrillatore:1,dispersi:1,calore:1,frana:1,gas:1,temporale:1}[z.id]?1.15:2;z.q+=cl(z.go-z.q,-dt*v*(z.go<z.q?g:1),dt*v)}}
 matBlu.color.set(calmo||sin(t*9)>0?'#3f7bff':'#dbe6ff');recita(t,dt);campo(t,dt);valanga(t,dt);/* mentre arrivano i mezzi la scena del treno aspetta, ma una frenata cominciata finisce: il treno non resta mai sul passaggio a livello */ferrovia(t,PA.s===1&&!(sel&&sel.id==='treno'&&TR.n===1&&TR.q<.14)?0:dt);nuoviLuoghi(t,dt);mare(t,dt);
 const Q=i=>Z[i].q,A=i=>Z[i].a,E=x=>x*x*x*(x*(6*x-15)+10);
 luci.forEach((m,i)=>{const s=i===livello;m.material.color.set(LUCI[i]).multiplyScalar(s?1:.45);m.scale.x=m.scale.z=s?1.12+.04*sin(t*3):.94});
 {const q=E(Q(1));KIT.forEach(({g,i})=>{const a=mix(-1.45,1.45,i/6),r=q*1.5;g.position.set(sin(a)*r,.5+q*(.35+cos(a)*1.45)+sin(t*1.4+i)*.04*q,.12*q);g.scale.setScalar(.2+q*.8);g.rotation.y=t*.4*q*0+.15*sin(t*.8+i);g.visible=q>.01})}
 {const q=max(Q(2),.0),b=.3+.7*q;uv.tp.value=sel===Z[2]?q:.25;matN.opacity=cl(q*1.2)*.94;nub.visible=q>.01;pio.material.opacity=q*.55;pio.visible=q>.01;nub.position.x=-34+(1-q)*-10+sin(t*.2);if(pio.visible&&dt){const a=pio.geometry.attributes.position.array;for(let i=0;i<PN;i++){const o=i*6;let y=a[o+1]-dt*15,x=a[o]+dt*4;if(y<2.4){y=14;x=-47+((x+47+13*ha(i,3))%26)}a[o]=x;a[o+1]=y;a[o+3]=x-.26;a[o+4]=y+.95}pio.geometry.attributes.position.needsUpdate=true}
  const f=t%5.2,l=!calmo&&!pausa&&q>.7&&f<.5?ss(.5,.05,f):0;ful.visible=l>.12||calmo&&q>.7;lampo.intensity=l*420;rifugio(q,dt);{const k=E(cl(q*1.3)),a=t*.12,x=mix(-37+cos(a)*3,-32.2,k),z=mix(11.5+sin(a)*3,7.3,k),dx=x-barca.position.x,dz=z-barca.position.z;if(dt&&hypot(dx,dz)>.002&&hypot(dx,dz)<1)barca.rotation.y=GIR(barca.rotation.y,Math.atan2(-dz,dx),min(1,dt*2));barca.position.x=x;barca.position.z=z}barca.rotation.z=sin(t*(1+q))*(.03+.12*q);barca.rotation.x=sin(t*.9)*(.02+.08*q)}
  {const q=Q(3),y=1.35+q*2.05;fiume.position.y=y+sin(t*1.7)*.02;fiume.material.color.set('#3d86a3').lerp(tc.set('#a98a5c'),cl(q*1.6));fiume.material.opacity=.86+.1*q;galle.position.y=max(1.62,y-.28+sin(t*1.5)*.04);const g=cl((y-1.9)*1.5);galle.rotation.set(sin(t*1.1)*.05*g,g*.5,sin(t*1.3)*.07*g);galle.position.z=9.6+g*2.2;
   const n=sel===Z[3],arr=arrivo();/* chi è già in salvo resta in salvo, anche se l'acqua risale */if(!n)allTempo=allPre=0;else if(q<.58){if(allTempo<1)allTempo=allPre=0}else if(arr){if(allPre<4&&!calmo&&allTempo<1){allPre+=dt;/* prima si vede il treno fermo al segnale rosso */if(dt>0&&regiaAutomatica())Object.assign(D,{x:43.4,y:5.6,z:9.6,r:15*quanto(sel),p:.98})}else if(calmo||gomT>=1)allTempo=calmo?1:cl(allTempo+dt/17)}const k=allTempo,capX=27.25,capZ=galle.position.z+.3,shoreX=41.6,shoreZ=17.2;
   /* il gommone arriva dal fiume e, finito il soccorso, se ne va da lì */const GOV=[[66,41],[57,34],[50,29],[43,25],[39.6,19.4],[38.6,16.9]],GOR=[[41.6,17.2],[40.2,19.2],...GOV.slice(0,4).reverse()];if(!n||y<=2.55&&gomE<1&&k<1)gomT=gomE=0;else if(y>2.55){gomT=calmo?1:cl(gomT+dt/8);if(k>=1)gomE=calmo?1:cl(gomE+dt/8)}
   gommone.visible=n&&gomT>0&&gomE<1&&(y>2.55||k>=1);const a=cl(k/.34),b=cl((k-.55)/.34),c=k<.55?lungo([[38.6,16.9],[34.2,15.2],[capX,capZ]],a):lungo([[capX,capZ],[34.5,15.7],[shoreX,shoreZ]],b),vG=gomT<1?lungo(GOV,1-(1-gomT)**1.5):gomE>0?lungo(GOR,gomE*gomE):0;if(vG){const o=gommone.position,dx=vG[0]-o.x,dz=vG[1]-o.z;gommone.userData.r=dt>0&&hypot(dx,dz)>.004&&hypot(dx,dz)<2?Math.atan2(-dz,dx):gomT<1?2.5:gommone.rotation.y;c[0]=vG[0];c[1]=vG[1]}if(gommone.visible){gommone.position.set(c[0],y+.02+sin(t*2.3)*.03,c[1]);{const r=vG?gommone.userData.r:k<.55?PI*.9:.1;gommone.rotation.set(sin(t*1.9)*.04,dt>0&&!calmo?GIR(gommone.rotation.y,r,min(1,dt*5)):r,sin(t*2.3)*.04)}}
   allAuto.visible=k<.35&&(n||!sel);allPax.visible=n&&k>=.52&&k<.89;const h=cl((k-.35)/.17);allPaxPass.visible=n&&k>=.35&&k<.52;allPaxPass.position.set(mix(galle.position.x,capX,h),mix(galle.position.y+.9,y+.15,h)+sin(h*PI)*.22,mix(galle.position.z,capZ,h));allPaxPass.rotation.y=-PI/2;
   const u=cl((k-.89)/.11),[px,pz]=lungo([[42.25,17.6],[43.9,17.5],[44.5,17.3]],u);allPaxTerra.g.visible=n&&k>=.89;allSocTerra.g.visible=n;/* un Vigile del fuoco aspetta a riva */va(allPaxTerra,px,HM(px,pz)+.02,pz,dt,.7);va(allSocTerra,px+.6,HM(px+.6,pz)+.02,pz,dt,.7);
   /* la regia segue il soccorso in acqua: gommone, auto e persone restano nell'inquadratura anche sul telefono */if(n&&arr&&k>0&&k<1&&dt>0&&regiaAutomatica()){const f=k<.52?[mix(c[0],capX,.5),mix(c[1],capZ,.5)]:k<.89?c:[px+.3,pz];D.x=f[0];D.z=f[1];D.y=y+.6;D.r=15*quanto(sel);/* dall'alto quando il gommone passa dietro la casa */D.p=mix(.86,.5,ss(.45,.58,k)*(1-ss(.9,.99,k)))}
   idrovora(n,arr,k,y,dt)}
 {/* prima si allontanano le persone, poi il pendio cede */const q1=Q(4),q=cl((q1-.5)/.5);for(const w of FRA){const k=cl((q1-.02-w.k)/.46),x=mix(w.a,w.c,k),z=mix(w.b,w.d,k);va(w,x,HM(x,z)+.02,z,dt,q1>.5?(w.c>w.a?-1.9:1.9):-2.8*sign(w.a-26));/* sono in mezzo alla strada: con un altro luogo aperto lì passano i soccorsi */w.g.visible=!sel||sel===Z[4]}for(const f of fr){const k=E(cl((q-f.k*.6)/(1-f.k*.6)));const z=mix(f.z0,f.z1,k);f.m.position.set(f.x+(f.x-26)*.35*k,H(f.x+(f.x-26)*.35*k,z)+.15+abs(sin(k*PI*4+f.r))*.5*sin(k*PI),z);f.m.rotation.x=k*f.r}pali.rotation.x=E(cl(q*2-.9))*1.15;pali.rotation.z=E(cl(q*2-.9))*.4}
 {const q=calmo?0:Q(5)*(sel===Z[5]?1:0),s=q*(.6+.4*sin(t*.9));sism.forEach((g,i)=>{g.rotation.z=sin(t*13+i*1.7)*.016*s;g.rotation.x=sin(t*11+i)*.009*s;g.position.x+=(([11.6,22.4,23.4,17][i]+sin(t*17+i)*.07*s)-g.position.x)});crepe.visible=Q(5)>.5;for(const{g,w,x,z,i}of TER){const sc=Q(5)>.12,a=t*.4+i*2;g.visible=sc;w.g.visible=!sc;/* restano sulla parte lastricata, lontani dalla carreggiata e da dove l'ambulanza gira */va(w,sc?x:x+sin(a)*.3,5.62,sc?z:z+cos(a*.8)*.3,sc?0:dt)}if(sel===Z[5]){if(Q(5)>.5){sismaHaTremato=true;sismaUscita=0;ingvTempo=0}if(sismaHaTremato&&Q(5)<.08)sismaUscita=calmo?1:cl(sismaUscita+dt*.12)}else{sismaHaTremato=false;sismaUscita=0;ingvTempo=0}
  for(const p of sismaFam){const k=cl((sismaUscita-p.i*.06)/.94),[x,z]=lungo([[p.x,p.z],[17.4+p.i*.42,-8.8],[18.2+p.i*.5,-6.8],[18.5+p.i*.55,-3.7]],k);p.a.visible=k<=0;p.a.position.x=p.x+(q>.1?sin(t*17)*.07*q:0);p.w.g.visible=k>0;va(p.w,x,5.62,z,dt,.1)}
  if(sel===Z[5]&&sismaHaTremato&&Q(5)<.08&&arrivo())ingvTempo=calmo?1:cl(ingvTempo+dt*.15);
  for(const p of sismaIngv){const k=cl(ingvTempo*1.8-p.i*.08),[x,z]=lungo([[p.x,p.z],[21.5,-1.2],[20.7+p.i*.75,-.7]],k);p.w.g.visible=sel===Z[5]&&ingvTempo>0&&k<1;p.f.visible=sel===Z[5]&&k>=1;va(p.w,x,H(x,z),z,dt,-PI/2);p.f.position.set(x,H(x,z),z);p.f.rotation.y=-PI/2}
  stazSisma.visible=sel===Z[5]&&ingvTempo>.55;sba=q*.05;
  for(const k of tego){if(q>.5){k.k+=dt*.8;const f=max(0,k.k-k.d),y=max(5.68,k.y-9*f*f);k.m.visible=f>0;k.m.position.set(k.x,y,k.z+min(f,.65)*1.8);k.m.rotation.set(min(f,.65)*7,k.x,0);if(f>4)k.k=0}else{k.k=0;k.m.visible=false}}}
 {fuocoL.intensity=60+18*sin(t*9)+12*sin(t*14);
  squadraBosco(dt,t);}
 {const q=Q(7),z=Z[7],mu=z.go!==q&&!(z.d%1);giroT(spz,mix(-6.9,6.9,q),-25.4,0,z.d||0,1,.9);spz.updateMatrixWorld();/* durante la valanga lo spazzaneve resta fuori scena: lì si consegna la persona all'ambulanza */spz.visible=!(sel===z&&VS.go);disco.rotation.y=mu?t*14:0;sale.o.visible=sel===z&&spz.visible;if(sale.o.visible)sale.step(dt,mu?1:0);const x=spz.position.x;stra.scale.x=max(.001,(7.8-cl(x,-7.8,7.8))/15.6);stra.position.x=(7.8+cl(x,-7.8,7.8))/2;if(q>=.97||VS.go&&sel===z)stra.scale.x=.001;neve.step(dt,q>.9&&sel===z?.12:1)}
 {const q=Q(8),e=k=>{k=cl(k);return k*k*(3-2*k)};const g=e(q/.55),d=Z[8].d||0,n=cl((q-.6)/.36);for(const[o,P,R1,x,z,ind,f]of V112)if(d>=1)guida2(o,R1,corsaK(R1,1-g),undefined,dt);else if(d>0||g>=1)manovra(o,x,z,d,ind,f);else guida2(o,P,corsaK(P,g),undefined,dt);amb.visible=q>.02;vf.visible=q>.04;
  S112.forEach(({w,l,P,r})=>{const n1=min(n,s112),f=n1>=1,p=lungo(P,n1);va(w,p[0],3.72,p[1],dt,r);w.g.visible=n1>0&&!f;l.visible=f});soccorsi112(dt,n);acq9.o.visible=sel===Z[8];if(sel===Z[8])acq9.step(dt,n>=1&&e112<3.5&&!calmo?1:0);onde.forEach((m,i)=>{const k=(t*.55+i/3)%1;m.scale.setScalar(.35+k*2.1);m.material.opacity=(1-k)*.9*(1-cl(q*2));m.quaternion.copy(cam.quaternion);m.visible=!sel||sel===Z[8]&&!(t112>0||fatto112&&!sel.go)});CHI112.visible=fumoA.o.visible=!sel||sel===Z[8];fumoA.step(dt,t112>0||fatto112&&!sel.go?0:Q(8)>.96?.25:1)}
 {const q=Q(9);cam10.forEach((p,i)=>{const n=cl((q-p.k)/.65),a=cl(n/.6),b=cl((n-.6)/.4),fz=33.75+i*.56,x=mix(mix(11.5,20.5,a),24.5,b),z=mix(mix(36.5-p.k*8,37.6,a),fz,b);va(p,x,mix(H(x,z),3.72,ss(14,16,x)),z,dt,PI);p.g.visible=(!sel||sel===Z[9])&&n>0});if(!sel||sel===Z[9])lanciaP(palla,CER,3.72,t,bim)}
 {const q=E(Q(10));tet.position.y=10.35+q*5.2;tet.rotation.y=q*.22}
 {tende.forEach((g,i)=>{const s=sel===Z[11]?E(cl(Q(11)*2-i*.13)):1;g.scale.set(mix(.9,1,s),max(.04,s),mix(.9,1,s))})}
 scene2(dt,t,Q,E);
 polv.step(dt,sel===Z[4]||sel===Z[5]?1:0);
 nuv.forEach((g,i)=>{const[a,r]=g.userData,k=a+t*.012;g.position.x=cos(k)*r;g.position.z=sin(k)*r});
  if(PA.id&&PA.s<2){for(const o of GETTI[PA.id]||[])o.visible=false;if(PA.id==='incendio-casa')pompS.g.visible=false}
 let u=UM[sel?sel.id:'x']||UM.x;if(sel===Z[0])u=[...AL_UM[livello],'#fff0d6',.5];if(sel===Z[2]&&Q(2)<.3)u=UM.x;
 const k=calmo?1:1-exp(-max(dt,.016)*2);bg.copy(S.background).lerp(tc.set(u[0]),k);S.background.copy(bg);S.fog.color.copy(bg);sole.intensity=mix(sole.intensity,u[1],k);sole.color.lerp(tc.set(u[2]),k);S.environmentIntensity=mix(S.environmentIntensity,u[3],k)}
/* Segue le fasi mobili dei soccorsi, senza sottrarre il controllo manuale. */
function seguiSoccorso(){
 if(!sel||calmo||pausa||!regiaLibera()||partita||giro||PA.s===1)return;
 const ruolo=ruoliAttivi&&(RUOLI[sel.id]||[])[ruoliIndice],id=sel.id;
 /* chi rianima resta al centro, non dietro i pulsanti */
 /* persona dispersa: la valutazione e l'accompagnamento restano al centro */
 if(id==='incendio-casa'&&!ruolo&&casaRecT>.02)Object.assign(D,{x:mix(18.6,20.4,ss(.3,.6,casaRecT)),y:5.6,z:mix(50.4,52.2,ss(.3,.6,casaRecT)),r:20*quanto(sel),t:GIR(D.t,.25,1),p:1.02});
 if(id==='dispersi'&&!ruolo&&dispU>0&&dispU<18)Object.assign(D,{x:-42.4,y:9.4,z:-28.6,r:17*quanto(sel),t:GIR(D.t,-.35,1),p:1});
 if(id==='dispersi'&&(!ruolo||ruolo[2]==='sa'||ruolo[2]==='mis')&&dispT>0&&dispT<1){const p=dispT<=.35?dispersoSed.position:disperso.g.position,f=ss(.9,.99,dispT);Object.assign(D,{x:mix(p.x+.3,-45.7,f),y:mix(max(p.y,8)+.9,9.4,f),z:mix(p.z,-28.9,f),r:mix(11,14,f)*quanto(sel),t:GIR(D.t,-.35,1),p:1.02})}
 if(id==='incidente'&&(!ruolo||ruolo[2]==='hems')&&EV.incidente.n){const q=EV.incidente.q;if(q>.60&&q<.94){const p=ELIINC.position,carico=q>=.72&&q<.775;Object.assign(D,{x:p.x+(carico?.7:0),y:p.y+(carico?-.5:.2),z:p.z+(carico?1.5:0),r:(carico?14:q<.70?19:17)*quanto(sel),t:GIR(D.t,.42,1),p:.90})}else if(q>=.94&&q<.965){const p=BARH.visible?BARH.position:{x:OX+6,y:OY,z:OZ+8.4};Object.assign(D,{x:p.x,y:p.y+1.1,z:p.z,r:15*quanto(sel),t:GIR(D.t,.42,1),p:.98})}else if(q>=.965&&q<1){/* prima della fine la regia torna sulla strada che riapre: a fine scena l'inquadratura è già ferma */const c=EV.incidente.cam[8];Object.assign(D,c,{r:c.r*quanto(sel),t:GIR(D.t,c.t,1)})}}
}
function telecamera(dt){
 seguiSoccorso();
 const k=calmo?1:1-exp(-dt*(sel?2.6:3));for(const i in C)C[i]=mix(C[i],D[i],i==='t'||i==='p'?min(1,k*2):k);if(!sel&&!pausa&&regiaLibera()&&!giro&&performance.now()-att>4000)D.t+=dt*.035;
 const s=sin(C.p),sx=sba*sin(tempo*31),sy=sba*sin(tempo*27);cam.position.set(C.x+C.r*s*sin(C.t)+sx,C.y+C.r*cos(C.p)+sy,C.z+C.r*s*cos(C.t));cam.lookAt(C.x+sx,C.y+sy,C.z);
 const st=lato();const pn=partita?$('gioco'):sel?$('scheda'):0,oy=pn&&st?pn.offsetHeight/2:0,ox=pn&&!st?(HH<=520?190:(partita?213:203)*zz):0;off=mix(off,1,k);ofx=mix(ofx,ox,k);ofy=mix(ofy,oy,k);cam.setViewOffset(W,HH,ofx,ofy,W,HH);
 const q=cl(C.r*.62,17,104);sole.target.position.set(C.x,3,C.z);sole.position.set(C.x-74,102,C.z+71);if(abs(q-omb)>.6){omb=q;const c=sole.shadow.camera;c.left=c.bottom=-q;c.right=c.top=q;c.near=5;c.far=340;c.updateProjectionMatrix()}
 cam.updateMatrixWorld()}
let ofx=0,ofy=0,omb=0,att=0;for(const e of['pointerdown','wheel','keydown'])addEventListener(e,()=>att=performance.now(),{passive:true});
const sp=[...$('spilli').children];
function etichette(){if(!sel)ORD.forEach((z,i)=>{V.set(z.p[0],z.y,z.p[1]).project(cam);sp[i].style.transform=`translate(${(V.x+1)*W/2}px,${(1-V.y)*HH/2}px)`});
 else if(sel===Z[1])KIT.forEach(({g,e,i})=>{const q=Z[1].q>.8;e.hidden=!q;if(q){g.getWorldPosition(V);V.y+=i===3?1.15:-.22;V.project(cam);e.style.transform=`translate(-50%,0) translate(${(V.x+1)*W/2}px,${(1-V.y)*HH/2}px)`}})}
function targaGas(){const v=sel===Z[15]&&!partita;tarG.hidden=!v;if(!v)return;const q=Z[15].q,k=q<.2?0:q<.93?1:2;tarG.textContent=['Gas in casa: pericolo','Il gas sta uscendo','Aria pulita'][k];tarG.style.background=['#b3121d','#9a4300','#0b6b34'][k];V.set(GX,GY+3.35,GZ-.2).project(cam);tarG.style.transform=`translate(-50%,-100%) translate(${(V.x+1)*W/2}px,${(1-V.y)*HH/2}px)`}
function disegna(){ren.render(S,cam)}
let pt=0,ombre=1,veloce=0;
function adattaQualita(vero){
 if(vero<=0||vero>=8000||document.hidden)return;
 lento=mix(lento,vero>40?1:0,1-exp(-min(vero,900)/2200));
 if(lento>.7){lento=0;veloce=0;
  /* Ridurre prima la frequenza delle ombre, poi solo il sovracampionamento. */
  if(ombre===1){ombre=2;return}
  if(tetto1>.45&&pr>1.01){tetto1*=.78;ridim()}
  else if(ombre){ombre=0;sole.castShadow=false;ren.shadowMap.needsUpdate=true}
  return
 }
 /* I cali transitori non diventano permanenti: recupero graduale dopo circa 13 s fluidi. */
 veloce=mix(veloce,vero<25?1:0,1-exp(-min(vero,900)/8000));
 if(veloce>.8){veloce=0;const obiettivo=max(1,prBase());
  if(pr<obiettivo-.01){tetto1=min(1,max(tetto1*1.18,1.08/prBase()));ridim()}
  else if(ombre===0){ombre=2;sole.castShadow=true;ren.shadowMap.needsUpdate=true}
  else if(ombre===2)ombre=1
 }
}
function ciclo(n){requestAnimationFrame(ciclo);const dt=min(.05,(n-pt)/1000||.016);const vero=n-pt;pt=n;stato(pausa?0:dt);telecamera(dt);if(fr0++%(ombre===2?6:tel?3:2)===0&&ombre)ren.shadowMap.needsUpdate=true;disegna();etichette();targaGas();
 if(fr0>8)adattaQualita(vero)}
ridim();Object.assign(C,{r:D.r*(calmo?1:1.35),t:calmo?D.t:D.t-.7});if(!calmo)for(let i=0;i<60;i++)stato(.05);else for(let i=0;i<60;i++)stato(.05);
$('attesa').hidden=true;window.cittaPronta=1;daHash();if(!sel)mostraAvvio();
if(self.__prova)self.P={S,cam,mare:()=>({navi:NAVI,livello:livelloMare,stato:MA}),pitta:()=>PITTA,LT,missioni,stradaDi,pa:PA,HM,superficie,suolo:suoloM,ponte:(x,z)=>abs(x-XP)<1.16&&z>2.8&&z<15.2,SUPERF,sede:(x,z)=>Object.values(BASE).some(b=>hypot(b[0]-x,b[1]-z)<4)||hypot(x+21.4,z+36.5)<4,carichi:CARICHI,varchi:{incidente:KINC,112:K112},e112:()=>e112,elib:ELIB,asc:ASCE,scT:()=>scT,giroFuori:()=>Array.from({length:400},(_,i)=>{const a=cJ.getPointAt(i/400),q=cJ.getTangentAt(i/400);return[a.x,a.z,Math.atan2(-q.z,q.x)]}),fuoristrada:k=>{jD=k*JL;jP=0;jI=max(0,JS.findIndex(s=>s[0]>jD));const a=cJ.getPointAt(k);sbarra.rotation.z=hypot(a.x+23.1,a.z-41.4)<2.6?1.35:0},preme:()=>CR.preme,avanzamento:()=>{const e=sel&&EV[sel.id]||{},f=v=>+(+v||0).toFixed(3);return[sel?f(sel.q):0,f(e.q),f(e.u),f(min(CR.T,100)),f(CR.W),f(min(CR.U,60)),VPS.id||0,f(min(VPS.T,17)),f(min(calT,60)),f(min(calS,80)),f(dispT),f(min(dispU,20)),f(min(scT,100)),f(boscoT),f(min(t112,80)),f(min(valT,70)),f(min(ASCE.T,20)),f(min(ASCE.U,30)),f(sismaUscita),PA.s,...(PA.f||[]).map(w=>w.g.visible?w.g.position.x.toFixed(2)+','+w.g.position.z.toFixed(2):'-'),($('faseV')||{}).textContent].join('|')},boscoT:()=>boscoT*BOSD,vps:VPS,cal:()=>[calT,calS],amO,appoggia,flotta,SPED,libero:trattoLibero,punto:liberoSoccorso,ingombri:INGOMBRI,strade:STRADE,ruoli:RUOLI,casi:CASI,strada2,VNE,Z,C,D,H,durate:()=>Object.keys(SPED).filter(id=>SPED[id].m).map(id=>[id,+max(12,...SPED[id].m.map((a,i)=>{const f=flotta(id,i,a);return f.mancante?0:f.LC/max(8.5,max(.01,...SPED[id].m.map((b,j)=>{const g=flotta(id,j,b);return g.mancante?0:g.LC}))/11.5)+1.1+i*.7})).toFixed(1)]),stato:()=>({sel:sel&&sel.id,ev:sel&&EV[sel.id]?+EV[sel.id].q.toFixed(3):null,q:sel?+sel.q.toFixed(3):null,pa:PA.id,pas:PA.s,rcpT,cuore:CR,dispT,giro:!!giro,partita:!!partita}),visibiliStrani:()=>{const r=[];S.traverse(o=>{if(typeof o.visible!=='boolean')r.push((o.name||o.type)+':'+typeof o.visible+':'+o.visible);/* cose di un solo luogo lasciate in vista in un altro */if(sel&&o.userData.solo&&o.userData.solo!==sel.id){let v=o;while(v&&v.visible)v=v.parent;if(!v)r.push(o.name+' in '+sel.id)}});return r},tragitti:()=>Object.keys(SPED).flatMap(id=>SPED[id].m.map((a,i)=>{const P=flotta(id,i,a).P,f=P.map(([x,z])=>min(...STRADE.map(v=>dl(x,z,v))));return[id+' '+a[0],P.length,max(...f),f[0],f[f.length-1],min(...P.map(([x,z])=>hypot(x-Z.find(q=>q.id==='incendio').p[0],z-Z.find(q=>q.id==='incendio').p[1]))),!!a.fisso]})),vai:n=>vai(n===null?null:Z[n]),avanza:(s,vedi=1)=>{for(let i=0;i<s*20;i++){stato(.05);telecamera(.05)}if(!vedi)return;ren.shadowMap.needsUpdate=true;disegna();etichette();targaGas()},attiva:(n,v)=>attiva(Z[n],v),info:()=>ren.info.render,suoni:SU.prova,disperso:()=>dispT,parti:()=>{const z=sel;if(PA.id&&!PA.s)parti(SPED[z.id].prima?()=>attiva(z,1):0)},manuale:()=>manuale,valanga:()=>({t:+valT.toFixed(1),sullaBarella:!!valBar&&valBar.visible&&hypot(valTrov.position.x-valBar.position.x,valTrov.position.z-valBar.position.z)<.1,sullaSlitta:hypot(valTrov.position.x-toboga.position.x,valTrov.position.z-toboga.position.z)<.1,persona:valTrov.visible,nelVano:valCura.visible&&valCura.position.x<-4.75,guida:valSan[1].g.visible,aperta:valAp.visible,partita:valAmb.visible&&valAmb.position.x<-6.35}),figure:()=>({vittima:rcpVittima.visible||rcpNudo.visible,massaggio:mass.visible||rcpMass.visible,dae:usaD.visible||rcpGin.visible,placche:placcheC.visible||placcheR.visible,disperso:disperso.g.visible||dispersoSed.visible,squadra:dispSoc.g.visible||dispVal.visible}),nitidezza:(ms,passi=1)=>{if(ms)for(let i=0;i<passi;i++)adattaQualita(ms);return{pr,ombre,larghezza:ren.domElement.width,altezza:ren.domElement.height,texture:[msg.material.map.image.width,msg.material.map.image.height],tel}}};
else requestAnimationFrame(ciclo);
}
