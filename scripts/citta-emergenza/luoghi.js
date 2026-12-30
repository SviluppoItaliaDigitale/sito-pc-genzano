/* ================= Enti, sedi, bandiere, partenze dei soccorsi e luoghi della fascia nuova =================
   Questo file si aggiunge a scena.js nel punto segnato con LUOGHI: usa gli stessi mattoni (persona, viv, va, posa...). */
/* divise: div = soccorritore, compare nella scena solo quando i mezzi sono arrivati */
const DCC={c:'#1b2233',g:'#1b2233',st:'#d3202a',b:'#1b2233',bf:'#d3202a',pe:'#e0b48c',h:'#222',div:1},DPS={c:'#24406e',g:'#8fa3bd',st:'#dfe3e8',b:'#24406e',bf:'#dfe3e8',pe:'#d9a07a',h:'#222',div:1},DPL={c:'#22345c',g:'#22345c',v:'#e8e23a',st:'#f4f6f8',b:'#ffffff',bf:'#22345c',pe:'#e0b48c',h:'#3a2a20',div:1},DGF={c:'#7c858d',g:'#5b646d',st:'#ffd21f',b:'#5b646d',bf:'#ffd21f',pe:'#e0b48c',h:'#222',div:1},DEI={c:'#6b7350',g:'#5f6647',e:'#5b6344',pe:'#d9a07a',h:'#222',div:1},DCR={c:'#d3202a',g:'#d3202a',st:'#f4f6f8',v:'#f4f6f8',pe:'#e0b48c',h:'#3a2a20',div:1},DIN={c:'#1f5fbf',g:'#4c4a48',v:'#ff7a1a',pe:'#f0c9a4',h:'#6b4426',div:1};
const cit=(i,o)=>({c:PERS[i%PERS.length],pe:PELLE[i%4],h:CAP[i%5],lu:i%2,g:['#34435e','#4c4a48','#6a5641'][i%3],...o});
/* ---- mezzi ---- */
const banda=(k,c,f)=>fianco('b'+k,1.5,.3,(g,w,h)=>{f(g,w,h)});
const macchina=(k,c,dis)=>p=>{nb(p,b=>auto(b,0,0,0,0,c));const m=fianco('m'+k,1.6,.3,dis);pann(p,m,0,.34,.428);pann(p,m,0,.34,-.428,PI);blu(p,-.1,.87,0,.18,.62);return p};
const fasciaT=(c,t,ct,s=.17)=>(g,w,h)=>{g.fillStyle=c;g.fillRect(0,.03,w,h-.06);testo(g,t,w/2,h/2,s,ct,w*.86)};
const furg=(k,c,fa,t,ct,blv=1)=>p=>{nb(p,b=>furgone(b,c,fa));const m=fianco('f'+k,1.7,.34,(g,w,h)=>testo(g,t,w/2,h/2,.24,ct,w*.94));pann(p,m,-.3,1.02,.512);pann(p,m,-.3,1.02,-.512,PI);if(blv)blu(p,.45,1.42,0,.24,.86);return p};
const fuori=(k,c,t,ct)=>p=>{nb(p,b=>{b.box(c,0,.3,0,2.1,.46,.94);b.box(c,-.3,.76,0,1.45,.42,.9);b.box('#26313e',-.3,.82,0,1.48,.26,.8);b.box('#26313e',-.3,.82,0,1.25,.26,.92);b.box('#f4f6f8',-.3,1.18,0,1.5,.05,.92);b.box('#1b1c1f',1.07,.26,0,.08,.16,.94);for(const q of[-1,1])b.box('#fff6cf',1.055,.5,q*.33,.04,.15,.18);ruote(b,[-.68,.68],.42,.26)});const m=fianco('u'+k,1.9,.26,(g,w,h)=>testo(g,t,w/2,h/2,.19,ct,w*.94));pann(p,m,0,.56,.478);pann(p,m,0,.56,-.478,PI);blu(p,.1,1.24,0,.18,.7);return p};
const MEZZI={pc:g=>cassone(g,'pc'),jeep:defender,acqua:actros,vvf:g=>cassone(g,'vf'),mis:ambulanza,
 cc:macchina('cc','#1a2340',(g,w,h)=>{g.fillStyle='#d3202a';g.fillRect(0,.22,w,.05);testo(g,'CARABINIERI',w/2,.07,.125,'#fff',w*.6)}),ps:macchina('ps','#3f8fd0',(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,.03,w,.22);testo(g,'POLIZIA',w/2,.145,.17,'#1b4f8a',w*.42)}),pl:macchina('pl','#f4f6f8',(g,w,h)=>{g.fillStyle='#1c3f7a';g.fillRect(0,.01,w,h-.04);testo(g,'POLIZIA LOCALE',w/2,.075,.125,'#fff',w*.7)}),gdf:macchina('gdf','#6b757e',(g,w,h)=>{g.fillStyle='#ffd21f';g.fillRect(0,.23,w,.05);testo(g,'GUARDIA DI FINANZA',w/2,.07,.12,'#fff',w*.88)}),
 cri:furg('cri','#f7f8fa','#d3202a','CROCE ROSSA','#d3202a'),ingv:furg('ingv','#f4f6f8','#1f5fbf','INGV','#1f5fbf',0),sa:fuori('sa','#c8202a','SOCCORSO ALPINO','#fff'),
 ei:p=>{nb(p,b=>{camion(b,'#5c6645');b.box('#4c5539',-.5,.46,0,2.1,.5,1.02);b.box('#727b58',-.5,.96,0,2.1,.62,1)});const m=fianco('ei',1.5,.3,(g,w,h)=>testo(g,'ESERCITO',w/2,h/2,.22,'#fff',w*.8));pann(p,m,-.5,1.28,.512);pann(p,m,-.5,1.28,-.512,PI);return p}};
const NOMI={pc:'Protezione Civile',jeep:'Protezione Civile',acqua:'Protezione Civile',vvf:'Vigili del fuoco',mis:'Misericordia',cc:'Carabinieri',ps:'Polizia di Stato',pl:'Polizia locale',gdf:'Guardia di finanza',cri:'Croce Rossa',ingv:'INGV',sa:'Soccorso alpino',ei:'Esercito'},DIV={pc:PCG,jeep:PCG,acqua:PCG,vvf:VVF,mis:MISE,cc:DCC,ps:DPS,pl:DPL,gdf:DGF,cri:DCR,ingv:DIN,sa:SA,ei:DEI};
/* ---- bandiere: italiana a sinistra di chi guarda, europea a destra ---- */
const BG=new T.PlaneGeometry(1.15,.76,10,1);BG.translate(.575,0,0);const tela=f=>{const c=document.createElement('canvas');c.width=192;c.height=128;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.8})};
/* davanti all'ospedale la luce è più forte e il rosso diventava arancione: lì la bandiera ha colori più scuri */const mIT0=c=>tela(g=>c.forEach((k,i)=>{g.fillStyle=k;g.fillRect(i*64,0,64,128)})),mIT=mIT0(['#0a8a43','#ffffff','#d3202a']),mITosp=mIT0(['#006a32','#ffffff','#b00a1c']),mEU=tela(g=>{g.fillStyle='#003399';g.fillRect(0,0,192,128);g.fillStyle='#ffcc00';for(let i=0;i<12;i++){const a=i*PI/6,x=96+sin(a)*42,y=64-cos(a)*42;g.beginPath();for(let j=0;j<10;j++){const r=j%2?3.4:8.6,b=j*PI/5;g[j?'lineTo':'moveTo'](x+sin(b)*r,y-cos(b)*r)}g.fill()}});
mITosp.color.set('#a4a4a4');
const bandiere=(x,y,z,d,h=3.6,ry=0,giu=0,it=mIT)=>[-1,1].forEach((q,i)=>{const X=x+q*d*cos(ry),Z1=z-q*d*sin(ry);nb(S,b=>{b.cyl('#dfe3e8',X,y-giu,Z1,.045,h+giu);b.a('sph','#d8b04a',X,y+h,Z1,.08,.08,.08);if(!giu)b.cyl('#b9aa92',X,y-.3,Z1,.2,.42)});const m=new T.Mesh(BG,i?mEU:it);m.position.set(X+.04,y+h-.45,Z1);m.rotation.y=ry;m.castShadow=true;S.add(m)});
bandiere(0,7,1.9,5.1,4.6);bandiere(-25,7,-34.9,4.4,3.6);bandiere(3.7,3.72,52.7,.75,4);
/* ---- strade: punti ogni metro e mezzo, uniti dove le strade si toccano ---- */
/* come VIE, ma i mezzi girano attorno alla piazza del terremoto invece di attraversarla */
const STRADE=[...VIE.map(P=>{const u=P[P.length-1];return u[0]===13&&u[1]===-2?[...P.slice(0,-2),[27.6,-1.8],[26.4,-2.4]]:P[0][0]===13&&P[0][1]===-3?P.slice(1):P}),...RACC];
const NODI=[],ARCHI=[];for(const P of STRADE){let a=-1;const met=(x,z)=>{if(hypot(x,z)>91)return a=-1;const n=NODI.push([x,z])-1;ARCHI.push([]);if(a>=0){ARCHI[a].push(n);ARCHI[n].push(a)}a=n},seg=(p,c,q)=>{const n=max(2,Math.ceil((hypot(c[0]-p[0],c[1]-p[1])+hypot(q[0]-c[0],q[1]-c[1]))/1.5));for(let i=1;i<=n;i++){const t=i/n,u=1-t;met(u*u*p[0]+2*u*t*c[0]+t*t*q[0],u*u*p[1]+2*u*t*c[1]+t*t*q[1])}};
 let p=P[0];met(p[0],p[1]);for(let i=1;i<P.length;i++){const n=P[i+1],e=n?[(P[i][0]+n[0])/2,(P[i][1]+n[1])/2]:P[i];n?seg(p,P[i],e):seg(p,[(p[0]+e[0])/2,(p[1]+e[1])/2],e);p=e}}
NODI.forEach((p,i)=>NODI.forEach((q,j)=>{if(j>i&&hypot(p[0]-q[0],p[1]-q[1])<2.3&&!ARCHI[i].includes(j)){ARCHI[i].push(j);ARCHI[j].push(i)}}));
/* Controllo conservativo delle due aree pericolose: ingombro mezzo, non solo il centro. */
const ostacoliSisma=[[11.6,-11,.25,3,3],[22.4,-10.6,-.25,3,3],[23.4,-5.8,-.5,2.6,2.6],[17,-11,0,5.2,3.6]];
const liberoSoccorso=(id,x,z,m=1.5)=>{
 if(id==='alluvione'){
  if(((x-30.5)/(10.4+m))**2+((z-9)/(11+m))**2<=1)return false;
  if(dl(x,z,FIUME)<3.2+m&&H(x,z)<3.65)return false
 }
 if(id==='terremoto')for(const[a,b,r,w,d]of ostacoliSisma){
  const u=(x-a)*cos(r)-(z-b)*sin(r),v=(x-a)*sin(r)+(z-b)*cos(r);
  if(abs(u)<=w/2+m&&abs(v)<=d/2+m)return false
 }
 return true
};
const trattoLibero=(id,a,b,m=1.5)=>{if(id!=='alluvione'&&id!=='terremoto')return true;const n=max(1,Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/.35));for(let i=0;i<=n;i++)if(!liberoSoccorso(id,mix(a[0],b[0],i/n),mix(a[1],b[1],i/n),m))return false;return true};
const vicino=(x,z,id='',marg=1.5)=>{let m=1e9,n=-1;NODI.forEach((p,i)=>{const d=hypot(p[0]-x,p[1]-z);if(d<m&&trattoLibero(id,[x,z],p,marg)){m=d;n=i}});return n};
const strada2=(a,b,id='',marg=1.5)=>{const s=vicino(...a,id,marg);if(s<0)return null;const D1=NODI.map(()=>1e9),da=[],ap=new Set([s]);D1[s]=0;while(ap.size){let u=-1;for(const i of ap)if(u<0||D1[i]<D1[u])u=i;ap.delete(u);for(const v of ARCHI[u]){if(!trattoLibero(id,NODI[u],NODI[v],marg))continue;const d=D1[u]+hypot(NODI[u][0]-NODI[v][0],NODI[u][1]-NODI[v][1]);if(d<D1[v]){D1[v]=d;da[v]=u;ap.add(v)}}}let f=-1,m=1e9;NODI.forEach((p,i)=>{const d=hypot(b[0]-p[0],b[1]-p[1]);if(D1[i]<1e9&&d<m&&trattoLibero(id,p,b,marg)){m=d;f=i}});if(f<0||m>10)return null;const P=[b];for(let i=f;i!==undefined;i=da[i])P.unshift(NODI[i]);P.unshift(a);return P};
const lun=P=>P.slice(1).reduce((s,p,i)=>s+hypot(p[0]-P[i][0],p[1]-P[i][1]),0);
/* un mezzo lungo una strada: guarda sempre avanti; ry = come si ferma */
const guida2=(g,P,k,y,dt,ry,L=P.L||(P.L=lun(P)))=>{const[x,z]=lungo(P,k),a=lungo(P,max(0,k-.8/L)),b=lungo(P,min(1,k+.8/L)),dx=b[0]-a[0],dz=b[1]-a[1];const v=y===undefined?H(x,z)+.04:y;let r=hypot(dx,dz)>.01?Math.atan2(-dz,dx):g.rotation.y;if(ry!==undefined&&k>=1)r=ry;g.position.set(x,v,z);g.rotation.y=dt>0&&k>0?GIR(g.rotation.y,r,min(1,dt*8)):r;return[x,v,z]};
/* ---- le dieci sedi del soccorso ---- */
const SEDI=[['cc','CARABINIERI',-69,39.2,'#ead9b4','#1a2340'],['ps','POLIZIA DI STATO',-65,39.2,'#dfe6ef','#24569c'],['pl','POLIZIA LOCALE',-61,39.2,'#f3efe6','#1c3f7a'],['gdf','GUARDIA DI FINANZA',-57,39.2,'#e6e2d4','#4d5861'],['ei','ESERCITO',-53,39.2,'#d8d5bd','#4c5539'],['vvf','VIGILI DEL FUOCO',-69,47,'#e9c1a6','#c4242b'],['mis','MISERICORDIA DI ARICCIA',-65,47,'#f4f6f8','#003f85'],['cri','CROCE ROSSA',-61,47,'#fbfbfb','#d3202a'],['sa','SOCCORSO ALPINO',-57,47,'#eee3cf','#c8202a'],['ingv','INGV',-53,47,'#e4ebf3','#1f5fbf']];
const BASE={pc:[-21.6,-36.4,0],jeep:[-21.4,-34.6,0],acqua:[-21.8,-38,0]},UFF=[];
SEDI.forEach(([k,t,x,z,m,c],i)=>{const y=3.72;nb(S,b=>{edificio(b,x,y,z,0,3.3,2.8,2,{m,p:'#5b646d',t:'#a3492f',piatto:i%3===1});if(k==='vvf'||k==='mis'||k==='cri'){b.box(k==='vvf'?'#c4242b':'#dfe3e8',x+.62,y,z+1.42,1.5,1.4,.1);for(let j=1;j<4;j++)b.box('#8b949c',x+.62,y+j*.34,z+1.475,1.5,.03,.02)}});cassa(t,3.1,.34,x,y+1.62,z+1.53,0,c);bandiere(x,y+3.1,z+1.32,1.35,1.5,0,1);BASE[k]=[x+.3,z+2.5,0];
 const g=gr(x+.3,y,z+2.5);MEZZI[k](g);UFF.push({k,g,x,z,w:viv(b=>persona(b,0,0,0,0,{...DIV[k],div:0,k:'cam'})),w2:viv(b=>persona(b,0,0,0,0,{...DIV[k],div:0,k:'cam',lu:i%2}))})});
