import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#28D588",
          dim:     "rgba(40,213,136,0.08)",
          border:  "rgba(40,213,136,0.2)",
        },
        base: {
          DEFAULT: "#0C0E12",
          raised:  "#111318",
          card:    "#13161C",
          border:  "#1E2330",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
