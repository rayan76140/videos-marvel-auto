import fs from 'fs';
export const cle = nom => { const f = process.env[nom]; return f ? fs.readFileSync(f, 'utf8').match(/[A-Za-z0-9_.\/\-]{20,}/)[0] : ''; };
export const cache = (t, k) => k ? t.split(k).join('***') : t;
