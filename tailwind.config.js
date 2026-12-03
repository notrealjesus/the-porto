/** @type {import('tailwindcss').Config} */

module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#0A0909",
        paper: "#FDFDFD",
        mute: "#707070",
        terra: "#9C6455",
        espresso: "#5E3A30",
        sand: "#CEB3A6",
      },
    },
  },
  plugins: [],
};
