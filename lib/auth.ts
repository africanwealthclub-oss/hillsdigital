// Demo-only logins for the client preview. These are NOT real security —
// they are checked client-side so the client can open the demo portals.
// Replace with real authentication before this becomes a production site.
//
// The demo student signs in as Ama Serwaa (sample student), the demo
// instructor as Akosua Frimpong (sample instructor), the demo admin as the
// institute administrator. Passwords are recorded in SIGNIN.md (not in the repo).

export const DEMO_LOGINS = {
  student: { email: 'student@hills.demo', password: 'hills-student', name: 'Ama Serwaa', sessionKey: 'hdi-student-session' },
  instructor: { email: 'instructor@hills.demo', password: 'hills-instructor', name: 'Akosua Frimpong', sessionKey: 'hdi-instructor-session' },
  admin: { email: 'admin@hills.demo', password: 'hills-admin', name: 'Administrator', sessionKey: 'hdi-admin-session' },
} as const;

export type PortalRole = 'student' | 'instructor' | 'admin';

export function isSignedIn(role: PortalRole): boolean {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(DEMO_LOGINS[role].sessionKey) === '1';
}

export function signIn(role: PortalRole, email: string, password: string): boolean {
  const login = DEMO_LOGINS[role];
  if (email.trim().toLowerCase() === login.email && password === login.password) {
    window.localStorage.setItem(login.sessionKey, '1');
    return true;
  }
  return false;
}

export function signOut(role: PortalRole) {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(DEMO_LOGINS[role].sessionKey);
}
