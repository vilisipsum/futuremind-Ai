-- Apply only to the dedicated CodeLabs Supabase project's database.
create table if not exists public.codelabs_entitlements (
 user_id uuid not null references auth.users(id) on delete cascade,
 mode text not null check (mode in ('test','live')),
 active boolean not null default true,
 expires_at timestamptz,
 updated_at timestamptz not null default now(),
 primary key(user_id,mode)
);
create table if not exists public.codelabs_checkouts (
 reference uuid primary key,
 user_id uuid not null references auth.users(id) on delete cascade,
 amount integer not null check (amount between 100 and 100000000),
 mode text not null check (mode in ('test','live')),
 state text not null default 'pending' check (state in ('pending','paid','expired')),
 provider_link text unique,
 payment_id text unique,
 url text,
 valid_until timestamptz not null,
 paid_at timestamptz
);
create unique index if not exists codelabs_one_pending_per_user
 on public.codelabs_checkouts(user_id,mode) where state='pending';
alter table public.codelabs_checkouts enable row level security;
alter table public.codelabs_entitlements enable row level security;
revoke all on table public.codelabs_checkouts, public.codelabs_entitlements from public, anon, authenticated;
grant select, update on table public.codelabs_checkouts to service_role;
grant select on table public.codelabs_entitlements to service_role;

create or replace function public.codelabs_reserve_checkout(p_user uuid,p_reference uuid,p_amount integer,p_mode text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare existing public.codelabs_checkouts%rowtype; expiry timestamptz;
begin
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user::text,0));
 if exists (select 1 from public.codelabs_entitlements where user_id=p_user and mode=p_mode and active and (expires_at is null or expires_at>now())) then
  return '{"status":"member"}'::jsonb;
 end if;
 update public.codelabs_checkouts set state='expired' where user_id=p_user and mode=p_mode and state='pending' and valid_until<=now();
 select * into existing from public.codelabs_checkouts where user_id=p_user and mode=p_mode and state='pending';
 if found then return jsonb_build_object('status','existing','url',existing.url); end if;
 expiry:=now()+interval '1 hour';
 insert into public.codelabs_checkouts(reference,user_id,amount,mode,valid_until) values(p_reference,p_user,p_amount,p_mode,expiry);
 return jsonb_build_object('status','new','reference',p_reference,'expiry',expiry);
end; $$;
create or replace function public.codelabs_grant_checkout(p_reference uuid,p_link text,p_payment text,p_amount integer,p_mode text)
returns boolean language plpgsql security definer set search_path='' as $$
declare ticket public.codelabs_checkouts%rowtype; owner_id uuid;
begin
 select user_id into owner_id from public.codelabs_checkouts where reference=p_reference;
 if not found then return false; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(owner_id::text,0));
 select * into ticket from public.codelabs_checkouts where reference=p_reference for update;
 if not found or ticket.amount<>p_amount or ticket.mode<>p_mode or (ticket.provider_link is not null and ticket.provider_link<>p_link) then return false; end if;
 if ticket.state='paid' then return ticket.payment_id=p_payment; end if;
 update public.codelabs_checkouts set state='paid',provider_link=p_link,payment_id=p_payment,paid_at=now() where reference=p_reference;
 insert into public.codelabs_entitlements(user_id,mode,active,expires_at) values(ticket.user_id,p_mode,true,null)
 on conflict (user_id,mode) do update set active=true,expires_at=null,updated_at=now();
 return true;
exception when unique_violation then return false;
end; $$;
revoke all on function public.codelabs_reserve_checkout(uuid,uuid,integer,text) from public, anon, authenticated;
revoke all on function public.codelabs_grant_checkout(uuid,text,text,integer,text) from public, anon, authenticated;
grant execute on function public.codelabs_reserve_checkout(uuid,uuid,integer,text) to service_role;
grant execute on function public.codelabs_grant_checkout(uuid,text,text,integer,text) to service_role;
