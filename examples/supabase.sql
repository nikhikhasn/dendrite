-- Run once in the Supabase SQL editor.

-- Progress: one row per small document, such as "state-attention".
create table public.docs (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  key        text not null check (char_length(key) <= 200),
  value      jsonb not null check (octet_length(value::text) <= 300000),
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);
alter table public.docs enable row level security;
revoke all on public.docs from anon;
grant select, insert, update, delete on public.docs to authenticated;
grant select, insert, update on public.docs to service_role;  -- for the reminder emails (api/reminders.mjs)

-- Everyone can reach their own rows and nobody else's.
create policy "own rows" on public.docs for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);


-- Only needed for an AI key for the whole site (docs/AI.md): counts calls, so nobody can run up a bill.
create table public.ai_use (
  user_id uuid not null references auth.users (id) on delete cascade,
  day     date not null default current_date,
  calls   int  not null default 0,
  primary key (user_id, day)
);
alter table public.ai_use enable row level security;  -- no policy, so only the function below can use it
revoke all on public.ai_use from anon, authenticated;

-- Answers true and counts one call, or false once a daily limit is reached. Change the two limits here.
create function public.take_ai_call() returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  per_person constant int := 40;
  whole_site constant int := 150;
  ok boolean;
begin
  if auth.uid() is null then return false; end if;
  if (select coalesce(sum(calls), 0) from public.ai_use where day = current_date) >= whole_site then return false; end if;
  insert into public.ai_use as u (user_id, day, calls) values (auth.uid(), current_date, 1)
    on conflict (user_id, day) do update set calls = u.calls + 1 where u.calls < per_person
    returning true into ok;
  return coalesce(ok, false);
end $$;
revoke execute on function public.take_ai_call() from public, anon;
grant execute on function public.take_ai_call() to authenticated;
