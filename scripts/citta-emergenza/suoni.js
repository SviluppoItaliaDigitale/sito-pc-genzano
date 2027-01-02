/* Suoni della «Città dell'emergenza»: effetti dei luoghi e del gioco, musica di sottofondo. Tutto è generato dal browser: nessun file, nessun brano di altri.
   Partono solo dopo il primo tocco, si spengono dal pulsante con l'altoparlante e si abbassano da soli quando parla la voce.
   Il segnale di IT-alert vero non è riprodotto: qui c'è una vibrazione, per non confonderlo con un messaggio reale. */
const SU=(()=>{
const AC=self.AudioContext||self.webkitAudioContext,caso=(a,b)=>a+Math.random()*(b-a);
const leggi=k=>{try{return localStorage.getItem(k)!=='0'}catch(e){return true}},scrivi=(k,v)=>{try{localStorage.setItem(k,v?'1':'0')}catch(e){}};
const on={musica:leggi('citta-musica'),effetti:leggi('citta-effetti')},VOL={musica:.34,effetti:.8};
let c=null,gM,gE,uscita,eco,rumB,parla=0,fermo=0,amb=null,ambId='',ora=0,passoM=0,prossimo=0,prove=0;
const livelli=()=>{if(!c)return;const t=c.currentTime,d=parla?.3:1;gM.gain.setTargetAtTime(on.musica?VOL.musica*d:0,t,.35);gE.gain.setTargetAtTime(on.effetti?VOL.effetti*(parla?.25:1):0,t,.15)};
/* senza modello 3D i comandi non ci sono: nella versione testuale non parte nessun suono */
function avvia(){if(!AC||c||!self.cittaPronta)return;try{c=new AC}catch(e){return}
 uscita=c.createDynamicsCompressor();uscita.threshold.value=-16;uscita.ratio.value=6;uscita.connect(c.destination);
 gM=c.createGain();gE=c.createGain();gM.gain.value=gE.gain.value=0;gM.connect(uscita);gE.connect(uscita);
 eco=c.createDelay(1);eco.delayTime.value=.42;const r=c.createGain(),f=c.createBiquadFilter();r.gain.value=.38;f.type='lowpass';f.frequency.value=1800;eco.connect(f);f.connect(r);r.connect(eco);f.connect(gM);
 rumB=c.createBuffer(1,c.sampleRate*3,c.sampleRate);const d=rumB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 prossimo=c.currentTime+.3;livelli();if(ambId)ambiente(ambId,1);setInterval(giro,200)}
/* mattoni */
const busta=(g,t,v,a,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
function nota(f,t,v,a,d,o={}){const s=c.createOscillator(),g=c.createGain();s.type=o.tipo||'sine';s.frequency.setValueAtTime(f,t);if(o.a)s.frequency.exponentialRampToValueAtTime(o.a,t+a+d);busta(g,t,v,a,d);s.connect(g);g.connect(o.in||gE);if(o.eco)g.connect(eco);s.start(t);s.stop(t+a+d+.05)}
function soffio(t,v,a,d,tipo,f,o={}){const s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();s.buffer=rumB;s.loop=true;q.type=tipo;q.frequency.setValueAtTime(f,t);if(o.a)q.frequency.exponentialRampToValueAtTime(o.a,t+a+d);q.Q.value=o.q||.7;busta(g,t,v,a,d);s.connect(q);q.connect(g);g.connect(o.in||gE);s.start(t,caso(0,2));s.stop(t+a+d+.05)}
/* rumore continuo di un luogo: v volume, tipo e frequenza del filtro, l ondeggiamento */
function fondo(b,v,tipo,f,o={}){const s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();s.buffer=rumB;s.loop=true;q.type=tipo;q.frequency.value=f;q.Q.value=o.q||.7;g.gain.value=v;s.connect(q);q.connect(g);g.connect(b);s.start(0,caso(0,2));const n=[s];
 if(o.l){const l=c.createOscillator(),k=c.createGain();l.frequency.value=o.l;k.gain.value=o.lf?o.lf:v*(o.lv||.5);l.connect(k);k.connect(o.lf?q.frequency:g.gain);l.start();n.push(l)}return{n,g,q}}
const tuono=()=>{const t=c.currentTime+.05;soffio(t,.5,.03,.5,'lowpass',420,{a:120});soffio(t+.15,.55,.25,2.6,'lowpass',170,{a:60});soffio(t+.8,.3,.2,1.6,'lowpass',130)};
const uccello=()=>{const t=c.currentTime+.02,f=caso(2300,3300),n=2+Math.floor(caso(0,3));for(let i=0;i<n;i++)nota(f*caso(.95,1.1),t+i*.13,.045,.015,.07,{a:f*caso(1.1,1.35)})};
const crepita=()=>soffio(c.currentTime+.01,caso(.05,.2),.002,caso(.02,.06),'bandpass',caso(1200,3800),{q:2});
const sasso=()=>soffio(c.currentTime+.01,caso(.12,.35),.004,caso(.08,.22),'bandpass',caso(180,620),{q:3});
const passi=(n=6)=>{for(let i=0;i<n;i++)soffio(c.currentTime+.05+i*.3,.34,.006,.09,'bandpass',i%2?330:400,{q:1.5})};
const scatto=()=>soffio(c.currentTime+.01,.3,.001,.05,'bandpass',1900,{q:2});
const vento=(v=.1)=>b=>fondo(b,v,'bandpass',420,{q:.9,l:.13,lf:190});
/* luoghi: [suono continuo, ogni quanto un suono sparso e quale, che cosa si sente quando si preme il pulsante (v 1 avvia, 0 ferma)] */
/* mare: risacca lenta; con la mareggiata più forte */const risacca=(v,w=0)=>b=>{const x=fondo(b,v,'lowpass',620,{l:.13,lv:.55});if(w)fondo(b,w,'bandpass',420,{q:.9,l:.13,lf:190}).n.forEach(n=>x.n.push(n));return x};
const LUOGHI={
 annegamento:[risacca(.07),6,uccello],avaria:[risacca(.08),0,0,v=>{if(v)for(let i=0;i<2;i++)nota(1020,c.currentTime+.1+i*.5,.04,.01,.22,{tipo:'triangle'})}],'incendio-barca':[risacca(.07),.12,crepita],mareggiata:[risacca(.2,.1)],'mare-inquinato':[risacca(.07),7,uccello],
 maremoto:[risacca(.08),0,0,v=>{if(!v)return;const t=c.currentTime;soffio(t+1.5,.5,.6,4.5,'lowpass',120);soffio(t+9,.35,8,20,'lowpass',150,{a:90})}],
 casa:[null,0,0,()=>{for(let i=0;i<14;i++)soffio(c.currentTime+i*.028,.32,.002,.02,'bandpass',1500+i*130,{q:3})}],
 allerta:[vento(.05),4,uccello],
 temporale:[b=>fondo(b,.045,'highpass',1300,{l:.2,lv:.25}),0,0,v=>v?tuono():uccello()],
 alluvione:[b=>{const x=fondo(b,.12,'bandpass',520,{q:.6,l:.31,lf:160});fondo(b,.022,'highpass',2200).n.forEach(n=>x.n.push(n));return x}],
 frana:[vento(.06),0,0,v=>{if(!v)return;const t=c.currentTime;soffio(t,.7,.5,3,'lowpass',210,{a:90});for(let i=0;i<22;i++)setTimeout(()=>c&&ambId==='frana'&&!fermo&&sasso(),caso(200,2800))}],
 terremoto:[b=>{const x=fondo(b,.0001,'lowpass',95);x.v=.95;return x},.16,()=>amb.on&&soffio(c.currentTime+.01,caso(.03,.1),.003,.05,'bandpass',caso(700,1900),{q:5}),v=>v&&soffio(c.currentTime,.4,.4,1.2,'lowpass',160)],
 incendio:[b=>fondo(b,.17,'lowpass',430,{l:.7,lv:.3}),.09,crepita,()=>soffio(c.currentTime,.25,.5,1.4,'bandpass',500,{a:900})],
 neve:[vento(.14),0,0,()=>soffio(c.currentTime,.3,.5,2.4,'lowpass',260,{a:150})],
 '112':[null,0,0,v=>{const t=c.currentTime+.05;if(!v)return;for(const i of[0,1])nota(425,t+i*.75,.13,.02,.42);for(let i=0;i<4;i++)nota(i%2?590:440,t+1.7+i*.42,.07,.05,.36,{tipo:'triangle'})}],
 attesa:[vento(.04),3.5,uccello,()=>passi(8)],
 coc:[null,0,0,()=>soffio(c.currentTime,.4,.3,.9,'bandpass',300,{a:700})],
 ricovero:[vento(.04),4.5,uccello,()=>{for(let i=0;i<4;i++){soffio(c.currentTime+i*.4,.22,.03,.2,'lowpass',650);nota(900,c.currentTime+.2+i*.4,.03,.002,.05,{tipo:'triangle'})}}],
 calore:[b=>fondo(b,.03,'bandpass',5200,{q:6,l:13,lv:.9}),0,0,()=>soffio(c.currentTime,.12,.6,1.2,'bandpass',700,{a:420})],
 siccita:[vento(.07),0,0,v=>soffio(c.currentTime,.2,.4,1.8,'bandpass',v?900:450,{a:v?350:900})],
 'incendio-casa':[b=>fondo(b,.12,'lowpass',430,{l:.7,lv:.3}),.13,crepita,()=>{soffio(c.currentTime+.75,.5,.004,.16,'lowpass',260);scatto()}],
 gas:[b=>{const x=fondo(b,.035,'highpass',4200);x.v=.004;return x},0,0,()=>{scatto();soffio(c.currentTime+.1,.16,.3,1,'bandpass',500,{a:900})}],
 blackout:[null,5,()=>soffio(c.currentTime,.02,.4,.8,'bandpass',420),v=>{scatto();nota(v?190:60,c.currentTime+.04,.12,.03,.8,{a:v?45:190,tipo:'triangle'})}],
 scuola:[null,0,0,v=>{if(!v)return;for(let i=0;i<3;i++)for(let j=0;j<9;j++)nota(1250+j%2*90,c.currentTime+.05+i*.75+j*.05,.075,.004,.07,{tipo:'triangle'});setTimeout(()=>c&&passi(12),2100)}],
 sostanze:[b=>{const x=fondo(b,.008,'highpass',3000);x.v=.022;return x},0,0,()=>scatto()],
 animali:[vento(.03),2.2,uccello,()=>passi(8)],
 'it-alert':[null,0,0,v=>{if(!v)return;const t=c.currentTime+.35;for(let i=0;i<3;i++){soffio(t+i*.5,.9,.02,.32,'bandpass',210,{q:3});nota(180,t+i*.5,.12,.02,.3,{tipo:'square'})}}],
 defibrillatore:[null],
 dispersi:[b=>fondo(b,.02,'bandpass',4300,{q:12,l:7,lv:.95}),0,0,v=>{if(v)for(let i=0;i<3;i++)nota(2350,c.currentTime+.1+i*.7,.03,.03,.4,{a:2500,tipo:'triangle'})}],
 elicottero:[vento(.09),5,uccello,v=>{if(!v)return;const t=c.currentTime+.05;for(let i=0;i<26;i++)soffio(t+i*.13,.13,.02,.09,'lowpass',210)}],ospedale:[null,7,uccello,v=>{if(!v)return;const t=c.currentTime+.05;for(let i=0;i<8;i++)nota(i%2?660:880,t+i*.4,.05,.01,.34,{tipo:'triangle'})}],incidente:[vento(.04),6,uccello,v=>{if(!v)return;const t=c.currentTime+.05;soffio(t,.3,.01,.4,'lowpass',300)}],ordigno:[vento(.05),5,uccello,null],grotta:[vento(.05),6,uccello,null],caserme:[null,6,uccello,v=>{if(!v)return;const t=c.currentTime+.05;for(let i=0;i<6;i++)nota(i%2?587:784,t+i*.45,.05,.02,.4,{tipo:'triangle'})}],
 treno:[vento(.05),5,uccello,v=>{if(!v)return;const t=c.currentTime+.05;if(v===2)for(let i=0;i<12;i++)nota(1180,t+.6+i*.32,.06,.003,.16,{tipo:'triangle'});else if(v===3){soffio(t,.3,.3,1.6,'bandpass',420,{a:800});soffio(t+1.7,.6,.01,.35,'lowpass',240)}else soffio(t,.22,.2,1.8,'bandpass',2300,{q:5,a:1200})}],
 sede:[null,6,()=>soffio(c.currentTime,.05,.02,.3,'bandpass',1700,{q:1.2}),()=>{const t=c.currentTime;soffio(t,.24,.01,.35,'bandpass',1700,{q:1.2});nota(1200,t+.4,.05,.005,.12);nota(1600,t+.55,.05,.005,.14)}]};
function ambiente(id,subito){ambId=id||'';if(!c)return;if(amb){const a=amb;a.b.gain.setTargetAtTime(0,c.currentTime,.25);setTimeout(()=>a.n.forEach(n=>{try{n.stop()}catch(e){}}),1400);amb=null}
 const b=c.createGain();b.gain.value=0;b.gain.setTargetAtTime(fermo?0:1,c.currentTime+(subito?0:.5),.5);b.connect(gE);const l=LUOGHI[ambId],x=l&&l[0]?l[0](b):{n:[]};amb={b,n:x.n,x,v0:x.g?x.g.gain.value:0,on:0,poi:c.currentTime+1}}
/* musica: accordi larghi e poche note alte, 8 secondi l'uno, piano */
const ACC=[[261.6,329.6,392,587.3],[220,329.6,392,523.3],[174.6,261.6,440,659.3],[196,293.7,440,587.3]],ALTE=[523.3,587.3,659.3,784,880,1046.5];
function giro(){if(!c||c.state!=='running')return;const t=c.currentTime;
 if(on.musica&&!document.hidden&&prossimo<t+1.5){if(prossimo<t)prossimo=t+.1;const A=ACC[passoM++%4];
  A.forEach((f,i)=>{for(const k of[-2,2]){const s=c.createOscillator(),g=c.createGain(),q=c.createBiquadFilter();s.type='triangle';s.frequency.value=f;s.detune.value=k*2;q.type='lowpass';q.frequency.value=950;const v=.05-i*.008;g.gain.setValueAtTime(0,prossimo);g.gain.linearRampToValueAtTime(v,prossimo+2.6);g.gain.setValueAtTime(v,prossimo+6);g.gain.linearRampToValueAtTime(0,prossimo+10);s.connect(q);q.connect(g);g.connect(gM);s.start(prossimo);s.stop(prossimo+10.1)}});
  for(let i=0;i<3;i++)if(Math.random()<.75)nota(ALTE[Math.floor(Math.random()*6)],prossimo+1.2+i*2.3+caso(0,.8),.045,.02,1.7,{in:gM,eco:1});prossimo+=8}
 if(amb&&!fermo&&on.effetti&&!document.hidden){const l=LUOGHI[ambId];if(l&&l[1]&&t>amb.poi){l[2]();amb.poi=t+l[1]*caso(.6,1.5)}if(ambId==='temporale'&&amb.on&&Math.random()<.02)tuono()}}
document.addEventListener('visibilitychange',()=>{if(c)document.hidden?c.suspend():c.resume()});
for(const e of['pointerup','keydown'])document.addEventListener(e,()=>{if(!on.musica&&!on.effetti)return;avvia();if(c&&c.state==='suspended')c.resume()},{passive:true});
const se=f=>(...a)=>{if(c&&c.state==='running'&&on.effetti)f(...a)};
return{on,ambiente:id=>ambiente(id),
 attiva:(id,v)=>{if(!c||ambId!==id)return;amb.on=v;if(amb.x.v)amb.x.g.gain.setTargetAtTime(v?amb.x.v:amb.v0,c.currentTime,.5);const l=LUOGHI[id];if(l&&l[3])se(l[3])(v)},
 battito:se(()=>{if(amb&&amb.on)nota(880,c.currentTime,.09,.002,.05,{tipo:'triangle'})}),
 volo:se(()=>soffio(c.currentTime,.07,.35,.8,'bandpass',350,{a:900})),
 tocco:se(()=>nota(660,c.currentTime,.035,.003,.05,{tipo:'triangle'})),
 giusto:se(()=>{const t=c.currentTime;nota(659.3,t,.11,.008,.22,{tipo:'triangle'});nota(987.8,t+.13,.11,.008,.4,{tipo:'triangle'})}),
 sbagliato:se(()=>{const t=c.currentTime;nota(293.7,t,.1,.01,.2,{tipo:'triangle'});nota(246.9,t+.16,.1,.01,.34,{tipo:'triangle'})}),
 fine:se(()=>[523.3,659.3,784,1046.5].forEach((f,i)=>nota(f,c.currentTime+i*.13,.1,.01,.5,{tipo:'triangle'}))),
 tempo:se(()=>nota(740,c.currentTime,.06,.002,.06,{tipo:'triangle'})),
 voce:v=>{parla=v;livelli()},ferma:v=>{fermo=v;if(amb)amb.b.gain.setTargetAtTime(v?0:1,c.currentTime,.2)},
 scegli:(k,v)=>{on[k]=v;scrivi('citta-'+k,v);if(v){avvia();if(c&&c.state==='suspended')c.resume();prossimo=c?Math.max(prossimo,c.currentTime+.1):0}livelli()},
 prova:()=>({c,uscita,gM,gE})}})();