/* ---- partenze: chi va dove. prima = l'azione del luogo comincia quando i mezzi arrivano ---- */
const SPED={alluvione:{m:[['vvf',14.6,-5.4,0,'tel'],['pl',27.8,-4.8,0,'av'],['jeep',18.6,-2.2,PI]]},frana:{m:[['vvf',22.6,-17.2,0,'ind'],['cc',30.4,-17.2,PI,'av'],['pc',17.6,-17.4,0,'tel']]},terremoto:{m:[['vvf',8.2,-7.8,PI/2,'tel'],['mis',12.8,-2.5,0,'man'],['ingv',22.8,-2.6,2.8],['cc',8.2,-3.8,0,'av']]},incendio:{m:[['vvf',-21.4,-13.4,-.25],['jeep',-22.6,-9.2,-.39,,4],['pc',-19.2,-5.6,2.2,,5],['cc',-20.6,-1.8,1.6,'tel']]},neve:{prima:1,m:[['ps',9.4,-21.4,2.6,'av']]},112:{prima:1,m:[['pl',8.6,42.6,PI,'av'],['cc',-4.6,40.6,.1,'tel']]},attesa:{m:[['cri',30.2,37.4,PI/2,'man'],['jeep',29.8,40.4,2.7,'ind']]},coc:{da:[0,10.4],m:[['jeep',-4.7,5.1,-2.2],['mis',4.9,5.6,-1.1],['cc',7.2,2.9,-.9,'tel'],['pl',-6.8,2.6,-2.2,'av']]},ricovero:{prima:1,m:[['pc',-14.7,39.7,PI/2],['ei',-25.6,42.2,.4,'por'],['cri',-22.6,44.8,.1,'man']]},calore:{m:[['mis',-42.2,29.4,PI-.2,'man']]},siccita:{m:[['acqua',-51.5,-1,.35]]},'incendio-casa':{m:[['vvf',21.5,53.6,2.75],['mis',15.6,46.9,0,'man'],['ps',17.6,44.6,.2,'av']]},gas:{prima:1,m:[['vvf',46.8,14.6,1.6,'tel']]},scuola:{prima:1,m:[['vvf',2.6,46.9,.3,'ind'],['pl',-2.4,44.9,.1,'av'],['jeep',-6.7,46.5,0,'ind'],['mis',5.9,45.2,0,'man'],['cc',-8.4,43.6,0,'tel'],['ps',8.2,45,0,'av']]},sostanze:{m:[['vvf',47.6,-15.6,.7],['cc',44.6,-20.6,2.6,'av'],['mis',43.6,-17.6,1.2]]},animali:{prima:1,m:[['jeep',-31.5,39.65,-.2]]},defibrillatore:{m:[['mis',-16.4,46.6,PI/2]]},dispersi:{prima:1,m:[['sa',-41.6,-28.4,PI],['vvf',-39.4,-30.6,PI,'tel'],['cc',-37.4,-29.8,PI,'av'],['jeep',-34.8,-28.4,PI]]},
 elicottero:{m:[['sa',-26.6,-58.6,2.4,'tel'],['mis',-32.4,-59.4,1.2],['gdf',-24.6,-56.2,1.2,'ind']]},ospedale:{m:[['vvf',66.6,-1.6,0],['cc',63.6,-5.4,1.5,'av'],['pc',70.4,-1.7,0,'ind']]},incidente:{m:[['vvf',5.6,75.9,0],['mis',1.54,74.07,0],['ps',21.8,77.1,PI],['cri',-1.75,73.6,0],['pc',28,71.9,PI,'ind'],['pl',24.2,71.9,PI]]},ordigno:{m:[['cc',-68.4,14.2,2.8,'av'],['pl',-66,18.9,0,'ind'],['ei',-77.4,14.2,0],['jeep',-70.8,17.6,0]]},grotta:{m:[['sa',55.2,-45.7,.3],['mis',51.9,-43.2,.3],['cc',48,-39.7,1,'tel']]},treno:{m:[['vvf',46.1,16.8,PI/2],['ps',44.3,14.4,PI,'av']]}};
/* squadre già in scena, nascoste finché i mezzi non arrivano */
for(const id in SQD){const o=SQD[id].mesh(S);(PRES[id]||(PRES[id]=[])).push(o)}
/* niente alberi dove si fermano i mezzi */
/* togliAlberi: gli alberi che coprirebbero una scena spariscono, senza spostare gli altri */
const togliAlberi=via=>{for(const k in AL){const a=AL[k];let c=0;a.l.forEach(([x,,z],i)=>{if(via(x,z)){OB.position.set(0,-90,0);OB.scale.setScalar(.001);OB.updateMatrix();a.m.setMatrixAt(i,OB.matrix);c=1}});if(c)a.m.instanceMatrix.needsUpdate=true}};
togliAlberi((x,z)=>Object.values(SPED).some(e=>e.m.some(m=>hypot(m[1]-x,m[2]-z)<2.4))||RACC.some(v=>dl(x,z,v)<1.9)||hypot(x-9.5,z-60.6)<5.6);
MEZZI.sa(valFuo);
const FERM=[];{const m={};for(const id in SPED)SPED[id].m.forEach(a=>{const f=(PRES[id]||[]).find(o=>o.mezzo&&hypot(o.position.x-a[1],o.position.z-a[2])<1.6);a.fisso=f});void m}
/* Le squadre specialistiche modellate direttamente nella scena non sono duplicate.
   Per gli altri equipaggi indichiamo tragitti pedonali e due postazioni di lavoro,
   sempre fuori dalle aree pericolose; chi guida resta disponibile al mezzo. */
const COMPITI={
 alluvione:{vvf:[[16.4,-7],[18,-6.6]],pl:[[26.1,-6.8],[29.1,-6.7]]},
 frana:{vvf:[[20.5,-15.6],[23,-15]],cc:[[32.8,-18.5],[33.5,-16.3]],pc:[[16,-15.8],[17,-14.6]]},
 terremoto:{vvf:[[6.5,-6.3],[7.2,-4.8]],mis:[[14.4,-.7],[15.4,.4]],cc:[[6.3,-4.7],[6.1,-2.7]]},
 incendio:{cc:[[-18.4,-1.7],[-18.3,.5]]},
 neve:{ps:[[12.5,-19.7],[13.3,-22]]},
 '112':{pl:[[9.9,39.6],[10.8,43.9]],cc:[[-6.4,39.5],[-5.7,43.9]]},
 attesa:{cri:[[27.8,35.6],[26.8,34.2]],jeep:[[27.1,38],[26.5,36.8]]},
 coc:{jeep:[[-6.4,7],[-6.8,8.2]],mis:[[6.1,7],[7.2,6.6]],cc:[[8.4,4.2],[9.1,5.7]],pl:[[-8.3,4],[-8.9,5.1]]},
 ricovero:{pc:[[-13.2,40.5],[-12.6,42.1]],ei:[[-24.7,44.1],[-24,45]],cri:[[-20.7,45.4],[-19.8,46.6]]},
 calore:{mis:[[-44.2,28.2],[-45.7,28.1]]},
 'incendio-casa':{ps:[[15.7,42.6],[18.9,43.2]],mis:[[14.8,48.5],[14.5,49.5]]},
 gas:{vvf:[[45.6,12.5],[46.9,11.8]]},
 scuola:{vvf:[[4.8,46.7],[4.9,48.3]],pl:[[-3.4,43.2],[-.8,43.3]],jeep:[[-7.6,47.6],[-8.5,49.1]],mis:[[6.2,47.3],[6.5,49.1]],cc:[[-10,42],[-10,44.7]],ps:[[9.9,43.8],[10.5,45.8]]},
 sostanze:{cc:[[42.1,-21.5],[42,-23.3]],mis:[[41.4,-16.7],[41.4,-18.8]]},
 dispersi:{vvf:[[-38.8,-32.2],[-39.5,-33.5]],cc:[[-37.9,-27.7],[-36.6,-27.5]]},
 elicottero:{gdf:[[-23.2,-54.4],[-23.5,-53.1]]},
 ospedale:{cc:[[61.6,-5.7],[61.5,-3.6]],pc:[[69.2,.1],[68.5,1.3]]},
 incidente:{pc:[[28.8,70.6],[30,71.5]]},
 ordigno:{cc:[[-67,15.5],[-66.7,16.9]],pl:[[-63.5,18.3],[-64.2,20.2]]},
 grotta:{cc:[[46.4,-39],[46.6,-40.7]]},
 treno:{ps:[[43.1,12.4],[44.7,12.5]]}
};
/* Avvia discesa su lato libero del mezzo e cammino fino alla postazione. */
const sentieroSquadra=(id,a,j)=>{const r=a[3],u=j?-.83:.83,d=1.5,x=a[1]+cos(r)*u+sin(r)*d,z=a[2]-sin(r)*u+cos(r)*d,inizio=[x,z],p=COMPITI[id]&&COMPITI[id][a[0]],dest=p&&p[j];if(dest&&trattoLibero(id,inizio,dest,.4))return[inizio,dest];return[inizio,[x+sin(r)*.75,z+cos(r)*.75]]};
const FL={},flotta=(id,i,a)=>FL[id+i]||(FL[id+i]=(()=>{
 const g=gr(0,-60,0);MEZZI[a[0]](g);
 const e=a[4]?[0,1].map(j=>{const o={...DIV[a[0]],div:0,pe:PELLE[(i+j)%4],h:CAP[(i*2+j)%5],lu:j&&i%2},w=viv(b=>persona(b,0,0,0,0,{...o,k:'cam'})),k=j?(['pl','cc','ps','gdf'].includes(a[0])?'av':'tel'):a[4];w.f=gr(0,-60,0);nb(w.f,b=>persona(b,0,0,0,0,{...o,k}));w.porta=sentieroSquadra(id,a,j);w.Lp=lun(w.porta);return w}):[];
 const b=BASE[a[0]],da=SPED[id].da,marg=['vvf','mis','pc','ei','acqua'].includes(a[0])?2:1.6;
 const P=da?strada2([b[0],b[1]],da,id,marg):strada2([b[0],b[1]],[a[1],a[2]],id,marg);
 if(P&&da)P.push([a[1],a[2]]);
 /* Se la rete non permette un tragitto sicuro, il veicolo resta alla sede: mai attraversare il pericolo. */
 return{g,e,P:P||[[b[0],b[1]],[b[0],b[1]]],L:P?max(.01,lun(P)):.01,mancante:!P}
})());
/* attesa prima della partenza: i mezzi escono uno alla volta; il sesto campo di SPED è il ritardo di chi viene chiamato dopo */
const attesaM=(id,i)=>1.1+i*.7+(SPED[id].m[i][5]||0);
const PA={id:0,s:0,t:0,a:0,z:0};/* s: 0 niente, 1 in viaggio, 2 arrivati */
/* soccorsi sul posto: mezzi arrivati, oppure nessuna partenza in corso (visita guidata, gioco, «riduci movimento»: i mezzi sono già fermi in scena) */
const arrivo=()=>PA.s===2||calmo||!PA.id;
const mostraPres=(id,v)=>{for(const o of PRES[id]||[])o.visible=v};
/* chi gira o avvicina la scena a mano tiene l'inquadratura: la regia la riprende solo con un altro luogo, un'altra azione o un compito scelto */
const regiaLibera=()=>!manuale&&!dita.size,regiaAutomatica=()=>!calmo&&!pausa&&regiaLibera()&&!partita&&!giro&&!cameraRuoliAttiva();
function chiudiPA(){if(PA.id){mostraPres(PA.id,true);SPED[PA.id].m.forEach((a,i)=>{const f=FL[PA.id+i];if(f){f.g.visible=false;f.e.forEach(w=>w.g.visible=w.f.visible=false)}})}PA.id=0;PA.s=0;const v=$('viag');if(v)v.hidden=true}
function preparaPA(z){chiudiPA();if(!SPED[z.id]||calmo||partita||!SPED[z.id].m||giro)return false;PA.id=z.id;PA.s=PA.on=PA.z=0;mostraPres(z.id,false);return true}
function parti(dopo){const id=PA.id;if(!id||PA.s)return;const L=SPED[id].m.map((a,i)=>{const f=flotta(id,i,a);f.g.visible=!f.mancante;f.e.forEach(w=>w.g.visible=w.f.visible=false);return f});PA.f=L;PA.s=1;PA.t=0;PA.dopo=dopo;/* tragitto di circa 10-12 secondi: sui percorsi lunghi i mezzi vanno più veloci */PA.v=max(8.5,max(.01,...L.filter(f=>!f.mancante).map(f=>f.L))/9.5);PA.K=L.map((f,i)=>f.mancante?1:0);PA.dur=max(12,...L.map((f,i)=>f.L/PA.v+attesaM(id,i)));PA.a=PA.z=0;PA.rientri={};
 const v=$('viag');if(v){v.hidden=false;const nomi=[...new Set(SPED[id].m.filter((a,i)=>!L[i].mancante).map(a=>NOMI[a[0]]))];v.firstChild.textContent=nomi.length?'Partono: '+nomi.join(', ')+'.':'Percorso di intervento non disponibile.'}SU.attiva('112',1)}
