'use client';

import Link from 'next/link';
import { useStore } from '../../../lib/store';
import { courseById, coursePercent, courseProgress, courseTotalLessons, instructorById } from '../../../lib/data';

export default function StudentCourses() {
  const [data] = useStore();
  const student = data.students.find((s) => s.id === 'st-1');

  if (!student) return <div className="empty">Student record not found.</div>;

  const enrolledCourses = student.enrolled
    .map((id) => courseById(data, id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, margin: '0 0 4px' }}>My Courses</h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 20px' }}>
        Your enrolled courses, with progress. Open a course to continue its weekly lessons.
      </p>

      {enrolledCourses.length === 0 && (
        <div className="empty">
          You are not enrolled in any course yet. <Link href="/courses">Browse courses</Link> to enrol.
        </div>
      )}

      <div className="card-grid">
        {enrolledCourses.map((course) => {
          const pct = coursePercent(student, course);
          const done = courseProgress(student, course.id).completedLessons.length;
          const total = courseTotalLessons(course);
          const instructor = instructorById(data, course.instructorId);
          return (
            <article key={course.id} className="card">
              <div className="card-body">
                <span className="tag">{course.category} · {course.level}</span>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="card-meta">
                  <span>
                    Instructor: <b>{instructor?.name ?? '—'}</b>
                  </span>
                  <span>{course.duration}</span>
                </div>
                <div className="progress-row">
                  <div className="progress">
                    <i style={{ width: `${pct}%` }} />
                  </div>
                  <span>{pct}%</span>
                </div>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: 12 }}>
                  {done} of {total} lessons completed
                </p>
                <Link href={`/student/courses/${course.id}`} className="btn btn-gold btn-sm">
                  Continue →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
