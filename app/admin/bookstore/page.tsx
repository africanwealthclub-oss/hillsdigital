'use client';

import { useState, type FormEvent } from 'react';
import { formatGHS, type Book } from '../../../lib/data';
import { useStore } from '../../../lib/store';

const COVER_COLOURS = [
  { label: 'Navy', value: '#0D213D' },
  { label: 'Gold', value: '#CFA347' },
  { label: 'Blue', value: '#2E5A88' },
  { label: 'Bronze', value: '#7A5A1E' },
  { label: 'Green', value: '#1E7A4C' },
];

const EMPTY_FORM = {
  title: '',
  author: '',
  price: '',
  description: '',
  coverColor: '#0D213D',
  purchaseLink: '',
};

export default function AdminBookstorePage() {
  const [data, update] = useStore();
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function startEdit(book: Book) {
    setEditingId(book.id);
    setForm({
      title: book.title,
      author: book.author,
      price: String(book.price),
      description: book.description,
      coverColor: book.coverColor,
      purchaseLink: book.purchaseLink,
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
      update({
        ...data,
        books: data.books.map((b) =>
          b.id === editingId
            ? {
                ...b,
                title: form.title.trim(),
                author: form.author.trim(),
                price,
                description: form.description.trim(),
                coverColor: form.coverColor,
                purchaseLink: form.purchaseLink.trim(),
              }
            : b,
        ),
      });
    } else {
      const book: Book = {
        id: `b-${Date.now()}`,
        title: form.title.trim(),
        author: form.author.trim(),
        price,
        description: form.description.trim(),
        coverColor: form.coverColor,
        purchaseLink: form.purchaseLink.trim(),
      };
      update({ ...data, books: [...data.books, book] });
    }
    setForm(EMPTY_FORM);
    setEditingId(null);
    setSaved(true);
  }

  function removeBook(book: Book) {
    if (!window.confirm(`Remove "${book.title}" from the bookstore?`)) return;
    update({ ...data, books: data.books.filter((b) => b.id !== book.id) });
    if (editingId === book.id) cancelEdit();
  }

  return (
    <div>
      <div className="panel">
        <h2>Bookstore</h2>
        <p>{data.books.length} books listed (sample data for the demo).</p>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th className="num">Price</th>
                <th>Description</th>
                <th>Cover</th>
                <th>Purchase link</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.books.map((b) => (
                <tr key={b.id}>
                  <td>{b.title}</td>
                  <td>{b.author}</td>
                  <td className="num">{formatGHS(b.price)}</td>
                  <td>{b.description}</td>
                  <td>
                    <span
                      aria-hidden
                      style={{
                        display: 'inline-block',
                        width: 18,
                        height: 18,
                        borderRadius: 3,
                        background: b.coverColor,
                        verticalAlign: 'middle',
                        marginRight: 6,
                      }}
                    />
                    {b.coverColor}
                  </td>
                  <td>{b.purchaseLink}</td>
                  <td>
                    <button className="btn btn-outline btn-sm" type="button" onClick={() => startEdit(b)}>
                      Edit
                    </button>{' '}
                    <button className="btn btn-outline btn-sm" type="button" onClick={() => removeBook(b)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <h2>{editingId ? 'Edit book' : 'Add book'}</h2>
        <form className="admin-form" onSubmit={submit}>
          <label>
            <span>Title</span>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </label>
          <label>
            <span>Author</span>
            <input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} required />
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
            <span>Description</span>
            <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          </label>
          <label>
            <span>Cover colour</span>
            <select value={form.coverColor} onChange={(e) => setForm({ ...form, coverColor: e.target.value })}>
              {COVER_COLOURS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label} ({c.value})
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Purchase link</span>
            <input
              value={form.purchaseLink}
              onChange={(e) => setForm({ ...form, purchaseLink: e.target.value })}
              placeholder="https://…"
            />
          </label>
          <button className="btn btn-gold" type="submit">
            {editingId ? 'Save changes' : 'Add book'}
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
