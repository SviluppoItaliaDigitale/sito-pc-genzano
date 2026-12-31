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
const fuori=(k,c,t,ct)=>p=>{nb(p,b=>{b.box(c,0,.3,0,2.1,.46,.94);b.box(c,-.3,.76,0,1.45,.42,.9);b.box('#26313e',-.3,.82,0,1.48,.26,.8);b.box('#26313e',-.3,.82,0,1.25,.26,.92);b.box('#f4f6f8',-.3,1.18,0,1.5,.05,.92);b.box('#1b1c1f',1.07,.26,0,.08,.16,.94);for(const q of[-1,1])b.box('#fff6cf',1.055,.5,q*.33,.04,.15,.18);ruote(b,[-.68,.68],.42,.26,[-1.08,1.1,.5])});const m=fianco('u'+k,1.9,.26,(g,w,h)=>testo(g,t,w/2,h/2,.19,ct,w*.94));pann(p,m,0,.56,.478);pann(p,m,0,.56,-.478,PI);blu(p,.1,1.24,0,.18,.7);return p};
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
bandiere(0,7,1.9,5.1,4.6);bandiere(-25,7,-35.7,1.9,3.6);bandiere(3.7,3.72,52.7,.75,4);
/* ---- strade: punti ogni metro e mezzo, uniti dove le strade si toccano ---- */
/* come VIE, ma i mezzi girano attorno alla piazza del terremoto invece di attraversarla */
const STRADE=[...VIE.map(P=>{const u=P[P.length-1];return u[0]===13&&u[1]===-2?[...P.slice(0,-2),[27.6,-1.8],[26.4,-2.4]]:P[0][0]===13&&P[0][1]===-3?P.slice(1):P}),...RACC];
const NODI=[],ARCHI=[];for(const P of STRADE){let a=-1;const met=(x,z)=>{if(hypot(x,z)>91)return a=-1;const n=NODI.push([x,z])-1;ARCHI.push([]);if(a>=0){ARCHI[a].push(n);ARCHI[n].push(a)}a=n},seg=(p,c,q)=>{const n=max(2,Math.ceil((hypot(c[0]-p[0],c[1]-p[1])+hypot(q[0]-c[0],q[1]-c[1]))/1.5));for(let i=1;i<=n;i++){const t=i/n,u=1-t;met(u*u*p[0]+2*u*t*c[0]+t*t*q[0],u*u*p[1]+2*u*t*c[1]+t*t*q[1])}};
 let p=P[0];met(p[0],p[1]);for(let i=1;i<P.length;i++){const n=P[i+1],e=n?[(P[i][0]+n[0])/2,(P[i][1]+n[1])/2]:P[i];n?seg(p,P[i],e):seg(p,[(p[0]+e[0])/2,(p[1]+e[1])/2],e);p=e}}
NODI.forEach((p,i)=>NODI.forEach((q,j)=>{if(j>i&&hypot(p[0]-q[0],p[1]-q[1])<2.3&&!ARCHI[i].includes(j)){ARCHI[i].push(j);ARCHI[j].push(i)}}));
/* Controllo conservativo delle due aree pericolose: ingombro mezzo, non solo il centro. */
const ostacoliSisma=[[11.6,-11,.25,3,3],[22.4,-10.6,-.25,3,3],[23.4,-5.8,-.5,2.6,2.6],[17,-11,0,5.2,3.6]];
const LARGA=.72;/* mezza larghezza del mezzo più grande, più un palmo */
/* zona della frana: tutti i punti in cui può fermarsi un masso, con il suo raggio */
const ZFRANA=[20,-37,32,-15.6];
const inRett=([a,b,r,w,d],x,z,m)=>{const u=(x-a)*cos(r)-(z-b)*sin(r),v=(x-a)*sin(r)+(z-b)*cos(r);return abs(u)<=w/2+m&&abs(v)<=d/2+m};
const liberoSoccorso=(id,x,z,m=1.5)=>{
 /* ovunque: mai dentro case e ostacoli, mai nel fiume o nel lago */
 const l=min(m,LARGA);if(INGOMBRI.some(e=>inRett(e,x,z,l))||!(id!=='alluvione'&&abs(x-29)<1.2&&z>-1&&z<19)&&dl(x,z,FIUME)<3.1+l&&min(HM(x-l,z),HM(x+l,z),HM(x,z-l),HM(x,z+l))<3.15||hypot((x+36)/1.15,z-10)<10.2+l||hypot(x+54.5,z+8)<4.4+l)return false;
 /* i mezzi incidentati sulla strada grande restano lì: i soccorsi arrivano da una parte o dall'altra, mai attraverso */if(id==='incidente'&&abs(x-13.1)<5.3+m&&abs(z-75.3)<2.4+m)return false;
 /* binari a raso a est del ponte: si passa solo dal passaggio a livello, dritti sulla rampa */if(x>38&&abs(x-XP)>.6&&(abs(z-9)<1.3+l||abs(x-XP)<1.2+l&&z>2.6&&z<15.2))return false;
 if(id==='112'&&abs(x-4.6)<2.7+l&&abs(z-41.5)<1.35+l)return false;
 if(id==='alluvione'&&((x-30.5)/(10.4+m))**2+((z-9)/(11+m))**2<=1)return false;
 if(id==='frana'&&x>ZFRANA[0]-m&&x<ZFRANA[2]+m&&z>ZFRANA[1]-m&&z<ZFRANA[3]+m)return false;
 return!(id==='terremoto'&&ostacoliSisma.some(e=>inRett(e,x,z,m)))
};
const trattoLibero=(id,a,b,m=1.5)=>{const n=max(1,Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/.35));for(let i=0;i<=n;i++)if(!liberoSoccorso(id,mix(a[0],b[0],i/n),mix(a[1],b[1],i/n),m))return false;return true};
const vicino=(x,z,id='',marg=1.5)=>{let m=1e9,n=-1;NODI.forEach((p,i)=>{const d=hypot(p[0]-x,p[1]-z);if(d<m&&trattoLibero(id,[x,z],p,marg)){m=d;n=i}});return n};
const rete=(a,id='',marg=1.5)=>{const s=vicino(...a,id,marg);if(s<0)return null;const D1=NODI.map(()=>1e9),da=[],ap=new Set([s]);D1[s]=0;while(ap.size){let u=-1;for(const i of ap)if(u<0||D1[i]<D1[u])u=i;ap.delete(u);for(const v of ARCHI[u]){if(!trattoLibero(id,NODI[u],NODI[v],marg))continue;const d=D1[u]+hypot(NODI[u][0]-NODI[v][0],NODI[u][1]-NODI[v][1]);if(d<D1[v]){D1[v]=d;da[v]=u;ap.add(v)}}}return{D1,da,via:f=>{const P=[];for(let i=f;i!==undefined;i=da[i])P.unshift(NODI[i]);return P}}};
const strada2=(a,b,id='',marg=1.5)=>{const N=rete(a,id,marg);if(!N)return null;let f=-1,m=1e9;NODI.forEach((p,i)=>{const d=hypot(b[0]-p[0],b[1]-p[1]);if(N.D1[i]<1e9&&d<m&&trattoLibero(id,p,b,marg)){m=d;f=i}});return f<0||m>10?null:[a,...N.via(f),b]};
/* ---- arrivo e ripartenza senza scatti: l'ultimo pezzo di strada porta già il mezzo nella direzione in cui si ferma; per tornare fa una curva larga o esce in retromarcia ---- */
const MEZZOL=.62,ang=(a,b)=>{const d=hypot(...a)*hypot(...b);return d<1e-6?0:Math.acos(cl((a[0]*b[0]+a[1]*b[1])/d,-1,1))},dirR=r=>[cos(r),-sin(r)],men=(a,b)=>[a[0]-b[0],a[1]-b[1]],liberi=(id,P)=>P.every((p,i)=>!i||trattoLibero(id,P[i-1],p,MEZZOL));
/* accosto: [strada, direzione] fra tutti i modi di lasciare la strada, quello con le svolte più dolci. fissa: la direzione non si può cambiare */
const accosto=(N,S,r0,id,fissa)=>{let best=null;NODI.forEach((p,f)=>{const u=N.da[f];if(!(N.D1[f]<1e9)||u===undefined)return;const l=hypot(S[0]-p[0],S[1]-p[1]);if(l>13||l<.9)return;const t=men(p,NODI[u]);
 for(const[j,r]of(fissa?[r0]:[r0,r0+PI,Math.atan2(-(S[1]-p[1]),S[0]-p[0])]).entries()){const d=dirR(r);for(const L of[1.2,2,3,4.2]){const Q=[S[0]-d[0]*L,S[1]-d[1]*L],v=men(Q,p),lv=hypot(...v);if(lv>.05&&lv<1)continue;const a1=lv<.06?ang(t,d):ang(t,v),a2=lv<.06?0:ang(v,d);if(a1>1.25||a2>1.25)continue;const c=N.D1[f]*.25+lv+L+(a1*a1+a2*a2)*5+[0,.6,9][j]+(L<2?1:0);if(best&&c>=best.c)continue;const P=lv<.06?[p,S]:[p,Q,S];if(!liberi(id,P))continue;best={c,f,P,r}}}});return best};
/* ritorno: R = strada dell'andata rovesciata, ma dal posto fermo con il muso verso r */
const ripartenza=(id,P,r,soloRetro)=>{const S=P[P.length-1],R=P.slice().reverse(),d=dirR(r),n=[-d[1],d[0]];let best=null;const prova=(A,h,c0,retro=0)=>{const e=A[A.length-1];for(let j=1;j<min(R.length-1,14);j++){const v=men(R[j],e),lv=hypot(...v);if(lv<.8)continue;const a1=ang(h,v),a2=ang(v,men(R[j+1],R[j]));if(a1>1.25||a2>1.25)continue;const c=c0+lv*.6+(a1*a1+a2*a2)*4;if(best&&c>=best.c||!liberi(id,[...A,R[j]]))continue;best={c,P:[...A,...R.slice(j)],retro}}};
 if(!soloRetro)for(const l of[0,.8,1.6,2.6,4])prova([S,[S[0]+d[0]*(l+.4),S[1]+d[1]*(l+.4)]],d,l);
 if(!soloRetro)for(const l of[.3,1,2,3.2])for(const g of[1.05,1.35,1.8,2.4])for(const q of[-1,1]){const A=[S];for(let k=0;k<=8;k++){const a=k/8*PI;A.push([S[0]+d[0]*(l+g*sin(a))+n[0]*q*g*(1-cos(a)),S[1]+d[1]*(l+g*sin(a))+n[1]*q*g*(1-cos(a))])}prova(A,[-d[0],-d[1]],l+g*2+2)}
 if(soloRetro){/* manovra scritta a mano: indietro fino allo slargo, poi avanti */const I=soloRetro.indietro||[],V=soloRetro.avanti||[],A=[S,...I,...V],n=A.length;prova(A,V.length?men(A[n-1],A[n-2]):men(A[n-2],A[n-1]),0,I.length);return best}
 /* retromarcia: indietro dritto o in curva, poi avanti */
 for(const l of[2,3,4.2,5.5])for(const q of[-1,0,1])for(const g of q?[1.4,2,2.8]:[0]){const A=[S];if(!q)A.push([S[0]-d[0]*l,S[1]-d[1]*l]);else for(let k=0;k<=5;k++){const a=k/5*PI/2;A.push([S[0]-d[0]*((l-2)+g*sin(a))+n[0]*q*g*(1-cos(a)),S[1]-d[1]*((l-2)+g*sin(a))+n[1]*q*g*(1-cos(a))])}const h=q?[-n[0]*q,-n[1]*q]:d;prova(A,h,l+g*2+7,A.length-1)}
 return best};
const lun=P=>P.slice(1).reduce((s,p,i)=>s+hypot(p[0]-P[i][0],p[1]-P[i][1]),0);
/* in curva si rallenta: un tratto di strada «costa» di più quanto più la strada gira. corsaK trasforma la parte di viaggio già fatta (0-1) nel punto della strada */
const corsa=P=>P.corsa||(P.corsa=(()=>{const L=P.L||(P.L=lun(P)),n=max(2,Math.ceil(L/.5)),w=[],C=[0];for(let i=0;i<=n;i++){const q=u=>lungo(P,cl(i/n+u/L)),a=q(-1.4),b=q(0),c=q(1.4),t=i&&i<n?ang([b[0]-a[0],b[1]-a[1]],[c[0]-b[0],c[1]-b[1]]):0;const m=P.rl?i/n*L-P.rl:9;/* in retromarcia piano, con una sosta prima di ripartire in avanti */w.push((1+min(2.6,max(0,t/1.4*6.5-.8)))*(m<0?2.6:1)*(abs(m)<.8?4:1))}for(let i=0;i<n;i++){let m=0,g=0;for(let j=-4;j<=4;j++){const v=w[i+j];if(v){m+=v;g++}}C.push(C[i]+m/g*L/n)}return{C,n,L:C[n]}})());
const corsaK=(P,k)=>{const{C,n,L}=corsa(P),d=cl(k)*L;if(d>=L)return 1;let a=0,b=n;while(b-a>1){const m=(a+b)>>1;C[m]<=d?a=m:b=m}return(a+(d-C[a])/max(1e-6,C[b]-C[a]))/n};
/* un mezzo lungo una strada: guarda sempre avanti; ry = come si ferma */
const guida2=(g,P,k,y,dt,ry,L=P.L||(P.L=lun(P)),inv=0)=>{const cu=P.rl?P.rl/L:-1,[x,z]=lungo(P,k),a=lungo(P,max(k>cu?cu:0,0,k-.8/L)),b=lungo(P,min(1,k<=cu?cu:1,k+.8/L)),dx=b[0]-a[0],dz=b[1]-a[1];let r=hypot(dx,dz)>.01?Math.atan2(-dz,dx):g.rotation.y;if(inv)r+=PI;if(ry!==undefined&&k>=1)r=ry;if(dt>0&&k>0){const q=GIR(0,r-g.rotation.y,1);r=g.rotation.y+cl(q*min(1,dt*9),-dt*5.2,dt*5.2)}if(y===undefined||abs(y-HM(x,z))<.5)return[x,appoggia(g,x,z,r),z];g.position.set(x,y,z);g.rotation.set(0,r,0);return[x,y,z]};
/* ---- le dieci sedi del soccorso ---- */
const SEDI=[['cc','CARABINIERI',-69,39.2,'#ead9b4','#1a2340'],['ps','POLIZIA DI STATO',-65,39.2,'#dfe6ef','#24569c'],['pl','POLIZIA LOCALE',-61,39.2,'#f3efe6','#1c3f7a'],['gdf','GUARDIA DI FINANZA',-57,39.2,'#e6e2d4','#4d5861'],['ei','ESERCITO',-53,39.2,'#d8d5bd','#4c5539'],['vvf','VIGILI DEL FUOCO',-69,47,'#e9c1a6','#c4242b'],['mis','MISERICORDIA DI ARICCIA',-65,47,'#f4f6f8','#003f85'],['cri','CROCE ROSSA',-61,47,'#fbfbfb','#d3202a'],['sa','SOCCORSO ALPINO',-57,47,'#eee3cf','#c8202a'],['ingv','INGV',-53,47,'#e4ebf3','#1f5fbf']];
const BASE={pc:[-21.6,-36.4,0],jeep:[-21.4,-34.6,0],acqua:[-20.8,-36.9,0]},UFF=[];
SEDI.forEach(([k,t,x,z,m,c],i)=>{const y=3.72;nb(S,b=>{edificio(b,x,y,z,0,3.3,2.8,2,{m,p:'#5b646d',t:'#a3492f',piatto:i%3===1});if(k==='vvf'||k==='mis'||k==='cri'){b.box(k==='vvf'?'#c4242b':'#dfe3e8',x+.62,y,z+1.42,1.5,1.4,.1);for(let j=1;j<4;j++)b.box('#8b949c',x+.62,y+j*.34,z+1.475,1.5,.03,.02)}});cassa(t,3.1,.34,x,y+1.62,z+1.53,0,c);bandiere(x,y+3.1,z+1.32,1.35,1.5,0,1);/* i mezzi stanno davanti alla sede con il muso verso la corsia: escono dritti, senza sfiorare quelli accanto */const lun1=k==='ei';BASE[k]=[x+.3,z+(lun1?2.75:k==='vvf'?3.25:2.9),0];
 const g=gr(BASE[k][0],y,BASE[k][1]);g.rotation.y=lun1?0:-PI/2;MEZZI[k](g);UFF.push({k,g,x,z,w:viv(b=>persona(b,0,0,0,0,{...DIV[k],div:0,k:'cam'})),w2:viv(b=>persona(b,0,0,0,0,{...DIV[k],div:0,k:'cam',lu:i%2}))})});
/* ---- partenze: chi va dove. prima = l'azione del luogo comincia quando i mezzi arrivano ---- */
const SPED={alluvione:{m:[['vvf',11.5,-6,PI/2,'tel'],['pl',27.8,-4.8,0,'av'],['jeep',15.9,-2.2,PI,,,[[12.3,1.6],[12.8,-.6],[13.4,-2.8],[14.4,-4.9],[16,-6.1],[18,-6.25],[19.6,-6.1],[20.7,-5.2],[20.9,-4],[20.3,-2.8],[19.2,-2.25],[17.8,-2.2]]]]},frana:{m:[['vvf',18.1,-18.6,0,'ind'],['pc',14.5,-18.68,0,'tel',,,{indietro:[[11.4,-18.9],[9.9,-18.98],[8.9,-19.25],[8.2,-19.85],[7.65,-21.25]]}]]},terremoto:{m:[['vvf',8.2,-7.8,PI/2,'tel'],['mis',13.05,-2.5,0,'man',2.6],['ingv',22.8,-2.6,2.8],['cc',7.3,-3.95,0,'av']]},incendio:{m:[['vvf',-21.4,-13.4,-.25],['jeep',-22.6,-9.2,-.39,,4],['pc',-17.6,-5.6,2.2,,9],['cc',-22.9,-1.4,1.6,'tel']]},neve:{prima:1,m:[['ps',9.4,-21.4,2.6,'av']]},112:{prima:1,m:[['pl',9.3,40.35,PI,'av'],['cc',-.1,34.3,-PI/2,'tel']]},attesa:{m:[['cri',30.2,37.4,PI/2,'man'],['jeep',29.8,40.4,2.7,'ind']]},coc:{m:[['jeep',-4.6,9.5,PI,'av',,[[-.95,11.4],[-.95,10.3],[-1.7,9.6],[-2.8,9.5]]],['mis',5,7.15,.36,'man',,[[.2,9.95],[1.6,9.2],[3.1,7.85]]],['cc',9,6.55,.42,'tel',,[[.2,9.95],[3,9.2],[5.6,8.15],[7.3,7.3]]],['pl',-4.6,8.05,PI,'av',,[[-.8,11.3],[-.6,9.9],[-1.3,8.6],[-2.6,8.05]]]]},ricovero:{prima:1,m:[['pc',-7.95,39.65,PI/2,,,[[-9.6,43.3],[-8.7,42.9],[-8.15,42.1],[-7.97,41.2]]],['ei',-29.2,45.6,0,'por'],['cri',-18.6,45.9,0,'man']]},calore:{m:[['mis',-42.2,29.4,PI-.2,,,,1]]},siccita:{m:[['acqua',-51.6,-.2,PI/2,,,[[-52.7,4.6],[-52,3]]]]},'incendio-casa':{m:[['vvf',21.5,53.6,2.75,,,[[22.6,44],[22.7,47],[22.9,50.3],[22.6,52.6]]],['mis',15.4,45.2,0,'man',2.6,,{avanti:[[16.5,45.1],[17,44.4],[16.8,43.4]]}],['ps',19.6,44.4,.2,'av']]},gas:{prima:1,m:[['vvf',46.8,14.6,1.6,'tel',,,{indietro:[[46.7,16],[46.2,17.2],[45.2,18]]}]]},blackout:{m:[['vvf',48.6,43.6,PI/2,,,[[35,43.9],[37.6,45],[44,45],[47.2,44.9]]]]},scuola:{prima:1,m:[['vvf',2.6,46.1,.1,'ind'],['pl',-2.4,44.9,.1,'av',2.6],['jeep',-6.7,46.5,0,'ind'],['mis',7.1,44.4,0,'man',3],['cc',-15.4,46,0,'tel'],['ps',10.3,44.3,0,'av']]},sostanze:{m:[['vvf',48.75,-15.9,PI/2],['cc',48.3,-24.8,.55,'av'],['mis',50.4,-7.4,-1.1]]},animali:{prima:1,m:[['jeep',-31.5,39.65,-.2]]},defibrillatore:{m:[['mis',-15.6,46.2,PI,,,[[-13.6,43.6],[-12.1,43.9],[-11.2,44.8],[-11.4,45.7],[-12.6,46.2]]]]},dispersi:{prima:1,m:[['sa',-41.6,-28.4,PI,,,,{indietro:[[-40.2,-28.5],[-38.1,-29.9],[-36.2,-30.7],[-34.4,-30.4],[-33.2,-29.2],[-32.7,-27.6]],avanti:[[-32.8,-29.6],[-32.2,-31.3],[-30.8,-32.4],[-29.4,-33]]}],['vvf',-40.3,-30.9,PI,'tel',,,{indietro:[[-38.3,-30.9],[-36.2,-30.9],[-34.4,-30.4],[-33.2,-29.2],[-32.7,-27.6]],avanti:[[-32.8,-29.6],[-32.2,-31.3],[-30.8,-32.4],[-29.4,-33]]}],['cc',-37.4,-29.8,PI,'av',2.8,,{indietro:[[-36,-29.9],[-34.6,-29.9],[-33.4,-29.1],[-32.9,-27.6]],avanti:[[-32.8,-29.6],[-32.2,-31.3],[-30.8,-32.4],[-29.4,-33]]}],['jeep',-34.8,-28.4,PI,,,,{indietro:[[-33.6,-28.4],[-32.6,-27.9],[-32.1,-26.8]],avanti:[[-32.2,-28.6],[-31.9,-31],[-30.6,-32.4],[-29.4,-33]]}]]},
 elicottero:{m:[['sa',-26.6,-58.6,2.4,'tel'],['mis',-33.5,-59.1,1.2],['gdf',-24.6,-56.2,1.2,'ind']]},ospedale:{m:[['vvf',66.6,-1.3,0,,,[[63.4,-7.2],[62.3,-4.4],[62.4,-2.3],[64,-1.35]]],['cc',61.1,-6.7,1.5,'av'],['pc',60.4,-2.3,PI,'ind',1.5,[[63.4,-7.2],[62.9,-4],[62,-2.4]]]]},incidente:{m:[['vvf',5.6,75.9,0,,,,{indietro:[[3.6,75.9],[1.8,75.85],[.6,75.65],[-.2,75.2],[-.45,74.6]],avanti:[[-.6,75.5],[-1.2,76.1],[-2.2,76.1]]}],['mis',1.54,74.07,0],['ps',21.8,76.8,PI],['cri',-1.75,73.6,0,,,,{avanti:[[-.6,73.7],[.5,74.2],[1,75.1],[.6,76],[-.4,76.4],[-1.8,76]]}],['pc',24.2,71.6,PI,'ind'],['pl',28.2,71.4,PI,,,,{avanti:[[27.6,71.4],[26.9,71.2],[26.2,70.7],[25.75,70],[25.55,69.2],[25.5,68.2]]}]]},ordigno:{m:[['cc',-68.4,14.2,2.8,'av'],['pl',-68.6,20.6,0,'ind'],['ei',-77.4,14.2,0],['jeep',-70.8,17.6,0]]},grotta:{m:[['sa',55.2,-45.7,.3],['mis',51.9,-43.2,.3],['cc',48,-39.7,1,'tel']]},treno:{m:[['vvf',46.1,16.8,PI/2],['ps',44.3,14.4,PI,'av']]}};
/* squadre già in scena, nascoste finché i mezzi non arrivano */
for(const id in SQD){const o=SQD[id].mesh(S);(PRES[id]||(PRES[id]=[])).push(o)}
/* niente alberi dove si fermano i mezzi */
/* togliAlberi: gli alberi che coprirebbero una scena spariscono, senza spostare gli altri */
const togliAlberi=via=>{for(const k in AL){const a=AL[k];let c=0;a.l.forEach(([x,,z],i)=>{if(via(x,z)){OB.position.set(0,-90,0);OB.scale.setScalar(.001);OB.updateMatrix();a.m.setMatrixAt(i,OB.matrix);c=1}});if(c)a.m.instanceMatrix.needsUpdate=true}};
togliAlberi((x,z)=>Object.values(SPED).some(e=>e.m.some(m=>hypot(m[1]-x,m[2]-z)<2.4))||RACC.some(v=>dl(x,z,v)<1.9)||hypot(x-9.5,z-60.6)<5.6||hypot(x+12.6,z-50)<4.4||hypot(x+38.4,z-31.6)<3.8);
MEZZI.sa(valFuo);
const FERM=[];{const m={};for(const id in SPED)SPED[id].m.forEach(a=>{/* anche se la posizione cade vicino a un altro luogo, il mezzo fermo appartiene a questo */const dd=(o,m)=>hypot(o.position.x-m[1],o.position.z-m[2]),f=FISSI.find(o=>dd(o,a)<1.6&&SPED[id].m.every(m=>dd(o,m)>=dd(o,a)));if(f){for(const k in PRES)if(k!==id)PRES[k]=PRES[k].filter(o=>o!==f);const L=PRES[id]||(PRES[id]=[]);if(!L.includes(f))L.push(f)}a.fisso=f});void m}
/* Le squadre specialistiche modellate direttamente nella scena non sono duplicate.
   Per gli altri equipaggi indichiamo tragitti pedonali e due postazioni di lavoro,
   sempre fuori dalle aree pericolose; chi guida resta disponibile al mezzo. */
const COMPITI={
 alluvione:{vvf:[[16.4,-7],[18,-6.6]],pl:[[26.1,-6.8],[29.1,-6.7]]},
 frana:{vvf:[[18.9,-16.9],[18,-16.6]],pc:[[17.2,-13.7],[15.8,-13.8]]},
 terremoto:{vvf:[[6.5,-6.3],[7.2,-4.8]],mis:[[14.4,-.7],[15.4,.4]],cc:[[6.3,-4.7],[6.1,-2.7]]},
 incendio:{cc:[[-18.4,-1.7],[-18.3,.5]]},
 neve:{ps:[[12.5,-19.7],[13.3,-22]]},
 '112':{pl:[[9.9,39.6],[10.8,43.9]],cc:[[.7,35.6],[.6,36.9]]},
 attesa:{cri:[[27.8,35.6],[26.8,34.2]],jeep:[[27.1,38],[26.5,36.8]]},
 coc:{jeep:[[[-3,10.6],[-1.7,10.2]],[[-6.2,9.6],[-6.4,7.4],[-2.2,3.6]]],mis:[[[3.6,6.6],[2.2,3.6]],[[3.4,6.2],[3.2,2.6]]],cc:[[[7.2,7.6],[4,9.9]],[[6.6,7.4],[3.6,8.6]]],pl:[[[-3.2,7.1],[-1.8,3.2]],[[-6.3,7.2],[-3.6,6.2]]]},
 ricovero:{pc:[[-13.2,40.5],[-12.6,42.1]],ei:[[-24.7,44.1],[-24,45]],cri:[[-20.7,45.4],[-19.8,46.6]]},
 'incendio-casa':{ps:[[18,43],[21.1,43.4]],mis:[[16.9,46.5],[14,46.45]]},
 gas:{vvf:[[45.6,12.5],[46.9,11.8]]},
 scuola:{vvf:[[4.8,46.7],[4.9,48.3]],pl:[[-3.4,43.2],[-.8,43.3]],jeep:[[-7.6,47.6],[-8.5,49.1]],mis:[[7,46.9],[7.2,48.7]],cc:[[-16.8,47.2],[-14,47.3]],ps:[[11.9,43.8],[12.3,45.6]]},
 sostanze:{cc:[[49.9,-25.8],[47,-23.4]],mis:[[51.7,-9.2],[52.3,-8]]},
 dispersi:{vvf:[[-38.8,-32.2],[-39.5,-33.5]],cc:[[-37.9,-27.7],[-36.6,-27.5]]},
 elicottero:{gdf:[[-23.2,-54.4],[-23.5,-53.1]]},
 ospedale:{cc:[[61.6,-5.7],[61.5,-3.6]],pc:[[61,-.6],[62.2,-.4]]},
 incidente:{pc:[[24.8,70],[26.2,70.3]]},
 ordigno:{cc:[[-67.6,12.3],[-66.9,13]],pl:[[-66.6,18.9],[-69.6,19.2]]},
 grotta:{cc:[[46.4,-39],[46.6,-40.7]]},
 treno:{ps:[[43.1,12.4],[44.7,12.5]]}
};
/* Avvia discesa su lato libero del mezzo e cammino fino alla postazione. */
const sentieroSquadra=(id,a,j)=>{const r=a[3],u=j?-.83:.83,q=(l,w)=>[a[1]+cos(r)*l+sin(r)*w,a[2]-sin(r)*l+cos(r)*w],loc=p=>[cos(r)*(p[0]-a[1])-sin(r)*(p[1]-a[2]),sin(r)*(p[0]-a[1])+cos(r)*(p[1]-a[2])],
 /* mai attraverso il proprio mezzo */fuori=(a,b)=>{const p=loc(a),s=loc(b);for(let i=0;i<=24;i++)if(abs(mix(p[0],s[0],i/24))<1.8&&abs(mix(p[1],s[1],i/24))<.85)return false;return true},va2=P=>P.every((p,i)=>!i||trattoLibero(id,P[i-1],p,.4)&&fuori(P[i-1],p));
 const c=COMPITI[id]&&COMPITI[id][a[0]],dest=c&&c[j],l=dest?loc(dest):[0,1],lati=l[1]<0?[-1,1]:[1,-1];
 /* scende dal lato della postazione; se il mezzo è in mezzo gli gira intorno, davanti o dietro */
 if(dest)for(const s of lati)for(const P of[[q(u,s*1.5),dest],[q(u,s*1.5),q(l[0]<0?-2.3:2.3,s*1.5),dest],[q(u,s*1.5),q(l[0]<0?2.3:-2.3,s*1.5),dest]])if(va2(P))return P;
 for(const s of lati)if(va2([q(u,s*1.5),q(u,s*2.25)]))return[q(u,s*1.5),q(u,s*2.25)];
 for(const s of lati)if(va2([q(u,s*1.2),q(u,s*1.4)]))return[q(u,s*1.2),q(u,s*1.4)];
 return[q(u,1.5),q(u,2.25)]};
