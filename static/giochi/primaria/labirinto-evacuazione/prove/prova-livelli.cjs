// Collaudo dei percorsi dinamici e personaggi: avviare il sito con tema + static e Playwright.
const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const assert=require('node:assert/strict');
const URL_BASE=process.argv[2]||'http://127.0.0.1:8883/giochi/primaria/labirinto-evacuazione/';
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
     const q=[[start,[]]],v=new Set([start]);let via=null;
     for(let j=0;j<q.length;j++){
      const [x,p]=q[j];if(!rev.has(x))return {errore:'posizione raggiungibile senza uscita',x,k};
      if(x===exit&&!via)via=p;
      for(const [z,key] of vicini(x,false))if(!v.has(z)){v.add(z);q.push([z,p.concat(key)]);}
     }
     if(!via||!via.length)return {errore:'via sicura assente',k};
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
   assert.match(esito.feedback,/Punto di raccolta raggiunto/);
   mosse+=esito.mosse;fumi+=esito.fumo;aiuti+=esito.aiuti;segnalazioni+=esito.segnalazioni;
   console.log('Scenario '+(i+1)+': '+esito.mosse+' mosse, '+esito.fumo+' celle di fumo, '+esito.aiuti+' aiuti sicuri');
  }
  assert(aiuti>0&&segnalazioni>0&&fumi>0);
  assert.deepEqual(errori,[]);
  console.log('18 percorsi, '+mosse+' mosse, '+fumi+' celle di fumo, '+aiuti+' aiuti (di cui '+segnalazioni+' segnalazioni): PASS');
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
