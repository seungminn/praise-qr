create table if not exists public.stores (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  industry text not null default 'general',
  reward_text text not null default '다음 방문 3,000원 할인',
  subscription_plan text not null default 'starter',
  monthly_fee integer not null default 29000,
  created_at timestamptz not null default now()
);

create table if not exists public.store_members (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  name text not null,
  role text not null,
  initial text not null,
  summary text not null default '',
  tip_enabled boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  staff_member_id uuid not null references public.store_members(id) on delete cascade,
  tags text[] not null default '{}',
  comment text not null default '',
  coupon_code text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.tips (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  staff_member_id uuid not null references public.store_members(id) on delete cascade,
  review_id uuid references public.reviews(id) on delete set null,
  amount integer not null check (amount > 0),
  status text not null default 'demo',
  created_at timestamptz not null default now()
);

create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  review_id uuid references public.reviews(id) on delete set null,
  code text not null,
  reward_text text not null,
  status text not null default 'issued',
  created_at timestamptz not null default now()
);

alter table public.stores enable row level security;
alter table public.store_members enable row level security;
alter table public.reviews enable row level security;
alter table public.tips enable row level security;
alter table public.coupons enable row level security;

create policy "Public can read stores"
  on public.stores for select
  using (true);

create policy "Public can read store members"
  on public.store_members for select
  using (true);

create policy "Anyone can create reviews"
  on public.reviews for insert
  with check (true);

create policy "Anyone can create demo tips"
  on public.tips for insert
  with check (true);

create policy "Anyone can create issued coupons"
  on public.coupons for insert
  with check (true);

create policy "Public can read aggregated demo reviews"
  on public.reviews for select
  using (true);

create policy "Public can read demo tips"
  on public.tips for select
  using (true);

create policy "Public can read demo coupons"
  on public.coupons for select
  using (true);

insert into public.stores (name, slug, industry, reward_text, monthly_fee)
values ('브라운테이블 성수', 'demo-store', 'cafe', '다음 방문 3,000원 할인', 29000)
on conflict (slug) do update
set
  name = excluded.name,
  industry = excluded.industry,
  reward_text = excluded.reward_text,
  monthly_fee = excluded.monthly_fee;

insert into public.store_members (store_id, name, role, initial, summary, tip_enabled)
select stores.id, members.name, members.role, members.initial, members.summary, true
from public.stores
cross join (
  values
    ('지윤', '매장 매니저', '지', '주문 안내와 테이블 응대가 차분해요.'),
    ('민호', '홀 담당', '민', '빠른 응대와 밝은 인사가 강점이에요.'),
    ('서연', '바리스타', '서', '메뉴 설명과 추천을 친절하게 해줘요.')
) as members(name, role, initial, summary)
where stores.slug = 'demo-store'
  and not exists (
    select 1
    from public.store_members existing
    where existing.store_id = stores.id
      and existing.name = members.name
  );
