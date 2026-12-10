import PortalShell, { type NavItem } from '../../components/portal/PortalShell';

const NAV: NavItem[] = [
  { href: '/student', label: 'Overview', icon: '▦' },
  { href: '/student/courses', label: 'My Courses', icon: '▶' },
  { href: '/student/assignments', label: 'Assignments', icon: '✎' },
  { href: '/student/announcements', label: 'Announcements', icon: '▤' },
  { href: '/student/certificates', label: 'Certificates', icon: '✦' },
  { href: '/student/support', label: 'Help & Support', icon: '?' },
];

export default function StudentLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <PortalShell role="student" portalLabel="Student dashboard" nav={NAV}>
      {children}
    </PortalShell>
  );
}
