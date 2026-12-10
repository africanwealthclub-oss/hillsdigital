'use client';

import Link from 'next/link';
import { ABOUT_IMAGE } from '../../lib/data';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';

export default function AboutPage() {
  return (
    <>
      <div className="demo-banner">
        Demo preview — the courses, instructors and books shown are <b>samples</b>. Hills&apos; real content replaces them at kickoff.
      </div>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <p className="eyebrow">About Hills Digital Institute</p>
          <h1>Practical learning for real careers</h1>
          <p>
            Hills Digital Institute is a digital education institute in Accra, Ghana. We teach practical, career-focused
            digital skills — marketing, web development, design, data and business — in weekly modules, with real
            instructors and certificates you can verify.
          </p>
        </section>

        <section className="section">
          <div className="split">
            <div className="split-img">
              <img src={ABOUT_IMAGE} alt="Students learning in a classroom" />
            </div>
            <div>
              <p className="eyebrow">What we do</p>
              <h2>Learn by doing, week by week</h2>
              <p>
                Our courses are short and practical. Each one runs over weekly modules: lessons you work through, an
                assignment or quiz to apply what you learned, and feedback from your instructor. When you complete a
                course, your instructor recommends you for a certificate — and every certificate can be checked on this
                site with its certificate ID.
              </p>
              <ul className="check-list">
                <li>Weekly modules with lessons, assignments and quizzes</li>
                <li>Instructors who mark your work and give feedback</li>
                <li>Certificates that employers can verify online</li>
                <li>Payment by MTN Mobile Money, Telecel Cash, AT Money or card</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="steps">
            <div className="step">
              <span className="step-num">Mission</span>
              <h3>Practical learning, real skills</h3>
              <p>
                To give learners in Ghana practical digital skills they can use immediately — in work, in business, and
                in the next step of their careers.
              </p>
            </div>
            <div className="step">
              <span className="step-num">Vision</span>
              <h3>Greater opportunities</h3>
              <p>
                A Ghana where anyone willing to learn can gain the digital skills that open doors — to jobs, to clients,
                and to new opportunities.
              </p>
            </div>
            <div className="step">
              <span className="step-num">What we teach</span>
              <h3>Digital skills that pay</h3>
              <p>
                Digital marketing, web development, graphic design, data analysis, programming and professional
                communication — the skills employers and clients ask for.
              </p>
            </div>
          </div>
          <div style={{ marginTop: 32 }}>
            <Link href="/courses" className="btn btn-gold">
              Browse courses
            </Link>{' '}
            <Link href="/contact" className="btn btn-outline">
              Talk to us
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
