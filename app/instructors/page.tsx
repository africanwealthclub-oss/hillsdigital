'use client';

import { useStore } from '../../lib/store';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';

export default function InstructorsPage() {
  const [data] = useStore();

  return (
    <>
      <div className="demo-banner">
        Demo preview — the courses, instructors and books shown are <b>samples</b>. Hills&apos; real content replaces them at kickoff.
      </div>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <p className="eyebrow">Our instructors</p>
          <h1>Learn from people who do the work</h1>
          <p>
            Hills instructors teach and mark your work each week. The profiles below are samples — Hills&apos; real
            instructors replace them at kickoff.
          </p>
        </section>

        <section className="section">
          <div className="instructor-grid">
            {data.instructors.map((ins) => (
              <article className="instructor-card" key={ins.id}>
                <div className="avatar" style={{ background: ins.color }}>
                  {ins.initials}
                </div>
                <h3>{ins.name}</h3>
                <p className="role">{ins.role}</p>
                <p>{ins.bio}</p>
                <div className="chips">
                  {ins.expertise.map((e) => (
                    <span className="chip" key={e}>
                      {e}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="note" style={{ marginTop: 28 }}>
            Sample profiles: the instructor names, roles and bios shown here are samples for the demo. Hills&apos; real
            instructor profiles will be added at kickoff.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
