/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        "primary": "#59f20d",
        "acid-pink": "#ff00e5",
        "chrome-dark": "#1a1a1a",
        "background-light": "#f6f8f5",
        "background-dark": "#0a0a0a",
        "terminal-bg": "#000000",
        "chrome-purple": "#bc13fe",
        "chrome-silver": "#e2e8f0",
      },
      fontFamily: {
        "display": ["SpaceGrotesk_700Bold", "sans-serif"],
        "mono": ["IBMPlexMono_400Regular", "monospace"],
      },
      borderRadius: {
        "lg": "2rem",
        "xl": "3rem",
      },
    },
  },
  plugins: [],
}
