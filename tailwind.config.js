/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vastYellow: '#FFCC00', // Active brand highlights, buttons, primary accents
        softYellow: '#FFF4C2', // Soft flood hero backgrounds, secondary card states
        ink: '#0F172A',        // High-contrast deep navy for main body text and solid outlines
        charcoal: '#0A0A0A',   // Deep dark slate/grey for footers and dark frames
        offWhite: '#FAFAF7',   // Cream organic canvas base surfaces
        muted: '#6B5E45',      // Olive-brown labels and secondary metadata text
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      borderRadius: {
        'lg': '16px',
        'xl': '24px',
      }
    },
  },
  plugins: [],
}
