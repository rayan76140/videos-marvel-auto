import fs from 'fs';
import { spawn } from 'child_process';
import { ecrire, restantes } from './compose.mjs';

const R = import.meta.dirname + '/';
const ESSAI = process.argv[2] !== 'publier';
const MAX = ESSAI ? 1 : 2;
const bilan = [];
let echecs = 0;

const lance = (programme, args) => new Promise(fini => {
  const p = spawn(programme, args, { cwd: R });
  let sortie = '';
  const lit = d => { sortie += d; process.stdout.write(d); };
  p.stdout.on('data', lit);
  p.stderr.on('data', lit);
  p.on('error', e => fini({ code: 1, sortie: e.message }));
  p.on('close', code => fini({ code, sortie }));
});
const node = (...args) => lance(process.execPath, args);
const fin = r => r.sortie.trim().split('\n').at(-1);
const journal = () => fs.readFileSync(R + 'publications.json', 'utf8');

const enregistrer = async slug => {
  await lance('git', ['add', 'publications.json', 'episodes/' + slug + '/script.json']);
  const c = await lance('git', ['commit', '-m', 'video ' + slug]);
  if (c.code) throw Error('GRAVE : historique non enregistré');
  for (let i = 0; i < 4; i++) {
    const p = await lance('git', ['push', 'origin', 'HEAD:main']);
    if (!p.code) return;
    await lance('git', ['pull', '--rebase', 'origin', 'main']);
    await new Promise(r => setTimeout(r, 5000));
  }
  throw Error('GRAVE : historique non envoyé sur GitHub');
};

const fabriquer = async slug => {
  const debut = Date.now();
  const v = await node('voix.mjs', slug);
  if (v.code) throw Error('voix : ' + fin(v));
  const r = await node('rendu.mjs', slug);
  if (r.code) throw Error('rendu : ' + fin(r));
  const minutes = ((Date.now() - debut) / 60000).toFixed(1) + ' min';
  const titre = JSON.parse(fs.readFileSync(R + 'episodes/' + slug + '/script.json', 'utf8')).titre_youtube;
  if (ESSAI) { bilan.push('ESSAI OK, rien publié : ' + titre + ' | ' + minutes); return; }
  const avant = journal();
  const e = await node('publier.mjs', 'envoyer', slug);
  if (journal() !== avant) await enregistrer(slug);
  if (e.code) throw Error('envoi : ' + fin(e));
  bilan.push(titre + ' | ' + minutes + '\n' + e.sortie.split('\n').filter(x => /^(PROGRAMME|PAS SUR)/.test(x)).join('\n'));
};

try {
  let aReprendre = [], prevues = 0;
  if (!ESSAI) {
    const c = await node('publier.mjs', 'creneaux');
    if (c.code) throw Error('Buffer ne répond pas');
    const ligne = debut => c.sortie.split('\n').find(x => x.startsWith(debut))?.slice(debut.length).trim() || '';
    prevues = (ligne('deja programmes :').match(/tiktok/g) || []).length;
    aReprendre = ligne('scripts ecrits mais pas publies :').split(' ; ').filter(x => x && x !== 'aucun');
  }
  if (prevues >= 4) bilan.push(prevues + ' vidéos déjà programmées : rien à faire aujourd\'hui.');
  else for (let i = 0, faites = 0, secours = 2; faites < MAX; i++) {
    let slug = aReprendre[i];
    try {
      if (!slug) slug = ecrire();
      await fabriquer(slug);
      faites++;
    } catch (e) {
      echecs++;
      bilan.push('ECHEC ' + (slug || 'écriture') + ' : ' + e.message);
      if (/^GRAVE|^PLUS ASSEZ/.test(e.message)) break;
      if (/^rendu/.test(e.message) && secours-- > 0) continue;
      faites++;
    }
  }
} catch (e) {
  echecs++;
  bilan.push('ECHEC : ' + e.message);
}

const reste = Math.floor(restantes().length / 3);
bilan.push((reste < 3 ? 'ATTENTION, le stock est presque vide : la recharge Claude ne tourne peut-etre plus. ' : '') + 'Vidéos encore possibles : ' + reste);
const texte = '\nBILAN\n' + bilan.join('\n\n');
console.log(texte);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, texte + '\n');
process.exit(echecs ? 1 : 0);