/* strada di un mezzo dalla sede al posto dove si ferma. Ogni tratto, compresa l'uscita dalla sede e l'ultimo pezzo, passa dallo stesso controllo degli ingombri: se non è libero il mezzo non parte e la prova lo segnala */
const uscita=k=>{const b=BASE[k];return k==='ei'?[[b[0],b[1]],[b[0]+1.1,b[1]+.1],[b[0]+2.4,b[1]+.9]]:b[1]>40?[[b[0],b[1]],[b[0]+.15,b[1]+.8],[b[0]+.8,b[1]<44?43.75:51.95],[b[0]+2.4,b[1]<44?43.95:52.15]]:[[b[0],b[1]]]};
const STR={},stradaDi=(id,a)=>{const K=id+SPED[id].m.indexOf(a);if(K in STR)return STR[K];
 /* settimo campo di SPED: ultimi punti obbligati, per entrare in un parcheggio o da un varco; ottavo: direzione da non cambiare */const b=BASE[a[0]],giro6=a[6],marg=['vvf','mis','pc','ei','acqua'].includes(a[0])?2:1.6,S1=[a[1],a[2]];
 /* dalle sedi si esce dritti sulla corsia davanti, poi sulla strada: nessun mezzo taglia fra le case */
 const via=uscita(a[0]),u=via[via.length-1];let P=null;
 if(giro6){for(const m of[marg,1.1,.75])P=P||strada2(u,giro6[0],id,m);if(P)P=[...P,...giro6.slice(1),S1]}
 else for(const m of[marg,1.1,.75]){const N=rete(u,id,m);if(!N)continue;const q=accosto(N,S1,a[3],id,a[7]===1);if(q){P=[u,...N.via(q.f),...q.P.slice(1)];a[3]=q.r;break}}
 if(P)P.unshift(...via.slice(0,-1));
 /* Se la rete non permette un tragitto sicuro, il veicolo resta alla sede: mai attraversare il pericolo. */
 if(!P||!liberi(id,P.slice(via.length-1)))return STR[K]=null;
 const g=ripartenza(id,P,a[3],a[7]&&a[7]!==1&&a[7]);P.R=g?g.P:null;if(g&&g.retro)g.P.rl=lun(g.P.slice(0,g.retro+1));if(P.R&&b[1]>40)P.R[P.R.length-1]=[b[0],b[1]+.35];P.retro=g?g.retro:0;if(a.fisso)appoggia(a.fisso,a[1],a[2],a[3]);return STR[K]=P};
const FL={},flotta=(id,i,a)=>FL[id+i]||(FL[id+i]=(()=>{
 const g=gr(0,-60,0);g.name=id+' '+a[0];MEZZI[a[0]](g);/* prima la strada: fissa anche dove guarda il mezzo quando si ferma */const P=stradaDi(id,a);
 const e=a[4]?[0,1].map(j=>{const o={...DIV[a[0]],div:0,pe:PELLE[(i+j)%4],h:CAP[(i*2+j)%5],lu:j&&i%2},w=viv(b=>persona(b,0,0,0,0,{...o,k:'cam'})),k=j?(['pl','cc','ps','gdf'].includes(a[0])?'av':'tel'):a[4];w.f=gr(0,-60,0);nb(w.f,b=>persona(b,0,0,0,0,{...o,k}));w.g.name=w.f.name='squadra '+a[0];w.porta=sentieroSquadra(id,a,j);w.Lp=lun(w.porta);return w}):[];
 return{g,e,R:P&&P.R,retro:P&&P.retro,P:P||[BASE[a[0]].slice(0,2),BASE[a[0]].slice(0,2)],L:P?max(.01,lun(P)):.01,LC:P?corsa(P).L:.01,mancante:!P}
})());
/* attesa prima della partenza: i mezzi escono uno alla volta; il sesto campo di SPED è il ritardo di chi viene chiamato dopo */
/* negli ultimi metri si rallenta fino a fermarsi */
const FREN=6,frena=(d,L)=>{const f=min(FREN,L*.4),a=max(0,d);if(a<=L-f)return a;const e=min(2,(a-L+f)/f);return e>=2?L:L-f+f*(1-(1-e/2)**2)};
const attesaM=(id,i)=>1.1+i*.7+(SPED[id].m[i][5]||0);
const PA={id:0,s:0,t:0,a:0,z:0};/* s: 0 niente, 1 in viaggio, 2 arrivati */
/* soccorsi sul posto: mezzi arrivati, oppure nessuna partenza in corso (visita guidata, gioco, «riduci movimento»: i mezzi sono già fermi in scena) */
const arrivo=()=>PA.s===2&&!PA.lat||calmo||!PA.id;/* lat: la zona chiama di nuovo mentre i mezzi rientrano. Prima tornano tutti alla sede, poi ripartono */
const mostraPres=(id,v)=>{for(const o of PRES[id]||[])o.visible=v};
/* con un luogo aperto si vedono solo i soccorritori di quel luogo: gli altri mezzi non stanno sulla strada di chi arriva */
const presenze=z=>{for(const id in PRES)if(!PA.id||id!==PA.id)mostraPres(id,!z||z.id===id)};
/* il mezzo partito non resta anche davanti alla sede */
const fuoriSede=k=>!!sel&&sel.id==='112'&&(k==='mis'&&amb.visible||k==='vvf'&&vf.visible)||!!PA.id&&PA.s>0&&SPED[PA.id].m.some((a,i)=>a[0]===k&&PA.f&&!PA.f[i].mancante&&!(PA.rientri[i]&&PA.rientri[i].fine));
/* in colonna: chi segue aspetta se davanti, a meno di quattro metri e mezzo, c'è un altro mezzo in movimento */
/* rettangoli in pianta: due mezzi si toccherebbero? */
const LUNM_=k=>(LUNM[k]||1)+.1,LUNM={vvf:1.75,pc:1.75,acqua:1.75,ei:1.75,mis:1.35,cri:1.35,ingv:1.35,jeep:1.15,sa:1.15},toccano=(a,b)=>{const n=[[cos(a[2]),-sin(a[2])],[cos(b[2]),-sin(b[2])]],d=[b[0]-a[0],b[1]-a[1]];return[n[0],[-n[0][1],n[0][0]],n[1],[-n[1][1],n[1][0]]].every(q=>{const e=(m,k)=>m[3]*abs(k[0]*q[0]+k[1]*q[1])+.68*abs(-k[1]*q[0]+k[0]*q[1]);return e(a,n[0])+e(b,n[1])>abs(d[0]*q[0]+d[1]*q[1])})};
const davanti=(P,k,L,l,avanti)=>avanti.map(d=>{const q=min(1,k+d/L),p=lungo(P,q),a=lungo(P,max(0,q-.8/L)),b=lungo(P,min(1,q+.8/L));return[p[0],p[1],Math.atan2(a[1]-b[1],b[0]-a[0]),l]});
const incrocia=(i,P,k,L)=>{const m=SPED[PA.id].m,io=davanti(P,k,L,LUNM[m[i][0]]||1,[.5,1.3,2.2]);return PA.f.some((f,j)=>{if(j===i||f.mancante||!f.g.visible||!f.va)return false;const l=LUNM[m[j][0]]||1,q=f.g.position,suo=[q.x,q.z,f.g.rotation.y,l],mio=PA.f[i].g;/* chi è già dietro di me non mi ferma */if((q.x-mio.position.x)*cos(mio.rotation.y)-(q.z-mio.position.z)*sin(mio.rotation.y)<.2)return false;if(!io.some(a=>toccano(a,suo)))return false;/* chi aspetta l'altro? se si aspettano a vicenda passa il primo della lista */const ri=PA.rientri[j],Pj=PA.s===1?f.P:ri&&ri.P,kj=PA.s===1?PA.K[j]:ri&&ri.k||0;if(!Pj)return true;const p=PA.f[i].g.position,me=[p.x,p.z,PA.f[i].g.rotation.y,LUNM[m[i][0]]||1],anche=davanti(Pj,kj,lun(Pj),l,[.5,1.3,2.2]).some(a=>toccano(a,me));return!anche||j<i})};
const ostruito=(i,x,z,r,F)=>sbarre>.05&&abs(x-XP)<1.6&&abs(z-9)>3.2&&abs(z-9)<6.4&&(z-9)*-sin(r)<0||F.some((f,j)=>{if(j===i||f.mancante||!f.g.visible||!f.va)return false;const p=f.g.position,dx=p.x-x,dz=p.z-z,d=hypot(dx,dz),av=dx*cos(r)-dz*sin(r);if(d>4.4||abs(dx*sin(r)+dz*cos(r))>1.7)return false;/* chi arriva di lato lo guarda incrocia() */const q=-dx*cos(f.g.rotation.y)+dz*sin(f.g.rotation.y);return av>.2&&(q<=.2||j<i)});
/* chi gira o avvicina la scena a mano tiene l'inquadratura: la regia la riprende solo con un altro luogo, un'altra azione o un compito scelto */
const regiaLibera=()=>!manuale&&!dita.size,regiaAutomatica=()=>!calmo&&!pausa&&regiaLibera()&&!partita&&!giro&&!cameraRuoliAttiva();
function chiudiPA(){if(PA.id){mostraPres(PA.id,true);SPED[PA.id].m.forEach((a,i)=>{const f=FL[PA.id+i];if(f){f.g.visible=false;f.e.forEach(w=>w.g.visible=w.f.visible=false)}})}PA.id=0;PA.s=0;const v=$('viag');if(v)v.hidden=true}
function preparaPA(z){chiudiPA();if(!SPED[z.id]||calmo||partita||!SPED[z.id].m||giro)return false;PA.id=z.id;PA.s=PA.on=PA.z=PA.lat=0;mostraPres(z.id,false);return true}
function parti(dopo,tornati){const id=PA.id;if(!id||PA.s)return;PA.lat=0;const fermi=[];const L=SPED[id].m.map((a,i)=>{const f=flotta(id,i,a);/* chi non era rientrato resta dov'è */if(tornati&&!tornati[i]){fermi[i]=1;return f}f.posa=0;if(a.fisso)a.fisso.visible=false;f.rit=0;f.va=0;f.g.visible=!f.mancante;guida2(f.g,f.P,0,undefined,0);f.e.forEach(w=>w.g.visible=w.f.visible=false);return f});PA.f=L;PA.s=1;PA.t=0;PA.dopo=dopo;/* tragitto di circa 10-12 secondi: sui percorsi lunghi i mezzi vanno più veloci */PA.v=max(8.5,max(.01,...L.filter(f=>!f.mancante).map(f=>f.LC))/11.5);PA.K=L.map((f,i)=>f.mancante?1:0);PA.fermi=fermi;PA.dur=max(12,...L.map((f,i)=>(f.LC+FREN)/PA.v+attesaM(id,i)));PA.a=PA.z=0;PA.rientri={};
 const v=$('viag');if(v){v.hidden=false;const nomi=[...new Set(SPED[id].m.filter((a,i)=>!L[i].mancante).map(a=>NOMI[a[0]]))];v.firstChild.textContent=nomi.length?'Partono: '+nomi.join(', ')+'.':'Percorso di intervento non disponibile.'}SU.attiva('112',1)}
/* Inquadra un insieme di punti, tenendo conto dello spazio rimasto accanto alla scheda. */
const cornice=(pts,z)=>{let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity,y=0;for(const p of pts){x0=min(x0,p[0]);x1=max(x1,p[0]);z0=min(z0,p[2]);z1=max(z1,p[2]);y+=p[1]}const r=max(17,hypot(x1-x0,z1-z0)*1.25+8)*quanto(z);return{x:(x0+x1)/2,y:y/pts.length+.4,z:(z0+z1)/2,r:cl(r,18,240)}};
/* nell'alluvione si inquadra il soccorso in acqua (gommone, auto, persone), non i mezzi rimasti sulla strada */
const cameraPanoramica=z=>{const c=z.tg||[z.p[0],H(...z.p)+1.7,z.p[1]],P=z.id==='alluvione'?[[27.6,3,15.2],[46.6,3.8,17.6],[38.6,3,17.2]]:[c,...SPED[z.id].m.map(a=>[a[1],H(a[1],a[2]),a[2]])],f=cornice(P,z);const v=vista(z);f.r=max(f.r,v.r);return{...f,t:v.t,p:min(.95,v.p)}};
/* ultimo centimetro della sosta: il mezzo finisce di girare da sé e solo quando è fermo lascia il posto a quello già in scena */
const assesta=dt=>SPED[PA.id].m.forEach((a,i)=>{const f=PA.f[i];if(f.mancante||f.posa||PA.rientri[i])return;if(dt<=0&&!f.salto)return;f.salto=0;guida2(f.g,f.P,1,undefined,dt,a[3]);if(abs(GIR(0,a[3]-f.g.rotation.y,1))<.012){guida2(f.g,f.P,1,undefined,0,a[3]);f.posa=1;if(a.fisso){a.fisso.visible=true;f.g.visible=false}}});
const arrivati=naturale=>{if(PA.s!==1)return;if(naturale!==1&&PA.f)PA.f.forEach(f=>f.salto=1);PA.s=2;const z=sel;SPED[PA.id].m.forEach((a,i)=>{const f=PA.f[i];f.va=0;f.posa=0});mostraPres(PA.id,true);SPED[PA.id].m.forEach((a,i)=>{if(a.fisso)a.fisso.visible=false});assesta(0);const v=$('viag');if(v)v.hidden=true;if(z&&regiaAutomatica()){const p=cameraPanoramica(z);Object.assign(D,p,{t:GIR(D.t,p.t,1)});/* in montagna il testo parla di chi è in cima: si guarda subito lì, non la piazzola */const e=z.id==='elicottero'&&EV.elicottero,c=e&&e.n&&e.cam[max(0,e.k)];if(c)Object.assign(D,c,{r:c.r*quanto(z),t:GIR(D.t,c.t,1)})}PA.a=0;if(PA.dopo)PA.dopo();if(z&&ruoliAttivi&&sel===z)mostraRuolo(ruoliIndice,1)};
/* quando un intervento è concluso: scene a fasi arrivate in fondo, luoghi con un loro tempo, negli altri il pulsante che riporta la calma */
const FINITO={incendio:()=>boscoT>=1,dispersi:()=>dispU>3,incidente:()=>EV.incidente.q>=.94,alluvione:()=>PA.on&&sel.q<.3,scuola:()=>scT>52+SDUR,112:()=>t112>69},/* nella ricerca dei dispersi le squadre restano sul posto con la persona ritrovata */RESTA=['neve','attesa','coc','ricovero','calore','blackout'];
const conclusa=id=>{if(calmo)return false;if(FINITO[id])return FINITO[id]();if(EV[id]&&EV[id].n)return EV[id].q>=1&&(!EV[id].coda||EV[id].u>=EV[id].coda);const z=sel;if(z.go>.3)PA.on=1;return!!PA.on&&!(z.go>.05)&&z.q<.06};
function partenze(dt){
 if(!sel||sel.id!=='caserme')UFF.forEach(u=>u.g.visible=!fuoriSede(u.k));
 if(!PA.id)return;if(!sel||sel.id!==PA.id)return chiudiPA();
 if(PA.s===1){
  PA.t+=dt;let fine=1;const pts=[];
  PA.f.forEach((f,i)=>{if(f.mancante||PA.fermi[i])return;const a=SPED[PA.id].m[i],p0=f.g.position;if(dt&&PA.K[i]<1&&PA.t>attesaM(PA.id,i)&&(ostruito(i,p0.x,p0.z,f.g.rotation.y,PA.f)||(f.lib||0)<=0&&incrocia(i,f.P,PA.K[i],f.L))){f.rit+=dt;f.sta=(f.sta||0)+dt;if(f.sta>5)f.lib=3}else f.sta=0,f.lib=(f.lib||0)-dt;const k=corsaK(f.P,frena((PA.t-attesaM(PA.id,i)-f.rit)*PA.v,f.LC)/f.LC);PA.K[i]=k;if(k<1)fine=0;const[x,y,z]=guida2(f.g,f.P,k,undefined,dt,a[3]);f.va=k>0&&k<1;if(PA.t>=attesaM(PA.id,i)||i===0)pts.push([x,y+.5,z])});
  if(pts.length&&regiaAutomatica()&&dt>0&&PA.id!=='defibrillatore'&&PA.id!=='elicottero'&&PA.id!=='calore'/* il testo parla di chi aspetta i soccorsi: la camera resta lì */){
   const q=cl(PA.t/PA.dur),e=q*q*(3-2*q),p0=pts[0],f=cornice(pts,sel),p=cameraPanoramica(sel),wide=cl((q-.58)/.42),blend=wide*wide*(3-2*wide),k=cl((q-.06)/.32),b=k*k*(3-2*k);
   D.x=mix(mix(p0[0],f.x,b),p.x,blend);D.y=mix(mix(p0[1]+.6,f.y,b),p.y,blend);D.z=mix(mix(p0[2],f.z,b),p.z,blend);/* camera alta durante il tragitto: mai dentro le case o sotto i tetti */D.r=max(20,mix(mix(23*quanto(sel),f.r,b),p.r,blend));D.p=mix(.7,p.p,e);D.t=GIR(D.t,p.t,min(1,dt*1.25))
  }if(fine){arrivati(1);return}
 }
 if(PA.s===2){
  PA.a+=dt;assesta(dt);
  /* fine dell'intervento: l'equipaggio torna al mezzo, sale e parte. Con «Chi fa cosa?» aperto restano tutti al lavoro. */
  const tornano=PA.f.some((f,i)=>PA.rientri[i]&&PA.rientri[i].k>0);
  if(tornano&&!conclusa(PA.id)&&!ruoliAttivi)PA.lat=1;
  if(PA.lat){PA.z+=dt;if(PA.f.every((f,i)=>!PA.rientri[i]||PA.rientri[i].fine)){const R=PA.rientri;PA.z=PA.lat=PA.s=0;return parti(PA.id==='alluvione'?0:PA.dopo,R)}}
  else if(conclusa(PA.id)&&!ruoliAttivi)PA.z+=dt;else if(PA.z){PA.z=0;PA.rientri={};PA.f.forEach((f,i)=>{if(f.mancante)return;const a=SPED[PA.id].m[i];f.g.visible=!a.fisso;guida2(f.g,f.P,1,undefined,0,a[3]);if(a.fisso)a.fisso.visible=true})}
  PA.f.forEach((f,i)=>{
   const a=SPED[PA.id].m[i];if(f.mancante)return;
   f.e.forEach((w,j)=>{const dt1=max(1.6,w.Lp/.9),k=cl((PA.a-.4*j)/dt1)*(1-cl((PA.z-1-.4*j)/dt1)),[x,z]=lungo(w.porta,k),r=a[3];va(w,x,H(x,z)+.02,z,dt,r);w.g.visible=k<1&&!(PA.z&&k<=0);w.f.visible=k>=1;w.f.position.set(x,H(x,z)+.02,z);w.f.rotation.y=r+(j?.5:-.2)});
   /* Il recupero dedicato in scena abilita soltanto alla fine la partenza del mezzo con la persona affidata. */
   const parte=(a[4]||PA.id==='incidente'&&i!==1&&(![2,5].includes(i)||EV.incidente.u>88)||PA.id==='alluvione'||PA.id==='incendio'||PA.id==='dispersi')&&!RESTA.includes(PA.id)&&PA.z>(PA.id==='incidente'?[4.5,0,2,1,3,4][i]:PA.id==='dispersi'?/* prima chi è più vicino alla strada, per ultimo il Soccorso alpino con la persona */[25,17,9,1][i]:PA.id==='frana'?[8.5,1.5][i]:PA.id==='incendio'?[7.5,1.5,5,3.2][i]:3+i*2.2)+max(0,...f.e.map(w=>max(1.6,w.Lp/.9)));
   if(parte&&a.fisso){a.fisso.visible=false}
   if(parte&&!PA.rientri[i])PA.rientri[i]={t:0,P:f.R||f.P.slice().reverse()};
   let ri=PA.rientri[i];if(ri&&!parte){delete PA.rientri[i];ri=null;f.g.visible=!a.fisso;guida2(f.g,f.P,1,undefined,0,a[3])}
   if(ri){if(!ri.fine){if(ri.t>.8&&(ostruito(i,f.g.position.x,f.g.position.z,f.g.rotation.y,PA.f)||(ri.sta||0)<5&&incrocia(i,ri.P,ri.k||0,ri.P.L||(ri.P.L=lun(ri.P)))))ri.sta=(ri.sta||0)+dt;else{ri.sta=0;ri.t+=dt}}const s=max(0,ri.t-.8),Lr=ri.P.L||(ri.P.L=lun(ri.P)),Lc=corsa(ri.P).L,q=corsaK(ri.P,frena(PA.v*.7*(s<2.5?s*s/5:s-1.25),Lc)/Lc),inv=f.R&&f.retro&&q*Lr<lun(ri.P.slice(0,f.retro+1));ri.k=q;f.g.visible=q<1;f.va=q>0&&q<1;ri.fine=q>=1;if(q>0)guida2(f.g,ri.P,q,undefined,dt,undefined,Lr,inv);f.e.forEach(w=>w.g.visible=w.f.visible=false)}
  })
 }
}
/* ---- figure con due stati: cammina, poi resta in posa ---- */
const fg=(o,posa,o2)=>{const w=viv(b=>persona(b,0,0,0,0,{...o,div:0,k:'cam'}));w.f=0;if(posa){w.f=gr(0,-60,0);nb(w.f,b=>persona(b,0,0,0,0,{...o,div:0,k:posa,...o2}))}return w};
const lungo3=(P,k)=>{const[x,z]=lungo(P.map(p=>[p[0],p[p.length-1]]),k);if(P[0].length<3)return[x,,z];let L=0;const l=P.slice(1).map((b,i)=>{const d=hypot(b[0]-P[i][0],b[2]-P[i][2]);L+=d;return d});let t=cl(k)*L;for(let i=0;i<l.length;i++){if(t<=l[i]||i===l.length-1)return[x,mix(P[i][1],P[i+1][1],l[i]?cl(t/l[i]):1),z];t-=l[i]}};
const vo2=(w,P,k,dt,ry=0,y=3.75,vis=1)=>{const p=lungo3(P,k),Y=p[1]===undefined?(typeof y==='function'?y(p[0],p[2]):y):p[1],f=w.f&&(k>=1||k<=0&&w.pos0);va(w,p[0],Y,p[2],dt,ry);w.g.visible=!!vis&&!f;if(w.f){w.f.visible=!!vis&&!!f;w.f.position.set(p[0],Y,p[2]);w.f.rotation.y=ry}return[p[0],Y,p[2]]};
const barella=(o,cop='#9fc3e6',av=0)=>{/* le gambe si piegano entrando nel vano; av: la testa è davanti, dalla parte in cui si spinge */const g=gr(0,-60,0);g.name='barella';const h=g.gambe=gr(0,.44,0,g),q=av?-1:1;nb(g,b=>{b.box('#c9ced3',0,.42,0,.5,.05,1.35);b.box('#f4f6f8',0,.47,0,.46,.07,1.3);if(o){b.in(0,.62,.62*q,av?PI:0).in(0,0,0,0,.92,-PI/2);persona(b,0,0,0,0,{...o,fermo:1,k:''});b.out().out();b.box(cop,0,.55,.18*q,.5,.2,.86)}});nb(h,b=>{for(const x of[-.2,.2])for(const z of[-.5,.5]){b.cyl('#8b949c',x,-.38,z,.02,.38);b.a('cyl','#222',x,-.39,z,.05,.04,.05,0,0,PI/2)}});return g};
valBar=barella(0);
const spinge=(g,w,P,k,dt,vis,d=.95)=>{const L=P.L3||(P.L3=lun(P.map(p=>[p[0],p[p.length-1]]))),a=lungo3(P,k),b=lungo3(P,min(1,k+.7/L)),c=lungo3(P,max(0,k-.7/L)),dx=b[0]-c[0],dz=b[2]-c[2],r=hypot(dx,dz)>.01?Math.atan2(dx,dz):g.rotation.y,y=a[1]===undefined?3.75:a[1];g.position.set(a[0],y,a[2]);g.rotation.y=dt>0?GIR(g.rotation.y,r,min(1,dt*7)):r;g.visible=!!vis;const q=g.rotation.y;va(w,a[0]-sin(q)*d,y,a[2]-cos(q)*d,dt,q);w.g.visible=!!vis;if(w.f)w.f.visible=false};
const sedR=o=>{const g=gr(0,-60,0);nb(g,b=>{persona(b,0,.06,0,0,{...o,k:'sed'});b.box('#22272d',0,.28,0,.38,.05,.38);b.box('#22272d',0,.3,-.18,.38,.42,.05);for(const q of[-1,1]){b.a('cyl','#33302c',q*.25,.25,-.03,.25,.04,.25,0,0,PI/2);b.a('cyl','#c9ced3',q*.25,.25,-.03,.2,.05,.2,0,0,PI/2)}});return g};
/* ---- salire in ambulanza: uguale in tutte le scene. A = ambulanza ferma con il vano aperto, bar = barella con la persona, w spinge, w2 accompagna, P = strada fino al mezzo,
   s = secondi, tp = durata della strada. Prima il paziente è nel vano, poi si chiudono i portelloni, solo dopo il mezzo può partire (pronta). ---- */
const loc=(A,x,z)=>{const r=A.rotation.y,p=A.position;return[p.x+cos(r)*x+sin(r)*z,p.z-sin(r)*x+cos(r)*z]};
const porte=(A,k)=>A.ante.forEach((g,i)=>{g.rotation.y=(i?1:-1)*k*PI/2}),CARICHI={};
const imbarca=(id,A,bar,w,w2,P,s,tp,dt,lato=1)=>{
 const r=A.rotation.y,p1=loc(A,-2.5,0),Y=A.position.y-.02;if(!P.Q||P.qx!==p1[0]){P.Q=[...P,loc(A,-3.4,0),p1];P.qx=p1[0]}
 const a=cl(s/tp),b=cl((s-tp-.5)/2.4),c=cl((s-tp-3.4)/1.3),lo=s-tp-4.9,lx=mix(-2.5,-.43,b*b*(3-2*b)),C=CARICHI[id]={t:s,dentro:b>=1,chiuse:c>=1,pronta:lo>0,A};
 if(b<=0){spinge(bar,w,P.Q,a,dt,1);if(a>=1)bar.rotation.y=GIR(bar.rotation.y,r+PI/2,dt?min(1,dt*6):1)}
 else{const[x,z]=loc(A,lx,0);bar.position.set(x,mix(Y,A.position.y+.05,ss(0,.35,b)),z);bar.rotation.y=r+PI/2}
 bar.visible=c<1;if(bar.gambe)bar.gambe.scale.y=max(.04,1-ss(.1,.55,b));porte(A,c*c*(3-2*c));
 /* chi spinge accompagna la barella fino al bordo, si sposta di lato, chiude e sale davanti */
 if(b>0){const q=cl((s-tp-2.9)/.7),k=cl((lo-.1)/2.2),[x,z]=k>0?loc(A,mix(-1.95,.45,k),1*lato):loc(A,mix(min(-1.95,lx-.95),-1.95,q),1*lato*q);va(w,x,Y,z,dt,c>0?r+PI/2:r+PI/2);w.g.visible=k<1;if(w.f)w.f.visible=false}
 /* chi assiste cammina accanto alla persona e sale con lei */
 if(w2){const q=bar.rotation.y,k=cl((s-tp-1.2)/2),[x,z]=b<=0?[bar.position.x-cos(q)*.62*lato,bar.position.z+sin(q)*.62*lato]:loc(A,mix(-2.2,.1,k),-.95*lato);va(w2,x,Y,z,dt,r+PI/2);w2.g.visible=k<1;if(w2.f)w2.f.visible=false}
 return C};
/* ---- persona chiusa nell'auto dopo un incidente: prima l'auto viene bloccata, poi due Vigili del fuoco aprono un varco nella portiera, poi la persona esce con Vigili e sanitari e va in barella.
   Si vede che cosa fanno, non come si fa: attrezzi generici, nessun dettaglio tecnico. ---- */
/* attrezzo generico: la punta è nell'origine, l'impugnatura verso chi lo tiene (+z) */
const cesoia=b=>{b.a('con','#c9ced3',0,0,.15,.06,.3,.06,-PI/2);b.box('#e8a317',0,-.065,.46,.13,.13,.36);b.box('#22272d',0,.05,.5,.16,.04,.05);b.box('#22272d',0,-.03,.68,.2,.05,.05)};
const autoVarco=(g,c)=>{nb(g,b=>{b.box(c,0,.16,0,1.75,.08,.84);b.box(c,.62,.16,0,.51,.36,.84);b.box(c,-.68,.16,0,.4,.36,.84);b.box(c,-.05,.24,-.39,.9,.28,.06);b.box('#27323f',-.05,.52,-.37,.86,.34,.03);b.box(c,-.05,.9,0,.98,.05,.76);
  for(const x of[-.5,.4])for(const z of[-.35,.35])b.box(c,x,.5,z,.06,.42,.06);b.box('#27323f',.42,.52,0,.03,.36,.62);b.box('#27323f',-.52,.52,0,.03,.36,.62);b.box('#33302c',-.2,.24,.14,.34,.1,.34);b.box('#33302c',-.38,.3,.14,.08,.4,.34);
  b.box('#fff6cf',.88,.3,.27,.03,.12,.18);b.box('#fff6cf',.88,.3,-.27,.03,.12,.18);b.box('#c22',-.88,.3,.27,.03,.12,.18);b.box('#c22',-.88,.3,-.27,.03,.12,.18);ruote(b,[-.53,.55],.38,.2,[-.88,.89,.46])});
 g.porta=gr(.37,.2,.42,g);nb(g.porta,b=>{b.box(c,-.42,0,0,.84,.33,.05);/* senza vetro: si vede chi è dentro */b.box(c,-.42,.66,0,.84,.04,.05);b.box(c,-.82,.33,0,.05,.36,.05);b.box('#c9ced3',-.7,.22,.03,.12,.03,.02)});
 g.blocchi=gr(0,0,0,g);nb(g.blocchi,b=>{for(const x of[-.22,.28])for(const z of[-.47,.47]){b.box('#f2b134',x,0,z,.26,.06,.2);b.box('#d98f1f',x+.03,.06,z,.18,.06,.16);b.box('#f2b134',x+.06,.12,z,.1,.05,.14)}});g.blocchi.visible=false};
