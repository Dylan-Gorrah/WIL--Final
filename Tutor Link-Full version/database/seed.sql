-- TutorLink — Seed Data
-- Run this after schema.sql and rls-policies.sql.
-- This gives you a working starting point with settings and response templates.
-- You do NOT need to create users here — Supabase Auth handles that.

-- ─── SYSTEM SETTINGS ──────────────────────────────────────────────────────────
insert into public.system_settings (key, value) values
  ('rate_per_session', '150');

-- ─── RESPONSE TEMPLATES ───────────────────────────────────────────────────────
insert into public.response_templates (label, body) values
  (
    'Role Already Filled',
    'Thank you for your application. The tutor position for the selected module(s) has already been filled for this intake. We encourage you to apply again in the next cycle.'
  ),
  (
    'Does Not Meet Standards',
    'After reviewing your academic record, your application does not meet the required 75% threshold for the module(s) you selected. We encourage you to reapply once you have achieved the required academic standing.'
  ),
  (
    'Application Incomplete',
    'Your application could not be processed as required documentation appears to be incomplete. Please resubmit with a complete and verified Academic Statement of Results.'
  ),
  (
    'Congratulations — Approved',
    'Congratulations! Your application to join the Rosebank Tutoring Programme has been approved. You will receive onboarding information within 2–3 business days. Welcome to the team.'
  );
