/* Prova di regressione: in rallentamento il canvas PC/LIM resta almeno a risoluzione CSS. */
const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const assert=require('node:assert/strict');
const URL=(process.argv[2]||'http://127.0.0.1:8882')+'/giochi/citta-dell-emergenza/';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
 try{
 for(const [w,h,dpr] of [[1366,768,1],[1440,900,2],[1920,1080,1],[3840,2160,1],[390,844,3]]){
  const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr,hasTouch:w<600});const p=await c.newPage();p.on('pageerror',err=>console.error('ERRORE JS:',err.message));
  await p.addInitScript('self.__prova=1');await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction('window.cittaPronta',{},{timeout:120000});
  const t=await p.evaluate(()=>{let a=P.nitidezza();let lenta=P.nitidezza(70,600);let recuperata=P.nitidezza(16,8000);return {a,lenta,recuperata,viewport:[innerWidth,innerHeight],css:document.getElementById('scena').getBoundingClientRect().toJSON()}});
  assert.equal(t.a.tel,w<600);
  if(w>=600){
   assert.ok(t.lenta.larghezza>=w&&t.lenta.altezza>=h,'canvas desktop sottocampionato: '+JSON.stringify(t));
   assert.ok(t.recuperata.pr>=t.a.pr-.02,'non recupera: '+JSON.stringify(t));
   assert.equal(t.recuperata.ombre,1,'ombre non ripristinate');
   assert.deepEqual(t.a.texture,[1120,1400]);
  }else assert.deepEqual(t.a.texture,[560,700]);
  console.log(w,h,dpr,JSON.stringify(t));
  if(process.env.CATTURA&&w===1366){await p.evaluate(()=>{P.vai(P.Z.findIndex(z=>z.id==='it-alert'));P.avanza(5)});await p.screenshot({path:process.env.CATTURA});}
  await c.close();
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
