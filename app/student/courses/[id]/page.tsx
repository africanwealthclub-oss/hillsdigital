'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useStore, addSubmission, markLessonComplete } from '../../../../lib/store';
import {
  courseById,
  courseProgress,
  findSubmission,
  instructorById,
  weekOpen,
  type Assignment,
  type Quiz,
  type StoreData,
} from '../../../../lib/data';

const LESSON_ICON: Record<string, string> = { video: '▶', reading: '▤', download: '⤓' };

export default function StudentCoursePlayer() {
  const params = useParams();
  const id = params.id as string;
  const [data, update] = useStore();
  const student = data.students.find((s) => s.id === 'st-1');
  const course = courseById(data, id);

  if (!student) return <div className="empty">Student record not found.</div>;
  if (!course) return <div className="empty">Course not found.</div>;
  if (!student.enrolled.includes(course.id)) {
    return (
      <div className="panel">
        <h2>You are not enrolled in this course</h2>
        <p>Enrol first to open its weekly lessons, assignments and quizzes.</p>
        <Link href="/courses" className="btn btn-gold">
          Browse courses to enrol
        </Link>
      </div>
    );
  }

  const instructor = instructorById(data, course.instructorId);
  const prog = courseProgress(student, course.id);

  return (
    <div>
      <p className="crumbs">
        <Link href="/student/courses">My Courses</Link> / {course.title}
      </p>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, margin: '0 0 4px' }}>{course.title}</h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 20px' }}>
        {instructor ? `Taught by ${instructor.name}` : ''} · {course.duration} · {course.weeks} weeks ·{' '}
        {prog.completedLessons.length} lessons completed
      </p>

      {course.modules.map((week) => {
        const open = weekOpen(student, course, week.number, data.submissions);
        return (
          <section key={week.id} className="week-block">
            <div className="week-head">
              <h3>
                {open ? '' : '🔒 '}
                {week.title}
              </h3>
              <span className={`pill ${open ? 'pill-green' : 'pill-amber'}`}>{open ? 'Open' : 'Locked'}</span>
            </div>
            <div className="week-body">
              {!open && (
                <p className="lock-note">
                  Complete Week {week.number - 1} and submit its assignment to unlock this week.
                </p>
              )}
              {week.lessons.map((lesson) => {
                const done = prog.completedLessons.includes(lesson.id);
                return (
                  <div key={lesson.id} className={`lesson-row${done ? ' done' : ''}${!open ? ' locked' : ''}`}>
                    <span className="licon" aria-hidden>
                      {LESSON_ICON[lesson.type] ?? '▶'}
                    </span>
                    <span className="lesson-title">{lesson.title}</span>
                    <span className="lesson-meta">
                      {lesson.type} · {lesson.duration}
                    </span>
                    <button
                      className="btn btn-outline btn-sm"
                      disabled={done || !open}
                      onClick={() => update(markLessonComplete(data, 'st-1', course.id, lesson.id))}
                    >
                      {done ? '✓ Completed' : 'Mark as Completed'}
                    </button>
                  </div>
                );
              })}
              <p style={{ color: 'var(--muted)', fontSize: 12, margin: '10px 0 0' }}>
                Materials: video lessons to watch, reading guides to read, and worksheets to download — each lesson
                above shows its type and length.
              </p>
              {week.lessons.map((l) => (
                <p key={l.id} style={{ color: 'var(--muted)', fontSize: 12, margin: '2px 0 0' }}>
                  · {l.title} — {l.note}
                </p>
              ))}
              {week.assignment && (
                <AssignmentBlock
                  data={data}
                  update={update}
                  assignment={week.assignment}
                  weekId={week.id}
                  courseId={course.id}
                  open={open}
                />
              )}
              {week.quiz && (
                <QuizBlock data={data} update={update} quiz={week.quiz} weekId={week.id} courseId={course.id} open={open} />
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function AssignmentBlock({
  data,
  update,
  assignment,
  weekId,
  courseId,
  open,
}: {
  data: StoreData;
  update: (next: StoreData) => void;
  assignment: Assignment;
  weekId: string;
  courseId: string;
  open: boolean;
}) {
  const [text, setText] = useState('');
  const [done, setDone] = useState(false);
  const existing = findSubmission(data.submissions, 'st-1', courseId, weekId, 'assignment');

  if (existing) {
    return (
      <div className="note" style={{ marginTop: 12 }}>
        <b>{assignment.title}</b> — submitted {existing.submittedAt}.{' '}
        {existing.marked ? (
          <>
            Grade: <b>{existing.grade}%</b>
            {existing.feedback ? (
              <>
                <br />
                Feedback: {existing.feedback}
              </>
            ) : null}
          </>
        ) : (
          'Submitted — awaiting marking.'
        )}
      </div>
    );
  }
  if (done) {
    return (
      <div className="note" style={{ marginTop: 12 }}>
        <b>{assignment.title}</b> — submitted. Submitted — awaiting marking.
      </div>
    );
  }
  if (!open) return null;

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    update(
      addSubmission(data, {
        studentId: 'st-1',
        studentName: 'Ama Serwaa',
        courseId,
        weekId,
        kind: 'assignment',
        title: assignment.title,
        text: text.trim(),
      }),
    );
    setDone(true);
  }

  return (
    <form onSubmit={submit} className="admin-form" style={{ marginTop: 14 }}>
      <h3 style={{ fontFamily: 'var(--display)', fontSize: 16, margin: '0 0 4px' }}>{assignment.title}</h3>
      <p style={{ color: 'var(--muted)', fontSize: 12, margin: '0 0 10px' }}>
        {assignment.instructions} Due: {assignment.due}.
      </p>
      <label>
        <span>Your submission</span>
        <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write your assignment here (300–500 words)…" required />
      </label>
      <button className="btn btn-gold btn-sm" type="submit">
        Submit assignment
      </button>
    </form>
  );
}

function QuizBlock({
  data,
  update,
  quiz,
  weekId,
  courseId,
  open,
}: {
  data: StoreData;
  update: (next: StoreData) => void;
  quiz: Quiz;
  weekId: string;
  courseId: string;
  open: boolean;
}) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [done, setDone] = useState(false);
  const existing = findSubmission(data.submissions, 'st-1', courseId, weekId, 'quiz');

  if (existing) {
    return (
      <div className="note" style={{ marginTop: 12 }}>
        <b>{quiz.title}</b> — submitted {existing.submittedAt}.{' '}
        {existing.marked ? (
          <>
            Grade: <b>{existing.grade}%</b>
            {existing.feedback ? (
              <>
                <br />
                Feedback: {existing.feedback}
              </>
            ) : null}
          </>
        ) : (
          'Submitted — awaiting marking.'
        )}
      </div>
    );
  }
  if (done) {
    return (
      <div className="note" style={{ marginTop: 12 }}>
        <b>{quiz.title}</b> — submitted. Submitted — awaiting marking.
      </div>
    );
  }
  if (!open) return null;

  function submit(e: FormEvent) {
    e.preventDefault();
    if (Object.keys(answers).length < quiz.questions.length) return;
    const text = `Answers: ${quiz.questions.map((q, i) => `Q${i + 1} — ${answers[i] ?? ''}`).join(', ')}.`;
    update(
      addSubmission(data, {
        studentId: 'st-1',
        studentName: 'Ama Serwaa',
        courseId,
        weekId,
        kind: 'quiz',
        title: quiz.title,
        text,
      }),
    );
    setDone(true);
  }

  return (
    <form onSubmit={submit} className="admin-form" style={{ marginTop: 14 }}>
      <h3 style={{ fontFamily: 'var(--display)', fontSize: 16, margin: '0 0 10px' }}>{quiz.title}</h3>
      {quiz.questions.map((q, qi) => (
        <fieldset key={qi} style={{ border: '1px solid var(--line)', borderRadius: 6, margin: '0 0 12px', padding: 12 }}>
          <legend style={{ fontSize: 13, fontWeight: 700 }}>
            Q{qi + 1}. {q.q}
          </legend>
          {q.options.map((opt) => (
            <label key={opt} style={{ display: 'block', fontSize: 13, padding: '4px 0', cursor: 'pointer' }}>
              <input
                type="radio"
                name={`quiz-${quiz.id}-q${qi}`}
                value={opt}
                checked={answers[qi] === opt}
                onChange={() => setAnswers((a) => ({ ...a, [qi]: opt }))}
                required
              />{' '}
              {opt}
            </label>
          ))}
        </fieldset>
      ))}
      <button className="btn btn-gold btn-sm" type="submit">
        Submit quiz
      </button>
    </form>
  );
}
