-- =====================================================================
--  SOLACE FRIENDS: database schema for Supabase (PostgreSQL 15+)
--  Run once in: Supabase dashboard > SQL Editor. Safe to re-run.
--  Design rules:
--   * Anonymous auth (no email). The app signs in silently; friends find each other by username or friend code.
--   * Row Level Security on every table. Tables are READ-ONLY to the app; every write goes through a
--     checked SECURITY DEFINER function below (this is what stops cheating and data leaks).
--   * Only aggregates are ever stored: minutes, sessions, streak, level, badges. Never notes, task names, chat or keys.
-- =====================================================================

-- ---------- helpers that tables depend on ----------
create or replace function public.gen_friend_code() returns text language plpgsql volatile as $$
declare chars text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; i int;   -- no 0/O/1/I to avoid mix-ups
begin
  loop
    c := '';
    for i in 1..8 loop c := c || substr(chars, 1 + floor(random()*32)::int, 1); end loop;
    exit when not exists (select 1 from public.profiles where friend_code = c);
  end loop;
  return c;
end $$;

-- ---------- tables ----------
create table if not exists public.profiles (
  id             uuid primary key references auth.users(id) on delete cascade,
  username       text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  display_name   text not null check (char_length(display_name) between 1 and 30),
  friend_code    text not null unique default public.gen_friend_code(),
  companion      text not null default 'bunny' check (companion ~ '^[a-z0-9_]{2,20}$'),
  level          int  not null default 1 check (level between 1 and 999),
  tree_stage     text not null default 'Seedling' check (char_length(tree_stage) <= 20),
  streak         int  not null default 0 check (streak between 0 and 5000),
  best_streak    int  not null default 0 check (best_streak between 0 and 5000),
  total_minutes  int  not null default 0 check (total_minutes >= 0),
  sessions_count int  not null default 0 check (sessions_count >= 0),
  badges_count   int  not null default 0 check (badges_count >= 0),
  showcase       text[] not null default '{}' check (cardinality(showcase) <= 3),   -- up to 3 pinned badges
  share_progress boolean not null default true,    -- false = friends see only your name and companion
  is_searchable  boolean not null default true,    -- false = findable only by exact friend code
  flagged        boolean not null default false,   -- set when values were clamped by anti-cheat limits
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  last_synced_at timestamptz
);

create table if not exists public.daily_stats (          -- one row per user per day; powers leaderboards and charts
  user_id  uuid not null references public.profiles(id) on delete cascade,
  day      date not null,
  minutes  int  not null default 0 check (minutes between 0 and 960),
  sessions int  not null default 0 check (sessions between 0 and 100),
  primary key (user_id, day)
);

create table if not exists public.badges_unlocked (
  user_id     uuid not null references public.profiles(id) on delete cascade,
  badge_id    text not null check (badge_id ~ '^[a-z0-9_]{2,40}$'),
  rarity      text not null default 'common' check (rarity in ('common','uncommon','rare','epic','legendary')),
  unlocked_at timestamptz not null default now(),
  primary key (user_id, badge_id)
);

create table if not exists public.friendships (
  id           uuid primary key default gen_random_uuid(),
  requester    uuid not null references public.profiles(id) on delete cascade,
  addressee    uuid not null references public.profiles(id) on delete cascade,
  status       text not null default 'pending' check (status in ('pending','accepted','declined','blocked')),
  created_at   timestamptz not null default now(),
  responded_at timestamptz,
  check (requester <> addressee)
);
create unique index if not exists friendships_pair_uq on public.friendships (least(requester, addressee), greatest(requester, addressee));
create index if not exists friendships_addressee_idx on public.friendships (addressee, status);

create table if not exists public.challenges (
  id         uuid primary key default gen_random_uuid(),
  challenger uuid not null references public.profiles(id) on delete cascade,
  opponent   uuid not null references public.profiles(id) on delete cascade,
  kind       text not null check (kind in ('weekly_minutes','sessions','streak_days')),
  starts_on  date not null,
  ends_on    date not null,
  status     text not null default 'pending' check (status in ('pending','active','finished','declined')),
  winner     uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  check (challenger <> opponent),
  check (ends_on > starts_on and ends_on - starts_on <= 14)
);
create index if not exists challenges_users_idx on public.challenges (challenger, opponent, status);

