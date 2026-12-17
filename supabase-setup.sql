-- Golden Club Ílhavo — Backoffice Supabase Setup
-- Execute este script no SQL Editor do seu projeto Supabase (https://supabase.com/dashboard)

-- 1. Tabela de Aulas (Mapa de Aulas)
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  day text not null check (day in ('Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado')),
  time text not null,
  name text not null,
  category text not null,
  duration text not null default '45 min',
  instructor text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Tabela de Promoções / Campanhas
create table if not exists public.promotions (
  id uuid primary key default gen_random_uuid(),
  tag text not null default 'PROMOÇÃO',
  title text not null,
  description text not null,
  cta_label text not null default 'SABER MAIS →',
  cta_action text not null default 'modal' check (cta_action in ('modal', 'link')),
  cta_interest text default 'Promoção Golden Club',
  cta_url text default '',
  image_url text default '',
  active boolean not null default true,
  sort_order integer not null default 0,
  starts_at date,
  ends_at date,
  created_at timestamptz not null default now()
);

-- 3. Tabela de Definições Gerais (ex.: Faixa de Aviso / Imagem do Mapa Semanal)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Ativar Row Level Security (RLS)
alter table public.classes enable row level security;
alter table public.promotions enable row level security;
alter table public.site_settings enable row level security;

-- Permissões de esquema e tabelas (necessárias em projetos Supabase recentes)
grant usage on schema public to anon, authenticated;
grant select on public.classes, public.promotions, public.site_settings to anon;
grant select, insert, update, delete on public.classes, public.promotions, public.site_settings to authenticated;

-- Políticas de Leitura Pública (o site pode ler sem login)
drop policy if exists "Public read classes" on public.classes;
create policy "Public read classes"
  on public.classes for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read promotions" on public.promotions;
create policy "Public read promotions"
  on public.promotions for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

-- Políticas de Escrita (apenas utilizadores autenticados no Backoffice)
drop policy if exists "Authenticated manage classes" on public.classes;
create policy "Authenticated manage classes"
  on public.classes for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated manage promotions" on public.promotions;
create policy "Authenticated manage promotions"
  on public.promotions for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated manage site_settings" on public.site_settings;
create policy "Authenticated manage site_settings"
  on public.site_settings for all
  to authenticated
  using (true)
  with check (true);

-- Bucket de Storage para imagens de promoções e mapa semanal
insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do nothing;

drop policy if exists "Public read site-media" on storage.objects;
create policy "Public read site-media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'site-media');

drop policy if exists "Authenticated upload site-media" on storage.objects;
create policy "Authenticated upload site-media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'site-media');

drop policy if exists "Authenticated update site-media" on storage.objects;
create policy "Authenticated update site-media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'site-media');

drop policy if exists "Authenticated delete site-media" on storage.objects;
create policy "Authenticated delete site-media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'site-media');
