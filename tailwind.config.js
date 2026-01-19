/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}", // Esto busca en todas tus carpetas dentro de src
    ],
    theme: {
      extend: {
        colors: {
          brand: {
            dark: '#065F46',
            main: '#10B981',
            light: '#34D399',
            bg: '#ECFDF5',
          },
        },
      },
    },
    plugins: [],
  }