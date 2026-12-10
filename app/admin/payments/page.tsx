'use client';

import { useState } from 'react';
import { courseById, formatGHS } from '../../../lib/data';
import { useStore } from '../../../lib/store';

const PER_PAGE = 8;

export default function AdminPaymentsPage() {
  const [data] = useStore();
  const [page, setPage] = useState(1);

  const verifiedTotal = data.payments
    .filter((p) => p.status === 'Verified')
    .reduce((sum, p) => sum + p.amount, 0);
  const pendingTotal = data.payments
    .filter((p) => p.status === 'Pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const sorted = [...data.payments].sort((a, b) => b.date.localeCompare(a.date));
  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = sorted.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <div>
      <div className="kpis">
        <div className="kpi">
          <b>{formatGHS(verifiedTotal)}</b>
          <span>Verified total</span>
        </div>
        <div className="kpi">
          <b>{formatGHS(pendingTotal)}</b>
          <span>Pending total</span>
        </div>
        <div className="kpi">
          <b>{formatGHS(verifiedTotal + pendingTotal)}</b>
          <span>All payments total</span>
        </div>
        <div className="kpi">
          <b>{data.payments.length}</b>
          <span>Payments recorded</span>
        </div>
      </div>

      <div className="panel">
        <h2>Payments</h2>
        <p>Payments recorded for the demo (sample data). Verify Mobile Money and card payments against the provider before confirming enrolments.</p>
        {pageItems.length === 0 ? (
          <p className="empty">No payments yet.</p>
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
                {pageItems.map((p) => (
                  <tr key={p.id}>
                    <td>{p.studentName}</td>
                    <td>{courseById(data, p.courseId)?.title ?? '—'}</td>
                    <td>{p.method}</td>
                    <td className="num">{formatGHS(p.amount)}</td>
                    <td>
                      <span className={p.status === 'Verified' ? 'pill pill-green' : 'pill pill-amber'}>
                        {p.status}
                      </span>
                    </td>
                    <td>{p.date}</td>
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
    </div>
  );
}
