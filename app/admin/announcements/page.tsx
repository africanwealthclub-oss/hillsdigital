'use client';

import { useState, type FormEvent } from 'react';
import type { Announcement } from '../../../lib/data';
import { useStore } from '../../../lib/store';

// Email templates the platform sends automatically. These are template
// wordings shown for the demo — the institute confirms the final text at
// kickoff. No emails are actually sent by this demo.
const EMAIL_TEMPLATES: { name: string; sample: string }[] = [
  {
    name: 'Enrolment confirmation',
    sample: 'Your enrolment in [course] is confirmed. Your first week is now open in your dashboard.',
  },
  {
    name: 'Welcome message',
    sample: 'Welcome to Hills Digital Institute — here is how your course works and where to start.',
  },
  {
    name: 'Payment confirmation',
    sample: 'We received your payment of GH₵[amount] for [course]. Thank you — your enrolment is confirmed.',
  },
  {
    name: 'Assignment submitted',
    sample: 'Your assignment for Week [n] has been received and is with your instructor for marking.',
  },
  {
    name: 'Feedback & grades ready',
    sample: 'Your marked assignment and feedback are ready — sign in to your dashboard to see them.',
  },
  {
    name: 'New week unlocked',
    sample: 'Week [n] of [course] is now open — your new lessons are ready.',
  },
  {
    name: 'Certificate issued',
    sample: 'Your certificate for [course] has been issued. You can verify it at /verify.',
  },
];

export default function AdminAnnouncementsPage() {
  const [data, update] = useStore();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [audience, setAudience] = useState<Announcement['audience']>('Everyone');
  const [saved, setSaved] = useState(false);

  const sorted = [...data.announcements].sort((a, b) => b.date.localeCompare(a.date));

  function addAnnouncement(e: FormEvent) {
    e.preventDefault();
    const item: Announcement = {
      id: `an-${Date.now()}`,
      title: title.trim(),
      body: body.trim(),
      date: new Date().toISOString().slice(0, 10),
      audience,
    };
    update({ ...data, announcements: [item, ...data.announcements] });
    setTitle('');
    setBody('');
    setAudience('Everyone');
    setSaved(true);
  }

  return (
    <div>
      <div className="panel">
        <h2>Announcements</h2>
        <p>{data.announcements.length} announcements posted (sample data for the demo).</p>
        {sorted.length === 0 ? (
          <p className="empty">No announcements yet.</p>
        ) : (
          sorted.map((a) => (
            <div key={a.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <h3 style={{ margin: '0 0 4px', fontSize: 15 }}>{a.title}</h3>
              <p style={{ margin: '0 0 6px', fontSize: 13, lineHeight: 1.7 }}>{a.body}</p>
              <span className="pill pill-navy">{a.audience}</span>{' '}
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>{a.date}</span>
            </div>
          ))
        )}
      </div>

      <div className="panel">
        <h2>Add announcement</h2>
        <form className="admin-form" onSubmit={addAnnouncement}>
          <label>
            <span>Title</span>
            <input value={title} onChange={(e) => setTitle(e.target.value)} required />
          </label>
          <label>
            <span>Message</span>
            <textarea rows={4} value={body} onChange={(e) => setBody(e.target.value)} required />
          </label>
          <label>
            <span>Audience</span>
            <select value={audience} onChange={(e) => setAudience(e.target.value as Announcement['audience'])}>
              <option>Everyone</option>
              <option>All students</option>
              <option>Instructors</option>
            </select>
          </label>
          <button className="btn btn-gold" type="submit">
            Post announcement
          </button>
          {saved && <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--ok)', fontWeight: 600 }}>Saved.</span>}
        </form>
      </div>

      <div className="panel">
        <h2>Automated emails</h2>
        <p>
          Templates — the platform sends these emails automatically when the matching event happens. The wording
          below is sample text for the demo; the institute confirms the final wording at kickoff.
        </p>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Template</th>
                <th>Sample line</th>
              </tr>
            </thead>
            <tbody>
              {EMAIL_TEMPLATES.map((t) => (
                <tr key={t.name}>
                  <td style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{t.name}</td>
                  <td>{t.sample}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
