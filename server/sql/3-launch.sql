-- Solace launch update. Run once in Supabase > SQL Editor, AFTER the Friends schema and update 5. Safe to re-run.

-- ---------- daily AI and search limits ----------
create table if not exists public.ai_usage (user_id uuid not null references auth.users(id) on delete cascade, day date not null, kind text not null, n int not null default 0, primary key (user_id, day, kind));
create table if not exists public.ai_total (day date not null, kind text not null, n int not null default 0, primary key (day, kind));
alter table public.ai_usage enable row level security;
alter table public.ai_total enable row level security;
revoke all on public.ai_usage, public.ai_total from anon, authenticated, public;

create or replace function public.take_quota(p_user uuid, p_kind text, p_limit int, p_global int) returns boolean
language plpgsql security definer set search_path = public as $$
declare mine int; total int;
begin
  insert into ai_total (day, kind) values (current_date, p_kind) on conflict do nothing;
  select n into total from ai_total where day = current_date and kind = p_kind for update;
  insert into ai_usage (user_id, day, kind) values (p_user, current_date, p_kind) on conflict do nothing;
  select n into mine from ai_usage where user_id = p_user and day = current_date and kind = p_kind for update;
  if mine >= p_limit or total >= p_global then return false; end if;
  update ai_usage set n = n + 1 where user_id = p_user and day = current_date and kind = p_kind;
  update ai_total set n = n + 1 where day = current_date and kind = p_kind;
  return true;
end $$;
revoke execute on function public.take_quota(uuid, text, int, int) from public, anon, authenticated;
grant execute on function public.take_quota(uuid, text, int, int) to service_role;

-- ---------- reports (AI replies, feed items, people). Read them in the Table editor and act within 24 hours ----------
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(), reporter uuid references auth.users(id) on delete set null,
  kind text not null check (kind in ('ai','feed','user')), target uuid, content text not null default '', reason text not null default '', created_at timestamptz not null default now());
alter table public.reports enable row level security;
revoke all on public.reports from anon, authenticated, public;

create or replace function public.submit_report(p_kind text, p_content text, p_reason text, p_target uuid default null) returns void
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not_authenticated'; end if;
  if (select count(*) from reports where reporter = me and created_at > now() - interval '1 day') >= 20 then raise exception 'too_many_reports'; end if;
  insert into reports (reporter, kind, target, content, reason) values (me, p_kind, p_target, left(coalesce(p_content,''), 4000), left(coalesce(p_reason,''), 300));
end $$;
revoke execute on function public.submit_report(text, text, text, uuid) from public, anon;
grant execute on function public.submit_report(text, text, text, uuid) to authenticated;

-- ---------- account deletion: removes the sign-in itself; every linked row goes with it ----------
create or replace function public.delete_account() returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;
  delete from profiles where id = auth.uid();
  delete from auth.users where id = auth.uid();
end $$;
revoke execute on function public.delete_account() from public, anon;
grant execute on function public.delete_account() to authenticated;

-- ---------- simple filter for names others can see. Add more words in the Table editor ----------
create table if not exists public.blocked_words (word text primary key);
alter table public.blocked_words enable row level security;
revoke all on public.blocked_words from anon, authenticated, public;
insert into blocked_words (word) values ('fuck'),('shit'),('bitch'),('cunt'),('nigger'),('faggot'),('porn'),('nazi'),('rapist') on conflict do nothing;

create or replace function public.check_names() returns trigger language plpgsql security definer set search_path = public as $$
declare t text := lower(new.username || ' ' || new.display_name || ' ' || coalesce(to_jsonb(new)->>'wall', ''));
begin
  if exists (select 1 from blocked_words where position(word in t) > 0) then raise exception 'name_not_allowed'; end if;
  return new;
end $$;
drop trigger if exists profiles_names on public.profiles;
create trigger profiles_names before insert or update on public.profiles for each row execute function public.check_names();
