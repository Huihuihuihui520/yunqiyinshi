/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 主品牌色 - 温柔玫瑰粉系
        primary: {
          50:  '#fff1f4',
          100: '#ffe4ea',
          200: '#ffccd8',
          300: '#ffa3b8',
          400: '#ff6e90',
          500: '#f83d6a',
          600: '#e51f52',
          700: '#c21243',
          800: '#a11340',
          900: '#88143d',
          950: '#4c051e',
        },
        // 辅助色 - 薄荷绿 (安全/GREEN)
        safe: {
          50:  '#f0fdf6',
          100: '#dcfce9',
          200: '#bbf7d2',
          300: '#86efb0',
          400: '#4ade7e',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        // 警告色 - 琥珀黄 (YELLOW)
        caution: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        // 危险色 - 珊瑚红 (RED)
        danger: {
          50:  '#fff1f0',
          100: '#ffe4e1',
          200: '#ffccc7',
          300: '#ffa09a',
          400: '#ff6b63',
          500: '#f83838',
          600: '#e51414',
          700: '#c20d0d',
        },
        // 背景色 - 奶油白
        cream: {
          50:  '#fdfcfb',
          100: '#faf7f4',
          200: '#f5efe8',
          300: '#ede3d8',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'card': '0 2px 16px -2px rgba(0,0,0,0.08)',
        'card-hover': '0 8px 30px -4px rgba(0,0,0,0.14)',
        'float': '0 4px 24px rgba(248,61,106,0.18)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.35s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'bounce-dot': 'bounceDot 1.4s infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(16px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 1 },
          '50%':      { opacity: 0.6 },
        },
        bounceDot: {
          '0%, 80%, 100%': { transform: 'scale(0)' },
          '40%':           { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
