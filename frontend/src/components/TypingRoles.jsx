import { useState, useEffect } from 'react';

export default function TypingRoles({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 65);
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1750);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 38);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((idx) => (idx + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex, roles]);

  const displayedText = roles[roleIndex].slice(0, charIndex);

  return (
    <div className="inline-flex min-h-[2.25rem] items-center gap-2 font-mono text-base font-medium tracking-wide sm:text-xl">
      <span className="text-[#FF1744]">&gt;_</span>
      <span className="bg-gradient-to-r from-white via-white to-[#A1A1AA] bg-clip-text text-transparent">
        {displayedText}
      </span>
      <span
        aria-hidden="true"
        className="inline-block h-5 w-[2px] animate-pulse bg-[#FF1744] shadow-[0_0_8px_#FF1744]"
      />
    </div>
  );
}
