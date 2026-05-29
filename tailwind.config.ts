import type { Config }
from "tailwindcss";

const config: Config = {

  content: [

    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",

    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",

    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",

  ],

  theme: {

    extend: {

      colors: {

        primary: "#000000",

        secondary: "#f5f5f5",

      },

      borderRadius: {

        card: "32px",

      },

    },

  },

  plugins: [],

};

export default config;