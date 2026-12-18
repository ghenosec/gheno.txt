import type { Config } from "tailwindcss";

// Cores apontam para variáveis CSS definidas em globals.css (tema dark/light).
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        raised: token("raised"),
        line: token("line"),
        fg: token("fg"),
        muted: token("muted"),
        accent: token("accent"),
        "accent-fg": token("accent-fg"),
        // Verde original do projeto, usado no boot (sempre escuro).
        retroGreen: "#00FF00",
      },
      boxShadow: {
        window: "0 1px 0 rgb(var(--line) / 0.6), 0 12px 32px -12px rgb(0 0 0 / 0.35)",
      },
      keyframes: {
        enter: {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "none" },
        },
        blink: { "50%": { opacity: "0" } },
      },
      animation: {
        enter: "enter 260ms cubic-bezier(0.2, 0.7, 0.2, 1) both",
        blink: "blink 1.1s step-end infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
