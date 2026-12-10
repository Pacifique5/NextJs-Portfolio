/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        ink: "#171717",
        paper: "#f5f4f1",
        gray: {
          50: "#f7f6f3",
          100: "#eeede8",
          200: "#e2e0d8",
          300: "#c9c6bb",
          400: "#9e9b90",
          500: "#6f6d64",
          600: "#524f48",
          700: "#3c3a35",
          800: "#262521",
          900: "#171717",
          950: "#0e0e0e",
        },
        primary: {
          50: "#f7f6f3",
          100: "#eeede8",
          200: "#e2e0d8",
          300: "#c9c6bb",
          400: "#9e9b90",
          500: "#171717",
          600: "#171717",
          700: "#171717",
          800: "#171717",
          900: "#171717",
        },
        secondary: {
          50: "#f7f6f3",
          100: "#eeede8",
          200: "#e2e0d8",
          300: "#c9c6bb",
          400: "#f5f4f1",
          500: "#f5f4f1",
          600: "#f5f4f1",
          700: "#e2e0d8",
          800: "#c9c6bb",
          900: "#171717",
        },
        accent: {
          purple: "#171717",
          pink: "#171717",
          orange: "#171717",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(23, 23, 23, 0.25)' },
          '100%': { boxShadow: '0 0 16px rgba(23, 23, 23, 0.35)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
