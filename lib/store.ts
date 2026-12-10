// Demo store: courses, students, submissions, payments, certificates and
// site content live in localStorage (same approach as other Nosyra demos).
// Admin edits show on the public pages immediately in the same browser.
'use client';

import { useCallback, useEffect, useState } from 'react';
import { seedStore, type StoreData } from './data';

export const STORE_KEY = 'hdi-store-v1';

export function loadStore(): StoreData {
  if (typeof window === 'undefined') return seedStore;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return seedStore;
    const parsed = JSON.parse(raw) as StoreData;
    if (!parsed.courses || !parsed.students) return seedStore;
    return {
      ...seedStore,
      ...parsed,
      site: { ...seedStore.site, ...(parsed.site ?? {}) },
      courses: parsed.courses?.length ? parsed.courses : seedStore.courses,
      instructors: parsed.instructors?.length ? parsed.instructors : seedStore.instructors,
      books: parsed.books ?? [],
      students: parsed.students?.length ? parsed.students : seedStore.students,
      submissions: parsed.submissions ?? [],
      announcements: parsed.announcements ?? [],
      enquiries: parsed.enquiries ?? [],
      enrolments: parsed.enrolments ?? [],
      payments: parsed.payments ?? [],
      certificates: parsed.certificates ?? [],
    };
  } catch {
    return seedStore;
  }
}

export function saveStore(data: StoreData) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } catch {
    // storage full or unavailable — demo keeps in-memory state
  }
}

export function useStore(): [StoreData, (next: StoreData) => void] {
  const [data, setData] = useState<StoreData>(seedStore);
  useEffect(() => {
    setData(loadStore());
  }, []);
  const update = useCallback((next: StoreData) => {
    setData(next);
    saveStore(next);
  }, []);
  return [data, update];
}

export function addEnquiry(data: StoreData, enquiry: { name: string; email: string; message: string }): StoreData {
  const item = { ...enquiry, id: `en${Date.now()}`, date: new Date().toISOString().slice(0, 10), read: false };
  return { ...data, enquiries: [item, ...data.enquiries] };
}

export function addEnrolment(
  data: StoreData,
  enrolment: { studentName: string; courseId: string; method: string; amount: number },
): StoreData {
  const date = new Date().toISOString().slice(0, 10);
  const enr = { ...enrolment, id: `er${Date.now()}`, status: 'Confirmed' as const, date };
  const pay = { id: `pay${Date.now()}`, studentName: enrolment.studentName, courseId: enrolment.courseId, method: enrolment.method, amount: enrolment.amount, status: 'Verified' as const, date };
  return { ...data, enrolments: [enr, ...data.enrolments], payments: [pay, ...data.payments] };
}

export function addSubmission(
  data: StoreData,
  sub: { studentId: string; studentName: string; courseId: string; weekId: string; kind: 'assignment' | 'quiz'; title: string; text: string },
): StoreData {
  const item = { ...sub, id: `sub${Date.now()}`, submittedAt: new Date().toISOString().slice(0, 10), marked: false };
  return { ...data, submissions: [item, ...data.submissions] };
}

export function markLessonComplete(data: StoreData, studentId: string, courseId: string, lessonId: string): StoreData {
  return {
    ...data,
    students: data.students.map((s) => {
      if (s.id !== studentId) return s;
      const prog = s.progress.find((p) => p.courseId === courseId);
      if (prog) {
        if (prog.completedLessons.includes(lessonId)) return s;
        return { ...s, progress: s.progress.map((p) => (p.courseId === courseId ? { ...p, completedLessons: [...p.completedLessons, lessonId], lastLessonId: lessonId } : p)) };
      }
      return { ...s, progress: [...s.progress, { courseId, completedLessons: [lessonId], lastLessonId: lessonId }] };
    }),
  };
}