/* Inquadra un insieme di punti, tenendo conto dello spazio rimasto accanto alla scheda. */
const cornice=(pts,z)=>{let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity,y=0;for(const p of pts){x0=min(x0,p[0]);x1=max(x1,p[0]);z0=min(z0,p[2]);z1=max(z1,p[2]);y+=p[1]}const r=max(17,hypot(x1-x0,z1-z0)*1.25+8)*quanto(z);return{x:(x0+x1)/2,y:y/pts.length+.4,z:(z0+z1)/2,r:cl(r,18,240)}};
/* nell'alluvione si inquadra il soccorso in acqua (gommone, auto, persone), non i mezzi rimasti sulla strada */
const cameraPanoramica=z=>{const c=z.tg||[z.p[0],H(...z.p)+1.7,z.p[1]],P=z.id==='alluvione'?[[27.6,3,15.2],[46.6,3.8,17.6],[38.6,3,17.2]]:[c,...SPED[z.id].m.map(a=>[a[1],H(a[1],a[2]),a[2]])],f=cornice(P,z);f.r=max(f.r,z.cam[0]*quanto(z)*1.2);const v=vista(z);return{...f,t:v.t,p:min(.95,v.p)}};
const arrivati=()=>{if(PA.s!==1)return;PA.s=2;const z=sel;SPED[PA.id].m.forEach((a,i)=>{const f=PA.f[i];if(f.mancante)return;guida2(f.g,f.P,1,undefined,0,a[3]);if(a.fisso)f.g.visible=false});mostraPres(PA.id,true);for(const a of SPED[PA.id].m){const f=PA.f[SPED[PA.id].m.indexOf(a)];if(f.mancante&&a.fisso)a.fisso.visible=false}const v=$('viag');if(v)v.hidden=true;if(z&&regiaAutomatica()){const p=cameraPanoramica(z);Object.assign(D,p,{t:GIR(D.t,p.t,1)})}PA.a=0;if(PA.dopo)PA.dopo();if(z&&ruoliAttivi&&sel===z)mostraRuolo(ruoliIndice,1)};
/* quando un intervento è concluso: scene a fasi arrivate in fondo, luoghi con un loro tempo, negli altri il pulsante che riporta la calma */
const FINITO={incendio:()=>boscoT>=1,dispersi:()=>dispU>3,incidente:()=>EV.incidente.q>=.94,alluvione:()=>PA.on&&sel.q<.3,scuola:()=>scT>52,112:()=>t112>24},RESTA=['neve','attesa','coc','ricovero','calore'];
const conclusa=id=>{if(calmo)return false;if(FINITO[id])return FINITO[id]();if(EV[id]&&EV[id].n)return EV[id].q>=1&&(!EV[id].coda||EV[id].u>=EV[id].coda);const z=sel;if(z.go>.3)PA.on=1;return!!PA.on&&!(z.go>.05)&&z.q<.06};
function partenze(dt){
 if(!PA.id)return;if(!sel||sel.id!==PA.id)return chiudiPA();
 if(PA.s===1){
  PA.t+=dt;let fine=1;const pts=[];
  PA.f.forEach((f,i)=>{if(f.mancante)return;const a=SPED[PA.id].m[i],k=cl((PA.t-attesaM(PA.id,i))*PA.v/f.L);PA.K[i]=k;if(k<1)fine=0;const[x,y,z]=guida2(f.g,f.P,k,undefined,dt,a[3]);if(PA.t>=attesaM(PA.id,i)||i===0)pts.push([x,y+.5,z])});
  if(pts.length&&regiaAutomatica()&&dt>0){
   const q=cl(PA.t/PA.dur),e=q*q*(3-2*q),p0=pts[0],f=cornice(pts,sel),p=cameraPanoramica(sel),wide=cl((q-.58)/.42),blend=wide*wide*(3-2*wide),k=cl((q-.06)/.32),b=k*k*(3-2*k);
   D.x=mix(mix(p0[0],f.x,b),p.x,blend);D.y=mix(mix(p0[1]+.6,f.y,b),p.y,blend);D.z=mix(mix(p0[2],f.z,b),p.z,blend);/* camera alta durante il tragitto: mai dentro le case o sotto i tetti */D.r=max(20,mix(mix(23*quanto(sel),f.r,b),p.r,blend));D.p=mix(.7,p.p,e);D.t=GIR(D.t,p.t,min(1,dt*1.25))
  }if(fine)arrivati()
 }
 if(PA.s===2){
  PA.a+=dt;
  /* fine dell'intervento: l'equipaggio torna al mezzo, sale e parte. Con «Chi fa cosa?» aperto restano tutti al lavoro. */
  if(conclusa(PA.id)&&!ruoliAttivi)PA.z+=dt;else if(PA.z){PA.z=0;PA.rientri={};PA.f.forEach((f,i)=>{if(f.mancante)return;const a=SPED[PA.id].m[i];f.g.visible=!a.fisso;guida2(f.g,f.P,1,undefined,0,a[3]);if(a.fisso)a.fisso.visible=true})}
  PA.f.forEach((f,i)=>{
   const a=SPED[PA.id].m[i];if(f.mancante)return;
   f.e.forEach((w,j)=>{const dt1=max(1.6,w.Lp/.9),k=cl((PA.a-.4*j)/dt1)*(1-cl((PA.z-1-.4*j)/dt1)),[x,z]=lungo(w.porta,k),r=a[3];va(w,x,H(x,z)+.02,z,dt,r);w.g.visible=k<1&&!(PA.z&&k<=0);w.f.visible=k>=1;w.f.position.set(x,H(x,z)+.02,z);w.f.rotation.y=r+(j?.5:-.2)});
   /* Il recupero dedicato in scena abilita soltanto alla fine la partenza del mezzo con la persona affidata. */
   /* La persona dispersa resta con la squadra accanto al fuoristrada, in zona sicura: il mezzo non riparte. */
   const via=PA.id==='defibrillatore'&&a[0]==='mis'&&typeof rcpT!=='undefined'&&rcpT>=.995,parte=!via&&(a[4]||PA.id==='incidente'&&i!==1&&(![2,5].includes(i)||EV.incidente.u>46)||PA.id==='alluvione'||PA.id==='incendio'||PA.id==='dispersi')&&!RESTA.includes(PA.id)&&(PA.id!=='dispersi'||i<3||dispU>17)&&PA.z>(PA.id==='incidente'?[1,0,2,2,3,2][i]:3+i*2.2)+max(0,...f.e.map(w=>max(1.6,w.Lp/.9)));
   if(parte&&a.fisso){a.fisso.visible=false}
   if((via||parte)&&!PA.rientri[i])PA.rientri[i]={t:0,P:f.P.slice().reverse()};
   let ri=PA.rientri[i];if(ri&&!via&&!parte){delete PA.rientri[i];ri=null;f.g.visible=!a.fisso;guida2(f.g,f.P,1,undefined,0,a[3])}
   if(ri){ri.t+=dt;const s=max(0,ri.t-.8),q=cl((via?s*PA.v:PA.v*.7*(s<2.5?s*s/5:s-1.25))/max(.01,f.L));f.g.visible=q<1;if(q>0)guida2(f.g,ri.P,q,undefined,dt);else{const p=ri.P[1]||ri.P[0],o=ri.P[0];f.g.rotation.y=GIR(f.g.rotation.y,Math.atan2(-(p[1]-o[1]),p[0]-o[0]),min(1,dt*4))}f.e.forEach(w=>w.g.visible=w.f.visible=false)}
  })
 }
}
/* ---- figure con due stati: cammina, poi resta in posa ---- */
const fg=(o,posa,o2)=>{const w=viv(b=>persona(b,0,0,0,0,{...o,div:0,k:'cam'}));w.f=0;if(posa){w.f=gr(0,-60,0);nb(w.f,b=>persona(b,0,0,0,0,{...o,div:0,k:posa,...o2}))}return w};
const lungo3=(P,k)=>{const[x,z]=lungo(P.map(p=>[p[0],p[p.length-1]]),k);if(P[0].length<3)return[x,,z];let L=0;const l=P.slice(1).map((b,i)=>{const d=hypot(b[0]-P[i][0],b[2]-P[i][2]);L+=d;return d});let t=cl(k)*L;for(let i=0;i<l.length;i++){if(t<=l[i]||i===l.length-1)return[x,mix(P[i][1],P[i+1][1],l[i]?cl(t/l[i]):1),z];t-=l[i]}};
const vo2=(w,P,k,dt,ry=0,y=3.75,vis=1)=>{const p=lungo3(P,k),Y=p[1]===undefined?(typeof y==='function'?y(p[0],p[2]):y):p[1],f=w.f&&(k>=1||k<=0&&w.pos0);va(w,p[0],Y,p[2],dt,ry);w.g.visible=!!vis&&!f;if(w.f){w.f.visible=!!vis&&!!f;w.f.position.set(p[0],Y,p[2]);w.f.rotation.y=ry}return[p[0],Y,p[2]]};
const barella=(o,cop='#9fc3e6')=>{const g=gr(0,-60,0);if(!o){/* vuota, con le gambe che si piegano entrando nel vano */const h=g.gambe=gr(0,.44,0,g);nb(g,b=>{b.box('#c9ced3',0,.42,0,.5,.05,1.35);b.box('#f4f6f8',0,.47,0,.46,.07,1.3)});nb(h,b=>{for(const x of[-.2,.2])for(const z of[-.5,.5]){b.cyl('#8b949c',x,-.38,z,.02,.38);b.a('cyl','#222',x,-.39,z,.05,.04,.05,0,0,PI/2)}});return g}nb(g,b=>{b.box('#c9ced3',0,.42,0,.5,.05,1.35);b.box('#f4f6f8',0,.47,0,.46,.07,1.3);for(const x of[-.2,.2])for(const z of[-.5,.5]){b.cyl('#8b949c',x,.06,z,.02,.38);b.a('cyl','#222',x,.05,z,.05,.04,.05,0,0,PI/2)}b.in(0,.62,.62,0,.92,-PI/2);persona(b,0,0,0,0,{...o,fermo:1,k:''});b.out();b.box(cop,0,.55,.18,.5,.2,.86)});return g};
valBar=barella(0);
const spinge=(g,w,P,k,dt,vis,d=.95)=>{const L=P.L3||(P.L3=lun(P.map(p=>[p[0],p[p.length-1]]))),a=lungo3(P,k),b=lungo3(P,min(1,k+.7/L)),c=lungo3(P,max(0,k-.7/L)),dx=b[0]-c[0],dz=b[2]-c[2],r=hypot(dx,dz)>.01?Math.atan2(dx,dz):g.rotation.y,y=a[1]===undefined?3.75:a[1];g.position.set(a[0],y,a[2]);g.rotation.y=dt>0?GIR(g.rotation.y,r,min(1,dt*7)):r;g.visible=!!vis;const q=g.rotation.y;va(w,a[0]-sin(q)*d,y,a[2]-cos(q)*d,dt,q);w.g.visible=!!vis;if(w.f)w.f.visible=false};
const sedR=o=>{const g=gr(0,-60,0);nb(g,b=>{persona(b,0,.06,0,0,{...o,k:'sed'});b.box('#22272d',0,.28,0,.38,.05,.38);b.box('#22272d',0,.3,-.18,.38,.42,.05);for(const q of[-1,1]){b.a('cyl','#33302c',q*.25,.25,-.03,.25,.04,.25,0,0,PI/2);b.a('cyl','#c9ced3',q*.25,.25,-.03,.2,.05,.2,0,0,PI/2)}});return g};
/* ---- scene a fasi ---- */
const EV={},scena=(id,dur,S1,T1,f,o={})=>EV[id]={id,n:0,q:0,dur,S:S1,T:T1,f,k:-1,sporco:1,...o};
const avviaEV=id=>{const e=EV[id];e.n=1;e.q=0;e.k=-1;e.viaggio=0};
function eventi(t,dt){for(const id in EV){const e=EV[id],v=!!sel&&sel.id===id;if(!v){e.n=e.q=0;e.k=-1;if(!e.sporco)continue;e.sporco=0;e.f(0,t,0,0,0);continue}e.sporco=1;
 if(e.n){const fermo=PA.s===1&&PA.id===id;if(calmo)e.q=1;else if(!fermo){e.q=cl(e.q+dt/e.dur);if(!e.viaggio&&e.arr&&e.q>=e.arr){e.viaggio=1;if(PA.id===id&&!PA.s)parti()}}const k=e.S.filter(s=>e.q>=s).length;if(k!==e.k){e.k=k;const p=$('faseV');if(p)p.textContent=e.T[k]||'';const c=e.cam&&e.cam[k];if(c&&regiaAutomatica()&&PA.s!==1)Object.assign(D,c,{r:c.r*quanto(sel),t:GIR(D.t,c.t,1)})}if(e.coda){/* coda: secondi dopo l'ultima fase, con i suoi testi */e.u=e.q>=1?calmo?e.coda:min(e.coda,(e.u||0)+dt):0;const c=e.C.filter(c=>e.u>=c[0]).length;if(c!==(e.c||0)){e.c=c;const p=$('faseV');if(p)p.textContent=c?e.C[c-1][1]:e.T[k]||''}}if(e.q>=1&&(!e.coda||e.u>=e.coda)&&!e.fatto){e.fatto=1;const b=$('azione').querySelector('button');if(b)b.textContent=sel.off;if(regiaAutomatica()&&SPED[id]){/* maxi-incidente: a fine scena resta l'ultima inquadratura della regia, sulla strada riaperta */const c=id==='incidente'&&e.cam[8],p=c?{...c,r:c.r*quanto(sel)}:cameraPanoramica(sel);Object.assign(D,p,{t:GIR(D.t,p.t,1)})}}}
 e.f(e.q,t,dt,1,e.n)}}
const E3=x=>{x=cl(x);return x*x*(3-2*x)},F3=(q,a,b)=>cl((q-a)/(b-a));

/* ===== 26 Elisoccorso in montagna ===== */
const YM=18.02;nb(S,b=>{for(const[x,z,s]of[[-47.6,-67.2,.9],[-44.6,-67.1,.7],[-47.9,-64.6,.8],[-43.4,-65.6,.6]])b.a('ico','#8d8478',x,H(x,z)+.1,z,s,s*.7,s,0,x,0,.5);
 /* sentiero interrotto dalla frana */for(let i=0;i<13;i++){if(i===4||i===5||i===6)continue;const a=.5+i*.16,r=1.7+i*.52,x=-46+sin(a)*r,z=-66+cos(a)*r;b.box('#cbb389',x,H(x,z)-.08,z,.75,.14,.75,a)}for(let i=0;i<9;i++){const a=1.3+ha(i,2)*.3,r=4+ha(i,5)*2,x=-46+sin(a)*r,z=-66+cos(a)*r;b.a('ico','#77695a',x,H(x,z)+.1,z,.3,.24,.3,0,i,0,.5)}
 b.cyl('#c9ced3',-29,5.36,-62,2.3,.09);b.cyl('#ffffff',-29,5.37,-62,2.05,.09);b.cyl('#5b6067',-29,5.38,-62,1.9,.09);for(const x of[-.55,.55])b.box('#fff',-29+x,5.48,-62,.24,.02,1.6);b.box('#fff',-29,5.48,-62,1,.02,.24)});
const elis=gr(-29,6.42,-62);nb(elis,b=>{b.a('sph','#f4f6f8',0,0,0,1.05,.64,.62);b.a('sph','#26313e',.52,.08,0,.62,.46,.52);b.a('cyl','#d3202a',-1.55,.12,0,.13,2.1,.13,0,0,PI/2);b.box('#d3202a',-2.5,.1,0,.42,.74,.07);b.box('#26313e',-.15,-.2,.6,.62,.6,.06);b.box('#8b949c',.1,.52,.62,.14,.12,.34);for(const q of[-.4,.4]){b.box('#444',0,-.9,q,1.7,.05,.05);b.cyl('#444',.3,-.9,q,.03,.55);b.cyl('#444',-.3,-.9,q,.03,.55)}b.cyl('#444',0,.58,0,.06,.3);persona(b,.45,-.55,.18,PI/2,{c:'#d3202a',e:'#f4f6f8',k:'sed',s:.8})});
{const m=fianco('elis',1.3,.2,(g,w,h)=>testo(g,'ELISOCCORSO',w/2,h/2,.17,'#fff',w*.94));for(const q of[1,-1])pann(elis,m,-1.62,.13,.137*q,q>0?0:PI)}
const palE=gr(0,.92,0,elis);nb(palE,b=>{b.box('#333',0,0,0,5,.03,.17);b.box('#333',0,0,0,.17,.03,5)});
const cavo=new T.Mesh(G.cyl,new T.MeshStandardMaterial({color:'#222'}));S.add(cavo);
const tecE=gr(0,-60,0);nb(tecE,b=>persona(b,0,0,0,0,{...SA,k:'man'}));const ESC=[cit(1,{c:'#2e86ab',z:'#e8590c'}),cit(2,{c:'#f2b134',z:'#3b8f5a',lu:1})].map((o,i)=>{const f=k=>{const g=gr(0,-60,0);nb(g,b=>persona(b,0,0,0,0,{...o,k}));return g};return{y:f(i?'sed':'su'),a:f('por'),g:fg(o)}});
const misE=[fg(MISE,'man'),fg({...MISE,lu:1},'gin')],copE=gr(0,-60,0);nb(copE,b=>{persona(b,0,0,0,0,{...cit(1,{c:'#2e86ab'}),k:'sed'});b.box('#f2c94c',0,.42,-.08,.52,.42,.34);persona(b,.8,0,.1,0,{...cit(2,{c:'#f2b134',lu:1}),k:'sed'});b.box('#f2c94c',.8,.42,.02,.52,.42,.34);b.box('#8a5a36',.4,0,-.02,1.6,.22,.4)});
scena('elicottero',34,[.1,.24,.4,.5,.76],['Due escursionisti sono in cima. Una frana ha portato via il sentiero e non riescono più a scendere.','Hanno chiamato il 112. Restano fermi in un punto sicuro. Uno solo alza le braccia a forma di Y: vuol dire «Sì, ci serve aiuto».','L’elicottero arriva: stanno fermi, lontani dal bordo, con cappelli e zaini tenuti stretti.','Il tecnico del soccorso alpino scende con il verricello e li aggancia all’imbracatura.','Salgono a bordo uno alla volta.','A valle li controllano i soccorritori: coperta, qualcosa di caldo e via, al sicuro.'],(q,t,dt,v,n)=>{palE.rotation.y=t*(q>.2&&q<.93||PA.s===1?25:0);
 const A=[-29,6.42,-62],Q1=[-38,19,-56],B1=[-45.6,25.6,-65.6],s=E3(F3(q,.2,.4)),g=E3(F3(q,.76,.93));let P=s<1?[mix(mix(A[0],Q1[0],s),mix(Q1[0],B1[0],s),s),mix(mix(A[1],24,s),mix(24,B1[1],s),s),mix(mix(A[2],Q1[2],s),mix(Q1[2],B1[2],s),s)]:B1;if(g>0)P=[mix(B1[0],A[0],g),mix(B1[1],A[1],g*g),mix(B1[2],A[2],g)];if(!n)P=A;
 const vo=q>.2&&q<.93;elis.position.set(P[0]+(vo?sin(t*1.3)*.07:0),P[1]+(vo?sin(t*1.9)*.08:0),P[2]);elis.rotation.y=g>0?GIR(2.9,-.2+TAU,cl(g*3)):mix(-.3,2.9-0,s)*1;elis.rotation.z=vo?-.06*(s<1?1:g>0?-1:0):0;
 /* verricello: giù, su con il primo, giù, su con il secondo */const T1=[[.42,.48,1,0],[.51,.57,0,1],[.59,.64,1,0],[.67,.73,0,1]];let c=0,cap=-1;if(q>.42&&q<.735){c=q<.48?F3(q,.42,.48):q<.51?1:q<.57?1-F3(q,.51,.57):q<.59?0:q<.64?F3(q,.59,.64):q<.67?1:1-F3(q,.67,.73);if(q>.505&&q<.57)cap=0;if(q>.665)cap=1}
 const yT=mix(P[1]-.5,YM,E3(c)),xT=P[0]+.1,zT=P[2]+.75,on=q>.42&&q<.735&&!!v;tecE.visible=on;tecE.position.set(xT,yT,zT);tecE.rotation.y=2.6;cavo.visible=on;cavo.position.set(xT,(yT+1+P[1]+.5)/2,zT);cavo.scale.set(.02,max(.05,P[1]+.5-yT-1),.02);
 const po=[[-46.5,-65.5],[-45.3,-66.6]];ESC.forEach((e,i)=>{const via=q>[.57,.73][i],a=cap===i,cam1=q>[.48,.64][i]&&!a&&!via,k=F3(q,[.48,.64][i],[.505,.665][i]);e.y.visible=!!v&&!via&&!a&&!cam1||!v;e.y.position.set(po[i][0],YM+(i?.0:0),po[i][1]);e.y.rotation.y=i?.6:.4;e.g.g.visible=cam1&&!!v;const x=mix(po[i][0],xT-.3,k),z=mix(po[i][1],zT+.35,k);va(e.g,x,YM,z,dt,1);e.a.visible=a;e.a.position.set(xT-.05,yT,zT+.32);e.a.rotation.y=PI+2.6-PI*.1});
 const u=q>.94||!!n&&q>=1;copE.visible=u&&!!v;copE.position.set(-31.3,5.42,-59.6);copE.rotation.y=.5;misE.forEach((w,i)=>vo2(w,i?[[-32,-58.6],[-31.6,-58.6]]:[[-32.6,-59],[-32.2,-59.5]],F3(q,.9,.95),dt,i?1.9:1.2,5.42,v&&q>.2))},{arr:.2,cam:{2:{x:-45,y:23,z:-65,r:19,t:.45,p:1.12},3:{x:-45,y:23,z:-65,r:18,t:.35,p:1.14},5:{x:-30,y:6.6,z:-61,r:13,t:.35,p:1.04}}});

