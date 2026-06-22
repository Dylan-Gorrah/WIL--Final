# TutorLink — Rosebank International University College
### A plain-English walkthrough of the system, who it serves, and why the campus needs it

---

## What is TutorLink?

TutorLink is a Tutor Management System built specifically for Rosebank International University College. In simple terms, it's the digital home for the campus peer-tutoring programme — from the moment a student decides to apply, all the way through to an approved tutor getting paid for their sessions.

Right now, without a system like this, that whole process lives in a messy mix of emails, spreadsheets, physical paperwork, and manual mark-checking. TutorLink pulls it all into one place.

---

## The Problem It Solves

Peer tutoring is genuinely valuable for a campus. Students who excelled in a module help others who are struggling — it's cheaper than hiring external tutors, builds community, and gives the tutors themselves real teaching experience that looks great on a CV.

But running a tutoring programme without proper tooling is a headache for everyone involved:

- **For students who want to apply** — there's no clear process. Do you email someone? Fill in a paper form? Who checks if you actually got the marks? It's unclear, slow, and discouraging.
- **For the admin team** — applications come in from everywhere. Someone has to manually pull up each student's results, check the marks, do a background check, figure out what email to send back, track who's been approved, and then somehow keep tabs on sessions and payment. That's an enormous amount of admin overhead.
- **For active tutors** — they often have no visibility into their own sessions, how much they're owed, or what paperwork they need to submit. Things fall through the cracks.

The result? Good students don't apply because the process is opaque. Unqualified applications slip through because manual checking is error-prone. Tutors don't get paid on time because nobody tracked the sessions properly.

TutorLink fixes all of that.

---

## Why It's a Good Idea

A well-run peer tutoring programme is a competitive advantage for a campus. It means students get more support, pass rates go up, and the campus can offer that as a genuine selling point. But it only works if the programme is actually manageable.

Without a system to run it, programmes like this quietly collapse under their own weight — the admin becomes too much, quality control slips, and tutors lose trust in the process. A system like TutorLink is what takes a good idea and makes it sustainable.

It also creates a proper record. Every application, every decision, every session, every attendance register — it's all there. That's important for audits, for disputes, and for understanding how the programme is performing over time.

---

## The Stack

TutorLink is built as a web application — students, admins, and tutors all access it through a browser with no installation required.

- **React 18** — drives the entire UI with fast, reactive updates across all three portals
- **Google Fonts (Cormorant Garamond + DM Sans)** — clean, professional typography that fits the Rosebank brand
- **Supabase** — handles the backend: database, authentication, and file storage all in one. All applications, sessions, attendance documents, and user accounts are stored and served securely through Supabase's hosted infrastructure
- **Role-based authentication** — students, admins, and tutors each log in to their own dedicated portal with appropriate access, managed through Supabase Auth

---

## The Three Flows

### 1. The Student — Applying to Become a Tutor

*[Show the TutorLink landing page — point out the three portal cards: Apply to Tutor, Tutor Portal, and Admin Portal]*

A student who did well in their modules and wants to tutor opens the **Apply to Tutor** portal. The process is three clear steps.

*[Click "Apply to Tutor" and show the login screen — point out the student email and password fields]*

After logging in, the student lands on the application form. The process is broken into three steps shown clearly at the top so they always know where they are.

**Step 1 — Upload Results**

*[Show the upload screen with the drag-and-drop PDF area]*

The student uploads their official Academic Statement of Results. Once uploaded, the system confirms receipt and the student can move on.

**Step 2 — Choose Modules**

*[Show the module selection screen — point out the 75% requirement notice and the amber warning banner about automatic verification]*

The student selects which modules they want to tutor. The system is upfront: you need **75% or higher** to be eligible. There's a clear warning that marks will be automatically verified against the uploaded document — so there's no guessing and no dishonest applications.

*[Select a few modules and show how they highlight when chosen]*

**Step 3 — Confirm and Submit**

*[Show the confirmation screen with the applicant details, selected modules, and uploaded document listed]*

Before submitting, the student sees a full summary of their application. Once they hit submit, the application is in.

*[Click submit and show the status page that appears]*

After submitting, the student lands on their **Status** page. They can see exactly where their application is in the process — submitted, under academic verification, background check, and final decision. No more emailing to ask what's happening.

*[Point out the progress tracker steps on the status card]*

---

### 2. The Admin — Reviewing and Deciding

*[Log out of the student portal and return to the landing page — click "Admin Portal" and log in]*

The admin gets a proper dashboard, not just an inbox full of emails.

*[Show the admin dashboard — point to the four stat cards at the top: Pending applications, Active Tutors, Sessions run, and Outstanding pay]*

At a glance the admin can see everything that needs attention. Pending applications are front and centre.

