/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte}'],
  theme: { extend: { colors: { ink: '#101d2b', navy: '#172b40', gold: '#d7a64a', paper: '#f4f6f7' }, fontFamily: { sans: ['Inter', 'Arial', 'sans-serif'] } } },
  plugins: []
};