/* ===== 27 Ospedale ===== */
const OX=73,OZ=-9,OY=3.72,OH=1.8;nb(S,b=>{b.box('#b9aa92',OX,OY-1,OZ,11.4,1,3.9);for(let f=0;f<3;f++){const y=OY+f*OH;b.box('#d9dee3',OX,y-.1,OZ,11.2,.115,3.6);b.box(['#f3f6f8','#e6f0ea','#e8edf6'][f],OX,y,OZ-1.74,11.2,OH-.1,.12);for(const x of[-5.55,5.55])b.box('#f4f6f8',OX+x,y,OZ,.12,OH-.1,3.6);b.box('#f4f6f8',OX,y+OH-.24,OZ+1.78,11.2,.16,.08);
  /* parete con porta tagliafuoco che divide il piano in due zone */b.box('#cfd8e0',OX,y,OZ-1.1,.1,OH-.1,1.2);b.box('#cfd8e0',OX,y,OZ+1.25,.1,OH-.1,1.05);b.box('#c4242b',OX,y+1.35,OZ+.1,.12,.12,1.2);for(let i=0;i<7;i++)b.box('#7ec8f0',OX-4.8+i*1.6,y+.7,OZ-1.665,.7,.6,.03)}
 b.box('#cfd6dc',OX,OY+3*OH-.1,OZ,11.4,.16,3.8);for(const s of[1,-1])b.box('#f4f6f8',OX,OY+3*OH+.05,OZ+s*1.86,11.4,.3,.1);for(const x of[-2.5,3])b.box('#aab3bb',OX+x,OY+3*OH+.05,OZ-.4,1.1,.5,.9);
 /* pensilina del pronto soccorso */b.box('#d3202a',OX-2.8,OY+1.62,OZ+2.9,4,.12,2.2);for(const x of[-4.6,-1])b.cyl('#c9ced3',OX+x,OY,OZ+3.8,.06,1.62);
 /* arredi */const letto=(x,y,z)=>{b.box('#c9ced3',x,y+.26,z,.62,.06,1.35);b.box('#f4f6f8',x,y+.32,z,.58,.08,1.3);b.box('#c9ced3',x,y,z-.68,.62,.62,.05)};letto(OX+4.6,OY+OH,OZ-.8);letto(OX-1.3,OY+OH,OZ-.8);b.in(OX-1.3,OY+OH+.5,OZ-.2,0,.92,-PI/2);persona(b,0,0,0,0,{...cit(3),fermo:1,k:''});b.out();b.box('#9fc3e6',OX-1.3,OY+OH+.42,OZ-.42,.6,.2,.8);
 b.box('#8fb0c4',OX+2.6,OY,OZ-.6,2.2,.75,.5);persona(b,OX+2.6,OY,OZ-1.1,0,{c:'#f4f6f8',g:'#f4f6f8',pe:PELLE[0],h:CAP[1],lu:1,k:'av'});for(let i=0;i<4;i++)b.box('#3b6ea5',OX+1.1+i*.7,OY+.24,OZ+.9,.5,.06,.45);persona(b,OX+1.1,OY,OZ+.9,0,cit(4,{k:'sed'}));persona(b,OX+2.5,OY,OZ+.9,0,cit(6,{k:'sed',h:'#e2e2e2'}));
 for(const x of[-4.4,-3.2])b.cyl('#c9ced3',OX+x,OY+2*OH,OZ-1.3,.02,1.2);b.box('#8b949c',OX+3.4,OY+2*OH,OZ-1.2,.8,.7,.5);b.box('#7fd6a0',OX+3.4,OY+2*OH+.72,OZ-1.05,.5,.34,.04);
 /* scala di emergenza esterna */for(let f=0;f<2;f++)for(let i=0;i<9;i++){const d=f?1:-1;b.box('#8b949c',OX+(f?6.1+i*.28:8.35-i*.28)+0*d,OY+f*OH+(f?(1-i/9):(1-(8-i)/9)*1)*OH-OH/9,OZ+(f?.3:1.15),.32,.06,.8)}for(const x of[5.9,8.7])for(const z of[-.15,1.6])b.cyl('#6b757e',OX+x,OY,OZ+z,.05,3.8);b.box('#8b949c',OX+8.6,OY+OH-.06,OZ+.72,.7,.06,1.7);b.box('#8b949c',OX+5.9,OY+2*OH-.06,OZ+.3,.6,.06,.8);
 b.cyl('#ffffff',OX+7,OY-.02,OZ+10.6,2.1,.06);b.cyl('#5b6067',OX+7,OY-.01,OZ+10.6,1.9,.06);for(const x of[-.5,.5])b.box('#fff',OX+7+x,OY+.06,OZ+10.6,.24,.02,1.5);b.box('#fff',OX+7,OY+.06,OZ+10.6,.9,.02,.24)});
cassa('OSPEDALE',4.6,.62,OX,OY+3*OH+.62,OZ+1.95,0,'#0b6b34');cassa('PRONTO SOCCORSO',3.8,.36,OX-2.8,OY+1.68+.12,OZ+4.02,0,'#d3202a');bandiere(OX+1.5,OY,OZ+3.2,1.6,3.8,0,0,mITosp);cassa(['PUNTO DI','RACCOLTA'],1.5,.95,OX+1.6,OY+1.5,OZ+9.6,0,'#0a8a43');nb(S,b=>{b.cyl('#9aa3ab',OX+1.6,OY,OZ+9.55,.05,2)});
const portaO=[0,1,2].map(f=>{const g=gr(OX,OY+f*OH,OZ-.5);nb(g,b=>{b.box('#c4242b',0,0,.6,.07,1.34,1.16);b.box('#ffe08a',.05,.75,.95,.02,.3,.2)});return g});
const amO=[gr(0,-60,0),gr(0,-60,0)];MEZZI.mis(amO[0]);MEZZI.cri(amO[1]);const medO={c:'#4fb3a5',g:'#4fb3a5',pe:PELLE[1],h:CAP[0],cf:0},infO={c:'#f4f6f8',g:'#f4f6f8',pe:PELLE[0],h:CAP[1],lu:1};
const barO=[barella(cit(5,{c:'#c0392b'})),barella(cit(2),'#9fe0c2'),barella(cit(7),'#c9d6f0')],spO=[fg(MISE),fg(infO),fg(medO)],sedO=[sedR(cit(8,{h:'#e2e2e2'})),sedR(cit(1))],spS=[fg(infO),fg(PCG)],camO=Array.from({length:7},(_,i)=>({...fg(cit(i+3)),i})),capO=[fg(medO,'ind'),fg(infO,'tel')],vfO=[fg(VVF),fg(VVF)];
const fumO=new Pt(tel?40:70,0,p=>{p.x=OX-4.6+R(-.5,.5);p.z=OZ+R(-1,1.6);p.y=OY+2*OH+R(.3,1);p.m=p.l=R(1.6,3);p.s=R(.7,1.2);p.r=p.g=p.b=R(.25,.45);p.a0=R(.25,.4);p.a=0},(p,d)=>{const k=1-p.l/p.m;p.y+=d*.8;p.z+=d*.7;p.s+=d*.9;p.a=p.a0*ss(0,.12,k)*(1-k)});
const allO=new T.Mesh(G.sph,new T.MeshBasicMaterial({color:'#5a0008',toneMapped:false}));allO.position.set(OX+5.2,OY+3*OH+.2,OZ+1.95);allO.scale.setScalar(.16);S.add(allO);
const PO1=[[OX-5.2,OZ+5.4],[OX-3.4,OZ+3.3],[OX-3.2,OZ+.6],[OX-1.6,OZ+.4]];
scena('ospedale',36,[.12,.3,.52,.78],['Suona l’allarme: c’è del fumo in un reparto. Il personale chiude le porte tagliafuoco e chiama i soccorsi.','Prima ci si sposta sullo stesso piano, oltre la porta tagliafuoco: i malati a letto vengono spinti nella zona sicura.','Chi cammina esce dalla scala di emergenza. Niente ascensori, niente corse.','Barelle e carrozzine escono con il personale e i volontari verso il punto di raccolta.','Si fa l’appello: ci sono tutti. Le ambulanze portano i malati in altri ospedali.'],(q,t,dt,v,n)=>{
 if(v){luceG.position.set(OX,OY+3.4,OZ+4.6);luceG.distance=15;luceG.intensity=15}else luceG.intensity=0;
 allO.material.color.set(n&&(calmo||sin(t*8)>0)?'#ff1030':'#5a0008');const ch=n?E3(F3(q,.02,.09)):0;portaO.forEach((g,i)=>g.rotation.y=mix(1.5,i===2&&q>.12&&q<.34?1.5:0,ch));fumO.o.visible=!!v&&!!n;if(fumO.o.visible)fumO.step(dt,q<.8?1:.2);
 /* giornata normale: un'ambulanza arriva, la barella entra, l'altra riparte */const c=t*.055%1,VA=[[82,-16.5],[82,-8],[80.4,-4.2],[OX-1,-3.6],[OX-4.4,-3.6]],VB=[[OX-7,-3.6],[66,-3.6],[64.2,-8],[64,-17.6]];
 if(!n){guida2(amO[0],VA,E3(F3(c,0,.3)),3.76,dt);guida2(amO[1],VB,E3(F3(c,.3,.6)),3.76,dt);amO[0].visible=true;amO[1].visible=c<.6;spinge(barO[0],spO[0],PO1,F3(c,.4,.75),dt,c>.36&&c<.96)}
 else{const m=F3(q,.8,1);guida2(amO[0],[[OX-4.4,-3.6],[66,-3.6],[64.2,-8],[64,-17.6]],E3(F3(q,.86,1)),3.76,dt);guida2(amO[1],[[82,-16.5],[82,-8],[80.4,-4.2],[OX+2,-3.6],[OX-1.6,-3.6]],E3(F3(q,.6,.76)),3.76,dt);amO[0].visible=true;amO[1].visible=q>.6;
  /* barella 0: dal pronto soccorso al punto di raccolta */spinge(barO[0],spO[0],[[OX-1.6,OZ+.4],[OX-3.2,OZ+.6],[OX-3.2,OZ+4],[OX-1.6,OZ+8.2]],F3(q,.54,.74),dt,1)}
 /* ultimo piano: due letti attraversano la porta tagliafuoco */[1,2].forEach(i=>{const y=OY+2*OH,a=[OX-(i===1?1.6:3.2),y,OZ-.5],P=[a,[OX-.6,y,OZ+.1],[OX+1.2,y,OZ+.1],[OX+(i===1?4:2.2),y,OZ-(i===1?.3:.5)]];spinge(barO[i],spO[i],P,n?F3(q,.12+(i-1)*.05,.27+(i-1)*.05):0,dt,1)});
 /* chi cammina: scala di emergenza */camO.forEach(w=>{const i=w.i,f=i%2?2:1,y=OY+f*OH,S2=[[OX+1.6+(i%3)*1.1,y,OZ+.8-(i%2)*.7],[OX+5.6,y,OZ+(f===2?.3:.7)]],P=f===2?[...S2,[OX+6,y,OZ+.3],[OX+8.5,OY+OH,OZ+.3],[OX+8.5,OY+OH,OZ+1.15],[OX+6,OY,OZ+1.15],[OX+5.4,OY,OZ+4],[OX+2.6+(i%4)*.75,OY,OZ+8.4+floor(i/4)*.8]]:[...S2,[OX+8.5,OY+OH,OZ+.7],[OX+8.5,OY+OH,OZ+1.15],[OX+6,OY,OZ+1.15],[OX+5.4,OY,OZ+4],[OX+2.6+(i%4)*.75,OY,OZ+8.4+floor(i/4)*.8]];const k=n?F3(q,.3+i*.022,.56+i*.026):0;vo2(w,P,k,dt,k>=1?PI*.95:.2,OY)});
 sedO.forEach((g,i)=>spinge(g,spS[i],[[OX+(i?3.6:-.8),OZ+1.1],[OX+(i?2:-1.6),OZ+2.8],[OX+(i?1.8:-1.2),OZ+5],[OX+(i?.4:-.6),OZ+8.4+i*.9]],n?F3(q,.5+i*.05,.72+i*.05):0,dt,1,.55));
 vo2(capO[0],[[OX+4.4,OZ+4.4],[OX+2.6,OZ+7.2]],n?F3(q,.3,.4):0,dt,.4);vo2(capO[1],[[OX+.6,OZ+4.4],[OX+.5,OZ+7.4]],n?F3(q,.08,.16):0,dt,.2,OY);vfO.forEach((w,i)=>vo2(w,[[67.2+i*.6,-2.6],[OX-3.6,OZ+4.4],[OX-3.4,OZ+.8+i*.5],[OX-4.4+i*.6,OZ+.2]],F3(q,.2+i*.02,.34+i*.02),dt,0,3.75,v&&n&&q>.17&&q<.9))},{arr:.16,cam:{1:{x:OX,y:OY+3.2,z:OZ+2,r:17.5,t:.02,p:1.16},3:{x:OX+1.5,y:OY+1.8,z:OZ+5,r:21,t:.15,p:1.0}}});

/* ===== 28 Maxi-incidente ===== */
/* nella curva ovest il guardrail nord segue la strada (stessa distanza dal centro della curva disegnata), quello sud resta sul prato; fra x -6 e x -2 il guardrail sud sta a 2 m dal centro
   della curva, fuori dall'asfalto largo 3,6 m, e a x -2 si raccorda con il tratto dritto; ogni tratto unisce i suoi due paletti */
const zcI=x=>{const t=(38-Math.sqrt(1444-12*(x+25)))/6;return 71.7+7.4*t-4.1*t*t},gzI=(z,x)=>x>=-2?z:z>74?(x>=-6?z:zcI(x)+78-zcI(-6)):x>=-6?zcI(x)-2:z-(-6-x)*.42;
nb(S,b=>{const y=3.74;for(const z of[72.75,78])for(let x=-14;x<34;x+=2){if(z<74&&x>21&&x<27)continue;const a=gzI(z,x),c=gzI(z,x+2),m=(a+c)/2;b.cyl('#9aa3ab',x,H(x,a)-.1,a,.05,.62);/* varco nel guardrail sud davanti al posto medico avanzato (x da 4 a 6): le barelle passano di qui, mai sopra la barriera */if(z<74&&x===4)continue;b.box('#c9ced3',x+1,H(x+1,m)+.32,m,hypot(2,c-a)+.05,.2,.06,-Math.atan2(c-a,2))}
 /* posto medico avanzato */for(let i=0;i<2;i++){const x=3.2+i*3.3;b.box('#f4f6f8',x,y,68.3,3,.06,2.8);b.box('#1f5fbf',x,y,66.95,3,1.5,.08);b.box('#1f5fbf',x-1.5,y,68.3,.08,1.5,2.8);b.a('tet','#2b6fd1',x,y+1.5,68.3,3.2,.9,3);b.box('#f4f6f8',x,y+.3,67.9,.6,.06,1.4)}});
