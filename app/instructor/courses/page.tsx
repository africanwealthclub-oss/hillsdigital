'use client';

import Link from 'next/link';
import { useStore } from '../../../lib/store';
import { coursePercent } from '../../../lib/data';

const INSTRUCTOR_ID = 'ins-1';

export default function InstructorCourses() {
  const [data] = useStore();
  const myCourses = data.courses.filter((c) => c.instructorId === INSTRUCTOR_ID);

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, margin: '0 0 4px' }}>My Courses</h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 20px' }}>
        Only the courses you teach are shown here.
      </p>

      {myCourses.length === 0 && <div className="empty">You are not assigned to any courses yet.</div>}

      <div className="card-grid">
        {myCourses.map((course) => {
          const students = data.students.filter((s) => s.enrolled.includes(course.id));
          const avg =
            students.length > 0
              ? Math.round(students.reduce((n, s) => n + coursePercent(s, course), 0) / students.length)
              : 0;
          const awaiting = data.submissions.filter((s) => s.courseId === course.id && !s.marked).length;
          return (
            <article key={course.id} className="card">
              <div className="card-body">
                <span className="tag">{course.category} · {course.level}</span>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="card-meta">
                  <span>
                    <b>{students.length}</b> student{students.length === 1 ? '' : 's'}
                  </span>
                  <span>{course.duration}</span>
                  <span>
                    <b>{awaiting}</b> awaiting marking
                  </span>
                </div>
                <div className="progress-row">
                  <div className="progress">
                    <i style={{ width: `${avg}%` }} />
                  </div>
                  <span>{avg}% avg</span>
                </div>
                <Link href={`/instructor/courses/${course.id}`} className="btn btn-gold btn-sm">
                  Open course →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
