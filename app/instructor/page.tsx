'use client';

import Link from 'next/link';
import { useStore } from '../../lib/store';
import { courseById, coursePercent } from '../../lib/data';

const INSTRUCTOR_ID = 'ins-1';

export default function InstructorOverview() {
  const [data] = useStore();
  const myCourses = data.courses.filter((c) => c.instructorId === INSTRUCTOR_ID);
  const myCourseIds = new Set(myCourses.map((c) => c.id));
  const myStudents = data.students.filter((s) => s.enrolled.some((id) => myCourseIds.has(id)));
  const mySubmissions = data.submissions.filter((s) => myCourseIds.has(s.courseId));
  const awaiting = mySubmissions.filter((s) => !s.marked);
  const recent = [...mySubmissions].sort((a, b) => (a.submittedAt < b.submittedAt ? 1 : -1)).slice(0, 5);

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, margin: '0 0 4px' }}>
        Welcome back, Akosua Frimpong!
      </h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 20px' }}>
        Digital Marketing Lead · Your courses, students and marking queue.
      </p>

      <div className="kpis">
        <div className="kpi">
          <b>{myCourses.length}</b>
          <span>My courses</span>
        </div>
        <div className="kpi">
          <b>{myStudents.length}</b>
          <span>My students</span>
        </div>
        <div className="kpi">
          <b>{awaiting.length}</b>
          <span>Awaiting marking</span>
        </div>
        <div className="kpi">
          <b>{mySubmissions.length}</b>
          <span>Total submissions</span>
        </div>
      </div>

      <div className="panel">
        <div className="panel-head">
          <h2>My courses</h2>
          <Link href="/instructor/courses" className="btn btn-outline btn-sm">
            View all
          </Link>
        </div>
        {myCourses.map((course) => {
          const students = data.students.filter((s) => s.enrolled.includes(course.id));
          const avg =
            students.length > 0
              ? Math.round(students.reduce((n, s) => n + coursePercent(s, course), 0) / students.length)
              : 0;
          return (
            <div key={course.id} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 6 }}>
                <Link href={`/instructor/courses/${course.id}`} style={{ fontWeight: 700 }}>
                  {course.title}
                </Link>
                <span style={{ fontSize: 12, color: 'var(--muted)', whiteSpace: 'nowrap' }}>
                  {students.length} student{students.length === 1 ? '' : 's'} · {avg}% avg progress
                </span>
              </div>
              <div className="progress">
                <i style={{ width: `${avg}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="panel">
        <div className="panel-head">
          <h2>Recent submissions</h2>
          <Link href="/instructor/marking" className="btn btn-outline btn-sm">
            Open marking queue
          </Link>
        </div>
        {recent.length === 0 && <div className="empty">No submissions yet.</div>}
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Student</th>
                <th>Submission</th>
                <th>Course</th>
                <th>Submitted</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((s) => (
                <tr key={s.id}>
                  <td>{s.studentName}</td>
                  <td>{s.title}</td>
                  <td>{courseById(data, s.courseId)?.title ?? s.courseId}</td>
                  <td>{s.submittedAt}</td>
                  <td>
                    <span className={`pill ${s.marked ? 'pill-green' : 'pill-amber'}`}>
                      {s.marked ? `Marked ${s.grade}%` : 'Awaiting marking'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