const loc2=(k,x,z)=>[k.x+cos(k.r)*x+sin(k.r)*z,k.z-sin(k.r)*x+cos(k.r)*z];
const varco=(id,g,x,z,r,c,o,vie,bar)=>{autoVarco(g,c);const k={id,g,x,z,r,bar};k.dentro=gr(-.16,.24,.14,g);nb(k.dentro,b=>persona(b,0,0,0,PI/2,{...o,div:0,k:'sed',s:.58}));k.fuori=gr(0,-60,0);k.fuori.name='persona liberata dall’auto';nb(k.fuori,b=>persona(b,0,0,0,0,{...o,div:0,k:'sed',s:.58}));
 /* i due operatori lavorano uno al bordo e uno alla cerniera della portiera: la punta dell'attrezzo tocca la lamiera */
 k.op=[[-.47,1.42],[.33,1.42]].map(([u,w],i)=>{const[a,b]=loc2(k,u,w),[a2,b2]=loc2(k,u+1.15,w+.75);return{...fg({...VVF,lu:0,pe:PELLE[(i*2+1)%4],fermo:0},'av'),P:[...vie[i],[a,b]],Q:[[a,b],loc2(k,.95+i*.3,1.75),[a2,b2]],ry:r+PI}});
 k.aiuto=[[-.5,1.85],[-.98,.86]].map(([u,w],i)=>{const[a,b]=loc2(k,u,w);return{...fg(i?{...MISE,lu:1}:VVF,'man'),P:[...vie[2+i],[a,b]],ry:i?r+.4:r+PI-.3}});
 /* una scintilla breve per ognuno, solo mentre il suo attrezzo lavora: nasce fra le lamiere e cade verso l'esterno, mai verso la persona */
 k.sc=[-.47,.33].map(u=>{const[a,b]=loc2(k,u,.47),n=[sin(r),cos(r)];return new Pt(tel?8:14,1,p=>{p.x=a+R(-.02,.02);p.y=k.g.position.y+R(.46,.5);p.z=b;const f=R(.5,1.3),l=R(-.5,.5);p.vx=n[0]*f+n[1]*l;p.vz=n[1]*f-n[0]*l;p.vy=R(.1,.9);p.m=p.l=R(.12,.3);p.s=.055;p.r=1;p.g=.78;p.b=.35;p.a=.9},(p,d)=>{p.vy-=d*6;p.x+=p.vx*d;p.y+=p.vy*d;p.z+=p.vz*d;p.a=.9*p.l/p.m})});
 k.att=[-.47,.33].map(u=>{const g=gr(0,-60,0);g.name='attrezzo';nb(g,cesoia);g.rotation.order='YXZ';const[a,b]=loc2(k,u,.475);g.punta=[a,b];return g});
 k.BP=loc2(k,-1.51,1.13);return k};
const LAVORO=[[1.6,3.4],[4,5.8]];
/* T = secondi dall'inizio del lavoro; via = la barella è già partita (la muove la scena) */
function estrai(k,T,dt,v,via=0){const at=cl(T/1.4),n=v&&T>-90;
 k.g.blocchi.visible=n&&T>.4;k.g.porta.rotation.y=n?1.95*E3(cl((T-6.2)/2)):0;const attivi=LAVORO.map(([a,b])=>n&&T>a&&T<b);
 k.op.forEach((w,i)=>{const q=cl((T-6.3-i*.2)/2.2);if(q>0)vo2(w,w.Q,q*.999,dt,w.ry,3.74,n&&T<30);else vo2(w,w.P,cl((T+4)/4),dt,w.ry,3.74,n&&T>-4);if(q>=1&&w.g.visible)w.r=GIR(w.r,w.ry,.2);
  /* attrezzo portato in mano, poi fermo con la punta sulla lamiera: trema appena mentre lavora */
  const A=k.att[i],o=w.f&&w.f.visible?w.f:w.g,m=E3(cl((T-.1)/.8))*(1-E3(cl((T-6.1)/.5))),ro=o.rotation.y,px=o.position.x+sin(ro)*.36,pz=o.position.z+cos(ro)*.36;A.visible=n&&T>-4&&T<30&&o.visible;A.position.set(mix(px+sin(ro)*.3,A.punta[0],m),mix(3.74+.6,k.g.position.y+.48,m)+(attivi[i]&&!calmo?sin(T*44)*.006:0),mix(pz+cos(ro)*.3,A.punta[1],m));A.rotation.set(.16*m,ro+PI,0)});
 k.sc.forEach((s,i)=>{const a=attivi[i]&&!calmo,f=(T-LAVORO[i][0])%.62;s.o.visible=n&&T>LAVORO[i][0]&&T<LAVORO[i][1]+.35&&!calmo;if(s.o.visible)s.step(dt,a&&f<.2?1:0)});k.attivi=attivi;
 k.aiuto.forEach((w,i)=>vo2(w,w.P,cl((T-5.5-i*.4)/2.6),dt,w.ry,3.74,n&&T>5.5&&!via));
 /* la persona: seduta dentro, poi accompagnata fuori, girata e adagiata sulla barella */
 const e=E3(cl((T-9)/3)),f=k.fuori;k.dentro.visible=!n||T<=9;f.visible=n&&T>9&&e<1;if(f.visible){const a=cl(e/.45),b=cl((e-.45)/.55),p0=loc2(k,-.16,.14),p1=loc2(k,-.3,1),[u,w]=e<.45?[mix(p0[0],p1[0],a),mix(p0[1],p1[1],a)]:[mix(p1[0],k.BP[0]+.45,b),mix(p1[1],k.BP[1],b)];f.position.set(u,mix(k.g.position.y+.24,3.75+.42,e)+sin(e*PI)*.1,w);f.rotation.order='YXZ';f.rotation.y=GIR(k.r+PI/2,-PI/2,e);f.rotation.x=-1.25*b;f.scale.setScalar(mix(1,1.5,e))}
 if(k.vuota){k.vuota.visible=n&&T>8.3&&e<1;k.vuota.position.set(k.BP[0],3.75,k.BP[1]);k.vuota.rotation.y=-PI/2}
 if(!via&&k.bar){k.bar.visible=n&&e>=1;k.bar.position.set(k.BP[0],3.75,k.BP[1]);k.bar.rotation.y=-PI/2}
 return e>=1}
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
/* elisoccorso: giallo e blu, come gli elicotteri del 118 della Regione Lazio (ares118.it, pagina «Elisoccorso»). Un modello solo per tutte le scene */
const GEL='#f2dc12',BEL='#1746a2';const elis=gr(-29,6.42,-62);nb(elis,b=>{b.a('sph',GEL,0,0,0,1.05,.64,.62);b.a('sph',BEL,0,-.13,0,1.035,.5,.612);b.a('sph','#26313e',.52,.08,0,.62,.46,.52);b.a('cyl',GEL,-1.55,.12,0,.13,2.1,.13,0,0,PI/2);b.box(GEL,-2.5,.1,0,.42,.74,.07);b.box(BEL,-2.5,.5,0,.43,.2,.08);for(const q of[-1,1])b.box('#26313e',-.15,-.2,.6*q,.62,.6,.06);b.box('#8b949c',.1,.52,-.72,.14,.12,.56);for(const q of[-.4,.4]){b.box('#444',0,-.9,q,1.7,.05,.05);b.cyl('#444',.3,-.9,q,.03,.55);b.cyl('#444',-.3,-.9,q,.03,.55)}b.cyl('#444',0,.58,0,.06,.3);persona(b,.45,-.55,.18,PI/2,{c:'#d3202a',e:'#f4f6f8',k:'sed',s:.8})});
{const m=fianco('elis',1.3,.2,(g,w,h)=>testo(g,'ELISOCCORSO',w/2,h/2,.17,BEL,w*.94));for(const q of[1,-1])pann(elis,m,-1.62,.13,.137*q,q>0?0:PI)}
{const m=fianco('elis118',.62,.3,(g,w,h)=>{g.fillStyle=GEL;g.fillRect(0,0,w,h);testo(g,'118',w/2,h/2,.27,BEL,w*.9)});for(const q of[1,-1])pann(elis,m,-.52,.2,.665*q,q>0?0:PI)}
const palE=gr(0,.92,0,elis);nb(palE,b=>{b.box('#333',0,0,0,5,.03,.17);b.box('#333',0,0,0,.17,.03,5)});
const cavo=new T.Mesh(G.cyl,new T.MeshStandardMaterial({color:'#222'}));S.add(cavo);
const tecE=gr(0,-60,0);nb(tecE,b=>persona(b,0,0,0,0,{...SA,k:'man'}));const ESC=[cit(1,{c:'#2e86ab',z:'#e8590c'}),cit(2,{c:'#f2b134',z:'#3b8f5a',lu:1})].map((o,i)=>{const f=k=>{const g=gr(0,-60,0);nb(g,b=>persona(b,0,0,0,0,{...o,k}));return g};return{y:f(i?'sed':'su'),a:f('por'),g:fg(o)}});
const misE=[fg(MISE,'man'),fg({...MISE,lu:1},'gin')],copE=gr(0,-60,0);nb(copE,b=>{persona(b,0,0,0,0,{...cit(1,{c:'#2e86ab'}),k:'sed'});b.box('#f2c94c',0,.42,-.08,.52,.42,.34);persona(b,.8,0,.1,0,{...cit(2,{c:'#f2b134',lu:1}),k:'sed'});b.box('#f2c94c',.8,.42,.02,.52,.42,.34);b.box('#8a5a36',.4,0,-.02,1.6,.22,.4)});
scena('elicottero',34,[.1,.24,.4,.5,.76],['Due escursionisti sono in cima. Una frana ha portato via il sentiero e non riescono più a scendere.','Hanno chiamato il 112. Restano fermi in un punto sicuro. Uno solo alza le braccia a forma di Y: vuol dire «Sì, ci serve aiuto».','L’elicottero arriva: stanno fermi, lontani dal bordo, con cappelli e zaini tenuti stretti.','Il tecnico del soccorso alpino scende con il verricello e li aggancia all’imbracatura.','Salgono a bordo uno alla volta.','A valle li controllano i soccorritori: coperta, qualcosa di caldo e via, al sicuro.'],(q,t,dt,v,n)=>{palE.rotation.y=t*(q>.2&&q<.93||PA.s===1?25:0);
 const A=[-29,6.42,-62],Q1=[-38,19,-56],B1=[-45.6,25.6,-65.6],s=E3(F3(q,.2,.4)),g=E3(F3(q,.76,.93));let P=s<1?[mix(mix(A[0],Q1[0],s),mix(Q1[0],B1[0],s),s),mix(mix(A[1],24,s),mix(24,B1[1],s),s),mix(mix(A[2],Q1[2],s),mix(Q1[2],B1[2],s),s)]:B1;if(g>0)P=[mix(B1[0],A[0],g),mix(B1[1],A[1],g*g),mix(B1[2],A[2],g)];if(!n)P=A;
 /* scendendo a valle l'inquadratura accompagna l'elicottero: mai la piazzola vuota */if(n&&v&&g>0&&g<1&&dt>0&&PA.s!==1&&regiaAutomatica())Object.assign(D,{x:mix(P[0],-30,g),y:max(6.6,P[1]),z:mix(P[2],-61,g)});
 const vo=q>.2&&q<.93;elis.position.set(P[0]+(vo?sin(t*1.3)*.07:0),P[1]+(vo?sin(t*1.9)*.08:0),P[2]);elis.rotation.y=g>0?GIR(2.9,-2.33+TAU,cl(g*3)):mix(-.3,2.9-0,s)*1;elis.rotation.z=vo?-.06*(s<1?1:g>0?-1:0):0;
 /* verricello: giù, su con il primo, giù, su con il secondo */const T1=[[.42,.48,1,0],[.51,.57,0,1],[.59,.64,1,0],[.67,.73,0,1]];let c=0,cap=-1;if(q>.42&&q<.735){c=q<.48?F3(q,.42,.48):q<.51?1:q<.57?1-F3(q,.51,.57):q<.59?0:q<.64?F3(q,.59,.64):q<.67?1:1-F3(q,.67,.73);if(q>.505&&q<.57)cap=0;if(q>.665)cap=1}
 const yT=mix(P[1]-.5,YM,E3(c)),/* il cavo pende dalla punta del braccio, fuori dalla fusoliera */xT=P[0]-.1+.9*-sin(2.9),zT=P[2]+.9,on=q>.42&&q<.735&&!!v;tecE.visible=on;tecE.position.set(xT,yT,zT);tecE.rotation.y=2.6;cavo.visible=on;cavo.position.set(xT,(yT+1+P[1]+.5)/2,zT);cavo.scale.set(.02,max(.05,P[1]+.5-yT-1),.02);
 const po=[[-46.5,-65.5],[-45.3,-66.6]];ESC.forEach((e,i)=>{const via=q>[.57,.73][i],a=cap===i,cam1=q>[.48,.64][i]&&!a&&!via,k=F3(q,[.48,.64][i],[.505,.665][i]);e.y.visible=!!v&&!via&&!a&&!cam1||!v;e.y.position.set(po[i][0],YM+(i?.0:0),po[i][1]);e.y.rotation.y=i?.6:.4;e.g.g.visible=cam1&&!!v;const x=mix(po[i][0],xT-.3,k),z=mix(po[i][1],zT+.35,k);va(e.g,x,YM,z,dt,1);e.a.visible=a;e.a.position.set(xT-.05,yT,zT+.32);e.a.rotation.y=PI+2.6-PI*.1});
 const u=q>.985||!!n&&q>=1;copE.visible=u&&!!v;copE.position.set(-31.3,5.42,-59.6);copE.rotation.y=.5;misE.forEach((w,i)=>vo2(w,i?[[-32,-58.6],[-31.6,-58.6]]:[[-31.9,-60.2],[-32.2,-59.5]],F3(q,.945,.985),dt,i?1.9:1.2,5.42,v&&q>.2))},{arr:.2,cam:{0:{x:-45,y:23,z:-65,r:19,t:.45,p:1.12},1:{x:-45,y:23,z:-65,r:19,t:.45,p:1.12},2:{x:-45,y:23,z:-65,r:19,t:.45,p:1.12},3:{x:-45,y:23,z:-65,r:18,t:.35,p:1.14},5:{x:-30,y:6.6,z:-61,r:13,t:.35,p:1.04}}});

/* ===== 27 Ospedale ===== */
const OX=73,OZ=-9,OY=3.72,OH=1.8;nb(S,b=>{b.box('#b9aa92',OX,OY-1,OZ,11.4,1,3.9);for(let f=0;f<3;f++){const y=OY+f*OH;b.box('#d9dee3',OX,y-.1,OZ,11.2,.115,3.6);{const m=['#f3f6f8','#e6f0ea','#e8edf6'][f];if(f<2)b.box(m,OX,y,OZ-1.74,11.2,OH-.1,.12);else{/* all'ultimo piano la parete di fondo ha il varco verso il vano protetto */b.box(m,OX-.75,y,OZ-1.74,9.7,OH-.1,.12);b.box(m,OX+5.3,y,OZ-1.74,.6,OH-.1,.12);b.box(m,OX+4.55,y+1.4,OZ-1.74,.9,.3,.12)}}for(const x of[-5.55,5.55])b.box('#f4f6f8',OX+x,y,OZ,.12,OH-.1,3.6);b.box('#f4f6f8',OX,y+OH-.24,OZ+1.78,11.2,.16,.08);
  /* parete con porta tagliafuoco che divide il piano in due zone */b.box('#cfd8e0',OX,y,OZ-1.1,.1,OH-.1,1.2);b.box('#cfd8e0',OX,y,OZ+1.25,.1,OH-.1,1.05);b.box('#c4242b',OX,y+1.35,OZ+.1,.12,.12,1.2);for(let i=0;i<7;i++)if(f<2||i!==6)b.box('#7ec8f0',OX-4.8+i*1.6,y+.7,OZ-1.665,.7,.6,.03)}
 /* vano protetto dietro l'edificio: da qui il personale porta giù chi è a letto, lontano dalla scala esterna; in basso si esce sul retro */{const X=OX+4.55,Z=OZ-3.25,y=OY+2*OH;b.box('#d9dee3',X,OY-.1,Z-1.35,2.1,3*OH,.12);for(const q of[-1,1])b.box('#d9dee3',X+q*1,OY-.1,Z+.05,.12,3*OH,2.8);b.box('#cfd6dc',X,OY+3*OH-.12,Z,2.2,.14,2.9);b.box('#8b949c',X,y-.1,Z,1.9,.1,2.8);b.box('#0a8a43',X,y+1.42,OZ-1.66,.62,.2,.03)}
 b.box('#cfd6dc',OX,OY+3*OH-.1,OZ,11.4,.16,3.8);for(const s of[1,-1])b.box('#f4f6f8',OX,OY+3*OH+.05,OZ+s*1.86,11.4,.3,.1);for(const x of[-2.5,3])b.box('#aab3bb',OX+x,OY+3*OH+.05,OZ-.4,1.1,.5,.9);
 /* pensilina del pronto soccorso */b.box('#d3202a',OX-2.8,OY+1.62,OZ+2.9,4,.12,2.2);for(const x of[-4.6,-1])b.cyl('#c9ced3',OX+x,OY,OZ+3.8,.06,1.62);
 /* arredi */const letto=(x,y,z)=>{b.box('#c9ced3',x,y+.26,z,.62,.06,1.35);b.box('#f4f6f8',x,y+.32,z,.58,.08,1.3);b.box('#c9ced3',x,y,z-.68,.62,.62,.05)};letto(OX+4.6,OY+OH,OZ-.8);letto(OX-1.3,OY+OH,OZ-.8);
 b.box('#8fb0c4',OX+2.6,OY,OZ-.6,2.2,.75,.5);persona(b,OX+2.6,OY,OZ-1.1,0,{c:'#f4f6f8',g:'#f4f6f8',pe:PELLE[0],h:CAP[1],lu:1,k:'av'});for(let i=0;i<4;i++)b.box('#3b6ea5',OX+1.1+i*.7,OY+.24,OZ+.9,.5,.06,.45);
 for(const x of[-4.4,-3.2])b.cyl('#c9ced3',OX+x,OY+2*OH,OZ-1.3,.02,1.2);b.box('#8b949c',OX+3.4,OY+2*OH,OZ-1.2,.8,.7,.5);b.box('#7fd6a0',OX+3.4,OY+2*OH+.72,OZ-1.05,.5,.34,.04);
 /* scala di emergenza esterna */for(let f=0;f<2;f++)for(let i=0;i<9;i++){const d=f?1:-1;b.box('#8b949c',OX+(f?6.1+i*.28:8.35-i*.28)+0*d,OY+f*OH+(f?(1-i/9):(1-(8-i)/9)*1)*OH-OH/9,OZ+(f?.3:1.15),.32,.06,.8)}for(const x of[5.9,8.7])for(const z of[-.15,1.6])b.cyl('#6b757e',OX+x,OY,OZ+z,.05,3.8);b.box('#8b949c',OX+8.6,OY+OH-.06,OZ+.72,.7,.06,1.7);b.box('#8b949c',OX+5.9,OY+2*OH-.06,OZ+.3,.6,.06,.8);
 b.cyl('#ffffff',OX+7,OY-.02,OZ+10.6,2.1,.06);b.cyl('#5b6067',OX+7,OY-.01,OZ+10.6,1.9,.06);for(const x of[-.5,.5])b.box('#fff',OX+7+x,OY+.06,OZ+10.6,.24,.02,1.5);b.box('#fff',OX+7,OY+.06,OZ+10.6,.9,.02,.24)});
cassa('OSPEDALE',4.6,.62,OX,OY+3*OH+.62,OZ+1.95,0,'#0b6b34');cassa('PRONTO SOCCORSO',3.8,.36,OX-2.8,OY+1.68+.12,OZ+4.02,0,'#d3202a');bandiere(OX+1.5,OY,OZ+3.2,1.6,3.8,0,0,mITosp);cassa(['PUNTO DI','RACCOLTA'],1.5,.95,OX+1.6,OY+1.5,OZ+9.6,0,'#0a8a43');nb(S,b=>{b.cyl('#9aa3ab',OX+1.6,OY,OZ+9.55,.05,2)});
const portaO=[0,1,2].map(f=>{const g=gr(OX,OY+f*OH,OZ-.5);nb(g,b=>{b.box('#c4242b',0,0,.6,.07,1.34,1.16);b.box('#ffe08a',.05,.75,.95,.02,.3,.2)});return g});
const amO=[gr(0,-60,0),gr(0,-60,0)];MEZZI.mis(amO[0]);MEZZI.cri(amO[1]);const medO={c:'#4fb3a5',g:'#4fb3a5',pe:PELLE[1],h:CAP[0],cf:0},infO={c:'#f4f6f8',g:'#f4f6f8',pe:PELLE[0],h:CAP[1],lu:1};
const barO=[barella(cit(5,{c:'#c0392b'}),'#9fc3e6',1),barella(cit(2),'#9fe0c2'),barella(cit(7),'#c9d6f0'),barella(cit(3,{h:'#e2e2e2'}),'#f2c94c',1)],spO=[fg(MISE),fg(infO),fg(medO),fg(DCR)],acO=[fg({...MISE,lu:1}),fg({...DCR,lu:1})],amA=[ambulanza(gr(0,-60,0),true),ambulanza(gr(0,-60,0),true,1)],sedO=[sedR(cit(8,{h:'#e2e2e2'})),sedR(cit(1))],spS=[fg(infO),fg(PCG)],/* chi aspetta al piano terra esce anche lui */ATTO=[fg(cit(4),'sed'),fg(cit(6,{h:'#e2e2e2'}),'sed')],camO=Array.from({length:7},(_,i)=>({...fg(cit(i+3)),i})),capO=[fg(medO,'ind'),fg(infO,'tel')],vfO=[fg(VVF),fg(VVF)];
const fumO=new Pt(tel?40:70,0,p=>{p.x=OX-4.6+R(-.5,.5);p.z=OZ+R(-1,1.6);p.y=OY+2*OH+R(.3,1);p.m=p.l=R(1.6,3);p.s=R(.7,1.2);p.r=p.g=p.b=R(.25,.45);p.a0=R(.25,.4);p.a=0},(p,d)=>{const k=1-p.l/p.m;p.y+=d*.8;p.z+=d*.7;p.s+=d*.9;p.a=p.a0*ss(0,.12,k)*(1-k)});
const allO=new T.Mesh(G.sph,new T.MeshBasicMaterial({color:'#5a0008',toneMapped:false}));allO.position.set(OX+5.2,OY+3*OH+.2,OZ+1.95);allO.scale.setScalar(.16);S.add(allO);
const RO1=[[OX-1.6,OZ+.4],[OX-3.2,OZ+.6],[OX-3.2,OZ+4],[OX-3.2,OZ+8.1]],RO2=[[OX-4.4,OZ-.9],[OX-3.3,OZ+.5],[OX-3.2,OZ+4],[OX-2.6,OZ+6.6],[OX-1.4,OZ+8.2]];
/* dopo l'evacuazione e l'appello, dal secondo 33, due persone in barella salgono in due ambulanze */const OD=62,O1=[[69.8,-.9],[70,-2.2],[69.6,-3.3],[69,-3.6]],O2=[[71.6,-.8],[72.2,-2.2],[73.2,-2.5],[76.9,-2.5],[77.6,-3.1],[77.1,-3.6]],OA=[65.2,-3.6],OB2=[72.4,-3.6],OV=[[64.4,-5.6],[64,-9],[64,-17],[65.4,-18.8],[76,-18],[89.5,-15.2],[95,-13.6]];amA[0].name='ambulanza Misericordia ospedale';amA[1].name='ambulanza Croce Rossa ospedale';
scena('ospedale',OD,[.07,.174,.302,.453,.53,.8],['Suona l’allarme: c’è del fumo in un reparto. Il personale chiude le porte tagliafuoco e chiama i soccorsi.','Prima ci si sposta sullo stesso piano, oltre la porta tagliafuoco: i malati a letto vengono spinti nella zona sicura.','Chi cammina esce dalla scala di emergenza. Niente ascensori, niente corse.','Barelle e carrozzine escono con il personale e i volontari verso il punto di raccolta.','Si fa l’appello: ci sono tutti. I sanitari visitano le persone e decidono chi ha bisogno di un altro ospedale.','Due persone in barella salgono in ambulanza: una con la Misericordia, una con la Croce Rossa. Un soccorritore resta con loro.','I portelloni sono chiusi: ora le ambulanze partono. La centrale dice a ognuna in quale ospedale andare.'],(q0,t,dt,v,n)=>{const sO=calmo&&n?47.5:q0*OD,q=min(.86,sO/36);
 if(v){luceG.position.set(OX,OY+3.4,OZ+4.6);luceG.distance=15;luceG.intensity=15}else luceG.intensity=0;
 allO.material.color.set(n&&(calmo||sin(t*8)>0)?'#ff1030':'#5a0008');const ch=n?E3(F3(q,.02,.09)):0;portaO.forEach((g,i)=>g.rotation.y=mix(1.5,i===2&&q>.12&&q<.34?1.5:0,ch));fumO.o.visible=!!v&&!!n;if(fumO.o.visible)fumO.step(dt,q<.8?1:.2);
 if(!n){amA.forEach(g=>g.visible=false);acO.forEach(w=>w.g.visible=false);barO[3].visible=spO[3].g.visible=false;barO[0].gambe.scale.y=1;delete CARICHI.ospedale0;delete CARICHI.ospedale1;/* fuori da questa scena non resta in vista niente di suo */guida2(amO[0],[[OX+2,-3.6],OA],1,3.76,0);amO[0].visible=!!v;amO[1].visible=false;spinge(barO[0],spO[0],RO1,0,0,v)}
 else{const V0=E3((sO-50)/8.5),V1=E3((sO-53.2)/8.7);if(V0>0)guida2(amO[0],[OA,...OV],V0,3.76,dt);else{guida2(amO[0],[[OX+2,-3.6],OA],1,3.76,0)}if(V1>0)guida2(amO[1],[OB2,[66,-3.6],...OV],V1,3.76,dt);else guida2(amO[1],[[95,-13.6],[89.5,-15.2],[85.2,-16.9],[83.5,-15.4],[83.4,-8],[80.8,-4.2],[OX+3,-3.6],OB2],E3(F3(q,.7,.85)),3.76,dt);
  /* le ambulanze partono solo con la persona nel vano e i portelloni chiusi */const C=[33,36].map((t0,i)=>{const k=i?3:0,A=amA[i];if(sO<t0||sO>t0+13.4){A.visible=false;return 0}A.position.copy(amO[i].position);A.rotation.copy(amO[i].rotation);const c=imbarca('ospedale'+i,A,barO[k],spO[k],acO[i],i?O2:O1,sO-t0,6.5,dt,i?-1:1);A.visible=true;return c});if(sO<33){delete CARICHI.ospedale0;delete CARICHI.ospedale1}amO[0].visible=!amA[0].visible&&V0<1;amO[1].visible=q>.7&&!amA[1].visible&&V1<1;
  if(sO>32&&regiaAutomatica()&&dt>0&&PA.s!==1)Object.assign(D,sO<41.2?{x:67.2,y:4.6,z:-3,r:13*quanto(sel),t:GIR(D.t,1.15,1),p:.86}:sO<49.6?{x:74.4,y:4.6,z:-3,r:13*quanto(sel),t:GIR(D.t,1.15,1),p:.86}:{x:69,y:4.8,z:-4,r:21*quanto(sel),t:GIR(D.t,.1,1),p:.9});
  /* le due barelle: dal pronto soccorso al punto di raccolta */if(sO<33){spinge(barO[0],spO[0],RO1,F3(q,.52,.72),dt,1);barO[0].gambe.scale.y=1}if(sO<36){spinge(barO[3],spO[3],RO2,F3(q,.6,.8),dt,1);barO[3].gambe.scale.y=1}if(sO>46.5)barO[0].visible=spO[0].g.visible=false;if(sO>49.5)barO[3].visible=spO[3].g.visible=false;acO.forEach((w,i)=>{if(sO<33+i*3)vo2(w,i?[[OX+.6,-2.4],[71,-1.6]]:[[OX-5.6,-4.9],[70.6,-1.4]],F3(sO,28,31),dt,0,3.75,sO>28);else if(sO>47+i*3)w.g.visible=false})}
 /* ultimo piano: due letti attraversano la porta tagliafuoco, poi il personale li porta giù dal vano protetto sul retro ed escono da dietro l'edificio, a est: mai sulla scala di chi cammina */
 [1,2].forEach(i=>{const y=OY+2*OH,e=i-1,P=[[OX-(e?3.2:1.6),y,OZ-.5],[OX-.6,y,OZ+.1],[OX+1.2,y,OZ+.1],[OX+(e?1.7:4),y,OZ-(e?.5:.3)]],t1=.36+e*.055;if(!n||q<t1)spinge(barO[i],spO[i],P,n?F3(q,.12+e*.08,.27+e*.07):0,dt,1);else if(q<.48+e*.075)spinge(barO[i],spO[i],[P[3],[OX+(e?3:4.3),y,OZ-.5],[OX+4.5,y,OZ-.75],[OX+4.55,y,OZ-1.4],[OX+4.55,y,OZ-3.4]],F3(q,t1,t1+.1),dt,q<t1+.1);else spinge(barO[i],spO[i],[[OX+7.4,OY,OZ-2.9],[OX+8.8,OY,OZ-2.9],[OX+9.3,OY,OZ-2.3],[OX+9.3,OY,OZ+4.6],[OX+9.1,OY,OZ+6.4],[OX+8.6,OY,OZ+7.1],[OX+(e?7.7:5.5),OY,OZ+7.2]],F3(q,.48+e*.075,.7+e*.065),dt,1)});
 /* chi cammina: scala di emergenza */camO.forEach(w=>{const i=w.i,f=i%2?2:1,y=OY+f*OH,S2=[[OX+1.6+(i%3)*1.1,y,OZ+.9],[OX+5.6,y,OZ+(f===2?.3:.7)]],P=f===2?[...S2,[OX+6,y,OZ+.3],[OX+8.5,OY+OH,OZ+.3],[OX+8.5,OY+OH,OZ+1.15],[OX+6,OY,OZ+1.15],[OX+5.4,OY,OZ+4],[OX+2.6+(i%4)*.75,OY,OZ+8.4+floor(i/4)*.8]]:[...S2,[OX+8.5,OY+OH,OZ+.7],[OX+8.5,OY+OH,OZ+1.15],[OX+6,OY,OZ+1.15],[OX+5.4,OY,OZ+4],[OX+2.6+(i%4)*.75,OY,OZ+8.4+floor(i/4)*.8]];const k=n?F3(q,.3+i*.022,.56+i*.026):0;vo2(w,P,k,dt,k>=1?PI*.95:.2,OY)});
 ATTO.forEach((w,i)=>{w.pos0=1;const P=[[OX+(i?2.5:1.1),OZ+.9],[OX-1.6,OZ+1.25],[OX-3.1,OZ+1.4],[OX-3,OZ+4.4],[OX+1.2+i*.8,OZ+7.4],[OX+3.4+i*.75,OZ+10]],k=n?F3(q,.12+i*.03,.34+i*.03):0;w.f.userData.sed=1;vo2(w,P,k,dt,k>=1?PI*.95:0,OY);if(k>=1){w.f.visible=false;w.g.visible=true}});
 sedO.forEach((g,i)=>spinge(g,spS[i],[[OX+(i?3.6:-.8),OZ+1.1],[OX+(i?2:-1.6),OZ+2.8],[OX+(i?1.8:-1.2),OZ+5],[OX+(i?.9:.1),OZ+8.4+i*.9]],n?F3(q,.5+i*.05,.72+i*.05):0,dt,1,.55));
 vo2(capO[0],[[OX+4.4,OZ+4.4],[OX+2.6,OZ+7.2]],n?F3(q,.3,.4):0,dt,.4);vo2(capO[1],[[OX+.6,OZ+4.4],[OX+.5,OZ+7.4]],n?F3(q,.08,.16):0,dt,.2,OY);vfO.forEach((w,i)=>vo2(w,[[67.2+i*.6,-2.6],[OX-3.6,OZ+4.4],[OX-3.9,OZ+1.4],[OX-5.05,OZ+1.1-i*1]],F3(q,.2+i*.02,.34+i*.02),dt,0,3.75,v&&n&&q>.17&&q<.9))},{arr:.093,cam:{1:{x:OX,y:OY+3.2,z:OZ+2,r:17.5,t:.02,p:1.16},3:{x:OX+1.5,y:OY+1.8,z:OZ+5,r:21,t:.15,p:1.0}}});