**Reviewing an Application**

*[Click through to the Applications page — show the full list with the Eligible/Ineligible flags already calculated on each row]*

Every application is listed with an automatic eligibility flag already calculated. The system has already checked whether each applicant hits the 75% threshold for the modules they applied for — the admin doesn't have to do that manually.

*[Click into one of the applications to open the detail view]*

The detail view shows everything: the applicant's info, their full academic record with colour-coded mark bars for every module, and which modules they specifically applied for highlighted with a pass or fail indicator.

*[Point to the mark bars — show green for pass, red for fail, and the APPLIED tag on the relevant modules]*

**Approving an Application**

*[Scroll to the Decision Panel on the right side]*

The decision panel summarises the academic flag and background check status. When everything checks out, the admin selects a response message and approves.

*[Show the predefined response templates — click "Congratulations — Approved" to select it, then click Approve]*

The application is approved instantly and the student's status page updates with the message.

**Rejecting an Application**

*[Go back to the applications list and open an application where the student doesn't meet the 75% threshold — point out the Ineligible flag]*

When a student doesn't meet the requirements, the admin selects the appropriate response template — for example "Does Not Meet Standards" — and rejects the application.

*[Select "Does Not Meet Standards" from the predefined responses and click Reject — show how the status on the application updates to Rejected]*

The student gets a clear, professional message explaining the outcome. No ambiguity, no awkward emails to write from scratch.

**Managing Active Tutors**

*[Navigate to the Tutors section from the sidebar]*

The Tutors view shows every active tutor — their modules, how many sessions they've run, how many attendance documents they've submitted, and exactly how much they're owed.

*[Click into a tutor's profile — show the session log and the pay summary card]*

Clicking into a tutor shows their full session history, their uploaded attendance documents, and a pay summary. The admin can mark them paid and export records from here.

**Settings**

*[Navigate to Settings from the sidebar]*

Settings lets the admin configure the rate per session and manage the predefined response templates used across the system.

*[Show the session rate field and the list of response templates]*

---

### 3. The Tutor — Running Sessions and Getting Paid

*[Log out and log back in through the Tutor Portal — show the login screen]*

Once approved, the tutor gets their own portal focused entirely on what they need day to day.

*[Show the tutor dashboard — point to the three stat cards: Sessions, Confirmed, and Earned]*

**Dashboard**

A quick overview of everything: total sessions logged, how many are confirmed, and current earnings. Pending sessions that still need confirmation are shown separately so nothing gets missed.

*[Point to the pending sessions list and the recent confirmed sessions]*

**Sessions**

*[Navigate to the Sessions tab from the sidebar]*

A full log of every tutoring session — date, module, how many students attended, and whether it's confirmed or still pending. Clear and easy to read.

*[Scroll through the session list — point out the Confirmed and Pending badges]*

**Attendance**

*[Navigate to the Attendance tab]*

This is how sessions get officially verified. After each session the tutor selects the module and uploads the signed attendance register as a PDF.

*[Show the upload panel — select a module from the dropdown and point to the upload area]*

*[Click Upload and show the success confirmation and the document appearing in the list on the right]*

Those uploaded registers are what the admin uses to confirm sessions and release payment. No register, no pay — and the tutor can see exactly what they've submitted.

**Pay & Earnings**

*[Navigate to the Pay & Earnings tab]*

A full breakdown of every confirmed session: the date, module, rate per session, and the amount. Total earnings are shown clearly at the top.

*[Point to the total earnings figure and the session breakdown table — then show the summary card on the right with pending and projected amounts]*

The tutor knows exactly what they've earned, what's pending, and what they can expect. No chasing the admin, no surprises at the end of the month.

---

## Conclusion

Campuses that run peer tutoring programmes without proper tooling are fighting an uphill battle. The workload falls on a small admin team, quality control suffers, good students give up on applying, and tutors feel undervalued because the process is disorganised.

TutorLink brings the whole thing under control — applications are trackable and verifiable, decisions are fast and documented, tutors know what's expected of them, and the admin has a clear picture of the programme at any given moment.

It's not a complicated system. It doesn't need to be. It solves a real, concrete problem that exists right now on the campus, and it does it in a way that's easy for every type of user to understand and use from day one.

The question isn't really "should we have this?" — it's "how much longer do we manage without it?"

---

## Summary

TutorLink is a web application that manages the entire lifecycle of Rosebank's peer tutoring programme across three dedicated portals. Students apply in three steps — upload results, choose modules, submit. Admins review applications with automatic mark verification, approve or reject with built-in response templates, and track active tutors and pay. Tutors log sessions, upload attendance registers, and see exactly what they've earned. It replaces a fragmented, manual process with something structured, transparent, and actually sustainable.
