-- LES JOUEURS DE LA SEMAINE (29 décembre 2026, docs/joueurs-spec.md).
--
-- Quatre tables neuves, rien d'existant n'est touché. LE DÉPÔT EST PUBLIC :
-- aucun compte Instagram, aucune date de naissance ici — ces données ne vivent
-- que dans la base, derrière RLS.

-- Un joueur se reconnaît à son nom sans accents ni majuscules (`nom_cle`,
-- calculé par le site) et à sa date de naissance, ou à son club si elle manque.
create table public.joueurs (
  id uuid primary key default gen_random_uuid(),
  piste_id uuid references public.pistes(id) on delete set null,
  nom text not null,
  nom_cle text not null,
  poste text,
  date_naissance date,
  instagram text check (instagram is null or instagram like 'https://www.instagram.com/%'),
  instagram_etat text check (instagram_etat in ('confirme', 'a_verifier', 'introuvable')),
  instagram_source text,
  contact_id uuid references public.contacts(id) on delete set null,
  -- Ce que la recherche signale : hors du groupe, blessé, la preuve du compte.
  remarque text,
  maj_le timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create unique index joueurs_nom_naissance on public.joueurs (nom_cle, date_naissance)
  where date_naissance is not null;
create unique index joueurs_nom_club on public.joueurs (nom_cle, piste_id)
  where date_naissance is null;
create index joueurs_piste on public.joueurs (piste_id);
comment on column public.joueurs.instagram_source is
  '« main » quand Noé l''a collé lui-même : une recherche ne l''écrase jamais.';

-- Une minute inconnue vaut NULL, affichée « ? », jamais 0.
create table public.temps_de_jeu (
  id uuid primary key default gen_random_uuid(),
  joueur_id uuid not null references public.joueurs(id) on delete cascade,
  date date not null,
  adversaire text not null,
  competition text,
  minutes int check (minutes between 0 and 120),
  -- false = le total de l'équipe ne tombe pas juste : « minutes à vérifier ».
  controle boolean not null default true,
  source text,
  created_at timestamptz not null default now(),
  unique (joueur_id, date)
);

create table public.joueurs_choisis (
  id uuid primary key default gen_random_uuid(),
  joueur_id uuid not null references public.joueurs(id) on delete cascade,
  match_id uuid not null references public.matchs_pistes(id) on delete cascade,
  choisi_le timestamptz not null default now(),
  envoye_le timestamptz,
  unique (joueur_id, match_id)
);

create table public.recherches_joueurs (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.matchs_pistes(id) on delete cascade,
  etat text not null default 'en_cours' check (etat in ('en_cours', 'terminee', 'echouee')),
  lancee_le timestamptz not null default now(),
  terminee_le timestamptz,
  session_url text,
  message text
);
-- UNE SEULE RECHERCHE À LA FOIS PAR MATCH, tenue par la base et non par l'écran :
-- chaque appel ouvre une session Claude, deux clics rapides en ouvriraient deux.
create unique index recherches_joueurs_une_en_cours
  on public.recherches_joueurs (match_id) where etat = 'en_cours';
create index recherches_joueurs_match on public.recherches_joueurs (match_id, lancee_le desc);

do $$
declare t text;
begin
  foreach t in array array['joueurs', 'temps_de_jeu', 'joueurs_choisis', 'recherches_joueurs'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy %I on public.%I for select to authenticated using (true)', t || '_select_authenticated', t);
    execute format('create policy %I on public.%I for insert to authenticated with check (true)', t || '_insert_authenticated', t);
    execute format('create policy %I on public.%I for update to authenticated using (true) with check (true)', t || '_update_authenticated', t);
    execute format('create policy %I on public.%I for delete to authenticated using (true)', t || '_delete_authenticated', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;
