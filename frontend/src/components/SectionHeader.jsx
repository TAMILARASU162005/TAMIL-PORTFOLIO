import { motion } from 'framer-motion';

export default function SectionHeader({
  eyebrow,
  sectionIndex,
  whiteTitle,
  accentTitle,
  subtitle,
  align = 'left',
}) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55 }}
      className={`mb-12 ${isCenter ? 'text-center' : ''}`}
    >
      <div
        className={`mb-3 flex items-center gap-4 ${
          isCenter ? 'justify-center' : 'justify-between'
        }`}
      >
        <div className="inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.26em] text-[#FF1744] uppercase">
          <span className="tracking-tight text-[#FF1744]">///</span>
          <span>{eyebrow}</span>
        </div>
        {sectionIndex && (
          <span className="font-mono text-xs tracking-[0.22em] text-[#A1A1AA]/70">
            [{sectionIndex}]
          </span>
        )}
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight uppercase sm:text-4xl md:text-5xl">
        <span className="text-white">{whiteTitle} </span>
        <span className="bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] bg-clip-text text-transparent">
          {accentTitle}
        </span>
      </h2>

      <div
        className={`mt-4 flex items-center gap-3 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-[2px] w-14 bg-gradient-to-r from-[#FF1744] to-[#8B5CF6]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF1744] shadow-[0_0_10px_#FF1744]" />
        <span className="h-[1px] w-24 bg-white/10" />
      </div>

      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
