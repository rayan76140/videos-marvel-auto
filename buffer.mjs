import fs from 'fs';
import { cle, cache } from './cles.mjs';
export const KEY = cle('CLE_BUFFER'), AUTH = KEY ? { authorization: 'Bearer ' + KEY } : {};
export const gql = async (query, variables = {}) => {
  const r = await fetch('https://api.buffer.com', { method: 'POST', headers: { ...AUTH, 'content-type': 'application/json' }, body: JSON.stringify({ query, variables }), signal: AbortSignal.timeout(40000) });
  const t = cache(await r.text(), KEY); let j; try { j = JSON.parse(t); } catch { throw Error('HTTP ' + r.status + ' ' + t.slice(0, 300)); }
  if (!r.ok || j.errors) throw Error('HTTP ' + r.status + ' ' + JSON.stringify(j.errors || j).slice(0, 800));
  return j.data;
};
if (process.argv[2] === 'comptes') {
  const o = (await gql('query { account { organizations { id name } } }')).account.organizations;
  for (const x of o) { console.log('organisation', x.id); const c = (await gql('query($i: OrganizationId!) { channels(input: { organizationId: $i }) { id service type name isQueuePaused timezone isDisconnected isLocked } }', { i: x.id })).channels; for (const k of c) console.log(JSON.stringify(k)); }
}
