import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101828",
        brand: "#635BFF",
        canvas: "#F6F7FB"
      },
      fontFamily: {
        sans: ["Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
