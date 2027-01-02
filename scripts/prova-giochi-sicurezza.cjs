#!/usr/bin/env node
'use strict';
// Collaudo dei quattro giochi corretti il 02/01/2027. Avviare il sito
// (Hugo oppure static + tema) e passare l'URL base: node scripts/prova-giochi-sicurezza.cjs http://127.0.0.1:8883
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, 'static/giochi', p), 'utf8');
const cielo = read('infanzia/cielo-oggi/index.html');
const acchiappa = read('infanzia/acchiappa-pericolo/index.html');
const quiz = read('primaria/quiz/js/script.js');
const scenari = read('primaria/puzzle-scenari/index.html');
function inline(source) {
  return [...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(x => x.trim());
}
for (const source of [cielo, acchiappa, scenari]) for (const script of inline(source)) new Function(script);
new Function(quiz);
assert.equal((cielo.match(/bollettino: "/g)||[]).length,15);
assert.ok(!cielo.includes('Verde = bel tempo'));
assert.ok(!quiz.includes('in basso si respira meglio'));
assert.ok(!quiz.includes('Verde significa tutto tranquillo'));
assert.ok(!acchiappa.includes('Stacca tutto e non toccare'));
assert.ok(!acchiappa.includes('sort(() => Math.random() - 0.5)'));
const passi = new Function('return ' + scenari.match(/var SCENARI = (\[[\s\S]*?\n    \]);/)[1])();
assert.equal(passi.length,7);
assert.ok(passi.every(x => x.passi.length === 5));
assert.ok(passi.find(x=>x.id==='alluvione').passi[1].includes('subito i piani alti'));
assert.ok(passi.find(x=>x.id==='incendio-uscita-bloccata').passi[2].includes('subito il 112'));
// Le stesse indicazioni sbagliate non devono tornare in nessun gioco per i piccoli e per la primaria
// («tutto tranquillo» resta ammesso come risposta errata del quiz e per una giornata di sole nel semaforo).
const VIETATE=[/panno bagnato/i,/apri (?:subito )?le finestre/i,/puoi farlo, è sicuro/i,/allerta, tutto tranquillo/i,/nessun rischio previsto/i,/chiudi il rubinetto del gas/i];
const scendi=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>{const q=path.join(d,x.name);return x.isDirectory()?scendi(q):/\.(js|html)$/.test(x.name)?[q]:[];});
const file=['infanzia','primaria'].flatMap(x=>scendi(path.join(root,'static/giochi',x)));
const tornate=file.flatMap(f=>{const t=fs.readFileSync(f,'utf8');return VIETATE.filter(r=>r.test(t)).map(r=>path.relative(root,f)+': '+r);});
assert.deepEqual(tornate,[],'Indicazioni di sicurezza già corrette che non devono tornare');
console.log('PASS sintassi e controlli istruzioni di sicurezza');
if (process.argv.includes('--solo-sorgente')) process.exit(0);
const {chromium} = require(process.env.PLAYWRIGHT || 'playwright');
const base = (process.argv[2] || 'http://127.0.0.1:8883').replace(/\/$/,'');
async function main(){
  const browser = await chromium.launch({headless:true});
  try {
    for(const viewport of [{width:390,height:844},{width:1366,height:768},{width:3840,height:2160}]){
      const p=await browser.newPage({viewport});
      const errors=[];p.on('pageerror',err=>errors.push(err.message));
      async function open(path){
        await p.goto(base+'/giochi/'+path,{waitUntil:'domcontentloaded'});
        await p.waitForLoadState('load');
        const sizes=await p.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth}));
        assert.ok(sizes.w<=sizes.v+2,JSON.stringify({path,viewport,sizes}));
      }
      await open('infanzia/cielo-oggi/');
      for(let r=1;r<=3;r++){
        for(let i=0;i<5;i++){
          await p.waitForTimeout(520);
          const text=await p.locator('#meteo-bollettino').innerText();
          const color=text.startsWith('Verde')?'verde':(text.match(/Allerta (gialla|arancione|rossa)/)||[])[1].replace('gialla','giallo').replace('rossa','rosso');
          if(r===1&&i===0){
            await p.locator('.bandiera-btn:not([data-col="'+color+'"])').first().click();
            assert.ok((await p.locator('#feedback').innerText()).includes('riprova'));
          }
          await p.locator('.bandiera-btn[data-col="'+color+'"]').click();
          await p.locator('#next-scene').waitFor({state:'visible'});
          const before=await p.locator('#feedback').innerText();
          await p.waitForTimeout(600);
          assert.equal(await p.locator('#feedback').innerText(),before,'Il feedback deve restare finché non si continua');
          await p.locator('#next-scene').click();
        }
        if(r<3){
          assert.equal(await p.locator('#round-up-titolo').innerText(),'Round '+r+' superato!');
          await p.locator('#next-round').click();
        }
      }
      await p.locator('#end').waitFor({state:'visible'});
      await p.locator('#restart').click();
      assert.equal(await p.locator('#level-badge').innerText(),'Round 1 di 3');
      await open('primaria/puzzle-scenari/');
      assert.equal(await p.locator('#scenario-list .scenario-card').count(),7);
      await p.getByText('Incendio in casa: uscita bloccata',{exact:true}).click();
      for(let i=0;i<5;i++){
        const card=p.locator('#step-list [data-correct="'+i+'"]');
        while(await card.evaluate(node=>Array.from(node.parentElement.children).indexOf(node))>i){
          await card.locator('.up').click();
        }
      }
      await p.locator('#check-btn').click();
      assert.ok((await p.locator('#feedback').innerText()).includes('Sequenza corretta'));
      await open('infanzia/acchiappa-pericolo/');
      await p.locator('#start-btn').click();
      await p.waitForTimeout(520);
      assert.equal(await p.locator('#scena .item-btn').count(),4);
      assert.equal(await p.locator('#scena .item-btn[data-danger="1"]').count(),1);
      await p.locator('#scena .item-btn[data-danger="1"]').click();
      await open('primaria/quiz/');
      await p.locator('#start-btn').click();
      assert.ok(await p.locator('#answer-buttons button').count()>1);
      await p.locator('#answer-buttons button[data-correct="true"]').click();
      assert.ok((await p.locator('#feedback-box').innerText()).includes('Risposta esatta'));
      assert.deepEqual(errors,[]);
      console.log('PASS browser',viewport.width,viewport.height);
      await p.close();
    }
  } finally { await browser.close(); }
}
main().catch(e=>{console.error(e);process.exit(1);});
