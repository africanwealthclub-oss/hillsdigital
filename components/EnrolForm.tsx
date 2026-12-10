// Client-side enrolment form. Receives an optional pre-selected course ID
// (from /enrol?course=...) from the server page — this component never calls
// useSearchParams, so it prerenders on the server.
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatGHS } from '../lib/data';
import { addEnrolment, useStore } from '../lib/store';

const PAYMENT_METHODS = [
  { name: 'MTN Mobile Money', note: 'MoMo' },
  { name: 'Telecel Cash', note: 'Telecel' },
  { name: 'AT Money', note: 'AirtelTigo' },
  { name: 'Visa', note: 'Card' },
  { name: 'Mastercard', note: 'Card' },
];

type Stage = 'form' | 'verifying' | 'done';

export default function EnrolForm({ initialCourseId = '' }: { initialCourseId?: string }) {
  const [data, update] = useStore();

  const published = data.courses.filter((c) => c.published);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [courseId, setCourseId] = useState(initialCourseId);
  const [method, setMethod] = useState(PAYMENT_METHODS[0].name);
  const [stage, setStage] = useState<Stage>('form');
  const [reference, setReference] = useState('');

  // If the page was opened with ?course=<id>, honour it once the store loads.
  useEffect(() => {
    if (initialCourseId && published.some((c) => c.id === initialCourseId)) setCourseId(initialCourseId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCourseId, data.courses.length]);

  const selected = published.find((c) => c.id === courseId);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setStage('verifying');
    const ref = `HDI-ENR-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setReference(ref);
    // Demo only: simulate a short payment verification, then confirm.
    window.setTimeout(() => {
      update(
        addEnrolment(data, {
          studentName: name.trim(),
          courseId: selected.id,
          method,
          amount: selected.price,
        }),
      );
      setStage('done');
    }, 1200);
  }

  if (stage === 'done' && selected) {
    return (
      <div className="form-success">
        <strong>Enrolment confirmed</strong>
        <p>
          Thank you, {name.trim()}. You are enrolled in <strong>{selected.title}</strong>.
        </p>
        <p>
          Enrolment reference: <strong>{reference}</strong>
          <br />
          Amount: <strong>{formatGHS(selected.price)}</strong> · Payment method: {method}
          <br />
          A confirmation has been sent to {email.trim()}.
        </p>
        <p className="note" style={{ textAlign: 'left' }}>
          Demo checkout — no real money moved. This enrolment was saved to the demo store and is visible in the admin
          dashboard.
        </p>
        <div style={{ marginTop: 16, display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/courses" className="btn btn-navy btn-sm">
            Browse more courses
          </Link>
          <Link href={`/courses/${selected.id}`} className="btn btn-outline btn-sm">
            View your course
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <p className="note" style={{ marginBottom: 20 }}>
        <strong>Demo checkout — no real money moves.</strong> This form shows how enrolment and payment will work.
        Nothing is charged and no real payment is taken.
      </p>

      <label>
        <span>Full name</span>
        <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ama Serwaa" />
      </label>
      <div className="form-row">
        <label>
          <span>Email</span>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </label>
        <label>
          <span>Phone</span>
          <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+233 24 000 0000" />
        </label>
      </div>
      <label>
        <span>Course</span>
        <select required value={courseId} onChange={(e) => setCourseId(e.target.value)}>
          <option value="">Select a course…</option>
          {published.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title} — {formatGHS(c.price)}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span>Payment method</span>
      </label>
      <div className="pay-methods">
        {PAYMENT_METHODS.map((m) => (
          <button
            key={m.name}
            type="button"
            className={`pay-method${method === m.name ? ' sel' : ''}`}
            onClick={() => setMethod(m.name)}
            aria-pressed={method === m.name}
          >
            {m.name}
            <small>{m.note}</small>
          </button>
        ))}
      </div>

      {selected ? (
        <p className="note" style={{ margin: '16px 0' }}>
          Total to pay: <strong>{formatGHS(selected.price)}</strong> for {selected.title} ({selected.duration}).
        </p>
      ) : null}

      <button type="submit" className="btn btn-gold" style={{ width: '100%' }} disabled={stage === 'verifying' || !selected}>
        {stage === 'verifying' ? 'Verifying payment…' : selected ? `Pay ${formatGHS(selected.price)} and enrol` : 'Select a course to continue'}
      </button>
      {stage === 'verifying' ? (
        <p style={{ marginTop: 12, textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>
          Payment verified — confirming your enrolment…
        </p>
      ) : null}
    </form>
  );
}
