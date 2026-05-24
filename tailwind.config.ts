import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17211f",
        linen: "#f7f3ec",
        paper: "#fffdf8",
        sage: "#6e7f6a",
        clay: "#a66d4f",
        brass: "#b08a3c",
        mist: "#e6ece7"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(31, 35, 30, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
