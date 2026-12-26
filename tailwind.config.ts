import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: "#F7F3EA", 50: "#FCFAF5", 100: "#F7F3EA", 200: "#EEE8DA", 300: "#E0D8C5" },
        forest: { DEFAULT: "#2E4A3B", 50: "#EAF0EB", 100: "#D3E0D6", 600: "#3B5E4A", 700: "#2E4A3B", 800: "#22372C", 900: "#17261E" },
        olive: { DEFAULT: "#6F7C4A", 100: "#E6EAD6", 600: "#6F7C4A", 700: "#586339" },
        clay: { DEFAULT: "#B5683F", 100: "#F4E2D6" },
        charcoal: { DEFAULT: "#24272B", 500: "#5B6066", 400: "#7C8187" },
      },
      fontFamily: {
        sans: ['"Inter Variable"', "Tajawal", "system-ui", "sans-serif"],
        display: ['"Fraunces Variable"', "Amiri", "Georgia", "serif"],
        arabic: ["Tajawal", "system-ui", "sans-serif"],
      },
      letterSpacing: { wider2: "0.14em" },
    },
  },
  plugins: [],
};
export default config;
