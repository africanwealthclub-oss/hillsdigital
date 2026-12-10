# Hills Digital Institute — Demo

Working preview of the Hills Digital Institute e-learning platform, built to
help close the deal while the client reviews quotation NOS-HDI-2026-001.

**Live demo:** https://hillsdigital-dave-da3c.vercel.app

## What it shows

- **Public website:** Home, About, Course Catalogue, Instructor Profiles,
  Enrolment (demo checkout with MTN Mobile Money, Telecel Cash, AT Money,
  Visa/Mastercard), Bookstore, Contact, Certificate verification (`/verify`).
- **Student dashboard** (`/student`): My Courses, weekly modules with
  sequential unlock, Mark as Completed, assignments and quizzes, grades and
  feedback visible only after marking, announcements, certificates, support.
- **Instructor portal** (`/instructor`): own courses only, student progress
  (name + student ID only — no contact or payment details), marking with
  grades and feedback, recommend for certificate.
- **Admin dashboard** (`/admin`): students, instructors + permissions,
  courses, enrolments, payments, marking, announcements + email templates,
  bookstore, certificates (manual prep, admin approval, 3 signatures, unique
  IDs), reports.

## Honesty

Hills gave us no real course list, instructor details, book listings, prices
or student names. Everything in the demo is SAMPLE content that Hills replaces
with their real content at kickoff. No invented statistics, testimonials or
locations. No Nosyra prices anywhere.

## Tech

- Next.js 15 App Router, plain CSS (no Tailwind), fonts via CSS @import.
- Logo embedded as a base64 data URI in `lib/logo.ts` (text-only push route).
- Demo logins are client-side only and pre-filled; state persists in
  localStorage (same browser). Real auth replaces this in production.
- Sign-in details: see `SIGNIN.md` (not committed to the repo).
- Manual Vercel deploy — this project does not auto-deploy on GitHub push.
