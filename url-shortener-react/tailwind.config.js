/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        "custom-gradient": "linear-gradient(to right, #3b82f6, #9333ea)", // from-blue-500 to-purple-600
        "custom-gradient-2": "linear-gradient(to left, #3b82f6, #f43f5e)",
        "card-gradient": "linear-gradient(to right, #38b2ac, #4299e1)",
        "sunset-gradient": "linear-gradient(to right, #FF5E5B, #FFC371)",
        "twilight-gradient": "linear-gradient(to right, #6A0572, #009FFD)",
      },
      colors: {
        navbarColor: "#ffffff",
        btnColor: "#3364F7",
        linkColor: "#2a5bd7",
        sunsetOrange: "#FF5E5B",
        sunriseYellow: "#FFC371",
        twilightPurple: "#6A0572",
        oceanBlue: "#009FFD",
        mintGreen: "#00C9A7",
      },
      boxShadow: {
        custom: "0 0 15px rgba(0, 0, 0, 0.3)",
        right: "10px 0px 10px -5px rgba(0, 0, 0, 0.3)",
      },
      fontFamily: {
        roboto: ["Roboto", "sans-serif"],
        montserrat: ["Montserrat"],
      },
    },
  },
  variants: {
    extend: {
      backgroundImage: ["responsive", "dark"],
    },
  },
  plugins: [],
};
