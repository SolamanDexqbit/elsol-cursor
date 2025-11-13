import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00E676", // vibrant green (button/logo)
        secondary: "#0EA5E9", // bright blue
        accent: "#A855F7", // purple accent
        teal: "#06B6D4", // teal/cyan
        pink: "#EC4899", // pink accent
        dark: "#1E1B4B", // dark purple-navy
        light: "#F8FAFC", // light blue-gray
      },
    },
  },
  plugins: [],
};
export default config;

