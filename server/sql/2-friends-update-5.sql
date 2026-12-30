-- Solace update 5: friends can show off their focus wall (opt-in). Safe to run more than once.
alter table public.profiles add column if not exists wall jsonb;

create or replace function public.set_wall(p_wall jsonb) returns void language plpgsql security definer set search_path = public as $$
declare clean jsonb;
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;
  if p_wall is null or jsonb_typeof(p_wall) = 'null' then
    update profiles set wall = null, updated_at = now() where id = auth.uid(); return;
  end if;
  if jsonb_typeof(p_wall) <> 'array' or jsonb_array_length(p_wall) > 25 or pg_column_size(p_wall) > 8000 then raise exception 'invalid_wall'; end if;
  -- keep only the four expected fields, with sane sizes
  select coalesce(jsonb_agg(jsonb_build_object(
           't', left(e->>'t', 24),
           'm', least(greatest(coalesce((e->>'m')::numeric, 0), 0), 10000000)::int,
           'n', least(greatest(coalesce((e->>'n')::numeric, 0), 0), 100000)::int,
           'd', least(greatest(coalesce((e->>'d')::numeric, 0), 0), 100000)::int)), '[]'::jsonb)
    into clean from jsonb_array_elements(p_wall) e where coalesce(e->>'t', '') <> '';
  update profiles set wall = clean, updated_at = now() where id = auth.uid();
end $$;

revoke all on function public.set_wall(jsonb) from public, anon;
grant execute on function public.set_wall(jsonb) to authenticated;
