-- NBA Courtside : base de données des matchs en ligne (Supabase)
-- À coller dans Supabase → SQL Editor → New query → Run (une seule fois).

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
