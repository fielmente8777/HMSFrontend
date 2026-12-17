/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}",],
  theme: {
    extend: {
      // a computer (wide screen, mouse). Phones and tablets, in any orientation, never match,
      // so an iPad in landscape (1024px+) still gets the guest app.
      screens: {
        desktop: { raw: "(min-width: 1024px) and (hover: hover) and (pointer: fine)" },
      },
      colors: {
        'primary': '#121212',
        'secondary': '#5C5C5C',
        'tertiary': '#F4F0F0',
      }
    },
  },
  plugins: [],
}

