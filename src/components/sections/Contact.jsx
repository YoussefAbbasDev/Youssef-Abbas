import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../../data/profile';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

const inputClass = 'field';

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setStatus('sending');
    setMessage('');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === false) {
        throw new Error(data.message || 'The message could not be sent.');
      }

      setStatus('success');
      setMessage('Thanks — your message is on its way. I will get back to you soon.');
      form.reset();
    } catch (error) {
      setStatus('error');
      setMessage(error.message || 'Something went wrong. Email or message me on WhatsApp instead.');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section overflow-x-clip border-t border-line">
      <div className="shell">
        <SectionHeading
          index="06"
          label="Contact"
          title={
            <>
              Let&apos;s build something that <span className="text-accent">ships</span>.
            </>
          }
          description="A project, a role, or a question — message me on WhatsApp or send the form below."
          from="left"
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal x={-40}>
              <p className="eyebrow">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-3 block break-words text-[1.35rem] font-semibold leading-tight tracking-tight text-ink transition-colors hover:text-accent link-underline sm:text-3xl"
              >
                {profile.email}
              </a>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line px-4 text-xs font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {copied ? 'Copied' : 'Copy email'}
                </button>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent/90"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08} x={-32} className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              <div className="border-t border-line pt-4">
                <p className="eyebrow">Phone</p>
                <a
                  href={profile.phoneHref}
                  className="mt-2 flex items-center gap-2 text-sm transition-colors hover:text-accent"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {profile.phone}
                </a>
              </div>
              <div className="border-t border-line pt-4">
                <p className="eyebrow">Location</p>
                <p className="mt-2 flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                  {profile.location}
                </p>
              </div>
              <div className="border-t border-line pt-4">
                <p className="eyebrow">Availability</p>
                <p className="mt-2 flex items-center gap-2 text-sm">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  {profile.availability}
                </p>
              </div>
              <div className="border-t border-line pt-4">
                <p className="eyebrow">Reply time</p>
                <p className="mt-2 text-sm">Usually within a day</p>
              </div>
            </Reveal>

            <Reveal delay={0.14} x={-26} className="mt-10 border-t border-line pt-6">
              <p className="eyebrow">Elsewhere</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold transition-colors hover:border-accent hover:text-accent"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold transition-colors hover:border-accent hover:text-accent"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  Instagram
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} x={48} className="lg:col-span-7">
            <div className="border border-line bg-surface/60 p-5 sm:p-8">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">Send a message</h3>
                  <p className="mt-1 text-sm text-muted">I usually reply within a day.</p>
                </div>
              </div>

              <form
                className="mt-7 space-y-5"
                action="https://api.web3forms.com/submit"
                method="POST"
                onSubmit={handleSubmit}
              >
                <input type="hidden" name="access_key" value="bab78dcf-b328-4a7a-b6ef-35ee1cf0f22b" />
                <input
                  type="hidden"
                  name="subject"
                  value="New message from your portfolio"
                />
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="Name"
                      placeholder="Youssef's next client"
                      autoComplete="name"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="Email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      inputMode="email"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="Message"
                    rows="5"
                    placeholder="Tell me about the project, the role or the problem..."
                    className={`${inputClass} resize-none`}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>

                <p
                  role="status"
                  aria-live="polite"
                  className={`flex min-h-[20px] items-start gap-2 text-sm ${
                    status === 'success'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : status === 'error'
                        ? 'text-red-600 dark:text-red-400'
                        : 'sr-only'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : null}
                  {status === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : null}
                  {message}
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
