import PortalShell, { type NavItem } from '../../components/portal/PortalShell';

const NAV: NavItem[] = [
  { href: '/instructor', label: 'Overview', icon: '▦' },
  { href: '/instructor/courses', label: 'My Courses', icon: '▶' },
  { href: '/instructor/marking', label: 'Marking', icon: '✎' },
  { href: '/instructor/students', label: 'Students', icon: '▤' },
];

export default function InstructorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <PortalShell role="instructor" portalLabel="Instructor portal" nav={NAV}>
      {children}
    </PortalShell>
  );
}
