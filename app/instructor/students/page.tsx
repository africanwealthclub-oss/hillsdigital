'use client';

import Link from 'next/link';
import { useStore } from '../../../lib/store';
import { courseById, coursePercent } from '../../../lib/data';

const INSTRUCTOR_ID = 'ins-1';

export default function InstructorStudents() {
  const [data] = useStore();
  const myCourseIds = new Set(data.courses.filter((c) => c.instructorId === INSTRUCTOR_ID).map((c) => c.id));
  const myStudents = data.students.filter((s) => s.enrolled.some((id) => myCourseIds.has(id)));

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, margin: '0 0 4px' }}>My Students</h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 8px' }}>
        Only students enrolled in your courses are shown here.
      </p>
      <p className="note" style={{ margin: '0 0 20px' }}>
        Instructors see progress only — student contact and payment details are hidden by design.
      </p>

      {myStudents.length === 0 && <div className="empty">No students enrolled in your courses yet.</div>}

      {myStudents.length > 0 && (
        <div className="panel">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Enrolled course(s)</th>
                  <th>Progress</th>
                </tr>
              </thead>
              <tbody>
                {myStudents.map((s) => {
                  const myEnrolled = s.enrolled.filter((id) => myCourseIds.has(id));
                  return (
                    <tr key={s.id}>
                      <td>{s.name}</td>
                      <td>{s.studentId}</td>
                      <td>
                        {myEnrolled.map((id) => {
                          const course = courseById(data, id);
                          return (
                            <div key={id}>
                              <Link
                                href={`/instructor/courses/${id}`}
                                style={{ fontWeight: 600, color: 'var(--navy)' }}
                              >
                                {course?.title ?? id}
                              </Link>{' '}
                              — {course ? coursePercent(s, course) : 0}%
                            </div>
                          );
                        })}
                      </td>
                      <td>
                        {myEnrolled.map((id) => {
                          const course = courseById(data, id);
                          const pct = course ? coursePercent(s, course) : 0;
                          return (
                            <div key={id} className="progress-row" style={{ marginBottom: 6 }}>
                              <span className="progress" style={{ minWidth: 70 }}>
                                <i style={{ width: `${pct}%` }} />
                              </span>
                              {pct}%
                            </div>
                          );
                        })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
