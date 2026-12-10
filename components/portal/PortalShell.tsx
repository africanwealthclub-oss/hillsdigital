// Shared portal shell for /student, /instructor and /admin.
// LESSON from the Franic demo (Dec 10): the login gate lives in this layout,
// which stays mounted while the user moves between portal pages — so signing
// in once keeps the session for the whole portal visit. The session is stored
// in localStorage, and the gate reads it on mount. Never gate inside
// individual pages, or navigation bounces back to the login screen.
'use client';

import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LOGO_SRC } from '../../lib/logo';
import { DEMO_LOGINS, isSignedIn, signIn, signOut, type PortalRole } from '../../lib/auth';

export type NavItem = { href: string; label: string; icon: string };

export default function PortalShell({
  role,
  portalLabel,
  nav,
  children,
}: {
  role: PortalRole;
  portalLabel: string;
  nav: NavItem[];
  children: ReactNode;
}) {
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);
  const [sideOpen, setSideOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setAuthed(isSignedIn(role));
    setChecked(true);
  }, [role]);

  // While the session check runs, show the login form: it is the safe
  // default, it renders on the server, and it flips to the shell the moment
  // a stored session is found. Never render null here — a blank server
  // response looks like a broken page.
  if (!checked) return <LoginForm role={role} portalLabel={portalLabel} onSignedIn={() => setAuthed(true)} />;
  if (!authed) return <LoginForm role={role} portalLabel={portalLabel} onSignedIn={() => setAuthed(true)} />;

  const login = DEMO_LOGINS[role];
  return (
    <div className="portal">
      <aside className={`portal-side${sideOpen ? ' open' : ''}`}>
        <Link href={role === 'admin' ? '/admin' : role === 'student' ? '/student' : '/instructor'} className="portal-brand" onClick={() => setSideOpen(false)}>
          <img src={LOGO_SRC} alt="Hills Digital Institute logo" />
          <span>
            <b>Hills Digital Institute</b>
            <small>{portalLabel}</small>
          </span>
        </Link>
        <nav className="portal-nav">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? 'active' : ''}
              onClick={() => setSideOpen(false)}
            >
              <span aria-hidden>{item.icon}</span> {item.label}
            </Link>
          ))}
        </nav>
        <div className="portal-side-foot">
          <Link href="/" onClick={() => setSideOpen(false)}>← View live site</Link>
          <button
            onClick={() => {
              signOut(role);
              setAuthed(false);
            }}
          >
            Sign out ({login.name})
          </button>
        </div>
      </aside>
      <div className="portal-main">
        <div className="portal-top">
          <div>
            <h1>{portalLabel}</h1>
            <p>Signed in as {login.name} · Demo preview</p>
          </div>
          <Link href="/" className="btn btn-outline btn-sm">
            View live site
          </Link>
        </div>
        <main className="portal-body">{children}</main>
      </div>
      <button className="menu-fab" aria-label="Menu" onClick={() => setSideOpen(!sideOpen)}>
        ☰
      </button>
    </div>
  );
}

function LoginForm({ role, portalLabel, onSignedIn }: { role: PortalRole; portalLabel: string; onSignedIn: () => void }) {
  const login = DEMO_LOGINS[role];
  const [email, setEmail] = useState<string>(login.email);
  const [password, setPassword] = useState<string>(login.password);
  const [error, setError] = useState('');

  function submit(e: FormEvent) {
    e.preventDefault();
    if (signIn(role, email, password)) {
      onSignedIn();
    } else {
      setError('Those details do not match the demo login. The demo details are filled in below — just click Sign in.');
    }
  }

  return (
    <div className="login-wrap">
      <div className="login-card">
        <img src={LOGO_SRC} alt="Hills Digital Institute logo" />
        <h1>{portalLabel}</h1>
        <p>Sign in to the Hills Digital Institute demo. This is a preview login for the demonstration only.</p>
        {error && <div className="login-err">{error}</div>}
        <form onSubmit={submit}>
          <label>
            <span>Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            <span>Password</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>
          <button className="btn btn-gold" type="submit">
            Sign in
          </button>
        </form>
        <div className="demo-note">
          <b>Demo login — pre-filled.</b> Just click “Sign in”. This login is checked in your browser only for the preview;
          real accounts and secure sign-in replace it in the finished platform.
        </div>
      </div>
    </div>
  );
}
