'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { courseById, courseTotalLessons, formatGHS, instructorById } from '../../../lib/data';
import { useStore } from '../../../lib/store';
import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';

export default function CourseDetailPage() {
  const [data] = useStore();
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : '';
  const course = courseById(data, id);

  if (!course) {
    return (
      <>
        <div className="demo-banner">
          Demo preview — the courses, instructors and books shown are <b>samples</b>. Hills&apos; real content replaces them at kickoff.
        </div>
        <SiteHeader />
        <main>
          <div className="detail-wrap">
            <div className="empty">
              <strong>Course not found</strong>
              <p style={{ margin: '8px 0 16px' }}>
                We couldn&apos;t find a course with that link. It may have been removed, or the link may be wrong.
              </p>
              <Link href="/courses" className="btn btn-navy btn-sm">
                Back to all courses
              </Link>
            </div>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  const instructor = instructorById(data, course.instructorId);

  return (
    <>
      <div className="demo-banner">
        Demo preview — the courses, instructors and books shown are <b>samples</b>. Hills&apos; real content replaces them at kickoff.
      </div>
      <SiteHeader />
      <main>
        <div className="detail-wrap">
          <p className="crumbs">
            <Link href="/courses">Courses</Link> / {course.title}
          </p>
          <div className="detail-grid">
            <div className="detail-info">
              <div className="detail-img">
                <img src={course.image} alt={course.title} />
              </div>
              <div style={{ marginTop: 20 }}>
                <span className="tag">{course.category}</span>{' '}
                <span className="tag tag-navy">{course.level}</span>
              </div>
              <h1 style={{ marginTop: 14 }}>{course.title}</h1>
              <p>{course.description}</p>

              <dl className="facts">
                <div>
                  <dt>Duration</dt>
                  <dd>{course.duration}</dd>
                </div>
                <div>
                  <dt>Level</dt>
                  <dd>{course.level}</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{course.category}</dd>
                </div>
                <div>
                  <dt>Weeks</dt>
                  <dd>
                    {course.weeks} weeks · {courseTotalLessons(course)} lessons
                  </dd>
                </div>
                <div>
                  <dt>Price</dt>
                  <dd>{formatGHS(course.price)}</dd>
                </div>
                <div>
                  <dt>Instructor</dt>
                  <dd>{instructor ? instructor.name : 'To be confirmed'}</dd>
                </div>
              </dl>

              <h2 style={{ fontFamily: 'var(--display)', margin: '28px 0 8px' }}>What you will learn</h2>
              <ul className="outcomes">
                {course.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>

              <h2 style={{ fontFamily: 'var(--display)', margin: '32px 0 12px' }}>Course outline</h2>
              {course.modules.map((w) => (
                <div className="week-block" key={w.id}>
                  <div className="week-head">
                    <h3>{w.title}</h3>
                    <span className="pill pill-gold">{w.lessons.length} lessons</span>
                  </div>
                  <div className="week-body">
                    {w.lessons.map((l) => (
                      <div className="lesson-row" key={l.id}>
                        <span className="licon">{l.type === 'video' ? '▶' : '▤'}</span>
                        <span className="lesson-title">{l.title}</span>
                        <span className="lesson-meta">{l.duration}</span>
                      </div>
                    ))}
                    <p className="lock-note" style={{ margin: '10px 0 4px' }}>
                      Enrol to access lessons, assignments and quizzes for this week.
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <aside className="side-card">
              <h3>Enrol in this course</h3>
              <div className="card-price">
                {formatGHS(course.price)} <small>per course</small>
              </div>
              <p>
                {course.duration} · {course.level} · {course.weeks} weeks
                <br />
                Taught by {instructor ? instructor.name : 'a Hills instructor'}.
              </p>
              <Link href={`/enrol?course=${course.id}`} className="btn btn-gold">
                Enrol now
              </Link>
              <Link href="/courses" className="btn btn-outline">
                Back to courses
              </Link>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
