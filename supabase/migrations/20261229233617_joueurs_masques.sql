-- Les joueurs que Noé retire de sa liste (30 décembre 2026) : en base, pour que
-- son téléphone et son ordinateur montrent la même. Voir docs/joueurs-spec.md.
alter table public.joueurs add column if not exists masque boolean not null default false;
comment on column public.joueurs.masque is
  'Noé l''a retiré de sa liste. Une recherche n''y touche jamais.';
