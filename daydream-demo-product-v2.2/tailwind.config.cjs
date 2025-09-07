/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html","./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "var(--dd-brand)", emphasis: "var(--dd-brand-emphasis)" },
        surface: "var(--dd-surface)",
        text: "var(--dd-text)",
        muted: "var(--dd-muted)"
      },
      borderRadius: { lg: "var(--dd-radius-lg)", md: "var(--dd-radius-md)", sm: "var(--dd-radius-sm)" },
      boxShadow: { card: "var(--dd-shadow-card)" },
      fontFamily: { sans: ["var(--dd-font)", "ui-sans-serif", "system-ui"] }
    },
  },
  plugins: [],
}
