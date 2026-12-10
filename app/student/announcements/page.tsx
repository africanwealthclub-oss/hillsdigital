'use client';

import { useStore } from '../../../lib/store';

export default function StudentAnnouncements() {
  const [data] = useStore();

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, margin: '0 0 4px' }}>Announcements</h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 20px' }}>
        News from Hills Digital Institute for students.
      </p>

      {data.announcements.length === 0 && <div className="empty">No announcements yet.</div>}

      {data.announcements.map((a) => (
        <article key={a.id} className="panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
            <h2>{a.title}</h2>
            <span className="pill pill-navy">{a.audience}</span>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 12, margin: '0 0 8px' }}>{a.date}</p>
          <p style={{ margin: 0, fontSize: 14 }}>{a.body}</p>
        </article>
      ))}
    </div>
  );
}
