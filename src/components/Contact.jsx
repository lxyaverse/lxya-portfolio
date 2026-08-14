import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { personalInfo } from '../data/mock';

const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

const EMPTY = { name: '', email: '', subject: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ state: 'error', message: 'Name, email, and a message are required.' });
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus({
        state: 'error',
        message: 'The form is not configured right now. Email me directly and I will reply.'
      });
      return;
    }

    setStatus({ state: 'sending', message: '' });

    // Variable names match the existing EmailJS template.
    const params = {
      from_name: form.name,
      from_email: form.email,
      subject: form.subject || `Portfolio message from ${form.name}`,
      message: form.message,
      reply_to: form.email
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, { publicKey: PUBLIC_KEY });
      setForm(EMPTY);
      setStatus({ state: 'sent', message: 'Message sent. I usually reply within a day or two.' });
    } catch (error) {
      setStatus({
        state: 'error',
        message: 'That did not go through. Email me directly and it will reach me.'
      });
    }
  };

  const field =
    'w-full rounded-xl border border-rule bg-paper px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink-faint transition-colors focus:border-accent/70 focus:outline-none';

  return (
    <section id="contact" className="relative overflow-hidden bg-paper-alt py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number="06"
          label="Contact"
          title="Let's build something"
          watermark="Contact"
          intro="Open to internships, full-stack roles, and open-source collaboration. The fastest route is email, and I read everything that arrives."
        />

        <div className="mt-14 grid gap-6 sm:mt-16 lg:grid-cols-[1fr_1.2fr]">
          {/* details */}
          <div className="reveal card-paper flex flex-col justify-between p-7 sm:p-9">
            <div className="space-y-6">
              <a href={`mailto:${personalInfo.email}`} className="group flex items-start gap-4">
                <Mail className="mt-0.5 h-5 w-5 flex-none text-accent" aria-hidden="true" />
                <span>
                  <span className="label block">Email</span>
                  <span className="mt-1 block break-all text-[0.95rem] text-ink group-hover:text-accent">
                    {personalInfo.email}
                  </span>
                </span>
              </a>

              <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="group flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 flex-none text-accent" aria-hidden="true" />
                <span>
                  <span className="label block">Phone</span>
                  <span className="mt-1 block text-[0.95rem] text-ink group-hover:text-accent">
                    {personalInfo.phone}
                  </span>
                </span>
              </a>

              <p className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 flex-none text-accent" aria-hidden="true" />
                <span>
                  <span className="label block">Based in</span>
                  <span className="mt-1 block text-[0.95rem] text-ink">{personalInfo.location}</span>
                </span>
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-2.5 border-t border-rule/70 pt-7">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="chip-link"
              >
                <Github className="h-3 w-3" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="chip-link"
              >
                <Linkedin className="h-3 w-3" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="chip-link"
              >
                Resume
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* form */}
          <form onSubmit={handleSubmit} className="reveal card-paper p-7 sm:p-9" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="label mb-2 block">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Your name"
                  className={field}
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="label mb-2 block">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="you@company.com"
                  className={field}
                  required
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-subject" className="label mb-2 block">
                Subject <span className="normal-case tracking-normal text-ink-faint">(optional)</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={update('subject')}
                placeholder="Internship, freelance, collaboration"
                className={field}
              />
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="label mb-2 block">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                value={form.message}
                onChange={update('message')}
                placeholder="What are you working on?"
                className={`${field} resize-y`}
                required
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-accent" disabled={status.state === 'sending'}>
                {status.state === 'sending' ? 'Sending...' : 'Send message'}
                {status.state !== 'sending' && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              </button>

              <p
                aria-live="polite"
                className={`text-sm ${status.state === 'error' ? 'text-accent' : 'text-ink-muted'}`}
              >
                {status.message}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
