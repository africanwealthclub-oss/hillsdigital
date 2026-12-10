'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useStore } from '../../lib/store';
import { courseById, coursePercent, courseProgress, courseTotalLessons } from '../../lib/data';

const WELCOMED_KEY = 'hdi-student-welcomed';

export default function StudentOverview() {
  const [data] = useStore();
  const [welcomed, setWelcomed] = useState(false);
  const student = data.students.find((s) => s.id === 'st-1');

  useEffect(() => {
    if (window.localStorage.getItem(WELCOMED_KEY) === '1') {
      setWelcomed(true);
    } else {
      window.localStorage.setItem(WELCOMED_KEY, '1');
    }
  }, []);

  if (!student) return <div className="empty">Student record not found.</div>;

  const enrolledCourses = student.enrolled
    .map((id) => courseById(data, id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const lessonsCompleted = student.progress.reduce((n, p) => n + p.completedLessons.length, 0);
  const mySubmissions = data.submissions.filter((s) => s.studentId === 'st-1');
  const myCertificates = data.certificates.filter((c) => c.studentId === 'st-1');

  // Continue Learning: the last lesson the student completed, across enrolled courses.
  const lastProgress = [...student.progress].reverse().find((p) => p.lastLessonId);
  const lastCourse = lastProgress ? courseById(data, lastProgress.courseId) : undefined;
  const lastLesson = lastCourse?.modules.flatMap((w) => w.lessons).find((l) => l.id === lastProgress?.lastLessonId);
  const nextLesson = lastCourse
    ? lastCourse.modules
        .flatMap((w) => w.lessons)
        .find((l) => !courseProgress(student, lastCourse.id).completedLessons.includes(l.id))
    : undefined;

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, margin: '0 0 4px' }}>
        {welcomed ? 'Welcome back, Ama Serwaa!' : 'Welcome to Hills Digital Institute!'}
      </h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 20px' }}>
        Student ID: {student.studentId} · Keep learning — your next lesson is waiting.
      </p>

      <div className="kpis">
        <div className="kpi">
          <b>{enrolledCourses.length}</b>
          <span>My courses</span>
        </div>
        <div className="kpi">
          <b>{lessonsCompleted}</b>
          <span>Lessons completed</span>
        </div>
        <div className="kpi">
          <b>{mySubmissions.length}</b>
          <span>Assignments submitted</span>
        </div>
        <div className="kpi">
          <b>{myCertificates.length}</b>
          <span>Certificates</span>
        </div>
      </div>

      {lastCourse && lastLesson && (
        <div className="panel">
          <h2>Continue Learning</h2>
          <p>
            Last lesson: <b>{lastLesson.title}</b> — {lastCourse.title}
          </p>
          <p>
            {nextLesson ? (
              <>
                Up next: <b>{nextLesson.title}</b> ({nextLesson.duration})
              </>
            ) : (
              'You have completed every lesson in this course — well done.'
            )}
          </p>
          <Link href={`/student/courses/${lastCourse.id}`} className="btn btn-gold btn-sm">
            Continue {lastCourse.title}
          </Link>
        </div>
      )}

      <div className="panel">
        <div className="panel-head">
          <h2>My progress</h2>
          <Link href="/student/courses" className="btn btn-outline btn-sm">
            View my courses
          </Link>
        </div>
        {enrolledCourses.length === 0 && <div className="empty">You are not enrolled in any course yet.</div>}
        {enrolledCourses.map((course) => {
          const pct = coursePercent(student, course);
          const done = courseProgress(student, course.id).completedLessons.length;
          const total = courseTotalLessons(course);
          return (
            <div key={course.id} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 6 }}>
                <Link href={`/student/courses/${course.id}`} style={{ fontWeight: 700 }}>
                  {course.title}
                </Link>
                <span style={{ fontSize: 12, color: 'var(--muted)', whiteSpace: 'nowrap' }}>
                  {done} of {total} lessons · {pct}%
                </span>
              </div>
              <div className="progress">
                <i style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="panel">
        <div className="panel-head">
          <h2>Latest announcements</h2>
          <Link href="/student/announcements" className="btn btn-outline btn-sm">
            View all
          </Link>
        </div>
        {data.announcements.slice(0, 3).map((a) => (
          <div key={a.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
            <b>{a.title}</b>{' '}
            <span style={{ color: 'var(--muted)', fontSize: 12 }}>· {a.date}</span>
            <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: 13 }}>{a.body}</p>
          </div>
        ))}
        {data.announcements.length === 0 && <div className="empty">No announcements yet.</div>}
      </div>
    </div>
  );
}
