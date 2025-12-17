import type { Config } from "tailwindcss";
import colors from "tailwindcss/colors";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Extend default Tailwind colors
        gray: {
          ...colors.gray,
          950: "#0f172a", // Custom shade
        },
        blue: {
          ...colors.blue,
          950: "#172554", // Custom shade
        },
      },
    },
  },
  darkMode: "class", // Enable dark mode (use 'class' or 'media')
  safelist: [
    // Optional safelist for dynamic classes
    "bg-blue-500",
    "text-gray-700",
    "hover:text-blue-300",
  ],
  plugins: [
    require("@tailwindcss/forms"), // For styled form elements
    require("@tailwindcss/typography"), // For better typography
    require("@tailwindcss/aspect-ratio"), // For aspect ratio utilities
  ],
};

export default config satisfies Config;
