// Estilos de la landing de lealtad (public/lealtad/). Separado del Tailwind del
// portafolio. Después de cambiar clases en el HTML: npm run build:lealtad
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/lealtad/index.html'],
  // Los nombres vienen del diseño original; los valores son los del portafolio.
  theme: {
    extend: {
      colors: {
        cream: '#ECECF0',
        sand: '#F3F3F6',
        borderWarm: '#DCDCE3',
        charcoal: '#1B1C2B',
        muted: '#5A5B6C',
        emeraldBrand: '#2F6FE8',
        emeraldHover: '#2459BF',
        terracotta: '#E8428C',
        grape: '#5B2BD9',
      },
      fontFamily: {
        sans: ['Figtree', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: { page: '1200px' },
      boxShadow: {
        soft: '0 12px 40px -12px rgba(27, 28, 43, 0.08)',
        wallet: '0 24px 60px -18px rgba(27, 28, 43, 0.25)',
      },
    },
  },
}