create table if not exists public.cheers (
  id        uuid primary key default gen_random_uuid(),
  from_user uuid not null references public.profiles(id) on delete cascade,
  to_user   uuid not null references public.profiles(id) on delete cascade,
  kind      text not null check (kind in ('cheer','nudge','congrats','fire','joined')),
  created_at timestamptz not null default now(),
  read_at   timestamptz
);
create index if not exists cheers_to_idx on public.cheers (to_user, created_at desc);

create table if not exists public.activity (               -- the friends' news feed ("Ali unlocked Deep Roots")
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  kind       text not null check (kind in ('badge','level','streak','stage','challenge')),
  payload    jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists activity_user_idx on public.activity (user_id, created_at desc);

-- ---------- visibility helpers (used by the security policies) ----------
create or replace function public.are_friends(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from friendships f where f.status = 'accepted'
                 and ((f.requester = a and f.addressee = b) or (f.requester = b and f.addressee = a)));
$$;
create or replace function public.can_view(owner uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select owner = auth.uid()
      or (are_friends(owner, auth.uid()) and coalesce((select p.share_progress from profiles p where p.id = owner), false));
$$;

-- ---------- row level security: read-only, and only what you may see ----------
alter table public.profiles        enable row level security;
alter table public.daily_stats     enable row level security;
alter table public.badges_unlocked enable row level security;
alter table public.friendships     enable row level security;
alter table public.challenges      enable row level security;
alter table public.cheers          enable row level security;
alter table public.activity        enable row level security;

drop policy if exists p_profiles on public.profiles;        create policy p_profiles on public.profiles        for select to authenticated using (id = auth.uid() or are_friends(id, auth.uid()));
drop policy if exists p_daily on public.daily_stats;        create policy p_daily    on public.daily_stats     for select to authenticated using (can_view(user_id));
drop policy if exists p_badges on public.badges_unlocked;   create policy p_badges   on public.badges_unlocked for select to authenticated using (can_view(user_id));
drop policy if exists p_friends on public.friendships;      create policy p_friends  on public.friendships     for select to authenticated using (auth.uid() in (requester, addressee));
drop policy if exists p_chal on public.challenges;          create policy p_chal     on public.challenges      for select to authenticated using (auth.uid() in (challenger, opponent));
drop policy if exists p_cheers on public.cheers;            create policy p_cheers   on public.cheers          for select to authenticated using (auth.uid() in (from_user, to_user));
drop policy if exists p_activity on public.activity;        create policy p_activity on public.activity        for select to authenticated using (can_view(user_id));

revoke all on public.profiles, public.daily_stats, public.badges_unlocked, public.friendships, public.challenges, public.cheers, public.activity from anon, authenticated, public;
grant select on public.profiles, public.daily_stats, public.badges_unlocked, public.friendships, public.challenges, public.cheers, public.activity to authenticated;

-- ---------- profile ----------
create or replace function public.upsert_profile(p_username text, p_display_name text, p_companion text default 'bunny')
returns public.profiles language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); u text := lower(trim(p_username)); r public.profiles;
begin
  if me is null then raise exception 'not_authenticated'; end if;
  if u !~ '^[a-z0-9_]{3,20}$' or u in ('admin','solace','support','root','sprout','moderator') then raise exception 'invalid_username'; end if;
  if char_length(trim(p_display_name)) not between 1 and 30 then raise exception 'invalid_display_name'; end if;
  insert into profiles (id, username, display_name, companion)
  values (me, u, trim(p_display_name), coalesce(nullif(lower(p_companion), ''), 'bunny'))
  on conflict (id) do update set username = excluded.username, display_name = excluded.display_name, companion = excluded.companion, updated_at = now()
  returning * into r;
  return r;
exception when unique_violation then raise exception 'username_taken';
end $$;

create or replace function public.update_privacy(p_share boolean, p_searchable boolean) returns void
language sql security definer set search_path = public as $$
  update profiles set share_progress = p_share, is_searchable = p_searchable, updated_at = now() where id = auth.uid();
$$;

create or replace function public.set_showcase(p_ids text[]) returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;
  if cardinality(p_ids) > 3 then raise exception 'too_many'; end if;
  if exists (select 1 from unnest(p_ids) i where not exists (select 1 from badges_unlocked b where b.user_id = auth.uid() and b.badge_id = i)) then raise exception 'not_owned'; end if;
  update profiles set showcase = p_ids, updated_at = now() where id = auth.uid();
end $$;

create or replace function public.delete_my_data() returns void language sql security definer set search_path = public as $$
  delete from profiles where id = auth.uid();      -- cascades to stats, badges, friendships, challenges, cheers, activity
$$;

-- ---------- finding people and friend requests ----------
create or replace function public.find_user(p_query text)
returns table (id uuid, username text, display_name text, companion text, level int, relation text)
language plpgsql stable security definer set search_path = public as $$
declare q text := trim(p_query); me uuid := auth.uid();
begin
  if me is null then raise exception 'not_authenticated'; end if;
  if char_length(q) < 3 then return; end if;
  return query
  select p.id, p.username, p.display_name, p.companion, p.level,
         case when f.status = 'accepted' then 'friends'
              when f.status = 'pending' and f.requester = me then 'pending_out'
              when f.status = 'pending' then 'pending_in' else 'none' end
  from profiles p
  left join friendships f on (f.requester = me and f.addressee = p.id) or (f.requester = p.id and f.addressee = me)
  where p.id <> me and coalesce(f.status, '') <> 'blocked'
    and (p.friend_code = upper(q)
         or (p.is_searchable and p.username like lower(replace(replace(q, '\', ''), '%', '')) || '%'))
  order by (p.friend_code = upper(q)) desc, p.username
  limit 10;
end $$;

create or replace function public.send_friend_request(p_target uuid) returns text
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); ex public.friendships;
begin
  if me is null then raise exception 'not_authenticated'; end if;
  if p_target = me or not exists (select 1 from profiles where id = p_target) then raise exception 'invalid_target'; end if;
  select * into ex from friendships where (requester = me and addressee = p_target) or (requester = p_target and addressee = me);
  if found then
    if ex.status = 'blocked' then raise exception 'invalid_target'; end if;
    if ex.status = 'accepted' then return 'already_friends'; end if;
    if ex.status = 'pending' and ex.requester = me then return 'already_requested'; end if;
    if ex.status = 'pending' then update friendships set status = 'accepted', responded_at = now() where id = ex.id; return 'accepted'; end if;
    if ex.responded_at > now() - interval '7 days' then raise exception 'try_later'; end if;   -- declined recently
    delete from friendships where id = ex.id;
  end if;
  if (select count(*) from friendships where (requester = me or addressee = me) and status in ('pending','accepted')) >= 100 then raise exception 'friend_limit'; end if;
  insert into friendships (requester, addressee) values (me, p_target);
  return 'requested';
end $$;

create or replace function public.respond_friend_request(p_id uuid, p_accept boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  update friendships set status = case when p_accept then 'accepted' else 'declined' end, responded_at = now()
  where id = p_id and addressee = auth.uid() and status = 'pending';
  if not found then raise exception 'invalid_request'; end if;
end $$;

create or replace function public.remove_friend(p_friend uuid) returns void language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  delete from friendships where status = 'accepted' and ((requester = me and addressee = p_friend) or (requester = p_friend and addressee = me));
  update challenges set status = 'declined' where status in ('pending','active') and ((challenger = me and opponent = p_friend) or (challenger = p_friend and opponent = me));
end $$;

create or replace function public.block_user(p_target uuid) returns void language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if p_target = me then raise exception 'invalid_target'; end if;
  delete from friendships where (requester = me and addressee = p_target) or (requester = p_target and addressee = me);
  insert into friendships (requester, addressee, status, responded_at) values (me, p_target, 'blocked', now());
end $$;

-- ---------- progress sync (the ONLY way stats get in; values are validated and clamped) ----------
-- payload: { level, tree_stage, streak, best_streak, total_minutes, sessions_count, companion,
--            days:[{day:'2026-12-14',minutes:45,sessions:2}], badges:[{id,rarity,unlocked_at}] }
create or replace function public.sync_progress(p jsonb) returns public.profiles
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid(); old public.profiles; r public.profiles;
  d jsonb; b jsonb; v_day date; v_min int; v_ses int; v_total int; v_cap int; v_lvl int; v_streak int; v_best int;
  v_id text; v_rar text; v_at timestamptz; v_clamped boolean := false; v_new int; m int; v_act int := 0;
begin
  if me is null then raise exception 'not_authenticated'; end if;
  select * into old from profiles where id = me;
  if not found then raise exception 'no_profile'; end if;

  for d in select value from jsonb_array_elements(coalesce(p->'days', '[]'::jsonb)) limit 62 loop
    begin
      v_day := (d->>'day')::date;
      continue when v_day > current_date + 1 or v_day < current_date - 120;
      v_min := greatest(0, (d->>'minutes')::int);  v_ses := greatest(0, coalesce((d->>'sessions')::int, 0));
      if v_min > 960 then v_min := 960; v_clamped := true; end if;
      if v_ses > 100 then v_ses := 100; v_clamped := true; end if;
      insert into daily_stats (user_id, day, minutes, sessions) values (me, v_day, v_min, v_ses)
      on conflict (user_id, day) do update set minutes = excluded.minutes, sessions = excluded.sessions;
    exception when others then null;   -- a malformed row is skipped, never fatal
    end;
  end loop;

  for b in select value from jsonb_array_elements(coalesce(p->'badges', '[]'::jsonb)) limit 120 loop
    begin
      v_id := b->>'id'; v_rar := coalesce(b->>'rarity', 'common'); v_at := coalesce(nullif(b->>'unlocked_at', '')::timestamptz, now());
      continue when v_id !~ '^[a-z0-9_]{2,40}$' or v_rar not in ('common','uncommon','rare','epic','legendary');
      insert into badges_unlocked (user_id, badge_id, rarity, unlocked_at) values (me, v_id, v_rar, least(v_at, now())) on conflict do nothing;
      get diagnostics v_new = row_count;
      if v_new > 0 and v_at > now() - interval '1 day' and v_act < 3 then
        v_act := v_act + 1;
        insert into activity (user_id, kind, payload) values (me, 'badge', jsonb_build_object('badge_id', v_id, 'rarity', v_rar));
      end if;
    exception when others then null;
    end;
  end loop;

  v_total := greatest(0, coalesce((p->>'total_minutes')::int, old.total_minutes));
  v_cap := case when old.last_synced_at is null then 600000
                else old.total_minutes + 960 * greatest(1, ceil(extract(epoch from now() - old.last_synced_at) / 86400.0)::int) end;
  if v_total > v_cap then v_total := v_cap; v_clamped := true; end if;
  v_lvl    := least(999, greatest(1, coalesce((p->>'level')::int, old.level)));
  v_streak := least(5000, greatest(0, coalesce((p->>'streak')::int, old.streak)));
  v_best   := greatest(old.best_streak, v_streak, least(5000, greatest(0, coalesce((p->>'best_streak')::int, 0))));

  update profiles set
    level = v_lvl, tree_stage = coalesce(left(p->>'tree_stage', 20), tree_stage), streak = v_streak, best_streak = v_best,
    total_minutes = v_total, sessions_count = least(100000, greatest(0, coalesce((p->>'sessions_count')::int, old.sessions_count))),
    companion = coalesce(nullif(lower(p->>'companion'), ''), companion),
    badges_count = (select count(*) from badges_unlocked where user_id = me),
    flagged = flagged or v_clamped, last_synced_at = now(), updated_at = now()
  where id = me returning * into r;

  if old.last_synced_at is not null then       -- announce real progress to friends (never on the first import)
    if v_lvl > old.level then insert into activity (user_id, kind, payload) values (me, 'level', jsonb_build_object('level', v_lvl)); end if;
    if r.tree_stage <> old.tree_stage then insert into activity (user_id, kind, payload) values (me, 'stage', jsonb_build_object('stage', r.tree_stage)); end if;
    foreach m in array array[7, 14, 30, 60, 100] loop
      if v_streak >= m and old.streak < m then insert into activity (user_id, kind, payload) values (me, 'streak', jsonb_build_object('days', m)); end if;
    end loop;
  end if;
  return r;
end $$;

-- ---------- leaderboard: you and your accepted friends, ranked by minutes in a date range ----------
create or replace function public.leaderboard(p_from date, p_to date)
returns table (user_id uuid, username text, display_name text, companion text, level int, streak int, minutes int, sessions int, pos int)
language sql stable security definer set search_path = public as $$
  with vis as (select p.* from profiles p where p.id = auth.uid() or (p.share_progress and are_friends(p.id, auth.uid())))
  select v.id, v.username, v.display_name, v.companion, v.level, v.streak,
         coalesce(sum(d.minutes), 0)::int, coalesce(sum(d.sessions), 0)::int,
         (dense_rank() over (order by coalesce(sum(d.minutes), 0) desc))::int
  from vis v left join daily_stats d on d.user_id = v.id and d.day between p_from and p_to
  group by v.id, v.username, v.display_name, v.companion, v.level, v.streak
  order by 9, v.username;
$$;

-- ---------- head-to-head challenges ----------
create or replace function public.create_challenge(p_opponent uuid, p_kind text, p_days int default 7) returns uuid
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); v_id uuid;
begin
  if me is null then raise exception 'not_authenticated'; end if;
  if not are_friends(me, p_opponent) then raise exception 'not_friends'; end if;
  if p_kind not in ('weekly_minutes','sessions','streak_days') or p_days not between 1 and 14 then raise exception 'invalid_challenge'; end if;
  if (select count(*) from challenges where (challenger = me or opponent = me) and status in ('pending','active')) >= 5 then raise exception 'challenge_limit'; end if;
  insert into challenges (challenger, opponent, kind, starts_on, ends_on) values (me, p_opponent, p_kind, current_date, current_date + p_days) returning id into v_id;
  return v_id;
end $$;

create or replace function public.respond_challenge(p_id uuid, p_accept boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  update challenges set status = case when p_accept then 'active' else 'declined' end,
         starts_on = case when p_accept then current_date else starts_on end,
         ends_on   = case when p_accept then current_date + (ends_on - starts_on) else ends_on end
  where id = p_id and opponent = auth.uid() and status = 'pending';
  if not found then raise exception 'invalid_challenge'; end if;
end $$;

create or replace function public.challenge_scores(p_id uuid) returns table (user_id uuid, score int)
language sql stable security definer set search_path = public as $$
  select u.uid,
         (case c.kind when 'streak_days' then count(*) filter (where d.minutes > 0)
                      when 'sessions' then coalesce(sum(d.sessions), 0)
                      else coalesce(sum(d.minutes), 0) end)::int
  from challenges c
  cross join lateral (values (c.challenger), (c.opponent)) as u(uid)
  left join daily_stats d on d.user_id = u.uid and d.day between c.starts_on and least(c.ends_on, current_date)
  where c.id = p_id and auth.uid() in (c.challenger, c.opponent)
  group by u.uid, c.kind;
$$;

create or replace function public.finish_due_challenges() returns int language plpgsql security definer set search_path = public as $$
declare c public.challenges; a int; b int; w uuid; n int := 0;
begin
  for c in select * from challenges where status = 'active' and ends_on < current_date and auth.uid() in (challenger, opponent) loop
    select score into a from challenge_scores(c.id) where user_id = c.challenger;
    select score into b from challenge_scores(c.id) where user_id = c.opponent;
    w := case when a > b then c.challenger when b > a then c.opponent else null end;
    update challenges set status = 'finished', winner = w where id = c.id;
    if w is not null then insert into activity (user_id, kind, payload) values (w, 'challenge', jsonb_build_object('challenge_id', c.id, 'kind', c.kind)); end if;
    n := n + 1;
  end loop;
  return n;
end $$;

-- ---------- cheers and nudges (rate limited) ----------
create or replace function public.send_cheer(p_to uuid, p_kind text default 'cheer') returns void
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not_authenticated'; end if;
  if not are_friends(me, p_to) then raise exception 'not_friends'; end if;
  if p_kind not in ('cheer','nudge','congrats','fire') then raise exception 'invalid_kind'; end if;
  -- it is a focus app: at most ONE cheer or nudge per friend per hour, and 20 a day overall
  if exists (select 1 from cheers where from_user = me and to_user = p_to and created_at > now() - interval '1 hour') then raise exception 'cooldown'; end if;
  if (select count(*) from cheers where from_user = me and created_at > now() - interval '1 day') >= 20 then raise exception 'rate_limited'; end if;
  insert into cheers (from_user, to_user, kind) values (me, p_to, p_kind);
end $$;

create or replace function public.mark_cheers_read() returns void language sql security definer set search_path = public as $$
  update cheers set read_at = now() where to_user = auth.uid() and read_at is null;
$$;

-- ---------- housekeeping (not callable by the app; schedule with pg_cron or run by hand) ----------
create or replace function public.prune_old_data() returns void language sql security definer set search_path = public as $$
  delete from daily_stats where day < current_date - 120;
  delete from cheers where created_at < now() - interval '30 days';
  delete from activity where created_at < now() - interval '60 days';
$$;

-- ---------- permissions: only signed-in users may call the app functions ----------
revoke execute on all functions in schema public from public, anon;
grant execute on function public.are_friends(uuid, uuid), public.can_view(uuid) to authenticated;
grant execute on function
  public.upsert_profile(text, text, text), public.update_privacy(boolean, boolean), public.set_showcase(text[]), public.delete_my_data(),
  public.find_user(text), public.send_friend_request(uuid), public.respond_friend_request(uuid, boolean), public.remove_friend(uuid), public.block_user(uuid),
  public.sync_progress(jsonb), public.leaderboard(date, date),
  public.create_challenge(uuid, text, int), public.respond_challenge(uuid, boolean), public.challenge_scores(uuid), public.finish_due_challenges(),
  public.send_cheer(uuid, text), public.mark_cheers_read()
to authenticated;


-- ---------- pending requests with names (a request sender is not yet a friend, so profiles can't be read directly) ----------
create or replace function public.my_requests()
returns table (id uuid, direction text, user_id uuid, username text, display_name text, companion text, level int, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select f.id, case when f.addressee = auth.uid() then 'in' else 'out' end, p.id, p.username, p.display_name, p.companion, p.level, f.created_at
  from friendships f
  join profiles p on p.id = case when f.addressee = auth.uid() then f.requester else f.addressee end
  where f.status = 'pending' and auth.uid() in (f.requester, f.addressee)
  order by f.created_at desc;
$$;
revoke execute on function public.my_requests() from public, anon;
grant execute on function public.my_requests() to authenticated;


-- ---------- focus together: live rooms a friend can join ----------
create table if not exists public.focus_rooms (
  id         uuid primary key default gen_random_uuid(),
  host       uuid not null references public.profiles(id) on delete cascade,
  started_at timestamptz not null default now(),
  ends_at    timestamptz not null,
  label      text not null default '' check (char_length(label) <= 40),
  status     text not null default 'active' check (status in ('active','ended')),
  check (ends_at > started_at and ends_at - started_at <= interval '3 hours')
);
create index if not exists focus_rooms_host_idx on public.focus_rooms (host, status);
create table if not exists public.focus_members (
  room_id   uuid not null references public.focus_rooms(id) on delete cascade,
  user_id   uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (room_id, user_id)
);
create or replace function public.can_see_room(r uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from focus_rooms f where f.id = r and (f.host = auth.uid() or are_friends(f.host, auth.uid())));
$$;
alter table public.focus_rooms enable row level security;
alter table public.focus_members enable row level security;
drop policy if exists p_rooms on public.focus_rooms;     create policy p_rooms   on public.focus_rooms   for select to authenticated using (host = auth.uid() or are_friends(host, auth.uid()));
drop policy if exists p_members on public.focus_members; create policy p_members on public.focus_members for select to authenticated using (can_see_room(room_id));
revoke all on public.focus_rooms, public.focus_members from anon, authenticated, public;
grant select on public.focus_rooms, public.focus_members to authenticated;
grant execute on function public.can_see_room(uuid) to authenticated;

create or replace function public.start_room(p_minutes int, p_label text default '') returns uuid
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); v_id uuid;
begin
  if me is null then raise exception 'not_authenticated'; end if;
  if p_minutes not between 1 and 180 then raise exception 'invalid_minutes'; end if;
  if not coalesce((select share_progress from profiles where id = me), false) then raise exception 'sharing_off'; end if;
  update focus_rooms set status = 'ended' where host = me and status = 'active';
  insert into focus_rooms (host, ends_at, label) values (me, now() + make_interval(mins => p_minutes), left(coalesce(p_label, ''), 40)) returning id into v_id;
  insert into focus_members (room_id, user_id) values (v_id, me);
  return v_id;
end $$;
create or replace function public.end_room() returns void language sql security definer set search_path = public as $$
  update focus_rooms set status = 'ended' where host = auth.uid() and status = 'active';
$$;
create or replace function public.join_room(p_room uuid) returns timestamptz language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r public.focus_rooms; n int;
begin
  select * into r from focus_rooms where id = p_room and status = 'active' and ends_at > now();
  if not found then raise exception 'room_closed'; end if;
  if r.host <> me and not are_friends(r.host, me) then raise exception 'not_friends'; end if;
  insert into focus_members (room_id, user_id) values (p_room, me) on conflict do nothing;
  get diagnostics n = row_count;
  if n > 0 and r.host <> me then insert into cheers (from_user, to_user, kind) values (me, r.host, 'joined'); end if;   -- tells the host: "Adam joined you"
  return r.ends_at;
end $$;
create or replace function public.leave_room(p_room uuid) returns void language sql security definer set search_path = public as $$
  delete from focus_members where room_id = p_room and user_id = auth.uid() and user_id <> (select host from focus_rooms where id = p_room);
$$;
create or replace function public.active_rooms()
returns table (room_id uuid, host uuid, host_name text, companion text, label text, started_at timestamptz, ends_at timestamptz, members int, joined boolean, member_names text[], member_ids uuid[])
language sql stable security definer set search_path = public as $$
  select f.id, f.host, p.display_name, p.companion, f.label, f.started_at, f.ends_at,
         (select count(*) from focus_members m where m.room_id = f.id)::int,
         exists (select 1 from focus_members m where m.room_id = f.id and m.user_id = auth.uid()),
         (select coalesce(array_agg(pp.display_name order by m.joined_at), '{}') from focus_members m join profiles pp on pp.id = m.user_id where m.room_id = f.id and m.user_id <> f.host),
         (select coalesce(array_agg(m.user_id order by m.joined_at), '{}') from focus_members m where m.room_id = f.id and m.user_id <> f.host)
  from focus_rooms f join profiles p on p.id = f.host
  where f.status = 'active' and f.ends_at > now() and (f.host = auth.uid() or are_friends(f.host, auth.uid()))
  order by f.started_at desc;
$$;
create or replace function public.prune_old_data() returns void language sql security definer set search_path = public as $$
  delete from daily_stats where day < current_date - 120;
  delete from cheers where created_at < now() - interval '30 days';
  delete from activity where created_at < now() - interval '60 days';
  delete from focus_rooms where started_at < now() - interval '2 days';
$$;
revoke execute on function public.prune_old_data() from public, anon, authenticated;
revoke execute on function public.start_room(int, text), public.end_room(), public.join_room(uuid), public.leave_room(uuid), public.active_rooms() from public, anon;
grant execute on function public.start_room(int, text), public.end_room(), public.join_room(uuid), public.leave_room(uuid), public.active_rooms() to authenticated;


-- ---------- accounts: username + password (so you can log back in on any phone) ----------
-- The app signs in anonymously first. A password login MOVES your existing profile (friends, stats, badges) onto the new session.
create extension if not exists pgcrypto with schema extensions;

do $$ declare r record; begin                      -- let a profile id move: every reference follows it (ON UPDATE CASCADE)
  for r in select c.conrelid::regclass as tbl, c.conname, pg_get_constraintdef(c.oid) as def
           from pg_constraint c where c.contype = 'f' and c.confrelid = 'public.profiles'::regclass and pg_get_constraintdef(c.oid) not ilike '%on update cascade%' loop
    execute format('alter table %s drop constraint %I', r.tbl, r.conname);
    execute format('alter table %s add constraint %I %s on update cascade', r.tbl, r.conname, r.def);
  end loop;
end $$;

create table if not exists public.account_credentials (
  profile_id    uuid primary key references public.profiles(id) on delete cascade on update cascade,
  password_hash text not null,
  recovery_hash text not null,
  updated_at    timestamptz not null default now()
);
create table if not exists public.login_attempts (id bigint generated always as identity primary key, username text not null, kind text not null default 'login', at timestamptz not null default now());
create index if not exists login_attempts_idx on public.login_attempts (username, kind, at desc);
alter table public.account_credentials enable row level security;     -- no policies: nobody can read hashes through the API
alter table public.login_attempts enable row level security;
revoke all on public.account_credentials, public.login_attempts from anon, authenticated, public;

create or replace function public.set_password(p_password text) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare me uuid := auth.uid(); v_code text;
begin
  if me is null then raise exception 'not_authenticated'; end if;
  if not exists (select 1 from profiles where id = me) then raise exception 'no_profile'; end if;
  if char_length(p_password) < 8 or char_length(p_password) > 72 then raise exception 'weak_password'; end if;
  v_code := upper(encode(gen_random_bytes(6), 'hex')); v_code := substr(v_code,1,4) || '-' || substr(v_code,5,4) || '-' || substr(v_code,9,4);
  insert into account_credentials (profile_id, password_hash, recovery_hash) values (me, crypt(p_password, gen_salt('bf', 10)), crypt(v_code, gen_salt('bf', 10)))
  on conflict (profile_id) do update set password_hash = excluded.password_hash, recovery_hash = excluded.recovery_hash, updated_at = now();
  return v_code;                                  -- shown once: the only way back in if the password is forgotten
end $$;

create or replace function public.has_password() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from account_credentials where profile_id = auth.uid());
$$;

-- returns the profile as JSON, or {"error":"invalid_login"}. A wrong guess is RECORDED (we return, not raise, so it is not rolled back).
create or replace function public.login_with_password(p_username text, p_password text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare me uuid := auth.uid(); u text := lower(trim(p_username)); old uuid; h text; r public.profiles;
begin
  if me is null then raise exception 'not_authenticated'; end if;
  if (select count(*) from login_attempts where username = u and kind = 'login' and at > now() - interval '1 hour') >= 8 then raise exception 'too_many_attempts'; end if;
  select p.id, c.password_hash into old, h from profiles p join account_credentials c on c.profile_id = p.id where p.username = u;
  if old is null or crypt(p_password, h) <> h then
    insert into login_attempts (username, kind) values (u, 'login');
    return jsonb_build_object('error', 'invalid_login');
  end if;
  delete from login_attempts where username = u and kind = 'login';
  if old <> me then
    delete from profiles where id = me;           -- a blank profile made on this phone before logging in
    update profiles set id = me, updated_at = now() where id = old;   -- friends, stats and badges follow (ON UPDATE CASCADE)
  end if;
  select * into r from profiles where id = me;
  return to_jsonb(r);
end $$;

create or replace function public.reset_password(p_username text, p_code text, p_new text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare u text := lower(trim(p_username)); pid uuid; h text; v_code text;
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;
  if char_length(p_new) < 8 or char_length(p_new) > 72 then raise exception 'weak_password'; end if;
  if (select count(*) from login_attempts where username = u and kind = 'reset' and at > now() - interval '1 hour') >= 6 then raise exception 'too_many_attempts'; end if;
  select p.id, c.recovery_hash into pid, h from profiles p join account_credentials c on c.profile_id = p.id where p.username = u;
  if pid is null or crypt(upper(trim(p_code)), h) <> h then insert into login_attempts (username, kind) values (u, 'reset'); return jsonb_build_object('error', 'invalid_code'); end if;
  v_code := upper(encode(gen_random_bytes(6), 'hex')); v_code := substr(v_code,1,4) || '-' || substr(v_code,5,4) || '-' || substr(v_code,9,4);
  update account_credentials set password_hash = crypt(p_new, gen_salt('bf', 10)), recovery_hash = crypt(v_code, gen_salt('bf', 10)), updated_at = now() where profile_id = pid;
  delete from login_attempts where username = u;
  return jsonb_build_object('code', v_code);
end $$;

revoke execute on function public.set_password(text), public.has_password(), public.login_with_password(text, text), public.reset_password(text, text, text) from public, anon;
grant execute on function public.set_password(text), public.has_password(), public.login_with_password(text, text), public.reset_password(text, text, text) to authenticated;

-- ---------- realtime (live updates for requests, cheers and the friend feed) ----------
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    begin alter publication supabase_realtime add table public.friendships; exception when duplicate_object then null; end;
    begin alter publication supabase_realtime add table public.cheers;      exception when duplicate_object then null; end;
    begin alter publication supabase_realtime add table public.activity;    exception when duplicate_object then null; end;
    begin alter publication supabase_realtime add table public.focus_rooms; exception when duplicate_object then null; end;
  end if;
end $$;
