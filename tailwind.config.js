/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#fdf7ff",
        primary: {
          DEFAULT: "#4f378a",
          light: "#7C5DC5",
        },
        heading: "#1C244B",
        body: "#324A6D",
        surface: "#1d1b20",
        gold: "#c9a74d",
        whatsapp: "#25D366",
      },
      fontFamily: {
        newsreader: ["var(--font-newsreader)", "serif"],
        jakarta: ["var(--font-plus-jakarta-sans)", "sans-serif"],
        grotesk: ["var(--font-space-grotesk)", "monospace"],
      },
      spacing: {
        section: "6rem",
        "section-sm": "4rem",
      },
      maxWidth: {
        container: "80rem",
      },
      borderRadius: {
        sm: "4px",
      },
      transitionDuration: {
        DEFAULT: "300ms",
      },
    },
  },
  plugins: [],
};
