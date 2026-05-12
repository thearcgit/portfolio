/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0e14",
        surface: "#12181f",
        muted: "#8b9cb3",
        accent: "#3ecf8e",
        accentDim: "#2a9d6a",
        electric: "#5eead4",
        warn: "#fbbf24",
      },
      fontFamily: {
        display: ["\"Syne\"", "system-ui", "sans-serif"],
        sans: ["\"DM Sans\"", "system-ui", "sans-serif"],
        mono: ["\"JetBrains Mono\"", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        grid: `linear-gradient(rgba(62, 207, 142, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(62, 207, 142, 0.03) 1px, transparent 1px)`,
        glow: "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(62, 207, 142, 0.25), transparent)",
      },
      backgroundSize: {
        grid: "64px 64px",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulseGlow 4s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
    },
  },
  plugins: [],
};
