/// <reference types="vite/client" />
import React, { useState } from 'react';

interface ContactFormProps {
  variant?: 'section' | 'modal';
}

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'error';

const TOPICS = [
  'Project / Freelance',
  'Collaboration',
  'Job / Internship',
  'Just saying hi',
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INPUT_CLASS =
  'w-full bg-[#1b191f] border border-white/10 focus:border-[#a796bd] rounded-xl px-4 py-3 text-sm text-[#efecf4] placeholder:text-[#c4bed0]/40 focus:outline-none transition-colors';

const LABEL_CLASS =
  'block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#a796bd] mb-2';

const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim();

/**
 * Shared contact inquiry form backed by Web3Forms (when configured) or FormSubmit AJAX with a prominent mailto fallback.
 */
export const ContactForm: React.FC<ContactFormProps> = ({ variant = 'section' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState('');

  const buildMailtoHref = () => {
    const trimmedName = name.trim() || 'Someone';
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const subject = `Portfolio inquiry: ${topic} — ${trimmedName}`;
    const bodyLines = [
      `Name: ${trimmedName}`,
      trimmedEmail ? `Email: ${trimmedEmail}` : null,
      `Topic: ${topic}`,
      '',
      trimmedMessage,
    ].filter((line): line is string => line !== null);
    return `mailto:bantarip4@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!trimmedMessage) {
      setErrorMsg('Please write a short message.');
      return;
    }

    if (honey.trim()) {
      setSubmittedName(trimmedName);
      setStatus('sent');
      return;
    }

    setStatus('submitting');

    try {
      const subject = `Portfolio inquiry: ${topic} — ${trimmedName}`;

      if (WEB3FORMS_KEY) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject,
            from_name: trimmedName,
            name: trimmedName,
            email: trimmedEmail,
            topic,
            message: trimmedMessage,
            botcheck: '',
          }),
        });

        let data: { success?: boolean; message?: string } | null = null;
        try {
          data = await res.json();
        } catch {
          data = null;
        }

        if (!res.ok || data?.success !== true) {
          throw new Error(data?.message || 'Web3Forms submission failed');
        }
      } else {
        const res = await fetch('https://formsubmit.co/ajax/bantarip4@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            topic,
            message: trimmedMessage,
            _subject: subject,
            _template: 'table',
            _captcha: 'false',
            _honey: '',
          }),
        });

        let data: { success?: boolean | string; message?: string } | null = null;
        try {
          data = await res.json();
        } catch {
          data = null;
        }

        if (!res.ok || data?.success === false || data?.success === 'false') {
          throw new Error(data?.message || 'FormSubmit submission failed');
        }
      }

      setSubmittedName(trimmedName);
      setStatus('sent');
    } catch {
      setStatus('error');
      setErrorMsg('Direct form relay is currently unreachable. Click below to send this exact message via your email app.');
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic(TOPICS[0]);
    setMessage('');
    setHoney('');
    setErrorMsg(null);
    setSubmittedName('');
    setStatus('idle');
  };

  if (status === 'sent') {
    return (
      <div className="rounded-xl bg-[#1b191f] border border-white/10 p-6 sm:p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-300 mx-auto flex items-center justify-center">
          <span className="material-symbols-outlined text-2xl">check</span>
        </div>
        <div className="space-y-1.5">
          <h3 className="font-anton text-2xl uppercase tracking-wide text-[#efecf4]">
            Message sent
          </h3>
          <p className="text-sm text-[#c4bed0]/80">
            Thanks, {submittedName}. I&apos;ll get back to you within 24 hours.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center gap-2 bg-[#2a2630] hover:bg-[#342f3d] text-[#efecf4] font-mono-tech text-xs uppercase tracking-[0.16em] px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={variant === 'modal' ? 'space-y-4' : 'space-y-5'}>
      {/* Honeypot trap */}
      <input
        type="text"
        name="_honey"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`contact-name-${variant}`} className={LABEL_CLASS}>
            Name
          </label>
          <input
            id={`contact-name-${variant}`}
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor={`contact-email-${variant}`} className={LABEL_CLASS}>
            Email
          </label>
          <input
            id={`contact-email-${variant}`}
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <span className={LABEL_CLASS}>What do you need?</span>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((item) => {
            const isSelected = topic === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setTopic(item)}
                className={`px-3.5 py-2 rounded-xl font-mono-tech text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#6c5d7e] text-[#f5f2f9] font-medium'
                    : 'bg-[#2a2630] hover:bg-[#342f3d] text-[#c4bed0]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor={`contact-message-${variant}`} className={LABEL_CLASS}>
          Message
        </label>
        <textarea
          id={`contact-message-${variant}`}
          name="message"
          required
          rows={variant === 'modal' ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me a bit about what you're building or what you'd like to talk about..."
          className={`${INPUT_CLASS} resize-y`}
        />
      </div>

      {errorMsg && (
        <div className="rounded-xl bg-rose-500/10 border border-rose-400/20 px-4 py-3.5 text-xs text-rose-200 space-y-3">
          <p>{errorMsg}</p>
          {status === 'error' && (
            <a
              href={buildMailtoHref()}
              className="inline-flex items-center gap-2 bg-[#efecf4] hover:bg-[#b5a3cd] text-[#1b191f] font-mono-tech text-[11px] uppercase tracking-wider font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              <span>Send via Email App</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#6c5d7e] hover:bg-[#7d6c91] disabled:opacity-60 text-[#f5f2f9] font-mono-tech text-xs uppercase tracking-[0.18em] px-6 py-3.5 rounded-xl transition-colors cursor-pointer"
      >
        <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
        <span className="material-symbols-outlined text-sm">
          {status === 'submitting' ? 'hourglass_top' : 'arrow_forward'}
        </span>
      </button>
    </form>
  );
};
