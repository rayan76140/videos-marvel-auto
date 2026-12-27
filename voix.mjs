import fs from 'fs';
import { spawnSync } from 'child_process';
import { cle, cache } from './cles.mjs';
import { aligne, plat, norm, wav } from './son.mjs';

const [slug, mode] = process.argv.slice(2);
const D = import.meta.dirname + '/episodes/' + slug + '/';
const S = JSON.parse(fs.readFileSync(D + 'script.json', 'utf8'));
const maquette = mode === 'maquette';
const KEY = maquette ? '' : cle('CLE_GEMINI');
const API = 'https://generativelanguage.googleapis.com/v1beta/';
const STYLE = 'passionate French movie fan telling secrets to a friend, lively natural pace, clear articulation, punchy, playful, amazed, big pitch variation, native Parisian French accent';
const pause = s => new Promise(r => setTimeout(r, s * 1000));

const post = async (u, b, ms) => {
  const r = await fetch(API + u, { method: 'POST', headers: { 'x-goog-api-key': KEY, 'content-type': 'application/json' }, body: JSON.stringify(b), signal: AbortSignal.timeout(ms) });
  const t = cache(await r.text(), KEY);
  if (!r.ok) throw Error(r.status + ' ' + t.replace(/\s+/g, ' ').slice(0, 220));
  return JSON.parse(t);
};

const toutes = S.sections.flatMap((s, i) => s.lignes.map((l, k) => ({ ...l, s: i, k })));
const moitie = Math.ceil(S.sections.length / 2);
const coupe = toutes.findIndex(l => l.s === moitie);
const blocs = [toutes.slice(0, coupe), toutes.slice(coupe)];

const mots = t => norm(t.replace(/\d+/g, '').replace(/œ/g, 'oe'));
const ressemble = (a, b) => {
  const A = a.toLowerCase().split(/[^\p{L}]+/u).map(mots).filter(x => x.length > 3);
  const B = new Set(b.toLowerCase().split(/[^\p{L}]+/u).map(mots));
  return A.filter(x => B.has(x)).length / A.length;
};

const bloc = async (ls, n) => {
  const f = D + 'bloc' + n + '.wav', ref = D + 'bloc' + n + '.txt', texte = ls.map(l => plat(l.t)).join('\n');
  if (fs.existsSync(f) && fs.existsSync(ref) && fs.readFileSync(ref, 'utf8') === texte) return aligne(ls, f);
  for (const model of ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts']) {
    try {
      const j = await post('interactions', { model, input: [{ type: 'user_input', content: [{ type: 'text', text: texte, annotations: [{ type: 'speech_metadata', style: STYLE }] }] }], response_format: { type: 'audio' }, generation_config: { speech_config: [{ voice: 'Fenrir' }] } }, 170000);
      const d = j.steps?.flatMap(s => s.content || []).find(c => c.data)?.data;
      if (!d) throw Error('pas de son');
      fs.writeFileSync(f, Buffer.from(d, 'base64'));
      const ogg = D + 'bloc' + n + '.ogg';
      spawnSync(process.env.FFMPEG || 'ffmpeg', ['-y', '-i', f, '-ar', '16000', '-ac', '1', '-c:a', 'libopus', '-b:a', '20k', ogg]);
      let note = -1;
      for (const m of ['gemini-flash-lite-latest', 'gemini-3.8-flash', 'gemini-3.5-flash']) {
        try {
          const e = await post('models/' + m + ':generateContent', { contents: [{ role: 'user', parts: [{ text: 'Transcris exactement cet audio en français, sans rien ajouter.' }, { inlineData: { mimeType: 'audio/ogg', data: fs.readFileSync(ogg).toString('base64') } }] }], generationConfig: { temperature: 0 } }, 60000);
          note = ressemble(texte, e.candidates[0].content.parts.map(p => p.text || '').join(' '));
          break;
        } catch (e) { console.log('ecoute', m, e.message.slice(0, 120)); }
      }
      fs.rmSync(ogg, { force: true });
      console.log('bloc', n, model, 'texte retrouve', note < 0 ? 'non verifie' : (note * 100).toFixed(0) + ' %');
      if (note < 0) throw Error('voix non verifiee');
      if (note < .8) throw Error('la voix ne dit pas le bon texte');
      const r = aligne(ls, f);
      r.forEach((v, i) => { const d = v.pcm.length / v.SR, k = plat(ls[i].t).length; if (d / k < .028 || d / k > .16) throw Error('phrase mal decoupee : ' + plat(ls[i].t)); });
      fs.writeFileSync(ref, texte);
      return r;
    } catch (e) { console.log('bloc', n, model, e.message.slice(0, 240)); await pause(/^429|^5/.test(e.message) ? 35 : 3); }
  }
  throw Error('VOIX IMPOSSIBLE');
};

