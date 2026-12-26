/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        surface: '#101014',
        'surface-elevated': '#15151C',
        neon: {
          red: '#FF1744',
          purple: '#8B5CF6',
        },
        muted: '#A1A1AA',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Syne"', 'sans-serif'],
        wide: ['"Syne"', '"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'neon-red': '0 0 28px rgba(255, 23, 68, 0.35)',
        'neon-purple': '0 0 28px rgba(139, 92, 246, 0.3)',
        'glass-card': '0 16px 40px rgba(0, 0, 0, 0.55)',
      },
      backgroundImage: {
        'cyber-gradient': 'linear-gradient(135deg, #FF1744 0%, #8B5CF6 100%)',
        'cyber-radial': 'radial-gradient(circle at center, rgba(255, 23, 68, 0.18), rgba(139, 92, 246, 0.08) 45%, transparent 72%)',
      },
    },
  },
  plugins: [],
};
