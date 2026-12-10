'use client';

import Link from 'next/link';
import { HERO_IMAGE } from '../lib/data';
import { useStore } from '../lib/store';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import CourseCard from '../components/CourseCard';

const DEMO_BANNER = (
  <div className="demo-banner">
    Demo preview — the courses, instructors and books shown are <b>samples</b>. Hills&apos; real content replaces them at kickoff.
  </div>
);

const STEPS = [
  {
    n: 'Step 01',
    title: 'Choose your course',
    text: 'Browse the catalogue and pick the course that fits your goal. Every course shows its duration, level, price and instructor up front.',
  },
  {
    n: 'Step 02',
    title: 'Enrol and pay',
    text: 'Fill in the enrolment form and pay with MTN Mobile Money, Telecel Cash, AT Money or a Visa or Mastercard.',
  },
  {
    n: 'Step 03',
    title: 'Learn week by week',
    text: 'Work through weekly modules with your instructor, submit assignments, take quizzes and earn a verifiable certificate.',
  },
];

const WHY = [
  {
    title: 'Practical by design',
    text: 'Every course is built around doing real work — projects, examples and assignments you can use straight away.',
  },
  {
    title: 'Real instructors',
    text: 'Learn from instructors who teach and mark your work each week, not from pre-recorded videos alone.',
  },
  {
    title: 'Weekly structure',
    text: 'Clear weekly modules keep you moving: lessons, an assignment or quiz, then the next step.',
  },
  {
    title: 'Verifiable certificates',
    text: 'Certificates are approved by an instructor and admin, and anyone can check them with the certificate ID.',
  },
];

export default function HomePage() {
  const [data] = useStore();
  const featured = data.courses.filter((c) => c.published).slice(0, 3);

  return (
    <>
      {DEMO_BANNER}
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="hero-img" style={{ backgroundImage: `url(${HERO_IMAGE})` }} />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="hero-eyebrow">Hills Digital Institute · Accra, Ghana</p>
            <h1>{data.site.heroTitle}</h1>
            <p className="hero-copy">{data.site.heroCopy}</p>
            <div className="hero-actions">
              <Link href="/courses" className="btn btn-gold">
                Browse courses
              </Link>
              <Link href="/enrol" className="btn btn-ghost">
                Enrol now
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our programmes</p>
              <h2>Courses that teach you to do the work</h2>
            </div>
            <p>Short, practical courses in marketing, technology, design and business — taught in weekly modules with marked assignments.</p>
          </div>
          <div className="card-grid">
            {featured.map((c) => (
              <CourseCard key={c.id} course={c} data={data} />
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <Link href="/courses" className="btn btn-outline">
              View all courses
            </Link>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <div>
              <p className="eyebrow">Getting started</p>
              <h2>How enrolment works</h2>
            </div>
          </div>
          <div className="steps">
            {STEPS.map((s) => (
              <div className="step" key={s.n}>
                <span className="step-num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="why-band">
          <div className="section">
            <div className="section-head">
              <div>
                <p className="eyebrow">Why Hills</p>
                <h2>Built for working learners</h2>
              </div>
              <p style={{ color: 'rgba(255,255,255,.72)' }}>
                Practical learning, professional growth, greater opportunities — the approach behind every course at Hills Digital Institute.
              </p>
            </div>
            <div className="why-grid">
              {WHY.map((w) => (
                <div className="why-item" key={w.title}>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <p className="note">
            Sample content note: the courses, instructors and books on this site are samples shown to preview how the
            platform will look. Hills Digital Institute&apos;s real courses, instructors and prices will replace them at kickoff.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
