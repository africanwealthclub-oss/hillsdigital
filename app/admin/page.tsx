'use client';

import Link from 'next/link';
import { courseById, formatGHS } from '../../lib/data';
import { useStore } from '../../lib/store';

export default function AdminOverviewPage() {
  const [data] = useStore();

  const totalStudents = data.students.length;
  const activeEnrolments = data.enrolments.filter((e) => e.status === 'Confirmed').length;
  const verifiedTotal = data.payments
    .filter((p) => p.status === 'Verified')
    .reduce((sum, p) => sum + p.amount, 0);
  const awaitingMarking = data.submissions.filter((s) => !s.marked).length;
  const certsNeedingApproval = data.certificates.filter((c) => c.status === 'Pending approval').length;

  const recentEnrolments = [...data.enrolments]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);
  const recentEnquiries = [...data.enquiries]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div>
      <div className="kpis">
        <div className="kpi">
          <b>{totalStudents}</b>
          <span>Total students</span>
        </div>
        <div className="kpi">
          <b>{activeEnrolments}</b>
          <span>Active enrolments</span>
        </div>
        <div className="kpi">
          <b>{formatGHS(verifiedTotal)}</b>
          <span>Verified payments total</span>
        </div>
        <div className="kpi">
          <b>{awaitingMarking}</b>
          <span>Submissions awaiting marking</span>
        </div>
      </div>

      {certsNeedingApproval > 0 && (
        <div className="panel">
          <h2>Certificates needing approval</h2>
          <p>
            {certsNeedingApproval} certificate{certsNeedingApproval === 1 ? '' : 's'}{' '}
            {certsNeedingApproval === 1 ? 'is' : 'are'} waiting for admin approval.{' '}
            <Link href="/admin/certificates">Review certificates →</Link>
          </p>
        </div>
      )}

      <div className="panel">
        <div className="panel-head">
          <h2>Recent enrolments</h2>
          <Link href="/admin/enrolments" className="btn btn-outline btn-sm">
            View all
          </Link>
        </div>
        {recentEnrolments.length === 0 ? (
          <p className="empty">No enrolments yet.</p>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Method</th>
                  <th className="num">Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentEnrolments.map((e) => (
                  <tr key={e.id}>
                    <td>{e.studentName}</td>
                    <td>{courseById(data, e.courseId)?.title ?? '—'}</td>
                    <td>{e.method}</td>
                    <td className="num">{formatGHS(e.amount)}</td>
                    <td>
                      <span className={e.status === 'Confirmed' ? 'pill pill-green' : 'pill pill-amber'}>
                        {e.status}
                      </span>
                    </td>
                    <td>{e.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="panel">
        <div className="panel-head">
          <h2>Recent enquiries</h2>
          <Link href="/admin/enrolments" className="btn btn-outline btn-sm">
            View enrolments
          </Link>
        </div>
        {recentEnquiries.length === 0 ? (
          <p className="empty">No enquiries yet.</p>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentEnquiries.map((enq) => (
                  <tr key={enq.id}>
                    <td>{enq.name}</td>
                    <td>{enq.email}</td>
                    <td>{enq.message}</td>
                    <td>{enq.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
