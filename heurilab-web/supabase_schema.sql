-- ============================================================================
-- HeuriLab Supabase Schema (Hardened Production Setup)
-- Jalankan script ini di Supabase Dashboard -> SQL Editor -> Run
-- Aman dijalankan ulang (idempoten) pada database yang sudah ada.
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Tabel Users (Profil Pemain + Session Token + PIN Hash)
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  pin_hash text,
  session_token uuid,
  total_score integer not null default 0,
  badges jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.users add column if not exists pin_hash text;
alter table public.users add column if not exists session_token uuid;
alter table public.users add column if not exists total_score integer not null default 0;
alter table public.users add column if not exists badges jsonb not null default '[]'::jsonb;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'users_name_unique' and conrelid = 'public.users'::regclass
  ) then
    alter table public.users add constraint users_name_unique unique (name);
  end if;
exception when others then
  null;
end $$;

-- 2. Tabel Mission Logs (Riwayat Penyelesaian Soal)
create table if not exists public.mission_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  heuristic_code text not null,
  is_correct boolean not null default false,
  attempts integer not null default 1,
  time_spent_seconds integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_mission_logs_user_id on public.mission_logs(user_id);
create index if not exists idx_mission_logs_heuristic_code on public.mission_logs(heuristic_code);

-- 3. Tabel Privat Kunci Jawaban (TIDAK PERNAH diekspos ke anon/frontend)
create table if not exists public.mission_answers (
  heuristic_code text primary key,
  heuristic_number text not null,
  correct_element_id text not null,
  correct_reason_id text not null
);

insert into public.mission_answers (heuristic_code, heuristic_number, correct_element_id, correct_reason_id)
values
  ('H5_01', '#05', 'delete-item-btn', 'r_h5_no_confirm'),
  ('H5_02', '#05', 'date-picker-group', 'r_h5_invalid_date'),
  ('H5_03', '#05', 'danger-wipe-btn', 'r_h5_one_click_wipe'),
  ('H5_04', '#05', 'instant-transfer-btn', 'r_h5_no_review_limit'),
  ('H5_05', '#05', 'delete-workspace-btn', 'r_h5_no_confirm_delete'),
  ('H6_01', '#06', 'icon-only-toolbar', 'r_h6_abstract_icons'),
  ('H6_02', '#06', 'password-field-group', 'r_h6_hidden_rules'),
  ('H6_03', '#06', 'command-filter-input', 'r_h6_syntax_recall'),
  ('H6_04', '#06', 'cryptic-sliders-panel', 'r_h6_cryptic_codes'),
  ('H6_05', '#06', 'memory-dependent-step2', 'r_h6_cross_step_recall'),
  ('H1_01', '#01', 'export-btn', 'r_h1_no_export_progress'),
  ('H1_02', '#01', 'sync-now-btn', 'r_h1_instant_status'),
  ('H2_01', '#02', 'month-nav-arrows', 'r_h2_reversed_arrows'),
  ('H2_02', '#02', 'order-status-jargon-panel', 'r_h2_order_system_jargon'),
  ('H3_01', '#03', 'modal-locked-footer', 'r_h3_no_cancel_modal'),
  ('H3_02', '#03', 'delete-album-btn', 'r_h3_no_undo_delete'),
  ('H4_01', '#04', 'inconsistent-action-labels', 'r_h4_different_labels'),
  ('H4_02', '#04', 'inconsistent-btn-pair', 'r_h4_btn_placement'),
  ('H7_01', '#07', 'no-saved-address-form', 'r_h7_no_saved_address'),
  ('H7_02', '#07', 'no-preset-filter', 'r_h7_no_date_preset'),
  ('H8_01', '#08', 'badge-clutter-section', 'r_h8_badge_overload'),
  ('H8_02', '#08', 'promo-distraction-block', 'r_h8_login_clutter'),
  ('H9_01', '#09', 'vague-error-banner', 'r_h9_vague_401'),
  ('H9_02', '#09', 'dead-end-404-page', 'r_h9_dead_end'),
  ('H10_01', '#10', 'no-help-panel', 'r_h10_empty_help'),
  ('H10_02', '#10', 'missing-search-bar', 'r_h10_no_search')
