-- NBA Courtside : base complète (matchs en ligne, comptes, progression, admin)
-- À coller dans Supabase → SQL Editor → New query → Run.
-- Peut être relancé sans risque : il ne casse rien de ce qui existe.

-- 0) Matchs en ligne (équipes publiées) et réglages de l'appli
-- Équipes publiées par les joueurs (une ligne par joueur)
create table if not exists public.teams (
  id text primary key,
  data jsonb not null check (pg_column_size(data) < 8000),
  updated_at timestamptz not null default now()
);

-- Réglages de l'appli (lecture seule pour les joueurs)
create table if not exists public.config (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Sécurité : chacun voit toutes les équipes, mais ne peut écrire que la sienne
alter table public.teams enable row level security;
alter table public.config enable row level security;

drop policy if exists "Voir les équipes" on public.teams;
create policy "Voir les équipes" on public.teams
  for select using (true);

drop policy if exists "Créer son équipe" on public.teams;
create policy "Créer son équipe" on public.teams
  for insert to authenticated with check ((select auth.uid())::text = id);

drop policy if exists "Modifier son équipe" on public.teams;
create policy "Modifier son équipe" on public.teams
  for update to authenticated using ((select auth.uid())::text = id) with check ((select auth.uid())::text = id);

drop policy if exists "Supprimer son équipe" on public.teams;
create policy "Supprimer son équipe" on public.teams
  for delete to authenticated using ((select auth.uid())::text = id);

drop policy if exists "Lire les réglages" on public.config;
create policy "Lire les réglages" on public.config
  for select using (true);

grant select on public.teams, public.config to anon, authenticated;
grant insert, update, delete on public.teams to authenticated;

-- 1) Progression de chaque joueur : une ligne par partie de l'appli
--    (boutique, dream team, pronos, jeux, favoris, paramètres…)
create table if not exists public.progress (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  key text not null check (key ~ '^[a-z-]{2,20}$'),
  data jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, key),
  check (pg_column_size(data) < 200000)
);
alter table public.progress enable row level security;

drop policy if exists "Ma progression" on public.progress;
create policy "Ma progression" on public.progress
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.progress to authenticated;

-- 2) Administrateurs (seulement modifiables ici, dans Supabase)
create table if not exists public.admins (
  user_id uuid primary key references auth.users on delete cascade
);
alter table public.admins enable row level security;

drop policy if exists "Savoir si je suis admin" on public.admins;
create policy "Savoir si je suis admin" on public.admins
  for select to authenticated using ((select auth.uid()) = user_id);

grant select on public.admins to authenticated;

create or replace function public.is_admin() returns boolean
  language sql stable security definer set search_path = ''
  as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;

-- 3) L'admin peut changer les réglages de l'appli et gérer les équipes en ligne
drop policy if exists "Admin réglages" on public.config;
create policy "Admin réglages" on public.config
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
grant insert, update, delete on public.config to authenticated;

drop policy if exists "Admin équipes" on public.teams;
create policy "Admin équipes" on public.teams
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
