'use client';

import { useState } from 'react';
import { courseById, formatGHS } from '../../../lib/data';
import { useStore } from '../../../lib/store';

const PER_PAGE = 8;

export default function AdminEnrolmentsPage() {
  const [data] = useStore();
  const [page, setPage] = useState(1);

  const sorted = [...data.enrolments].sort((a, b) => b.date.localeCompare(a.date));
  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = sorted.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <div className="panel">
      <h2>Enrolments</h2>
      <p>{data.enrolments.length} enrolments (sample data for the demo).</p>
      {pageItems.length === 0 ? (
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
              {pageItems.map((e) => (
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
  );
}
