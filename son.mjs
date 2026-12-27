import fs from 'fs';
const norm = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, ''), plat = t => t.replace(/\*/g, ''), toks = t => plat(t).split(' ').filter(x => /[\p{L}\p{N}]/u.test(x));
const lit = f => { const b = fs.readFileSync(f); let o = 12; while (b.toString('ascii', o, o + 4) !== 'data') o += 8 + b.readUInt32LE(o + 4) + (b.readUInt32LE(o + 4) & 1); const n = Math.min(b.readUInt32LE(o + 4), b.length - o - 8) >> 1, a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = b.readInt16LE(o + 8 + i * 2) / 32768; return [a, b.readUInt32LE(24)]; };
const wav = (f, a, sr) => { const b = Buffer.alloc(44 + a.length * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + a.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(a.length * 2, 40); for (let i = 0; i < a.length; i++) b.writeInt16LE(Math.max(-1, Math.min(1, a[i])) * 32767 | 0, 44 + i * 2); fs.writeFileSync(f, b); };
const U = ',un,deux,trois,quatre,cinq,six,sept,huit,neuf,dix,onze,douze,treize,quatorze,quinze,seize'.split(','), DZ = ',,vingt,trente,quarante,cinquante,soixante'.split(',');
const lettres = n => n < 17 ? U[n] : n < 20 ? 'dix' + U[n - 10] : n < 70 ? DZ[n / 10 | 0] + lettres(n % 10) : n < 80 ? 'soixante' + lettres(n - 60) : n < 100 ? 'quatrevingt' + lettres(n - 80) : n < 1000 ? (n >= 200 ? U[n / 100 | 0] : '') + 'cent' + lettres(n % 100) : n < 1e6 ? (n >= 2000 ? lettres(n / 1000 | 0) : '') + 'mille' + lettres(n % 1000) : lettres(n / 1e6 | 0) + 'million' + lettres(n % 1e6);
const len = t => { const d = t.replace(/\D/g, ''); return Math.max(1.6, d ? (lettres(+d) || 'zero').length : t.replace(/[^\p{L}]/gu, '').length); };
const aligne = (ls, f) => {
  const [a, SR] = lit(f), n = a.length; let pk = 0; for (const v of a) pk = Math.max(pk, Math.abs(v)); for (let i = 0; i < n; i++) a[i] *= .8 / pk;
  const h = SR / 100, q = []; for (let i = 0; i + h <= n; i += h) { let e = 0; for (let j = 0; j < h; j++) e += a[i + j] ** 2; q.push(Math.sqrt(e / h) < .014); }
  const A = q.indexOf(false), Z = q.lastIndexOf(false) + 1, gaps = []; let g = -1;
  for (let i = A; i < Z; i++) { if (q[i]) { if (g < 0) g = i; } else if (g >= 0) { if (i - g >= 7) gaps.push([g, i]); g = -1; } }
  const pre = [0]; for (let i = 0; i < q.length; i++) pre.push(pre[i] + 1); for (const [x, y] of gaps) for (let i = x; i < q.length; i++) pre[i + 1] -= Math.min(i + 1, y) - x;
  const voix = (x, y) => pre[y] - pre[x], T = ls.map(l => toks(l.t)), L = T.map(w => w.reduce((z, t) => z + len(t), 0)), rate = voix(A, Z) / L.reduce((x, y) => x + y, 0);
  const G = [[A, A], ...gaps, [Z, Z]], N = ls.length, best = Array.from({ length: N + 1 }, () => G.map(() => [Infinity, -1])); best[0][0] = [0, -1];
  for (let i = 1; i <= N; i++) { const w = L[i - 1] * rate; for (let j = i; j < G.length; j++) { if ((i === N) !== (j === G.length - 1)) continue; for (let k = i - 1; k < j; k++) { if (best[i - 1][k][0] === Infinity) continue; const c = best[i - 1][k][0] + (Math.abs(voix(G[k][1], G[j][0]) - w) / w) ** 2 * 6 - (i < N ? Math.min(60, G[j][1] - G[j][0]) / 30 : 0); if (c < best[i][j][0]) best[i][j] = [c, k]; } } }
  if (best[N].at(-1)[0] === Infinity) throw Error('alignement impossible');
  const cut = [G.length - 1]; for (let i = N; i > 0; i--) cut.unshift(best[i][cut[0]][1]);
  return ls.map((l, i) => {
    const g0 = G[cut[i]], g1 = G[cut[i + 1]], x = g0[1], y = g1[0], a0 = Math.max(0, x - (i ? Math.min(8, (g0[1] - g0[0]) / 2 | 0) : 8)), z0 = i === N - 1 ? Math.min(q.length, y + 25) : y + Math.min(20, (g1[1] - g1[0]) / 2 | 0), W = T[i], inn = gaps.filter(k => k[0] > x && k[1] < y), V = voix(x, y);
    let acc = 0; const pos = W.map(t => { const r = acc; acc += len(t); return r / L[i] * V; }), at = v => { for (let k = x; k < y; k++) if (voix(x, k) >= v) return k; return y; }, an = [[0, x]]; let wi = -1;
    plat(l.t).split(' ').forEach(t => { if (/[\p{L}\p{N}]/u.test(t)) wi++; if (/[,:;.?!]$/.test(t) && wi + 1 < W.length) { const e = at(pos[wi + 1]), k = inn.filter(k => k[0] > an.at(-1)[1] && Math.abs(k[1] - e) < 45).sort((u, w) => (w[1] - w[0]) - (u[1] - u[0]))[0]; if (k) an.push([wi + 1, k[1], k[0]]); } });
    an.push([W.length, y, y]); const st = []; for (let k = 0; k + 1 < an.length; k++) { const [w0, s0] = an[k], [w1, , e1] = an[k + 1], sub = W.slice(w0, w1), m = sub.reduce((z, t) => z + len(t), 0); let c = 0; for (const t of sub) { st.push(s0 + c / m * (e1 - s0)); c += len(t); } }
    const pcm = a.slice(a0 * h, Math.min(n, z0 * h)), fi = SR * .006, fo = SR * .04, P = pcm.length; for (let k = 0; k < P; k++) pcm[k] *= Math.min(1, k / fi, (P - k) / fo);
    return { pcm, SR, mots: st.map(t => (t - a0) / 100) };
  });
};
export { aligne, plat, norm, wav };
