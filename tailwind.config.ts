import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F8F7F4",
        "paper-muted": "#F1EFEA",
        ink: "#171614",
        "ink-muted": "#6E6A63",
        hairline: "#E5E1D8",
        accent: "#8C6D4F",
      },
      fontFamily: {
        serif: [
          "var(--font-cormorant)",
          "'Noto Serif TC'",
          "'PingFang TC'",
          "Georgia",
          "serif",
        ],
        sans: [
          "var(--font-jakarta)",
          "'Noto Sans TC'",
          "'PingFang TC'",
          "'Microsoft JhengHei'",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
