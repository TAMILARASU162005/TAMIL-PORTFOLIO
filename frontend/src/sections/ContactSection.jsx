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
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import SectionHeader from '../components/SectionHeader';

const WEB3FORMS_ACCESS_KEY = '21948bfa-4a88-403e-a0b9-0322e4324fe7';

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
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
    if (submitStatus) {
      setSubmitStatus(null);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || 'New Portfolio Inquiry',
          message: formData.message.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Message sent successfully! I will get back to you soon.',
        });
        setFormData(INITIAL_FORM);
      } else {
        setSubmitStatus({
          type: 'error',
          message:
            data?.message ||
            'Failed to send message. Please try again or email me directly.',
        });
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Network error while sending message. Please try again or email me directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactItems = [
    {
      key: 'email',
      label: 'Email',
      value: PROFILE.contact.email,
      href: PROFILE.contact.emailHref,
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

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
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
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#101014] text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-white sm:h-8 sm:w-8"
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

          {/* Right Column: Validated Contact Form (Web3Forms API) */}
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
              <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />

              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.2em] text-white uppercase">
                  COMPOSE MESSAGE
                </span>
                <span className="font-mono text-[10px] text-[#A1A1AA]">
                  DIRECT INQUIRY FORM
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
                    className="w-full rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-base text-white placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#FF1744] sm:text-sm"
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
                    className="w-full rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-base text-white placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#FF1744] sm:text-sm"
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
                  className="w-full rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-base text-white placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#8B5CF6] sm:text-sm"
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
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-base text-white placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#8B5CF6] sm:text-sm"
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
                  Messages are delivered directly to{' '}
                  <span className="text-white">{PROFILE.contact.email}</span>.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,23,68,0.28)] transition-all hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(255,23,68,0.42)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100 sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>

              {submitStatus && (
                <div
                  role="status"
                  className={`mt-6 flex items-start gap-2.5 rounded-xl border p-4 text-xs leading-relaxed sm:text-sm ${submitStatus.type === 'success'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                    : 'border-[#FF1744]/40 bg-[#FF1744]/10 text-white/90'
                    }`}
                >
                  {submitStatus.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF1744]" />
                  )}
                  <span>
                    {submitStatus.message}
                    {submitStatus.type === 'error' && (
                      <>
                        {' '}
                        <a
                          href={PROFILE.contact.emailHref}
                          className="underline hover:text-[#FF1744]"
                        >
                          Email directly
                        </a>
                        .
                      </>
                    )}
                  </span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
