create table public.linchuan_messages (
 id bigint generated always as identity primary key,
 created_at timestamptz not null default now(),
 date date not null default (now() at time zone 'Asia/Shanghai')::date,
 year smallint not null check (year between 10 and 27),
 "group" text not null check (length("group") between 1 and 24 and "group" ~ '[^[:space:]]'),
 teacher text not null check (length(teacher) between 1 and 24 and teacher ~ '[^[:space:]]'),
 author text check (length(author) between 1 and 24 and author ~ '[^[:space:]]'),
 message text not null check (length(message) between 1 and 500 and message ~ '[^[:space:]]')
);
create index linchuan_messages_created on public.linchuan_messages(created_at);
alter table public.linchuan_messages enable row level security;
revoke all on public.linchuan_messages from public, anon, authenticated;
grant select, insert(year,"group",teacher,author,message) on public.linchuan_messages to anon;
create policy campus_read on public.linchuan_messages for select to anon using (true);
create policy campus_submit on public.linchuan_messages for insert to anon with check (year between 10 and 27);

-- Shared write ceiling for the public guestbook. No IP addresses stored.
create function public.linchuan_limit() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if not pg_try_advisory_xact_lock(728035114) or
   (select count(*) from public.linchuan_messages where created_at > now()-interval '1 minute') >= 30 then
   raise exception 'Guestbook busy' using errcode='PT429';
 end if;
 return new;
end $$;
revoke execute on function public.linchuan_limit() from public,anon,authenticated;
create trigger linchuan_rate before insert on public.linchuan_messages for each row execute function public.linchuan_limit();
