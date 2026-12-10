import Link from 'next/link';
import { LOGO_SRC } from '../lib/logo';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <img src={LOGO_SRC} alt="Hills Digital Institute logo" />
          <p>
            Hills Digital Institute — practical, career-focused digital education.
            Practical Learning. Professional Growth. Greater Opportunities.
          </p>
        </div>
        <div className="footer-col">
          <h3>Explore</h3>
          <Link href="/courses">Course catalogue</Link>
          <Link href="/instructors">Instructors</Link>
          <Link href="/bookstore">Bookstore</Link>
          <Link href="/enrol">Enrol</Link>
        </div>
        <div className="footer-col">
          <h3>Portals</h3>
          <Link href="/student">Student dashboard</Link>
          <Link href="/instructor">Instructor portal</Link>
          <Link href="/admin">Admin dashboard</Link>
          <Link href="/verify">Verify a certificate</Link>
        </div>
        <div className="footer-col">
          <h3>Contact</h3>
          <span>Accra, Ghana</span>
          <span>info@hillsdigitalinstitute.edu.gh</span>
          <span>+233 20 000 0000</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Hills Digital Institute. All rights reserved.</span>
        <span>Demo preview — sample courses, instructors and books shown.</span>
      </div>
    </footer>
  );
}
