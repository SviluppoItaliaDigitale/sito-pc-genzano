// Collaudo dei percorsi dinamici e personaggi: avviare il sito con tema + static e Playwright.
const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const assert=require('node:assert/strict');
// Va bene l'indirizzo della pagina o anche solo quello del sito (http://localhost:8883).
const PAGINA='/giochi/primaria/labirinto-evacuazione/',ARGOMENTO=new URL(process.argv[2]||'http://127.0.0.1:8883'+PAGINA);
const URL_BASE=ARGOMENTO.pathname==='/'?new URL(PAGINA,ARGOMENTO).href:ARGOMENTO.href;
const opt={args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']};
if(process.env.CHROMIUM_PATH)opt.executablePath=process.env.CHROMIUM_PATH;
(async()=>{
 const b=await chromium.launch(opt);
 try{
  const c=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',hasTouch:true});
  await c.route('**/*',r=>{
   const u=new URL(r.request().url()),base=new URL(URL_BASE);
   if(u.pathname.endsWith('/vista3d.js'))return r.abort(); // verifica il gioco senza GPU
   if(u.host===base.host)return r.continue();
   if(u.host==='www.protezionecivilegenzano.it'||u.host==='www.misericordia-ariccia.it')return r.fetch({url:new URL(u.pathname,base).href}).then(x=>r.fulfill({response:x})).catch(()=>r.abort());
   return r.abort();
  });
  const p=await c.newPage(),errori=[];p.on('pageerror',e=>errori.push(e.message));
  const ruoli=['maestro','maestra','alunno','alunna'];let mosse=0,fumi=0,aiuti=0,segnalazioni=0;
  for(let i=0;i<18;i++){
   await p.goto(URL_BASE);await p.waitForSelector('#scelta-scenari button');
   assert.equal(await p.locator('#scelta-scenari button').count(),18);
   await p.getByRole('button',{name:'Esperto',exact:true}).click();
   assert.equal(await p.locator('#scelta-scenari button:visible').count(),3);
   await p.getByRole('button',{name:'Tutti',exact:true}).click();
   const ruolo=ruoli[i%4];await p.locator('input[name=personaggio][value='+ruolo+']').check();
   await p.locator('#scelta-scenari button').nth(i).click();
   assert.equal(await p.locator('#ruolo-nome').innerText(),ruolo[0].toUpperCase()+ruolo.slice(1));
   assert(await p.locator('.cell.player .avatar-ruolo').isVisible());
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   const esito=await p.evaluate((seed)=>{
    let stato=seed>>>0;Math.random=()=>{stato=(Math.imul(stato,1664525)+1013904223)>>>0;return stato/4294967296};
    const g=document.getElementById('mappa'),el=id=>document.getElementById(id);
    let aiuti=0,seg=0,maxFumo=0;
    const d=[['ArrowUp',-1,0,'arrow-up'],['ArrowDown',1,0,'arrow-down'],['ArrowLeft',0,-1,'arrow-left'],['ArrowRight',0,1,'arrow-right']];
    for(let k=0;k<700;k++){
     const n=+g.style.getPropertyValue('--mappa-cols'),cs=[...g.children],nr=cs.length/n;
     const start=cs.findIndex(x=>x.classList.contains('player')),exit=cs.findIndex(x=>x.classList.contains('exit'));
     if(start===exit)return {mosse:+el('mosse').textContent,errori:+el('errori').textContent,fumo:maxFumo,aiuti,segnalazioni:seg,feedback:el('feedback').textContent};
     maxFumo=Math.max(maxFumo,cs.filter(x=>x.classList.contains('smoke')).length);
     const libera=j=>j>=0&&j<cs.length&&!['wall','fire','smoke','elevator','obstacle'].some(x=>cs[j].classList.contains(x));
     // La via scelta non passa mai accanto a una fiamma, nemmeno mentre il fumo si muove.
     const sfiora=j=>d.some(([,dr,dc])=>cs[j+dr*n+dc]&&cs[j+dr*n+dc].classList.contains('fire'));
     const vicini=(j,rev)=>{
      const r=Math.floor(j/n),c=j%n;
      return d.flatMap(([key,dr,dc,cl])=>{
       const rr=r+(rev?-dr:dr),cc=c+(rev?-dc:dc),t=rr*n+cc;
       if(rr<0||rr>=nr||cc<0||cc>=n||!libera(t))return [];
       const part=cs[rev?t:j],freccia=d.find(x=>part.classList.contains(x[3]));
       return freccia&&freccia[0]!==key?[]:[[t,key]];
      });
     };
     const rev=new Set([exit]),rq=[exit];
     for(let q=0;q<rq.length;q++)for(const [v] of vicini(rq[q],true))if(!rev.has(v)){rev.add(v);rq.push(v);}
     const q=[[start,[],false]],v=new Set([start+'/false']);let via=null;
     for(let j=0;j<q.length;j++){
      const [x,p,acc]=q[j];if(!rev.has(x))return {errore:'posizione raggiungibile senza uscita',x,k};
      if(x===exit&&!via&&!acc)via=p;
      for(const [z,key] of vicini(x,false)){const a=acc||sfiora(z);if(!v.has(z+'/'+a)){v.add(z+'/'+a);q.push([z,p.concat(key),a]);}}
     }
     if(!via||!via.length)return {errore:'via lontana dalle fiamme assente',k};
     if(!el('aiuto-wrap').hidden){
      const prima=[el('mosse').textContent,el('errori').textContent,el('budget-rest').textContent].join('/');
      if(el('btn-aiuta').textContent.includes('Avvisa'))seg++;
      el('btn-aiuta').click();aiuti++;
      if(prima!==[el('mosse').textContent,el('errori').textContent,el('budget-rest').textContent].join('/'))return {errore:'aiuto penalizzato'};
     }
     document.dispatchEvent(new KeyboardEvent('keydown',{key:via[0],bubbles:true}));
    }
    return {errore:'troppi passi'};
   },20270102+i);
   assert(!esito.errore,JSON.stringify({i:i+1,esito}));
   assert.equal(esito.errori,0);
   assert.match(esito.feedback,/Punto di raccolta raggiunto/);assert.doesNotMatch(esito.feedback,/budget/i);
   // Si passa avanti solo con «Continua»: a fuoco, grande abbastanza, mai da solo.
   const titolo=await p.locator('#scenario-titolo').innerText();
   await p.waitForTimeout(i===0?3000:450);
   assert.equal(await p.locator('#scenario-titolo').innerText(),titolo);
   const k=await p.evaluate(()=>{const e=document.getElementById('btn-continua'),r=e.getBoundingClientRect(),at=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {fuoco:document.activeElement===e,w:r.width,h:r.height,tocca:!!at&&e.contains(at),reset:document.getElementById('btn-reset').disabled}});
   assert(k.fuoco&&k.w>=44&&k.h>=44&&k.tocca&&k.reset,JSON.stringify({i:i+1,k}));
   assert.match(await p.locator('#annuncio-passo').textContent(),/^Riga \d+, colonna \d+, punto di raccolta\.$/);
   await p.locator('#btn-continua').tap();
   if(i<17){assert.match(await p.locator('#scenario-titolo').innerText(),new RegExp('^Scenario '+(i+2)+' '));assert.equal(await p.locator('#btn-continua').count(),0);assert(await p.locator('#btn-reset').isEnabled());}
   else{assert(await p.locator('#end').isVisible());assert.equal(await p.locator('#end-scenari').innerText(),'1');}
   mosse+=esito.mosse;fumi+=esito.fumo;aiuti+=esito.aiuti;segnalazioni+=esito.segnalazioni;
   console.log('Scenario '+(i+1)+': '+esito.mosse+' mosse, '+esito.fumo+' celle di fumo, '+esito.aiuti+' aiuti sicuri');
  }
  assert(aiuti>0&&segnalazioni>0&&fumi>0);
  assert.deepEqual(errori,[]);
  console.log('18 percorsi, '+mosse+' mosse, '+fumi+' celle di fumo, '+aiuti+' aiuti (di cui '+segnalazioni+' segnalazioni): PASS');
  // Mosse in più: nessun punto tolto. Annuncio a ogni passo, mappa con nome e caselle utili leggibili.
  await p.goto(URL_BASE);await p.waitForSelector('#scelta-scenari button');
  await p.evaluate(()=>{window.__punti=null;window.GiochiPC=window.GiochiPC||{};window.GiochiPC.salvaRisultato=(g,x,m)=>{window.__punti=[x,m];};});
  await p.locator('#scelta-scenari button').nth(0).click();
  assert.equal(await p.locator('#mappa').getAttribute('role'),'group');
  assert.equal(await p.locator('#mappa > [role=img][aria-label]').count()+await p.locator('#mappa > [aria-hidden=true]').count(),await p.locator('#mappa > *').count());
  assert.match(await p.locator('#annuncio-passo').textContent(),/^Riga 1, colonna 1, partenza\. Libero: .+\.$/);
  // Solo lo scenario 18: avanti e indietro oltre il riferimento, poi l'arrivo.
  await p.goto(URL_BASE);await p.waitForSelector('#scelta-scenari button');
  await p.evaluate(()=>{window.__punti=null;window.GiochiPC=window.GiochiPC||{};window.GiochiPC.salvaRisultato=(g,x,m)=>{window.__punti=[x,m];};});
  await p.locator('#scelta-scenari button').nth(17).click();
  await p.evaluate(()=>{
   const g=document.getElementById('mappa'),K=[['ArrowUp','ArrowDown',-1,0],['ArrowDown','ArrowUp',1,0],['ArrowLeft','ArrowRight',0,-1],['ArrowRight','ArrowLeft',0,1]];
   const n=+g.style.getPropertyValue('--mappa-cols'),s=[...g.children].findIndex(x=>x.classList.contains('player'));
   const via=K.find(([,,r,c])=>g.children[s+r*n+c].classList.contains('corridor'));
   for(let i=0;i<100;i++)for(const key of via.slice(0,2))document.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}));
  });
  assert(Number(await p.locator('#budget-rest').innerText())<0,'oltre il riferimento');
  await p.evaluate(()=>{ // arrivo per la via libera
   const g=document.getElementById('mappa'),d=[['ArrowUp',-1,0,'arrow-up'],['ArrowDown',1,0,'arrow-down'],['ArrowLeft',0,-1,'arrow-left'],['ArrowRight',0,1,'arrow-right']];
   for(let k=0;k<700;k++){const n=+g.style.getPropertyValue('--mappa-cols'),cs=[...g.children],s=cs.findIndex(x=>x.classList.contains('player')),e=cs.findIndex(x=>x.classList.contains('exit'));if(s===e)return;
    const q=[[s,null]],v=new Set([s]);let via=null;for(let j=0;j<q.length;j++){const [x,pr]=q[j];if(x===e){via=pr;break;}const fr=d.find(z=>cs[x].classList.contains(z[3]));for(const [key,r,c] of d){const t=x+r*n+c;if((fr&&fr[0]!==key)||v.has(t)||['wall','fire','smoke','elevator','obstacle'].some(z=>cs[t].classList.contains(z)))continue;v.add(t);q.push([t,pr||key]);}}
    document.dispatchEvent(new KeyboardEvent('keydown',{key:via,bubbles:true}));}
  });
  await p.waitForTimeout(450);await p.keyboard.press('Enter');
  assert.deepEqual(await p.evaluate(()=>window.__punti),[10,180]);
  console.log('Mosse oltre il riferimento senza penalità, annuncio a ogni passo: PASS');
  // Due casi che le mappe non fanno nascere da sole: compagno vicino al fumo e nessuna via sicura.
  const conMappa=async(indice,righe,ruolo)=>{
   await p.route(URL_BASE+'?prova',async r=>{
    const x=await r.fetch({url:URL_BASE}),t=await x.text(),da=t.indexOf("titolo: 'Scenario "+(indice+1)+' '),a=t.indexOf('righe: [',da),z=t.indexOf(']',a);
    await r.fulfill({response:x,body:t.slice(0,a)+'righe: '+JSON.stringify(righe)+t.slice(z+1)});
   });
   await p.goto(URL_BASE+'?prova');await p.waitForSelector('#scelta-scenari button');
   await p.locator('input[name=personaggio][value='+ruolo+']').check();
   await p.locator('#scelta-scenari button').nth(indice).click();await p.unroute(URL_BASE+'?prova');
  };
  for(const [ruolo,pulsante,testo] of [['alunna','Avvisa l’insegnante',/^Un compagno è vicino al fumo: non andare da lui\. Avvisa un adulto\.$/],['maestro','Avvisa il personale incaricato',/^Un alunno è vicino al fumo/]]){
   await conMappa(0,['#######','#SNM..#','#.#####','#....E#','#######'],ruolo);
   assert.equal(await p.locator('#aiuto-regione').getAttribute('aria-live'),'polite');
   assert.equal(await p.locator('#btn-aiuta').innerText(),pulsante);assert.match(await p.locator('#aiuto-desc').innerText(),testo);
   await p.locator('#btn-aiuta').click();
   assert.match(await p.locator('#feedback').innerText(),/Resta lontano dal fumo/);
   assert.match(await p.locator('.cell.npc-aiutato').getAttribute('aria-label'),/persona già segnalata$/);
  }
  // Nessuna via: chiusa dal fumo, oppure aperta solo accanto a una fiamma (da lì non si passa).
  for(const [righe,ruolo,testo] of [[['#######','#S..M.#','#######','#....E#','#######'],'alunno',/Se sei in aula restaci.*segui l’adulto.*112.*senza sporgervi\.$/],
   [['########','###F####','#S....E#','########'],'maestra',/Se siete in aula restateci.*porta il gruppo.*112.*senza sporgervi\.$/]]){
   await conMappa(0,righe,ruolo);
   const t=await p.locator('#feedback').innerText();assert.match(t,/^Non c’è una via sicura: non attraversare il fumo e non passare accanto alle fiamme\./);assert.match(t,testo);
   assert(await p.locator('.comandi .b-right').isDisabled());
  }
  assert.deepEqual(errori,[]);
  console.log('Compagno vicino al fumo, persona segnalata, nessuna via sicura: PASS');
  await c.close();
  // Figure in 3D vero (anche su macchina software) e conservazione della scelta in 2D.
  for(const ruolo of ruoli){
   const c=await b.newContext({viewport:{width:1366,height:768},reducedMotion:'reduce'});
   await c.route('**/*',r=>{
    const u=new URL(r.request().url()),base=new URL(URL_BASE);
    if(u.host===base.host)return r.continue();
    if(u.host==='www.protezionecivilegenzano.it'||u.host==='www.misericordia-ariccia.it')return r.fetch({url:new URL(u.pathname,base).href}).then(x=>r.fulfill({response:x})).catch(()=>r.abort());
    return r.abort();
   });
   await c.addInitScript(()=>{window.labResta3d=true;document.addEventListener('lab3d-pronto',()=>{const orig=window.Lab3DCrea;window.Lab3DCrea=function(e){const a=orig(e);window.__labApi=a;return a;};});});
   const p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
   await p.goto(URL_BASE);await p.waitForSelector('#scelta-scenari button');await p.locator('input[name=personaggio][value='+ruolo+']').check();
   await p.reload();assert(await p.locator('input[name=personaggio][value='+ruolo+']').isChecked());
   await p.locator('#scelta-scenari button').nth(12).click();
   await p.waitForFunction(()=>window.__labApi&&document.getElementById('game').classList.contains('lab-in-3d'));
   await p.waitForFunction(r=>window.__labApi.info().ruolo===r,ruolo);
   assert.equal(await p.evaluate(()=>window.__labApi.info().persone),4);
   assert.equal(await p.locator('#piano-nome').innerText(),'1');
   await p.locator('#btn-vista').click();assert(await p.locator('.cell.player .avatar-ruolo').isVisible());
   assert.match(await p.locator('.cell.player').getAttribute('aria-label'),new RegExp(ruolo+'$','i'));
   assert.deepEqual(err,[]);await c.close();console.log(ruolo+': scelta persistente, 3D e 2D PASS');
  }
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exit(1);});
