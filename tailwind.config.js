/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        lavender: "#ede7f6",
        plum: "#b39ddb",
        ink: "#212121",
      },
    },
  },
  plugins: [],
};
