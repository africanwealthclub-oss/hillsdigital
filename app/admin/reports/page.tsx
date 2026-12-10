'use client';

import { courseById, coursePercent, formatGHS } from '../../../lib/data';
import { useStore } from '../../../lib/store';

export default function AdminReportsPage() {
  const [data] = useStore();

  // Enrolments per course — derived from the store, including courses with none.
  const enrolmentsPerCourse = data.courses.map((course) => ({
    course,
    count: data.enrolments.filter((e) => e.courseId === course.id).length,
  }));

  // Payments by method — count and total per payment method.
  const paymentsByMethod = Object.entries(
    data.payments.reduce<Record<string, { count: number; total: number }>>((acc, p) => {
      const entry = acc[p.method] ?? { count: 0, total: 0 };
      entry.count += 1;
      entry.total += p.amount;
      acc[p.method] = entry;
      return acc;
    }, {}),
  ).sort((a, b) => b[1].total - a[1].total);

  // Student progress summary — per student, courses enrolled and average % complete.
  const studentProgress = data.students.map((student) => {
    const courses = student.enrolled
      .map((courseId) => courseById(data, courseId))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
    const average =
      courses.length === 0
        ? 0
        : Math.round(courses.reduce((sum, c) => sum + coursePercent(student, c), 0) / courses.length);
    return { student, courses, average };
  });

  // Certificates by status.
  const certStatuses: { status: string; count: number }[] = [
    { status: 'Draft', count: data.certificates.filter((c) => c.status === 'Draft').length },
    { status: 'Pending approval', count: data.certificates.filter((c) => c.status === 'Pending approval').length },
    { status: 'Issued', count: data.certificates.filter((c) => c.status === 'Issued').length },
  ];

  return (
    <div>
      <div className="panel">
        <h2>Reports</h2>
        <p>All figures below are computed from the demo store — no invented numbers.</p>
      </div>

      <div className="two-col">
        <div className="panel">
          <h2>Enrolments per course</h2>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Course</th>
                  <th className="num">Enrolments</th>
                </tr>
              </thead>
              <tbody>
                {enrolmentsPerCourse.map(({ course, count }) => (
                  <tr key={course.id}>
                    <td>{course.title}</td>
                    <td className="num">{count}</td>
                  </tr>
                ))}
                <tr>
                  <td style={{ fontWeight: 700 }}>Total</td>
                  <td className="num">{data.enrolments.length}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel">
          <h2>Payments by method</h2>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Method</th>
                  <th className="num">Payments</th>
                  <th className="num">Total</th>
                </tr>
              </thead>
              <tbody>
                {paymentsByMethod.map(([method, { count, total }]) => (
                  <tr key={method}>
                    <td>{method}</td>
                    <td className="num">{count}</td>
                    <td className="num">{formatGHS(total)}</td>
                  </tr>
                ))}
                <tr>
                  <td style={{ fontWeight: 700 }}>Total</td>
                  <td className="num">{data.payments.length}</td>
                  <td className="num">
                    {formatGHS(data.payments.reduce((sum, p) => sum + p.amount, 0))}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="panel">
        <h2>Student progress summary</h2>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Student</th>
                <th>Courses</th>
                <th>Average complete</th>
              </tr>
            </thead>
            <tbody>
              {studentProgress.map(({ student, courses, average }) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>
                    {courses.length === 0 ? '—' : `${courses.length} — ${courses.map((c) => c.title).join(', ')}`}
                  </td>
                  <td>
                    <span className="progress-row">
                      <span className="progress">
                        <i style={{ width: `${average}%` }} />
                      </span>
                      {average}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <h2>Certificates by status</h2>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Status</th>
                <th className="num">Count</th>
              </tr>
            </thead>
            <tbody>
              {certStatuses.map(({ status, count }) => (
                <tr key={status}>
                  <td>{status}</td>
                  <td className="num">{count}</td>
                </tr>
              ))}
              <tr>
                <td style={{ fontWeight: 700 }}>Total</td>
                <td className="num">{data.certificates.length}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
