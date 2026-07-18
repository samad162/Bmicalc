import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#172033',
        lagoon: '#22d3ee',
        grape: '#7c3aed',
        mango: '#f59e0b'
      },
      boxShadow: { glow: '0 20px 80px rgba(124, 58, 237, 0.22)' }
    }
  },
  plugins: []
};
export default config;
