// Client-side certificate verification form. Receives an optional initial
// certificate ID (from /verify?cert=...) from the server page — this
// component never calls useSearchParams, so it prerenders on the server.
'use client';

import { useEffect, useState } from 'react';
import { useStore } from '../lib/store';

type Result =
  | { kind: 'idle' }
  | { kind: 'found'; certId: string; studentName: string; courseTitle: string; instructorName: string; issuedDate: string }
  | { kind: 'pending'; certId: string; studentName: string; courseTitle: string }
  | { kind: 'not-found'; certId: string };

function lookup(data: ReturnType<typeof useStore>[0], certId: string): Result {
  const cert = data.certificates.find((c) => c.certId.toUpperCase() === certId);
  if (!cert) return { kind: 'not-found', certId };
  if (cert.status === 'Issued') {
    return { kind: 'found', certId: cert.certId, studentName: cert.studentName, courseTitle: cert.courseTitle, instructorName: cert.instructorName, issuedDate: cert.issuedDate ?? '—' };
  }
  return { kind: 'pending', certId: cert.certId, studentName: cert.studentName, courseTitle: cert.courseTitle };
}

export default function VerifyForm({ initialCert = '' }: { initialCert?: string }) {
  const [data] = useStore();
  const [input, setInput] = useState(initialCert);
  // Initialise from the seed store so deep links render the result on the
  // server too; the effect below re-syncs once localStorage has loaded.
  const [result, setResult] = useState<Result>(() =>
    initialCert ? lookup(data, initialCert.trim().toUpperCase()) : { kind: 'idle' },
  );

  useEffect(() => {
    if (initialCert) setResult(lookup(data, initialCert.trim().toUpperCase()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCert, data.certificates]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const certId = input.trim().toUpperCase();
    if (!certId) return;
    setResult(lookup(data, certId));
  }

  return (
    <>
      <form className="form-card" onSubmit={handleSubmit}>
        <label>
          <span>Certificate ID</span>
          <input
            type="text"
            required
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. HDI-CERT-2026-0001"
          />
        </label>
        <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
          Verify certificate
        </button>
        <p style={{ margin: '12px 0 0', textAlign: 'center', color: 'var(--muted)', fontSize: 12 }}>
          Try the sample certificate: <strong>HDI-CERT-2026-0001</strong>
        </p>
      </form>

      <div style={{ maxWidth: 640, margin: '24px auto 0' }}>
        {result.kind === 'found' ? (
          <div className="cert-card">
            <p className="cert-id" style={{ margin: '0 0 8px' }}>✓ Certificate verified</p>
            <h3>{result.studentName}</h3>
            <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 4px' }}>{result.courseTitle}</p>
            <p style={{ color: 'var(--muted)', fontSize: 13, margin: 0 }}>
              Issued {result.issuedDate} · Instructor: {result.instructorName}
            </p>
            <p className="cert-id" style={{ marginTop: 14 }}>{result.certId}</p>
          </div>
        ) : null}

        {result.kind === 'pending' ? (
          <div className="form-success" style={{ background: '#FBF3DC', borderColor: '#EAD9AE' }}>
            <strong>Certificate not yet issued</strong>
            <p>
              Certificate <strong>{result.certId}</strong> for {result.studentName} ({result.courseTitle}) exists
              in our records, but it has not been issued yet. It is still awaiting approval.
            </p>
          </div>
        ) : null}

        {result.kind === 'not-found' ? (
          <div className="empty">
            <strong>No certificate found</strong>
            <p style={{ margin: '8px 0 0' }}>
              We have no record of certificate ID <strong>{result.certId}</strong>. Check the ID and try again, or
              contact Hills Digital Institute if you believe this is an error.
            </p>
          </div>
        ) : null}
      </div>
    </>
  );
}
