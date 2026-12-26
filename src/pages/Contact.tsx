import { useMemo, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { envelopeModel } from '../blocks/models';
import { Frame, useModel } from '../blocks/Stage';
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
  const gone = status === 'sent';
  useModel(useMemo(() => envelopeModel(gone ? 'sent' : 'waiting'), [gone]));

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
      <p id={`${name}-error`} className="mt-2 text-small font-semibold">
        {errors[name]}
      </p>
    );

  return (
    <div className="wrap grid gap-x-16 pb-20 lg:min-h-[calc(100svh-72px)] lg:grid-cols-12">
      <div className="contents lg:col-span-6 lg:block lg:pt-8">
        <header className="rise relative z-10 pt-4 lg:pt-0">
          <h1 tabIndex={-1} className="text-title">
            Write to me
          </h1>
          <p className="mt-4 max-w-read text-lead">{person.status}</p>
          <p className="mt-3 flex flex-wrap items-center gap-x-6">
            <a className="link break-all font-semibold" href={`mailto:${person.email}`}>
              {person.email}
            </a>
            <a className="link" href={person.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a className="link" href={person.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </p>
        </header>

        <form ref={element} onSubmit={submit} noValidate aria-label="Send a message" className="rise rise-2 js-only relative z-10 order-last mt-6 max-w-[36rem]">
          <div className="grid gap-5 sm:grid-cols-2">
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
            <div className="sm:col-span-2">
              <label htmlFor="subject">Subject (optional)</label>
              <input type="text" {...bind('subject')} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message">Message</label>
              <textarea rows={5} required {...bind('message')} />
              {problem('message')}
            </div>
          </div>
          <button type="submit" className="button mt-5" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending' : 'Send message'}
          </button>
          <div role="status" className="mt-4 min-h-[3rem]">
            {status === 'sending' && <p>Sending your message.</p>}
            {status === 'sent' && <p className="font-semibold">Your message was sent. I will reply by email.</p>}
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
      <Frame
        room="contact"
        alt={gone ? 'A large tick made of blocks.' : 'An airmail envelope made of blocks, closed with a red seal.'}
        className="mt-6 h-[17rem] lg:sticky lg:top-0 lg:col-span-6 lg:mt-0 lg:h-[calc(100svh-104px)]"
      />
    </div>
  );
};

export default Contact;
