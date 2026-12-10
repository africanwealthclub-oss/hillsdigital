'use client';

import { formatGHS } from '../../lib/data';
import { useStore } from '../../lib/store';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';

export default function BookstorePage() {
  const [data] = useStore();

  return (
    <>
      <div className="demo-banner">
        Demo preview — the courses, instructors and books shown are <b>samples</b>. Hills&apos; real content replaces them at kickoff.
      </div>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <p className="eyebrow">Bookstore</p>
          <h1>Study guides and books</h1>
          <p>
            Recommended reading to go with your courses. The books below are samples — Hills&apos; real bookstore
            listings replace them at kickoff, and new titles are managed in the admin dashboard.
          </p>
        </section>

        <section className="section">
          {data.books.length === 0 ? (
            <div className="empty">No books listed yet. Check back soon.</div>
          ) : (
            <div className="book-grid">
              {data.books.map((b) => (
                <article className="book-card" key={b.id}>
                  <div className="book-cover" style={{ background: b.coverColor }}>
                    <b>{b.title}</b>
                    <small>{b.author}</small>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
                    <h3>{b.title}</h3>
                    <p style={{ color: 'var(--muted)', fontSize: 12, margin: '0 0 10px' }}>by {b.author}</p>
                    <p>{b.description}</p>
                    <div className="card-price">{formatGHS(b.price)}</div>
                    <a href={b.purchaseLink} className="btn btn-navy btn-sm" style={{ marginTop: 12, alignSelf: 'flex-start' }}>
                      Buy
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
          <p className="note" style={{ marginTop: 28 }}>
            Admin-managed: the books in this store are added and edited by Hills staff in the admin dashboard.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
