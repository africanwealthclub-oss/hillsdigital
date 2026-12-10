'use client';

import { useMemo, useState } from 'react';
import { useStore } from '../../lib/store';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import CourseCard from '../../components/CourseCard';

export default function CoursesPage() {
  const [data] = useStore();
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(data.courses.map((c) => c.category)))],
    [data.courses],
  );
  const levels = useMemo(
    () => ['All', ...Array.from(new Set(data.courses.map((c) => c.level)))],
    [data.courses],
  );

  const results = data.courses.filter((c) => {
    if (!c.published) return false;
    if (category !== 'All' && c.category !== category) return false;
    if (level !== 'All' && c.level !== level) return false;
    const q = query.trim().toLowerCase();
    if (q && !`${c.title} ${c.description} ${c.category}`.toLowerCase().includes(q)) return false;
    return true;
  });

  return (
    <>
      <div className="demo-banner">
        Demo preview — the courses, instructors and books shown are <b>samples</b>. Hills&apos; real content replaces them at kickoff.
      </div>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <p className="eyebrow">Course catalogue</p>
          <h1>Find your course</h1>
          <p>
            Practical, career-focused courses in marketing, technology, design and business. Sample courses and sample
            prices are shown below — Hills&apos; real catalogue replaces them at kickoff.
          </p>
        </section>

        <section className="section">
          <div className="filter-bar">
            <label>
              <span>Category</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All categories' : c}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Level</span>
              <select value={level} onChange={(e) => setLevel(e.target.value)}>
                {levels.map((l) => (
                  <option key={l} value={l}>
                    {l === 'All' ? 'All levels' : l}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Search</span>
              <input
                type="search"
                placeholder="Search courses…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <p className="filter-count">
              {results.length} course{results.length === 1 ? '' : 's'} found
            </p>
          </div>

          {results.length === 0 ? (
            <div className="empty">
              No courses match those filters. Try a different category, level or search term.
            </div>
          ) : (
            <div className="card-grid">
              {results.map((c) => (
                <CourseCard key={c.id} course={c} data={data} />
              ))}
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
