/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#00F59B',
          'primary-hover': '#00DC82',
          'primary-light': '#5CFDC6',
          'primary-dark': '#00B368',
          secondary: '#6366F1',
          'secondary-light': '#818CF8',
          accent: '#FF5C38',
          gold: '#F59E0B',
          bg: '#06080F',
          'bg-secondary': '#0B0F19',
          'bg-tertiary': '#101726',
          surface: '#162035',
          'surface-hover': '#1E2C48',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-focus': 'rgba(0, 245, 155, 0.45)',
          text: '#FFFFFF',
          'text-secondary': '#E2E8F0',
          'text-muted': '#94A3B8',
          whatsapp: '#25D366',
          'whatsapp-hover': '#20BD5A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-primary': '0 0 25px rgba(0, 245, 155, 0.35)',
        'glow-primary-lg': '0 0 45px rgba(0, 245, 155, 0.45)',
        'glow-secondary': '0 0 30px rgba(99, 102, 241, 0.35)',
        'glow-accent': '0 0 25px rgba(255, 92, 56, 0.35)',
        'glow-card': '0 10px 30px -10px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.06)',
        'glow-card-hover': '0 20px 40px -15px rgba(0, 245, 155, 0.18), 0 0 0 1px rgba(0, 245, 155, 0.3)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(circle at 50% 20%, rgba(0, 245, 155, 0.15) 0%, rgba(99, 102, 241, 0.09) 45%, transparent 70%)',
      },
    },
  },
  plugins: [],
};
