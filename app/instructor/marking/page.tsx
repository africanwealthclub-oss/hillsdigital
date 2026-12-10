'use client';

import { useState, type FormEvent } from 'react';
import { useStore } from '../../../lib/store';
import { courseById, type StoreData, type Submission } from '../../../lib/data';

const INSTRUCTOR_ID = 'ins-1';

export default function InstructorMarking() {
  const [data, update] = useStore();
  const myCourseIds = new Set(data.courses.filter((c) => c.instructorId === INSTRUCTOR_ID).map((c) => c.id));
  const mine = data.submissions
    .filter((s) => myCourseIds.has(s.courseId))
    .sort((a, b) => {
      if (a.marked !== b.marked) return a.marked ? 1 : -1;
      return a.submittedAt < b.submittedAt ? 1 : -1;
    });

  function markSubmission(submissionId: string, grade: number, feedback: string) {
    update({
      ...data,
      submissions: data.submissions.map((s) =>
        s.id === submissionId ? { ...s, grade, feedback, marked: true } : s,
      ),
    });
  }

  function recommendCertificate(sub: Submission) {
    const exists = data.certificates.some((c) => c.studentId === sub.studentId && c.courseId === sub.courseId);
    if (exists) return;
    const course = courseById(data, sub.courseId);
    const certId = `HDI-CERT-2026-${String(1000 + data.certificates.length + 1).padStart(4, '0')}`;
    update({
      ...data,
      certificates: [
        ...data.certificates,
        {
          id: `cert${Date.now()}`,
          certId,
          studentId: sub.studentId,
          studentName: sub.studentName,
          courseId: sub.courseId,
          courseTitle: course?.title ?? sub.courseId,
          instructorName: 'Akosua Frimpong',
          status: 'Draft' as const,
        },
      ],
    });
  }

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, margin: '0 0 4px' }}>Marking</h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 20px' }}>
        Submissions from your courses only, unmarked first. Mark each one with a grade (0–100) and feedback — the
        student sees the grade only after you mark it.
      </p>

      {mine.length === 0 && <div className="empty">No submissions from your courses yet.</div>}

      {mine.map((sub) => {
        const course = courseById(data, sub.courseId);
        const week = course?.modules.find((w) => w.id === sub.weekId);
        const hasCert = data.certificates.some(
          (c) => c.studentId === sub.studentId && c.courseId === sub.courseId,
        );
        return (
          <article key={sub.id} className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
              <h2 style={{ margin: 0 }}>{sub.title}</h2>
              <span className={`pill ${sub.marked ? 'pill-green' : 'pill-amber'}`}>
                {sub.marked ? `Marked ${sub.grade}%` : 'Awaiting marking'}
              </span>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: 12, margin: '6px 0 10px' }}>
              {sub.studentName} · {course?.title ?? sub.courseId}
              {week ? ` · Week ${week.number}` : ''} · {sub.kind === 'quiz' ? 'Quiz' : 'Assignment'} · Submitted{' '}
              {sub.submittedAt}
            </p>
            <p style={{ fontSize: 13, background: 'var(--bg)', borderRadius: 6, padding: 12 }}>{sub.text}</p>
            {sub.marked ? (
              <div>
                {sub.feedback && (
                  <p style={{ fontSize: 13, margin: '0 0 10px' }}>Feedback given: {sub.feedback}</p>
                )}
                {typeof sub.grade === 'number' && sub.grade >= 70 && (
                  <div>
                    {hasCert ? (
                      <span className="pill pill-gold">Recommended for certificate (Draft created)</span>
                    ) : (
                      <button
                        className="btn btn-gold btn-sm"
                        onClick={() => recommendCertificate(sub)}
                      >
                        Recommend for certificate
                      </button>
                    )}
                    <p style={{ fontSize: 12, color: 'var(--muted)', margin: '8px 0 0' }}>
                      Recommending creates a Draft certificate — the institute approves and issues it, not the
                      instructor.
                    </p>
                  </div>
                )}
                {typeof sub.grade === 'number' && sub.grade < 70 && (
                  <p style={{ fontSize: 12, color: 'var(--muted)', margin: 0 }}>
                    Grade below 70 — not eligible for a certificate recommendation.
                  </p>
                )}
              </div>
            ) : (
              <MarkingForm
                submission={sub}
                onMark={(grade, feedback) => markSubmission(sub.id, grade, feedback)}
              />
            )}
          </article>
        );
      })}
    </div>
  );
}

function MarkingForm({
  submission,
  onMark,
}: {
  submission: Submission;
  onMark: (grade: number, feedback: string) => void;
}) {
  const [grade, setGrade] = useState('');
  const [feedback, setFeedback] = useState('');

  function submit(e: FormEvent) {
    e.preventDefault();
    const n = Number(grade);
    if (Number.isNaN(n) || n < 0 || n > 100 || !feedback.trim()) return;
    onMark(n, feedback.trim());
  }

  return (
    <form onSubmit={submit} className="admin-form">
      <div className="form-row">
        <label>
          <span>Grade (0–100)</span>
          <input
            type="number"
            min={0}
            max={100}
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            placeholder="e.g. 82"
            required
          />
        </label>
      </div>
      <label>
        <span>Feedback for the student</span>
        <textarea
          rows={3}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="What went well, and what to improve next time…"
          required
        />
      </label>
      <button className="btn btn-gold btn-sm" type="submit">
        Mark {submission.kind === 'quiz' ? 'quiz' : 'assignment'}
      </button>
    </form>
  );
}