/* ===== 28 Maxi-incidente ===== */
/* nella curva ovest il guardrail nord segue la strada (stessa distanza dal centro della curva disegnata), quello sud resta sul prato; fra x -6 e x -2 il guardrail sud sta a 2 m dal centro
   della curva, fuori dall'asfalto largo 3,6 m, e a x -2 si raccorda con il tratto dritto; ogni tratto unisce i suoi due paletti */
const zcI=x=>{const t=(38-Math.sqrt(1444-12*(x+25)))/6;return 71.7+7.4*t-4.1*t*t},gzI=(z,x)=>x>=-2?z:z>74?(x>=-6?z:zcI(x)+78-zcI(-6)):x>=-6?zcI(x)-2:z-(-6-x)*.42;
nb(S,b=>{const y=3.74;for(const z of[72.75,78])for(let x=-14;x<34;x+=2){if(z<74&&x>21&&x<27||z>74&&x>27)continue;const a=gzI(z,x),c=gzI(z,x+2),m=(a+c)/2;b.cyl('#9aa3ab',x,H(x,a)-.1,a,.05,.62);/* varco nel guardrail sud davanti al posto medico avanzato (x da 4 a 6): le barelle passano di qui, mai sopra la barriera */if(z<74&&x===4)continue;b.box('#c9ced3',x+1,H(x+1,m)+.32,m,hypot(2,c-a)+.05,.2,.06,-Math.atan2(c-a,2))}
 /* posto medico avanzato */for(let i=0;i<2;i++){const x=3.2+i*3.3;b.box('#f4f6f8',x,y,68.3,3,.06,2.8);b.box('#1f5fbf',x,y,66.95,3,1.5,.08);b.box('#1f5fbf',x-1.5,y,68.3,.08,1.5,2.8);b.a('tet','#2b6fd1',x,y+1.5,68.3,3.2,.9,3);b.box('#f4f6f8',x,y+.3,67.9,.6,.06,1.4)}});
/* Veicoli incidentati separati dalla strada: possono essere rimossi a fine intervento. */
const YI=3.74,VEI=[[9.1,75.6,.55,0],[11,74.6,2.5,b=>{auto(b,0,0,0,0,'#3b6ea5');b.box('#274c74',.86,.2,.1,.3,.28,.6,-.3)}],[13.6,76,.16,b=>{furgone(b,'#e8e6df','#8b949c');b.box('#e8e6df',.45,1.33,0,.24,.15,.86)}],[16.2,74.2,PI,b=>auto(b,0,0,0,0,'#d9d4c7')]].map(([x,z,r,f])=>{const g=gr(x,YI,z);g.rotation.y=r;if(f)nb(g,f);return{g,x,z,r}});
const VETRI=gr(0,0,0);nb(VETRI,b=>{for(let i=0;i<26;i++)b.a('ico','#dfeaf2',8.4+ha(i,1)*4.6,YI+.03,74+ha(i,4)*2.6,.07,.04,.07,0,i);b.a('tet','#ff2020',18.9,YI+.02,73.6,.5,.5,.12)});
/* soccorso stradale: due carri attrezzi arrivano in retromarcia, caricano un'auto ciascuno sul pianale e ripartono in avanti */
const CARRI=[0,1].map(i=>{const g=gr(0,-60,0);nb(g,b=>{camion(b,'#f2b134');b.ru[0].ing=[-1.85,1.74,.58];b.box('#5b646b',-.55,.46,0,2.55,.1,1.02);for(const q of[-1,1])b.box('#f2b134',-.55,.54,q*.5,2.55,.08,.05);b.box('#f2b134',.68,.5,0,.08,.75,.96);b.box('#ff8a1f',1.2,1.46,0,.24,.16,.84);b.a('cyl','#33302c',.5,.66,0,.12,.5,.12,PI/2)});for(const q of[1,-1])pann(g,fianco('carro',1.6,.2,(g,w)=>testo(g,'SOCCORSO STRADALE',w/2,.1,.15,'#1b2733',1.5)),-.55,.4,.56*q,q>0?0:PI);return g});
const bordoWI=curvaS(NUOVE[0]).filter(([x,z])=>x<-31&&hypot(x,z)<96).reverse(),bordoEI=curvaS(NUOVE[0]).filter(([x,z])=>x>29&&hypot(x,z)<96).reverse();
const SPAZ=(b,x,y,z)=>{b.a('cyl','#8a5a36',x-.1,y-.12,z+.1,.02,.95,.02,.8);b.box('#c98a2b',x-.1,y-.55,z+.4,.42,.12,.1)},OPS=[0,1].map(i=>fg({c:'#ff7a1a',g:'#34435e',v:'#e8e23a',st:'#dfe3e8',e:'#ffffff',...(i?{}:{ma:SPAZ})},i?'ind':'spa'));
const VIAI=[[-.4,75.69],[-.9,75.66],[-5.4,75.66],[-8.2,74.9],[-10.4,73.9],[-12.4,72.9],[-14.6,72.3],[-20.3,71.8],[-27,70.9],...bordoWI];
/* g: carro, d: auto con posto di partenza; arriva a t0 in retromarcia in (x0,z0), rivolto a ovest, carica e riparte a t1 */
const morbido=k=>k*k*(3-2*k),carica=(g,d,x0,z0,t0,t1,Via,u,s,dt,lato=0,vel=1)=>{/* chi è sul pianale non poggia sull'asfalto: lo sa anche il controllo dei mezzi */const Vc=g.Vc||(g.Vc=[[...Via.slice().reverse(),[x0-2,z0+.02],[x0,z0]],[[x0,z0],[x0-2,z0+.02],...Via]]),[Pa,Pv]=Vc,k=morbido(cl((u-t0)/11)),v=morbido(cl((u-t1-1)/10));
 g.visible=s&&u>t0&&v<1;if(v>0)guida2(g,Pv,corsaK(Pv,v),undefined,dt);else guida2(g,Pa,corsaK(Pa,k),undefined,k>0&&k<1?dt:0,PI,undefined,1);
 /* l'auto sale sul pianale tirata dal verricello */const c=morbido(cl((u-t0-11.2)/4)),X=x0+.62;d.g.userData.rimorchiata=c>0;
 if(c<=0){d.g.position.set(d.x,YI,d.z);d.g.rotation.set(0,d.r,0)}else if(v<=0){const a=cl(c/.45),b=cl((c-.45)/.55),r=lato?PI:0,xa=x0+2.95;d.g.position.set(mix(mix(d.x,xa,a),X,b),YI+.44*ss(0,.7,b),mix(d.z,z0,a));d.g.rotation.set(0,mix(d.r,r,a),0)}
 else{const y=g.rotation.y;d.g.position.set(g.position.x-cos(y)*.62,g.position.y+.44,g.position.z+sin(y)*.62);d.g.rotation.set(0,y+(lato?0:PI),0)}
 return v};
/* u: secondi dopo la consegna in ospedale */
function sgombero(u,dt,s){const E3=morbido;
 CARRI.forEach((g,i)=>{const d=VEI[i],v=carica(g,d,i?7:4.6,i?74.9:75.6,i?27.5:1,i?43:16.5,VIAI,u,s,dt,i);
  d.g.visible=!s||v<1});
 /* gli altri due veicoli possono muoversi da soli: escono con il traffico che riprende */
 [2,3].forEach((j,i)=>{const d=VEI[j],k=E3(cl((u-(i?55.5:60))/11)),P=d.P||(d.P=i?[[d.x,d.z],[11,74.4],[7.5,75.4],[4,75.66],...VIAI]:[...Array.from({length:9},(_,j)=>[d.x+.95*sin(j*PI/8),d.z-.95*(1-cos(j*PI/8))]),[11,74.5],[7.5,75.4],[4,75.66],...VIAI]);if(k>0)guida2(d.g,P,corsaK(P,k),undefined,dt);else{d.g.position.set(d.x,YI,d.z);d.g.rotation.y=d.r}d.g.visible=!s||k<1});
 VETRI.visible=!s||u<22;BLOCCOI.visible=s&&u<53&&EV.incidente.q>.08;
 vo2(OPS[0],u<23.4?[[7,73.4],[7.6,75],[9,76.5],[11.7,76.4]]:[[11.7,76.4],[9.5,76],[9.3,73.8],[5.4,73.8]],u<23.4?cl((u-13)/7):cl((u-23.4)/4.6),dt,PI/2,YI+.02,s&&u>7&&u<28);vo2(OPS[1],u<25?[[4.6,74.1],[6.6,73.7]]:[[6.6,73.7],[4.9,73.8]],u<25?cl((u-6.4)/2):cl((u-25)/1.8),dt,.2,YI+.02,s&&u>6.4&&u<26.8);
 CODO.forEach((g,i)=>{const e=EV.incidente.q,x=24.2+i*2.7,stop=21.5+i*2.7,k=F3(e,.02+i*.012,.1+i*.012),v=E3(cl((u-65-i*1.8)/11));if(v>0){const P=g.Pu||(g.Pu=[[stop,75.25],[stop-4,75.5],[4,75.66],...VIAI]);guida2(g,P,corsaK(P,v),undefined,dt)}else guida2(g,g.Pe||(g.Pe=[...bordoEI,[27.6+i*.8,75.05],[stop,75.25]]),frena(k*(g.Le||(g.Le=lun(g.Pe)))*1.12,g.Le)/g.Le,undefined,dt);g.visible=s&&e>.02&&v<1})}
/* Segnalazioni mobili, coda arrestata a monte e pattuglie dedicate. */
const BLOCCOI=gr(0,0,0);nb(BLOCCOI,b=>{for(const[x,z]of[[20,73.8],[20,75],[20,76.5],[20,77.4],[-6.2,73.2],[-3,74.72],[-3,77.35]]){b.box('#f4f6f8',x,3.75,z,.34,.05,.34);b.a('con','#ff7a1a',x,3.96,z,.15,.4,.15);b.cyl('#fff',x,3.98,z,.09,.07)}});
const CODO=Array.from({length:3},(_,i)=>{const g=gr(0,-60,0);nb(g,b=>auto(b,0,0,0,0,['#315a91','#d7d9de','#a75b32'][i]));return g});
const AGI=[fg(DPS,'av'),fg(DPL,'av')];
/* Il decollo sanitario avviene soltanto dopo la presa in carico; elicottero distinto da quello di montagna. */
const ELIINC=elis.clone(true);S.add(ELIINC);elis.name='elisoccorso';ELIINC.name='elisoccorso';const rotINC=ELIINC.children[elis.children.indexOf(palE)];
/* piazzola lontana dalla tenda del posto medico avanzato */const EIY=H(9.5,60.6)+1.08,LANDI=gr(9.5,H(9.5,60.6)+.06,60.6);
nb(LANDI,b=>{b.cyl('#dfe3e8',0,0,0,2.7,.035);b.cyl('#45505c',0,.035,0,2.5,.04);for(const x of[-.48,.48])b.box('#fff',x,.08,0,.2,.04,1.4);b.box('#fff',0,.08,0,1.1,.04,.2)});
const HMED=fg({...medO,c:'#d3202a',g:'#d3202a',v:'#f4f6f8'},'man'),RICEVI=fg(infO,'man'),BARH=barella(cit(5),'#f2c94c'),SPH=fg({...medO,c:'#d3202a',g:'#d3202a'}),SP2H=fg(infO);
const VERDI=[fg(cit(2)),fg(cit(3))],BARG=barella(cit(4),'#f2c94c'),SG1=fg(MISE),SG2=fg({...MISE,lu:1}),ACCOGLI=fg({...DCR},'ind');
cassa('POSTO MEDICO AVANZATO',4.6,.42,4.85,5.42,69.86,0,'#d3202a');
const FER=[[10.3,78.9,'v','sed'],[11.6,79,'v','tel'],[8,73.7,'g','sed'],[12.4,73.6,'r','']].map(([x,z,c,k],i)=>{const g=gr(x,3.76,z);nb(g,b=>{if(!k){b.in(0,.16,.5,0,1,-PI/2);persona(b,0,0,0,0,{...cit(i+2),fermo:1,k:''});b.out();b.box('#f2c94c',0,.12,.1,.5,.16,.8)}else persona(b,0,0,0,i<2?2.8:.3,{...cit(i+2),k})});const m=new T.Mesh(G.sph,new T.MeshBasicMaterial({color:{v:'#1fd05a',g:'#ffd21f',r:'#ff2038'}[c],toneMapped:false}));m.position.set(x,k?5.15:4.8,z);m.scale.setScalar(.17);S.add(m);return{g,m,i}});
const TRI=fg(MISE,'gin'),MED=[fg({...DCR},'man'),fg({...MISE,lu:1},'man')],BAI=barella(cit(9)),BAS=fg(MISE),BAR2=barella(cit(5),'#f2c94c'),BAS2=fg(DCR),amI=gr(0,-60,0);MEZZI.mis(amI);
/* uscita dell'ambulanza verso l'ospedale: parcheggio sulla banchina lontano dal guardrail sud, mezzo giro (raggio 1,15) che lascia almeno 20 cm da guardrail, Croce Rossa e Vigili del fuoco,
   poi corsia libera a z 75,66, centro del varco fra i coni a x -3 (largo 1,5 m: 22 cm per lato), e nella curva resta fra i due guardrail */
const USCAMB=[[1.54,74.066],[1.764,74.088],[1.98,74.154],[2.179,74.26],[2.353,74.403],[2.496,74.577],[2.602,74.776],[2.668,74.992],[2.69,75.216],[2.668,75.44],[2.602,75.656],[2.496,75.855],[2.353,76.029],[2.179,76.172],[1.98,76.278],[1.764,76.344],[1.54,76.366],[1.04,76.316],[.44,76.116],[-.06,75.886],[-.4,75.69],[-.9,75.66],[-5.4,75.66],[-8.2,74.9],[-10.4,73.9],[-12.4,72.9],[-14.6,72.3],[-20.3,71.8],[-27,70.9],...bordoWI];
const KINC=varco('incidente',VEI[0].g,9.1,75.6,.55,'#c0392b',cit(9),[[[7.65,76.1],[7.7,76.9],[8.6,77.5]],[[7.65,75.4],[7.7,76.9],[9.5,77.5]],[[6.4,76.6],[7.4,77.4]],[[3.1,74.4],[3,76.9],[4.3,77.2],[7.2,77]]],BAI);KINC.vuota=barella(0);nb(VEI[0].g,b=>b.box('#8a1f18',.86,.2,0,.3,.3,.7,.3));
scena('incidente',64,[.08,.205,.41,.48,.60,.71,.83,.94],['Tamponamento fra più mezzi. Chi può uscire senza rischi si mette al sicuro e chiama il 112.','Arrivano i soccorsi: sulle strade di competenza la Polizia regola la viabilità, protegge la scena e ferma il traffico.','I Vigili del Fuoco mettono in sicurezza i mezzi e liberano la persona incastrata.','Il personale sanitario valuta ogni ferito e, in questo esempio, identifica priorità rosso, giallo e verde.','Al posto medico avanzato i sanitari assistono i feriti e preparano i trasferimenti. La Centrale sanitaria dispone l’elisoccorso per un ferito critico.','L’elicottero sanitario atterra in una zona autorizzata, protetta e libera da persone e ostacoli.','Il ferito viene trasferito a bordo dopo la valutazione sanitaria. Gli altri proseguono in ambulanza o ricevono le cure necessarie.','L’elisoccorso raggiunge l’ospedale indicato dalla Centrale e consegna il paziente al personale sanitario.','Finiti i soccorsi e i rilievi, i mezzi ripartono. Il soccorso stradale carica le auto danneggiate e pulisce la strada.'],(q,t,dt,v,n)=>{
 const s=!!(n&&v);/* estricazione: 13 secondi, dalla messa in sicurezza alla barella */const TK=calmo?-99:(q-.205)*64;estrai(KINC,s?TK:-99,dt,s&&q<.6,q>=.41);if(q>=.6||!s)KINC.dentro.visible=!s;if(!s)KINC.vuota.visible=false;if(s&&TK>-3&&TK<13&&regiaAutomatica()&&dt>0)Object.assign(D,{x:9.1,y:4.6,z:76.4,r:(TK<0?14:9.6)*quanto(sel),t:GIR(D.t,.3,1),p:.98});/* il soccorso stradale entra solo quando i mezzi di soccorso sono ripartiti: la strada è una sola */const u=max(0,(EV.incidente.u||0)-17);sgombero(u,dt,s);
 AGI.forEach((w,i)=>{const P=i?[[27.4,72.2],[23.6,72.6],[20.7,72.35]]:[[22,77.75],[21.5,77.95],[20.7,78.35]];vo2(w,P,F3(q,.08,.19),dt,i?-1.4:1.55,3.76,s&&q>.08)});
 FER.forEach(f=>{const via=f.i===3?q>.48:f.i===2?q>.60:q>.56;f.m.visible=s&&q>.38+f.i*.028&&!via;f.g.visible=!s||!via});
 /* il sanitario del triage parte accanto al muso della Misericordia, fuori dal mezzo */{const P=[[3.4,73.95],[7.3,74],[8.3,73.1],[10.2,72.98],[11.5,73],[10.2,72.98],[8.3,73.1],[7.3,74],[7.65,76.9],[9.9,77.35],[11.7,77.3]];vo2(TRI,P,F3(q,.32,.49),dt,.4,3.76,s&&q>.22&&q<.72)}
 /* la barella del ferito incastrato: corsia nord fra i Vigili del fuoco e il guardrail, a ovest del mezzo dei Vigili del fuoco, varco nel guardrail sud, sosta davanti alla tenda
    del posto medico avanzato (60% del percorso), giro sul prato, di nuovo il varco e arrivo accanto alla Misericordia, sull'asfalto: almeno 20 cm da mezzi, persone e guardrail */
 const P1=[[8.4,77.35],[5.1,77.33],[4.15,77.12],[3.45,76.72],[3.2,76.15],[3.2,75.2],[4.99,73.5],[4.99,71.45],[4.35,70.55],[3.3,70.3],[2.25,70.5],[1.85,71.05],[2.3,71.72],[3.95,71.78],[4.99,72.65],[4.99,73.4],[3.7,74.6],[2.9,75.15],[1.2,75.17]];
 if(!s||q>=.41)spinge(BAI,BAS,P1,q<.60?F3(q,.41,.51)*.6:.6+.4*F3(q,.60,.71),dt,s&&q>=.41&&q<.72);
 spinge(BAR2,BAS2,[[12.2,73.25],[8.3,73.1],[5.3,73.4],[4.99,72.6],[5.1,71.6],[6.2,70.7],[6.6,69.3]],F3(q,.48,.57),dt,s&&q>.48&&q<.72);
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
 const P0=[9,20,43],A=[9.5,EIY,60.6],B=[OX+7,OY+1.08,OZ+10.6],up=E3(F3(q,.775,.84)),down=E3(F3(q,.84,.915)),in1=E3(F3(q,.60,.68));
 let p=[mix(P0[0],A[0],in1),mix(P0[1],A[1],in1),mix(P0[2],A[2],in1)];
 if(q>=.775&&q<.84){p=[mix(A[0],B[0],up),mix(A[1],28,sin(up*PI/2)),mix(A[2],B[2],up)]}
 else if(q>=.84){p=[B[0],mix(28,B[1],down),B[2]]}
 ELIINC.visible=s&&q>.60;ELIINC.position.set(...p);/* nel decollo la camera segue l'elicottero, agganciata al suo centro */if(s&&q>.775&&q<.84&&dt>0&&regiaAutomatica()){D.x=C.x=p[0];D.y=C.y=p[1];D.z=C.z=p[2];D.r=max(D.r,22)}{const rv=Math.atan2(-(B[2]-A[2]),B[0]-A[0]);/* all'ospedale atterra con il muso verso l'edificio: chi aspetta arriva dal davanti e di lato, mai dalla coda */ELIINC.rotation.y=q>.775&&q<.84?rv:q>=.84?GIR(rv,-2.6,E3(F3(q,.84,.9))):-.2}if(rotINC)rotINC.rotation.y=t*(q>.60&&q<.918?22:0);
 LANDI.visible=s&&q>.58&&q<.94;
 /* a elicottero fermo l'equipe raggiunge il posto medico avanzato dal lato aperto della tenda: uno davanti e uno dietro la barella */
 vo2(HMED,[[9.4,63],[9,65.5],[8.4,67.6],[7.31,68.67]],F3(q,.68,.715),dt,-2.3,H,s&&q>.68&&q<=.72);
 vo2(SPH,[[9.9,63.1],[9.7,66],[9.1,70.4],[6.6,70.6],[5.89,69.93]],F3(q,.68,.72),dt,.85,H,s&&q>.68&&q<=.72);
 /* Consegna al personale ospedaliero dopo l'atterraggio. */
 /* all'ospedale due sanitari aspettano l'elicottero e portano la barella dentro, uno davanti e uno dietro */
 const ph=F3(q,.958,1),PO=[[OX+6.4,OZ+8.9],[OX+4.9,OZ+7.3],[OX+2.6,OZ+5.6]];
 /* aspettano lontano dalla piazzola finché i rotori non sono fermi */
 if(q<.958){const k=F3(q,.92,.956);vo2(RICEVI,[[OX+1.8,OZ+5.7],[OX+2.6,OZ+5.6],[OX+5,OZ+7.1],[OX+5.75,OZ+8.2]],k>0?.2+.8*k:F3(q,.885,.91)*.2,dt,.8,OY,s&&q>.885);vo2(SP2H,[[OX+.9,OZ+6.3],[OX+1.7,OZ+6.4],[OX+5.2,OZ+8.3],[OX+7.05,OZ+9.6]],k>0?.12+.88*k:F3(q,.885,.91)*.12,dt,.8,OY,s&&q>.885);BARH.visible=false}
 else{spinge(BARH,SP2H,PO,ph,dt,s);spinge(BARH,RICEVI,PO,ph,dt,s,-.95)}
 /* spinge applicato alla consegna riutilizza la stessa barella; prima dell'atterraggio mantiene la posizione al punto di carico */
 /* la barella esce dal lato aperto della tenda, non attraverso la parete */
 if(s&&q>.72&&q<.775){const P=[[6.6,69.3],[7.4,68.6],[8.5,67.4],[9.2,64.2],[9.6,60.9]];if(!BARH.visible)BARH.rotation.y=BAR2.rotation.y;spinge(BARH,SPH,P,F3(q,.72,.775),dt,true);spinge(BARH,HMED,P,F3(q,.72,.775),dt,true,-.95)}
 if(!s||q<=.72||q>=.775&&q<.958)BARH.visible=false;
 },{arr:.08,cam:{2:{x:10,y:4.7,z:75.2,r:22,t:.12,p:.93},3:{x:10,y:4.6,z:75.2,r:16,t:.15,p:.95},4:{x:4,y:4.8,z:70,r:18,t:.1,p:1.02},5:{x:8.5,y:5.7,z:63.4,r:20,t:.1,p:.91},6:{x:9,y:5,z:62,r:20,t:.15,p:.95},7:{x:OX+3,y:7,z:OZ+4,r:25,t:.3,p:.93},8:{x:8,y:4.9,z:75,r:24,t:.1,p:.9}},coda:90,C:[[61,'Quando soccorsi e rilievi sono conclusi e la strada è stata liberata, gli agenti autorizzano gradualmente la ripresa del traffico.']]});

/* ===== 29 Ordigno bellico ===== */
nb(S,b=>{const y=3.72;b.cyl('#6b4a2c',-74,y-.04,10,2.1,.08);b.cyl('#4f3620',-74,y-.02,10,1.5,.08);for(let i=0;i<16;i++){const a=i/16*TAU;if(a>1&&a<2.2)continue;b.a('ico','#8a6238',-74+cos(a)*2,y+.1,10+sin(a)*2,.42,.32,.42,0,i,0,.4)}
 /* sacchi di sabbia */for(let j=0;j<3;j++)for(let i=0;i<9;i++){const a=2.6+i*.28+j*.12;b.box(i%2?'#cbb583':'#bfa873',-74+cos(a)*2.9,y+j*.2,10+sin(a)*2.9,.72,.2,.34,-a+PI/2)}
 edificio(b,-66.4,y,8.6,-.3,3,2.8,2,{m:'#e9c98f'});edificio(b,-81.4,y,5.6,.5,2.8,2.6,1,{m:'#d98f6a'});edificio(b,-68,y,3.8,.1,2.8,2.6,2,{m:'#f0dcb4'});
 /* escavatore */b.in(-78.5,y,7.7,-.5);nota(b,[-.85,.85],.5,[-1,1,.72,3.4]);b.box('#22272d',0,0,-.5,1.9,.4,.4);b.box('#22272d',0,0,.5,1.9,.4,.4);b.box('#f2b134',0,.42,0,1.6,.6,1.1);b.box('#f2b134',.25,1,-.2,.8,.75,.6);b.box('#26313e',.3,1.1,-.2,.82,.5,.62);b.a('box','#f2b134',1.4,1.5,.25,1.9,.2,.22,0,0,.55);b.a('box','#f2b134',2.5,1.35,.25,1.5,.18,.18,0,0,-1);b.box('#5b646d',2.85,.42,.25,.5,.4,.6);b.out()});