/* Veicoli incidentati separati dalla strada: possono essere rimossi a fine intervento. */
const YI=3.74,VEI=[[9.1,75.6,.55,b=>{auto(b,0,0,0,0,'#c0392b');b.box('#8a1f18',.86,.2,0,.3,.3,.7,.3)}],[11,74.6,2.5,b=>{auto(b,0,0,0,0,'#3b6ea5');b.box('#274c74',.86,.2,.1,.3,.28,.6,-.3)}],[13.6,76,.16,b=>{furgone(b,'#e8e6df','#8b949c');b.box('#e8e6df',.45,1.33,0,.24,.15,.86)}],[16.2,74.2,PI,b=>auto(b,0,0,0,0,'#d9d4c7')]].map(([x,z,r,f])=>{const g=gr(x,YI,z);g.rotation.y=r;nb(g,f);return{g,x,z,r}});
const VETRI=gr(0,0,0);nb(VETRI,b=>{for(let i=0;i<26;i++)b.a('ico','#dfeaf2',8.4+ha(i,1)*4.6,YI+.03,74+ha(i,4)*2.6,.07,.04,.07,0,i);b.a('tet','#ff2020',18.9,YI+.02,73.6,.5,.5,.12)});
/* soccorso stradale: due carri attrezzi arrivano in retromarcia, caricano un'auto ciascuno sul pianale e ripartono in avanti */
const CARRI=[0,1].map(i=>{const g=gr(0,-60,0);nb(g,b=>{camion(b,'#f2b134');b.box('#5b646b',-.55,.46,0,2.55,.1,1.02);for(const q of[-1,1])b.box('#f2b134',-.55,.54,q*.5,2.55,.08,.05);b.box('#f2b134',.68,.5,0,.08,.75,.96);b.box('#ff8a1f',1.2,1.46,0,.24,.16,.84);b.a('cyl','#33302c',.5,.66,0,.12,.5,.12,PI/2)});for(const q of[1,-1])pann(g,fianco('carro',1.6,.2,(g,w)=>testo(g,'SOCCORSO STRADALE',w/2,.1,.15,'#1b2733',1.5)),-.55,.4,.56*q,q>0?0:PI);return g});
const SPAZ=(b,x,y,z)=>{b.a('cyl','#8a5a36',x-.1,y-.12,z+.1,.02,.95,.02,.8);b.box('#c98a2b',x-.1,y-.55,z+.4,.42,.12,.1)},OPS=[0,1].map(i=>fg({c:'#ff7a1a',g:'#34435e',v:'#e8e23a',st:'#dfe3e8',e:'#ffffff',...(i?{}:{ma:SPAZ})},i?'ind':'spa'));
const VIAI=[[-.4,75.69],[-.9,75.66],[-5.4,75.66],[-8.2,74.9],[-10.4,73.9],[-12.4,72.9],[-14.6,72.3],[-20.3,71.8],[-28,70.7],[-34,69.5]];
/* g: carro, d: auto con posto di partenza; arriva a t0 in retromarcia in (x0,z0), rivolto a ovest, carica e riparte a t1 */
const morbido=k=>k*k*(3-2*k),carica=(g,d,x0,z0,t0,t1,Via,u,s,dt,lato=0,vel=1)=>{const Pa=[...Via.slice().reverse(),[x0-2,z0+.02],[x0,z0]],Pv=[[x0,z0],[x0-2,z0+.02],...Via],k=morbido(cl((u-t0)/5)),v=morbido(cl((u-t1-1)/6));
 g.visible=s&&u>t0&&v<1;if(v>0)guida2(g,Pv,v,YI,dt);else{guida2(g,Pa,k,YI,0);g.rotation.y+=PI;if(k>=1)g.rotation.y=PI}
 /* l'auto sale sul pianale tirata dal verricello */const c=morbido(cl((u-t0-5.2)/4)),X=x0+.62;
 if(c<=0){d.g.position.set(d.x,YI,d.z);d.g.rotation.set(0,d.r,0)}else if(v<=0){const a=cl(c/.45),b=cl((c-.45)/.55),r=lato?PI:0,xa=x0+2.95;d.g.position.set(mix(mix(d.x,xa,a),X,b),YI+.44*ss(0,.7,b),mix(d.z,z0,a));d.g.rotation.set(0,mix(d.r,r,a),0)}
 else{const y=g.rotation.y;d.g.position.set(g.position.x-cos(y)*.62,g.position.y+.44,g.position.z+sin(y)*.62);d.g.rotation.set(0,y+(lato?0:PI),0)}
 return v};
/* u: secondi dopo la consegna in ospedale */
function sgombero(u,dt,s){const E3=morbido;
 CARRI.forEach((g,i)=>{const d=VEI[i],v=carica(g,d,i?7:4.6,i?74.9:75.6,i?15.5:1,i?27.5:10.5,VIAI,u,s,dt,i);
  d.g.visible=!s||v<1});
 /* gli altri due veicoli possono muoversi da soli: escono con il traffico che riprende */
 [2,3].forEach((j,i)=>{const d=VEI[j],k=E3(cl((u-36-i*1.6)/7)),P=d.P||(d.P=[[d.x,d.z],[d.x-(i?4:3),75.6],[4,75.66],...VIAI]);if(k>0)guida2(d.g,P,k,YI,dt);else{d.g.position.set(d.x,YI,d.z);d.g.rotation.y=i?PI:mix(d.r,PI,E3(cl((u-33)/2.4)))}d.g.visible=!s||k<1});
 VETRI.visible=!s||u<22;BLOCCOI.visible=s&&u<33.5&&EV.incidente.q>.08;
 vo2(OPS[0],u<23.4?[[7,73.4],[7.6,75],[9,76.5],[11.7,76.4]]:[[11.7,76.4],[9.5,76],[9.3,73.8],[5.4,73.8]],u<23.4?cl((u-13)/7):cl((u-23.4)/4.6),dt,PI/2,YI+.02,s&&u>7&&u<28);vo2(OPS[1],u<25?[[4.6,74.1],[6.6,73.7]]:[[6.6,73.7],[4.9,73.8]],u<25?cl((u-6.4)/2):cl((u-25)/1.8),dt,.2,YI+.02,s&&u>6.4&&u<26.8);
 CODO.forEach((g,i)=>{const e=EV.incidente.q,x=24.2+i*2.7,stop=21.5+i*2.7,k=F3(e,.02,.08),v=E3(cl((u-39.5-i*1.5)/8));if(v>0)guida2(g,[[stop,75.25],[stop-4,75.5],[4,75.66],...VIAI],v,YI,dt);else guida2(g,[[x+3,75.9],[stop,75.25]],k,undefined,dt,PI);g.visible=s&&e>.02&&v<1})}
/* Segnalazioni mobili, coda arrestata a monte e pattuglie dedicate. */
const BLOCCOI=gr(0,0,0);nb(BLOCCOI,b=>{for(const[x,z]of[[20,73.8],[20,75],[20,76.5],[20,77.4],[-6.2,73.2],[-3,74.72],[-3,76.6]]){b.box('#f4f6f8',x,3.75,z,.34,.05,.34);b.a('con','#ff7a1a',x,3.96,z,.15,.4,.15);b.cyl('#fff',x,3.98,z,.09,.07)}});
const CODO=Array.from({length:3},(_,i)=>{const g=gr(0,-60,0);nb(g,b=>auto(b,0,0,0,0,['#315a91','#d7d9de','#a75b32'][i]));return g});
const AGI=[fg(DPS,'av'),fg(DPL,'av')];
/* Il decollo sanitario avviene soltanto dopo la presa in carico; elicottero distinto da quello di montagna. */
const ELIINC=elis.clone(true);S.add(ELIINC);const rotINC=ELIINC.children[elis.children.indexOf(palE)];
/* piazzola lontana dalla tenda del posto medico avanzato */const EIY=H(9.5,60.6)+1.08,LANDI=gr(9.5,H(9.5,60.6)+.06,60.6);
nb(LANDI,b=>{b.cyl('#dfe3e8',0,0,0,2.7,.035);b.cyl('#45505c',0,.035,0,2.5,.04);for(const x of[-.48,.48])b.box('#fff',x,.08,0,.2,.04,1.4);b.box('#fff',0,.08,0,1.1,.04,.2)});
const HMED=fg({...medO,c:'#d3202a',g:'#d3202a',v:'#f4f6f8'},'man'),RICEVI=fg(infO,'man'),BARH=barella(cit(5),'#f2c94c'),SPH=fg({...medO,c:'#d3202a',g:'#d3202a'}),SP2H=fg(infO);
const VERDI=[fg(cit(2)),fg(cit(3))],BARG=barella(cit(4),'#f2c94c'),SG1=fg(MISE),SG2=fg({...MISE,lu:1}),ACCOGLI=fg({...DCR},'ind');
cassa('POSTO MEDICO AVANZATO',4.6,.42,4.85,5.42,69.86,0,'#d3202a');
const FER=[[10.3,78.9,'v','sed'],[11.6,79,'v','tel'],[8,73.7,'g','sed'],[12.4,73.6,'r','']].map(([x,z,c,k],i)=>{const g=gr(x,3.76,z);nb(g,b=>{if(!k){b.in(0,.16,.5,0,1,-PI/2);persona(b,0,0,0,0,{...cit(i+2),fermo:1,k:''});b.out();b.box('#f2c94c',0,.12,.1,.5,.16,.8)}else persona(b,0,0,0,i<2?2.8:.3,{...cit(i+2),k})});const m=new T.Mesh(G.sph,new T.MeshBasicMaterial({color:{v:'#1fd05a',g:'#ffd21f',r:'#ff2038'}[c],toneMapped:false}));m.position.set(x,k?5.15:4.8,z);m.scale.setScalar(.17);S.add(m);return{g,m,i}});
const INC=gr(9.15,4,75.62);nb(INC,b=>persona(b,0,0,0,PI/2+.55,{...cit(9),k:'sed',s:.7}));const cesoie=(b,x,y,z)=>{b.box('#e8a317',x-.1,y-.08,z+.12,.14,.14,.42);b.a('con','#c9ced3',x-.1,y,z+.5,.07,.34,.07,PI/2)};
const VFI=[[8.2,76.6,2.2],[9.9,76.7,-2.6]].map(([x,z,r],i)=>({...fg(VVF,'spa',{ma:cesoie}),x,z,r,i})),TRI=fg(MISE,'gin'),MED=[fg({...DCR},'man'),fg({...MISE,lu:1},'man')],BAI=barella(cit(9)),BAS=fg(MISE),BAR2=barella(cit(5),'#f2c94c'),BAS2=fg(DCR),amI=gr(0,-60,0);MEZZI.mis(amI);
/* uscita dell'ambulanza verso l'ospedale: parcheggio sulla banchina lontano dal guardrail sud, mezzo giro (raggio 1,15) che lascia almeno 20 cm da guardrail, Croce Rossa e Vigili del fuoco,
   poi corsia libera a z 75,66, centro del varco fra i coni a x -3 (largo 1,5 m: 22 cm per lato), e nella curva resta fra i due guardrail */
const USCAMB=[[1.54,74.066],[1.764,74.088],[1.98,74.154],[2.179,74.26],[2.353,74.403],[2.496,74.577],[2.602,74.776],[2.668,74.992],[2.69,75.216],[2.668,75.44],[2.602,75.656],[2.496,75.855],[2.353,76.029],[2.179,76.172],[1.98,76.278],[1.764,76.344],[1.54,76.366],[1.04,76.316],[.44,76.116],[-.06,75.886],[-.4,75.69],[-.9,75.66],[-5.4,75.66],[-8.2,74.9],[-10.4,73.9],[-12.4,72.9],[-14.6,72.3],[-20.3,71.8],[-28,70.7],[-34,69.5]];
const scin=new Pt(tel?30:50,1,p=>{p.x=9+R(-.2,.2);p.y=4.45;p.z=76.1;p.vx=R(-1.6,1.6);p.vy=R(.6,2.4);p.vz=R(0,1.8);p.m=p.l=R(.2,.5);p.s=.1;p.r=1;p.g=.75;p.b=.3;p.a=1},(p,d)=>{p.vy-=d*7;p.x+=p.vx*d;p.y+=p.vy*d;p.z+=p.vz*d});
scena('incidente',64,[.08,.22,.38,.48,.60,.71,.83,.94],['Tamponamento fra più mezzi. Chi può uscire senza rischi si mette al sicuro e chiama il 112.','Arrivano i soccorsi: sulle strade di competenza la Polizia regola la viabilità, protegge la scena e ferma il traffico.','I Vigili del Fuoco mettono in sicurezza i mezzi e liberano la persona incastrata.','Il personale sanitario valuta ogni ferito e, in questo esempio, identifica priorità rosso, giallo e verde.','Al posto medico avanzato i sanitari assistono i feriti e preparano i trasferimenti. La Centrale sanitaria dispone l’elisoccorso per un ferito critico.','L’elicottero sanitario atterra in una zona autorizzata, protetta e libera da persone e ostacoli.','Il ferito viene trasferito a bordo dopo la valutazione sanitaria. Gli altri proseguono in ambulanza o ricevono le cure necessarie.','L’elisoccorso raggiunge l’ospedale indicato dalla Centrale e consegna il paziente al personale sanitario.','Finiti i soccorsi e i rilievi, i mezzi ripartono. Il soccorso stradale carica le auto danneggiate e pulisce la strada.'],(q,t,dt,v,n)=>{
 const s=!!(n&&v);INC.visible=!s||q<.38;const u=EV.incidente.u||0;sgombero(u,dt,s);
 AGI.forEach((w,i)=>{const P=i?[[24.2,71.9],[23.6,72.25],[20.7,72.35]]:[[21.8,77.1],[21.5,77.8],[20.7,78.35]];vo2(w,P,F3(q,.08,.19),dt,i?-1.4:1.55,3.76,s&&q>.08)});
 VFI.forEach(w=>vo2(w,[[6.4+w.i*.5,75],[7.4,76.9+w.i*.2],[w.x,w.z]],F3(q,.08+w.i*.02,.19+w.i*.02),dt,w.r,3.76,s&&q>.08&&q<.6));scin.o.visible=s&&q>.22&&q<.37;if(scin.o.visible)scin.step(dt,sin(t*3)>-.2?1:0);
 FER.forEach(f=>{const via=f.i===3?q>.48:f.i===2?q>.60:q>.56;f.m.visible=s&&q>.38+f.i*.028&&!via;f.g.visible=!s||!via});
 /* il sanitario del triage parte accanto al muso della Misericordia, fuori dal mezzo */{const P=[[3.4,73.95],[9.4,73.4],[9.9,76.6],[11.8,76.7],[8.2,73.2],[11.8,73.3]];vo2(TRI,P,F3(q,.32,.49),dt,.4,3.76,s&&q>.22&&q<.72)}
 /* la barella del ferito incastrato: corsia nord fra i Vigili del fuoco e il guardrail, a ovest del mezzo dei Vigili del fuoco, varco nel guardrail sud, sosta davanti alla tenda
    del posto medico avanzato (60% del percorso), giro sul prato, di nuovo il varco e arrivo accanto alla Misericordia, sull'asfalto: almeno 20 cm da mezzi, persone e guardrail */
 const P1=[[8.4,77.35],[5.1,77.33],[4.15,77.12],[3.45,76.72],[3.2,76.15],[3.2,75.2],[4.99,73.5],[4.99,71.45],[4.35,70.55],[3.3,70.3],[2.25,70.5],[1.85,71.05],[2.3,71.72],[3.95,71.78],[4.99,72.65],[4.99,73.4],[3.7,74.6],[2.9,75.15],[1.2,75.17]];
 spinge(BAI,BAS,P1,q<.60?F3(q,.38,.49)*.6:.6+.4*F3(q,.60,.71),dt,s&&q>.38&&q<.72);
 spinge(BAR2,BAS2,[[12.2,73.3],[9.6,72],[7.6,70.6],[6.6,69.3]],F3(q,.48,.57),dt,s&&q>.48&&q<.72);
 /* affidato il ferito all'equipe dell'elisoccorso, il sanitario della Croce Rossa si sposta di lato */if(s&&q>=.72)vo2(BAS2,[[7.18,70.05],[6.1,71.1],[4.7,71.5]],F3(q,.72,.75),dt,PI,3.76,q<.82);
 MED.forEach((w,i)=>vo2(w,[[1.4+i,72],[2.8+i*3.3,69]],F3(q,.12,.19),dt,.6,3.76,s&&q>.08&&q<.82));
 VERDI.forEach((w,i)=>vo2(w,[[[10.3,78.9],[11.6,79]][i],[7.4-i*.5,79.7],[.4-i*.45,78.8],[-.85-i*.7,77.42]],F3(q,.56+i*.006,.74+i*.01),dt,.6,3.76,s&&q>.56&&q<.88));/* chi accoglie i verdi aspetta un passo davanti a loro, non nello stesso punto */vo2(ACCOGLI,[[-.7,74.65],[-1.2,76.6]],F3(q,.51,.62),dt,.35,3.76,s&&q>.48&&q<.89);
 /* il ferito in codice giallo va in barella, con due sanitari, all'ambulanza della Croce Rossa: passa in diagonale fra Misericordia e Vigili del fuoco, attraversa il varco
    fra i coni e gira fino al portellone posteriore; la Croce Rossa sta a 25 cm dal guardrail e il cono sud della chiusura è a monte (x -6,2), fuori dallo spazio di carico */
 {const P=[[8,73.7],[4.42,73.72],[2.5,76.3],[.5,76.15],[-2.4,75.66],[-4.5,75.4],[-4.95,74.8],[-4.3,74]],k=F3(q,.60,.72),v2=s&&q>.60&&q<.72;spinge(BARG,SG1,P,k,dt,v2);spinge(BARG,SG2,P,k,dt,v2,-.95);if(!v2)BARG.visible=false}
 /* l'ambulanza della Misericordia riparte rivolta come era parcheggiata (verso est), inverte la marcia davanti al suo posto senza toccare i Vigili del fuoco,
    passa a nord della Croce Rossa, lontana dai feriti verdi, e attraversa la chiusura nel varco centrale fra i coni */
 {const k=E3(F3(q,.72,.91));amI.visible=s&&q>.72&&q<.91;guida2(amI,USCAMB,k,undefined,dt);if(k<=0)amI.rotation.y=0}
 if(PA.id==='incidente'&&PA.s===2){const f=PA.f&&PA.f[1];if(f)f.g.visible=s?q<.72:true}
 const P0=[9,20,43],A=[9.5,EIY,60.6],B=[OX+7,OY+1.08,OZ+10.6],up=E3(F3(q,.775,.84)),down=E3(F3(q,.84,.94)),in1=E3(F3(q,.60,.68));
 let p=[mix(P0[0],A[0],in1),mix(P0[1],A[1],in1),mix(P0[2],A[2],in1)];
 if(q>=.775&&q<.84){p=[mix(A[0],B[0],up),mix(A[1],28,sin(up*PI/2)),mix(A[2],B[2],up)]}
 else if(q>=.84){p=[B[0],mix(28,B[1],down),B[2]]}
 ELIINC.visible=s&&q>.60;ELIINC.position.set(...p);/* nel decollo la camera segue l'elicottero, agganciata al suo centro */if(s&&q>.775&&q<.84&&dt>0&&regiaAutomatica()){D.x=C.x=p[0];D.y=C.y=p[1];D.z=C.z=p[2];D.r=max(D.r,22)}ELIINC.rotation.y=q>.775&&q<.84?Math.atan2(-(B[2]-A[2]),B[0]-A[0]):-.2;if(rotINC)rotINC.rotation.y=t*(q>.60&&q<.94?22:0);
 LANDI.visible=s&&q>.58&&q<.94;
 /* a elicottero fermo l'equipe raggiunge il posto medico avanzato dal lato aperto della tenda: uno davanti e uno dietro la barella */
 vo2(HMED,[[9.4,63],[9,65.5],[8.4,67.6],[7.31,68.67]],F3(q,.68,.715),dt,-2.3,H,s&&q>.68&&q<=.72);
 vo2(SPH,[[9.9,63.1],[9.7,66],[9.1,70.4],[6.6,70.6],[5.89,69.93]],F3(q,.68,.72),dt,.85,H,s&&q>.68&&q<=.72);
 /* Consegna al personale ospedaliero dopo l'atterraggio. */
 /* all'ospedale due sanitari aspettano l'elicottero e portano la barella dentro, uno davanti e uno dietro */
 const ph=F3(q,.94,1),PO=[[OX+7,OZ+10.6],[OX+5.9,OZ+7.7],[OX+2.6,OZ+5.6]];
 if(q<=.94){vo2(RICEVI,[[OX+1.6,OZ+5.7],[OX+2.6,OZ+5.6],[OX+5.9,OZ+7.7],[OX+6.66,OZ+9.71]],F3(q,.89,.935),dt,.36,OY,s&&q>.89);vo2(SP2H,[[OX+1,OZ+6],[OX+3,OZ+6],[OX+6.2,OZ+8],[OX+7.6,OZ+10],[OX+7.34,OZ+11.49]],F3(q,.885,.935),dt,PI+.36,OY,s&&q>.885)}
 else{spinge(BARH,SP2H,PO,ph,dt,s);spinge(BARH,RICEVI,PO,ph,dt,s,-.95)}
 /* spinge applicato alla consegna riutilizza la stessa barella; prima dell'atterraggio mantiene la posizione al punto di carico */
 /* la barella esce dal lato aperto della tenda, non attraverso la parete */
 if(s&&q>.72&&q<.775){const P=[[6.6,69.3],[7.4,68.6],[8.5,67.4],[9.2,64.2],[9.6,60.9]];if(!BARH.visible)BARH.rotation.y=BAR2.rotation.y;spinge(BARH,SPH,P,F3(q,.72,.775),dt,true);spinge(BARH,HMED,P,F3(q,.72,.775),dt,true,-.95)}
 if(!s||q<=.72||q>=.775&&q<=.94)BARH.visible=false;
 },{arr:.08,cam:{2:{x:10,y:4.7,z:75.2,r:22,t:.12,p:.93},3:{x:10,y:4.6,z:75.2,r:16,t:.15,p:.95},4:{x:4,y:4.8,z:70,r:18,t:.1,p:1.02},5:{x:8.5,y:5.7,z:63.4,r:20,t:.1,p:.91},6:{x:9,y:5,z:62,r:20,t:.15,p:.95},7:{x:OX+3,y:7,z:OZ+4,r:25,t:.3,p:.93},8:{x:8,y:4.9,z:75,r:24,t:.1,p:.9}},coda:50,C:[[32,'Quando soccorsi e rilievi sono conclusi e la strada è stata liberata, gli agenti autorizzano gradualmente la ripresa del traffico.']]});

