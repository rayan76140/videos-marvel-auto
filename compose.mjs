import fs from 'fs';
import { ANECDOTES } from './anecdotes.mjs';

const R = import.meta.dirname + '/';
const FAN = { haut: '#2f68b8', bas: '#34406a', cheveux: '#4a2a18', cape: '#b8281f', chaussures: '#d8d0c0', yeux: '#4a6a3a' };
export const MONDES = ['montgolfieres', 'ocean', 'jungle', 'lune', 'bonbons', 'camping', 'cristaux', 'fleurs', 'horlogerie', 'canyon', 'confettis', 'lanternes', 'jouets', 'volcan', 'ileVolante', 'automne', 'villePapier', 'champignons', 'livresGeants', 'banquise'].map(m => 'monde_' + m);
const NOMS = ['un', 'deux', 'trois'];
const DEBUTS = [
  'Trois *secrets* Marvel que même les vrais fans ont ratés.',
  'Trois anecdotes Marvel qui vont te *retourner* le cerveau.',
  'Si tu connais ces trois *secrets* Marvel, tu es un vrai fan.',
  'Trois secrets Marvel que *personne* ne raconte.',
  'Tu crois tout savoir sur Marvel ? Voici trois *secrets*.'
];

export const utilisees = () => {
  const d = R + 'episodes/';
  return fs.existsSync(d) ? fs.readdirSync(d).filter(s => fs.existsSync(d + s + '/script.json')).flatMap(s => JSON.parse(fs.readFileSync(d + s + '/script.json', 'utf8')).anecdotes || []) : [];
};

export const lieuxPris = () => {
  const d = R + 'episodes/';
  return new Set(fs.readdirSync(d).filter(s => fs.existsSync(d + s + '/script.json')).flatMap(s => (JSON.parse(fs.readFileSync(d + s + '/script.json', 'utf8')).sections || []).map(x => x.decor)));
};

export const restantes = () => { const u = new Set(utilisees()); return ANECDOTES.filter(a => !u.has(a.id)); };

const choisir = l => {
  const type = a => JSON.stringify(a.a) + JSON.stringify(a.b);
  const r = [];
  for (const a of l) if (r.length < 3 && !r.some(x => x.d === a.d || type(x) === type(a))) r.push(a);
  return r;
};

export const compose = (liste = choisir(restantes()), pris = lieuxPris()) => {
  const libres = MONDES.filter(m => !pris.has(m));
  if (libres.length < 2) throw Error('PLUS ASSEZ DE DECORS');
  if (liste.length < 3) throw Error('PLUS ASSEZ D\'ANECDOTES');
  const [x, y, z] = liste, n = utilisees().length / 3 | 0;
  const secret = (s, i) => ({
    decor: s.d, a: s.a, b: s.b, objet: s.o, objetB: s.ob, arrive: s.arr,
    lignes: s.l.map(([t, a, b, e], k) => ({ t: k ? t : `Secret numéro ${NOMS[i]} : ${t}`, a, b, ...e }))
  });
  return {
    anecdotes: liste.map(a => a.id),
    sujet: liste.map(a => a.ti).join(' / '),
    titre_youtube: (x.ti + ' (et 2 autres secrets Marvel)').slice(0, 100),
    legende: `${x.ti} ! Et le numéro 3 est encore plus fou. Tu en connaissais combien ? Vidéo de fan, non officielle. #marvel #mcu #anecdotes #cinema #comics`,
    miniature_ms: 2000,
    sections: [
      { decor: libres[0], nombre: '3', a: FAN, objet: 'comics', lignes: [{ t: DEBUTS[n % DEBUTS.length], a: 'surpris raconte@secrets raconte@marvel' }, { t: 'Et le dernier, ' + z.te, a: 'chuchote', plan: 'duo' }] },
      ...liste.map(secret),
      { decor: libres[1], nombre: '?/3', a: FAN, lignes: [{ t: 'Alors, tu en connaissais *combien* sur trois ?', a: 'hausse' }, { t: 'Dis-le en *commentaire*, et abonne-toi pour la suite !', a: 'montre fete@abonne', plan: 'duo' }] }
    ]
  };
};

export const ecrire = () => {
  const s = compose(), slug = s.anecdotes[0];
  fs.mkdirSync(R + 'episodes/' + slug, { recursive: true });
  fs.writeFileSync(R + 'episodes/' + slug + '/script.json', JSON.stringify(s, null, 1));
  return slug;
};

if (process.argv[1] === import.meta.filename) {
  if (process.argv[2] === 'reste') console.log('anecdotes restantes', restantes().length, 'soit', restantes().length / 3 | 0, 'videos');
  else console.log(ecrire());
}
