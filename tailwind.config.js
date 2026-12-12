/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040B16',
          900: '#071224',
          800: '#0C1E38',
          700: '#132C52',
        },
        cyanGlow: '#00D2FF',
        waGreen: '#25D366',
        waHover: '#1EBE5D',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        cyanGlow: '0 0 36px -8px rgba(0, 210, 255, 0.45)',
        waGlow: '0 10px 28px -8px rgba(37, 211, 102, 0.6)',
      },
    },
  },
  plugins: [],
};
