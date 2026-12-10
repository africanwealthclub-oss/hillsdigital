'use client';

import { useState } from 'react';
import { useStore } from '../../../lib/store';

// Permissions are kept as local component state, initialised from each
// course's instructorId. The Instructor type has no courseIds field, so
// nothing is added to lib/data.ts. These permissions live in this browser
// session only and are not saved to the demo store.
export default function AdminInstructorsPage() {
  const [data] = useStore();
  const [perms, setPerms] = useState<Record<string, string[]>>(() => {
    const initial: Record<string, string[]> = {};
    for (const ins of data.instructors) {
      initial[ins.id] = data.courses.filter((c) => c.instructorId === ins.id).map((c) => c.id);
    }
    return initial;
  });
  const [savedId, setSavedId] = useState<string | null>(null);

  function toggleCourse(instructorId: string, courseId: string) {
    setSavedId(null);
    setPerms((prev) => {
      const current = prev[instructorId] ?? [];
      const next = current.includes(courseId)
        ? current.filter((id) => id !== courseId)
        : [...current, courseId];
      return { ...prev, [instructorId]: next };
    });
  }

  return (
    <div>
      <div className="panel">
        <h2>Instructors</h2>
        <p>{data.instructors.length} instructors on the platform (sample data for the demo).</p>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Expertise</th>
                <th>Assigned courses</th>
              </tr>
            </thead>
            <tbody>
              {data.instructors.map((ins) => {
                const assigned = data.courses.filter((c) => c.instructorId === ins.id);
                return (
                  <tr key={ins.id}>
                    <td>{ins.name}</td>
                    <td>{ins.role}</td>
                    <td>{ins.expertise.join(', ')}</td>
                    <td>{assigned.length === 0 ? '—' : assigned.map((c) => c.title).join(', ')}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <h2>Course permissions</h2>
        <p>
          Choose which courses each instructor can view and mark. Tick a course to grant access, untick to remove
          it. Permissions are kept in this browser session for the demo.
        </p>
        {data.instructors.map((ins) => (
          <div key={ins.id} style={{ marginBottom: 22, paddingBottom: 18, borderBottom: '1px solid var(--line)' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>{ins.name}</h3>
            {data.courses.map((course) => (
              <label
                key={course.id}
                style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, padding: '4px 0' }}
              >
                <input
                  type="checkbox"
                  checked={(perms[ins.id] ?? []).includes(course.id)}
                  onChange={() => toggleCourse(ins.id, course.id)}
                />
                {course.title}
              </label>
            ))}
            <button className="btn btn-outline btn-sm" type="button" onClick={() => setSavedId(ins.id)}>
              Save permissions
            </button>
            {savedId === ins.id && (
              <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--ok)', fontWeight: 600 }}>Saved.</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
