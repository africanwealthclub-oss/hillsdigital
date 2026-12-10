'use client';

import { useStore } from '../../../lib/store';

const FAQS = [
  {
    q: 'How does enrolment work?',
    a: 'Choose a course, enrol, and pay with MTN Mobile Money, Telecel Cash, AT Money or a card. Once your enrolment is confirmed, the course appears in My Courses and you can start Week 1 straight away.',
  },
  {
    q: 'How does marking work?',
    a: 'Complete each week\u2019s lessons, then submit the assignment or quiz. Your instructor marks it and returns a grade and written feedback. Grades and feedback appear in your Assignments page only after marking — while a submission is still waiting, you will see \u201cSubmitted — awaiting marking\u201d.',
  },
  {
    q: 'How do I get a certificate?',
    a: 'Finish all four weeks of a course and pass its assignments. Your instructor then recommends you for a certificate, the institute approves it, and the issued certificate appears on your Certificates page with a verification ID.',
  },
  {
    q: 'What if a week is locked?',
    a: 'Weeks open one at a time. Finish every lesson in the current week and submit its assignment or quiz, and the next week unlocks.',
  },
];

export default function StudentSupport() {
  const [data] = useStore();
  const site = data.site;

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, margin: '0 0 4px' }}>Help &amp; Support</h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 20px' }}>
        Need help with a course, a payment or your certificate? Reach the institute through any channel below.
      </p>

      <div className="panel">
        <h2>Contact Hills Digital Institute</h2>
        <p>
          Phone: <b>{site.phone}</b>
          <br />
          Email: <b>{site.email}</b>
          <br />
          Location: <b>{site.location}</b>
        </p>
        <p style={{ marginBottom: 0 }}>
          Include your student ID (<b>HDI-2026-001</b>) in your message so the team can find your record quickly.
        </p>
      </div>

      <div className="panel">
        <h2>Frequently asked questions</h2>
        <div className="faq-list" style={{ maxWidth: 'none' }}>
          {FAQS.map((f) => (
            <div key={f.q} className="faq-item">
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="note">
        <b>Support note:</b> For marking questions, check your Assignments page first — feedback appears there once
        your instructor has marked your work. For payment or enrolment questions, contact the institute on the
        channels above.
      </div>
    </div>
  );
}
