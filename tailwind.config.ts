import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0EA5E9",
          dark: "#0369A1",
          light: "#38BDF8"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(2, 132, 199, 0.08)"
      }
    },
  },
  plugins: [],
};
export default config;
