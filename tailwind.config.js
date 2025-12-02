/** @type {import('tailwindcss').Config} */




export default {

 content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryColor: "#3c6eae",
        mainWhite: "#fff",
        mainBlack: "#222",
        mainGrey: "#7c7c7c",
        mainRed: "#db2777",
        bodyColor: {
          100: "#f6f0d6",
          200: "#f2e8c1",
        },
      },
    },
  },
  plugins: [],
}