const BOM=gr(-74,3.74,10);nb(BOM,b=>{b.a('cap','#6f7365',0,.24,0,.24,.42,.24,0,0,PI/2);b.a('cyl','#5c6053',-.98,.24,0,.22,.3,.22,0,0,PI/2);for(let i=0;i<4;i++)b.box('#5c6053',-1.05,.24-.02,0,.34,.03,.62,0,i*PI/4);b.a('cyl','#b08d2a',.78,.24,0,.08,.16,.08,0,0,PI/2)});
const nastro=gr(0,0,0);nb(nastro,b=>{const P=[[-74.6,16.2],[-76.7,16.2],[-78.6,15.5],[-79.9,14],[-80.2,12]];P.forEach(([x,z],i)=>{b.cyl('#ddd',x,3.72,z,.05,.95);if(i){const[a,c]=P[i-1],d=hypot(x-a,z-c),r=Math.atan2(-(z-c),x-a);for(let j=0;j<6;j++)b.box(j%2?'#fff':'#d3202a',mix(a,x,(j+.5)/6),4.45,mix(c,z,(j+.5)/6),d/6,.12,.03,r)}})});
const OPE=fg({c:'#ff7a1a',g:'#34435e',v:'#e8e23a',e:'#ffffff',pe:PELLE[1],h:CAP[0]},'tel'),SFO=Array.from({length:6},(_,i)=>({...fg(cit(i,{s:i===3?.72:1})),i})),VOO=[fg({...PCG},'av'),fg({...PCG,lu:1},'ind')],sedB=sedR(cit(4,{h:'#e2e2e2'})),spB=fg(PCG),ART=[[-73,11.1,PI+.5],[-74.9,8.8,.5]].map(([x,z,r],i)=>({...fg({c:'#55603f',g:'#55603f',e:'#4a5436',v:'#3f4a30',gu:'#33302c',pe:PELLE[1],h:CAP[0],s:1.1},'gin'),x,z,r,i})),busO=gr(-62.8,3.76,22);nb(busO,b=>{b.box('#1f5fbf',0,.28,0,4.4,.62,1.2);b.box('#26313e',0,.9,0,4.3,.56,1.18);b.box('#f4f6f8',0,1.46,0,4.4,.14,1.2);for(let i=0;i<6;i++)b.box('#1f5fbf',-2+i*.8,.9,0,.08,.56,1.22);b.box('#fff6cf',2.2,.45,.4,.04,.16,.2);b.box('#fff6cf',2.2,.45,-.4,.04,.16,.2);ruote(b,[-1.4,1.4],.54,.28,[-2.22,2.24,.63])});
const P9=[[-77.4,14.2],[-76,13.7],[-74.4,13.4],[-72.4,14.3],[-70,16],[-66,17.2],[-62,18.2],[-57,17.6],[-53.6,14.6],[-52.9,10.4],[-53,4.6]];P9.a=lun(P9.slice(0,3))/lun(P9);const cam9=gr(0,-60,0);MEZZI.ei(cam9);const spol=gr(0,-60,0);spol.name='carico sul mezzo';BOM.name='carico sul mezzo';nb(spol,b=>{b.box('#8a5a36',0,0,0,.6,.36,.42);b.a('cyl','#b08d2a',0,.42,0,.08,.2,.08,0,0,PI/2)});
scena('ordigno',38,[.1,.24,.46,.68,.86],['Durante uno scavo spunta una vecchia bomba. L’operaio si ferma, non la tocca, si allontana e chiama il 112.','Carabinieri e Polizia locale chiudono la zona: nessuno si avvicina.','Il giorno del disinnesco tutti escono di casa, all’ora scritta nell’ordinanza. I volontari aiutano chi ha bisogno.','Nella zona vuota restano solo gli artificieri dell’Esercito: tolgono la spoletta, la parte che può far scoppiare la bomba.','L’ordigno viene caricato con cura e portato in una cava, dove sarà fatto brillare.','Cessato allarme: lo dice il Comune. Adesso si può tornare a casa.'],(q,t,dt,v,n)=>{
 const s=!!(n&&v);vo2(OPE,[[-75.6,11.6],[-72.6,13.6],[-70.4,16.8]],s?F3(q,.02,.07):0,dt,1.4,3.74,!s||q<.3);nastro.visible=s&&q>.11&&q<.94;
 const via=E3(F3(q,.68,.72)),car=q>.76;BOM.visible=!s||q<.8;BOM.position.set(-74,3.74+(s?1.2*E3(F3(q,.7,.74)):0),10+(s?2.4*E3(F3(q,.735,.785)):0));BOM.rotation.z=0;void via;
 SFO.forEach(w=>{const i=w.i,a=i%2?[-66.2,10.8]:[-67.4,6],P=[a,...(i%2?[]:[[-69,6.2],[-69.1,9.5],[-68.6,11.2]]),[-66.4,12],[-65.6,14.6],[-65.8,17.2],[-64+(i%3)*.7,20.6+floor(i/3)*.4]],k=F3(q,.25+i*.022,.4+i*.022)-F3(q,.88+i*.008,.97+i*.004);vo2(w,P,s?k:0,dt,q>.88?-2:.6,3.75,1)});VOO.forEach((w,i)=>vo2(w,[[-66.6+i*.8,18.6],i?[-65.4,16.8]:[-66.6,12.8]],F3(q,.2,.26),dt,i?-2.4:-.6,3.75,s&&q>.12&&(q<.45||q>.86)));spinge(sedB,spB,[[-66,11],[-65.9,14],[-65.3,18.6],[-65,20.4]],s?F3(q,.3,.44)-F3(q,.88,.98):0,dt,1,.55);spB.g.visible=!!s&&q>.24;
 ART.forEach(w=>{const P=[[-77.4,11.2],[-76.2,11.9],[-75.2,11.9],[w.x,w.z]],k=F3(q,.46,.52)-F3(q,.76,.82);vo2(w,P,k,dt,w.r,3.76,s&&q>.44&&q<.83)});spol.visible=s&&q>.6&&q<.83;spol.position.set(-72.2,3.76,11.9);
 /* il camion dell'Esercito aspetta fuori dalla zona dall'inizio e alla fine si ferma nella cava */{const F=PA.id==='ordigno'&&PA.f&&PA.f[2],via=q>.68;cam9.visible=!!s&&(via||!F);if(F&&PA.s===2)F.g.visible=!(s&&via);guida2(cam9,P9,q<.79?P9.a*E3(F3(q,.68,.73)):mix(P9.a,1,E3(F3(q,.8,.95))),undefined,dt)}},{arr:.1,cam:{2:{x:-68,y:4.6,z:13.6,r:17,t:.35,p:.98},3:{x:-74,y:4.4,z:10.6,r:10.5,t:.25,p:.96},4:{x:-73,y:4.6,z:12,r:15,t:.2,p:.98},5:{x:-68,y:4.8,z:12.5,r:18,t:.3,p:.98}}});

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
const GIMB=[[48.6,3.8,-46.6],[49,3.8,-45]].map(p=>[p[0],p[2]]);const AMG=gr(0,-60,0),AMGO=gr(0,-60,0),acG=fg({...MISE,lu:1}),GDUR=52;AMG.name='ambulanza grotta aperta';AMGO.name='ambulanza grotta';ambulanza(AMG,true);MEZZI.mis(AMGO);AMGO.visible=false;AMG.visible=false;
scena('grotta',GDUR,[.0692,.166,.277,.4015,.5677,.74],['Uno speleologo è caduto in un pozzo. L’amico non scende: gli parla, esce e chiama il 112.','Arriva il Soccorso speleologico, con chi conosce le grotte e sa muoversi con le corde.','Montano il treppiede e scendono in due. Uno resta sempre in contatto con chi è in superficie.','Sotto lo curano, lo tengono al caldo e lo sistemano sulla barella.','Si risale piano, senza scosse: in una grotta vera possono servire molte ore.','Fuori! I soccorritori della Misericordia lo portano all’ambulanza.','La persona sale a bordo con un soccorritore. Poi si chiudono i portelloni.'],(q0,t,dt,v,n)=>{const sG=calmo&&n?28:q0*GDUR,q=min(1,sG/36),s=!!(n&&v);if(v){luceG.position.set(60,5.4,-53);luceG.distance=9}luceG.intensity=v?26:0;
 const SAL=[[46.8,3.85,-53.4],[47.6,3.9,-54.2],[55,GQ+.02,-54.2]];vo2(AMI,[[59,GQ,-53.6],[57.6,GQ,-54.6],[57.1,GQ,-55.3]],s?F3(q,.03,.07):0,dt,.3,GQ,1);
 SPE.forEach(w=>vo2(w,[...SAL,[[57.6,59.1,61.6,56.6][w.i],GQ,[-55,-53.6,-54.6,-54.2][w.i]]],F3(q,.12+w.i*.018,.26+w.i*.018),dt,[1.4,1.3,-1.4,.3][w.i],GQ,s&&q>.1));
 CAL.forEach(c=>{const g=E3(F3(q,.28+c.i*.05,.4+c.i*.05)),su=E3(c.i?F3(q,.7,.85):F3(q,.6,.78)),in1=s&&q>.27+c.i*.05,y=mix(GQ+.1,3.98,g),gi=g>=1;let yy=y,x=60.15+(c.i?-.5:.5);const sa1=c.i?q>.69:q>.59;if(gi&&!sa1)x=mix(x,c.i?60.7:61.2,F3(q,.41+c.i*.05,.45+c.i*.05));if(gi&&sa1)yy=mix(3.98,GQ-(c.i?0:.3),su);c.s.visible=in1&&(!gi||sa1)&&q<(c.i?.87:.8);c.t.visible=in1&&gi&&!sa1;c.s.position.set(x,yy,-54.1);c.t.position.set(x,3.98,-53.7);c.s.rotation.y=.4;c.t.rotation.y=1.3;const f=fune[c.i],top=GQ+1.75;f.visible=in1&&q<(c.i?.87:.82);/* la corda finisce sull'imbracatura */const ya=yy+(gi&&!sa1?.45:.62);f.position.set((60.15+x)/2,(top+ya)/2,-54.18);f.rotation.z=-Math.atan2(60.15-x,top-ya);f.scale.set(.018,max(.05,hypot(60.15-x,top-ya)),.018)});
 const su=E3(F3(q,.6,.78));CAD.visible=!s||q<.5;const fuo=q>.8;if(!fuo){BAG.visible=s&&q>=.5;BAG.position.set(q<.59?61.4:60.15,mix(4,GQ+.1,su),-54.2);BAG.rotation.y=q<.59?1.2:.2;BAG.rotation.x=0;BGS.g.visible=false}else spinge(BAG,BGS,[[60.15,GQ+.02,-53],[57,GQ+.02,-53.2],[55,GQ+.02,-54.2],[47,3.9,-54.2],[47.2,3.85,-52],[48.6,3.8,-46.6]],F3(q,.82,.98),dt,!!s);if(fuo){/* sul sentiero in discesa la barella segue il pendio */BAG.rotation.order='YXZ';BAG.rotation.x=.657*ss(46.9,47.9,BAG.position.x)*(1-ss(54.2,55.2,BAG.position.x))}
 /* dalla cima all'ambulanza l'inquadratura segue la barella */if(s&&fuo&&BAG.visible&&q0<.74&&regiaAutomatica()&&dt>0&&PA.s!==1)Object.assign(D,{x:BAG.position.x,y:max(4.6,BAG.position.y),z:BAG.position.z,r:17*quanto(sel)});
 {const f=PA.id==='grotta'&&PA.s===2&&PA.f&&PA.f[1],car=s&&!calmo&&sG>=35.4;if(car){if(f&&f.g.visible){AMG.position.copy(f.g.position);AMG.rotation.copy(f.g.rotation);f.g.visible=false}else if(!AMG.visible&&!f){AMG.position.set(SPED.grotta.m[1][1],HM(SPED.grotta.m[1][1],SPED.grotta.m[1][2])+.03,SPED.grotta.m[1][2]);AMG.rotation.set(0,SPED.grotta.m[1][3],0)}for(const o of PRES.grotta||[])if(o.mezzo&&hypot(o.position.x-AMG.position.x,o.position.z-AMG.position.z)<2)o.visible=false;AMG.visible=true;imbarca('grotta',AMG,BAG,BGS,acG,GIMB,sG-35.4,3,dt)}else{AMG.visible=false;acG.g.visible=false;if(CARICHI.grotta)delete CARICHI.grotta}}},{arr:.0692,cam:{2:{x:60,y:6.9,z:-53.5,r:13,t:-.12,p:1.3},5:{x:55,y:6.4,z:-51.5,r:17.5,t:-.15,p:1.15},6:{x:50.4,y:4.9,z:-45.4,r:13,t:-.35,p:1.02}}});

/* ===== 31 Sedi del soccorso ===== */
const USA=[['mis',.1,.2],['vvf',.26,.36],['ps',.41,.52],['cc',.45,.55],['gdf',.55,.68],['pl',.58,.71],['cri',.755,.84],['sa',.775,.86],['ingv',.795,.88],['ei',.815,.9]],USCI={};
/* i mezzi escono dalla città dalla strada a ovest: spariscono solo oltre il bordo */
const BORDOO=[[-70.4,54.1],[-73.4,56.2]],bordoE=curvaS(NUOVE[0]).filter(([x,z])=>x>28&&hypot(x,z)<96),bordoW=curvaS(NUOVE[0]).filter(([x,z])=>x<-31&&hypot(x,z)<96);
UFF.forEach(u=>{const b=BASE[u.k],v=b[1]>45?[[b[0],b[1]],[b[0]-.15,b[1]+.8],[max(-70.2,b[0]-.8),51.75],[max(-71,b[0]-2.4),52+max(0,-68.6-b[0])]]:uscita(u.k),e=v[v.length-1];USCI[u.k]=[...v,...(strada2(e,BORDOO[0],'',.75)||[BORDOO[0]]).slice(1),BORDOO[1]]});
scena('caserme',38,[.09,.25,.41,.57,.73,.92],['Al 112 arriva una chiamata. La centrale capisce che cosa serve e avvisa chi deve partire.','Parte l’ambulanza della Misericordia: cura i feriti e li porta in ospedale.','Partono i Vigili del fuoco: spengono gli incendi, liberano chi è bloccato e guidano il soccorso tecnico urgente.','Carabinieri e Polizia di Stato proteggono le persone, chiudono le zone pericolose e fanno le indagini.','La Polizia locale regola il traffico e aiuta il Comune. La Guardia di finanza lavora anche in mare e in montagna.','Nelle grandi emergenze arrivano Esercito, Croce Rossa, Soccorso alpino e i tecnici dell’INGV, che studiano terremoti e vulcani.','Tanti enti, un solo Servizio nazionale della protezione civile. E per te un solo numero: 112.'],(q,t,dt,v,n)=>{const s=!!(n&&v);UFF.forEach((u,i)=>{const[,a,b]=USA.find(x=>x[0]===u.k),P=USCI[u.k],k=s?cl((q*38-(a+.03)*38)/(corsa(P).L/11+1.5)):0;guida2(u.g,P,corsaK(P,E3(k)),k>.2?undefined:3.72,k>0?dt:0);if(k<=0)u.g.rotation.y=u.k==='ei'?0:-PI/2;u.g.visible=k<1;
  [u.w,u.w2].forEach((w,j)=>{const c=s?F3(q,a-.02+j*.012,a+.035+j*.008):0,A=t*.5+i*1.7+j*2.4,P=[[u.x-.9+j*.5,u.z+1.7],[u.x-.5+j*.9,u.z+2.25+j*.1]],m=c>0?c:0;vo2(w,P,m,dt,c>0?.4:sin(A)*.8,3.74,c<1||!s)})})});
UFF.forEach(u=>SPED.caserme=0);delete SPED.caserme;
for(const id in EV)if(!Z.find(z=>z.id===id))throw Error('scena senza luogo: '+id);
/* Viabilità durante lo sgombero e il piccolo incidente: ostacoli e persone
   restano fuori dalla traiettoria dei mezzi al lavoro. */
const BNEVE=gr(0,0,0),B112=gr(0,0,0);
for(const [g,X,Z1]of[[B112,10.5,42.4]])nb(g,b=>{for(const dz of[-.8,0,.8]){const y=H(X,Z1+dz);b.box('#fff',X,y+.02,Z1+dz,.34,.05,.34);b.a('con','#ff7a1a',X,y+.23,Z1+dz,.14,.4,.14);b.cyl('#fff',X,y+.25,Z1+dz,.08,.07)}});
const CNEVE=[0,1].map((k)=>{const g=gr(0,-60,0);nb(g,b=>auto(b,0,0,0,0,k?'#dce4ef':'#8a6c45'));return g}),C112=[0,1].map(k=>{const g=gr(0,-60,0);nb(g,b=>auto(b,0,0,0,0,k?'#e4d8c8':'#3e5b7c'));return g});
/* neve: le auto aspettano sulla strada che sale da est, dietro la barriera, e ripartono verso ovest: lo spazzaneve è fermo in fondo, oltre l'incrocio */
const VNE=[...strada2([14.6,-15.5],[0,-25.4]),...strada2([-8,-25.5],[-70.4,54.1],'',.75).slice(1),[-73.4,56.2]],LNE=lun(VNE),fermiN=[0,1].map(k=>[(3.2-k*2.9)/LNE,0]);{let k=.0;while(k<1&&lungo(VNE,k)[1]>-20.7)k+=.002;const[x,z]=lungo(VNE,k+1.7/LNE),[u,w]=lungo(VNE,k+2/LNE),r=Math.atan2(-(w-z),u-x);fermiN.forEach((f,i)=>f[0]=max(0,k-i*2.9/LNE));BNEVE.position.set(x,H(x,z),z);BNEVE.rotation.y=r;nb(BNEVE,b=>{for(const dz of[-.8,0,.8]){b.box('#fff',0,.02,dz,.34,.05,.34);b.a('con','#ff7a1a',0,.23,dz,.14,.4,.14);b.cyl('#fff',0,.25,dz,.08,.07)}})}
let pulitoN=0;const ARN=[...strada2([95,-13.6],[9.6,-18.8],'',.75)];{for(let i=0;i<=60;i++){const p=lungo(VNE,fermiN[0][0]*i/60);if(p[0]<8.4&&p[1]<-18.6&&(i===60||hypot(p[0]-ARN[ARN.length-1][0],p[1]-ARN[ARN.length-1][1])>.8))ARN.push(p)}}
const VIA112=[[-4,42.6],...strada2([-7,43.4],[-70.4,54.1],'',.75).slice(1),[-73.4,56.2]],AUTO112=[[3.4,41.9,.5,'#c0392b'],[5.6,41.1,2.6,'#e8e6df']].map(([x,z,r,c])=>{const g=gr(x,3.72,z);g.rotation.y=r;nb(g,b=>auto(b,0,0,0,0,c));return{g,x,z,r}}),TRI112=gr(6.9,3.95,42.2),CARRI2=CARRI.map(g=>{const c=g.clone(true);S.add(c);c.visible=false;return c});nb(TRI112,b=>b.a('con','#d3202a',0,0,0,.3,.5,.03));
AUTO112[0].g.clear();const FER112=cit(9,{c:'#3b8f5a'}),BA112=barella(FER112,'#9fc3e6',1),SP112=fg(MISE),AM112=ambulanza(gr(0,-60,0),true);AM112.visible=false;AM112.name='ambulanza 112 aperta';
const K112=varco('112',AUTO112[0].g,3.4,41.9,.5,'#c0392b',FER112,[[[-5.6,44.3],[1.6,44.4]],[[-5.4,44.7],[4.6,44.3]],[[-5.6,44],[1.4,44.2]],[[1.2,43],[1.9,42.9]]],BA112),VB112=[K112.BP,[.2,43.5],[-2.6,43.4],[-4,43],[-4.15,42.4]];K112.vuota=barella(0);var e112;e112=0;
/* 112: dal momento in cui i soccorsi sono sul posto */
function soccorsi112(dt,n){const z=Z.find(z=>z.id==='112'),v=sel===z,via=e112>13.4;if(!v||n<1||z.d>0&&e112<=0){if(!v||z.q<.55)e112=0;if(!v||e112<=0){estrai(K112,-99,dt,false);/* chi è già stato portato via non torna nell'auto */if(v&&(t112>0||fatto112&&!z.go))K112.dentro.visible=false;BA112.visible=SP112.g.visible=AM112.visible=K112.vuota.visible=false;delete CARICHI['112'];if(!v)return}}else if(calmo)e112=8.6;else if(arrivo())e112+=dt;
 const T=e112;if(T<=0)return;estrai(K112,T,dt,true,via);if(!via){SP112.g.visible=T>6;va(SP112,K112.BP[0]+.95,3.75,K112.BP[1],dt,-PI/2)}
 let C=0;if(via&&z.q>.02){const chiusa=CARICHI['112']&&CARICHI['112'].pronta;if(!chiusa){AM112.position.copy(amb.position);AM112.rotation.copy(amb.rotation);AM112.visible=true;amb.visible=false;C=imbarca('112',AM112,BA112,SP112,K112.aiuto[1],VB112,T-13.4,7,dt)}else{AM112.visible=BA112.visible=false;amb.visible=z.q>.02;imbarca('112',AM112,BA112,SP112,K112.aiuto[1],VB112,T-13.4,7,dt);AM112.visible=false}K112.aiuto[0].g.visible=false;if(K112.aiuto[0].f)K112.aiuto[0].f.visible=T<40}
 K112.op.forEach(w=>{if(z.go<.5&&w.f){w.f.visible=w.g.visible=false}});
 if(regiaAutomatica()&&dt>0&&z.go>.5)Object.assign(D,T<13.4?{x:3.1,y:4.5,z:42.7,r:9.8*quanto(z),t:GIR(D.t,.22,1),p:1}:{x:lato()?mix(BA112.visible?BA112.position.x:-.9,-.9,.35):-.9,y:4.6,z:42.6,r:14*quanto(z),t:GIR(D.t,-.15,1),p:.7})}
/* finché la persona non è a bordo e i portelloni non sono chiusi, i soccorsi non rientrano */
const testo112=()=>{const T=e112;return T<1.4?'I Vigili del fuoco bloccano l’auto, così non si muove. I sanitari sono già vicini.':T<8.6?'Con i loro attrezzi i Vigili del fuoco aprono un varco nella portiera.':T<13.4?'Vigili del fuoco e sanitari aiutano la persona a uscire e la mettono sulla barella.':T<25.4?'La persona è affidata ai sanitari, che la portano in ambulanza. Un soccorritore resta con lei.':'I portelloni sono chiusi: l’ambulanza può partire. L’ospedale lo sceglie la centrale.'};
{const daSede=(k,a)=>{const v=uscita(k),e=v[v.length-1];return[...v,...strada2(e,a,'',.75).slice(1)]};for(const[i,k]of[[0,'mis'],[1,'vvf']]){const P=daSede(k,[-17,43.6]);V112[i][1]=[...P,...V112[i][1].slice(2)];V112[i][2]=[...V112[i][2].slice(0,-1),...P.slice().reverse().slice(1)]}}
function viabilitaMinore(dt){
 const neve=sel&&sel.id==='neve'&&!VS.go,inc=sel&&sel.id==='112',okN=!!neve&&(PA.id==='neve'&&PA.s===2||!PA.id),okI=!!inc&&(PA.id==='112'&&PA.s===2||!PA.id);
 if(okN&&sel.q>.995)pulitoN+=dt;else pulitoN=0;
 BNEVE.visible=okN&&pulitoN<3.2;
 CNEVE.forEach((g,i)=>{const k=cl((pulitoN-3.6-i*1.8)/19),e=k*k*(3-2*k);/* la fila arriva da est quando la strada è già presidiata */const a=okN||pulitoN>0?frena(cl(((PA.id?PA.a:99)-i*.5)/9)*(ARN.L||(ARN.L=lun(ARN)))*1.05,ARN.L-i*2.9)/ARN.L:0;g.visible=okN&&k<1;if(e>0){const c=corsa(VNE);if(!g.k0){let a=0,b=1;for(let j=0;j<24;j++){const m=(a+b)/2;corsaK(VNE,m)<fermiN[i][0]?a=m:b=m}g.k0=a}void c;guida2(g,VNE,corsaK(VNE,mix(g.k0,1,e)),undefined,dt)}else guida2(g,ARN,a,undefined,a>0?dt:0)});
 /* 112: finiti i soccorsi il carro attrezzi porta via le due auto, poi gli agenti riaprono la strada */
 if(!inc||calmo)t112=0;else if(sel.go>0){if(sel.q>.9)fatto112=true;t112=0}else if(fatto112&&sel.q<=.001)t112+=dt;if(!inc)fatto112=false;
 if(inc||t112>0||!sel||AUTO112.sporco){AUTO112.sporco=inc||!sel?1:0;AUTO112.forEach((d,i)=>{const v=carica(CARRI2[i],d,i?1.9:-.6,i?41.5:42.1,i?27:.5,i?42.5:16,VIA112,t112,t112>0,dt,i);d.g.visible=v<1&&(inc||!sel)});TRI112.visible=t112<43&&(inc||!sel)}
 B112.visible=okI&&t112<55;
 /* la fila arriva dal parcheggio e riparte quando gli agenti riaprono */
 C112.forEach((g,i)=>{const v=morbido(cl((t112-55.5-i*1.8)/11)),x=12.9+i*2.9,Pf=g.Pf||(g.Pf=[[25.1-i*2.6,29.8],[25.3-i*2.3,28],[26.6,27],[28.6,27],[30.3,28.3],[31,31],[30.2,35],[28.3,38.6],[25.4,40.7],[20,41.8],[x,42.4]]),Pu=g.Pu||(g.Pu=[[x,42.4],[8,41.9],[2,41.6],...VIA112]);g.visible=!!inc&&v<1;if(v>0)guida2(g,Pu,corsaK(Pu,v),undefined,dt);else{const k=okI||t112>0?morbido(cl((PA.id?PA.a:9)*.14-i*.12)):0;guida2(g,Pf,k,undefined,k>0?dt:0)}});
 faseTesto('112',inc,!inc||calmo?'':t112>55?'La strada è libera: gli agenti fanno ripartire il traffico.':t112>0?'I soccorsi sono rientrati. Il carro attrezzi porta via le auto e gli agenti restano finché serve.':!sel.go?(fatto112?'I sanitari e i Vigili del fuoco hanno finito e rientrano.':''):e112>0?testo112():sel.q>.93?'I sanitari assistono chi è ferito. I Vigili del fuoco mettono in sicurezza le auto.':sel.q>.02?'La centrale ha mandato chi serve. La Polizia locale ferma il traffico: così si lavora senza altri pericoli.':'Chi ha visto l’incidente si ferma in un posto sicuro e chiama il 112.');
 /* il testo di stato si scrive solo quando cambia: i lettori di schermo lo leggono a ogni modifica */
 if(okN){const f=pulitoN>=3?'Dopo la verifica di percorribilità gli agenti riaprono il transito gradualmente.':sel.q>.995?'Sgombero completato. Gli agenti attendono la verifica della percorribilità.':'Il traffico resta fermo a distanza: lo spazzaneve lavora con il percorso libero.',p=$('faseV');if(p&&p.textContent!==f)p.textContent=f}
}
/* ===== casa in riva al lago: porta che si apre, stanza illuminata, cartelli del riparo e dei 30 minuti ===== */
const LC=[-25.1,H(-24.5,14),13.4],LR=-.9,lagM=(x,z)=>[LC[0]+x*cos(LR)+z*sin(LR),LC[2]-x*sin(LR)+z*cos(LR)];togliAlberi((x,z)=>hypot(x-LC[0],z-LC[2])<4.2||dl(x,z,[[LC[0],LC[2]],[-36,23.5]])<3.4);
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
function nuoviLuoghi(t,dt){{const p=BG.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,sin(x*5-t*4.2)*.085*x)}p.needsUpdate=true}partenze(dt);eventi(t,dt);/* con un altro luogo aperto l'incidente della strada grande non c'è: i soccorsi possono passare di lì */if(!sel||sel.id!=='incidente'){const c=!sel;VEI.forEach(d=>d.g.visible=c);VETRI.visible=c;FER.forEach(f=>{f.g.visible=c;f.m.visible=false})}viabilitaMinore(dt);chiusuraFrana(dt);malore(dt);ascensore(dt,t)}


/* ===== incendio di bosco: Vigili del fuoco, poi i volontari antincendio con l'acqua del modulo; bonifica e rientro ===== */
const AIB={...PCG,e:'#d3202a',s:1.05},flab=(b,x,y,z)=>{b.a('cyl','#8a5a36',x-.1,y-.12,z+.1,.02,.9,.02,.8);b.box('#33302c',x-.1,y-.5,z+.38,.26,.02,.3)};
const qB=(x,z)=>H(x,z)+.02,BOS=[
 {w:fg({...VVF,ma:lancia},'naso'),P:[[-21.9,-12.2],[-24.2,-12.7],[-26.4,-14.4]],t:0},{w:fg({...VVF,lu:1},'naso'),P:[[-20.9,-12.3],[-23.6,-12.7],[-25.5,-14.2]],t:.7},
 {w:fg({...AIB,ma:lancia},'naso'),P:[[-22.9,-7.9],[-24.6,-9],[-26.6,-11]],t:5},{w:fg({...AIB,lu:1},'naso'),P:[[-21.8,-7.6],[-24.2,-8.8],[-25.6,-10.4]],t:5.8},
 {w:fg({...AIB,ma:flab},'spa'),P:[[-20.4,-7.2],[-24.4,-7],[-27.2,-8.8]],t:7},{w:fg({...AIB},'tel'),P:[[-19.6,-7.6],[-21.6,-7]],t:7.6}],BOSD=90;
