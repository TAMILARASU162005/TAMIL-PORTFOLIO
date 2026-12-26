import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  MapPin,
  Send,
  Copy,
  Check,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import SectionHeader from '../components/SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [copiedKey, setCopiedKey] = useState('');
  const [preparedMailto, setPreparedMailto] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(`[Portfolio] ${formData.subject.trim()}`);
    const plainBody = `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nSubject: ${formData.subject.trim()}\n\n${formData.message.trim()}`;
    const body = encodeURIComponent(plainBody);
    const mailtoUrl = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;

    setPreparedMailto({ url: mailtoUrl, plainText: plainBody });
    window.location.href = mailtoUrl;
  };

  const contactItems = [
    {
      key: 'email',
      label: 'Email',
      value: PROFILE.contact.email,
      href: `mailto:${PROFILE.contact.email}`,
      icon: Mail,
      copyValue: PROFILE.contact.email,
      external: false,
    },
    {
      key: 'phone',
      label: 'Phone',
      value: PROFILE.contact.phone,
      href: PROFILE.contact.phoneHref,
      icon: Phone,
      copyValue: PROFILE.contact.phone,
      external: false,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/tamil-arasu-s-64291226b',
      href: PROFILE.contact.linkedin,
      icon: Linkedin,
      copyValue: PROFILE.contact.linkedin,
      external: true,
    },
    {
      key: 'github',
      label: 'GitHub',
      value: 'github.com/TAMILARASU162005',
      href: PROFILE.contact.github,
      icon: Github,
      copyValue: PROFILE.contact.github,
      external: true,
    },
  ];

  return (
    <section id="contact" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="INITIATE COLLABORATION"
          sectionIndex="08"
          whiteTitle="LET'S BUILD SOMETHING"
          accentTitle="AMAZING"
          subtitle="Available for Full Stack Development, AI Engineering, Python ETL, and Data Analytics opportunities. Reach out directly via email, phone, or social channels."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-panel spotlight-card rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#FF1744] uppercase">
                <MapPin className="h-4 w-4" />
                <span>{PROFILE.location}</span>
              </div>

              <p className="text-sm leading-relaxed text-[#A1A1AA]">
                Whether you&apos;re hiring for full-stack software roles, AI-driven web
                platforms, or data science &amp; BI dashboards, I&apos;d be glad to connect.
              </p>

              <div className="mt-6 space-y-3">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedKey === item.key;

                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#050505]/80 p-3.5 transition-colors hover:border-[#FF1744]/40"
                    >
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="flex min-w-0 flex-1 items-center gap-3 group"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FF1744]/35 bg-[#FF1744]/10 text-[#FF1744] transition-colors group-hover:bg-[#FF1744]/20">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase">
                            {item.label}
                          </div>
                          <div className="truncate text-sm font-medium text-white group-hover:text-[#FF1744] transition-colors">
                            {item.value}
                          </div>
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(item.key, item.copyValue)}
                        aria-label={`Copy ${item.label}`}
                        title={`Copy ${item.label}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#101014] text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-white"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form (No fake server delivery claims) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.2em] text-white uppercase">
                  COMPOSE MESSAGE
                </span>
                <span className="font-mono text-[10px] text-[#A1A1AA]">
                  DIRECT EMAIL DISPATCH
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs tracking-wider text-[#A1A1AA] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#FF1744]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF1744]">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs tracking-wider text-[#A1A1AA] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#FF1744]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF1744]">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs tracking-wider text-[#A1A1AA] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Role inquiry, project collaboration, or technical discussion"
                  className="w-full rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#8B5CF6]"
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF1744]">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs tracking-wider text-[#A1A1AA] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share details about your opportunity or project..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#8B5CF6]"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF1744]">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#A1A1AA]">
                  Validates inputs and opens your default email client addressed to{' '}
                  <span className="text-white">{PROFILE.contact.email}</span>.
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,23,68,0.28)] transition-all hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(255,23,68,0.42)]"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </div>

              {/* Honest Mailto Dispatch Helper (never pretends a backend sent it) */}
              {preparedMailto && (
                <div className="mt-6 rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 p-4">
                  <p className="text-xs leading-relaxed text-white/90 sm:text-sm">
                    Your draft has been prepared for your email app (this static
                    portfolio does not run a server mailer). If your email client did not
                    open automatically, use the direct actions below:
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={preparedMailto.url}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF1744] px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('draft', preparedMailto.plainText)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#101014] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#8B5CF6]"
                    >
                      {copiedKey === 'draft' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied Message</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Formatted Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
