'use client';

import Link from 'next/link';
import { useStore } from '../../../lib/store';

export default function StudentCertificates() {
  const [data] = useStore();
  const mine = data.certificates.filter((c) => c.studentId === 'st-1');

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, margin: '0 0 4px' }}>Certificates</h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 20px' }}>
        Certificates for courses you complete. A certificate is issued only after your instructor recommends you and
        the institute approves it.
      </p>

      {mine.length === 0 && (
        <div className="empty">
          No certificates yet. Complete a course, pass its assignments, and your instructor will recommend you for a
          certificate.
        </div>
      )}

      {mine.map((cert) => (
        <div key={cert.id} style={{ marginBottom: 20 }}>
          {cert.status === 'Issued' ? (
            <div className="cert-card">
              <p className="eyebrow" style={{ marginBottom: 6 }}>Certificate of Completion</p>
              <h3>{cert.courseTitle}</h3>
              <p style={{ margin: '0 0 4px' }}>Awarded to {cert.studentName}</p>
              <p className="cert-id">{cert.certId}</p>
              <p style={{ color: 'var(--muted)', fontSize: 12, margin: '8px 0 0' }}>
                Instructor: {cert.instructorName}
                {cert.issuedDate ? ` · Issued ${cert.issuedDate}` : ''}
              </p>
              <div className="sig-row">
                <span className="sig">
                  <b>{cert.instructorName}</b> Instructor
                </span>
                <span className="sig">
                  <b>Hills Digital Institute</b> Director
                </span>
                <span className="sig">
                  <b>Registrar</b> Registrar
                </span>
              </div>
              <p style={{ margin: '18px 0 0' }}>
                <Link href={`/verify?cert=${cert.certId}`} className="btn btn-gold btn-sm">
                  Verify certificate
                </Link>
              </p>
            </div>
          ) : (
            <div className="panel" style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
                <div>
                  <h2 style={{ margin: 0 }}>{cert.courseTitle}</h2>
                  <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: 12 }}>
                    {cert.certId} · Instructor: {cert.instructorName}
                  </p>
                </div>
                <span className={`pill ${cert.status === 'Pending approval' ? 'pill-amber' : 'pill-navy'}`}>
                  {cert.status}
                </span>
              </div>
              <p style={{ margin: '12px 0 0', fontSize: 13, color: 'var(--muted)' }}>
                {cert.status === 'Draft'
                  ? 'Your instructor has recommended you for this certificate. It is being prepared for approval.'
                  : 'Your certificate is waiting for institute approval. It will appear here once issued.'}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
