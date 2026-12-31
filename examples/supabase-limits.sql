-- Run once in the Supabase SQL editor, after supabase.sql.
-- Stops one person from filling the whole database: at most 5 MB and 5,000 documents each. Change the two limits here.
create or replace function public.docs_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  max_bytes constant bigint := 5000000;
  max_docs  constant int    := 5000;
  used bigint;
  many int;
begin
  if auth.uid() is null then return new; end if;  -- the reminder emails, not a person
  perform pg_advisory_xact_lock(hashtextextended(new.user_id::text, 0));  -- one at a time, so many saves at once can't slip past
  select coalesce(sum(pg_column_size(value)), 0), count(*) into used, many
    from public.docs where user_id = new.user_id and key <> new.key;
  if many >= max_docs or used + pg_column_size(new.value) > max_bytes then
    raise exception 'This account has no space left' using errcode = '54000';
  end if;
  return new;
end $$;
revoke execute on function public.docs_limit() from public, anon, authenticated;

create or replace trigger docs_limit before insert or update on public.docs
  for each row execute function public.docs_limit();
