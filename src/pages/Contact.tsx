import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { person } from '../data/site';

const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

const empty = { name: '', email: '', subject: '', message: '' };
type Field = keyof typeof empty;
type Status = 'idle' | 'sending' | 'sent' | 'failed';

const check = (form: typeof empty) => {
  const errors: Partial<Record<Field, string>> = {};
  if (!form.name.trim()) errors.name = 'Enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Enter an email address like name@example.com.';
  if (!form.message.trim()) errors.message = 'Write a message.';
  return errors;
};

const Contact = () => {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const element = useRef<HTMLFormElement>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === 'sending') return;

    const found = check(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setStatus('idle');
      element.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) throw new Error('Email service is not configured');
      const { default: emailjs } = await import('@emailjs/browser');
      // These names match the existing EmailJS template.
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || `Portfolio message from ${form.name}`,
          message: form.message,
          reply_to: form.email,
        },
        { publicKey: PUBLIC_KEY }
      );
      setForm(empty);
      setStatus('sent');
    } catch (error) {
      setStatus('failed');
    }
  };

  const bind = (name: Field) => ({
    id: name,
    name,
    value: form[name],
    className: 'input mt-2',
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm({ ...form, [name]: event.target.value });
      if (errors[name]) setErrors({ ...errors, [name]: undefined });
      if (status === 'sent' || status === 'failed') setStatus('idle');
    },
  });

  const problem = (name: Field) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-2 text-small text-rust">
        {errors[name]}
      </p>
    );

  return (
    <div className="wrap fade">
      <header className="pt-16 sm:pt-24">
        <h1 tabIndex={-1} className="text-title">
          Contact
        </h1>
        <p className="mt-4 max-w-read text-subhead">{person.status}</p>
      </header>

      <div className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <dl className="space-y-5">
          <div>
            <dt className="text-small text-muted">Email</dt>
            <dd>
              <a className="link break-all" href={`mailto:${person.email}`}>
                {person.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-small text-muted">Elsewhere</dt>
            <dd className="flex gap-x-6">
              <a className="link" href={person.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a className="link" href={person.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-small text-muted">Location</dt>
            <dd className="mt-2">{person.location}</dd>
          </div>
        </dl>

        <form ref={element} onSubmit={submit} noValidate aria-labelledby="form-title" className="js-only max-w-read">
          <h2 id="form-title" className="text-heading">
            Send a message
          </h2>
          <div className="mt-6 space-y-6">
            <div>
              <label htmlFor="name">Name</label>
              <input type="text" autoComplete="name" required {...bind('name')} />
              {problem('name')}
            </div>
            <div>
              <label htmlFor="email">Your email</label>
              <input type="email" autoComplete="email" required {...bind('email')} />
              {problem('email')}
            </div>
            <div>
              <label htmlFor="subject">
                Subject <span className="text-muted">(optional)</span>
              </label>
              <input type="text" {...bind('subject')} />
            </div>
            <div>
              <label htmlFor="message">Message</label>
              <textarea rows={6} required {...bind('message')} />
              {problem('message')}
            </div>
          </div>
          <button type="submit" className="button mt-6" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending' : 'Send message'}
          </button>
          <div role="status" className="mt-4 min-h-[3rem]">
            {status === 'sending' && <p className="text-muted">Sending your message.</p>}
            {status === 'sent' && <p>Your message was sent. I will reply by email.</p>}
            {status === 'failed' && (
              <p>
                Your message was not sent. It is still in the form, or you can email me at{' '}
                <a className="link-inline" href={`mailto:${person.email}`}>
                  {person.email}
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
