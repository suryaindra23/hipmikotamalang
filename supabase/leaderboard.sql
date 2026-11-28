-- Papan ranking Anti-Scam Generation (dipakai src/scripts/leaderboard.js)
-- Jalankan sekali di Supabase: SQL Editor > New query > tempel seluruh file ini > Run.
-- Aman dijalankan ulang (idempotent): tabel/data yang sudah ada tidak dihapus.
--
-- Isi data: nama panggilan, tim (opsional), skor, lama main, kode acara, dan ID acak perangkat.
-- Tidak ada email, nomor HP, atau umur yang disimpan.

-- 1) Tabel ------------------------------------------------------------------
create table if not exists public.asg_scores (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  event      text not null check (event ~ '^[A-Z0-9-]{2,24}$'),
  pid        text not null check (pid ~ '^[A-Za-z0-9]{4,40}$'),
  name       text not null check (char_length(name) between 1 and 24 and name !~ '[<>]'),
  team       text check (team is null or (char_length(team) <= 32 and team !~ '[<>]')),
  score      int  not null check (score between -1000 and 3000),
  pct        int  not null check (pct between 0 and 100),
  wins       int  not null check (wins between 0 and 50),
  total      int  not null check (total between 1 and 50),
  ms         int  not null check (ms between 0 and 86400000),
  pack       text check (pack is null or pack ~ '^[a-z0-9-]{1,20}$'),
  check (wins <= total)
);

create index if not exists asg_scores_event_rank on public.asg_scores (event, score desc, ms asc);
create index if not exists asg_scores_pid_time  on public.asg_scores (pid, created_at desc);

-- 2) Hak akses pengunjung (anon / publishable key) ----------------------------
-- Hanya boleh MEMBACA dan MENAMBAH skor. Tidak bisa mengubah, menghapus, atau
-- mengisi sendiri id/created_at (waktu selalu dari server).
alter table public.asg_scores enable row level security;
revoke all on public.asg_scores from anon, authenticated;
grant select on public.asg_scores to anon, authenticated;
grant insert (event, pid, name, team, score, pct, wins, total, ms, pack)
  on public.asg_scores to anon, authenticated;

drop policy if exists "asg read" on public.asg_scores;
create policy "asg read" on public.asg_scores
  for select to anon, authenticated using (true);

drop policy if exists "asg insert" on public.asg_scores;
create policy "asg insert" on public.asg_scores
  for insert to anon, authenticated with check (true);

-- 3) Rem anti-spam --------------------------------------------------------------
-- Satu perangkat maks. 10 kiriman per 10 menit; satu acara maks. 5.000 baris.
-- (Satu permainan lengkap = 1 kiriman, jadi peserta normal tidak akan kena.)
create or replace function public.asg_scores_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (select count(*) from public.asg_scores
        where pid = new.pid and created_at > now() - interval '10 minutes') >= 10 then
    raise exception 'Terlalu banyak kiriman dari perangkat ini. Coba lagi nanti.'
      using errcode = 'P0001';
  end if;
  if (select count(*) from public.asg_scores where event = new.event) >= 5000 then
    raise exception 'Papan acara ini sudah penuh.' using errcode = 'P0001';
  end if;
  new.created_at := now();
  return new;
end;
$$;

revoke all on function public.asg_scores_guard() from public, anon, authenticated;

drop trigger if exists asg_scores_guard on public.asg_scores;
create trigger asg_scores_guard
  before insert on public.asg_scores
  for each row execute function public.asg_scores_guard();

-- 4) Perawatan (jalankan manual oleh panitia di SQL Editor bila perlu) -----------
-- Lihat acara yang ada:
--   select event, count(*) as baris, max(created_at) as terakhir
--   from public.asg_scores group by event order by terakhir desc;
-- Hapus satu skor (mis. nama tidak pantas):
--   delete from public.asg_scores where event = 'ASG-XXXX' and name = 'nama';
-- Hapus semua skor satu acara:
--   delete from public.asg_scores where event = 'ASG-XXXX';
-- Bersihkan data lama (> 6 bulan):
--   delete from public.asg_scores where created_at < now() - interval '6 months';
