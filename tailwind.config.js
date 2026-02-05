/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Nuevos Neutros Profesionales
        "background-main": "#FDFBF7", // Cream White
        "background-alt": "#F2F4F1",  // Soft Sage Grey
        
        // Acentos Refinados
        "primary": "#EC4899",         // Pink 500 (Vibrant Pink)
        "secondary": "#FDA4AF",       // Pink 300 (Soft Pink)
        
        // Textos
        "charcoal": "#2C3E50",        // Slate Navy
        "dark-slate": "#1B2631",      // Deepest Blue/Black
        
        // Acentos para Tarjetas (Versiones suaves)
        "accent-sage": "#DAE2D4",
        "accent-sand": "#EFE6DD",
        "accent-slate": "#D6DBDF",
        "accent-terracotta": "#F0DBC7", 
        
        // Mapeos de compatibilidad (para transición suave si algo queda)
        "pastel-peach": "#FDFBF7", 
        "stone": "#E2E8F0",
        "white": "#FFFFFF", 
      },
      fontFamily: {
        "display": ["Barlow", "sans-serif"],
        "serif": ["Dosis", "sans-serif"],
        "oswald": ["Oswald", "sans-serif"],
      },
      borderRadius: {
        "lg": "2rem",
        "xl": "3rem",
        "2xl": "4rem",
        "blob": "60% 40% 30% 70% / 60% 30% 70% 40%",
      },
      boxShadow: {
        "soft": "0 10px 40px -10px rgba(255, 158, 170, 0.2)", // Pink shadow
        "blue": "0 10px 40px -10px rgba(137, 207, 240, 0.2)", // Blue shadow
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
