// Hills Digital Institute demo — data model and SAMPLE seed data.
//
// HONESTY: Hills has given us no real course list, instructor details, book
// listings, prices or student names. Everything seeded here is SAMPLE content
// (generic course names, sample GH₵ prices, sample people) that Hills replaces
// with their real content at kickoff. Nothing here is presented as real.

export type Lesson = {
  id: string;
  title: string;
  type: 'video' | 'reading' | 'download';
  duration: string;
  note: string;
};

export type Assignment = {
  id: string;
  title: string;
  instructions: string;
  due: string;
};

export type Quiz = {
  id: string;
  title: string;
  questions: { q: string; options: string[] }[];
};

export type Week = {
  id: string;
  number: number;
  title: string;
  lessons: Lesson[];
  assignment?: Assignment;
  quiz?: Quiz;
};

export type Course = {
  id: string;
  title: string;
  category: string;
  level: string;
  duration: string;
  weeks: number;
  price: number;
  description: string;
  outcomes: string[];
  instructorId: string;
  image: string;
  published: boolean;
  modules: Week[];
};

export type Instructor = {
  id: string;
  name: string;
  role: string;
  expertise: string[];
  bio: string;
  initials: string;
  color: string;
};

export type Book = {
  id: string;
  title: string;
  author: string;
  price: number;
  description: string;
  coverColor: string;
  purchaseLink: string;
};

export type StudentProgress = {
  courseId: string;
  completedLessons: string[];
  lastLessonId?: string;
};

export type Student = {
  id: string;
  studentId: string;
  name: string;
  email: string;
  phone: string;
  enrolled: string[];
  progress: StudentProgress[];
};

export type Submission = {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  weekId: string;
  kind: 'assignment' | 'quiz';
  title: string;
  text: string;
  submittedAt: string;
  grade?: number;
  feedback?: string;
  marked: boolean;
};

export type Announcement = {
  id: string;
  title: string;
  body: string;
  date: string;
  audience: 'All students' | 'Instructors' | 'Everyone';
};

export type Enquiry = {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
  read: boolean;
};

export type Enrolment = {
  id: string;
  studentName: string;
  courseId: string;
  method: string;
  amount: number;
  status: 'Confirmed' | 'Pending';
  date: string;
};

export type Payment = {
  id: string;
  studentName: string;
  courseId: string;
  method: string;
  amount: number;
  status: 'Verified' | 'Pending';
  date: string;
};

export type Certificate = {
  id: string;
  certId: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  instructorName: string;
  status: 'Draft' | 'Pending approval' | 'Issued';
  issuedDate?: string;
};

export type SiteContent = {
  heroTitle: string;
  heroCopy: string;
  phone: string;
  email: string;
  location: string;
};

export type StoreData = {
  courses: Course[];
  instructors: Instructor[];
  books: Book[];
  students: Student[];
  submissions: Submission[];
  announcements: Announcement[];
  enquiries: Enquiry[];
  enrolments: Enrolment[];
  payments: Payment[];
  certificates: Certificate[];
  site: SiteContent;
};

