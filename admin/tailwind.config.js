/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // Scan EVERY file under src (app, components, screens, lib, hooks...)
    // so future folders never fall outside Tailwind's sight again.
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
};