const faux = ls => ls.map(l => {
  const w = plat(l.t).split(' ').filter(x => /[\p{L}\p{N}]/u.test(x)), SR = 24000, d = plat(l.t).length * .062;
  let c = 0; const n = w.join('').length;
  return { SR, pcm: new Float32Array(Math.round(d * SR)), mots: w.map(x => { const r = c / n * d; c += x.length; return r; }) };
});

const V = maquette ? faux(toutes) : (await Promise.all(blocs.map(bloc))).flat();
const SR = V[0].SR;
const total = () => V.reduce((s, v) => s + v.pcm.length / v.SR, 0) + 2.6 + .13 * V.length;
const tempo = maquette ? 1 : Math.min(1.35, total() / 70);
if (tempo > 1.03) for (const v of V) {
  const o = spawnSync(process.env.FFMPEG || 'ffmpeg', ['-f', 'f32le', '-ar', String(v.SR), '-ac', '1', '-i', '-', '-af', 'atempo=' + tempo.toFixed(3), '-f', 'f32le', '-'], { input: Buffer.from(v.pcm.buffer, v.pcm.byteOffset, v.pcm.byteLength), maxBuffer: 1e8 }).stdout;
  if (!o?.length) throw Error('acceleration impossible');
  v.pcm = new Float32Array(new Uint8Array(o).buffer);
  v.mots = v.mots.map(m => m / tempo);
}
const brut = total();
const souffle = .13 + Math.min(.3, Math.max(0, 62 - brut) / V.length);
let cur = .3;
const sections = S.sections.map(s => ({ ...s, l: [] })), caps = [], gros = [], tousMots = [];

toutes.forEach((l, i) => {
  if (l.k === 0 && i) cur += .3;
  const s = sections[l.s];
  if (l.k === 0) s.t0 = i ? cur - .18 : 0;
  s.l.push(cur);
  let j = 0, or = false;
  const w = [];
  for (const t of l.t.split(' ')) {
    const n = (t.match(/\*/g) || []).length, on = or || n > 0;
    if (n % 2) or = !or;
    const x = t.replace(/\*/g, '');
    if (/[\p{L}\p{N}]/u.test(x)) w.push({ w: x, t: +(cur + V[i].mots[j++]).toFixed(3), o: on });
    else if (w.length) w.at(-1).w += '\u00a0' + x;
  }
  tousMots.push(w);
  const fin = cur + V[i].pcm.length / SR;
  let g = null;
  if (l.gros) {
    const x = [...w].reverse().find(q => norm(q.w).includes(norm(l.gros[2])));
    if (!x) throw Error('mot introuvable pour le gros titre : ' + l.gros[2]);
    g = { t: x.t, f: Math.max(fin + .1, x.t + .75), txt: l.gros[0], col: l.gros[1] };
    gros.push(g);
  }
  let ch = [];
  const pousse = () => { if (ch.length) caps.push({ t: ch[0].t, w: ch }); ch = []; };
  for (const q of w) {
    if (g && q.t >= g.t - .01) break;
    if ([...ch, q].map(z => z.w).join(' ').length > 30) pousse();
    ch.push(q);
    if (/[.,:?!]$/.test(q.w)) pousse();
  }
  pousse();
  if (caps.length) caps.at(-1).f = g ? g.t : fin + .12;
  cur = fin + souffle;
  if (i === toutes.length - 1) cur = fin + 1.1;
});

caps.forEach((c, i) => { c.f = Math.min(c.f ?? 1e9, caps[i + 1]?.t ?? 1e9); });
sections.forEach((s, i) => { s.t1 = sections[i + 1]?.t0 ?? cur; });
const duree = Math.ceil(cur * 30) / 30, pcm = new Float32Array(Math.ceil(duree * SR));
toutes.forEach((l, i) => { const o = Math.round(sections[l.s].l[l.k] * SR); pcm.set(V[i].pcm.subarray(0, Math.max(0, pcm.length - o)), o); });
wav(D + 'voix.wav', pcm, SR);
fs.writeFileSync(D + 'timeline.js', 'window.TL=' + JSON.stringify({ D: duree, slug, sections, caps, gros, coups: [], mots: sections.map((s, i) => toutes.map((l, k) => l.s === i ? tousMots[k] : null).filter(Boolean)) }));
console.log('DUREE', duree.toFixed(1), 'vitesse', tempo.toFixed(2), 'pause', souffle.toFixed(2), sections.map(s => s.decor + ' ' + s.t0.toFixed(1)).join(' | '));
if (duree < 60) { console.log('TROP COURT'); process.exit(4); }