/* ===== 29 Ordigno bellico ===== */
nb(S,b=>{const y=3.72;b.cyl('#6b4a2c',-74,y-.04,10,2.1,.08);b.cyl('#4f3620',-74,y-.02,10,1.5,.08);for(let i=0;i<16;i++){const a=i/16*TAU;if(a>1&&a<2.2)continue;b.a('ico','#8a6238',-74+cos(a)*2,y+.1,10+sin(a)*2,.42,.32,.42,0,i,0,.4)}
 /* sacchi di sabbia */for(let j=0;j<3;j++)for(let i=0;i<9;i++){const a=2.6+i*.28+j*.12;b.box(i%2?'#cbb583':'#bfa873',-74+cos(a)*2.9,y+j*.2,10+sin(a)*2.9,.72,.2,.34,-a+PI/2)}
 edificio(b,-66.4,y,8.6,-.3,3,2.8,2,{m:'#e9c98f'});edificio(b,-81.4,y,5.6,.5,2.8,2.6,1,{m:'#d98f6a'});edificio(b,-68,y,3.8,.1,2.8,2.6,2,{m:'#f0dcb4'});
 /* escavatore */b.in(-78.5,y,7.7,-.5);b.box('#22272d',0,0,-.5,1.9,.4,.4);b.box('#22272d',0,0,.5,1.9,.4,.4);b.box('#f2b134',0,.42,0,1.6,.6,1.1);b.box('#f2b134',.25,1,-.2,.8,.75,.6);b.box('#26313e',.3,1.1,-.2,.82,.5,.62);b.a('box','#f2b134',1.4,1.5,.25,1.9,.2,.22,0,0,.55);b.a('box','#f2b134',2.5,1.35,.25,1.5,.18,.18,0,0,-1);b.box('#5b646d',2.85,.42,.25,.5,.4,.6);b.out()});
const BOM=gr(-74,3.74,10);nb(BOM,b=>{b.a('cap','#6f7365',0,.24,0,.24,.42,.24,0,0,PI/2);b.a('cyl','#5c6053',-.98,.24,0,.22,.3,.22,0,0,PI/2);for(let i=0;i<4;i++)b.box('#5c6053',-1.05,.24-.02,0,.34,.03,.62,0,i*PI/4);b.a('cyl','#b08d2a',.78,.24,0,.08,.16,.08,0,0,PI/2)});
const nastro=gr(0,0,0);nb(nastro,b=>{const P=[[-69.6,12.9],[-70.6,15],[-73.4,15.9],[-76.6,15.2],[-78.6,12.8]];P.forEach(([x,z],i)=>{b.cyl('#ddd',x,3.72,z,.05,.95);if(i){const[a,c]=P[i-1],d=hypot(x-a,z-c),r=Math.atan2(-(z-c),x-a);for(let j=0;j<6;j++)b.box(j%2?'#fff':'#d3202a',mix(a,x,(j+.5)/6),4.45,mix(c,z,(j+.5)/6),d/6,.12,.03,r)}})});
const OPE=fg({c:'#ff7a1a',g:'#34435e',v:'#e8e23a',e:'#ffffff',pe:PELLE[1],h:CAP[0]},'tel'),SFO=Array.from({length:6},(_,i)=>({...fg(cit(i,{s:i===3?.72:1})),i})),VOO=[fg({...PCG},'av'),fg({...PCG,lu:1},'ind')],sedB=sedR(cit(4,{h:'#e2e2e2'})),spB=fg(PCG),ART=[[-73,11.1,PI+.5],[-74.9,8.8,.5]].map(([x,z,r],i)=>({...fg({c:'#55603f',g:'#55603f',e:'#4a5436',v:'#3f4a30',gu:'#33302c',pe:PELLE[1],h:CAP[0],s:1.1},'gin'),x,z,r,i})),busO=gr(-62.8,3.76,22);nb(busO,b=>{b.box('#1f5fbf',0,.28,0,4.4,.62,1.2);b.box('#26313e',0,.9,0,4.3,.56,1.18);b.box('#f4f6f8',0,1.46,0,4.4,.14,1.2);for(let i=0;i<6;i++)b.box('#1f5fbf',-2+i*.8,.9,0,.08,.56,1.22);b.box('#fff6cf',2.2,.45,.4,.04,.16,.2);b.box('#fff6cf',2.2,.45,-.4,.04,.16,.2);ruote(b,[-1.4,1.4],.54,.28)});
const cam9=gr(0,-60,0);MEZZI.ei(cam9);const spol=gr(0,-60,0);nb(spol,b=>{b.box('#8a5a36',0,0,0,.6,.36,.42);b.a('cyl','#b08d2a',0,.42,0,.08,.2,.08,0,0,PI/2)});
scena('ordigno',38,[.1,.24,.46,.68,.86],['Durante uno scavo spunta una vecchia bomba. L’operaio si ferma, non la tocca, si allontana e chiama il 112.','Carabinieri e Polizia locale chiudono la zona: nessuno si avvicina.','Il giorno del disinnesco tutti escono di casa, all’ora scritta nell’ordinanza. I volontari aiutano chi ha bisogno.','Nella zona vuota restano solo gli artificieri dell’Esercito: tolgono la spoletta, la parte che può far scoppiare la bomba.','L’ordigno viene caricato con cura e portato in una cava, dove sarà fatto brillare.','Cessato allarme: lo dice il Comune. Adesso si può tornare a casa.'],(q,t,dt,v,n)=>{
 const s=!!(n&&v);vo2(OPE,[[-75.6,11.6],[-72.6,13.6],[-70.4,16.8]],s?F3(q,.02,.07):0,dt,1.4,3.74,!s||q<.3);nastro.visible=s&&q>.11&&q<.94;
 const via=E3(F3(q,.68,.72)),car=q>.76;BOM.visible=!s||q<.8;BOM.position.set(-74,3.74+(s?1.2*E3(F3(q,.7,.74)):0),10+(s?2.4*E3(F3(q,.735,.785)):0));BOM.rotation.z=0;void via;
 SFO.forEach(w=>{const i=w.i,a=i%2?[-66.2,10.8]:[-67.4,6],P=[a,[-68.6,11.6],[-66.4,17.2],[-64+(i%3)*.7,20.6+floor(i/3)*.4]],k=F3(q,.25+i*.022,.4+i*.022)-F3(q,.88+i*.008,.97+i*.004);vo2(w,P,s?k:0,dt,q>.88?-2:.6,3.75,1)});VOO.forEach((w,i)=>vo2(w,[[-70+i,17],[-67.8+i*2.2,13.4+i*3.4]],F3(q,.2,.26),dt,i?-2.4:-.6,3.75,s&&q>.12&&(q<.45||q>.86)));spinge(sedB,spB,[[-66,11],[-66.8,14],[-65.6,18.6],[-65,20.4]],s?F3(q,.3,.44)-F3(q,.88,.98):0,dt,1,.55);spB.g.visible=!!s&&q>.24;
 ART.forEach(w=>{const P=[[-76.8,13],[-75.2,12.6],[w.x,w.z]],k=F3(q,.46,.52)-F3(q,.76,.82);vo2(w,P,k,dt,w.r,3.76,s&&q>.44&&q<.83)});spol.visible=s&&q>.6&&q<.83;spol.position.set(-72.2,3.76,11.9);
 cam9.visible=s&&q>.68;guida2(cam9,q<.79?[[-80.4,14.4],[-77,13.6],[-74.4,13.4]]:[[-74.4,13.4],[-70,16.2],[-62,18.8],[-54,17],[-53,4]],q<.79?E3(F3(q,.68,.73)):E3(F3(q,.8,.95)),undefined,dt);if(cam9.visible&&q>.95)cam9.visible=false},{arr:.1,cam:{2:{x:-68,y:4.6,z:13.6,r:17,t:.35,p:.98},3:{x:-74,y:4.4,z:10.6,r:10.5,t:.25,p:.96},4:{x:-73,y:4.6,z:12,r:15,t:.2,p:.98},5:{x:-68,y:4.8,z:12.5,r:18,t:.3,p:.98}}});

/* ===== 30 Persona caduta in grotta, vista in sezione ===== */
const GQ=9.6;nb(S,b=>{const R1='#9c8f7c',R2='#8a7d6b',m=(x0,x1,y0,y1,z,d,c)=>b.box(c,(x0+x1)/2,y0,z,x1-x0,y1-y0,d);
 m(55,64.8,3.4,GQ-.3,-56.8,1.4,'#5c5246');m(55,59.2,6.3,GQ-.3,-54.4,3.6,R1);m(61.1,64.8,6.3,GQ-.3,-54.4,3.6,R2);m(55,56.9,3.4,6.3,-54.4,3.6,R2);m(62.9,64.8,3.4,6.3,-54.4,3.6,R1);m(56.9,62.9,3.4,3.95,-54.4,3.6,'#7a6d5c');m(55,59.2,GQ-.3,GQ,-54.4,3.8,'#7f9a4b');m(61.1,64.8,GQ-.3,GQ,-54.4,3.8,'#7f9a4b');m(59.2,61.1,GQ-.3,GQ,-56.5,.9,'#7f9a4b');
 for(let i=0;i<46;i++){const x=55.2+ha(i,1)*9.4,y=3.8+ha(i,2)*5.4;if(x>56.6&&x<63.2&&y<6.6||x>58.8&&x<61.5)continue;b.a('ico',i%2?R1:'#ab9d88',x,y,-52.6,.3+ha(i,3)*.5,.22+ha(i,4)*.3,.16,0,0,i,.4)}
 for(let i=0;i<7;i++){const x=57.3+i*.85;if(x>58.9&&x<61.3)continue;b.a('con','#cfc4b0',x,6.05,-54.6+ha(i,7),.12,.7,.12,PI)}for(const x of[57.2,62.4])b.a('con','#cfc4b0',x,4.2,-54.9,.16,.6,.16);b.box('#3c78a0',62.1,3.96,-54.2,1.2,.02,1.4);
 /* fianco del colle e sentiero per salire */b.a('box','#7f9a4b',51,6.35,-55,9.4,.5,4.2,0,0,.62);b.a('box','#8a7d6b',52.4,5,-55,6,2.6,4,0,0,.62);b.a('box','#cbb389',51,6.62,-54.3,9.3,.05,1,0,0,.62);for(const[x,z]of[[56,-55.6],[63.8,-55.4]])b.a('ico','#5b8438',x,GQ+.2,z,.6,.45,.55,0,x,0,.3);
 /* treppiede */for(const a of[.6,2.7,4.7])b.a('cyl','#c9ced3',60.15+cos(a)*.62,GQ+.95,-54.3+sin(a)*.62,.04,2.1,.04,sin(a)*-.58,0,cos(a)*.58);b.a('cyl','#e8590c',60.15,GQ+1.82,-54.3,.12,.14,.12)});