togliAlberi((x,z)=>x>0&&x<9&&z>-23&&z<-15&&H(x,z)>7.5||dl(x,z,[[5,-25.4],[9.8,-25.3]])<1.9);
togliAlberi((x,z)=>BOS.some(p=>dl(x,z,p.P)<1.5)||dl(x,z,[[-26.8,-11.2],[-32.4,-13.6]])<1||dl(x,z,[[-26.6,-14.4],[-31.6,-15.2]])<.8||dl(x,z,[[-26,-11],[-30.4,-3]])<2.6||dl(x,z,[[-23,-9],[-26.5,-2]])<2.4);
let boscoB=0;
const tubB=[tubo([[-23.2,qB(-23.2,-13.9)+.5,-13.85],[-24,qB(-24,-14)+.06,-14],[-25.5,qB(-25.5,-14.3)+.5,-14.35],[-26.4,qB(-26.4,-14.4)+.9,-14.45]]),tubo([[-23.55,qB(-23.6,-9.6)+.9,-9.6],[-24.2,qB(-24.2,-9.9)+.08,-9.9],[-25.5,qB(-25.5,-10.6)+.5,-10.6],[-26.6,qB(-26.6,-11)+.9,-11.05]],'#d3202a',.04)];PRES.incendio=PRES.incendio.filter(o=>!tubB.includes(o));
/* vasca mobile antincendio: la montano e la riempiono i volontari, lontano dal fuoco; ci pesca solo l'elicottero */
const VAX=[-27.4,-3.2],VAY=H(...VAX)+.02,HFB=H(-34.6,-15.5),vasca=gr(VAX[0],VAY,VAX[1]);vasca.name='vasca antincendio';nb(vasca,b=>{b.cyl('#c9ced3',0,-.04,0,1.62,.05);for(let i=0;i<16;i++){const a=i*PI/8;b.a('box','#e8500c',cos(a)*1.36,.32,sin(a)*1.36,.07,.64,.56,0,-a);b.a('box','#f4f6f8',cos(a)*1.4,.3,sin(a)*1.4,.03,.14,.55,0,-a)}});{const m=new T.Mesh(new T.TorusGeometry(1.36,.1,10,40),new T.MeshStandardMaterial({color:'#ff8a1a',roughness:.6}));m.rotation.x=PI/2;m.position.y=.64;m.castShadow=true;vasca.add(m)}
const vasA=new T.Mesh(G.cyl,new T.MeshStandardMaterial({color:'#3f97cc',roughness:.12}));vasA.scale.set(1.3,.03,1.3);vasca.add(vasA);const vasT=cassa(['VASCA PER','L’ELICOTTERO'],1.5,.5,VAX[0]+1.9,VAY+1.5,VAX[1]+1.5,-.35,'#0b3a75');
const soloMio2=m=>{for(const k in PRES)PRES[k]=PRES[k].filter(o=>o!==m);m.visible=false;return m},MANV=soloMio2(tubo([[-18.9,qB(-18.9,-5.2)+.5,-5.1],[-19.6,qB(-19.6,-4.9)+.06,-4.9],[-22.5,qB(-22.5,-4.4)+.06,-4.4],[-25.2,qB(-25.2,-3.6)+.06,-3.6],[-25.9,VAY+.5,-3.4],[-26.2,VAY+.78,-3.35],[-26.5,VAY+.5,-3.3]],'#d3202a',.05));
togliAlberi((x,z)=>hypot(x-VAX[0],z-VAX[1])<4.6||dl(x,z,[[-19,-5],[-26,-3.6]])<1.2||dl(x,z,[VAX,[-33,-6]])<2.4);
const VVA=[0,1].map(i=>({...fg({...AIB,lu:i},i?'man':'gin'),P:[[-19.4,-4.2-i*.7],[-22.4,-3.4-i*1.2],i?[-25.7,-4.4]:[-26.2,-1.4]],R:[i?[-25.7,-4.4]:[-26.2,-1.4],[-23.4,-3-i*1.3],[-21.2,-3.6-i*.7]]})),DOSB=fg({...VVF,e:'#ffffff',v:'#ff7a1a'},'tel');
/* tappe del volo: [secondo, x, quota, z]. La benna si abbassa solo sulla vasca e solo quando non c'è più nessuno; il lancio è solo sul fuoco */
const VOLO=[[26,-72,30,24],[33,-38,VAY+15,4],[36,VAX[0],VAY+9.4,VAX[1]],[38.5,VAX[0],VAY+4.95,VAX[1]],[42,VAX[0],VAY+4.95,VAX[1]],[44.5,VAX[0],VAY+9.6,VAX[1]],[48,-32.6,HFB+12,-7],[50,-33.4,HFB+10.4,-13.6],[53,-36.6,HFB+10.4,-16.6],[57,-41,HFB+13,-6],[61,VAX[0],VAY+9.4,VAX[1]],[63,VAX[0],VAY+4.95,VAX[1]],[66.5,VAX[0],VAY+4.95,VAX[1]],[69,VAX[0],VAY+9.6,VAX[1]],[72,-33,HFB+12,-7.6],[74,-34.6,HFB+10.4,-13.4],[76.6,-38,HFB+10.4,-16.8],[85,-78,32,4]],LANCI=[[50,53],[74,76.6]],PESCA=[[39,41.6],[63.5,66]],ELIB={carico:0,lanci:0,pescate:0,getto:0};
const voloIn=t=>{let i=0;while(i<VOLO.length-2&&t>VOLO[i+1][0])i++;const a=VOLO[i],b=VOLO[i+1],p=VOLO[i-1]||a,n=VOLO[i+2]||b,h=b[0]-a[0],u=cl((t-a[0])/h),f=k=>{const fm=a[k]===b[k],m0=p===a||fm||p[k]===a[k]?0:(b[k]-p[k])/(b[0]-p[0])*h,m1=n===b||fm||n[k]===b[k]?0:(n[k]-a[k])/(n[0]-a[0])*h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*a[k]+(u3-2*u2+u)*m0+(3*u2-2*u3)*b[k]+(u3-u2)*m1};return[f(1),f(2),f(3)]};
function volaBosco(t,tm,dt,v){eli.visible=v&&t>VOLO[0][0]&&t<85;if(!eli.visible){ELIB.carico=0;if(t<30)ELIB.lanci=ELIB.pescate=0;ELIB.getto=0;return}
 const p=voloIn(t),q=voloIn(t+.25),dx=q[0]-p[0],dz=q[2]-p[2],sp=hypot(dx,dz)*4;eli.position.set(p[0],p[1]+(calmo?0:sin(tm*1.7)*.05),p[2]);if(sp>.6)eli.rotation.y=dt>0?GIR(eli.rotation.y,Math.atan2(-dz,dx),min(1,dt*2.2)):Math.atan2(-dz,dx);eli.rotation.z=calmo?0:-min(.12,sp*.012);pala.rotation.y=calmo?0:tm*24;sec.rotation.z=calmo?0:sin(tm*2)*.05+min(.16,sp*.014);
 /* pesca: serve la benna dentro l'acqua della vasca */const bassa=p[1]-4.6<VAY+.6&&hypot(p[0]-VAX[0],p[2]-VAX[1])<.6;if(!ELIB.carico&&bassa&&PESCA.some(([a,b])=>t>b-.4&&t<b+2)){ELIB.carico=1;ELIB.pescate++}
 /* lancia: solo se ha pescato */const l=LANCI.findIndex(([a,b])=>t>a&&t<b);ELIB.getto=l>=0&&ELIB.carico?1:0;if(l<0&&ELIB.carico&&LANCI.some(([a,b])=>t>=b&&t<b+1)){ELIB.carico=0;ELIB.lanci++}
 secA.visible=!!ELIB.carico;secA.position.y=l>=0?mix(.565,.1,cl((t-LANCI[l][0])/(LANCI[l][1]-LANCI[l][0]))):.565}
function squadraBosco(dt,tm){const n=sel===Z[6],arr=n&&arrivo();if(!n)boscoT=0;else if(arr)boscoT=calmo?.45:cl(boscoT+dt/BOSD);const t=boscoT*BOSD,tutti=n&&PA.z>0;
 /* il fuoco cala dopo ogni lancio e si spegne con il lavoro delle squadre a terra */const vivo=(1-.45*ss(51,55,t))*(1-.6*ss(75,79,t))*(1-ss(78,82,t)),fermi=t>45.5&&t<54.5||t>70&&t<77.4;
 /* città vista dall'alto: il giro continua, la vasca è già piena */const lib=!sel;volaBosco(lib?36+tm%36:t,tm,dt,lib||arr);
 fumo.o.visible=!sel||n;fuoco.step(dt,vivo);fumo.step(dt,vivo<.05?.12:vivo);fuocoL.intensity*=vivo;acquaE.o.visible=lib||n;if(acquaE.o.visible)acquaE.step(dt,ELIB.getto);
 /* prima del lancio le squadre arretrano e chiudono i getti */
 BOS.forEach((p,i)=>{const L=p.L||(p.L=lun(p.P)),d=L/1.1,ar=i<4?.42*(ss(44,46.5,t)*(1-ss(54,56,t))+ss(68.6,71,t)*(1-ss(77,79,t))):0,k=cl((t-p.t)/d)*(1-cl((t-(BOSD-1-d))/d))*(1-ar);vo2(p.w,p.P,calmo?1-ar:k,dt,-1.95,qB,arr&&t>=p.t&&t<BOSD&&!tutti)});
 /* vasca: si monta, si riempie, poi i volontari se ne vanno */
 const mon=ss(8,12,t),pien=ss(13,24,t),usa=.16*(ss(39,41.6,t)+ss(63.5,66,t)),su=lib||arr&&t>7.5&&t<BOSD;vasca.visible=su;vasca.scale.set(1,lib?1:max(.08,mon),1);vasT.visible=su&&(lib||mon>=1);vasA.visible=lib||pien>.02;vasA.position.y=lib?.54:mix(.05,.56,pien)-usa;MANV.visible=arr&&t>12.4&&t<26;
 VVA.forEach((w,i)=>{const via=t>24.6;vo2(w,via?w.R:w.P,calmo?1:via?cl((t-24.6-i*.4)/4):cl((t-3-i*.6)/4.4),dt,via?-1.6:i?-1:-2.6,qB,arr&&t>3&&t<BOSD&&!tutti)});
 vo2(DOSB,[[-20.2,-8.6],[-21.4,-6.4],[-23.2,-5.4]],calmo?1:cl((t-9)/4.4),dt,-1.75,qB,arr&&t>9&&t<BOSD&&!tutti);
 {const f=arr&&t>=BOSD-8;if(n&&f!==boscoB){boscoB=f;const b=$('azione').querySelector('button');if(b)b.textContent=f?'Ricomincia':sel.go>0?sel.off:sel.on}}
 tubB.forEach((m,i)=>m.visible=arr&&t>(i?9:4)&&t<82&&!fermi);acqVVF.o.visible=n&&t>5&&t<83;acqB.o.visible=n&&t>10&&t<83;if(acqVVF.o.visible)acqVVF.step(dt,t<81&&!fermi?1:0);if(acqB.o.visible)acqB.step(dt,t<81.5&&!fermi?1:0);
 if(arr&&regiaAutomatica()&&dt>0&&PA.s!==1&&!tutti&&t>7&&t<84){const g=quanto(sel);Object.assign(D,t<26?{x:-24.6,y:VAY+1,z:-4.4,r:15*g,t:GIR(D.t,-.15,1),p:.95}:t<46.5||t>58&&t<70?{x:mix(-27.4,eli.position.x,.25),y:VAY+3,z:mix(-3.6,eli.position.z,.25),r:21*g,t:GIR(D.t,-.2,1),p:1.05}:t<78?{x:-31.6,y:HFB+5,z:-11.6,r:34*g,t:GIR(D.t,-.35,1),p:1.12}:{x:-31,y:HFB+1.4,z:-12.4,r:25*g,t:GIR(D.t,-.45,1),p:1.08})}
 faseTesto('incendio',n,!arr?'La sala operativa della Regione Lazio riceve l’allarme e manda le squadre.':t>=BOSD-8?'Il fuoco è spento. Le squadre avvisano la sala operativa, riavvolgono i tubi e rientrano.':t>77?'Le fiamme sono basse, ma il lavoro continua: si bagna il terreno, perché il fuoco può ripartire.':t>70?'Le squadre si spostano di nuovo e l’elicottero lancia ancora l’acqua.':t>56?'Il fuoco è più basso, ma non è spento. L’elicottero torna alla vasca a prendere altra acqua.':t>46?'Prima le squadre a terra si allontanano dalla zona del lancio. Poi l’elicottero lascia cadere l’acqua sul fuoco.':t>35?'L’elicottero abbassa la benna nella vasca e la riempie d’acqua.':t>24.6?'La vasca è piena: i volontari si allontanano. Chi dirige lo spegnimento parla via radio con l’elicottero.':t>7.5?'I volontari antincendio montano una vasca, lontano dal fuoco, e la riempiono: servirà all’elicottero.':t>5?'Arrivano i volontari antincendio della Protezione Civile. L’acqua viene dal serbatoio sul fuoristrada.':'I Vigili del fuoco stendono i tubi e cominciano dal bordo dell’incendio.')}

/* ===== scuola: prova di evacuazione con due uscite, appello, un alunno che manca, rientro in classe ===== */
let scT=0;
var t112,fatto112;t112=0;
/* tre file sul piazzale: le prime due classi escono dall'ingresso, la terza dalla seconda uscita; i percorsi non si incrociano */
const CSC=[-5.6,-1.9,1.8],CPO=['#c0392b','#e8590c','#f2b134','#2e86ab','#3b8f5a'],PSC=[[[-2.35,52.2],[-2.5,53.3],[-4.4,53.7]],[[-1.65,52.2],[-1.6,53.5]],[[1.6,52],[1.6,53.5]]],MANCA=8;
const cla=[];for(let i=0;i<39;i++){const k=floor(i/13),j=i%13,o={lu:i%2,s:j?.74:1.02,c:j?CPO[j%5]:'#33698f',pe:PELLE[i%4],h:CAP[j?(i*3+1)%4:(i*2+1)%5]},f=j?[CSC[k]-.95+(j-1)%4*.63,55+floor((j-1)/4)*.62]:[CSC[k],54.2];cla.push({...fg(o,j?'':'man'),j,k,P:[...PSC[k],...(j?[[CSC[k]-1.45+(j%2?0:2.9),54.3]]:[]),f],t:k*2.2+(k===1?3.6:0)+j*.42})}
const ATA1=fg({c:'#5b6b7a',g:'#34435e',lu:1,v:'#e8e23a'},'av'),ATA2=fg({c:'#5b6b7a',g:'#34435e'}),SEDS=sedR({c:'#2e86ab',s:.8,pe:PELLE[1],h:CAP[2]}),VFS=[0,1].map(i=>fg({...VVF,lu:i})),PSE=[[1.6,52],[1.7,53.4],[4,53.8],[4.1,55]];
const finSC=cassa(['PROVA CONCLUSA:','CI SONO TUTTI'],2.8,.8,-1.9,8.9,51.2,0,'#0a8a43','#fff',S,1);finSC.visible=false;
/* la scuola in sezione: tre aule con i banchi e il corridoio davanti, muri bassi per vedere dentro */
const SEZS=gr(0,0,0);SEZS.visible=false;nb(SEZS,b=>{const y=3.72;b.box('#b9aa92',-2,y-.1,49.8,9.2,.115,4.2);b.box('#d9b98c',-2,y,49.2,8.8,.02,2.7);b.box('#e6e2d6',-2,y,51.15,8.8,.025,1.25);b.box('#f0c98a',-2,y,47.86,9,1.5,.12);for(const x of[-6.44,2.44])b.box('#f0c98a',x,y,49.8,.12,1.5,4);
 for(const x of[-3.5,-.5])b.box('#f0c98a',x,y,49.2,.1,.95,2.7);/* parete del corridoio, con le tre porte */for(const[x,w]of[[-5.85,1.1],[-3.3,2.1],[-.3,2.1],[2,.9]])b.box('#f0c98a',x,y,50.55,w,.75,.1);/* facciata bassa con le due uscite */for(const[x,w]of[[-4.7,3.6],[-.2,2],[2.35,.2]])b.box('#e3bb7c',x,y,51.8,w,.45,.12);for(const x of[-2.85,-1.15,.95,2.2])b.box('#33698f',x,y,51.8,.1,1.7,.14);b.box('#33698f',-2,y+1.7,51.8,1.8,.12,.14);b.box('#33698f',1.58,y+1.7,51.8,1.35,.12,.14);
 for(const cx of[-5,-2,1]){b.box('#2f6b46',cx,y+.55,47.94,1.5,.7,.04);b.box('#8a5a36',cx+.95,y,48.35,.6,.42,.35);for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=cx-.85+c*.75,z=48.95+r*.75;b.box('#e0b56a',x,y+.32,z,.5,.04,.3);for(const q of[-.2,.2])b.box('#5b646b',x+q,y,z,.03,.32,.26);b.box('#3b6ea5',x,y+.17,z+.3,.26,.03,.22);b.box('#3b6ea5',x,y+.17,z+.41,.26,.26,.03)}}});
cassa(['ESERCITAZIONE:','SI CONTROLLA OGNI AULA'],3,.7,-2,6.4,48,0,'#0b3a75','#fff',SEZS);
const BIMS=(()=>{const i=MANCA+13,o={lu:i%2,s:.74,c:CPO[MANCA%5],pe:PELLE[i%4],h:CAP[(i*3+1)%4]};return fg(o,'sed')})();
/* [secondo, x, z]: il primo Vigile entra in ogni aula, il secondo resta nel corridoio */
const SV=[[[0,1.6,52],[1.4,1.6,51.2],[2.2,1,51.1],[3.8,1,50.1],[5,1,50.1],[6.2,1,51.1],[8.4,-2,51.1],[9.6,-2,50.1],[10.6,-2,50.1],[11.6,-2,51.1],[13.4,-5,51.1],[14.6,-4.75,50.15],[16,-4.75,50.15],[17,-5,51.1],[19,-2.3,51.15],[20,-2,52]],[[.8,1.6,52],[2.2,1.9,51.3],[6,1.9,51.3],[8,-.9,51.3],[11.4,-.9,51.3],[13.2,-3.6,51.35],[16.4,-3.6,51.35],[18,-1.7,51.35],[19,-1.6,52]]],SBIM=[[16,-5.4,50.2],[16.8,-5.05,50.5],[17.4,-4.6,51.1],[19.2,-2.6,51.15],[20,-1.8,52]];
const tappe=(P,t)=>{let i=0;while(i<P.length-2&&t>P[i+1][0])i++;const k=cl((t-P[i][0])/(P[i+1][0]-P[i][0]));return[mix(P[i][1],P[i+1][1],k),mix(P[i][2],P[i+1][2],k)]};
const SDUR=20,SENT0=34;
function provaScuola(dt){const n=sel===Z[17],go=n&&Z[17].go>0;if(!go)scT=0;else if(calmo)scT=SENT0+15;else if(PA.s!==1)scT+=dt;const sD=scT-SENT0,dentro=go&&sD>0&&sD<SDUR,t=scT<SENT0?scT:dentro?SENT0+sD*3.6/SDUR:scT-SDUR+3.6,Y=3.74;
 scuolaG.visible=!dentro;SEZS.visible=dentro;if(dentro){VFS.forEach((w,i)=>{const[x,z]=tappe(SV[i],sD);va(w,x,Y,z,dt,i?-PI/2:sD>13?-1.2:PI);w.g.visible=sD>=SV[i][0][0]});const[bx,bz]=tappe(SBIM,sD);if(sD<16){BIMS.g.visible=false;BIMS.f.visible=true;BIMS.f.position.set(-5.85,Y,49.98);BIMS.f.rotation.y=PI}else{BIMS.f.visible=false;va(BIMS,bx,Y,bz,dt,0);BIMS.g.visible=true}
  if(regiaAutomatica()&&dt>0)Object.assign(D,{x:-2,y:4.5,z:50.6,r:13.5*quanto(sel),t:GIR(D.t,0,1),p:.8})}else{BIMS.g.visible=BIMS.f.visible=false;if(go&&sD>=SDUR&&sD<SDUR+.25&&regiaAutomatica())inquadra(Z[17])}
 for(const p of cla){const L=p.L||(p.L=lun(p.P)),d=L/1.15;let k=cl((t-1-p.t)/d);const r=cl((t-54-p.k*4.5-(p.j?(13-p.j)*.4:5.6))/d);if(r>0)k=1-r;
  if(p.k===1&&p.j===MANCA)k=r>0?1-r:cl((t-38.6)/d);const vis=go&&k>0;vo2(p,p.P,k,dt,p.j?PI:p.k===1&&t>25&&t<31?PI:0,Y,vis);if(p.f&&!(t>20&&t<50)){p.g.visible=vis;p.f.visible=false;if(vis&&k>=1)va(p,...[p.P[p.P.length-1]].map(a=>[a[0],Y,a[1]])[0],dt,0)}}
 /* personale della scuola: uno tiene aperta l'uscita e controlla per ultimo che le aule siano vuote, l'altro accompagna chi usa la carrozzina */
 vo2(ATA1,t<17?[[-2,52.2],[-3.4,52.9]]:t<22?[[-3.4,52.9],[-2,52.1]]:[[-2,52.1],[-3.4,53.4]],t<17?cl(t/1.6):t<22?cl((t-17)/1.6):cl((t-22)/2),dt,.7,Y,go&&!(t>18.6&&t<22));
 {const r=cl((t-60)/6),k=r>0?1-r:cl((t-11)/7);spinge(SEDS,ATA2,r>0?PSE.R||(PSE.R=PSE.slice().reverse()):PSE,r>0?r:k,dt,go&&(r>0?r<1:t>11),.55)}
 /* i Vigili del fuoco entrano a cercare chi manca e lo riportano alla sua classe */
 VFS.forEach((w,i)=>{const e=t>50?[[.1+i*.5,53.6],[2.4+i*.5,53.2],[4.4,52.6],[4.4,49.6]]:t<36?[[4.4,49.6],[4.4,53],[1.8+i*.5,53],[1.6,52]]:[[-1.7+i*.4,52],[-1.2+i*.6,53.3],[.1+i*.5,53.6]];if(!dentro)vo2(w,e,t>50?cl((t-50.4-i*.4)/5.4):t<36?cl((t-28.5-i*.5)/5):cl((t-37.6-i*.7)/2.4),dt,.3,Y,go&&t>28.5&&!(t>=34&&t<37.6)&&t<55.8+i*.4)});
 finSC.visible=go&&t>48;
 faseTesto('scuola',n,!go?'':dentro?(sD<2.4?'I Vigili del fuoco entrano. Adesso vediamo che cosa succede dentro la scuola.':sD<13.8?'Controllano le aule una per una, senza saltarne nessuna.':'Trovato! Era rimasto in un’altra aula. I Vigili del fuoco lo accompagnano fuori.'):t>53?'Il responsabile ha dato il via libera: si rientra una classe alla volta.':t>48?'Adesso ci sono tutti. Il responsabile dice che la prova è conclusa.':t>37?'Il bambino torna subito dalla sua classe. L’insegnante ripete l’appello.':t>27?'Nella classe al centro manca un bambino. L’insegnante lo dice subito: lo cercano i Vigili del fuoco, non i compagni.':t>20?'Al punto di raccolta ogni insegnante fa l’appello.':t>10?'Chi usa la carrozzina esce con la persona incaricata di aiutare. Se è sicuro, il personale incaricato dal piano controlla che le aule siano vuote.':'Suona l’allarme: è una prova. Ogni classe segue la sua uscita, in fila e senza correre.')}

/* incendio in casa: i sanitari visitano le persone in zona sicura; la scala lavora con gli stabilizzatori appoggiati a terra */
const CASV=[0,1].map(i=>{const x=i?25.9:23.6,g=gr(x,H(x,55.5)+.01,55.5);nb(g,b=>persona(b,0,0,0,i?-1.9:1.9,{...MISE,lu:i,k:i?'gin':'man'}));g.visible=false;return g});
const STAB=gr(21.5,H(21.5,53.6)+.02,53.6);STAB.rotation.y=2.75;STAB.name='stabilizzatori';nb(STAB,b=>{for(const x of[-1.45,.45])for(const q of[-1,1]){b.box('#c9ced3',x,.3,q*.72,.12,.1,.5);b.box('#8b949c',x,.02,q*.95,.09,.34,.09);b.box('#33302c',x,0,q*.95,.26,.04,.26)}});STAB.visible=false;
function valutaCasa(k,v){CASV.forEach((g,j)=>g.visible=v&&k>=.5+j*.5);STAB.visible=v&&k>0}

/* ===== idrovora: arriva trainata dal fuoristrada, resta sulla strada asciutta, aspira l'acqua e la scarica in un tombino lontano dalla zona allagata ===== */
togliAlberi((x,z)=>dl(x,z,[[23.6,-1.5],[25.6,1.4]])<2);
const IDV=[PIAZID[0]+TRAINO,PIAZID[1]],IDY=H(...IDV)+.04,TOMB=[19.4,-4.9],soloMio=m=>{for(const k in PRES)PRES[k]=PRES[k].filter(o=>o!==m);m.visible=false;return m},qT=(x,z,d=.1)=>[x,max(H(x,z)+d,2.8),z];
const ASPIRA=soloMio(tubo([[IDV[0]+.3,IDY+1.3,IDV[1]],[IDV[0]+.42,IDY+1.62,IDV[1]+.02],[IDV[0]+.85,IDY+1.66,IDV[1]+.12],[IDV[0]+1.35,IDY+1.05,IDV[1]+.35],qT(23.6,-1.5,.12),qT(24.3,-.4,.12),qT(24.9,.5,.05),[25.4,2.6,1.2]],'#1b1c1f',.11)),
 MANDATA=soloMio(tubo([[IDV[0]+.68,IDY+.8,IDV[1]],[IDV[0]+.95,IDY+.7,IDV[1]-.3],[IDV[0]+.6,IDY+.08,IDV[1]-1.1],qT(19.9,-3.9,.07),qT(19.8,-4.5,.07),[TOMB[0]+.15,IDY+.1,TOMB[1]+.1]],'#2b6fd1',.085)),
 TOMBO=gr(TOMB[0],H(...TOMB)+.02,TOMB[1]);nb(TOMBO,b=>{b.box('#2b2f33',0,0,0,.8,.03,.8);for(let i=0;i<5;i++)b.box('#6b747b',-.3+i*.15,.03,0,.05,.02,.7)});TOMBO.visible=false;
const FONTE=getto([TOMB[0]+.12,IDY+.12,TOMB[1]+.1],[TOMB[0]-.3,IDY-.05,TOMB[1]-.1],.05,26,.12,.16),POMP=[[fg({...PCG,e:0},'gin'),[[16.9,-1],[18.7,-1.05]],2.6],[fg({...PCG,e:0,lu:1},'tel'),[[15.3,-3.5],[16.9,-3.5]],1.2]];
function idrovora(n,arr,k,y,dt){if(n&&arr&&sel.q>.5)PA.on=1;const f=n&&PA.id==='alluvione'&&PA.f&&PA.f[2],via=f&&(PA.s===1||PA.rientri[2]),lav=n&&arr&&!PA.z,t=calmo||!PA.id?9:PA.a;
 rm01.visible=n&&(arr||!!via&&f.g.visible)&&!(f&&PA.rientri[2]&&!f.g.visible);
 if(via){/* il rimorchio è tirato dal gancio: resta sempre alla stessa distanza e si volta da solo, dolcemente */const rj=f.g.rotation.y,GAN=1.3,LT=TRAINO-GAN,G1={x:f.g.position.x-cos(rj)*GAN,z:f.g.position.z+sin(rj)*GAN},/* fermo alla sede prima di partire, il rimorchio è dritto dietro al fuoristrada: non conta dov'era rimasto la volta prima */u=dt>0&&rm01.visible&&rm01.traina&&!(PA.s===1&&!(PA.K[2]>0))?[rm01.position.x-G1.x,rm01.position.z-G1.z]:[-cos(rj),sin(rj)],lu=hypot(...u)||1,r0=Math.atan2(u[1]/lu,-u[0]/lu),dr=GIR(0,PI-r0,1),r=r0+(PA.s===1&&PA.K[2]>.984&&abs(dr)<1.6?cl(dr,-.07,.07):0),x=G1.x-cos(r)*LT,z=G1.z+sin(r)*LT,c=cos(r),n=sin(r),hs=suoloM(x-n*.71,z-c*.71),hd=suoloM(x+n*.71,z+c*.71);rm01.traina=1;rm01.rotation.order='YXZ';rm01.position.set(x,(hs+hd)/2+.03,z);rm01.rotation.set(-Math.atan2(hd-hs,1.42),r,cl((suoloM(x+c*1.4,z-n*1.4)-suoloM(x-c*1.4,z+n*1.4))/2.8,-.35,.35));}else{rm01.traina=0;rm01.position.set(IDV[0],IDY,IDV[1]);rm01.rotation.set(0,PI,0)}
 POMP.forEach(([w,P,ry],i)=>{const p=cl((t-1-i*.5)/2)*(1-cl((PA.id==='alluvione'?PA.z:0)/2));vo2(w,P,calmo?1:p,dt,ry,(a,b)=>H(a,b)+.03,n&&arr&&t>1&&!(PA.z>2))});
 ASPIRA.visible=MANDATA.visible=lav&&t>3.4;TOMBO.visible=n;FONTE.o.visible=lav&&t>4.6;if(FONTE.o.visible)FONTE.step(dt,1);
 {const s=n?.001:1;if(TER.sc!==s){TER.sc=s;TER.forEach(o=>{o.g.scale.setScalar(s);o.w.g.scale.setScalar(s)})}}
 if(n&&arr&&k>=1&&dt>0&&regiaAutomatica())Object.assign(D,{x:20,y:5,z:-1.7,r:15*quanto(sel),t:GIR(D.t,-.75,1),p:1})}

