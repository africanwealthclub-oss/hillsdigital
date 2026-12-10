'use client';

import Link from 'next/link';
import { formatGHS, instructorById, type Course, type StoreData } from '../lib/data';

export default function CourseCard({ course, data }: { course: Course; data: StoreData }) {
  const instructor = instructorById(data, course.instructorId);
  return (
    <article className="card">
      <div className="card-img">
        <img src={course.image} alt={course.title} loading="lazy" />
      </div>
      <div className="card-body">
        <div>
          <span className="tag">{course.category}</span>
        </div>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <div className="card-meta">
          <span>
            <b>{course.duration}</b>
          </span>
          <span>{course.level}</span>
          {instructor ? <span>by {instructor.name}</span> : null}
        </div>
        <div className="card-price">
          {formatGHS(course.price)} <small>per course</small>
        </div>
        <Link href={`/courses/${course.id}`} className="btn btn-navy btn-sm">
          View course
        </Link>
      </div>
    </article>
  );
}
