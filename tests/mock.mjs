// Stand-in for Supabase + Fireworks + Serper, running the real server function (core.ts).
import http from 'node:http';
import { handle } from '../server/supabase/functions/ai/core.ts';
export const log = [];
let limit = 1000;
const env = { url: 'http://sb', anonKey: 'anon', serviceKey: 'svc', fireworks: 'FW-SECRET', serper: 'SP-SECRET', aiDaily: 1000, searchDaily: 100, aiGlobal: 9999, searchGlobal: 999 };
let used = 0;
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json' } });
const up = async (u, o = {}) => {
  u = String(u); log.push({ u, body: o.body, auth: o.headers?.Authorization || o.headers?.['X-API-KEY'] });
  if (u.endsWith('/auth/v1/user')) return o.headers.Authorization === 'Bearer TOK' ? J({ id: 'u1' }) : J({}, 401);
  if (u.endsWith('take_quota')) return J(++used <= limit);
  if (u.includes('serper')) return J({ news: [{ title: 'T', link: 'https://x.test/a', snippet: 's', source: 'S' }] });
  const p = JSON.parse(o.body);
  if (p.stream) return new Response('data: {"choices":[{"delta":{"content":"Hello "}}]}\n\ndata: {"choices":[{"delta":{"content":"from the server"}}]}\n\ndata: [DONE]\n\n', { headers: { 'Content-Type': 'text/event-stream' } });
  if (String(p.messages?.[0]?.content).includes('Suggest 1 to 3')) return J({ choices: [{ message: { content: JSON.stringify({ suggestions: [
    { task: '30 min probability practice', why: 'You wrote twice this week that probability felt hard.', ids: ['s1'] },
    { task: 'Finish chapter 4 notes', why: 'You started them on Monday and have not come back.', ids: ['s2'] },
    { task: 'Review integrals', why: 'You studied calculus four times last week.', ids: ['s3'] },
    { task: 'Invented task', why: 'No real entry behind it.', ids: ['nope'] } ] }) } }] });
  return J({ choices: [{ message: { content: '- memory' } }] });
};
http.createServer(async (req, res) => {
  const chunks = []; for await (const c of req) chunks.push(c); const body = Buffer.concat(chunks).toString();
  const path = req.url; let r;
  if (path === '/_limit') { limit = Number(body); used = 0; r = J(1) }
  else if (path === '/_log') r = J(log)
  else if (path.startsWith('/auth/v1/')) r = J({ access_token: 'TOK', refresh_token: 'R', expires_in: 3600, user: { id: 'u1' } });
  else if (path === '/functions/v1/ai') r = await handle(new Request('http://sb/ai', { method: req.method, headers: req.headers, body: req.method === 'POST' ? body : undefined }), env, up);
  else { log.push({ u: path, body }); r = J([]) }
  res.writeHead(r.status, { ...Object.fromEntries(r.headers), 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' });
  res.end(Buffer.from(await r.arrayBuffer()));
}).listen(8787);
