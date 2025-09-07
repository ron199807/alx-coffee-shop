/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.tsx", "./components/**/*.{js,jsx,ts,tsx}", "./screens/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}", "./node_modules/react-native-tailwindcss/dist/**/*.js"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}