/* ===== frana: la strada è chiusa da tutte e due le parti prima che il pendio ceda; dentro la zona dei massi non entra nessun mezzo ===== */
const TRANS=(b,x,z,r,w=1.05)=>{const y=HM(x,z);b.in(x,y,z,r);for(const q of[-1,1]){b.cyl('#c9ced3',q*w*.42,0,0,.03,.78);b.box('#8b949c',q*w*.42,0,0,.07,.04,.5)}for(let i=0;i<5;i++){const u=(i-2)*w/5;b.box(i%2?'#fff':'#d3202a',u,.56,0,w/5,.17,.05);b.box(i%2?'#d3202a':'#fff',u,.26,0,w/5,.13,.05)}b.out()};
const FRO=[[12.3,-18.8,PI/2-.03],[37.9,-22.1,PI/2+.5]],BFR=gr(0,0,0);BFR.name='transenne frana';nb(BFR,b=>FRO.forEach(([x,z,r],i)=>{const u=cos(r),v=-sin(r);TRANS(b,x+u*(i?.56:1.62),z+v*(i?.56:1.62),r);TRANS(b,x-u*(i?.56:1.62),z-v*(i?.56:1.62),r);if(i)TRANS(b,x+u*1.65,z+v*1.65,r)}));
/* le due transenne al centro della strada si aprono solo per i soccorsi, che restano fuori dalla zona dei massi */
const VARCO=[-1,1].map(q=>{const g=gr(FRO[0][0],HM(...FRO[0]),FRO[0][1]+q*1.08);nb(g,b=>{b.in(0,0,-q*.54,PI/2);const w=1.05;for(const k of[-1,1]){b.cyl('#c9ced3',k*w*.42,0,0,.03,.78);b.box('#8b949c',k*w*.42,0,0,.07,.04,.5)}for(let i=0;i<5;i++){const u=(i-2)*w/5;b.box(i%2?'#fff':'#d3202a',u,.56,0,w/5,.17,.05);b.box(i%2?'#d3202a':'#fff',u,.26,0,w/5,.13,.05)}b.out()});g.q=q;return g});
const CODF=[[10.7,-16.85,.02,'#e8e6df'],[40.7,-24.55,PI+.55,'#c0392b'],[42.9,-26.1,PI+.55,'#d7d9de']].map(([x,z,r,c],i)=>{const g=gr(0,-60,0);g.name='coda frana '+(i+1);nb(g,b=>auto(b,0,0,0,0,c));appoggia(g,x,z,r);return g});
const PATF=gr(0,-60,0);PATF.name='pattuglia frana';MEZZI.cc(PATF);appoggia(PATF,35.7,-20.95,-.42);
const AGF=[[DPL,11.6,-16.75,-PI/2,'av'],[DPL,10.9,-20.5,-PI/2,'tel'],[DCC,39,-20.9,PI/2+.4,'av'],[DCC,37.4,-23.7,PI/2,'tel']].map(([o,x,z,r,k],i)=>{const g=gr(x,HM(x,z)+.02,z);g.rotation.y=r;nb(g,b=>persona(b,0,0,0,0,{...o,div:0,k,lu:i===1}));return g});
togliAlberi((x,z)=>[...CODF,PATF,...AGF].some(g=>hypot(g.position.x-x,g.position.z-z)<2.1)||FRO.some(f=>hypot(f[0]-x,f[1]-z)<2.6)||x>31&&x<37.5&&z>-20.6&&z<-16.4);
let frT=0;
function chiusuraFrana(dt){const n=!!sel&&sel.id==='frana',arr=n&&arrivo(),q=n?sel.q:0;for(const g of[BFR,...VARCO,...CODF,PATF,...AGF])g.visible=n;if(!n){frT=0;return}
 const vic=PA.id==='frana'&&PA.f&&PA.f.some(f=>f.g.visible&&(f.va||PA.s===1)&&hypot(f.g.position.x-FRO[0][0],f.g.position.z-FRO[0][1])<9);
 VARCO.forEach(g=>{g.rotation.y=mix(g.rotation.y,vic?g.q*1.5:0,dt?min(1,dt*6):0)});
 if(sel.go&&arr&&q>.99&&!calmo)frT+=dt;else if(!sel.go)frT=0;
 faseTesto('frana',n,q<.05?'Il pendio può cedere: la strada è già chiusa da tutte e due le parti e il traffico è fermo.':q<.6?'Chi è vicino si allontana subito, di lato rispetto alla frana.':q<.99?'Il terreno scende. Sulla strada chiusa non passa nessuno.':!arr?'I massi coprono la strada. I soccorsi si fermano prima della zona pericolosa.':frT<20?'I soccorritori restano fuori dalla zona dei massi: il terreno può muoversi ancora. I tecnici valutano il pendio.':'Le squadre rientrano dalla stessa parte. I massi restano lì e la strada resta chiusa.')}
FINITO.frana=()=>frT>24;

/* ===== alluvione, ferrovia: il treno aspetta al segnale rosso, a est del fiume. Riparte solo dopo che i tecnici del gestore hanno controllato la linea, non appena l'acqua cala ===== */
const STOPX=43.5,LIN={t:0,x:STOPX,f:0},SEGT=gr(41.5,4.4,10.2);SEGT.name='segnale treno';nb(SEGT,b=>{b.cyl('#5b646b',0,0,0,.05,2.1);b.in(0,2.45,0,PI/4);b.box('#1b1c1f',0,-.5,0,.5,1.06,.1);b.box('#e8ecf0',0,-.55,-.03,.58,1.16,.06);b.out()});
const luceT=['#ff1030','#17e05a'].map((c,i)=>{const m=new T.Mesh(G.sph,new T.MeshBasicMaterial({color:c,toneMapped:false}));m.position.set(.08,2.72-i*.5,.08);m.scale.setScalar(.2);m.name=i?'verde treno':'rosso treno';SEGT.add(m);return m});
const TECF=[[[46.7,12.7],[46.7,10.5],[45.8,9.84],[42,9.84],[41.2,9.1],[32.4,9]],[[21,9.1],[31,9]]].map((P,i)=>({w:fg({...RFI,lu:i},'gin'),t:viv(b=>persona(b,0,0,0,0,{...RFI,lu:i,k:'tel'})),P}));
const yBin=(x,z)=>z>12.5?HM(x,z)+.03:z<10.7?5.05:mix(5.05,3.76,(z-10.7)/1.8);
function lineaAlluvione(dt,x){const z=Z[3],n=sel===z,alta=z.q>=.3||n&&z.go>=.3;
 if(!n&&z.q<.3){LIN.t=0;LIN.x=STOPX}
 else if(alta){LIN.t=0;/* nuova allerta: prima si ferma la circolazione, poi l'acqua può salire */LIN.x=calmo?STOPX:min(STOPX,LIN.x+dt*7);if(LIN.x<STOPX-.01)z.q=min(z.q,.29)}
 else if(n){LIN.t=calmo?60:LIN.t+dt;const k=cl((LIN.t-18.5)/8);LIN.x=mix(STOPX,24.9,k*k*(3-2*k))}
 const T1=LIN.t,ok=!n||T1>=17.5;luceT[0].visible=!ok;luceT[1].visible=ok;SEGT.visible=!sel||sel.id!=='treno';
 TECF.forEach(({w,t,P},i)=>{const k=T1<9.6?cl((T1-2)/6):1-cl((T1-9.6)/6),vis=n&&T1>2&&T1<34&&(i===0||T1<15.4),p=lungo(P,k),fine=T1>=15.6;vo2(w,P,k,dt,i?1.6:-1.6,yBin,vis&&!fine);if(fine)w.f.visible=false;t.g.visible=vis&&fine&&!i;va(t,p[0],yBin(...p),p[1],0,2.6)});
 faseTesto('alluvione',n,alta?LIN.x<STOPX-.01?'L’acqua può salire ancora: il gestore ferma i treni prima che arrivi.':'I treni sono fermi: il segnale è rosso e il treno aspetta prima del tratto allagato.':T1<17.5?'L’acqua è scesa, ma il treno resta fermo: i tecnici del gestore controllano la linea.':'Controlli finiti: il gestore riapre la linea e il treno riparte piano.');
 if(n&&!alta&&T1>1&&T1<27&&regiaAutomatica()&&PA.s!==1){const c=T1<18?33+cl((T1-2)/3)*2:LIN.x+3.5;Object.assign(D,{x:c,y:5.3,z:10,r:(T1<18?20:16)*quanto(sel),t:GIR(D.t,.1,1),p:.98})}
 return n||z.q>=.3?LIN.x:x}

/* ===== verso il Pronto Soccorso: l'ambulanza con la persona a bordo percorre la strada fino all'ospedale e la affida al personale. Vale per il malore da caldo e per l'arresto cardiaco ===== */
const AMV=gr(0,-60,0),AMP=gr(0,-60,0),VPS={id:0,t:0,T:0};AMV.name='ambulanza verso il Pronto Soccorso';AMP.name='ambulanza al Pronto Soccorso';MEZZI.mis(AMV);ambulanza(AMP,true);AMV.visible=AMP.visible=false;
const PSOP=[fg(MISE,'man'),fg({...MISE,lu:1},'man'),fg(infO,'av'),fg(medO,'man')],PSB=[[OX-2.5,-3.6],[OX-2.4,-4.9],[OX-2.9,-5.7],[OX-3,-6.5]],PSD=[[OX-3,-6.5],[OX-3.2,-7.4],[OX-3.2,OZ+.5]];
const azzeraPS=()=>{VPS.id=0;VPS.t=VPS.T=0;AMV.visible=AMP.visible=false;PSOP.forEach(w=>{w.g.visible=false;if(w.f)w.f.visible=false})};
/* on: la persona è a bordo; da: dov'è ferma l'ambulanza; bar: la sua barella. VPS.T = secondi dall'arrivo */
function versoPS(id,on,dt,da,bar){
 if(!on){if(VPS.id===id){azzeraPS();bar.visible=false;EV.ospedale.sporco=1}return}
 if(VPS.id!==id){azzeraPS();VPS.id=id;const P=strada2([da[0],da[1]],[83.4,-14.6],id,1.1)||[[da[0],da[1]],[83.4,-14.6]];VPS.P=[...P,[83.4,-8],[80.8,-4.2],[OX-1,-3.6],[OX-4.4,-3.6]];VPS.L=corsa(VPS.P).L}
 const F=PA.id===id&&PA.f&&PA.f[0];if(F)F.g.visible=false;for(const o of PRES[id]||[])if(o.mezzo)o.visible=false;amO.forEach(g=>g.visible=false);barO[0].visible=spO[0].g.visible=false;if(spO[0].f)spO[0].f.visible=false;
 VPS.t+=dt;const D1=max(13,VPS.L/10.5),u=cl(VPS.t/D1),k=u<.12?u*u/.24/.94:u>.88?1-(1-u)**2/.24/.94:(u-.06)/.88*1;
 const q=corsaK(VPS.P,cl(k));guida2(AMV,VPS.P,q,undefined,dt);if(q>=1)VPS.T+=dt;const T2=VPS.T,ap=T2>.6&&T2<14.5;AMV.visible=!ap;AMP.visible=ap;AMP.position.copy(AMV.position);AMP.rotation.copy(AMV.rotation);
 const e=cl((T2-1)/4),d=cl((T2-11.5)/2.6),P2=d>0?PSD:PSB,K=d>0?d:e;
 spinge(bar,PSOP[0],P2,K,dt,T2>1&&T2<15);const B=bar.position;if(e>=1&&d<=0){bar.rotation.y=GIR(bar.rotation.y,PI,min(1,dt*3))}if(bar.gambe)bar.gambe.scale.y=max(.04,ss(.0,.35,e));
 /* chi accompagna resta accanto; il personale del Pronto Soccorso viene incontro e prende in carico */
 vo2(PSOP[1],d>0?[[OX-2.3,-6.2],[OX-2,-5]]:[[OX-1.9,-4.3],[OX-1.8,-5],[OX-2.3,-6.2]],d>0?d:e,dt,-PI/2,3.75,T2>1&&T2<14);
 vo2(PSOP[2],d>0?[[OX-3.75,-6.5],[OX-3.9,-7.4],[OX-3.9,OZ+.5]]:[[OX-3.6,OZ+1],[OX-3.75,-7.1],[OX-3.75,-6.5]],d>0?d:cl((T2-1.4)/3),dt,PI/2,OY+.02,T2>.2);
 vo2(PSOP[3],[[OX-2.6,OZ+1],[OX-2.4,-7.2]],cl((T2-1.8)/2.4),dt,.2,OY+.02,T2>.2);
 if(regiaAutomatica()&&dt>0){const p=AMV.position,f=T2>.4?1:0;Object.assign(D,f?{x:OX-2.6,y:4.7,z:-5,r:10.5*quanto(sel),t:GIR(D.t,.85,1),p:1.16}:{x:p.x,y:p.y+1,z:p.z,r:mix(15,21,ss(0,.12,q))*quanto(sel),t:GIR(D.t,.2,1),p:.82})}}

/* ===== ondata di calore: una persona sta male, qualcuno chiama il 112 e la porta all'ombra; i sanitari scendono, valutano, raffreddano e decidono il trasporto ===== */
const cPAZ={c:'#d8b04a',g:'#5a6b7a',pe:PELLE[0],h:CAP[4]},cTES={c:'#3b8f5a',g:'#34435e',pe:PELLE[2],h:CAP[2],lu:1},cPT={...cPAZ,c:'#eef2f5'};
const calW=fg(cPAZ),calMal=gr(0,-60,0),calGiu=gr(0,-60,0),calTes=fg(cTES,'gin'),calTel=gr(0,-60,0),calSan=[fg(MISE,'gin',{fermo:0}),fg({...MISE,lu:1},'gin')],calSta=calSan.map((w,i)=>{const g=gr(0,-60,0);nb(g,b=>persona(b,0,0,0,0,{...MISE,div:0,lu:i,k:'man'}));return g}),calBar=barella(0),calPS=barella({...cPT,div:0},'#bfe6f5',1),calGiacca=gr(0,-60,0),calGiro=gr(0,.17,0,calGiu),calSup=gr(0,0,0,calGiro),calFia=gr(0,0,0,calGiro),calPanni=gr(0,0,0,calGiu),calBorsa=gr(0,-60,0);
/* mano sulla fronte, l'altra lungo il corpo */
nb(calMal,b=>persona(b,0,0,0,0,{...cPAZ,k:'',rx:.1,fermo:0,mi:[[-.22,.5,.06],[.09,1.13,.15]]}));nb(calTel,b=>persona(b,0,0,0,0,{...cTES,k:'tel'}));
nb(calSup,b=>{b.in(0,-.05,0,0,.92,-PI/2);persona(b,0,0,0,0,{...cPT,fermo:1,k:'ste'});b.out()});nb(calFia,b=>{b.in(0,-.05,0,0,.92,-PI/2);persona(b,0,0,0,0,{...cPT,fermo:1,k:'',gam:[[-.23,.36,.26],[-.21,.14,.2]],mi:[[-.14,1.02,.36],[-.1,1,.17]]});b.out()});nb(calPanni,b=>{b.box('#bfe6f5',0,.2,-.58,.34,.05,.36);b.box('#bfe6f5',0,.25,-1.0,.2,.03,.1)});
nb(calGiacca,b=>{b.box(cPAZ.c,0,0,0,.42,.1,.3,.3);b.box('#c49a38',.06,.1,.02,.3,.05,.2,.5)});nb(calBorsa,b=>{b.box('#d3202a',0,0,0,.42,.28,.26);b.box('#fff',0,.1,.135,.18,.06,.01);b.box('#fff',0,.04,.135,.06,.18,.01);b.cyl('#6fc3ee',.34,0,.05,.07,.26);b.cyl('#fff',.34,.26,.05,.03,.08)});
const calNeb=new Pt(tel?24:40,0,p=>{p.x=calN[0]+R(-.05,.05);p.y=4.2;p.z=calN[1];p.vx=(CX-.1-p.x)*1.5+R(-.3,.3);p.vz=(CZ-p.z)*1.5+R(-.3,.3);p.m=p.l=R(.35,.6);p.s=.12;p.r=.8;p.g=.93;p.b=1;p.a=.6},(p,d)=>{p.x+=p.vx*d;p.z+=p.vz*d;p.y-=d*.25;p.s+=d*.3;p.a=.6*p.l/p.m});
const CX=-47.9,CZ=26.45,calN=[-47.6,25.95],CY=3.75,cAMB=[-42.2,29.4],cRET=[-40.3,29.75],cIMB=[[-47,27.25],[-48.5,27.6],[-48.2,28.6],[-45,28.6],[-42,27.6],[-39.6,28.2],[-38.6,29]],cBARP=[[-39.7,29.9],[-40.4,28.3],[-43.4,27.7],[-45.6,27.3],[-47,27.25]];
let calT=0,calS=0;
/* da capo, o via dalla scena: anche a metà del carico non restano ambulanza, barella e persona */
const azzeraCalore=()=>{calT=calS=0;if(CARICHI.calore){delete CARICHI.calore;if(!VPS.id)AMP.visible=false}calPS.visible=false};
function malore(dt){const z=Z.find(z=>z.id==='calore'),n=sel===z,q=n?z.q:0;if(!n&&(calT||CARICHI.calore))azzeraCalore();
 if(!n||!z.go&&q<.5)calT=calS=0;else if(calmo){calT=30;calS=15}else if(q>.97){calT+=dt;if(calT>5.6&&PA.id==='calore'&&!PA.s)parti();if(calT>15&&arrivo())calS+=dt}
 const T1=calT,U=calS,v=n,E1=k=>k*k*(3-2*k),amb=cl((T1-8.2)/4.6),giu=E1(cl((T1-13)/1.3)),alza=E1(cl((U-30)/1.4)),ab=U>=44.2;
 /* la persona: in piedi al sole, poi accompagnata all'ombra, poi distesa */
 const PW=[[-46.4,28.9],[-46.6,27.8],[-46.95,26.6]];calMal.visible=v&&T1<8.2;calMal.position.set(PW[0][0]+sin(T1*1.7)*.05,CY,PW[0][1]);calMal.rotation.y=-.5;calMal.rotation.z=calmo?0:sin(T1*1.7)*.05;
 vo2(calW,PW,amb*.999,dt,-PI/2,CY,v&&T1>=8.2&&T1<13);
 /* piedi verso est, testa verso ovest; si distende girando attorno ai piedi. Sulla barella è la stessa figura */
 const b=calBar.position,sB=U>=30;calGiu.visible=v&&T1>=13&&U<32;calGiu.rotation.order='YXZ';calGiu.rotation.set(PI/2*(1-giu),PI/2,0);calGiu.position.set(-46.95,CY,CZ);if(sB){const r=calBar.rotation.y,a=alza;calGiu.rotation.y=PI/2;calGiu.position.set(mix(-46.95,b.x+.6,a),mix(CY,b.y+.44,a)+sin(a*PI)*.12,mix(CZ,b.z,a));void r}
 /* non risponde ma respira: dopo il controllo la si gira su un fianco; i sanitari la rimettono supina per valutarla */const fia=E1(cl((T1-16)/1.3))*(1-E1(cl((U-6)/1.3)));calGiro.rotation.z=fia*1.4;calGiro.position.y=.17+fia*.08;calFia.visible=fia>.35;calSup.visible=!calFia.visible;
 calPanni.visible=U>13;calGiacca.visible=v&&T1>17.6&&!ab;calGiacca.position.set(-48.2,CY,25.4);
 /* chi l'ha vista: chiama il 112, la accompagna, la aiuta; poi lascia il posto ai sanitari */
 calTel.visible=v&&T1>1.4&&T1<8;calTel.position.set(-45.5,CY,28.7);calTel.rotation.y=-PI/2;const acc=U>4.4?1:0;
 vo2(calTes,acc?[[-47.5,27.15],[-46.6,28.4],[-45.4,29.9]]:T1<8?[[-44.6,28],[-45.5,28.7]]:[[-45.5,28.7],[-46,27.7],[-46.6,27.2],[-47.5,27.15]],acc?cl((U-4.4)/2):T1<8?cl(T1/1.4):cl((T1-8.2)/5.6),dt,acc?-1.9:PI,CY,v&&!calTel.visible);if(acc&&calTes.f){calTes.f.visible=false;calTes.g.visible=v}
 /* sanitari: scendono dalla cabina, uno alla testa e uno al fianco */
 const via=cl((U-32)/6),va1=cl((U-1)/4),vb=cl((U-1.4)/4.4),va3=cl((U-20.5)/3.8);
 const S0=[[-43.1,28.2],[-45.2,27.6],[-47.4,27.9],[-48.7,27.4],[-48.75,26.5]],S1=[[-43.4,30.6],[-44,30.4],[-45.6,28.2],[-46.2,26.6],[-46.5,25.8],[-47.35,25.75]],S1b=[[-47.35,25.75],[-46.3,26.2],[-45,27.5],[-42.2,27.7],[-40.5,28.6]];
 const p0=vo2(calSan[0],U<32?S0:S0,U<32?va1:1,dt,PI/2,CY,v&&U>.8&&U<32);
 const spi=U>=24.6,c0=U>=5&&U<20.5;if(!spi)vo2(calSan[1],U<20.5?S1:S1b,U<20.5?vb:va3,dt,0,CY,v&&U>.8&&U<32);
 /* prima si guarda e si parla (in piedi chino), poi ci si inginocchia per raffreddare */
 calSta.forEach((g,i)=>{const w=calSan[i],alt=i===1?U>5.8&&U<9.5:U>=20.5&&U<32;g.visible=!!(v&&alt&&w.f&&w.f.visible);if(g.visible){g.position.copy(w.f.position);g.rotation.copy(w.f.rotation);w.f.visible=false}});
 calBorsa.visible=v&&U>5&&!ab;calBorsa.position.set(-46.75,CY,25.55);calNeb.o.visible=v&&U>10&&U<20.4;if(calNeb.o.visible)calNeb.step(dt,1);
 /* barella: arriva vuota, la persona viene sollevata, si va all'ambulanza e si sale */
 if(spi&&U<32)spinge(calBar,calSan[1],cBARP,E1(cl((U-24.6)/4.8)),dt,v);if(U>=29.6&&U<32)calBar.rotation.y=GIR(calBar.rotation.y,-PI/2,min(1,dt*4));calBar.visible=v&&U>=24.6&&U<32;
 {const f=PA.f&&PA.f[0],c=v&&U>=32&&!ab;if(c){if(f&&PA.id==='calore'&&f.g.visible){AMP.position.copy(f.g.position);AMP.rotation.copy(f.g.rotation);f.g.visible=false}else if(!AMP.visible&&!PA.id){AMP.position.set(cAMB[0],3.76,cAMB[1]);AMP.rotation.set(0,PI-.2,0)}AMP.visible=true;for(const o of PRES.calore||[])if(o.mezzo)o.visible=false;imbarca('calore',AMP,calPS,calSan[1],calSan[0],cIMB,U-32,7,dt,-1)}else if(VPS.id!=='calore'&&n){AMP.visible=false;delete CARICHI.calore;if(f&&PA.id==='calore'&&PA.s===2)f.g.visible=true}}
 versoPS('calore',v&&ab,dt,cAMB,calPS);
 if(n&&regiaAutomatica()&&dt>0&&VPS.id!=='calore'){if(T1>.2&&U<32)Object.assign(D,{x:mix(-46.2,-47.3,cl((T1-8)/5)),y:4.6,z:27,r:(U>0?10.5:12)*quanto(z),t:GIR(D.t,-.12,1),p:1.02});else if(U>=32){const p=calPS.position;Object.assign(D,{x:mix(p.x,-41.5,.35),y:4.7,z:mix(p.z,29.2,.35),r:12*quanto(z),t:GIR(D.t,.55,1),p:.9})}}
 faseTesto('calore',n,!q||q<.3?'':T1<=1.4?'Fa molto caldo. Una persona al sole comincia a stare male.':T1<8.2?'Chi è vicino se ne accorge e chiama subito il 112.':U<=.6?(T1<13?'Può camminare: la accompagna piano all’ombra.':T1<16?'All’ombra si sdraia e non risponde più. Chi la aiuta richiama il 112 in vivavoce e controlla se respira.':'Respira normalmente: la mette su un fianco, le toglie la giacca e le fa aria. Non le dà da bere.'):U<11?'I soccorritori scendono dall’ambulanza. Controllano se risponde e come respira.':U<20.5?'La raffreddano subito: acqua spruzzata, panni bagnati e aria.':U<32?'Prima la raffreddano, poi i sanitari decidono di portarla in ospedale.':VPS.T>4.5?'Al Pronto Soccorso la affidano al personale dell’ospedale.':ab?'Durante il viaggio un soccorritore resta con lei e continua a raffreddarla.':'La portano in barella fino all’ambulanza.')}
FINITO.calore=()=>false;

/* ===== arresto cardiaco: dialoghi e gesti sullo stesso orologio (IRC 2025, cap. 4). T = secondi dall'inizio, U = da quando i sanitari sono accanto alla persona, VPS.T = dall'arrivo al Pronto Soccorso =====
   [orologio, inizio, durata massima, chi parla, frase]: il numero del file voci/defibrillatore-NN.mp3 è la posizione nell'elenco. Se la voce manca o i suoni sono spenti resta il sottotitolo. */
const DIA=[
['T',.5,3,'Soccorritore','Qui è sicuro. Ehi, mi senti?'],
['T',4,3.5,'Soccorritore','Non risponde. Chiamo il 112 in vivavoce.'],
['T',9,3.5,'Operatore','Emergenza sanitaria. Respira normalmente?','Il 112 passa la chiamata all’emergenza sanitaria.'],
['T',13,4,'Soccorritore','No. Fa solo qualche respiro lento e rumoroso.'],
['T',17.5,5.5,'Operatore','Può essere un arresto cardiaco. I soccorsi stanno arrivando. Metta le mani al centro del torace e prema.'],
['T',24,6,'Operatore','Braccia dritte. Prema giù da cinque a sei centimetri, da cento a centoventi volte al minuto.'],
['T',31,4,'Operatore','Dopo ogni pressione lasci risalire il torace.'],
['T',35.5,3,'Operatore','C’è un defibrillatore lì vicino?'],
['T',39,3.5,'Seconda persona','Sì, è nella colonnina. Vado a prenderlo!'],
['T',43,7,'Operatore','Lei faccia solo le compressioni. Chi è addestrato alterna trenta compressioni e due ventilazioni.'],
['T',51,3,'Seconda persona','Eccolo! Lo accendo.'],
['T',54.5,5,'Voce del DAE','Applicare gli elettrodi sul torace nudo, come nelle figure.'],
['T',60,4,'Operatore','Lei intanto non si fermi: continui a premere.'],
['T',65,4,'Voce del DAE','Analisi in corso. Non toccare la persona.'],
['T',69.5,3.5,'Voce del DAE','Scarica consigliata. Allontanarsi.'],
['T',73.5,2.5,'Seconda persona','Nessuno lo tocchi! Premo il pulsante.'],
['T',76.5,4,'Voce del DAE','Scarica erogata. Riprendere subito le compressioni.'],
['T',81.5,6,'Operatore','Bene. Si riprende subito anche quando il defibrillatore dice che la scarica non serve.'],
['T',88,3.5,'Seconda persona','Sei stanco? Ti do il cambio.'],
['U',.5,4,'Sanitario','Siamo arrivati. Continua: adesso subentriamo noi.','In questo esempio il tempo è accorciato: di solito il DAE ripete l’analisi ogni due minuti.'],
['U',5,5.5,'Soccorritore','Non rispondeva e non respirava normalmente. Il defibrillatore ha dato una scarica.','In questo esempio il tempo è accorciato: di solito il DAE ripete l’analisi ogni due minuti.'],
['U',11.5,3,'Sanitario','Nuova analisi: nessuno lo tocchi.'],
['U',15.5,4,'Sanitario','Nessuna scarica. Riprendiamo subito le compressioni.'],
['U',22,7,'Sanitario','In questo esempio torna a respirare normalmente. Lo valutiamo, poi decidiamo il trasporto.'],
['U',30,5,'Sanitario','Andiamo al Pronto Soccorso. Resto accanto a lui per tutto il viaggio.'],
['P',.5,6,'Sanitario','Arresto cardiaco. Massaggio iniziato subito e una scarica. Ora respira normalmente: lo affidiamo a voi.'],
['P',7,3.5,'Pronto Soccorso','Lo prendiamo in carico noi.']];
/* quando il massaggio si ferma: solo per analisi e scarica, e quando la persona torna a respirare normalmente */
const premeT=T=>T>=21&&!(T>=65&&T<76.5),premeU=U=>U<11.3||U>=15.3&&U<22,CR={T:0,W:0,U:0,preme:false,k:-1,voci:0};
/* voci dei dialoghi: una alla volta, mai sopra la voce del luogo, mai con i suoni spenti */
let diaA=null;function diaZitto(){if(diaA){diaA.pause();diaA=null}}
/* le registrazioni non ci sono ancora: finché VOCIDIA è 0 il gioco non le chiede e restano i sottotitoli */
const VOCIDIA=0;
function diaVoce(k){diaZitto();if(!VOCIDIA||!SU.on.effetti||!vo.paused||giro||partita||pausa)return;const a=new Audio('voci/defibrillatore-'+String(k+1).padStart(2,'0')+'.mp3?v=1');diaA=a;CR.voci++;a.onended=()=>{if(diaA===a)diaA=null};a.onerror=()=>{if(diaA===a)diaA=null};const p=a.play();if(p)p.catch(()=>{if(diaA===a)diaA=null})}
const azzeraCuore=()=>{CR.T=CR.W=CR.U=0;CR.k=-1;CR.testo='';rcpT=0;diaZitto()};
/* chi preme: stessa figura per il primo cittadino, per chi gli dà il cambio e per il sanitario */
const massaggia=(x,z,ry,o)=>{const g=gr(x,3.72,z);g.rotation.y=ry;nb(g,b=>{for(const q of[-.1,.1]){osso(b,o.g,[q,.4,.27],[q,.09,.33],.078);osso(b,o.g,[q,.09,.33],[q,.08,-.03],.066);b.box('#2b2624',q,.03,-.16,.11,.09,.2)}});const u=gr(0,.4,.27,g);nb(u,b=>{const s=o.pe,c=o.c,sp=[0,.27,.36];b.a('cap',c,0,.13,.17,.165,.19,.125,Math.atan2(sp[2],sp[1]));for(const q of[-1,1]){osso(b,c,[q*.165,sp[1]-.01,sp[2]-.01],[q*.03,-.02,.355],.052);osso(b,s,[q*.045,.01,.355],[q*.012,-.06,.355],.04)}
 b.a('ico',s,0,-.07,.355,.075,.05,.075);b.a('ico',s,.01,-.04,.36,.065,.045,.065);b.a('cap',s,0,sp[1]+.08,sp[2]+.05,.055,.05,.055,.6);b.a('sph',s,0,sp[1]+.2,sp[2]+.13,.135,.15,.135);b.a('sph',o.h,0,sp[1]+.265,sp[2]+.1,.148,.115,.145);for(const q of[-.05,.05])b.box('#1d1d22',q,sp[1]+.16,sp[2]+.252,.03,.036,.02)});g.busto=u;g.visible=false;return g};
