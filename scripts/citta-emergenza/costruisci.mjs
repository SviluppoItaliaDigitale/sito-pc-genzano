/* Costruisce static/giochi/citta-dell-emergenza/ (index.html e citta.js) da pagina.html, dati.js, fonti.js, dati-mare.js, loghi.js, suoni.js, scena.js, luoghi.js e mare.js (inseriti in scena.js).
   Uso, dalla radice del repository: npm install --no-save three@0.181.2 esbuild && node scripts/citta-emergenza/costruisci.mjs
   Il codice esce in ECMAScript 2018 (Chrome 64), come chiede la regola LIM. --base e --uscita servono solo per copie di prova.
   L'anno del microtesto è quello corrente a Roma (--anno AAAA per un altro); a ogni pubblicazione lo aggiorna scripts/aggiorna_anno_microtesto.py. */
import { build, transform } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import path from 'node:path';
const QUI = import.meta.dirname, RADICE = path.resolve(QUI, '../..');
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg('--base', '/'), USCITA = arg('--uscita', path.join(RADICE, 'static/giochi/citta-dell-emergenza'));
const ANNO = arg('--anno', new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric' }).format(new Date()));
if (!/^20\d\d$/.test(ANNO)) throw new Error('anno del microtesto non valido: ' + ANNO);
const leggi = f => readFileSync(path.join(QUI, f), 'utf8');
const dati = leggi('dati.js').replace(/^const PC='[^']*';/m, `const PC=typeof document==='undefined'?${JSON.stringify(BASE)}:document.documentElement.getAttribute('data-base')||'/';`) + '\n' + leggi('fonti.js') + '\n' + leggi('dati-mare.js');
const suoni = leggi('loghi.js') + '\n' + leggi('suoni.js'), scena = leggi('scena.js').replace('/*LUOGHI*/', () => leggi('luoghi.js') + '\n' + leggi('mare.js')), imp = "import * as T from 'three';";
if (!scena.includes(imp)) throw new Error('manca la riga di importazione di three.js');
mkdirSync(USCITA, { recursive: true });
const e = await build({
  stdin: { contents: imp + '\n' + dati + '\n' + suoni + '\n' + scena.replace(imp, ''), resolveDir: RADICE, loader: 'js' },
  bundle: true, minify: true, format: 'iife', target: 'es2018', write: false, legalComments: 'inline', charset: 'utf8',
  /* .at() (three.js) e roundRect() (cartelli) mancano ai browser delle LIM non aggiornate (Chromium 69) e ai telefoni vecchi: si aggiungono qui, prima di tutto il resto */
  banner: { js: '/* La città dell\'emergenza, Protezione Civile Genzano di Roma, CC BY-NC-SA 4.0. Contiene three.js 0.181.2, licenza MIT, (c) 2010-2025 three.js authors. Sorgenti in scripts/citta-emergenza/ */\n'
    + 'if(!Array.prototype.at)Object.defineProperty(Array.prototype,"at",{value:function(n){n=Math.trunc(n)||0;return this[n<0?this.length+n:n]},writable:true,configurable:true});\n'
    + 'if(!Array.prototype.flat)Object.defineProperty(Array.prototype,"flat",{value:function(){return [].concat.apply([],this)},writable:true,configurable:true});\n'
    + 'if(self.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=typeof r==="number"?[r,r,r,r]:r;this.moveTo(x+r[0],y);this.arcTo(x+w,y,x+w,y+h,r[1]);this.arcTo(x+w,y+h,x,y+h,r[2]);this.arcTo(x,y+h,x,y,r[3]);this.arcTo(x,y,x+w,y,r[0]);this.closePath()};' },
});
const js = e.outputFiles[0].text;
/* versione testuale: la stessa scritta nelle schede */
const o = vm.runInNewContext(dati + ';({Z,CASI,GRU,FON,RUOLI})');
const li = a => a.map(x => `<li>${x}</li>`).join('');
const url = u => /^(https|\/)/.test(u) ? u : BASE + u;
let k = 0;
const testi = o.GRU.map(g => g[1].map(id => {
  const z = o.Z.find(q => q.id === id), f = o.FON[id];
  if (!z || !f) throw new Error('luogo senza testi o senza fonti: ' + id);
  return `<h3>${++k}. ${z.t}</h3><p>${z.i}</p><h4>Cosa fare</h4><ul>${li(z.si)}</ul><h4>Cosa evitare</h4><ul>${li(z.no)}</ul>${(o.CASI[id] || []).map(c => `<h4>${c[0]}</h4><ul>${li(c[1])}</ul>`).join('')}<p><a href="${url(z.l[0])}">${z.l[1]}</a></p><h4>Chi fa cosa?</h4>${(o.RUOLI[id]||[]).map(r=>`<p><strong>${r[0]}</strong>: ${r[1]}</p>`).join('')}<h4>Fonti</h4><ul>${f.map(x => `<li><a href="${url(x[1])}">${x[0]}</a></li>`).join('')}</ul>`;
}).join('\n')).join('\n');
if (k !== o.Z.length) throw new Error('luoghi nei gruppi e nei dati diversi');
let h = leggi('pagina.html');
for (const m of [...h.matchAll(/<style>([\s\S]*?)<\/style>/g)]) {
  const c = await transform(m[1], { loader: 'css', target: 'chrome64', charset: 'utf8' });
  h = h.replace(m[1], () => '\n' + c.code);
}
const micro = `Protezione Civile Genzano di Roma · protezionecivilegenzano.it · ${ANNO} · `.repeat(24);
h = h.replace('@@TESTI@@', () => testi).replace('@@MICRO@@', micro).replaceAll('@@BASE@@', BASE).replace('@@VERS@@', createHash('sha256').update(js).digest('hex').slice(0, 10));
if (/@@/.test(h)) throw new Error('segnaposto rimasto nella pagina');
writeFileSync(path.join(USCITA, 'citta.js'), js); writeFileSync(path.join(USCITA, 'index.html'), h);
console.log(`Costruita: ${k} luoghi, pagina ${(h.length / 1024).toFixed(0)} KB, script ${(js.length / 1024).toFixed(0)} KB`);
