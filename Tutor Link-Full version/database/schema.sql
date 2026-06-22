-- TutorLink — Database Schema
-- Run this first, then rls-policies.sql, then seed.sql, then storage-buckets.sql
-- See DATABASE-INSTRUCTIONS.md for the full step-by-step guide.

-- ─── PROFILES ─────────────────────────────────────────────────────────────────
-- One row per user. Extends the built-in auth.users table Supabase creates.
-- role can be: applicant, tutor, admin

create table public.profiles (
  id             uuid primary key references auth.users(id) on delete cascade,
  name           text not null,
  email          text not null,
  student_number text,
  role           text not null default 'applicant' check (role in ('applicant', 'tutor', 'admin')),
  programme      text,
  created_at     timestamptz default now()
);

-- ─── APPLICATIONS ─────────────────────────────────────────────────────────────
-- One row per application a student submits.
-- status can be: pending, under_review, approved, rejected

create table public.applications (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid references public.profiles(id) on delete set null,
  name              text not null,
  email             text not null,
  student_number    text not null,
  programme         text,
  status            text not null default 'pending' check (status in ('pending', 'under_review', 'approved', 'rejected')),
  background_checked boolean not null default false,
  response_message  text default '',
  report_card_url   text,
  submitted_at      date not null default current_date,
  processed_at      date,
  created_at        timestamptz default now()
);

-- ─── APPLICATION MODULES ──────────────────────────────────────────────────────
-- The modules a student chose when applying.

create table public.application_modules (
  id             uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  module_code    text not null,
  created_at     timestamptz default now()
);

-- ─── REPORT MODULES ───────────────────────────────────────────────────────────
-- The academic record pulled from the uploaded results document.
-- result can be: PD (Pass with Distinction), P (Pass), F (Fail)

create table public.report_modules (
  id             uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  module_code    text not null,
  mark           integer not null check (mark >= 0 and mark <= 100),
  result         text not null check (result in ('PD', 'P', 'F')),
  created_at     timestamptz default now()
);

-- ─── TUTORS ───────────────────────────────────────────────────────────────────
-- Created automatically when an application is approved.

create table public.tutors (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid references public.profiles(id) on delete set null,
  application_id uuid references public.applications(id) on delete set null,
  name           text not null,
  email          text not null,
  student_number text not null,
  approved_at    date not null default current_date,
  is_active      boolean not null default true,
  created_at     timestamptz default now()
);

-- ─── TUTOR MODULES ────────────────────────────────────────────────────────────
-- Which modules each tutor is assigned to teach.

create table public.tutor_modules (
  id          uuid primary key default gen_random_uuid(),
  tutor_id    uuid not null references public.tutors(id) on delete cascade,
  module_code text not null,
  created_at  timestamptz default now()
);

-- ─── SESSIONS ─────────────────────────────────────────────────────────────────
-- One row per tutoring session, whether logged by the tutor or the admin.
-- logged_by can be: tutor, admin

create table public.sessions (
  id            uuid primary key default gen_random_uuid(),
  tutor_id      uuid not null references public.tutors(id) on delete cascade,
  module_code   text not null,
  session_date  date not null,
  student_count integer not null default 0 check (student_count >= 0),
  confirmed     boolean not null default false,
  paid          boolean not null default false,
  logged_by     text not null default 'tutor' check (logged_by in ('tutor', 'admin')),
  created_at    timestamptz default now()
);

-- ─── ATTENDANCE DOCUMENTS ─────────────────────────────────────────────────────
-- PDFs uploaded by tutors as proof that a session happened.

create table public.attendance_docs (
  id          uuid primary key default gen_random_uuid(),
  tutor_id    uuid not null references public.tutors(id) on delete cascade,
  session_id  uuid references public.sessions(id) on delete set null,
  module_code text not null,
  file_name   text not null,
  file_url    text not null,
  uploaded_at timestamptz default now(),
  created_at  timestamptz default now()
);

-- ─── SYSTEM SETTINGS ──────────────────────────────────────────────────────────
-- Key-value store for settings the admin can change (e.g. rate_per_session).

create table public.system_settings (
  id         uuid primary key default gen_random_uuid(),
  key        text not null unique,
  value      text not null,
  updated_at timestamptz default now()
);

-- ─── RESPONSE TEMPLATES ───────────────────────────────────────────────────────
-- Predefined messages the admin can select when approving or rejecting applications.

create table public.response_templates (
  id         uuid primary key default gen_random_uuid(),
  label      text not null,
  body       text not null,
  created_at timestamptz default now()
);