const luceG=new T.PointLight('#ffd9a0',0,9,1.3);luceG.position.set(60,5.4,-53);S.add(luceG);
const DS={...SA,c:'#e8590c',g:'#e8590c',sp:'#e8590c'},CAD=gr(61.6,3.98,-54.1);nb(CAD,b=>persona(b,0,0,0,-.5,{...cit(6,{c:'#f2b134',e:'#d3202a'}),k:'sed'}));const AMI=fg(cit(3,{c:'#3b6ea5',e:'#f2d21f'}),'tel'),SPE=[0,1,2,3].map(i=>({...fg(i===3?{...MISE,e:'#fff'}:DS,['ind','man','man','tel'][i]),i})),CAL=[0,1].map(i=>{const f=k=>{const g=gr(0,-60,0);nb(g,b=>persona(b,0,0,0,0,{...DS,k,lu:i}));return g};return{s:f('man'),t:f('gin'),i}}),BAG=barella(cit(6,{c:'#f2b134',e:'#d3202a'}),'#f2c94c'),BGS=fg(MISE);
const fune=[0,1].map(()=>{const m=new T.Mesh(G.cyl,new T.MeshStandardMaterial({color:'#f4f6f8'}));S.add(m);return m});
scena('grotta',36,[.1,.24,.4,.58,.82],['Uno speleologo è caduto in un pozzo. L’amico non scende: gli parla, esce e chiama il 112.','Arriva il Soccorso speleologico, con chi conosce le grotte e sa muoversi con le corde.','Montano il treppiede e scendono in due. Uno resta sempre in contatto con chi è in superficie.','Sotto lo curano, lo tengono al caldo e lo sistemano sulla barella.','Si risale piano, senza scosse: in una grotta vera possono servire molte ore.','Fuori! I soccorritori della Misericordia lo portano all’ambulanza.'],(q,t,dt,v,n)=>{const s=!!(n&&v);if(v){luceG.position.set(60,5.4,-53);luceG.distance=9}luceG.intensity=v?26:0;
 const SAL=[[46.8,3.85,-53.4],[47.6,3.9,-54.2],[55,GQ+.02,-54.2]];vo2(AMI,[[59,GQ,-53.6],[57.4,GQ,-53.3]],s?F3(q,.03,.07):0,dt,.3,GQ,1);
 SPE.forEach(w=>vo2(w,[...SAL,[[57.6,59.1,61.6,56.6][w.i],GQ,[-55,-53.6,-54.6,-54.2][w.i]]],F3(q,.12+w.i*.018,.26+w.i*.018),dt,[1.4,1.3,-1.4,.3][w.i],GQ,s&&q>.1));
 CAL.forEach(c=>{const g=E3(F3(q,.28+c.i*.05,.4+c.i*.05)),su=E3(c.i?F3(q,.7,.85):F3(q,.6,.78)),in1=s&&q>.27+c.i*.05,y=mix(GQ+.1,3.98,g),gi=g>=1;let yy=y,x=60.15+(c.i?-.5:.3);const sa1=c.i?q>.69:q>.58;if(gi&&!sa1)x=mix(x,c.i?60.7:61.2,F3(q,.41+c.i*.05,.45+c.i*.05));if(gi&&sa1)yy=mix(3.98,GQ-(c.i?0:.3),su);c.s.visible=in1&&(!gi||sa1)&&q<(c.i?.87:.8);c.t.visible=in1&&gi&&!sa1;c.s.position.set(x,yy,-54.1);c.t.position.set(x,3.98,-53.7);c.s.rotation.y=.4;c.t.rotation.y=1.3;const f=fune[c.i],top=GQ+1.75;f.visible=in1&&q<(c.i?.87:.82);f.position.set(60.15,(top+yy+.9)/2,-54.25);f.scale.set(.018,max(.05,top-yy-.9),.018)});
 const su=E3(F3(q,.6,.78));CAD.visible=!s||q<.5;const fuo=q>.8;if(!fuo){BAG.visible=s&&q>=.5;BAG.position.set(q<.59?61.4:60.15,mix(4,GQ+.1,su),-54.2);BAG.rotation.y=q<.59?1.2:.2;BAG.rotation.x=0;BGS.g.visible=false}else spinge(BAG,BGS,[[60.15,GQ+.02,-53],[57,GQ+.02,-53.2],[55,GQ+.02,-54.2],[47.6,3.9,-54.2],[50.6,3.8,-46.6]],F3(q,.82,.98),dt,!!s)},{arr:.1,cam:{2:{x:60,y:6.9,z:-53.5,r:13,t:-.12,p:1.3},5:{x:55,y:6.4,z:-51.5,r:17.5,t:-.15,p:1.15}}});

/* ===== 31 Sedi del soccorso ===== */
const USA=[['mis',.1,.2],['vvf',.26,.36],['cc',.42,.52],['ps',.45,.55],['pl',.58,.68],['gdf',.61,.71],['ei',.74,.82],['cri',.76,.84],['sa',.78,.86],['ingv',.8,.88]],USCI={};
UFF.forEach(u=>{const zs=u.z<43?44:51.1;USCI[u.k]=[[u.x+.3,u.z+2.5],[u.x+1.6,u.z+3.4],[u.x+3.2,zs],...(u.z<43?[[-52.4,44],[-49.6,41.6],[-44,36.6],[-40.4,34.8],[-31,37]]:[[-54,51.1],[-52.2,49.4],[-49.4,42],[-44,36.6],[-40.4,34.8],[-31,37]])]});
scena('caserme',34,[.09,.25,.41,.57,.73,.92],['Al 112 arriva una chiamata. La centrale capisce che cosa serve e avvisa chi deve partire.','Parte l’ambulanza della Misericordia: cura i feriti e li porta in ospedale.','Partono i Vigili del fuoco: spengono gli incendi, liberano chi è bloccato e guidano il soccorso tecnico urgente.','Carabinieri e Polizia di Stato proteggono le persone, chiudono le zone pericolose e fanno le indagini.','La Polizia locale regola il traffico e aiuta il Comune. La Guardia di finanza lavora anche in mare e in montagna.','Nelle grandi emergenze arrivano Esercito, Croce Rossa, Soccorso alpino e i tecnici dell’INGV, che studiano terremoti e vulcani.','Tanti enti, un solo Servizio nazionale della protezione civile. E per te un solo numero: 112.'],(q,t,dt,v,n)=>{const s=!!(n&&v);UFF.forEach((u,i)=>{const[,a,b]=USA.find(x=>x[0]===u.k),k=s?F3(q,a+.03,b+.1):0;guida2(u.g,USCI[u.k],E3(k),k>.2?undefined:3.72,k>0?dt:0);if(k<=0)u.g.rotation.y=0;u.g.visible=k<1;
  [u.w,u.w2].forEach((w,j)=>{const c=s?F3(q,a-.02+j*.012,a+.035+j*.008):0,A=t*.5+i*1.7+j*2.4,P=[[u.x-.9+j*.5,u.z+1.7],[u.x-.5+j*.9,u.z+2.25+j*.1]],m=c>0?c:0;vo2(w,P,m,dt,c>0?.4:sin(A)*.8,3.74,c<1||!s)})})});
UFF.forEach(u=>SPED.caserme=0);delete SPED.caserme;
for(const id in EV)if(!Z.find(z=>z.id===id))throw Error('scena senza luogo: '+id);
/* Viabilità durante lo sgombero e il piccolo incidente: ostacoli e persone
   restano fuori dalla traiettoria dei mezzi al lavoro. */
const BNEVE=gr(0,0,0),B112=gr(0,0,0);
for(const [g,X,Z1]of[[B112,10.5,42.4]])nb(g,b=>{for(const dz of[-.8,0,.8]){const y=H(X,Z1+dz);b.box('#fff',X,y+.02,Z1+dz,.34,.05,.34);b.a('con','#ff7a1a',X,y+.23,Z1+dz,.14,.4,.14);b.cyl('#fff',X,y+.25,Z1+dz,.08,.07)}});
const CNEVE=[0,1].map((k)=>{const g=gr(0,-60,0);nb(g,b=>auto(b,0,0,0,0,k?'#dce4ef':'#8a6c45'));return g}),C112=[0,1].map(k=>{const g=gr(0,-60,0);nb(g,b=>auto(b,0,0,0,0,k?'#e4d8c8':'#3e5b7c'));return g});
/* neve: le auto aspettano sulla strada che sale da est, dietro la barriera, e ripartono verso ovest: lo spazzaneve è fermo in fondo, oltre l'incrocio */
const VNE=[...strada2([14.6,-15.5],[0,-25.4]),...strada2([-8,-25.5],[-21,-6]).slice(1)],LNE=lun(VNE),fermiN=[0,1].map(k=>[(3.2-k*2.9)/LNE,0]);{let k=.0;while(k<1&&lungo(VNE,k)[1]>-21.5)k+=.002;const[x,z]=lungo(VNE,k+1.7/LNE),[u,w]=lungo(VNE,k+2/LNE),r=Math.atan2(-(w-z),u-x);fermiN.forEach((f,i)=>f[0]=max(0,k-i*2.9/LNE));BNEVE.position.set(x,H(x,z),z);BNEVE.rotation.y=r;nb(BNEVE,b=>{for(const dz of[-.8,0,.8]){b.box('#fff',0,.02,dz,.34,.05,.34);b.a('con','#ff7a1a',0,.23,dz,.14,.4,.14);b.cyl('#fff',0,.25,dz,.08,.07)}})}
let pulitoN=0;
const VIA112=[[-4,42.6],[-10,43.5],[-17,43.5],[-24,43.3],[-28,40.4]],AUTO112=[[3.4,41.9,.5,'#c0392b'],[5.6,41.1,2.6,'#e8e6df']].map(([x,z,r,c])=>{const g=gr(x,3.72,z);g.rotation.y=r;nb(g,b=>auto(b,0,0,0,0,c));return{g,x,z,r}}),TRI112=gr(6.9,3.95,42.2),CARRI2=CARRI.map(g=>{const c=g.clone(true);S.add(c);c.visible=false;return c});nb(TRI112,b=>b.a('con','#d3202a',0,0,0,.3,.5,.03));
function viabilitaMinore(dt){
 const neve=sel&&sel.id==='neve'&&!VS.go,inc=sel&&sel.id==='112',okN=!!neve&&(PA.id==='neve'&&PA.s===2||!PA.id),okI=!!inc&&(PA.id==='112'&&PA.s===2||!PA.id);
 if(okN&&sel.q>.995)pulitoN+=dt;else pulitoN=0;
 BNEVE.visible=okN&&pulitoN<3.2;
 CNEVE.forEach((g,i)=>{const k=cl((pulitoN-3.6-i*1.4)/8),e=k*k*(3-2*k);g.visible=okN&&k<1;guida2(g,VNE,mix(fermiN[i][0],1,e),undefined,dt)});
 /* 112: finiti i soccorsi il carro attrezzi porta via le due auto, poi gli agenti riaprono la strada */
 if(!inc||calmo)t112=0;else if(sel.go>0){if(sel.q>.9)fatto112=true;t112=0}else if(fatto112&&sel.q<=.001)t112+=dt;if(!inc)fatto112=false;
 if(inc||t112>0||!sel||AUTO112.sporco){AUTO112.sporco=inc?1:0;AUTO112.forEach((d,i)=>{const v=carica(CARRI2[i],d,i?1.9:-.6,i?41.5:42.1,i?13:.5,i?23:10,VIA112,t112,t112>0,dt,i);d.g.visible=v<1});TRI112.visible=t112<24}
 B112.visible=okI&&t112<31;
 C112.forEach((g,i)=>{const v=morbido(cl((t112-32-i*1.6)/8)),x=12.7+i*2.7;g.visible=okI&&v<1;if(v>0)guida2(g,[[x,42.4],[8,41.9],[2,41.6],...VIA112],v,undefined,dt);else guida2(g,[[13.2+i*3,42.4],[x,42.4]],cl(PA.a*.7),undefined,dt,PI)});
 faseTesto('112',inc,!inc||calmo?'':t112>31?'La strada è libera: gli agenti fanno ripartire il traffico.':t112>0?'I soccorsi sono rientrati. Il carro attrezzi porta via le auto e gli agenti restano finché serve.':!sel.go?(fatto112?'I sanitari e i Vigili del fuoco hanno finito e rientrano.':''):sel.q>.93?'I sanitari assistono chi è ferito. I Vigili del fuoco mettono in sicurezza le auto.':sel.q>.02?'La centrale ha mandato chi serve. La Polizia locale ferma il traffico: così si lavora senza altri pericoli.':'Chi ha visto l’incidente si ferma in un posto sicuro e chiama il 112.');
 /* il testo di stato si scrive solo quando cambia: i lettori di schermo lo leggono a ogni modifica */
 if(okN){const f=pulitoN>=3?'Dopo la verifica di percorribilità gli agenti riaprono il transito gradualmente.':sel.q>.995?'Sgombero completato. Gli agenti attendono la verifica della percorribilità.':'Il traffico resta fermo a distanza: lo spazzaneve lavora con il percorso libero.',p=$('faseV');if(p&&p.textContent!==f)p.textContent=f}
}
/* ===== casa in riva al lago: porta che si apre, stanza illuminata, cartelli del riparo e dei 30 minuti ===== */
const LC=[-24.8,H(-24.5,14),13.4],LR=-.9,lagM=(x,z)=>[LC[0]+x*cos(LR)+z*sin(LR),LC[2]-x*sin(LR)+z*cos(LR)];togliAlberi((x,z)=>hypot(x-LC[0],z-LC[2])<4.2||dl(x,z,[[LC[0],LC[2]],[-36,23.5]])<3.4);
const casaL=gr(...LC);casaL.rotation.y=LR;nb(casaL,b=>{const m='#f0dcb4';b.box('#b9aa92',0,-1.4,0,3.9,1.4,2.9);interno(b,3.8,2.8,1.75,m,'#b98a5b',b=>{b.box('#c0563b',-.6,.0,.1,1.6,.02,1);b.box('#8a5a36',-1.45,0,-.95,.5,1.2,.4);b.box('#3b6ea5',.3,0,-1.05,1.5,.36,.5);b.box('#3b6ea5',.3,.36,-1.25,1.5,.4,.14)});
 /* fronte: porta a destra, finestra larga a sinistra */b.box(m,-1.82,0,1.34,.16,1.75,.14);b.box(m,1.82,0,1.34,.16,1.75,.14);b.box(m,.52,0,1.34,.16,1.75,.14);b.box(m,-.68,0,1.34,2.3,.42,.14);b.box(m,0,1.5,1.34,3.8,.25,.14);b.box('#f6efe2',-.68,.4,1.38,2.3,.07,.22);b.box('#f6efe2',-.68,.45,1.36,.06,1.05,.08);for(const x of[.62,1.72])b.box('#7b4a34',x,0,1.38,.08,1.5,.16);b.box('#cbbca2',1.17,-.1,1.7,1.2,.1,.6);b.in(0,1.75,0);tetto(b,3.8,2.8,0,'#b2543a');b.out()});
const portaL=gr(.66,0,1.4,casaL);nb(portaL,b=>{b.box('#8a5232',.5,0,0,1,1.46,.07);b.a('sph','#d8b04a',.88,.7,.07,.05,.05,.05)});
const luceL=new T.Mesh(G.box,new T.MeshBasicMaterial({color:'#ffe2a0',toneMapped:false}));luceL.position.set(-.2,1.66,-.2);luceL.scale.set(.5,.06,.3);casaL.add(luceL);
const cartL=(t,c)=>{const [x,z]=lagM(0,1.5),g=cassa(t,3.4,.86,x,LC[1]+3.5,z,LR,c,'#fff',S,1);g.visible=false;return g};
const cartLag=[cartL(['AL RIPARO','DENTRO CASA'],'#0a8a43'),cartL(['ULTIMO TUONO:','ASPETTA 30 MINUTI'],'#c44a00'),cartL(['30 MINUTI PASSATI:','ORA SI PUÒ USCIRE'],'#0a8a43')];
/* posto di ognuno dentro la stanza, davanti alla finestra */
const POSTIL=[[-1.35,.62],[-.95,.86],[-.35,.62],[.1,.86]],SOGLIA=[lagM(1.17,2.3),lagM(1.17,1.2),lagM(1.1,.45)];
function rifugio(q,dt){const n=sel===Z[2],g=Z[2].go;if(!n){rifugioLAG=lagT=0;lagTuono=false}/* dal primo tuono si entra sempre fino in fondo, anche se il sereno torna subito */else{if(g>0){if(lagT>LAGATT)rifugioLAG=0;lagT=0;if(q>.12)lagTuono=true}if(lagTuono)rifugioLAG=calmo?1:cl(rifugioLAG+dt*.17)}
 if(n&&lagTuono&&!g&&rifugioLAG>=1)lagT+=calmo?LAGATT+20:dt;
 const esce=cl((lagT-LAGATT)/7);let dentro=0;LAG.forEach((w,i)=>{const k=cl((rifugioLAG-w.k)/.9)*(1-cl((esce-w.k)/.9)),[x,z]=lungo([[w.a,w.b],[w.c,w.d],...SOGLIA,lagM(...POSTIL[i])],k),d=hypot(x-LC[0],z-LC[2]);va(w,x,d<2.35?LC[1]+.02:H(x,z),z,dt,LR);w.g.visible=true;if(k>=1)dentro++});
 const tutti=dentro===LAG.length,ap=tutti?0:1;portaL.rotation.y=calmo?0:mix(portaL.rotation.y,n&&ap&&rifugioLAG>0?-1.75:0,dt?min(1,dt*4):0);
 const f=!n||!lagTuono&&rifugioLAG<=0?0:lagT>LAGATT?3:!g&&tutti?2:tutti?1:0;cartLag.forEach((c,i)=>c.visible=f===i+1);
 faseTesto('temporale',n,f===3?'Sono passati 30 minuti dall’ultimo tuono: adesso si può uscire.':f===2?'Il sereno è tornato, ma si resta in casa: bisogna aspettare 30 minuti dopo l’ultimo tuono.':f===1?'Sono al riparo dentro casa, con la porta chiusa.':rifugioLAG>0?'Si sente un tuono: tutti lasciano la spiaggia ed entrano in casa.':'')}
