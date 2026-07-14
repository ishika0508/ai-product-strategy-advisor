module.exports = {
  content: ["./advisor_mvp/client/index.html", "./advisor_mvp/client/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0d0e0e",
        porcelain: "#f4f1ea",
        mist: "rgba(244, 241, 234, 0.64)",
        copper: "#d89d62",
        blueprint: "#6aa6ff",
      },
      fontFamily: {
        display: ['"Instrument Serif"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
