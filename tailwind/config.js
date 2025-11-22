/* @type {import('tailwindcss').Config} 
export default {
  content: [
    "./index.html",
    "./src/.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E40AF",   // ble fonse pou header / bouton
        secondary: "#F59E0B", // zoranj pou aksan
        light: "#F9FAFB",     // background klè
        dark: "#111827"       // tèks / footer
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Merriweather", "serif"],
      },
    },
  },
  plugins: [],
}*/

/**  @type {import('tailwindcss').Config}*
export default {
  content: ["./index.html", "./src/**/ /*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        light: "#f8f9fa",   // koulè pou bg-light
        dark: "#212529",    // koulè pou text-dark
        primary: "#2563eb", // ble Tailwind (egzanp pou text-primary)
      },
    },
  },
  plugins: [],
}*/


/** @type {import('tailwindcss').Config} *
export default {
  content: ["./index.html", "./src/**/ /*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        light: "#f8f9fa",   // background limyè
        dark: "#212529",    // tèks fonse
        primary: "#2563eb", // ble pou tit
      },
    },
  },
  plugins: [],
}*/


/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",   // ble prensipal (tit, bouton enpòtan)
        secondary: "#9333ea", // koulè segondè (anviwònman, hover)
        accent: "#f59e0b",    // aksan (ikon, bouton segondè)
        success: "#16a34a",   // vèt (siksè, konfimasyon)
        danger: "#dc2626",    // wouj (erè, avètisman)
        warning: "#facc15",   // jòn (avètisman)
        info: "#0ea5e9",      // syèl ble (notifikasyon)
        light: "#f8f9fa",     // background limyè
        dark: "#212529",      // tèks fonse
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],   // tèks nòmal
        serif: ["Merriweather", "serif"], // tit
      },
    },
  },
  plugins: [],
};