on conflict (heuristic_code) do update set
  heuristic_number = excluded.heuristic_number,
  correct_element_id = excluded.correct_element_id,
  correct_reason_id = excluded.correct_reason_id;

-- 4. Row Level Security & Hak Akses Minimum (Read-Only untuk anon, Write hanya via RPC)
alter table public.users enable row level security;
alter table public.mission_logs enable row level security;
alter table public.mission_answers enable row level security;

-- Hapus policy lama yang mengizinkan anon insert/update langsung
drop policy if exists "anon_select_users" on public.users;
drop policy if exists "anon_insert_users" on public.users;
drop policy if exists "anon_update_users" on public.users;

drop policy if exists "anon_select_mission_logs" on public.mission_logs;
drop policy if exists "anon_insert_mission_logs" on public.mission_logs;
drop policy if exists "anon_update_mission_logs" on public.mission_logs;

-- Hanya izinkan SELECT kolom publik (pin_hash & session_token TIDAK PERNAH dibaca anon)
revoke all on public.users from anon, authenticated;
grant select (id, name, total_score, badges, created_at) on public.users to anon, authenticated;

revoke all on public.mission_logs from anon, authenticated;
grant select (id, user_id, heuristic_code, is_correct, attempts, time_spent_seconds, created_at) on public.mission_logs to anon, authenticated;

revoke all on public.mission_answers from anon, authenticated;

create policy "anon_select_users"
  on public.users for select
  to anon, authenticated
  using (true);

create policy "anon_select_mission_logs"
  on public.mission_logs for select
  to anon, authenticated
  using (true);

-- 5. RPC Registrasi & Login PIN (mengembalikan session_token privat untuk sesi pemain)
drop function if exists public.register_user_with_pin(text, text);
create or replace function public.register_user_with_pin(
  p_name text,
  p_pin text
)
returns table (
  id uuid,
  name text,
  total_score integer,
  badges jsonb,
  created_at timestamptz,
  session_token uuid
)
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_clean_name text := btrim(coalesce(p_name, ''));
  v_clean_pin text := regexp_replace(coalesce(p_pin, ''), '[^0-9]', '', 'g');
  v_token uuid := gen_random_uuid();
begin
  if char_length(v_clean_name) < 1 or char_length(v_clean_name) > 25 then
    raise exception 'INVALID_NAME';
  end if;

  if char_length(v_clean_pin) < 4 or char_length(v_clean_pin) > 6 then
    raise exception 'INVALID_PIN';
  end if;

  if exists (select 1 from public.users u where lower(u.name) = lower(v_clean_name)) then
    raise exception 'USERNAME_TAKEN';
  end if;

  return query
  insert into public.users (name, pin_hash, session_token, total_score, badges)
  values (
    v_clean_name,
    crypt(v_clean_pin, gen_salt('bf')),
    v_token,
    0,
    '[]'::jsonb
  )
  returning users.id, users.name, users.total_score, users.badges, users.created_at, users.session_token;
end;
$$;

drop function if exists public.login_user_with_pin(text, text);
create or replace function public.login_user_with_pin(
  p_name text,
  p_pin text
)
returns table (
  id uuid,
  name text,
  total_score integer,
  badges jsonb,
  created_at timestamptz,
  session_token uuid
)
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_clean_name text := btrim(coalesce(p_name, ''));
  v_clean_pin text := regexp_replace(coalesce(p_pin, ''), '[^0-9]', '', 'g');
  v_user_id uuid;
  v_token uuid := gen_random_uuid();
begin
  if char_length(v_clean_name) < 1 or char_length(v_clean_pin) < 4 then
    return;
  end if;

  select u.id into v_user_id
  from public.users u
  where lower(u.name) = lower(v_clean_name)
    and u.pin_hash is not null
    and u.pin_hash = crypt(v_clean_pin, u.pin_hash)
  limit 1;

  if v_user_id is null then
    return;
  end if;

  return query
  update public.users u
  set session_token = v_token
  where u.id = v_user_id
  returning u.id, u.name, u.total_score, u.badges, u.created_at, u.session_token;
end;
$$;

