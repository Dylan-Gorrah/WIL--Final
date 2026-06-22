
## MARKING!!!- plain Demo: just download/clone and run in vs-code open in live-server for basic demo flow and demonstration.
## Full Verion: -"*TutorLink_Full_version!!!*📁" - Note!!: more complicated setup suppabase api ect, but all is well documentted with own reame.

+
+

# TutorLink — Rosebank College Tutor Management System

A React-based web application for managing tutor applications, academic verification, session tracking, and pay management at Rosebank International University College.
## How To Run, 
- CLone repo 
- open in vs code 
-Run The RUN file in Live server

## What It Is

TutorLink is a centralized platform that connects students who want to become tutors with college administrators who review and approve them. It automates academic eligibility checks, tracks tutoring sessions, manages attendance documents, and calculates tutor pay.

## Who It's For

- **Students / Applicants** — Students who want to apply to become tutors for modules they have excelled in (75%+ required).
- **Tutors** — Approved tutors who manage their sessions, upload attendance registers, and track earnings.
- **Administrators** — Staff who review applications, verify academic records, manage active tutors, set session rates, and send approval/rejection responses.

## File Structure

```
tutorlink-demo/
├── tutorlink.jsx                           # Main application — all React components, demo data, and logic
├── IMG/
│   └── Rosebank+International+University.webp  # College logo / branding asset
├── .vscode/                                # VS Code workspace settings
└── README.md                               # This file
```

## User Flow

### 1. Landing Page
- User arrives at the TutorLink landing page showing three portal options:
  - **Student Application** — For students applying to become tutors
  - **Tutor Portal** — For approved tutors
  - **Admin Portal** — For college administrators

### 2. Student Application Flow
1. **Sign In / Register** — Students log in with their student email or create a new account.
2. **Step 1: Upload Report Card** — Upload their official Academic Statement of Results (PDF).
3. **Step 2: Select Modules** — Choose which modules they want to tutor (must have achieved 75% or above).
4. **Step 3: Confirm & Submit** — Review details and submit the application.
5. **Track Status** — View application progress: Submitted → Academic Verification → Background Check → Final Decision. Admins can send response messages directly.

### 3. Admin Flow
1. **Dashboard** — Overview stats: pending applications, active tutors, confirmed sessions, and pay outstanding.
2. **Applications** — Review all applications with filtering. Click into any application to:
   - View student info and applied modules
   - See academic record with automatic mark verification (green/red flag for eligibility)
   - Run and mark background checks
   - Approve or reject with predefined or custom response messages
3. **Tutors** — View active tutors, their modules, sessions, attendance documents, and pay owed. Drill into individual tutor profiles.
4. **Settings** — Adjust the session pay rate (ZAR per session) and view predefined response templates.

### 4. Tutor Flow
1. **Dashboard** — Welcome screen showing assigned modules and key stats (total sessions, confirmed sessions, earnings).
2. **Sessions** — Full list of past and upcoming tutoring sessions with confirmation status.
3. **Attendance** — Upload signed attendance registers (PDFs) per module. View uploaded documents.
4. **Pay & Earnings** — Breakdown of confirmed sessions with per-session rates, total earnings, pending pay, and projected totals.

## Demo Credentials

| Portal      | Email                                  | Password     |
|-------------|----------------------------------------|--------------|
| Applicant   | `dylan.gorrah@student.rosebank.ac.za`  | `dylan123`   |
| Tutor       | `refiloe.matsau@tutor.rosebank.ac.za`| `refiloe123` |
| Admin       | `admin@rosebank.ac.za`                 | `admin123`   |

## Tech Stack

- **React** (functional components + hooks)
- **Inline CSS** (no external stylesheets — all styling is done via JavaScript objects)
- **Google Fonts** — Cormorant Garamond (headings) & DM Sans (body)
- Pure client-side demo with in-memory data
