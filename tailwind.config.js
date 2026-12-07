/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0F1A14",
        surface: "#162419",
        card: "#1C2E21",
        elevated: "#243A2B",
        accent: "#A3E635",
        text: "#ECFDF5",
        muted: "#8FA89A",
        border: "#2F4A37",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "none" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: { "0%, 100%": { opacity: "0.35" }, "50%": { opacity: "0.7" } },
      },
      animation: {
        fadeUp: "fadeUp .6s ease-out both",
        float: "float 6s ease-in-out infinite",
        floatSlow: "float 8s ease-in-out infinite reverse",
        glow: "glow 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
