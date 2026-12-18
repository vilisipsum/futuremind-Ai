-- Monthly billing is independent of the superseded one-time checkout tables.
create table public.codelabs_subscriptions (
 reference uuid primary key,
 user_id uuid not null references auth.users(id) on delete cascade,
 mode text not null check (mode in ('test','live')),
 plan text not null,
 provider_id text unique,
 url text,
 valid_until timestamptz not null,
 nonrenewing boolean not null default false,
 terminal boolean not null default false
);
create unique index codelabs_one_open_subscription
 on public.codelabs_subscriptions(user_id,mode) where not terminal;
create table public.codelabs_subscription_receipts (
 payment_id text primary key,
 reference uuid not null references public.codelabs_subscriptions(reference) on delete cascade,
 paid_until timestamptz not null
);
alter table public.codelabs_subscriptions enable row level security;
alter table public.codelabs_subscription_receipts enable row level security;
revoke all on public.codelabs_subscriptions, public.codelabs_subscription_receipts from public, anon, authenticated;
grant select on public.codelabs_subscriptions to service_role;

create function public.codelabs_reserve_subscription(p_user uuid,p_reference uuid,p_plan text,p_mode text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare ticket public.codelabs_subscriptions%rowtype; expiry timestamptz;
begin
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user::text,0));
 if exists (select 1 from public.codelabs_entitlements where user_id=p_user and mode=p_mode and active and expires_at>now()) then
  return '{"status":"member"}'::jsonb;
 end if;
 -- A checkout whose URL was never committed was never shown to a customer.
 update public.codelabs_subscriptions set terminal=true
  where user_id=p_user and mode=p_mode and not terminal and provider_id is null and valid_until<=now();
 select * into ticket from public.codelabs_subscriptions where user_id=p_user and mode=p_mode and not terminal;
 if found then
  if ticket.valid_until<=now() and ticket.provider_id is not null then
   return jsonb_build_object('status','stale','id',ticket.provider_id);
  end if;
  return jsonb_build_object('status','existing','url',ticket.url);
 end if;
 expiry:=now()+interval '1 hour';
 insert into public.codelabs_subscriptions(reference,user_id,mode,plan,valid_until)
  values(p_reference,p_user,p_mode,p_plan,expiry);
 return jsonb_build_object('status','new','reference',p_reference,'expiry',expiry);
end; $$;

create function public.codelabs_attach_subscription(p_reference uuid,p_id text,p_url text,p_mode text)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 update public.codelabs_subscriptions set provider_id=p_id,url=p_url where reference=p_reference and mode=p_mode
  and provider_id is null and not terminal and valid_until>now();
 return found;
end; $$;

create function public.codelabs_record_subscription_payment(p_id text,p_plan text,p_mode text,p_reference uuid,p_payment text,p_until timestamptz)
returns boolean language plpgsql security definer set search_path='' as $$
declare owner_id uuid;
begin
 select user_id into owner_id from public.codelabs_subscriptions 
  where reference=p_reference and mode=p_mode and plan=p_plan and provider_id=p_id;
 if not found then return false; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(owner_id::text,0));
 insert into public.codelabs_subscription_receipts(payment_id,reference,paid_until) values(p_payment,p_reference,p_until)
  on conflict (payment_id) do nothing;
 -- Duplicates and out-of-order charges can never extend an already seen payment or shorten a paid period.
 if not found then
  return exists(select 1 from public.codelabs_subscription_receipts where payment_id=p_payment and reference=p_reference and paid_until=p_until);
 end if;
 insert into public.codelabs_entitlements(user_id,mode,active,expires_at) values(owner_id,p_mode,true,p_until)
 on conflict(user_id,mode) do update set active=true,expires_at=excluded.expires_at,updated_at=now()
  where public.codelabs_entitlements.expires_at is null or public.codelabs_entitlements.expires_at<excluded.expires_at;
 return true;
end; $$;

create function public.codelabs_end_subscription(p_id text,p_plan text,p_mode text)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 update public.codelabs_subscriptions set nonrenewing=true,terminal=true,url=null
  where provider_id=p_id and plan=p_plan and mode=p_mode;
 return found;
end; $$;
create function public.codelabs_stop_renewal(p_id text,p_plan text,p_mode text)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 update public.codelabs_subscriptions set nonrenewing=true,url=null
  where provider_id=p_id and plan=p_plan and mode=p_mode;
 return found;
end; $$;

revoke all on function public.codelabs_reserve_subscription(uuid,uuid,text,text),
 public.codelabs_attach_subscription(uuid,text,text,text),
 public.codelabs_record_subscription_payment(text,text,text,uuid,text,timestamptz),
 public.codelabs_end_subscription(text,text,text),
 public.codelabs_stop_renewal(text,text,text) from public, anon, authenticated;
grant execute on function public.codelabs_reserve_subscription(uuid,uuid,text,text),
 public.codelabs_attach_subscription(uuid,text,text,text),
 public.codelabs_record_subscription_payment(text,text,text,uuid,text,timestamptz),
 public.codelabs_end_subscription(text,text,text),
 public.codelabs_stop_renewal(text,text,text) to service_role;

-- Remove obsolete service-only RPCs: nothing can grant a lifetime purchase.
drop function if exists public.codelabs_reserve_checkout(uuid,uuid,integer,text);
drop function if exists public.codelabs_grant_checkout(uuid,text,text,integer,text);
