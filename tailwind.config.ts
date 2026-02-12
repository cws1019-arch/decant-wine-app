import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        wine: {
          50: '#fdf4f4',
          100: '#fbe8e8',
          200: '#f6d5d5',
          300: '#eeb3b3',
          400: '#e38a8a',
          500: '#d46060',
          600: '#b83d3d',
          700: '#9a2f2f',
          800: '#802929',
          900: '#6b2727',
          950: '#3a1111',
        },
        burgundy: {
          50: '#fef2f3',
          100: '#fde6e7',
          200: '#fbd0d5',
          300: '#f7aab2',
          400: '#f27a8a',
          500: '#e63f5b',
          600: '#d1294d',
          700: '#b01d3f',
          800: '#931b3c',
          900: '#7d1a37',
          950: '#450a1a',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
