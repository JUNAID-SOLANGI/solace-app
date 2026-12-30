import { handle, type Env } from './core.ts';
const need = (k: string) => Deno.env.get(k) ?? '';
const num = (k: string, d: number) => Number(Deno.env.get(k)) || d;
const env: Env = {
  url: need('SUPABASE_URL'), anonKey: need('SUPABASE_ANON_KEY'), serviceKey: need('SUPABASE_SERVICE_ROLE_KEY'),
  fireworks: need('FIREWORKS_API_KEY'), serper: need('SERPER_API_KEY'),
  aiDaily: num('AI_DAILY_PER_USER', 60), searchDaily: num('SEARCH_DAILY_PER_USER', 12),
  aiGlobal: num('AI_DAILY_TOTAL', 3000), searchGlobal: num('SEARCH_DAILY_TOTAL', 600),
};
Deno.serve((req) => handle(req, env));
