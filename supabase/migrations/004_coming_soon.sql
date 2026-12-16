-- Produs "în curând": apare în meniu cu o imagine "Coming soon" în locul pozei și cu o etichetă. Rulează o singură dată.
alter table products add column if not exists coming_soon boolean not null default false;
