import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060F1D',
          900: '#091629',
          800: '#10243D',
          700: '#1A3456',
          600: '#274770',
        },
        brand: {
          blue: '#3478F6',
          'blue-dark': '#2260D6',
          cyan: '#53C9ED',
          surface: '#F5F8FC',
          ink: '#15243A',
          muted: '#64748B',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['var(--font-manrope)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(9, 22, 41, 0.04), 0 8px 24px -8px rgba(9, 22, 41, 0.08)',
        'card-hover': '0 4px 12px rgba(9, 22, 41, 0.06), 0 20px 40px -12px rgba(9, 22, 41, 0.14)',
        nav: '0 1px 0 rgba(15, 23, 42, 0.08), 0 8px 24px -12px rgba(9, 22, 41, 0.08)',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgba(9, 22, 41, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(9, 22, 41, 0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-48': '48px 48px',
      },
    },
  },
  plugins: [],
};

export default config;
