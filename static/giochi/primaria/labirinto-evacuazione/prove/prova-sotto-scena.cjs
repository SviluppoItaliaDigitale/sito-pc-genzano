// Prova del layout: serve il sito con tema + static e Playwright con WebGL.
// Uso: node prova-sotto-scena.cjs http://127.0.0.1:8883/giochi/primaria/labirinto-evacuazione/
// LAB_MISURE=360x844,1366x768 prova solo quelle misure.
const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
// Va bene l'indirizzo della pagina o anche solo quello del sito (http://localhost:8883).
const PAGINA='/giochi/primaria/labirinto-evacuazione/',ARGOMENTO=new URL(process.argv[2]||'http://127.0.0.1:8883'+PAGINA);
const URL_BASE=ARGOMENTO.pathname==='/'?new URL(PAGINA,ARGOMENTO).href:ARGOMENTO.href;
const opt={args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']};
if(process.env.CHROMIUM_PATH)opt.executablePath=process.env.CHROMIUM_PATH;
// Cammina fino al punto di raccolta leggendo la mappa della pagina, senza sfiorare le fiamme.
async function vaiAllArrivo(p){
 const esito=await p.evaluate(()=>{
  const g=document.getElementById('mappa'),d=[['ArrowUp',-1,0,'arrow-up'],['ArrowDown',1,0,'arrow-down'],['ArrowLeft',0,-1,'arrow-left'],['ArrowRight',0,1,'arrow-right']];
  for(let k=0;k<700;k++){
   const n=+g.style.getPropertyValue('--mappa-cols'),cs=[...g.children],ha=(j,x)=>cs[j].classList.contains(x);
   const s=cs.findIndex(x=>x.classList.contains('player')),e=cs.findIndex(x=>x.classList.contains('exit'));if(s===e)return 'ok';
   const ok=j=>!['wall','fire','smoke','elevator','obstacle'].some(x=>ha(j,x))&&!d.some(([,r,c])=>cs[j+r*n+c]&&ha(j+r*n+c,'fire'));
   const q=[[s,null]],v=new Set([s]);let via=null;
   for(let j=0;j<q.length&&!via;j++){const [x,primo]=q[j];if(x===e){via=primo;break;}const fr=d.find(z=>ha(x,z[3]));
    for(const [key,r,c] of d){if(fr&&fr[0]!==key)continue;const t=x+r*n+c;if(!v.has(t)&&cs[t]&&ok(t)){v.add(t);q.push([t,primo||key]);}}}
   if(!via)return 'nessuna via lontana dalle fiamme';
   document.dispatchEvent(new KeyboardEvent('keydown',{key:via,bubbles:true}));
  }
  return 'troppi passi';
 });
 assert.equal(esito,'ok');
}
(async()=>{
 const b=await chromium.launch(opt);
 try{
  for(const [w,h] of process.env.LAB_LANDSCAPE_ONLY?[[844,390]]:[[360,844],[390,844],[1366,768],[1920,1080],[3840,2160],[844,390]].filter(x=>!process.env.LAB_MISURE||process.env.LAB_MISURE.split(',').includes(x.join('x')))){
   const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,reducedMotion:'reduce',hasTouch:w<992});
   await c.route('**/*',r=>{
    const u=new URL(r.request().url()),base=new URL(URL_BASE);
    if(u.host===base.host)return r.continue();
    if(u.host==='www.protezionecivilegenzano.it'||u.host==='www.misericordia-ariccia.it')return r.fetch({url:new URL(u.pathname,base).href}).then(x=>r.fulfill({response:x})).catch(()=>r.abort());
    return r.abort();
   });
   // Solo per questa prova su macchina senza GPU: resta in 3D anche con rendering software lento.
   await c.addInitScript(()=>{window.labResta3d=true;});
   const p=await c.newPage(),errori=[];p.on('pageerror',e=>errori.push(e.message));
   await p.goto(URL_BASE);await p.waitForSelector('#scelta-scenari button');
   assert.equal(await p.locator('#scelta-scenari button').count(),18);
   await p.locator('#scelta-scenari button').nth(11).click();
   await p.waitForFunction(()=>document.querySelector('#game').classList.contains('lab-in-3d')&&document.querySelector('.lab-tela'));
   await p.waitForTimeout(600);
   const guarda=async fase=>{
    // ResizeObserver aggiorna il buffer del renderer dopo il cambio di orientamento.
    await p.waitForFunction(()=>{const e=document.querySelector('.lab-tela'),r=e.getBoundingClientRect();return e.width>=r.width-1&&e.height>=r.height-1},{},{timeout:10000});
    await p.waitForTimeout(80);
    const d=await p.evaluate(()=>{
     const a=s=>document.querySelector(s),r=s=>{const v=a(s).getBoundingClientRect();return {x:v.x,y:v.y,w:v.width,h:v.height,b:v.bottom,r:v.right};};
     const stage=r('#scena-lab'),buttons=[...document.querySelectorAll('.comandi button')].map(e=>{
      const q=e.getBoundingClientRect(),at=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
      return {w:q.width,h:q.height,b:q.bottom,y:q.top,reachable:!!at&&e.contains(at)};
     });
     const panel=['.scenario-head','.comandi','.hud','.mappa-wrap','#feedback'].map(x=>[x,r(x),getComputedStyle(a(x)).position]);
     return {stage,buttons,panel,doc:document.documentElement.scrollWidth,w:innerWidth,h:innerHeight,
      bar:a('#gioco-barra')?.getBoundingClientRect().bottom||0,bottomnav:document.body.classList.contains('has-bottomnav'),navTop:a('.bottom-nav ul')?.getBoundingClientRect().top||innerHeight,
      title:a('#scenario-titolo').textContent,canvas:r('.lab-tela'),buffer:[a('.lab-tela').width,a('.lab-tela').height],feedback:a('#feedback').textContent};
    });
    const contesto=d.w+'×'+d.h+' '+fase;
    assert.equal(d.title,'Scenario 12 — Tutta la scuola',contesto);
    assert(d.doc<=d.w+1,contesto+' debordo');
    assert(d.stage.y>=d.bar-1,contesto+' scena sotto la barra');
    assert(d.buttons.every(q=>q.w>=48&&q.h>=48&&q.y>=d.stage.b-.5&&q.reachable),contesto+' frecce non raggiungibili '+JSON.stringify([d.stage,d.buttons]));
    assert(d.panel.every(([_,q,pos])=>q.h===0||(q.y>=d.stage.b-.5&&pos==='static')),contesto+' sovrapposizione');
    assert(d.canvas.w===d.stage.w&&d.canvas.h===d.stage.h,contesto+' canvas ridimensionato male');
    assert(d.buffer[0]>=d.canvas.w-.5&&d.buffer[1]>=d.canvas.h-.5,contesto+' buffer minore del canvas');
    const limite=d.bottomnav&&d.w<992?d.navTop:d.h;
    assert(Math.max(...d.buttons.map(q=>q.b))<=limite+2,contesto+' frecce oltre la finestra');
    if(process.env.LAB_FOTO_DIR&&(fase==='prima'||fase==='feedback'))await p.screenshot({path:path.join(process.env.LAB_FOTO_DIR,w+'x'+h+'-'+fase+'.png')});
    return d;
   };
   await guarda('prima');
   if(w<992)await p.locator('[data-dir="right"]').tap();else await p.locator('[data-dir="right"]').click();
   await p.waitForFunction(()=>document.getElementById('mosse').textContent==='1');
   await guarda('mossa');await p.keyboard.press('ArrowUp');
   await p.waitForFunction(()=>!document.getElementById('feedback').classList.contains('hide'));
   assert.match((await guarda('feedback')).feedback,/muro/);
   await p.locator('#btn-vista').click();
   await p.waitForFunction(()=>!document.getElementById('game').classList.contains('lab-in-3d'));
   assert(await p.locator('#scena-lab').isHidden());assert(await p.locator('#mappa').isVisible());
   assert.equal(await p.locator('#mosse').innerText(),'1');await p.waitForTimeout(350);
   await p.locator('#btn-vista').click();
   await p.waitForFunction(()=>document.getElementById('game').classList.contains('lab-in-3d'));
   assert.equal(await p.locator('#mosse').innerText(),'1');
   await p.locator('#btn-reset').click();await p.waitForFunction(()=>document.getElementById('mosse').textContent==='0');
   await guarda('reset');
   if(w===844){
    // Verifica che il vero link della barra resti cliccabile e il dock no.
    assert(await p.locator('.bottom-nav a').first().evaluate(e=>{const r=e.getBoundingClientRect(),at=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!at&&e.contains(at)}));
    // Rotazione senza ricominciare: la vista e lo stato restano.
    await p.setViewportSize({width:390,height:844});await p.waitForTimeout(300);await guarda('rotazione verticale');
    await p.setViewportSize({width:844,height:390});await p.waitForTimeout(300);await guarda('rotazione orizzontale');
    const q=await p.locator('[data-dir=right]').boundingBox(), cdp=await c.newCDPSession(p);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:q.x+q.width/2,y:q.y+q.height/2}]});
    await p.waitForTimeout(1000);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    assert(Number(await p.locator('#mosse').innerText())>=2,'pressione touch prolungata');
   }
   if(w===1366){
    const q=await p.locator('[data-dir="right"]').boundingBox();
    await p.mouse.move(q.x+q.width/2,q.y+q.height/2);await p.mouse.down();
    // Un solo tasto premuto, mai rilasciato: i passi si ripetono (si aspetta, perché senza GPU i fotogrammi sono lenti).
    await p.waitForFunction(()=>Number(document.getElementById('mosse').textContent)>=2,{},{timeout:10000});await p.mouse.up();
    assert(Number(await p.locator('#mosse').innerText())>=2,'pressione prolungata');
   }
   // Arrivo in 3D: il messaggio resta finché non si preme «Continua», che si vede e si tocca.
   await p.locator('#btn-reset').click();
   await vaiAllArrivo(p);
   const arrivo=async()=>p.evaluate(()=>{const e=document.getElementById('btn-continua'),r=e.getBoundingClientRect(),at=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {fuoco:document.activeElement===e,w:r.width,h:r.height,sopra:r.top,sotto:r.bottom,alto:innerHeight,tocca:!!at&&e.contains(at),titolo:document.getElementById('scenario-titolo').textContent,doc:document.documentElement.scrollWidth-innerWidth}});
   await p.waitForTimeout(3000);
   const a=await arrivo();
   assert(a.fuoco&&a.w>=44&&a.h>=44&&a.sopra>=0&&a.sotto<=a.alto&&a.tocca&&a.doc<=1,w+'x'+h+' Continua: '+JSON.stringify(a));
   assert.match(a.titolo,/^Scenario 12/);
   if(process.env.LAB_FOTO_DIR)await p.screenshot({path:path.join(process.env.LAB_FOTO_DIR,w+'x'+h+'-arrivo.png')});
   if(w<992)await p.locator('#btn-continua').tap();else await p.keyboard.press('Enter');
   await p.waitForFunction(()=>/^Scenario 13/.test(document.getElementById('scenario-titolo').textContent));
   assert.equal(await p.evaluate(()=>document.activeElement.id),'scenario-titolo');
   assert.deepEqual(errori,[]);await c.close();console.log(w+'×'+h+': scenario 12 prima/mossa/feedback/reset, mappa semplice e comandi senza overlay: PASS');
  }
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exit(1);});
