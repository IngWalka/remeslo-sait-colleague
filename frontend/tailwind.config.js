/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "375px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1440px",
    },
    extend: {
      colors: {
        // Брендбук: индустрия
        primary: {
          DEFAULT: "#1C2E4A",
          light: "#2a4270",
        },
        accent: {
          DEFAULT: "#D97722",
          hover: "#c2691e",
          light: "#e8924a",
        },
        steel: "#737D8C",
        graphite: "#3D4757",
        background: "#FFFFFF",
      },
      fontFamily: {
        display: ["Roboto Slab", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-1": ["64px", { lineHeight: "72px" }],
        "display-2": ["40px", { lineHeight: "48px" }],
        "display-3": ["24px", { lineHeight: "32px" }],
        body: ["16px", { lineHeight: "24px" }],
        caption: ["12px", { lineHeight: "16px" }],
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #1C2E4A 0%, #2a4270 100%)",
        "gradient-accent": "linear-gradient(135deg, #D97722 0%, #e8924a 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.4s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      spacing: {
        "grid": "8px",
      },
    },
  },
  plugins: [],
};