// ---- Sample week builder: 4 weeks per course, 2 lessons each ----
function buildWeeks(courseId: string, topics: string[]): Week[] {
  const lessons = (w: number, a: string, b: string): Lesson[] => [
    { id: `${courseId}-w${w}-l1`, title: a, type: 'video', duration: '24 min', note: 'Watch the lesson video, then read the notes.' },
    { id: `${courseId}-w${w}-l2`, title: b, type: 'reading', duration: '18 min', note: 'Read the lesson guide and download the worksheet.' },
  ];
  return [
    { id: `${courseId}-w1`, number: 1, title: `Week 1: ${topics[0]}`, lessons: lessons(1, `${topics[0]} — introduction`, `${topics[0]} — key concepts`) },
    {
      id: `${courseId}-w2`, number: 2, title: `Week 2: ${topics[1]}`, lessons: lessons(2, `${topics[1]} — in practice`, `${topics[1]} — worked examples`),
      assignment: { id: `${courseId}-a1`, title: `Assignment 1: Apply ${topics[1]}`, instructions: 'Submit a short written task (300–500 words) applying this week\'s topic to a real example. Your instructor will mark it and return feedback.', due: 'End of Week 2' },
    },
    {
      id: `${courseId}-w3`, number: 3, title: `Week 3: ${topics[2]}`, lessons: lessons(3, `${topics[2]} — deep dive`, `${topics[2]} — case study`),
      quiz: { id: `${courseId}-q1`, title: 'Quiz 1: Weeks 1–3 review', questions: [
        { q: 'Which of these best describes the main idea from Week 1?', options: ['Option A', 'Option B', 'Option C', 'Option D'] },
        { q: 'In the Week 2 worked example, what was the first step?', options: ['Plan first', 'Build first', 'Test first', 'Publish first'] },
        { q: 'Which practice from Week 3 would you use first on a real project?', options: ['The checklist', 'The template', 'The review step', 'The case-study method'] },
      ] },
    },
    {
      id: `${courseId}-w4`, number: 4, title: `Week 4: ${topics[3]}`, lessons: lessons(4, `${topics[3]} — putting it together`, `${topics[3]} — final review`),
      assignment: { id: `${courseId}-a2`, title: 'Final assignment: Course project', instructions: 'Complete a small course project that brings together everything from Weeks 1–4. Submit your work here; your instructor marks it and, when you pass, recommends you for a certificate.', due: 'End of Week 4' },
    },
  ];
}

const UNSPLASH = {
  marketing: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  web: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  design: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80',
  data: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  python: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80',
  business: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
  campus: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80',
  classroom: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80',
  study: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=80',
};

