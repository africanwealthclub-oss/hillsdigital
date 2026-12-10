'use client';

import { useState, type FormEvent } from 'react';
import { courseById, coursePercent } from '../../../lib/data';
import { useStore } from '../../../lib/store';

const PER_PAGE = 8;

function nextStudentId(existing: string[]): string {
  let max = 0;
  for (const id of existing) {
    const n = parseInt(id.slice(-3), 10);
    if (!Number.isNaN(n) && n > max) max = n;
  }
  return `HDI-2026-${String(max + 1).padStart(3, '0')}`;
}

export default function AdminStudentsPage() {
  const [data, update] = useStore();
  const [page, setPage] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [saved, setSaved] = useState(false);

  const totalPages = Math.max(1, Math.ceil(data.students.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageStudents = data.students.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  function addStudent(e: FormEvent) {
    e.preventDefault();
    const student = {
      id: `st-${Date.now()}`,
      studentId: nextStudentId(data.students.map((s) => s.studentId)),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      enrolled: [] as string[],
      progress: [],
    };
    update({ ...data, students: [...data.students, student] });
    setName('');
    setEmail('');
    setPhone('');
    setSaved(true);
  }

  function studentProgress(studentId: string): string {
    const student = data.students.find((s) => s.id === studentId);
    if (!student || student.enrolled.length === 0) return '—';
    const percents = student.enrolled
      .map((courseId) => courseById(data, courseId))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .map((c) => coursePercent(student, c));
    if (percents.length === 0) return '—';
    return `${Math.round(percents.reduce((a, b) => a + b, 0) / percents.length)}%`;
  }

  return (
    <div>
      <div className="panel">
        <h2>Students</h2>
        <p>{data.students.length} students on the platform (sample data for the demo).</p>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Enrolled courses</th>
                <th>Progress</th>
              </tr>
            </thead>
            <tbody>
              {pageStudents.map((s) => (
                <tr key={s.id}>
                  <td>{s.studentId}</td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>
                    {s.enrolled.length === 0
                      ? '—'
                      : s.enrolled.map((courseId) => courseById(data, courseId)?.title ?? courseId).join(', ')}
                  </td>
                  <td>{studentProgress(s.id)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
        <h2>Add student</h2>
        <p>New students start with no enrolments. Enrol them from the enrolments list once they have paid.</p>
        <form className="admin-form" onSubmit={addStudent}>
          <label>
            <span>Full name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label>
            <span>Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            <span>Phone</span>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </label>
          <button className="btn btn-gold" type="submit">
            Add student
          </button>
          {saved && <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--ok)', fontWeight: 600 }}>Saved.</span>}
        </form>
      </div>
    </div>
  );
}
