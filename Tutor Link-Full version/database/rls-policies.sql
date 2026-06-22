-- TutorLink — Row Level Security Policies
-- Run this after schema.sql
-- RLS makes sure users can only see and edit their own data.

-- Enable RLS on every table
alter table public.profiles          enable row level security;
alter table public.applications      enable row level security;
alter table public.application_modules enable row level security;
alter table public.report_modules    enable row level security;
alter table public.tutors            enable row level security;
alter table public.tutor_modules     enable row level security;
alter table public.sessions          enable row level security;
alter table public.attendance_docs   enable row level security;
alter table public.system_settings   enable row level security;
alter table public.response_templates enable row level security;

-- ─── HELPER: check if current user is admin ───────────────────────────────────
create or replace function public.is_admin()
returns boolean as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$ language sql security definer;

-- ─── PROFILES ─────────────────────────────────────────────────────────────────
-- Users can read and update their own profile. Admins can read all profiles.

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Profile created on sign up"
  on public.profiles for insert
  with check (auth.uid() = id);

-- ─── APPLICATIONS ─────────────────────────────────────────────────────────────
-- Applicants see their own application. Admins see all.

create policy "Applicants view own applications"
  on public.applications for select
  using (user_id = auth.uid() or public.is_admin());

create policy "Applicants can submit applications"
  on public.applications for insert
  with check (user_id = auth.uid());

create policy "Admins can update applications"
  on public.applications for update
  using (public.is_admin());

-- ─── APPLICATION MODULES ──────────────────────────────────────────────────────
create policy "View own application modules"
  on public.application_modules for select
  using (
    exists (
      select 1 from public.applications a
      where a.id = application_id and (a.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "Insert own application modules"
  on public.application_modules for insert
  with check (
    exists (
      select 1 from public.applications a
      where a.id = application_id and a.user_id = auth.uid()
    )
  );

-- ─── REPORT MODULES ───────────────────────────────────────────────────────────
create policy "View own report modules"
  on public.report_modules for select
  using (
    exists (
      select 1 from public.applications a
      where a.id = application_id and (a.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "Insert own report modules"
  on public.report_modules for insert
  with check (
    exists (
      select 1 from public.applications a
      where a.id = application_id and a.user_id = auth.uid()
    )
  );

-- ─── TUTORS ───────────────────────────────────────────────────────────────────
-- Tutors can read their own record. Admins can read and write all.

create policy "Tutors view own record"
  on public.tutors for select
  using (user_id = auth.uid() or public.is_admin());

create policy "Admins manage tutors"
  on public.tutors for all
  using (public.is_admin());

-- ─── TUTOR MODULES ────────────────────────────────────────────────────────────
create policy "Tutors view own modules"
  on public.tutor_modules for select
  using (
    exists (
      select 1 from public.tutors t
      where t.id = tutor_id and (t.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "Admins manage tutor modules"
  on public.tutor_modules for all
  using (public.is_admin());

-- ─── SESSIONS ─────────────────────────────────────────────────────────────────
-- Tutors can view and create sessions for themselves. Admins can do everything.

create policy "Tutors view own sessions"
  on public.sessions for select
  using (
    exists (
      select 1 from public.tutors t
      where t.id = tutor_id and (t.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "Tutors log own sessions"
  on public.sessions for insert
  with check (
    exists (
      select 1 from public.tutors t
      where t.id = tutor_id and t.user_id = auth.uid()
    )
  );

create policy "Admins manage all sessions"
  on public.sessions for all
  using (public.is_admin());

-- ─── ATTENDANCE DOCUMENTS ─────────────────────────────────────────────────────
create policy "Tutors view own docs"
  on public.attendance_docs for select
  using (
    exists (
      select 1 from public.tutors t
      where t.id = tutor_id and (t.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "Tutors upload own docs"
  on public.attendance_docs for insert
  with check (
    exists (
      select 1 from public.tutors t
      where t.id = tutor_id and t.user_id = auth.uid()
    )
  );

create policy "Admins manage all docs"
  on public.attendance_docs for all
  using (public.is_admin());

-- ─── SYSTEM SETTINGS ──────────────────────────────────────────────────────────
create policy "Anyone can read settings"
  on public.system_settings for select
  using (true);

create policy "Only admins can change settings"
  on public.system_settings for all
  using (public.is_admin());

-- ─── RESPONSE TEMPLATES ───────────────────────────────────────────────────────
create policy "Anyone can read response templates"
  on public.response_templates for select
  using (true);

create policy "Only admins can manage templates"
  on public.response_templates for all
  using (public.is_admin());
