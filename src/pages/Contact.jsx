import React, { useRef, useState } from 'react';
import { person } from '../data/site';
import { gsap, useMotion } from '../motion';
import { Letters, Out } from '../parts/Text';
import { pose, S } from '../scene/state';

const rules = {
  name: (value) => (value ? '' : 'Enter your name.'),
  email: (value) => (/^\S+@\S+\.\S+$/.test(value) ? '' : 'Enter an email address like name@example.com.'),
  message: (value) => (value ? '' : 'Write a message.'),
};

const Contact = () => {
  const page = useRef(null);
  const form = useRef(null);
  const turn = useRef(0);
  const [wrong, setWrong] = useState({});
  const [state, setState] = useState('ready');
  const [copied, setCopied] = useState(false);
  const value = (name) => form.current.elements.namedItem(name).value.trim();

  // The core starts in pieces and closes as the message takes shape.
  const close = () => {
    const done = Object.keys(rules).filter((name) => !rules[name](value(name))).length;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) pose({ open: [1.15, 0.75, 0.36, 0.01][done] }, 0.9);
  };

  useMotion(page, ({ wide }) => {
    const pick = gsap.utils.selector(page);
    document.documentElement.classList.add('ready');
    gsap.killTweensOf(S);
    Object.assign(S, { focus: 0, piece: 0, tint: -1, spin: 1, dim: wide ? 1 : 0.55, open: 2.4, band: 0, globe: 0 });
    pose(wide ? { x: 0.25, y: 0.79, size: 0.24, open: 1.15, lines: 0.5 } : { x: 0.9, y: 0.15, size: 0.09, open: 1.15, lines: 0 }, 1.8);
    gsap.from(pick('h1 .ch > span'), { yPercent: 115, duration: 1.1, stagger: 0.03, ease: 'expo.out', delay: 0.1 });
    gsap.from(pick('.form > *, .contact-ways'), { opacity: 0, y: 30, duration: 0.8, stagger: 0.07, ease: 'expo.out', delay: 0.4 });
  });

  const send = async (event) => {
    event.preventDefault();
    if (state === 'sending') return;
    const found = Object.fromEntries(Object.entries(rules).map(([name, rule]) => [name, rule(value(name))]));
    setWrong(found);
    const firstWrong = Object.keys(found).find((name) => found[name]);
    if (firstWrong) { form.current.elements.namedItem(firstWrong).focus(); return; }
    setState('sending');
    // An answer that comes after the visitor has typed or sent again no longer counts.
    const mine = (turn.current += 1);
    const say = (next) => { if (turn.current === mine) setState(next); };
    const late = setTimeout(() => say('late'), 15000);
    try {
      const [service, template, publicKey] = [process.env.REACT_APP_EMAILJS_SERVICE_ID, process.env.REACT_APP_EMAILJS_TEMPLATE_ID, process.env.REACT_APP_EMAILJS_PUBLIC_KEY];
      if (!service || !template || !publicKey) throw new Error('Email is not set up');
      const { default: emailjs } = await import('@emailjs/browser');
      // The template in EmailJS uses name and email for the sender and the reply address, and from_name and from_email in its text.
      const [name, email] = [value('name'), value('email')];
      await emailjs.send(service, template, { name, email, from_name: name, from_email: email, reply_to: email, subject: `Portfolio message from ${name}`, message: value('message') }, { publicKey });
      if (turn.current !== mine) return;
      form.current.reset();
      setState('sent');
      pose({ open: 0.01, spin: 9 }, 0.8).then(() => pose({ spin: 1, open: 0.16 }, 2));
    } catch { say('failed'); } finally { clearTimeout(late); }
  };
  const field = (name, label, props = {}, Tag = 'input') => (
    <div>
      <label htmlFor={name}>{label}</label>
      <Tag id={name} name={name} aria-invalid={Boolean(wrong[name]) || undefined} aria-describedby={wrong[name] ? `${name}-wrong` : undefined} onInput={() => { setWrong({ ...wrong, [name]: '' }); if (state !== 'sending') { turn.current += 1; setState('ready'); } close(); }} {...props} />
      {wrong[name] && <p className="wrong" id={`${name}-wrong`}>{wrong[name]}</p>}
    </div>
  );
  const copy = async () => { try { await navigator.clipboard.writeText(person.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); } };

  return (
    <section className="contact wrap" ref={page}>
      <div className="contact-say">
        <h1 tabIndex={-1} aria-label="Tell me what is broken"><Letters className="line">Tell me what</Letters><Letters className="line">is broken</Letters></h1>
        <p className="lead">Or what does not exist yet. {person.status}</p>
      </div>
      <form className="form" ref={form} onSubmit={send} noValidate>
        {field('name', 'Your name', { autoComplete: 'name' })}
        {field('email', 'Your email', { type: 'email', autoComplete: 'email' })}
        {field('message', 'Your message', { rows: 6 }, 'textarea')}
        <button className="button" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send message'}</button>
        <p role="status">{state === 'sent' ? 'Your message is on its way. Thank you.' : state === 'failed' ? 'The message was not sent. Your text is still here. Please email me instead.' : state === 'late' ? 'No answer after 15 seconds, so the message may not have been sent. Your text is still here. Please email me instead.' : ''}</p>
        <p className="contact-ways"><a className="link" href={`mailto:${person.email}`}>{person.email}</a><button type="button" className="copy" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button><Out href={person.linkedin}>LinkedIn</Out><Out href={person.github}>GitHub</Out></p>
      </form>
    </section>
  );
};
export default Contact;
