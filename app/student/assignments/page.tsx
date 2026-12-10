'use client';

import Link from 'next/link';
import { useStore } from '../../../lib/store';
import { courseById } from '../../../lib/data';

export default function StudentAssignments() {
  const [data] = useStore();
  const mine = data.submissions.filter((s) => s.studentId === 'st-1');

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, margin: '0 0 4px' }}>Assignments</h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 20px' }}>
        Everything you have submitted. Grades and feedback appear here only after your instructor has marked your
        work.
      </p>

      {mine.length === 0 && (
        <div className="empty">
          No submissions yet. Open a course and complete a week&apos;s assignment or quiz to submit your first one.
        </div>
      )}

      <div className="panel">
        {mine.map((s) => {
          const course = courseById(data, s.courseId);
          const week = course?.modules.find((w) => w.id === s.weekId);
          return (
            <div key={s.id} style={{ padding: '14px 0', borderBottom: '1px solid var(--line)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
                <b>{s.title}</b>
                <span className={`pill ${s.marked ? 'pill-green' : 'pill-amber'}`}>
                  {s.marked ? 'Marked' : 'Awaiting marking'}
                </span>
              </div>
              <p style={{ margin: '4px 0', color: 'var(--muted)', fontSize: 12 }}>
                {course?.title ?? s.courseId}
                {week ? ` · Week ${week.number}` : ''} · {s.kind === 'quiz' ? 'Quiz' : 'Assignment'} · Submitted{' '}
                {s.submittedAt}
              </p>
              {s.marked ? (
                <div>
                  <p style={{ margin: '6px 0 0', fontSize: 13 }}>
                    Grade: <b>{s.grade}%</b>
                  </p>
                  {s.feedback && (
                    <p style={{ margin: '4px 0 0', fontSize: 13 }}>Feedback: {s.feedback}</p>
                  )}
                </div>
              ) : (
                <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--muted)' }}>
                  Submitted — awaiting marking.
                </p>
              )}
              {course && (
                <Link href={`/student/courses/${course.id}`} style={{ fontSize: 12, fontWeight: 700, color: 'var(--navy)' }}>
                  Open course →
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
