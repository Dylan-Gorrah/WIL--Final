-- TutorLink — Storage Bucket Setup
-- Run this after seed.sql, OR set up buckets through the Supabase dashboard UI.
-- See DATABASE-INSTRUCTIONS.md for the dashboard approach (easier).

-- ─── ACADEMIC STATEMENTS ──────────────────────────────────────────────────────
-- Where applicants' uploaded PDFs go.
-- Private — only the owner and admins can access files.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'academic-statements',
  'academic-statements',
  false,
  10485760,  -- 10 MB limit
  array['application/pdf']
);

-- ─── ATTENDANCE REGISTERS ─────────────────────────────────────────────────────
-- Where tutors' uploaded attendance PDFs go.
-- Private — only the uploading tutor and admins can access files.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'attendance-registers',
  'attendance-registers',
  false,
  10485760,  -- 10 MB limit
  array['application/pdf']
);

-- ─── STORAGE POLICIES ─────────────────────────────────────────────────────────

-- Academic statements: applicants upload to their own folder, admins read all
create policy "Applicants upload own statement"
  on storage.objects for insert
  with check (
    bucket_id = 'academic-statements'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Applicants view own statement"
  on storage.objects for select
  using (
    bucket_id = 'academic-statements'
    and (
      auth.uid()::text = (storage.foldername(name))[1]
      or exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
    )
  );

-- Attendance registers: tutors upload to their own folder, admins read all
create policy "Tutors upload own registers"
  on storage.objects for insert
  with check (
    bucket_id = 'attendance-registers'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Tutors and admins view registers"
  on storage.objects for select
  using (
    bucket_id = 'attendance-registers'
    and (
      auth.uid()::text = (storage.foldername(name))[1]
      or exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
    )
  );
