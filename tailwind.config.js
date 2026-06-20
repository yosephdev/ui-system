/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "overlay-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "content-in": {
          from: { opacity: "0", transform: "translateY(8px) scale(0.98)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "toast-in": {
          from: { opacity: "0", transform: "translateX(calc(100% + 1rem))" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "toast-out": {
          from: { opacity: "1", transform: "translateX(0)" },
          to: { opacity: "0", transform: "translateX(calc(100% + 1rem))" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s var(--ease-out) both",
        "overlay-in": "overlay-in 0.2s var(--ease-out) both",
        "content-in": "content-in 0.24s var(--ease-out) both",
        "toast-in": "toast-in 0.24s var(--ease-out) both",
        "toast-out": "toast-out 0.16s ease-in both",
      },
    },
  },
  plugins: [],
};
