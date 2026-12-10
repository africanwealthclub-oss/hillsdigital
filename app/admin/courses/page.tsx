'use client';

import { useState, type FormEvent } from 'react';
import { formatGHS, instructorById, type Course } from '../../../lib/data';
import { useStore } from '../../../lib/store';

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80';

const EMPTY_FORM = {
  title: '',
  category: '',
  level: 'Beginner',
  duration: '4 weeks',
  price: '',
  instructorId: '',
  description: '',
};

export default function AdminCoursesPage() {
  const [data, update] = useStore();
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function startEdit(course: Course) {
    setEditingId(course.id);
    setForm({
      title: course.title,
      category: course.category,
      level: course.level,
      duration: course.duration,
      price: String(course.price),
      instructorId: course.instructorId,
      description: course.description,
    });
    setSaved(false);
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setSaved(false);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const price = Number(form.price);
    if (editingId) {
      const updated = data.courses.map((c) =>
        c.id === editingId
          ? {
              ...c,
              title: form.title.trim(),
              category: form.category.trim(),
              level: form.level,
              duration: form.duration.trim(),
              price,
              instructorId: form.instructorId,
              description: form.description.trim(),
              weeks: c.modules.length,
            }
          : c,
      );
      update({ ...data, courses: updated });
    } else {
      const id = `c-${Date.now()}`;
      const course: Course = {
        id,
        title: form.title.trim(),
        category: form.category.trim(),
        level: form.level,
        duration: form.duration.trim(),
        weeks: 1,
        price,
        description: form.description.trim(),
        outcomes: [],
        instructorId: form.instructorId,
        image: DEFAULT_IMAGE,
        published: false,
        modules: [{ id: `${id}-w1`, number: 1, title: 'Week 1: Introduction', lessons: [] }],
      };
      update({ ...data, courses: [...data.courses, course] });
    }
    setForm(EMPTY_FORM);
    setEditingId(null);
    setSaved(true);
  }

  function togglePublished(course: Course) {
    update({
      ...data,
      courses: data.courses.map((c) => (c.id === course.id ? { ...c, published: !c.published } : c)),
    });
  }

  return (
    <div>
      <div className="panel">
        <h2>Courses</h2>
        <p>{data.courses.length} courses (sample data for the demo). Unpublished courses do not appear on the public site.</p>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Level</th>
                <th>Instructor</th>
                <th className="num">Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.courses.map((c) => (
                <tr key={c.id}>
                  <td>{c.title}</td>
                  <td>{c.category}</td>
                  <td>{c.level}</td>
                  <td>{instructorById(data, c.instructorId)?.name ?? '—'}</td>
                  <td className="num">{formatGHS(c.price)}</td>
                  <td>
                    <span className={c.published ? 'pill pill-green' : 'pill pill-amber'}>
                      {c.published ? 'Published' : 'Unpublished'}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-outline btn-sm" type="button" onClick={() => startEdit(c)}>
                      Edit
                    </button>{' '}
                    <button className="btn btn-outline btn-sm" type="button" onClick={() => togglePublished(c)}>
                      {c.published ? 'Unpublish' : 'Publish'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <h2>{editingId ? 'Edit course' : 'Create course'}</h2>
        <p>
          {editingId
            ? 'Update the course details. Weeks and lessons are managed in the course structure.'
            : 'New courses start with one empty Week 1 (no lessons yet) and are unpublished until you publish them.'}
        </p>
        <form className="admin-form" onSubmit={submit}>
          <label>
            <span>Title</span>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </label>
          <label>
            <span>Category</span>
            <input
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="e.g. Marketing, Technology, Design"
              required
            />
          </label>
          <label>
            <span>Level</span>
            <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>All levels</option>
            </select>
          </label>
          <label>
            <span>Duration</span>
            <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} required />
          </label>
          <label>
            <span>Price (GH₵)</span>
            <input
              type="number"
              min="0"
              step="1"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />
          </label>
          <label>
            <span>Instructor</span>
            <select
              value={form.instructorId}
              onChange={(e) => setForm({ ...form, instructorId: e.target.value })}
              required
            >
              <option value="">Select an instructor</option>
              {data.instructors.map((ins) => (
                <option key={ins.id} value={ins.id}>
                  {ins.name} — {ins.role}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Description</span>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </label>
          <button className="btn btn-gold" type="submit">
            {editingId ? 'Save changes' : 'Create course'}
          </button>
          {editingId && (
            <button className="btn btn-outline" type="button" onClick={cancelEdit}>
              Cancel
            </button>
          )}
          {saved && <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--ok)', fontWeight: 600 }}>Saved.</span>}
        </form>
      </div>
    </div>
  );
}