const oUNO={c:'#c0392b',g:'#34435e',pe:'#f0c9a4',h:'#3a2a20'},oDUE={c:'#f2b134',g:'#4c4a48',pe:PELLE[1],h:CAP[0]},massa2=massaggia(-20,52.96,PI,oDUE);
/* il primo soccorritore: mani sulle spalle per svegliare la persona, poi il telefono in vivavoce a terra */
const crSveglia=gr(-20.32,3.72,51.7),crGuarda=gr(-20.32,3.72,51.7),crFono=gr(-20.72,3.735,51.86);nb(crSveglia,b=>persona(b,0,0,0,0,{...oUNO,k:'gin',mi:[[-.13,.36,.4],[.13,.36,.4]]}));nb(crGuarda,b=>persona(b,0,0,0,0,{...oUNO,k:'gin',rx:.3,mi:[[-.12,.3,.3],[.12,.34,.3]]}));nb(crFono,b=>{b.box('#111820',0,0,0,.11,.02,.2);b.box('#7ec8f0',0,.02,0,.09,.004,.17)});
const crOnde=[0,1].map(()=>{const m=new T.Mesh(new T.TorusGeometry(.2,.012,8,28),new T.MeshBasicMaterial({color:'#7ec8f0',transparent:true}));m.position.set(-20.72,3.8,51.86);m.rotation.x=PI/2;S.add(m);m.visible=false;return m});
const crDue=fg(oDUE),crDAE=gr(-19.6,3.72,53.2);nb(crDAE,b=>{b.box('#0a8a43',0,0,0,.34,.16,.28);cuoreDAE(b,0,.162,0,'y')});crDAE.visible=false;
const CPAZ={c:PEV,sp:PEV,br:'#2e86ab',g:'#34435e',pe:PEV,h:CAV},crVuota=barella(0),crA=fg(MISE),crB=fg({...MISE,lu:1}),crPiena=barella(CPAZ,'#f2c94c',1),PDAE=[[-20,51.25],[-21.3,50.9],[-21.2,49.6],[-19.2,48.6],[-16.6,48.1],[-13.6,48.1]],PDAR=PDAE.slice().reverse();
/* zero testo quando la frase è finita: resta la didascalia di ciò che si vede */
function arresto(dt,t){const z=Z.find(z=>z.id==='defibrillatore'),via0=z.go>0||z.q>0,ferma=calmo&&sel===z&&!z.toc,n=sel===z&&via0||ferma;
 if(calmo&&sel!==z)z.toc=0;
 if(!n){if(CR.T||CR.sporco!==0||sel===z){CR.sporco=0;azzeraCuore();for(const g of[massa2,crSveglia,crGuarda,crFono,crDAE,...crOnde,crDue.g,crVuota,rcpNudo,rcpMass,rcpPronto,rcpVent,rcpVentS,rcpPallone,rcpGin,placcheC,placcheR,daeNo,usaD,porta22.g,...rcpSan.map(w=>w.g),...rcpCitt.map(w=>w.g)])g.visible=false;crPiena.visible=crA.g.visible=crB.g.visible=false;if(VPS.id==='defibrillatore')versoPS('defibrillatore',0,0,0,crPiena);AMP.visible=VPS.id!==0&&AMP.visible;delete CARICHI.defibrillatore;bus.rotation.x=calmo?.075:.075+.075*sin(t*TAU*1.83)}/* la persona a terra si vede solo nella sua scena */rcpVittima.visible=mass.visible=sel===z;return}
 CR.sporco=1;const kc=k=>calmo?(k>0?1:0):cl(k),pos=[-15.6,46.2];
 /* «riduci movimento»: prima di premere il pulsante si vede già il gesto giusto, fermo, con il DAE collegato */if(ferma){CR.T=62;CR.ferma=1}else{if(CR.ferma){CR.ferma=0;CR.T=0}CR.T+=dt}if(CR.T>=80&&PA.id==='defibrillatore'&&!PA.s)parti();
 if(CR.T>=92.5&&arrivo()){if(CR.W<6)CR.W+=calmo?6:dt;else CR.U=calmo?min(35,CR.U+dt):CR.U+dt}
 const T1=CR.T,W=CR.W,U=CR.U,sul=W>=6,preme=sul?premeU(U):premeT(T1),V=VPS.id==='defibrillatore'?VPS.T:0,via=U>=36.4;CR.preme=preme;rcpT=V>14.8||calmo&&U>=35?1:min(.994,(min(T1,92.5)+U)/160);
 {const f=(t*1.83+.75)%1;if(preme&&f<battP&&dt)SU.battito();battP=f}
 const batte=preme?(calmo?.075:.075+.075*sin(t*TAU*1.83)):-.5,uno=!sul&&T1>=17&&T1<89.2,due=T1>=89.2&&!(sul&&U>=4.6),san=sul&&U>=4.6&&U<23;
 bus.rotation.x=T1<21?-.5:batte;massa2.busto.rotation.x=batte;rcpBus.rotation.x=batte;mass.visible=uno;massa2.visible=due;rcpMass.visible=san;rcpMass.position.x=-20;
 crSveglia.visible=T1<8.4;crSveglia.rotation.x=!calmo&&T1<3.4?sin(T1*13)*.035:0;crGuarda.visible=T1>=8.4&&T1<17;crFono.visible=T1>=5&&!via;crOnde.forEach((m,i)=>{const k=(t*.8+i/2)%1;m.visible=!calmo&&crFono.visible&&!sul;m.scale.setScalar(.5+k*1.2);m.material.opacity=(1-k)*.8});
 /* seconda persona: va alla colonnina, torna con il DAE, lo accende e mette le placche */
 const PC1=[[-18.1,53.7],[-17.6,52.4],[-17.2,51.1]],a=kc((T1-39.4)/3.4),b=kc((T1-44)/6);if(b<=0)vo2(crDue,PC1,a,dt,a>=1?0:-2.3,3.74,T1<44);else crDue.g.visible=false;{const[x,y]=lungo([[-17.2,51.1],[-17.7,52.6],[-18.8,53.5],[-20.05,53.45]],b);va(porta22,x,3.74,y,dt,PI);porta22.g.visible=b>0&&b<1}
 usaD.visible=b>=1&&!due&&!sul;crDAE.visible=T1>=89.2&&!(sul&&U>1);
 const nudo=T1>=56;rcpVittima.visible=!nudo;rcpVittima.position.set(-19.3,3.89,52.34);rcpVittima.rotation.y=0;placcheC.visible=T1>=59&&!(sul&&U>1);placcheR.visible=sul&&U>1&&U<23;daeNo.visible=!sul&&T1>=65&&T1<76.5||sul&&U>=11.3&&U<15.3;rcpCop.visible=U>25.5;
 /* il primo si alza e poi racconta, il secondo si sposta quando subentra il sanitario */
 {const k=kc((T1-89.2)/2.2),[x,y]=lungo([[-20,51.72],[-21,51.1],[-22.3,51.7]],k);va(rcpCitt[0],x,3.72,y,dt,PI/2);rcpCitt[0].g.visible=T1>=89.2&&!via;const k2=kc((U-4.6)/2),[u,w]=lungo([[-20,53.2],[-20.8,53.8],[-21.7,53.7]],k2);va(rcpCitt[1],u,3.72,w,dt,2.4);rcpCitt[1].g.visible=sul&&U>=4.6&&!via}
 /* sanitari: uno si inginocchia pronto a subentrare, uno alla testa, uno con il loro DAE */
 const PS1=[[[-15.1,47.35],[-15.1,48.6],[-18.6,50.4],[-20.45,51.5]],[[-14.5,47.4],[-15.1,50.6],[-16.6,52.6],[-18,54.1],[-19.15,53.6]],[[-16.6,47.35],[-16.8,48.8],[-20.8,50.9],[-21.3,52.3]]];
 const giaL=U>=23;rcpSan.forEach((w,i)=>{if(giaL&&i>0)return;const k=kc((W-i*.25)/5.5),[x,y]=lungo(PS1[i],k);va(w,x,3.72,y,dt,i===1?PI:i?PI/2:0);w.g.visible=W>0&&W<6&&(k<1||calmo)});
 rcpPronto.visible=sul&&U<4.6||U>=23&&U<34;rcpPronto.position.x=U>=23?-20.1:-20.52;rcpGin.position.x=-19.35;rcpGin.visible=sul&&U<23;const ven=sul&&U<22&&preme&&U>=4.6;rcpVent.visible=ven;rcpVentS.visible=sul&&U<34&&!ven;rcpPallone.visible=sul&&U>1&&U<22;rcpPallone.position.set(ven?-20.285:-20.54,ven?3.995:4.08,52.34);rcpPallone.scale.z=1;
 /* barella: arriva vuota, la persona viene sollevata, poi si va all'ambulanza */
 const lv=E3(kc((U-33.9)/1.6));if(giaL&&!via&&!calmo){const k=cl((U-23)/4.2);if(k<1){const[x,y]=lungo([[-19.15,53.6],[-18,54.1],[-16.6,52.6],[-15.4,50.4]],k);va(crA,x,3.72,y,dt,0);crA.g.visible=true;crVuota.visible=false}else spinge(crVuota,crA,PDAR,cl((U-27.2)/6),dt,1);if(U>=33.2)crVuota.rotation.y=-PI/2;crVuota.visible=k>=1&&lv<1}else crVuota.visible=!!calmo&&giaL;if(calmo&&giaL){crVuota.position.set(-20,3.75,51.25);crVuota.rotation.y=-PI/2}
 rcpNudo.visible=nudo&&lv<1;rcpNudo.position.set(mix(-19.3,-19.38,lv),mix(3.89,4.37,lv)+sin(lv*PI)*.08,mix(52.34,51.25,lv));rcpNudo.rotation.y=0;if(!via)crPiena.visible=lv>=1;if(lv>=1&&!via){crPiena.position.set(-20,3.75,51.25);crPiena.rotation.y=-PI/2;crPiena.gambe.scale.y=1}
 let C=0;if(via&&U<49.6){const f=PA.id==='defibrillatore'&&PA.f&&PA.f[0];if(U<37||!AMP.visible||f&&f.g.visible){if(f&&PA.s===2){AMP.position.copy(f.g.position);AMP.rotation.copy(f.g.rotation);f.g.visible=false}else{AMP.position.set(pos[0],3.76,pos[1]);AMP.rotation.set(0,PI,0)}for(const o of PRES.defibrillatore||[])if(o.mezzo)o.visible=false}AMP.visible=true;C=imbarca('defibrillatore',AMP,crPiena,crA,crB,PDAE,U-36.4,8,dt)}
 if(via&&U>=49.6)crB.g.visible=crA.g.visible=false;if(U>=49.6||VPS.id==='defibrillatore')versoPS('defibrillatore',U>=49.6,dt,pos,crPiena);
 if(regiaAutomatica()&&dt>0&&VPS.id!=='defibrillatore'){const p=crPiena.position,q=quanto(z);Object.assign(D,via?{x:mix(p.x,-16.6,.5),y:4.6,z:mix(p.z,48,.5),r:12*q,t:GIR(D.t,.55,1),p:.88}:T1>38.5&&T1<51?{x:-18.7,y:4.6,z:52,r:12*q,t:GIR(D.t,.2,1),p:1}:sul&&U>23?{x:-19.6,y:4.5,z:51.9,r:11.5*q,t:GIR(D.t,.15,1),p:.95}:{x:-19.9,y:4.4,z:52.2,r:(T1<38.5?8.2:9.4)*q,t:GIR(D.t,T1>88&&!(sul&&U>4.6)?1:W>0?-.3:.2,1),p:1})}
 /* sottotitoli, in sincrono con i gesti */
 const O={T:sul||W>0?-1:T1,U:sul&&V<=0?U:-1,P:V>0?V:-1};let k=-1;DIA.forEach((d,i)=>{const u=O[d[0]];if(u>=d[1]&&u<d[1]+d[2])k=i});if(calmo&&k<0&&U>=35)k=24;
 if(k!==CR.k){CR.k=k;if(k>=0&&dt)diaVoce(k)}
 const d=DIA[k],nota=d?d[5]||'':'',base=d?'':V>10.5?'Al Pronto Soccorso la persona è affidata al personale dell’ospedale.':U>=49.6?'L’ambulanza porta la persona al Pronto Soccorso. Un sanitario resta sempre accanto a lei.':via?'La persona sale in ambulanza. Un sanitario resta accanto a lei.':U>=22?'Il massaggio si ferma perché la persona respira normalmente. I sanitari continuano a controllarla.':sul||W>0||T1>=91.5?'Il massaggio continua, senza pause, finché subentrano i sanitari.':T1>=21?'Il massaggio continua, forte e veloce, al centro del torace.':'';
 const testo=(d?d[3]+': «'+d[4]+'»':base)+(nota?' '+nota:'');if(testo!==CR.testo){CR.testo=testo;const p=$('faseV');if(p){p.textContent='';if(d){const b=document.createElement('b');b.textContent=d[3]+': ';p.append(b,'«'+d[4]+'»');if(nota){const i=document.createElement('small');i.textContent=nota;p.append(document.createElement('br'),i)}}else p.textContent=base}}
}

/* ===== blackout: due persone ferme in ascensore. Vano in sezione accanto al condominio: chi è dentro preme l'allarme e aspetta; i Vigili del fuoco mettono in sicurezza l'impianto, rassicurano,
   portano la cabina al piano e aprono solo quando è sicuro. Non si vede come si fa: è un lavoro da soccorritori addestrati. ===== */
const AX=46,AZ=40.6,AY=3.72,ASC=gr(AX,AY,AZ),PIANO=1.75;INGOMBRI.push([AX,AZ,0,3.6,2]);nb(ASC,b=>{b.box('#b9aa92',0,-1,0,3.7,1,2.1);b.box('#d8cdb8',0,0,-.94,3.6,2*PIANO+.1,.12);b.box('#d8cdb8',-1.74,0,0,.12,2*PIANO+.1,1.9);b.box('#d8cdb8',1.74,0,0,.12,2*PIANO+.1,1.9);b.box('#c9b79a',-.6,-.02,0,2.3,.04,1.86);b.box('#c9b79a',-.6,PIANO-.1,0,2.3,.115,1.86);b.box('#a3492f',0,2*PIANO+.1,0,3.9,.14,2.2);
 /* vano: pareti scure, guide */b.box('#59636c',1.14,0,-.86,1.08,2*PIANO,.04);b.box('#59636c',.56,0,-.75,.08,2*PIANO,.35);for(const f of[0,1])b.box('#59636c',.56,f*PIANO+1.42,.1,.08,.33,1.5);for(const x of[.68,1.62])b.box('#aab4bc',x,0,-.6,.04,2*PIANO,.05);
 /* quadro di comando */b.box('#8b949c',-1.2,.7,-.84,.42,.55,.1);b.box('#26313e',-1.2,.8,-.78,.32,.35,.02);
 /* luce di emergenza sul pianerottolo */for(const f of[0,1])b.box('#f4f6f8',-.6,f*PIANO+1.42,-.84,.4,.12,.08)});
cassa('ASCENSORE',1.5,.28,.95,2*PIANO+.42,.95,0,'#33698f','#fff',ASC,1);const luciA=[0,1].map(f=>{const m=new T.Mesh(G.box,new T.MeshBasicMaterial({color:'#fff2c0'}));m.position.set(-.6,f*PIANO+1.48,-.79);m.scale.set(.34,.07,.03);ASC.add(m);return m});
const CAB=gr(1.15,.86,-.05,ASC);nb(CAB,b=>{b.box('#aeb7bf',0,0,0,1,.07,1.3);b.box('#aeb7bf',0,1.32,0,1,.07,1.3);b.box('#dfe5ea',0,.07,-.62,1,1.25,.05);b.box('#dfe5ea',.48,.07,0,.04,1.25,1.3);b.box('#26313e',.2,.62,-.585,.2,.42,.02);b.cyl('#444',0,1.39,-.1,.025,1.1)});
/* porte verso il pianerottolo: due ante della cabina, due per piano */const anteA=[-1,1].map(q=>{const g=gr(-.49,.07,q*.32-.02,CAB);nb(g,b=>b.box('#c3ccd4',0,0,0,.04,1.25,.62));return g}),anteP=[0,1].map(f=>[-1,1].map(q=>{const g=gr(.52,f*PIANO,q*.32-.07,ASC);nb(g,b=>b.box('#8fa3b4',0,0,0,.04,1.4,.62));return g}));
const pulsA=new T.Mesh(G.sph,new T.MeshBasicMaterial({color:'#ffcf3a'}));pulsA.scale.setScalar(.075);pulsA.position.set(.2,.95,-.56);CAB.add(pulsA);
const oA1={c:'#8a5aa8',g:'#34435e',pe:PELLE[0],h:CAP[1],lu:1,s:.92},oA2={c:'#2e86ab',g:'#4c4a48',pe:PELLE[2],h:CAP[0],s:.92},asIn=[gr(.14,.07,-.2,CAB),gr(-.14,.07,.3,CAB)],asFuori=[fg(oA1),fg(oA2)];nb(asIn[0],b=>persona(b,0,0,0,PI-.3,{...oA1,k:'',mi:[[-.2,.52,.06],[.1,.95,.3]]}));nb(asIn[1],b=>persona(b,0,0,0,-.6,{...oA2,k:''}));
const asVic=fg({c:'#3b8f5a',g:'#34435e',pe:PELLE[3],h:CAP[2]},'tel'),asVF=[fg(VVF,'av'),fg({...VVF,lu:1},'gin')],asT=[['ALLARME'],['IMPIANTO MESSO','IN SICUREZZA'],['CABINA AL PIANO:','SI PUÒ USCIRE'],['FUORI SERVIZIO: DEVE','CONTROLLARE IL TECNICO']].map((t,i)=>{const m=cassa(t,i?1.9:.9,i?.5:.26,-.7,2*PIANO-(i?.55:.45),.98,0,['#d3202a','#0b3a75','#0a8a43','#8f3d28'][i],'#fff',ASC,1);m.visible=false;return m});
const ASCE={T:0,U:0,cab:.86,porta:0,sicura:0,fatto:0};
function ascensore(dt,t){const z=Z[16],n=sel===z;if(!n){if(ASCE.sporco!==0){ASCE.T=ASCE.U=ASCE.porta=ASCE.sicura=ASCE.fatto=ASCE.sporco=0;ASCE.cab=CAB.position.y=.86;[...asFuori,...asVF,asVic].forEach(w=>{w.g.visible=false;if(w.f)w.f.visible=false});asT.forEach(m=>m.visible=false);luceG.intensity=0;asIn.forEach(g=>g.visible=false);CAB.position.y=0;anteA.concat(anteP[0]).forEach((g,i)=>{g.scale.z=1;g.position.z=(i%2?1:-1)*.32-(i<2?.02:.07)})}return}
 ASCE.sporco=1;const buio=z.q>.6;if(buio||ASCE.T>0)ASCE.T+=calmo?99:dt;if(ASCE.T>6&&PA.id==='blackout'&&!PA.s)parti();if(ASCE.T>7&&arrivo())ASCE.U=calmo?14.6:ASCE.U+dt;const T1=ASCE.T,U=ASCE.U,e=E3;
 /* ordine fisso: impianto sicuro, cabina al piano, via libera, poi la porta */
 const sic=ASCE.sicura=U>7?1:0,giu=e(cl((U-8.4)/4.2)),pari=giu>=1,via=pari&&U>13.8,ap=ASCE.porta=via?e(cl((U-14)/1.4)):0;CAB.position.y=ASCE.cab=T1>0?mix(.86,-.05,giu):0;anteA.concat(anteP[0]).forEach((g,i)=>{g.scale.z=1-.86*ap;g.position.z=(i%2?1:-1)*(.32+.27*ap)-(i<2?.02:.07)});
 const bl=calmo||sin(t*7)>-.2;pulsA.material.color.set(T1>1.2&&!pari&&bl?'#ff3a2a':'#ffcf3a');asT[0].visible=T1>1.2&&U<5&&bl;asT[1].visible=!!sic&&U<13.4;asT[2].visible=via&&U<22;asT[3].visible=U>=22;ASCE.fatto=U>=22?1:0;luciA.forEach(m=>m.material.color.set(buio||U>0?'#fff2c0':'#f6fbff'));luceG.position.set(AX-.5,AY+2.5,AZ+1.6);luceG.distance=9;luceG.intensity=buio||T1>0?13:0;
 /* chi è nella cabina esce accompagnato, uno alla volta */
 asFuori.forEach((w,i)=>{const k=cl((U-15.8-i*2)/3.6),o=asIn[i];o.visible=T1>0&&k<=0;vo2(w,[[AX+.95-i*.1,AZ-.05+i*.2],[AX+.3,AZ-.05],[AX-.6,AZ+.5],[AX-1-i*.1,AZ+1.7],[AX-1.9+i*.9,AZ+2.5]],k,dt,.3,AY+.03,k>0)});
 vo2(asVic,U>1.5?[[AX-.9,AZ+.55],[AX-1.2,AZ+1.6],[AX-2.7,AZ+2.2]]:[[AX-1.6,AZ+2.4],[AX-.9,AZ+1.4],[AX-.9,AZ+.55]],U>1.5?cl((U-1.5)/2):cl((T1-2)/2.4),dt,U>1.5?PI*.8:PI/2,AY+.03,T1>2);
 const PV=[[[AX+1.4,AZ+2.7],[AX-.6,AZ+1.9],[AX-.35,AZ+.35]],[[AX+1.6,AZ+3.1],[AX-1,AZ+2],[AX-1.15,AZ-.2]]];asVF.forEach((w,i)=>vo2(w,PV[i],cl((U-.4-i*.5)/3.4),dt,i?PI:PI/2,AY+.03,U>.4));
 if(regiaAutomatica()&&dt>0&&PA.s!==1&&(T1>4||U>0))Object.assign(D,{x:AX-.4,y:AY+1.7,z:AZ+.4,r:9.8*quanto(z),t:GIR(D.t,-.12,1),p:1.18});
 faseTesto('blackout',n,!buio&&T1<=0?'':U>=22?'L’ascensore resta fermo anche quando torna la corrente: prima lo deve controllare il tecnico.':U>13.8?'Il Vigile del fuoco dice che è sicuro: solo adesso si apre la porta e le persone escono accompagnate.':U>7?'L’impianto è in sicurezza e la cabina arriva al piano. La porta resta chiusa.':U>.4?'I Vigili del fuoco parlano con chi è dentro e mettono in sicurezza l’impianto.':T1>4.4?'Chi è fuori parla con loro e chiama i soccorsi. Nessuno prova ad aprire la porta.':'Due persone sono ferme in ascensore. Premono il pulsante di allarme e aspettano con calma: non provano a uscire da sole.')}
/* piazzole: dove un mezzo lascia la strada per fermarsi o per girare, e sotto i mezzi già fermi, il terreno è battuto o asfaltato */
{const pz=[],visti=new Set,VIEM=[],dove=(P,w=1.9)=>{VIEM.push(P);let o=[];const chiudi=(q)=>{if(o.length){if(q)o.push(q);const c=o.map(p=>p.map(v=>v.toFixed(1))).join();if(o.length>1&&!visti.has(c)){visti.add(c);pz.push([o,w])}}o=[]};let pr=null;for(let i=1;i<P.length;i++){const[a,b]=[P[i-1],P[i]],l=hypot(b[0]-a[0],b[1]-a[1]);if(l<.01)continue;const n=max(1,Math.ceil(l/.3)),nx=-(b[1]-a[1])/l*.85,nz=(b[0]-a[0])/l*.85;for(let k=i>1?1:0;k<=n;k++){const x=mix(a[0],b[0],k/n),z=mix(a[1],b[1],k/n);if(superficie(x+nx,z+nz,.02)&&superficie(x-nx,z-nz,.02))chiudi([x,z]);else{if(!o.length&&pr)o.push(pr);o.push([x,z])}pr=[x,z]}}chiudi()},
 sotto=(x,z,r,a,b)=>{const c=cos(r),n=-sin(r);dove([[x+c*a,z+n*a],[x+c*b,z+n*b]],b>1.6?2.3:1.9)};
 for(const id in SPED)if(SPED[id].m)for(const a of SPED[id].m){const P=stradaDi(id,a);if(P){dove(P);if(P.R&&(a[4]||['alluvione','incidente','incendio','dispersi'].includes(id)))dove(P.R)}sotto(a[1],a[2],a[3],-LUNM_(a[0]),LUNM_(a[0]))}
 /* il rimorchio taglia le curve: anche la sua scia è strada */{const a=SPED.alluvione.m[2],P=stradaDi('alluvione',a);for(const Q of P?[P,P.R||P]:[]){const L=lun(Q),T=[];let x=0,z=0;for(let s=0;s<L;s+=.15){const[a,b]=lungo(Q,s/L);if(!s){const[c,d]=lungo(Q,.5/L),l=hypot(c-a,d-b)||1;x=a-(c-a)/l*3;z=b-(d-b)/l*3}const l=hypot(x-a,z-b)||1,k=min(1,3/l);x=a+(x-a)*k;z=b+(z-b)*k;if(!(T.length&&hypot(T[T.length-1][0]-x,T[T.length-1][1]-z)<.7))T.push([x,z])}dove(T)}}
 sotto(-4,-22.4,Math.atan2(-1.6,-2.4),-1.3,1.3);
 for(const P of Object.values(USCI))dove(P);for(const P of V112)dove(P[1]),dove(P[2]);dove(VNE);dove(ARN);dove(VIA112);dove(USCAMB);dove(VIAI);dove(P9);dove(OV);dove([[95,-13.6],[89.5,-15.2],[85.2,-16.9],[83.5,-15.4],[83.4,-8],[80.8,-4.2],[OX+3,-3.6],[63.4,-3.6]]);for(const id of['calore','defibrillatore']){const m=SPED[id].m[0],P=strada2([m[1],m[2]],[83.4,-14.6],id,1.1);if(P)dove(P)}dove([[-24.6,-40],[-24.6,-32],[-23.6,-32.2]],2.4);dove([[-20.7,-40.4],[-18.85,-34.9],[-18,-33],[-17,-33.6]],2.9);dove([[-19.4,-36.2],[-17.2,-33.4]],3.4);dove([[XP,13.7],[52.3,14.8],[51.8,15.7],[50.9,16.3],[48.4,16.4]]);dove([[XP,13.9],[52.6,15],[53.2,15.9],[54.2,16.4],[57.4,16.5]]);C112.forEach((g,i)=>dove([[25.1-i*2.6,29.8],[25.3-i*2.3,28],[26.6,27],[28.6,27],[30.3,28.3],[31,31]]));dove([[BASE.jeep[0],BASE.jeep[1]],[-19.2,-37.6]]);pz.push([[[5.6,-24.7],[8.2,-24.5]],3],[[[-7.8,-24.7],[-5.8,-24.7]],3]);
 for(const k in BASE)sotto(BASE[k][0],BASE[k][1],BASE[k][1]>40&&k!=='ei'?-PI/2:0,k==='ei'?-1.8:-1.4,k==='ei'?1.8:1.4);
 S.updateMatrixWorld(true);S.traverse(o=>{if(!o.userData.ruote)return;for(const q of o.userData.ruote){const e=OB.matrix.fromArray(q.M).premultiply(o.matrixWorld).elements,s=hypot(e[0],e[2]),x=e[12],z=e[14];if(e[13]<-20||hypot(x,z)>88||s<.3||HM(x,z)<2.9)continue;sotto(x,z,Math.atan2(-e[2],e[0]),q.l[0]*s-.3,q.l[q.l.length-1]*s+.3)}});
 piazzole(pz);togliAlberi((x,z)=>VIEM.some(P=>dl(x,z,P)<1.2));
 /* cespugli e sassi solo dove non passa e non si ferma nessun mezzo */const R1=VIEM.concat(VIE,RACC).map(P=>[P,min(...P.map(p=>p[0]))-1.8,max(...P.map(p=>p[0]))+1.8,min(...P.map(p=>p[1]))-1.8,max(...P.map(p=>p[1]))+1.8]);nb(S,b=>{b.stat=1;for(const[x,z,a]of CESP)if(!R1.some(([P,x0,x1,z0,z1])=>x>x0&&x<x1&&z>z0&&z<z1&&dl(x,z,P)<1.75))b.a(...a)})}
togliAlberi((x,z)=>dl(x,z,[[11.5,34],[11.5,36.6],[20.5,37.6]])<.9||hypot(x+44.2,z+21)<1.4||dl(x,z,[[-39.6,-26.9],[-37.7,-27]])<.9||hypot(x-50.4,z+7.4)<5||x>38&&x<50&&z>10.6&&z<17);/* il secondo: davanti al treno fermo */
/* niente alberi a filo di strada */
togliAlberi((x,z)=>STRADE.some(v=>dl(x,z,v)<1.35));

calGiu.name='persona del malore';fune.forEach(f=>f.name='fune');
/* nomi delle persone che stanno al chiuso o a bordo per davvero: la prova ammette solo questi, ognuno con il suo motivo */
{const nomi=(n,...l)=>l.forEach(o=>{if(o)o.name=n}),tutti=(n,l)=>l.forEach(w=>nomi(n,w.g,w.f));for(const p of sismaFam)nomi('famiglia sotto il tavolo',p.a,p.w.g);tutti('abitante alla finestra',casaPers.map(p=>p.w));nomi('Vigile del fuoco sulla scala',pompS.g);tutti('chi si ripara dal temporale',LAG);tutti('famiglia al riparo in casa',chimFam.map(p=>p.w));tutti('scuola',cla);tutti('scuola',[ATA1,ATA2,BIMS]);nomi('scuola',SEDS);tutti('Vigile del fuoco nelle aule',VFS);tutti('sanitario nel vano',valSan);nomi('sanitario nel vano',...valSanG,valCura);nomi('persona della valanga',valTrov);UFF.forEach(u=>tutti('equipaggio della sede',[u.w,u.w2]))}