export const seedStore: StoreData = {
  site: {
    heroTitle: 'Practical Learning. Professional Growth. Greater Opportunities.',
    heroCopy: 'Hills Digital Institute offers practical, career-focused digital courses taught in weekly modules — with real instructors, marked assignments and certificates you can verify.',
    phone: '+233 20 000 0000',
    email: 'info@hillsdigitalinstitute.edu.gh',
    location: 'Accra, Ghana',
  },
  instructors: [
    { id: 'ins-1', name: 'Akosua Frimpong', role: 'Digital Marketing Lead', expertise: ['Digital Marketing', 'Social Media', 'SEO'], bio: 'Sample instructor profile. Teaches practical digital marketing with real campaign examples, and marks student assignments each week.', initials: 'AF', color: '#CFA347' },
    { id: 'ins-2', name: 'Yaw Owusu', role: 'Web Development Instructor', expertise: ['HTML & CSS', 'JavaScript', 'Web Design'], bio: 'Sample instructor profile. Teaches web development from first page to finished website, with hands-on projects in every module.', initials: 'YO', color: '#0D213D' },
    { id: 'ins-3', name: 'Adwoa Mensah', role: 'Design Instructor', expertise: ['Graphic Design', 'Branding', 'Canva & Figma'], bio: 'Sample instructor profile. Teaches design fundamentals and brand work, with weekly feedback on student projects.', initials: 'AM', color: '#7A5A1E' },
    { id: 'ins-4', name: 'Kofi Agyeman', role: 'Data & Programming Instructor', expertise: ['Data Analysis', 'Python', 'Excel & Power BI'], bio: 'Sample instructor profile. Teaches data analysis and programming with practical datasets and step-by-step lessons.', initials: 'KA', color: '#2E5A88' },
  ],
  courses: [
    {
      id: 'c-marketing', title: 'Digital Marketing Fundamentals', category: 'Marketing', level: 'Beginner', duration: '4 weeks', weeks: 4, price: 1200,
      description: 'Learn how businesses reach customers online: social media, search, email and content — with a real campaign plan as your final project.',
      outcomes: ['Plan a simple digital marketing campaign', 'Run and measure social media posts', 'Understand SEO basics and email marketing'],
      instructorId: 'ins-1', image: UNSPLASH.marketing, published: true,
      modules: buildWeeks('c-marketing', ['Marketing foundations', 'Social media marketing', 'Search & email', 'Your campaign plan']),
    },
    {
      id: 'c-web', title: 'Web Development with HTML, CSS & JavaScript', category: 'Technology', level: 'Beginner', duration: '4 weeks', weeks: 4, price: 1500,
      description: 'Build real websites from scratch: structure with HTML, style with CSS, and add interactivity with JavaScript.',
      outcomes: ['Build a multi-page website', 'Style layouts with modern CSS', 'Add JavaScript interactivity'],
      instructorId: 'ins-2', image: UNSPLASH.web, published: true,
      modules: buildWeeks('c-web', ['HTML structure', 'CSS styling', 'JavaScript basics', 'Your first website']),
    },
    {
      id: 'c-design', title: 'Graphic Design Essentials', category: 'Design', level: 'Beginner', duration: '4 weeks', weeks: 4, price: 950,
      description: 'Design fundamentals — colour, type and layout — plus practical work in Canva and Figma, ending with a brand kit project.',
      outcomes: ['Apply colour, type and layout principles', 'Design social media graphics and flyers', 'Produce a small brand kit'],
      instructorId: 'ins-3', image: UNSPLASH.design, published: true,
      modules: buildWeeks('c-design', ['Design foundations', 'Colour & typography', 'Layout & composition', 'Your brand kit']),
    },
    {
      id: 'c-data', title: 'Data Analysis with Excel & Power BI', category: 'Technology', level: 'Intermediate', duration: '4 weeks', weeks: 4, price: 1400,
      description: 'Turn raw data into clear answers: clean and analyse data in Excel, then build dashboards in Power BI.',
      outcomes: ['Clean and analyse data in Excel', 'Build charts and dashboards in Power BI', 'Present findings clearly'],
      instructorId: 'ins-4', image: UNSPLASH.data, published: true,
      modules: buildWeeks('c-data', ['Data foundations', 'Excel analysis', 'Power BI dashboards', 'Your analysis report']),
    },
    {
      id: 'c-python', title: 'Introduction to Python Programming', category: 'Technology', level: 'Beginner', duration: '4 weeks', weeks: 4, price: 1300,
      description: 'Start programming with Python: variables, loops, functions and small real programmes, step by step.',
      outcomes: ['Write and run Python programmes', 'Use loops, functions and data structures', 'Build a small working project'],
      instructorId: 'ins-4', image: UNSPLASH.python, published: true,
      modules: buildWeeks('c-python', ['Python basics', 'Control flow', 'Functions & data', 'Your Python project']),
    },
    {
      id: 'c-business', title: 'Business Communication & Professional Skills', category: 'Business', level: 'All levels', duration: '4 weeks', weeks: 4, price: 800,
      description: 'Communicate with confidence at work: writing, presenting, meetings and professional etiquette.',
      outcomes: ['Write clear professional emails and reports', 'Present ideas with confidence', 'Handle meetings and workplace communication'],
      instructorId: 'ins-1', image: UNSPLASH.business, published: true,
      modules: buildWeeks('c-business', ['Communication foundations', 'Professional writing', 'Presenting with confidence', 'Your communication plan']),
    },
  ],
  books: [
    { id: 'b-1', title: 'Digital Marketing Made Simple', author: 'Sample Author', price: 120, description: 'A practical starter guide to online marketing for small businesses and beginners.', coverColor: '#0D213D', purchaseLink: '#' },
    { id: 'b-2', title: 'HTML & CSS: Build Your First Website', author: 'Sample Author', price: 150, description: 'Step-by-step lessons for building your first website, with exercises in every chapter.', coverColor: '#CFA347', purchaseLink: '#' },
    { id: 'b-3', title: 'Design Basics for Everyone', author: 'Sample Author', price: 95, description: 'Colour, type and layout explained simply, with examples you can use the same day.', coverColor: '#2E5A88', purchaseLink: '#' },
    { id: 'b-4', title: 'Excel for Business Decisions', author: 'Sample Author', price: 140, description: 'Formulas, tables and charts that turn business data into decisions.', coverColor: '#7A5A1E', purchaseLink: '#' },
    { id: 'b-5', title: 'Python in Plain English', author: 'Sample Author', price: 160, description: 'A friendly first programming book — no experience needed.', coverColor: '#0D213D', purchaseLink: '#' },
    { id: 'b-6', title: 'Speak Up: Professional Communication', author: 'Sample Author', price: 85, description: 'Writing, presenting and meeting skills for the modern workplace.', coverColor: '#CFA347', purchaseLink: '#' },
  ],
  students: [
    {
      id: 'st-1', studentId: 'HDI-2026-001', name: 'Ama Serwaa', email: 'ama.serwaa@example.com', phone: '+233 24 000 0001',
      enrolled: ['c-marketing', 'c-web'],
      progress: [
        { courseId: 'c-marketing', completedLessons: ['c-marketing-w1-l1', 'c-marketing-w1-l2', 'c-marketing-w2-l1', 'c-marketing-w2-l2'], lastLessonId: 'c-marketing-w2-l2' },
        { courseId: 'c-web', completedLessons: ['c-web-w1-l1'], lastLessonId: 'c-web-w1-l1' },
      ],
    },
    {
      id: 'st-2', studentId: 'HDI-2026-002', name: 'Kwame Mensah', email: 'kwame.mensah@example.com', phone: '+233 24 000 0002',
      enrolled: ['c-design'],
      progress: [{ courseId: 'c-design', completedLessons: ['c-design-w1-l1', 'c-design-w1-l2', 'c-design-w2-l1', 'c-design-w2-l2', 'c-design-w3-l1'], lastLessonId: 'c-design-w3-l1' }],
    },
    {
      id: 'st-3', studentId: 'HDI-2026-003', name: 'Efua Boateng', email: 'efua.boateng@example.com', phone: '+233 24 000 0003',
      enrolled: ['c-data'],
      progress: [{ courseId: 'c-data', completedLessons: ['c-data-w1-l1', 'c-data-w1-l2'], lastLessonId: 'c-data-w1-l2' }],
    },
    {
      id: 'st-4', studentId: 'HDI-2026-004', name: 'Kofi Asante', email: 'kofi.asante@example.com', phone: '+233 24 000 0004',
      enrolled: ['c-python', 'c-business'],
      progress: [
        { courseId: 'c-python', completedLessons: ['c-python-w1-l1', 'c-python-w1-l2', 'c-python-w2-l1', 'c-python-w2-l2', 'c-python-w3-l1', 'c-python-w3-l2', 'c-python-w4-l1', 'c-python-w4-l2'], lastLessonId: 'c-python-w4-l2' },
        { courseId: 'c-business', completedLessons: [], lastLessonId: undefined },
      ],
    },
  ],
  submissions: [
    { id: 'sub-1', studentId: 'st-1', studentName: 'Ama Serwaa', courseId: 'c-marketing', weekId: 'c-marketing-w2', kind: 'assignment', title: 'Assignment 1: Apply Social media marketing', text: 'Sample submission: a short plan for a local shop\'s social media week, with three post ideas and a simple budget.', submittedAt: '2026-12-08', grade: 82, feedback: 'Good plan with clear post ideas. Next time, add posting times and one measure of success for each post.', marked: true },
    { id: 'sub-2', studentId: 'st-4', studentName: 'Kofi Asante', courseId: 'c-python', weekId: 'c-python-w2', kind: 'assignment', title: 'Assignment 1: Apply Control flow', text: 'Sample submission: a programme that sorts a list of student scores and prints the top three.', submittedAt: '2026-12-06', grade: 88, feedback: 'Works well. Add comments to your code so another reader can follow it.', marked: true },
    { id: 'sub-3', studentId: 'st-2', studentName: 'Kwame Mensah', courseId: 'c-design', weekId: 'c-design-w2', kind: 'assignment', title: 'Assignment 1: Apply Colour & typography', text: 'Sample submission: a flyer for a community event using two fonts and a three-colour palette.', submittedAt: '2026-12-09', marked: false },
    { id: 'sub-4', studentId: 'st-4', studentName: 'Kofi Asante', courseId: 'c-python', weekId: 'c-python-w4', kind: 'assignment', title: 'Final assignment: Course project', text: 'Sample submission: a small Python programme that records daily sales and prints a weekly summary.', submittedAt: '2026-12-07', grade: 90, feedback: 'Excellent work — clean code and a clear summary. You are recommended for a certificate.', marked: true },
    { id: 'sub-5', studentId: 'st-2', studentName: 'Kwame Mensah', courseId: 'c-design', weekId: 'c-design-w3', kind: 'quiz', title: 'Quiz 1: Weeks 1–3 review', text: 'Answers: Q1 — Option B, Q2 — Plan first, Q3 — The checklist.', submittedAt: '2026-12-09', marked: false },
    { id: 'sub-6', studentId: 'st-4', studentName: 'Kofi Asante', courseId: 'c-python', weekId: 'c-python-w3', kind: 'quiz', title: 'Quiz 1: Weeks 1–3 review', text: 'Answers: Q1 — Option A, Q2 — Plan first, Q3 — The review step.', submittedAt: '2026-12-06', grade: 92, feedback: 'Strong result — 3 of 3 correct.', marked: true },
  ],
  announcements: [
    { id: 'an-1', title: 'Welcome to the new term', body: 'Classes for the new term begin this week. Check your dashboard for your course weeks and assignments.', date: '2026-12-08', audience: 'Everyone' },
    { id: 'an-2', title: 'Assignment marking this Friday', body: 'Instructors will return marked assignments and feedback by Friday. Grades appear in your dashboard only after marking.', date: '2026-12-09', audience: 'All students' },
    { id: 'an-3', title: 'Bookstore: new titles added', body: 'Six new study guides are now listed in the bookstore, including Python and design titles.', date: '2026-12-10', audience: 'Everyone' },
  ],
  enquiries: [
    { id: 'en-1', name: 'Abena Osei', email: 'abena.osei@example.com', message: 'Hello, I would like to know when the next Digital Marketing course starts and how to enrol.', date: '2026-12-09', read: false },
    { id: 'en-2', name: 'Daniel Tetteh', email: 'daniel.tetteh@example.com', message: 'Do you offer weekend classes for the Web Development course?', date: '2026-12-08', read: true },
  ],
  enrolments: [
    { id: 'er-1', studentName: 'Ama Serwaa', courseId: 'c-marketing', method: 'MTN Mobile Money', amount: 1200, status: 'Confirmed', date: '2026-12-01' },
    { id: 'er-2', studentName: 'Ama Serwaa', courseId: 'c-web', method: 'Visa', amount: 1500, status: 'Confirmed', date: '2026-12-03' },
    { id: 'er-3', studentName: 'Kwame Mensah', courseId: 'c-design', method: 'Telecel Cash', amount: 950, status: 'Confirmed', date: '2026-12-02' },
    { id: 'er-4', studentName: 'Efua Boateng', courseId: 'c-data', method: 'AT Money', amount: 1400, status: 'Confirmed', date: '2026-12-04' },
    { id: 'er-5', studentName: 'Kofi Asante', courseId: 'c-python', method: 'MTN Mobile Money', amount: 1300, status: 'Confirmed', date: '2026-12-05' },
    { id: 'er-6', studentName: 'Kofi Asante', courseId: 'c-business', method: 'Mastercard', amount: 800, status: 'Pending', date: '2026-12-09' },
  ],
  payments: [
    { id: 'pay-1', studentName: 'Ama Serwaa', courseId: 'c-marketing', method: 'MTN Mobile Money', amount: 1200, status: 'Verified', date: '2026-12-01' },
    { id: 'pay-2', studentName: 'Ama Serwaa', courseId: 'c-web', method: 'Visa', amount: 1500, status: 'Verified', date: '2026-12-03' },
    { id: 'pay-3', studentName: 'Kwame Mensah', courseId: 'c-design', method: 'Telecel Cash', amount: 950, status: 'Verified', date: '2026-12-02' },
    { id: 'pay-4', studentName: 'Efua Boateng', courseId: 'c-data', method: 'AT Money', amount: 1400, status: 'Verified', date: '2026-12-04' },
    { id: 'pay-5', studentName: 'Kofi Asante', courseId: 'c-python', method: 'MTN Mobile Money', amount: 1300, status: 'Verified', date: '2026-12-05' },
    { id: 'pay-6', studentName: 'Kofi Asante', courseId: 'c-business', method: 'Mastercard', amount: 800, status: 'Pending', date: '2026-12-09' },
  ],
  certificates: [
    { id: 'cert-1', certId: 'HDI-CERT-2026-0001', studentId: 'st-4', studentName: 'Kofi Asante', courseId: 'c-python', courseTitle: 'Introduction to Python Programming', instructorName: 'Kofi Agyeman', status: 'Issued', issuedDate: '2026-12-08' },
    { id: 'cert-2', certId: 'HDI-CERT-2026-0002', studentId: 'st-1', studentName: 'Ama Serwaa', courseId: 'c-marketing', courseTitle: 'Digital Marketing Fundamentals', instructorName: 'Akosua Frimpong', status: 'Pending approval' },
    { id: 'cert-3', certId: 'HDI-CERT-2026-0003', studentId: 'st-2', studentName: 'Kwame Mensah', courseId: 'c-design', courseTitle: 'Graphic Design Essentials', instructorName: 'Adwoa Mensah', status: 'Draft' },
  ],
};

