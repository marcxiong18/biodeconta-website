import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0C4188",
          dark: "#082F63",
          light: "#1A5BB8",
          50: "#EBF0F9",
          100: "#D6E1F3",
          200: "#ADC3E7",
          300: "#84A5DB",
          400: "#5B87CF",
          500: "#0C4188",
          600: "#0A3770",
          700: "#082D5A",
          800: "#062345",
          900: "#041930",
        },
        accent: {
          DEFAULT: "#2ECC71",
          dark: "#27AE60",
          light: "#A8E6CF",
        },
        gray: {
          50: "#F9FAFB",
          100: "#F3F4F6",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
