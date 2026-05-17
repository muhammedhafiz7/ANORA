import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bone: "#EFEAE3",
        cream: "#F5F1EB",
        ink: "#1A1714",
        graphite: "#2A2622",
        mute: "#7A7268",
        line: "#D8D1C6",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.32em",
      },
    },
  },
  plugins: [],
};

export default config;
