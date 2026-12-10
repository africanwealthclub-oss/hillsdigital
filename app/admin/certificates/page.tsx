'use client';

import { useState, type FormEvent } from 'react';
import { courseById, instructorById, type Certificate } from '../../../lib/data';
import { useStore } from '../../../lib/store';

const PER_PAGE = 8;

function nextCertId(existing: string[]): string {
  let max = 0;
  for (const id of existing) {
    const n = parseInt(id.slice(-4), 10);
    if (!Number.isNaN(n) && n > max) max = n;
  }
  return `HDI-CERT-2026-${String(max + 1).padStart(4, '0')}`;
}

function statusPill(status: Certificate['status']): string {
  if (status === 'Issued') return 'pill pill-green';
  if (status === 'Pending approval') return 'pill pill-amber';
  return 'pill pill-navy';
}

export default function AdminCertificatesPage() {
  const [data, update] = useStore();
  const [page, setPage] = useState(1);
  const [studentId, setStudentId] = useState('');
  const [courseId, setCourseId] = useState('');
  const [viewId, setViewId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const sorted = [...data.certificates].sort((a, b) => b.certId.localeCompare(a.certId));
  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = sorted.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);
  const viewed = data.certificates.find((c) => c.id === viewId) ?? null;

  function prepareCertificate(e: FormEvent) {
    e.preventDefault();
    const student = data.students.find((s) => s.id === studentId);
    const course = courseById(data, courseId);
    if (!student || !course) return;
    const cert: Certificate = {
      id: `cert-${Date.now()}`,
      certId: nextCertId(data.certificates.map((c) => c.certId)),
      studentId: student.id,
      studentName: student.name,
      courseId: course.id,
      courseTitle: course.title,
      instructorName: instructorById(data, course.instructorId)?.name ?? '—',
      status: 'Draft',
    };
    update({ ...data, certificates: [...data.certificates, cert] });
    setStudentId('');
    setCourseId('');
    setSaved(true);
  }

  function setStatus(cert: Certificate, status: Certificate['status']) {
    const issuedDate = status === 'Issued' ? new Date().toISOString().slice(0, 10) : cert.issuedDate;
    update({
      ...data,
      certificates: data.certificates.map((c) =>
        c.id === cert.id ? { ...c, status, issuedDate } : c,
      ),
    });
  }

  return (
    <div>
      <div className="panel">
        <h2>Certificates</h2>
        <p>
          Certificates are prepared manually and approved by the admin. Each issued certificate carries a unique ID
          and three signatures — Founder, Co-founder and Instructor — and can be verified online at /verify.
        </p>
        {pageItems.length === 0 ? (
          <p className="empty">No certificates yet.</p>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Certificate ID</th>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Status</th>
                  <th>Issued</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((c) => (
                  <tr key={c.id}>
                    <td>{c.certId}</td>
                    <td>{c.studentName}</td>
                    <td>{c.courseTitle}</td>
                    <td>
                      <span className={statusPill(c.status)}>{c.status}</span>
                    </td>
                    <td>{c.issuedDate ?? '—'}</td>
                    <td>
                      {c.status === 'Draft' && (
                        <button
                          className="btn btn-outline btn-sm"
                          type="button"
                          onClick={() => setStatus(c, 'Pending approval')}
                        >
                          Submit for approval
                        </button>
                      )}{' '}
                      {c.status === 'Pending approval' && (
                        <button className="btn btn-gold btn-sm" type="button" onClick={() => setStatus(c, 'Issued')}>
                          Approve &amp; issue
                        </button>
                      )}{' '}
                      {c.status === 'Issued' && (
                        <button className="btn btn-outline btn-sm" type="button" onClick={() => setViewId(c.id)}>
                          View
                        </button>
                      )}
                    </td>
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

      <div className="panel">
        <h2>Prepare a certificate</h2>
        <p>Creates a Draft certificate with the next unique ID. Submit it for approval when it is ready.</p>
        <form className="admin-form" onSubmit={prepareCertificate}>
          <label>
            <span>Student</span>
            <select value={studentId} onChange={(e) => setStudentId(e.target.value)} required>
              <option value="">Select a student</option>
              {data.students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.studentId})
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Course</span>
            <select value={courseId} onChange={(e) => setCourseId(e.target.value)} required>
              <option value="">Select a course</option>
              {data.courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
          <button className="btn btn-gold" type="submit">
            Prepare certificate
          </button>
          {saved && (
            <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--ok)', fontWeight: 600 }}>
              Draft prepared.
            </span>
          )}
        </form>
      </div>

      {viewed && (
        <div className="panel">
          <div className="panel-head">
            <h2>Issued certificate</h2>
            <button className="btn btn-outline btn-sm" type="button" onClick={() => setViewId(null)}>
              Close
            </button>
          </div>
          <div className="cert-card">
            <p className="eyebrow">Hills Digital Institute</p>
            <h3>Certificate of Completion</h3>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>This certifies that</p>
            <p style={{ fontSize: 20, fontWeight: 700 }}>{viewed.studentName}</p>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>
              has successfully completed the course
            </p>
            <p style={{ fontSize: 16, fontWeight: 700 }}>{viewed.courseTitle}</p>
            <p className="cert-id">{viewed.certId}</p>
            {viewed.issuedDate && <p style={{ fontSize: 12, color: 'var(--muted)' }}>Issued {viewed.issuedDate}</p>}
            <div className="sig-row">
              <div className="sig">
                <b>Founder</b>
                Founder
              </div>
              <div className="sig">
                <b>Co-founder</b>
                Co-founder
              </div>
              <div className="sig">
                <b>{viewed.instructorName}</b>
                Instructor
              </div>
            </div>
          </div>
          <p style={{ marginTop: 12, fontSize: 12 }}>
            Verify this certificate at{' '}
            <a href={`/verify?cert=${viewed.certId}`} style={{ color: 'var(--navy)', fontWeight: 700 }}>
              /verify?cert={viewed.certId}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
