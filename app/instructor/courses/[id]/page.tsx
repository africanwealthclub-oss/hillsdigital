'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useStore } from '../../../../lib/store';
import { courseById, coursePercent, courseProgress, courseTotalLessons, type Lesson, type StoreData } from '../../../../lib/data';

const INSTRUCTOR_ID = 'ins-1';

export default function InstructorCourseDetail() {
  const params = useParams();
  const id = params.id as string;
  const [data, update] = useStore();
  const course = courseById(data, id);

  if (!course) return <div className="empty">Course not found.</div>;
  if (course.instructorId !== INSTRUCTOR_ID) {
    return (
      <div className="panel">
        <h2>Not your course</h2>
        <p>This course is taught by another instructor, so it is not shown in your portal.</p>
        <Link href="/instructor/courses" className="btn btn-gold">
          Back to my courses
        </Link>
      </div>
    );
  }

  const students = data.students.filter((s) => s.enrolled.includes(course.id));
  const courseId = course.id;

  function addLesson(weekId: string, lesson: Omit<Lesson, 'id'>) {
    const next: StoreData = {
      ...data,
      courses: data.courses.map((c) =>
        c.id !== courseId
          ? c
          : {
              ...c,
              modules: c.modules.map((w) =>
                w.id !== weekId
                  ? w
                  : { ...w, lessons: [...w.lessons, { ...lesson, id: `${courseId}-${weekId}-l${Date.now()}` }] },
              ),
            },
      ),
    };
    update(next);
  }

  return (
    <div>
      <p className="crumbs">
        <Link href="/instructor/courses">My Courses</Link> / {course.title}
      </p>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, margin: '0 0 4px' }}>{course.title}</h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 20px' }}>
        {course.category} · {course.level} · {course.duration} · {course.weeks} weeks · {students.length} student
        {students.length === 1 ? '' : 's'} enrolled
      </p>

      <div className="panel">
        <h2>Course outline</h2>
        <p>Add lessons to any week below. Lessons you add appear to enrolled students straight away.</p>
        {course.modules.map((week) => (
          <section key={week.id} className="week-block">
            <div className="week-head">
              <h3>{week.title}</h3>
              <span className="pill pill-navy">{week.lessons.length} lessons</span>
            </div>
            <div className="week-body">
              {week.lessons.map((lesson) => (
                <div key={lesson.id} className="lesson-row">
                  <span className="licon" aria-hidden>
                    {lesson.type === 'video' ? '▶' : lesson.type === 'reading' ? '▤' : '⤓'}
                  </span>
                  <span className="lesson-title">{lesson.title}</span>
                  <span className="lesson-meta">
                    {lesson.type} · {lesson.duration}
                  </span>
                </div>
              ))}
              <p style={{ color: 'var(--muted)', fontSize: 12, margin: '8px 0 0' }}>
                {week.assignment ? `Assignment: ${week.assignment.title} (due ${week.assignment.due}).` : ''}
                {week.quiz ? ` Quiz: ${week.quiz.title} (${week.quiz.questions.length} questions).` : ''}
                {!week.assignment && !week.quiz ? 'No assignment or quiz this week.' : ''}
              </p>
              <AddLessonForm weekId={week.id} onAdd={addLesson} />
            </div>
          </section>
        ))}
      </div>

      <div className="panel">
        <h2>Enrolled students</h2>
        <p>Progress only — student contact and payment details are hidden by design.</p>
        {students.length === 0 && <div className="empty">No students enrolled yet.</div>}
        {students.length > 0 && (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Lessons done</th>
                  <th>Progress</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => {
                  const pct = coursePercent(s, course);
                  const done = courseProgress(s, course.id).completedLessons.length;
                  const total = courseTotalLessons(course);
                  return (
                    <tr key={s.id}>
                      <td>{s.name}</td>
                      <td>{s.studentId}</td>
                      <td>
                        {done} of {total}
                      </td>
                      <td>
                        <span className="progress-row">
                          <span className="progress" style={{ minWidth: 80 }}>
                            <i style={{ width: `${pct}%` }} />
                          </span>
                          {pct}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function AddLessonForm({
  weekId,
  onAdd,
}: {
  weekId: string;
  onAdd: (weekId: string, lesson: Omit<Lesson, 'id'>) => void;
}) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'video' | 'reading' | 'download'>('video');
  const [duration, setDuration] = useState('');
  const [added, setAdded] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !duration.trim()) return;
    onAdd(weekId, { title: title.trim(), type, duration: duration.trim(), note: 'Added by the instructor.' });
    setTitle('');
    setDuration('');
    setAdded(true);
  }

  return (
    <form onSubmit={submit} className="admin-form" style={{ marginTop: 14, borderTop: '1px solid var(--line)', paddingTop: 12 }}>
      <h3 style={{ fontFamily: 'var(--display)', fontSize: 15, margin: '0 0 10px' }}>Add lesson</h3>
      <div className="form-row" style={{ gridTemplateColumns: '2fr 1fr 1fr' }}>
        <label>
          <span>Lesson title</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Social media — scheduling tools" required />
        </label>
        <label>
          <span>Type</span>
          <select value={type} onChange={(e) => setType(e.target.value as 'video' | 'reading' | 'download')}>
            <option value="video">Video</option>
            <option value="reading">Reading</option>
            <option value="download">Download</option>
          </select>
        </label>
        <label>
          <span>Duration</span>
          <input value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="e.g. 20 min" required />
        </label>
      </div>
      <button className="btn btn-gold btn-sm" type="submit">
        Add lesson
      </button>
      {added && <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--ok)', fontWeight: 700 }}>Lesson added.</span>}
    </form>
  );
}
