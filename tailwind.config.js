/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium luxury palette
        luxury: {
          black: "#0a0a0a",
          charcoal: "#1a1a1a",
          slate: "#2d2d2d",
          stone: "#4a4a4a",
          silver: "#8a8a8a",
          cream: "#f5f2ed",
          offwhite: "#faf9f7",
          gold: "#c9a962",
          goldLight: "#e5d4a1",
          goldDark: "#9a7b3d",
        },
      },
      fontFamily: {
        sans: ["Cormorant Garamond", "Georgia", "serif"],
        display: ["Cormorant Garamond", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["3.5rem", { lineHeight: "1.1" }],
        "display-lg": ["2.75rem", { lineHeight: "1.15" }],
        "display-md": ["2rem", { lineHeight: "1.2" }],
      },
      boxShadow: {
        "card": "0 4px 24px rgba(0, 0, 0, 0.06)",
        "card-hover": "0 12px 40px rgba(0, 0, 0, 0.12)",
        "glass": "0 8px 32px rgba(0, 0, 0, 0.08)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "page-enter": "pageEnter 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pageEnter: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      transitionDuration: {
        400: "400ms",
      },
    },
  },
  plugins: [],
};
