import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          50: "#e0f2f1",
          100: "#b2dfdb",
          200: "#80cbc4",
          300: "#4db6ac",
          400: "#26a69a",
          500: "#007a78", // Active Teal
          600: "#006d6b",
          700: "#005d5b",
          800: "#004d4b",
          900: "#003332",
        },
        accent: {
          50: "#ffebee",
          100: "#ffcdd2",
          200: "#ef9a9a",
          300: "#e57373",
          400: "#ef5350",
          500: "#b92c2c", // Emergency Red
          600: "#a52626",
          700: "#8e2020",
          800: "#771a1a",
          950: "#4f0f0f",
        },
        light: {
          card: "#ffffff",
          border: "#e2e8f0", // slate-200
          bg: "#f8fafc", // slate-50
        }
      },
      backgroundImage: {
        "gradient-medical": "linear-gradient(135deg, #007a78 0%, #004d4b 100%)",
        "gradient-soft": "linear-gradient(to bottom, #f8fafc, #ffffff)",
      },
      boxShadow: {
        "medical": "0 4px 20px -2px rgba(0, 122, 120, 0.08), 0 2px 8px -1px rgba(0, 109, 107, 0.04)",
        "glass-light": "0 8px 32px 0 rgba(148, 163, 184, 0.08)",
      }
    },
  },
  plugins: [],
};

export default config;
