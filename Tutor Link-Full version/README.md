# TutorLink — Rosebank International University College

TutorLink is a tutor management system built for Rosebank International University College. It manages the entire peer tutoring programme from start to finish — a student applies to become a tutor, an admin reviews and approves them, and the tutor then logs sessions, uploads attendance registers, and tracks what they've earned. Everything that currently lives in emails, spreadsheets, and physical paperwork gets replaced by one system that everyone can actually use.

There are three separate portals — one for students applying, one for approved tutors, and one for admin staff.

---

## What You Need Before You Start

Just two things:

- **Node.js** (version 18 or higher) — this is what runs the project on your computer. Download it free at [nodejs.org](https://nodejs.org). If you're not sure whether you have it, open a terminal and type `node -v`. If you see a version number, you're good.
- **A code editor** — VS Code works perfectly. Download it at [code.visualstudio.com](https://code.visualstudio.com) if you don't have it already.

That's it. No database setup needed to run the demo — it all runs on built-in demo data out of the box.

---

## What's in This Repo

```
tutorlink/
├── src/                        ← All the React source code lives here
│   ├── components/             ← Reusable UI pieces (buttons, cards, modals, etc.)
│   │   ├── applicant/          ← Components for the student application flow
│   │   ├── admin/              ← Components for the admin portal
│   │   └── tutor/              ← Components for the tutor portal
│   ├── context/                ← Shared state (who's logged in, all the data)
│   ├── data/                   ← Demo data and module list
│   ├── hooks/                  ← Reusable React hooks
│   ├── lib/                    ← Supabase client and auth service (stubs for now)
│   ├── pages/                  ← The four main pages (Landing, Applicant, Admin, Tutor)
│   ├── App.jsx                 ← Router and app shell
│   ├── theme.js                ← All colours and fonts in one place
│   └── utils.js                ← Shared helper functions
├── database/                   ← Everything you need to set up the real database
│   ├── schema.sql              ← Creates all the tables
│   ├── rls-policies.sql        ← Security rules
│   ├── seed.sql                ← Starting data (settings, response templates)
│   ├── storage-buckets.sql     ← File storage setup
│   └── DATABASE-INSTRUCTIONS.md ← Step-by-step Supabase setup guide
├── IMG/                        ← Rosebank logo
├── index.html                  ← App entry point
├── package.json                ← Project dependencies
├── vite.config.js              ← Build tool config
├── .env.example                ← Template for your Supabase keys (when you're ready)
├── PHASES.md                   ← Full build tracker — every file and what it does
└── README.md                   ← This file
```

> The original demo files (`tutorlink.jsx` and `run.html`) are still in the root — they're kept as an archive of where this project started.

---

## How to Get It Running

### Step 1 — Get the project onto your computer

Go to the GitHub repo page and look for the green **Code** button near the top right. Click it and you'll see a URL — copy that.

Then open a terminal (Command Prompt, PowerShell, or the terminal inside VS Code) and type:

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
```

Replace the URL with the one you just copied. Press Enter and it'll download everything.

**Don't have git?** That's fine — on the same GitHub page, click **Code → Download ZIP**, unzip the folder somewhere on your computer, and carry on from Step 2.

---

### Step 2 — Open the project in VS Code

Open VS Code, go to **File → Open Folder**, and select the `tutorlink-demo` folder you just downloaded or unzipped.

---

### Step 3 — Open the terminal inside VS Code

Go to **Terminal → New Terminal** at the top of VS Code. A terminal panel will open at the bottom of the screen.

---

### Step 4 — Install the dependencies

In the terminal, type this and press Enter:

```bash
npm install
```

This downloads all the packages the project needs. It only takes about 30 seconds. You'll see some text scrolling — that's normal. Wait until it stops and gives you back a prompt.

---

### Step 5 — Start the project

Type this and press Enter:

```bash
npm run dev
```

You'll see something like:

```
VITE ready in 300ms
➜  Local:   http://localhost:5173/
```

---

### Step 6 — Open it in your browser

Open any browser and go to:

```
http://localhost:5173
```

That's it — the app is running. You should see the TutorLink landing page with three portal cards.

---

### To stop the project

Go back to the terminal and press **Ctrl + C**. That shuts down the dev server.

---

## Demo Credentials

The app runs on demo data — no real database needed. Use these to log in and try each portal.

### Admin Portal
| Field | Value |
|---|---|
| Email | `admin@rosebank.ac.za` |
| Password | `admin123` |

### Tutor Portal
| Name | Student Number | Email | Password |
|---|---|---|---|
| Refiloe Matsau   | ST10312234 | `refiloe.matsau@tutor.rosebank.ac.za` | `refiloe123` |
| Sipho Ndlovu     | ST10289761 | `sipho.n@tutor.rosebank.ac.za`         | `sipho123`   |

### Applicant Portal
| Name | Student Number | Email | Password |
|---|---|---|---|
| Dylan Lluigi Di-Caprio Gorrah | ST10398445 | `dylan.gorrah@student.rosebank.ac.za` | `dylan123`   |
| Achuma Welemtsha              | ST10312345 | `achuma.w@student.rosebank.ac.za`     | `achuma123`  |
| Sipho Ndlovu                  | ST10289761 | `sipho.n@student.rosebank.ac.za`      | `sipho123`   |
| Thandeka Mokoena              | ST10401872 | *(no existing account — register new)*| —            |

> Thandeka has an application in the system that the admin can review, but she doesn't have a login yet — you can register a new account for her through the Apply to Tutor portal to try the registration flow.

There's also an **Auto-fill Demo** button on the login screens for the Admin and Tutor portals so you don't have to type anything.

---

## What Each Portal Does

### Student applying to become a tutor
1. Click **Apply to Tutor** on the landing page
2. Register with your student details or sign in if you already have an account
3. **Step 1** — Upload your Academic Statement of Results
4. **Step 2** — Select the modules you want to tutor (you need 75% or higher)
5. **Step 3** — Review everything and submit
6. After submitting, your Status tab shows exactly where your application is: Submitted → Academic Verification → Background Check → Final Decision

### Admin reviewing applications
- Dashboard shows pending applications, active tutors, sessions run, and outstanding pay at a glance
- Click into any application to see the full academic record — marks are colour-coded and automatically flagged as Eligible or Ineligible against the 75% threshold
- Run a background check, then pick a response message and approve or reject
- Approved applicants automatically become tutors in the system

### Admin managing tutors
- View all active tutors, their modules, session counts, and how much they're owed
- Click into a tutor to see their full session history and attendance documents
- Add sessions directly to a tutor's record (new in this version)
- Confirm individual sessions and mark a tutor as paid once payment is processed (new)

### Tutor day-to-day
- Dashboard shows assigned modules, total sessions, and current earnings
- Log sessions yourself from the Sessions tab — pick the date, module, and number of students (new)
- Upload signed attendance registers from the Attendance tab
- Pay & Earnings tab shows a full breakdown of confirmed sessions with a CSV export (new)

---

## Database Setup

The app works completely without a database using the built-in demo data. When you're ready to connect a real backend:

1. Create a free project at [supabase.com](https://supabase.com)
2. Follow the step-by-step guide in [`database/DATABASE-INSTRUCTIONS.md`](database/DATABASE-INSTRUCTIONS.md) — it walks you through every click
3. Copy your project URL and anon key into a `.env` file (use `.env.example` as your template)
4. Uncomment the three lines in `src/lib/supabase.js` to activate the client

Every function in the service layer already has a comment showing exactly what the Supabase call looks like — so connecting the database is mostly just swapping out the demo data returns for real queries.

---

## Tech Stack

- **React 18** — all UI built with functional components and hooks
- **React Router 6** — URL routing with protected routes per role (admin, tutor, applicant)
- **Vite** — fast dev server and build tool
- **Supabase** — database, auth, and file storage when connected
- **Google Fonts** — Cormorant Garamond (headings) and DM Sans (body text)
- **Inline CSS** — all styling done in JavaScript with design tokens from `src/theme.js`

---

## Build Tracker

See [`PHASES.md`](PHASES.md) for the full breakdown of every phase, every file, and what each one does.
