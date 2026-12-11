import { FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    subject: string;
    message: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_OWNER.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      return;
    }
    setSubmittedData({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
  };

  const buildMailtoHref = () => {
    if (!submittedData) return `mailto:${PORTFOLIO_OWNER.email}`;
    const body = `Name: ${submittedData.name}\nEmail: ${submittedData.email}\n\n${submittedData.message}`;
    return `mailto:${PORTFOLIO_OWNER.email}?subject=${encodeURIComponent(
      submittedData.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleReset = () => {
    setSubmittedData(null);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="py-16 bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] md:tracking-[-0.5px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Get in Touch
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Have an opportunity, collaboration idea, or research discussion in mind?
              Feel free to get in touch!
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
              <a
                href={`mailto:${PORTFOLIO_OWNER.email}`}
                className="flex items-center gap-gutter-md min-w-0 flex-1 hover:opacity-85 transition-opacity"
              >
                <Mail
                  className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Email
                  </p>
                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface dark:text-dark-on-surface truncate">
                    {PORTFOLIO_OWNER.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email address"
                className="w-9 h-9 shrink-0 rounded-md border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-light-primary dark:text-dark-primary" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
              <MapPin
                className="w-5 h-5 text-light-secondary dark:text-dark-secondary shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Location
                </p>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface dark:text-dark-on-surface">
                  {PORTFOLIO_OWNER.location}
                </p>
              </div>
            </div>

            <a
              href={PORTFOLIO_OWNER.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change"
            >
              <Linkedin
                className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  LinkedIn
                </p>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface dark:text-dark-on-surface">
                  {PORTFOLIO_OWNER.linkedinHandle}
                </p>
              </div>
            </a>

            <a
              href={PORTFOLIO_OWNER.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change"
            >
              <Github
                className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  GitHub
                </p>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface dark:text-dark-on-surface">
                  {PORTFOLIO_OWNER.githubHandle}
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 p-gutter-lg md:p-gutter-xl rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm">
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-gutter-md py-2.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline font-body text-[15px] leading-[24px] focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-secondary/30 dark:focus:ring-dark-secondary/30 outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-gutter-md py-2.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline font-body text-[15px] leading-[24px] focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-secondary/30 dark:focus:ring-dark-secondary/30 outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                Subject
              </span>
              <input
                type="text"
                name="subject"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Research collaboration, data analytics role, or inquiry"
                className="w-full px-gutter-md py-2.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline font-body text-[15px] leading-[24px] focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-secondary/30 dark:focus:ring-dark-secondary/30 outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                Message
              </span>
              <textarea
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full px-gutter-md py-2.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline font-body text-[15px] leading-[24px] focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-secondary/30 dark:focus:ring-dark-secondary/30 outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-sm font-semibold hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary whitespace-nowrap cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>

              {submittedData && (
                <div
                  role="status"
                  className="flex flex-wrap items-center gap-3 text-xs font-body text-light-primary dark:text-dark-primary"
                >
                  <span>Inquiry ready to send.</span>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1 font-semibold underline underline-offset-4"
                  >
                    <span>Open Email Client</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
