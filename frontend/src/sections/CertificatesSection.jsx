import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Calendar, ExternalLink, Maximize2, ShieldCheck, X } from 'lucide-react';
import { CERTIFICATES } from '../data/certificates';
import SectionHeader from '../components/SectionHeader';

const CATEGORIES = ['All', 'Cloud & AI', 'Job Simulations', 'Data & Programming'];

export default function CertificatesSection() {
  const [filter, setFilter] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  const filteredCerts = CERTIFICATES.filter((cert) => {
    if (filter === 'All') return true;
    return cert.filterGroup === filter;
  });

  return (
    <section id="certificates" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="VERIFIED LEARNING"
          sectionIndex="07"
          whiteTitle="CERTIFICATES &"
          accentTitle="CREDENTIALS"
          subtitle="Verified credentials across AWS cloud & AI, Oracle Cloud Infrastructure, Deloitte virtual job simulations, and GrowAI Python, SQL, Power BI, Excel & Data Analytics modules."
        />

        {/* Filter Pills */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-lg border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-all ${
                  filter === cat
                    ? 'border-[#FF1744] bg-gradient-to-r from-[#FF1744]/20 to-[#8B5CF6]/20 text-white shadow-[0_0_18px_rgba(255,23,68,0.2)]'
                    : 'border-white/10 bg-[#101014]/80 text-[#A1A1AA] hover:border-white/25 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs text-[#A1A1AA]">
            Showing <span className="text-white">{filteredCerts.length}</span> of{' '}
            {CERTIFICATES.length} verified certificates
          </span>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCerts.map((cert, idx) => {
            const isRed = cert.accent === 'red';

            return (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="glass-panel glass-panel-hover spotlight-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  {/* Real Certificate Thumbnail Preview */}
                  {cert.image ? (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      aria-label={`Inspect ${cert.title} certificate`}
                      className="group relative mb-4 block aspect-[16/11] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0e]"
                    >
                      <img
                        src={cert.image}
                        alt={`${cert.title} certificate issued by ${cert.issuer}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
                      <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-sm">
                        {cert.providerBadge}
                      </span>
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md border border-[#FF1744]/40 bg-black/80 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-sm transition-colors group-hover:border-[#FF1744] group-hover:bg-[#FF1744]/25">
                        <Maximize2 className="h-3 w-3 text-[#FF1744]" />
                        <span>Inspect</span>
                      </span>
                    </button>
                  ) : (
                    <div className="relative mb-4 flex h-36 items-center justify-center rounded-xl border border-white/[0.08] bg-[#07070b]">
                      <Award className="h-8 w-8 text-[#FF1744]" />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-block font-mono text-[10px] tracking-[0.18em] uppercase ${
                        isRed ? 'text-[#FF1744]' : 'text-[#8B5CF6]'
                      }`}
                    >
                      {cert.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#A1A1AA]">
                      <Calendar className="h-3 w-3" />
                      {cert.issuedDate}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-white sm:text-lg">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#A1A1AA]">Issued by {cert.issuer}</p>
                </div>

                {/* Footer Action Row */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA]">
                    <ShieldCheck
                      className={`h-3.5 w-3.5 ${
                        isRed ? 'text-[#FF1744]' : 'text-[#8B5CF6]'
                      }`}
                    />
                    {cert.verificationCode
                      ? `ID: ${cert.verificationCode}`
                      : 'Certificate Attached'}
                  </span>

                  <div className="flex items-center gap-2">
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-2.5 py-1.5 font-mono text-[10px] font-medium text-white transition-colors hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/20"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#FF1744]/40 bg-[#FF1744]/10 px-3 py-1.5 font-mono text-[10px] font-medium text-white transition-colors hover:border-[#FF1744] hover:bg-[#FF1744]/20"
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span>View</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* High-Res Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#FF1744]/35 p-4 sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#101014] text-[#A1A1AA] hover:border-[#FF1744]/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-12">
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#FF1744] uppercase">
                  {selectedCert.issuer} • {selectedCert.issuedDate}
                </span>
                <h4 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                  {selectedCert.title}
                </h4>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#050505]">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              {selectedCert.verificationCode && (
                <div className="mt-3 font-mono text-xs text-[#A1A1AA]">
                  Verification Code:{' '}
                  <span className="text-white">{selectedCert.verificationCode}</span>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
