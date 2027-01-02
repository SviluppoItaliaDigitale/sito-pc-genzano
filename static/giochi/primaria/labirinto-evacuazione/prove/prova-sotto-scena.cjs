// Prova del layout: serve il sito con tema + static e Playwright con WebGL.
// Uso: node prova-sotto-scena.cjs http://127.0.0.1:8883/giochi/primaria/labirinto-evacuazione/
const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const URL_BASE=process.argv[2]||'http://127.0.0.1:8883/giochi/primaria/labirinto-evacuazione/';
const opt={args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']};
if(process.env.CHROMIUM_PATH)opt.executablePath=process.env.CHROMIUM_PATH;
(async()=>{
 const b=await chromium.launch(opt);
 try{
  for(const [w,h] of [[360,844],[390,844],[1366,768],[1920,1080],[3840,2160],[844,390]]){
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
   assert.equal(await p.locator('#scelta-scenari button').count(),12);
   await p.locator('#scelta-scenari button').last().click();
   await p.waitForFunction(()=>document.querySelector('#game').classList.contains('lab-in-3d')&&document.querySelector('.lab-tela'));
   await p.waitForTimeout(600);
   const guarda=async fase=>{
    await p.waitForTimeout(80);
    const d=await p.evaluate(()=>{
     const a=s=>document.querySelector(s),r=s=>{const v=a(s).getBoundingClientRect();return {x:v.x,y:v.y,w:v.width,h:v.height,b:v.bottom,r:v.right};};
     const stage=r('#scena-lab'),buttons=[...document.querySelectorAll('.comandi button')].map(e=>{
      const q=e.getBoundingClientRect(),at=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
      return {w:q.width,h:q.height,b:q.bottom,y:q.top,reachable:!!at&&e.contains(at)};
     });
     const panel=['.scenario-head','.comandi','.hud','.mappa-wrap','#feedback'].map(x=>[x,r(x),getComputedStyle(a(x)).position]);
     return {stage,buttons,panel,doc:document.documentElement.scrollWidth,w:innerWidth,h:innerHeight,
      bar:a('#gioco-barra')?.getBoundingClientRect().bottom||0,bottomnav:document.body.classList.contains('has-bottomnav'),
      title:a('#scenario-titolo').textContent,canvas:r('.lab-tela'),buffer:[a('.lab-tela').width,a('.lab-tela').height],feedback:a('#feedback').textContent};
    });
    const contesto=w+'×'+h+' '+fase;
    assert.equal(d.title,'Scenario 12 — Tutta la scuola',contesto);
    assert(d.doc<=w+1,contesto+' debordo');
    assert(d.stage.y>=d.bar-1,contesto+' scena sotto la barra');
    assert(d.buttons.every(q=>q.w>=48&&q.h>=48&&q.y>=d.stage.b-.5&&q.reachable),contesto+' frecce non raggiungibili');
    assert(d.panel.every(([_,q,pos])=>q.h===0||(q.y>=d.stage.b-.5&&pos==='static')),contesto+' sovrapposizione');
    assert(d.canvas.w===d.stage.w&&d.canvas.h===d.stage.h,contesto+' canvas ridimensionato male');
    assert(d.buffer[0]>=d.canvas.w-.5&&d.buffer[1]>=d.canvas.h-.5,contesto+' buffer minore del canvas');
    const reserve=d.bottomnav&&w<992?64:0;
    assert(Math.max(...d.buttons.map(q=>q.b))<=h-reserve+2,contesto+' frecce oltre la finestra');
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
   if(w===1366){
    const q=await p.locator('[data-dir="right"]').boundingBox();
    await p.mouse.move(q.x+q.width/2,q.y+q.height/2);await p.mouse.down();await p.waitForTimeout(1000);await p.mouse.up();
    assert(Number(await p.locator('#mosse').innerText())>=2,'pressione prolungata');
   }
   assert.deepEqual(errori,[]);await c.close();console.log(w+'×'+h+': scenario 12 prima/mossa/feedback/reset, mappa semplice e comandi senza overlay: PASS');
  }
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exit(1);});
