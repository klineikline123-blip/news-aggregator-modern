import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      boxShadow: {
        card: "0 10px 25px -10px rgba(0,0,0,.2)"
      }
    },
  },
  darkMode: 'class',
  plugins: []
};
export default config;
