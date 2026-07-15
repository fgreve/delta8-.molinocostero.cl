import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A8A",
        "primary-light": "#93C5FD",
        accent: "#F97316",
        "bg-main": "#EFF6FF",
        "text-primary": "#1E293B",
      },
    },
  },
  plugins: [],
};
export default config;