-- 6. RPC Verifikasi Jawaban untuk Mode Tamu (tanpa akun, tanpa simpan skor)
drop function if exists public.verify_guest_attempt(text, text, text);
create or replace function public.verify_guest_attempt(
  p_heuristic_code text,
  p_selected_element_id text,
  p_selected_reason_id text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_answer record;
  v_elem_ok boolean;
  v_reason_ok boolean;
begin
  select heuristic_code, correct_element_id, correct_reason_id
  into v_answer
  from public.mission_answers
  where heuristic_code = p_heuristic_code;

  if not found then
    raise exception 'MISSION_NOT_FOUND';
  end if;

  v_elem_ok := (coalesce(p_selected_element_id, '') = v_answer.correct_element_id);
  v_reason_ok := (coalesce(p_selected_reason_id, '') = v_answer.correct_reason_id);

  return jsonb_build_object(
    'is_correct', (v_elem_ok and v_reason_ok),
    'is_element_correct', v_elem_ok,
    'is_reason_correct', v_reason_ok
  );
end;
$$;

-- 7. RPC Submit Jawaban + Hitung XP & Badges Server-Side (untuk Akun Terautentikasi)
drop function if exists public.submit_mission_attempt(uuid, uuid, text, text, text, integer, integer, text, integer);
create or replace function public.submit_mission_attempt(
  p_user_id uuid,
  p_session_token uuid,
  p_heuristic_code text,
  p_selected_element_id text,
  p_selected_reason_id text,
  p_attempts integer default 1,
  p_time_spent_seconds integer default 0,
  p_mode text default 'practice',
  p_lives_remaining integer default 3
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user record;
  v_answer record;
  v_elem_ok boolean;
  v_reason_ok boolean;
  v_is_correct boolean;
  v_is_first_clear boolean;
  v_attempts integer := greatest(1, coalesce(p_attempts, 1));
  v_time_spent integer := greatest(0, coalesce(p_time_spent_seconds, 0));
  v_base_xp integer := 0;
  v_bonus_xp integer := 0;
  v_xp_earned integer := 0;
  v_next_score integer;
  v_badges text[];
  v_unlocked text[] := '{}';
  v_log_row record;
begin
  select id, total_score, badges
  into v_user
  from public.users
  where id = p_user_id
    and session_token is not null
    and session_token = p_session_token;

  if not found then
    raise exception 'INVALID_SESSION';
  end if;

  select heuristic_code, heuristic_number, correct_element_id, correct_reason_id
  into v_answer
  from public.mission_answers
  where heuristic_code = p_heuristic_code;

  if not found then
    raise exception 'MISSION_NOT_FOUND';
  end if;

  v_elem_ok := (coalesce(p_selected_element_id, '') = v_answer.correct_element_id);
  v_reason_ok := (coalesce(p_selected_reason_id, '') = v_answer.correct_reason_id);
  v_is_correct := (v_elem_ok and v_reason_ok);

  select coalesce(array_agg(b), '{}')
  into v_badges
  from jsonb_array_elements_text(coalesce(v_user.badges, '[]'::jsonb)) as b;

  if not v_is_correct then
    return jsonb_build_object(
      'is_correct', false,
      'is_element_correct', v_elem_ok,
      'is_reason_correct', v_reason_ok,
      'xp_earned', 0,
      'is_first_clear', false,
      'total_score', v_user.total_score,
      'badges', to_jsonb(v_badges),
      'unlocked_badges', '[]'::jsonb,
      'log_row', null
    );
  end if;

  v_is_first_clear := not exists (
    select 1 from public.mission_logs
    where user_id = p_user_id
      and heuristic_code = p_heuristic_code
      and is_correct = true
  );

  if p_mode = 'challenge' then
    v_base_xp := case
      when v_attempts = 1 then 100
      when v_attempts = 2 then 60
      else 30
    end;
    if v_attempts = 1 and v_time_spent <= 30 then
      v_bonus_xp := 20;
    end if;
    v_xp_earned := v_base_xp + v_bonus_xp;
  else
    v_xp_earned := case when v_is_first_clear then 100 else 0 end;
  end if;

  v_next_score := v_user.total_score + v_xp_earned;

  insert into public.mission_logs (user_id, heuristic_code, is_correct, attempts, time_spent_seconds)
  values (p_user_id, p_heuristic_code, true, v_attempts, v_time_spent)
  returning id, user_id, heuristic_code, is_correct, attempts, time_spent_seconds, created_at
  into v_log_row;

  -- Evaluasi Badge Pencapaian Server-Side
  if not ('rookie_inspector' = any(v_badges)) then
    v_badges := array_append(v_badges, 'rookie_inspector');
    v_unlocked := array_append(v_unlocked, 'rookie_inspector');
  end if;

  if v_attempts = 1 and v_answer.heuristic_number = '#05' and not ('error_preventer' = any(v_badges)) then
    v_badges := array_append(v_badges, 'error_preventer');
    v_unlocked := array_append(v_unlocked, 'error_preventer');
  end if;

  if v_attempts = 1 and v_answer.heuristic_number = '#06' and not ('sharp_mind' = any(v_badges)) then
    v_badges := array_append(v_badges, 'sharp_mind');
    v_unlocked := array_append(v_unlocked, 'sharp_mind');
  end if;

  if v_attempts = 1 and v_time_spent <= 20 and not ('flash_auditor' = any(v_badges)) then
    v_badges := array_append(v_badges, 'flash_auditor');
    v_unlocked := array_append(v_unlocked, 'flash_auditor');
  end if;

  update public.users
  set total_score = v_next_score,
      badges = to_jsonb(v_badges)
  where id = p_user_id;

  return jsonb_build_object(
    'is_correct', true,
    'is_element_correct', true,
    'is_reason_correct', true,
    'xp_earned', v_xp_earned,
    'is_first_clear', v_is_first_clear,
    'total_score', v_next_score,
    'badges', to_jsonb(v_badges),
    'unlocked_badges', to_jsonb(v_unlocked),
    'log_row', jsonb_build_object(
      'id', v_log_row.id,
      'user_id', v_log_row.user_id,
      'heuristic_code', v_log_row.heuristic_code,
      'is_correct', v_log_row.is_correct,
      'attempts', v_log_row.attempts,
      'time_spent_seconds', v_log_row.time_spent_seconds,
      'created_at', v_log_row.created_at
    )
  );
end;
$$;

-- 8. RPC Finalisasi Sesi Tantangan (Badge ux_inspector & tanpa_celah)
drop function if exists public.finalize_challenge_session_rpc(uuid, uuid, integer);
create or replace function public.finalize_challenge_session_rpc(
  p_user_id uuid,
  p_session_token uuid,
  p_remaining_lives integer default 0
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user record;
  v_badges text[];
  v_unlocked text[] := '{}';
begin
  select id, badges
  into v_user
  from public.users
  where id = p_user_id
    and session_token is not null
    and session_token = p_session_token;

  if not found then
    raise exception 'INVALID_SESSION';
  end if;

  select coalesce(array_agg(b), '{}')
  into v_badges
  from jsonb_array_elements_text(coalesce(v_user.badges, '[]'::jsonb)) as b;

  if not ('ux_inspector' = any(v_badges)) then
    v_badges := array_append(v_badges, 'ux_inspector');
    v_unlocked := array_append(v_unlocked, 'ux_inspector');
  end if;

  if coalesce(p_remaining_lives, 0) >= 3 and not ('tanpa_celah' = any(v_badges)) then
    v_badges := array_append(v_badges, 'tanpa_celah');
    v_unlocked := array_append(v_unlocked, 'tanpa_celah');
  end if;

  if array_length(v_unlocked, 1) > 0 then
    update public.users
    set badges = to_jsonb(v_badges)
    where id = p_user_id;
  end if;

  return jsonb_build_object(
    'badges', to_jsonb(v_badges),
    'unlocked_badges', to_jsonb(v_unlocked)
  );
end;
$$;

grant execute on function public.register_user_with_pin(text, text) to anon, authenticated;
grant execute on function public.login_user_with_pin(text, text) to anon, authenticated;
grant execute on function public.verify_guest_attempt(text, text, text) to anon, authenticated;
grant execute on function public.submit_mission_attempt(uuid, uuid, text, text, text, integer, integer, text, integer) to anon, authenticated;
grant execute on function public.finalize_challenge_session_rpc(uuid, uuid, integer) to anon, authenticated;
