'use client';

import { useState } from 'react';
import Link from 'next/link';
import { addEnquiry, useStore } from '../../lib/store';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';

export default function ContactPage() {
  const [data, update] = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    update(addEnquiry(data, { name: name.trim(), email: email.trim(), message: message.trim() }));
    setSent(true);
  }

  return (
    <>
      <div className="demo-banner">
        Demo preview — the courses, instructors and books shown are <b>samples</b>. Hills&apos; real content replaces them at kickoff.
      </div>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <p className="eyebrow">Contact</p>
          <h1>Talk to Hills Digital Institute</h1>
          <p>Questions about a course, enrolment or payment? Send us a message and we will get back to you.</p>
        </section>

        <section className="section">
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Our details</h3>
              <p>
                <strong>Phone</strong>
                <br />
                {data.site.phone}
              </p>
              <p>
                <strong>Email</strong>
                <br />
                {data.site.email}
              </p>
              <p>
                <strong>Location</strong>
                <br />
                {data.site.location}
              </p>
              <p>
                The best way to reach us is by email or phone during working hours. For course questions, you can also
                browse the <Link href="/courses" style={{ color: 'var(--navy)', fontWeight: 700 }}>course catalogue</Link>{' '}
                first — every course lists its duration, level, price and instructor.
              </p>
            </div>

            <div>
              {sent ? (
                <div className="form-success">
                  <strong>Message sent</strong>
                  <p>
                    Thank you, {name.trim()}. Your enquiry has been sent to Hills Digital Institute and will be
                    answered at {data.site.email}. We will reply to {email.trim()}.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    style={{ marginTop: 12 }}
                    onClick={() => {
                      setName('');
                      setEmail('');
                      setMessage('');
                      setSent(false);
                    }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="form-card" style={{ maxWidth: 'none', margin: 0 }} onSubmit={handleSubmit}>
                  <label>
                    <span>Your name</span>
                    <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
                  </label>
                  <label>
                    <span>Email</span>
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                  </label>
                  <label>
                    <span>Message</span>
                    <textarea
                      rows={6}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help?"
                    />
                  </label>
                  <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                    Send enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
