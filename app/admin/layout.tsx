import type { ReactNode } from 'react';
import PortalShell, { type NavItem } from '../../components/portal/PortalShell';

const NAV: NavItem[] = [
  { href: '/admin', label: 'Overview', icon: '▦' },
  { href: '/admin/students', label: 'Students', icon: '🎓' },
  { href: '/admin/instructors', label: 'Instructors', icon: '👥' },
  { href: '/admin/courses', label: 'Courses', icon: '📚' },
  { href: '/admin/enrolments', label: 'Enrolments', icon: '📝' },
  { href: '/admin/payments', label: 'Payments', icon: '💳' },
  { href: '/admin/marking', label: 'Marking', icon: '✏️' },
  { href: '/admin/announcements', label: 'Announcements', icon: '📣' },
  { href: '/admin/bookstore', label: 'Bookstore', icon: '📖' },
  { href: '/admin/certificates', label: 'Certificates', icon: '🏅' },
  { href: '/admin/reports', label: 'Reports', icon: '📊' },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <PortalShell role="admin" portalLabel="Admin dashboard" nav={NAV}>
      {children}
    </PortalShell>
  );
}