export const HERO_IMAGE = UNSPLASH.campus;
export const ABOUT_IMAGE = UNSPLASH.classroom;
export const STUDY_IMAGE = UNSPLASH.study;

export function courseById(data: StoreData, id: string): Course | undefined {
  return data.courses.find((c) => c.id === id);
}
export function instructorById(data: StoreData, id: string): Instructor | undefined {
  return data.instructors.find((i) => i.id === id);
}
export function studentById(data: StoreData, id: string): Student | undefined {
  return data.students.find((s) => s.id === id);
}
export function courseProgress(student: Student, courseId: string): StudentProgress {
  return student.progress.find((p) => p.courseId === courseId) ?? { courseId, completedLessons: [] };
}
export function courseTotalLessons(course: Course): number {
  return course.modules.reduce((n, w) => n + w.lessons.length, 0);
}
export function coursePercent(student: Student, course: Course): number {
  const total = courseTotalLessons(course);
  if (!total) return 0;
  const done = courseProgress(student, course.id).completedLessons.length;
  return Math.round((done / total) * 100);
}
// A week is open when every earlier week is fully complete (all lessons done
// and its assignment/quiz submitted). Week 1 is always open.
export function weekOpen(student: Student, course: Course, weekNumber: number, submissions: Submission[]): boolean {
  if (weekNumber <= 1) return true;
  const prog = courseProgress(student, course.id);
  for (const w of course.modules) {
    if (w.number >= weekNumber) break;
    const lessonsDone = w.lessons.every((l) => prog.completedLessons.includes(l.id));
    if (!lessonsDone) return false;
    if (w.assignment && !findSubmission(submissions, student.id, course.id, w.id, 'assignment')) return false;
    if (w.quiz && !findSubmission(submissions, student.id, course.id, w.id, 'quiz')) return false;
  }
  return true;
}
export function findSubmission(submissions: Submission[], studentId: string, courseId: string, weekId: string, kind: 'assignment' | 'quiz'): Submission | undefined {
  return submissions.find((s) => s.studentId === studentId && s.courseId === courseId && s.weekId === weekId && s.kind === kind && s.submittedAt);
}
export function formatGHS(n: number): string {
  return `GH₵${n.toLocaleString('en-GH')}`;
}
