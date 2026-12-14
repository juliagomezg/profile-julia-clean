/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Portafolio (página principal)
        canvas: '#ECECF0',
        ink: '#1B1C2B',
        body: '#3A3B4C',
        muted: '#5A5B6C',
        soft: '#6A6B7C',
        faint: '#9A9BAA',
        line: '#DCDCE3',
        line2: '#EEEEF2',
        chip: '#F3F3F6',
        blue: '#2F6FE8',
        pink: '#E8428C',
        green: '#22A55B',
        orange: '#F07A1A',
        violet: '#7A3FF2',
        grape: '#5B2BD9',
        // Caso de estudio estilo editor
        ed: {
          bg: '#E6E8ED',
          ink: '#15171C',
          body: '#3A3D47',
          muted: '#6B6F7B',
          faint: '#8A8E9A',
          ghost: '#B0B4BF',
          line: '#D9DCE3',
          line2: '#E3E5EA',
          line3: '#EEF0F3',
          panel: '#F6F7F9',
          chip: '#F1F2F5',
          blue: '#3056F5',
          red: '#D6353A',
          green: '#1F9D5B',
          coral: '#F2542D',
        },
      },
      fontFamily: {
        sans: ['var(--font-figtree)', 'system-ui', 'sans-serif'],
        display: ['var(--font-anybody)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
        'ed-display': ['var(--font-bricolage)', 'sans-serif'],
        'ed-sans': ['var(--font-instrument)', 'system-ui', 'sans-serif'],
        'ed-mono': ['var(--font-plex-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        page: '1200px',
      },
    },
  },
  plugins: [],
}