/* tecnici e forze dell'ordine negli altri luoghi arrivano con le partenze qui sopra */
function nuoviLuoghi(t,dt){{const p=BG.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,sin(x*5-t*4.2)*.085*x)}p.needsUpdate=true}partenze(dt);eventi(t,dt);viabilitaMinore(dt)}


/* ===== incendio di bosco: Vigili del fuoco, poi i volontari antincendio con l'acqua del modulo; bonifica e rientro ===== */
const AIB={...PCG,e:'#d3202a',s:1.05},flab=(b,x,y,z)=>{b.a('cyl','#8a5a36',x-.1,y-.12,z+.1,.02,.9,.02,.8);b.box('#33302c',x-.1,y-.5,z+.38,.26,.02,.3)};
const qB=(x,z)=>H(x,z)+.02,BOS=[
 {w:fg({...VVF,ma:lancia},'naso'),P:[[-21.9,-12.2],[-24.2,-12.7],[-26.4,-14.4]],t:0},{w:fg({...VVF,lu:1},'naso'),P:[[-20.9,-12.3],[-23.6,-12.7],[-25.5,-14.2]],t:.7},
 {w:fg({...AIB,ma:lancia},'naso'),P:[[-22.9,-7.9],[-24.6,-9],[-26.6,-11]],t:5},{w:fg({...AIB,lu:1},'naso'),P:[[-21.8,-7.6],[-24.2,-8.8],[-25.6,-10.4]],t:5.8},
 {w:fg({...AIB,ma:flab},'spa'),P:[[-20.4,-7.2],[-24.4,-7],[-27.2,-8.8]],t:7},{w:fg({...AIB},'tel'),P:[[-19.6,-7.6],[-21.6,-7]],t:7.6}],BOSD=48;
togliAlberi((x,z)=>x>0&&x<9&&z>-23&&z<-15&&H(x,z)>7.5||dl(x,z,[[5,-25.4],[9.8,-25.3]])<1.9);
togliAlberi((x,z)=>BOS.some(p=>dl(x,z,p.P)<1.5)||dl(x,z,[[-26.8,-11.2],[-32.4,-13.6]])<1||dl(x,z,[[-26.6,-14.4],[-31.6,-15.2]])<.8||dl(x,z,[[-26,-11],[-30.4,-3]])<2.6||dl(x,z,[[-23,-9],[-26.5,-2]])<2.4);
let boscoB=0;
const tubB=[tubo([[-23.2,qB(-23.2,-13.9)+.5,-13.85],[-24,qB(-24,-14)+.06,-14],[-25.5,qB(-25.5,-14.3)+.5,-14.35],[-26.4,qB(-26.4,-14.4)+.9,-14.45]]),tubo([[-23.55,qB(-23.6,-9.6)+.9,-9.6],[-24.2,qB(-24.2,-9.9)+.08,-9.9],[-25.5,qB(-25.5,-10.6)+.5,-10.6],[-26.6,qB(-26.6,-11)+.9,-11.05]],'#d3202a',.04)];PRES.incendio=PRES.incendio.filter(o=>!tubB.includes(o));
function squadraBosco(dt,lancio){const n=sel===Z[6],arr=n&&arrivo();if(!n)boscoT=0;else if(arr)boscoT=calmo?.45:cl(boscoT+dt/BOSD);const t=boscoT*BOSD,vivo=1-ss(30,36,t),tutti=n&&PA.z>0;
 fumo.o.visible=!sel||n;fuoco.step(dt,vivo);fumo.step(dt,vivo<.05?.12:vivo);fuocoL.intensity*=vivo;acquaE.step(dt,lancio&&vivo>.2?1:0);sec.visible=true;
 BOS.forEach(p=>{const L=p.L||(p.L=lun(p.P)),d=L/1.1,k=cl((t-p.t)/d)*(1-cl((t-(BOSD-1-d))/d));vo2(p.w,p.P,calmo?1:k,dt,-1.95,qB,arr&&t>=p.t&&t<BOSD&&!tutti)});
 {const f=arr&&t>=BOSD-8;if(n&&f!==boscoB){boscoB=f;const b=$('azione').querySelector('button');if(b)b.textContent=f?'Ricomincia':sel.go>0?sel.off:sel.on}}
 tubB.forEach((m,i)=>m.visible=arr&&t>(i?9:4)&&t<40);acqVVF.o.visible=n&&t>5&&t<38;acqB.o.visible=n&&t>10&&t<39;if(acqVVF.o.visible)acqVVF.step(dt,t<37?1:0);if(acqB.o.visible)acqB.step(dt,t<38?1:0);
 faseTesto('incendio',n,!arr?'La sala operativa della Regione Lazio riceve l’allarme e manda le squadre.':t>=BOSD-8?'Le squadre avvisano la sala operativa che il fuoco è spento, riavvolgono i tubi e rientrano.':t>35?'Le fiamme sono spente, ma il lavoro continua: si bagna il terreno, perché il fuoco può ripartire.':t>16?'Le squadre a terra e l’elicottero lavorano insieme, in contatto con la sala operativa.':t>5?'Arrivano i volontari antincendio della Protezione Civile. L’acqua viene dal serbatoio sul fuoristrada.':'I Vigili del fuoco stendono i tubi e cominciano dal bordo dell’incendio.')}

/* ===== scuola: prova di evacuazione con due uscite, appello, un alunno che manca, rientro in classe ===== */
let scT=0;
var t112,fatto112;t112=0;
/* tre file sul piazzale: le prime due classi escono dall'ingresso, la terza dalla seconda uscita; i percorsi non si incrociano */
const CSC=[-5.6,-1.9,1.8],CPO=['#c0392b','#e8590c','#f2b134','#2e86ab','#3b8f5a'],PSC=[[[-2.35,52.2],[-2.5,53.3],[-4.4,53.7]],[[-1.65,52.2],[-1.6,53.5]],[[1.6,52],[1.6,53.5]]],MANCA=8;
const cla=[];for(let i=0;i<39;i++){const k=floor(i/13),j=i%13,o={lu:i%2,s:j?.74:1.02,c:j?CPO[j%5]:'#33698f',pe:PELLE[i%4],h:CAP[j?(i*3+1)%4:(i*2+1)%5]},f=j?[CSC[k]-.95+(j-1)%4*.63,55+floor((j-1)/4)*.62]:[CSC[k],54.2];cla.push({...fg(o,j?'':'man'),j,k,P:[...PSC[k],...(j?[[CSC[k]-1.45+(j%2?0:2.9),54.3]]:[]),f],t:k*2.2+(k===1?3.6:0)+j*.42})}
const ATA1=fg({c:'#5b6b7a',g:'#34435e',lu:1,v:'#e8e23a'},'av'),ATA2=fg({c:'#5b6b7a',g:'#34435e'}),SEDS=sedR({c:'#2e86ab',s:.8,pe:PELLE[1],h:CAP[2]}),VFS=[0,1].map(i=>fg({...VVF,lu:i})),PSE=[[1.6,52],[1.7,53.4],[4,53.8],[4.1,55]];
const finSC=cassa(['PROVA CONCLUSA:','CI SONO TUTTI'],2.8,.8,-1.9,8.9,51.2,0,'#0a8a43','#fff',S,1);finSC.visible=false;
function provaScuola(dt){const n=sel===Z[17],go=n&&Z[17].go>0;if(!go)scT=0;else if(calmo)scT=30;else if(PA.s!==1)scT+=dt;const t=scT,Y=3.74;
 for(const p of cla){const L=p.L||(p.L=lun(p.P)),d=L/1.15;let k=cl((t-1-p.t)/d);const r=cl((t-54-p.k*4.5-(p.j?(13-p.j)*.4:5.6))/d);if(r>0)k=1-r;
  if(p.k===1&&p.j===MANCA)k=r>0?1-r:cl((t-38.6)/d);const vis=go&&k>0;vo2(p,p.P,k,dt,p.j?PI:p.k===1&&t>25&&t<31?PI:0,Y,vis);if(p.f&&!(t>20&&t<50)){p.g.visible=vis;p.f.visible=false;if(vis&&k>=1)va(p,...[p.P[p.P.length-1]].map(a=>[a[0],Y,a[1]])[0],dt,0)}}
 /* personale della scuola: uno tiene aperta l'uscita e controlla per ultimo che le aule siano vuote, l'altro accompagna chi usa la carrozzina */
 vo2(ATA1,t<17?[[-2,52.2],[-3.4,52.9]]:t<22?[[-3.4,52.9],[-2,52.1]]:[[-2,52.1],[-3.4,53.4]],t<17?cl(t/1.6):t<22?cl((t-17)/1.6):cl((t-22)/2),dt,.7,Y,go&&!(t>18.6&&t<22));
 {const r=cl((t-60)/6),k=r>0?1-r:cl((t-11)/7);spinge(SEDS,ATA2,r>0?PSE.R||(PSE.R=PSE.slice().reverse()):PSE,r>0?r:k,dt,go&&(r>0?r<1:t>11),.55)}
 /* i Vigili del fuoco entrano a cercare chi manca e lo riportano alla sua classe */
 VFS.forEach((w,i)=>{const e=t>50?[[.1+i*.5,53.6],[2.4+i*.5,53.2],[4.4,52.6],[4.4,49.6]]:t<36?[[4.4,49.6],[4.4,53],[1.8+i*.5,53],[1.6,52]]:[[1.6,52],[.7+i*.6,53.3],[.1+i*.5,53.6]];vo2(w,e,t>50?cl((t-50.4-i*.4)/5.4):t<36?cl((t-28.5-i*.5)/5):cl((t-37.6-i*.7)/2.4),dt,.3,Y,go&&t>28.5&&!(t>34+i*.5&&t<37.6+i*.7)&&t<55.8+i*.4)});
 finSC.visible=go&&t>48;
 faseTesto('scuola',n,!go?'':t>53?'La prova è finita: si rientra una classe alla volta.':t>48?'Adesso ci sono tutti. Il responsabile dice che la prova è conclusa.':t>41?'Trovato! Era rimasto in un’altra aula. Torna subito dalla sua classe.':t>27?'Nella classe al centro manca un bambino. L’insegnante lo dice subito: lo cercano i Vigili del fuoco, non i compagni.':t>20?'Al punto di raccolta ogni insegnante fa l’appello.':t>10?'Chi usa la carrozzina esce con la persona incaricata di aiutare. Se è sicuro, il personale incaricato dal piano controlla che le aule siano vuote.':'Suona l’allarme: è una prova. Ogni classe segue la sua uscita, in fila e senza correre.')}

/* incendio in casa: i sanitari visitano le persone in zona sicura; la scala lavora con gli stabilizzatori appoggiati a terra */
const CASV=[0,1].map(i=>{const x=i?25.9:23.6,g=gr(x,H(x,55.5)+.01,55.5);nb(g,b=>persona(b,0,0,0,i?-1.9:1.9,{...MISE,lu:i,k:i?'gin':'man'}));g.visible=false;return g});
const STAB=gr(21.5,H(21.5,53.6)+.02,53.6);STAB.rotation.y=2.75;nb(STAB,b=>{for(const x of[-1.45,.45])for(const q of[-1,1]){b.box('#c9ced3',x,.3,q*.72,.12,.1,.5);b.box('#8b949c',x,.02,q*.95,.09,.34,.09);b.box('#33302c',x,0,q*.95,.26,.04,.26)}});STAB.visible=false;
function valutaCasa(k,v){CASV.forEach((g,j)=>g.visible=v&&k>=.5+j*.5);STAB.visible=v&&k>0}

/* ===== idrovora: arriva trainata dal fuoristrada, resta sulla strada asciutta, aspira l'acqua e la scarica in un tombino lontano dalla zona allagata ===== */
togliAlberi((x,z)=>dl(x,z,[[23.6,-1.5],[25.6,1.4]])<2);
const IDV=[PIAZID[0]+TRAINO,PIAZID[1]],IDY=H(...IDV)+.04,TOMB=[19.4,-4.9],soloMio=m=>{for(const k in PRES)PRES[k]=PRES[k].filter(o=>o!==m);m.visible=false;return m},qT=(x,z,d=.1)=>[x,max(H(x,z)+d,2.8),z];
const ASPIRA=soloMio(tubo([[IDV[0]+.3,IDY+1.3,IDV[1]],[IDV[0]+.42,IDY+1.62,IDV[1]+.02],[IDV[0]+.85,IDY+1.66,IDV[1]+.12],[IDV[0]+1.35,IDY+1.05,IDV[1]+.35],qT(23.6,-1.5,.12),qT(24.3,-.4,.12),qT(24.9,.5,.05),[25.4,2.6,1.2]],'#1b1c1f',.11)),
 MANDATA=soloMio(tubo([[IDV[0]+.68,IDY+.8,IDV[1]],[IDV[0]+.95,IDY+.7,IDV[1]-.3],[IDV[0]+.6,IDY+.08,IDV[1]-1.1],qT(20.8,-3.9,.07),qT(20,-4.5,.07),[TOMB[0]+.15,IDY+.1,TOMB[1]+.1]],'#2b6fd1',.085)),
 TOMBO=gr(TOMB[0],H(...TOMB)+.02,TOMB[1]);nb(TOMBO,b=>{b.box('#2b2f33',0,0,0,.8,.03,.8);for(let i=0;i<5;i++)b.box('#6b747b',-.3+i*.15,.03,0,.05,.02,.7)});TOMBO.visible=false;
const FONTE=getto([TOMB[0]+.12,IDY+.12,TOMB[1]+.1],[TOMB[0]-.3,IDY-.05,TOMB[1]-.1],.05,26,.12,.16),POMP=[[fg({...PCG,e:0},'gin'),[[19.6,-1],[21.4,-1.05]],2.6],[fg({...PCG,e:0,lu:1},'tel'),[[18,-3.5],[19.4,-3.6]],1.2]];
function idrovora(n,arr,k,y,dt){if(n&&arr&&sel.q>.5)PA.on=1;const f=n&&PA.id==='alluvione'&&PA.f&&PA.f[2],via=f&&(PA.s===1||PA.rientri[2]),lav=n&&arr&&!PA.z,t=calmo||!PA.id?9:PA.a;
 rm01.visible=n&&(arr||!!via&&f.g.visible)&&!(f&&PA.rientri[2]&&!f.g.visible);
 if(via){const r=f.g.rotation.y,x=f.g.position.x-cos(r)*TRAINO,z=f.g.position.z+sin(r)*TRAINO;rm01.position.set(x,H(x,z)+.04,z);rm01.rotation.y=r}else{rm01.position.set(IDV[0],IDY,IDV[1]);rm01.rotation.y=PI}
 POMP.forEach(([w,P,ry],i)=>{const p=cl((t-1-i*.5)/2)*(1-cl((PA.id==='alluvione'?PA.z:0)/2));vo2(w,P,calmo?1:p,dt,ry,(a,b)=>H(a,b)+.03,n&&arr&&t>1&&!(PA.z>2))});
 ASPIRA.visible=MANDATA.visible=lav&&t>3.4;TOMBO.visible=n;FONTE.o.visible=lav&&t>4.6;if(FONTE.o.visible)FONTE.step(dt,1);
 {const s=n?.001:1;if(TER.sc!==s){TER.sc=s;TER.forEach(o=>{o.g.scale.setScalar(s);o.w.g.scale.setScalar(s)})}}
 if(n&&arr&&k>=1&&dt>0&&regiaAutomatica())Object.assign(D,{x:22,y:5,z:-1.7,r:14*quanto(sel),t:GIR(D.t,-.75,1),p:1})}
