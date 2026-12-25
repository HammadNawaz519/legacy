import { useState } from 'react';
import usePageMeta from '../lib/usePageMeta.js';
import Reveal from '../components/Reveal.jsx';
import { SITE } from '../config.js';

export default function Contact() {
  usePageMeta(
    `Contact — ${SITE.company}`,
    `Write to ${SITE.company}. We answer every real enquiry.`
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyMail = async () => {
    try { await navigator.clipboard.writeText(SITE.email); } catch { /* ignore */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject || 'Enquiry via legacy website')}&body=${encodeURIComponent(`${msg}\n\n— ${name} (${email})`)}`;

  const submit = e => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !msg.trim()) {
      setErr('Please fill in your name, email and message.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErr('That email address does not look valid — check it and try again.');
      return;
    }
    setErr('');
    setSent(true);
  };

  return (
    <section className="contact" aria-label="Contact">
      <div className="container">
        <div className="grid12">
          <div className="c-left">
            <Reveal as="div" className="label"><span className="tick">—</span> Contact / 01</Reveal>
            <Reveal delay={60}>
              <h1 className="display" style={{ fontSize: 'clamp(40px, 4.4vw, 64px)' }}>Write to us.</h1>
              <p className="inv">Product questions, feedback, or something else entirely. We read everything that lands here.</p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mailbox">
                <code>{SITE.email}</code>
                <button className={`copybtn ${copied ? 'done' : ''}`} onClick={copyMail}>
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="c-meta">
                <span><b>·</b> General enquiries</span>
                <span><b>·</b> Product feedback</span>
                <span><b>·</b> We reply within a few days</span>
              </div>
            </Reveal>
          </div>

          <div className="c-right">
            {sent ? (
              <Reveal className="form-success">
                <h3>Thanks, {name.split(' ')[0]}.</h3>
                <p>Your message is composed and ready to send. Nothing leaves this page until you do — that is deliberate, not a bug.</p>
                <a className="btn btn-primary" href={mailto}>Send with your email app <span className="arw">→</span></a>
              </Reveal>
            ) : (
              <Reveal delay={140}>
                <form className="form" onSubmit={submit} noValidate>
                  <div className="two form-row">
                    <div>
                      <label htmlFor="c-name">Name <span className="req">*</span></label>
                      <input id="c-name" value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="c-email">Email <span className="req">*</span></label>
                      <input id="c-email" type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
                    </div>
                  </div>
                  <div className="form-row">
                    <label htmlFor="c-subj">Subject <span style={{ color: 'var(--ink-2)', letterSpacing: 0, textTransform: 'none' }}>(optional)</span></label>
                    <input id="c-subj" value={subject} onChange={e => setSubject(e.target.value)} />
                  </div>
                  <div className="form-row">
                    <label htmlFor="c-msg">Message <span className="req">*</span></label>
                    <textarea id="c-msg" value={msg} onChange={e => setMsg(e.target.value)} />
                  </div>
                  {err && <p className="form-err" role="alert">{err}</p>}
                  <button type="submit" className="btn btn-primary">Send message <span className="arw">→</span></button>
                  <p className="fine" style={{ marginTop: 14 }}>Sending opens your own email app with the message ready — we keep the page free of hidden form uploads.</p>
                </form>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
