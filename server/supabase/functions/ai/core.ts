// The only place the Fireworks and Serper keys exist. The app sends a signed-in user's request; this checks it,
// counts it against a daily limit, and forwards it.
export type Env = { url: string; anonKey: string; serviceKey: string; fireworks: string; serper: string; aiDaily: number; searchDaily: number; aiGlobal: number; searchGlobal: number };
export const MODELS = ['accounts/fireworks/models/glm-5p3-flash', 'accounts/fireworks/models/nemotron-lightning-3p5-30b-a3b'];
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const fail = (status: number, error: string) => new Response(JSON.stringify({ error }), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

export async function handle(req: Request, env: Env, fetcher: typeof fetch = fetch): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return fail(405, 'Use POST');
  const auth = req.headers.get('authorization') || '';
  if (!auth.startsWith('Bearer ')) return fail(401, 'Sign in first');
  const who = await fetcher(env.url + '/auth/v1/user', { headers: { apikey: env.anonKey, Authorization: auth } });
  if (!who.ok) return fail(401, 'Sign in first');
  const user = (await who.json())?.id;
  if (!user) return fail(401, 'Sign in first');

  const text = await req.text();
  if (text.length > 120_000) return fail(413, 'That message is too long');
  let body: any, p: any;
  try { body = JSON.parse(text); p = JSON.parse(body.payload); } catch { return fail(400, 'Bad request'); }
  const kind = body.op === 'serper' ? 'search' : body.op === 'chat' || body.op === 'chatStream' ? 'ai' : '';
  if (!kind) return fail(400, 'Unknown operation');

  // build the upstream request from known fields only, so the key cannot be used for anything else
  let out: Record<string, unknown>;
  if (kind === 'search') {
    const q = String(p.q || '').slice(0, 120);
    if (!q) return fail(400, 'Bad request');
    out = { q, num: Math.min(10, Number(p.num) || 8), tbs: ['qdr:d', 'qdr:w', 'qdr:m'].includes(p.tbs) ? p.tbs : 'qdr:w' };
  } else {
    if (!Array.isArray(p.messages) || !p.messages.length || p.messages.length > 30) return fail(400, 'Bad request');
    out = {
      model: MODELS.includes(p.model) ? p.model : MODELS[0],
      messages: p.messages.map((m: any) => ({ role: ['system', 'assistant'].includes(m?.role) ? m.role : 'user', content: String(m?.content ?? '') })),
      max_tokens: Math.min(5000, Math.max(1, Number(p.max_tokens) || 1500)),
      temperature: Math.min(1, Math.max(0, Number(p.temperature ?? 0.6))),
      stream: body.op === 'chatStream',
    };
    if (/glm/i.test(out.model as string)) out.reasoning_effort = 'low';
  }

  const quota = await fetcher(env.url + '/rest/v1/rpc/take_quota', {
    method: 'POST', headers: { apikey: env.serviceKey, Authorization: 'Bearer ' + env.serviceKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_user: user, p_kind: kind, p_limit: kind === 'ai' ? env.aiDaily : env.searchDaily, p_global: kind === 'ai' ? env.aiGlobal : env.searchGlobal }),
  });
  if (!quota.ok) return fail(503, 'Sprout is resting. Please try again later');
  if ((await quota.json()) !== true) return fail(429, 'You have reached today’s limit. It resets tomorrow');

  const up = kind === 'search'
    ? await fetcher('https://google.serper.dev/news', { method: 'POST', headers: { 'X-API-KEY': env.serper, 'Content-Type': 'application/json' }, body: JSON.stringify(out) })
    : await fetcher('https://api.fireworks.ai/inference/v1/chat/completions', { method: 'POST', headers: { Authorization: 'Bearer ' + env.fireworks, 'Content-Type': 'application/json' }, body: JSON.stringify(out) });
  if (!up.ok) return fail(502, 'The ' + (kind === 'ai' ? 'AI' : 'search') + ' service is busy. Please try again');   // never forward the provider's own error text
  return new Response(up.body, { headers: { ...CORS, 'Content-Type': up.headers.get('content-type') || 'application/json', 'Cache-Control': 'no-store' } });
}
