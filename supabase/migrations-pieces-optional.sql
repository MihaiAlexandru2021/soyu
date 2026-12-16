-- Rulează O SINGURĂ DATĂ în Supabase (SQL Editor) pe o bază existentă:
-- numărul de bucăți devine opțional (băuturi, deserturi, wok etc. nu au bucăți).
alter table products alter column pieces drop not null;
alter table products alter column pieces drop default;
