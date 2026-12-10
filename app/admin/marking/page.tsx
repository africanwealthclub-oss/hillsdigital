'use client';

import { useState, type FormEvent } from 'react';
import { courseById, type Submission } from '../../../lib/data';
import { useStore } from '../../../lib/store';

const PER_PAGE = 8;

export default function AdminMarkingPage() {
  const [data, update] = useStore();
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [grade, setGrade] = useState('');
  const [feedback, setFeedback] = useState('');
  const [saved, setSaved] = useState(false);

  const sorted = [...data.submissions].sort(
    (a, b) => Number(a.marked) - Number(b.marked) || b.submittedAt.localeCompare(a.submittedAt),
  );
  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = sorted.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);
  const selected = data.submissions.find((s) => s.id === selectedId) ?? null;

  function weekTitle(sub: Submission): string {
    const course = courseById(data, sub.courseId);
    return course?.modules.find((w) => w.id === sub.weekId)?.title ?? sub.weekId;
  }

  function select(sub: Submission) {
    setSelectedId(sub.id);
    setGrade(sub.grade !== undefined ? String(sub.grade) : '');
    setFeedback(sub.feedback ?? '');
    setSaved(false);
  }

  function submitMark(e: FormEvent) {
    e.preventDefault();
    if (!selected) return;
    const value = Number(grade);
    if (Number.isNaN(value) || value < 0 || value > 100) return;
    update({
      ...data,
      submissions: data.submissions.map((s) =>
        s.id === selected.id ? { ...s, grade: value, feedback: feedback.trim(), marked: true } : s,
      ),
    });
    setSaved(true);
  }

  return (
    <div>
      <div className="panel">
        <h2>Marking</h2>
        <p>
          {data.submissions.filter((s) => !s.marked).length} submission(s) awaiting marking. Unmarked work is listed
          first. Select a submission to mark it.
        </p>
        {pageItems.length === 0 ? (
          <p className="empty">No submissions yet.</p>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Week</th>
                  <th>Title</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th className="num">Grade</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((s) => (
                  <tr key={s.id}>
                    <td>{s.studentName}</td>
                    <td>{courseById(data, s.courseId)?.title ?? '—'}</td>
                    <td>{weekTitle(s)}</td>
                    <td>{s.title}</td>
                    <td>{s.submittedAt}</td>
                    <td>
                      <span className={s.marked ? 'pill pill-green' : 'pill pill-amber'}>
                        {s.marked ? 'Marked' : 'Awaiting marking'}
                      </span>
                    </td>
                    <td className="num">{s.marked && s.grade !== undefined ? `${s.grade}/100` : '—'}</td>
                    <td>
                      <button className="btn btn-outline btn-sm" type="button" onClick={() => select(s)}>
                        {s.marked ? 'Edit mark' : 'Mark'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {totalPages > 1 && (
          <div className="pager">
            <button disabled={safePage === 1} onClick={() => setPage(safePage - 1)}>
              ← Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button key={n} disabled={n === safePage} onClick={() => setPage(n)}>
                {n}
              </button>
            ))}
            <button disabled={safePage === totalPages} onClick={() => setPage(safePage + 1)}>
              Next →
            </button>
            <span>
              Page {safePage} of {totalPages}
            </span>
          </div>
        )}
      </div>

      {selected && (
        <div className="panel">
          <h2>
            Mark: {selected.title} — {selected.studentName}
          </h2>
          <p>
            {courseById(data, selected.courseId)?.title ?? ''} · {weekTitle(selected)} · Submitted{' '}
            {selected.submittedAt}
          </p>
          <p style={{ fontSize: 13, lineHeight: 1.8 }}>{selected.text}</p>
          <form className="admin-form" onSubmit={submitMark}>
            <label>
              <span>Grade (0–100)</span>
              <input
                type="number"
                min="0"
                max="100"
                step="1"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                required
              />
            </label>
            <label>
              <span>Feedback for the student</span>
              <textarea rows={4} value={feedback} onChange={(e) => setFeedback(e.target.value)} required />
            </label>
            <button className="btn btn-gold" type="submit">
              Save mark
            </button>
            <button className="btn btn-outline" type="button" onClick={() => setSelectedId(null)}>
              Close
            </button>
            {saved && (
              <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--ok)', fontWeight: 600 }}>
                Saved — the student can now see this grade and feedback.
              </span>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
