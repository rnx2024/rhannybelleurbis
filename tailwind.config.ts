import type { Config } from "tailwindcss";

const c = (name: string) => `oklch(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./src/**/*.{astro,ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      fontFamily: {
        sans: ["Arial", "Calibri", "sans-serif"],
        display: ["Georgia", "'Iowan Old Style'", "'Palatino Linotype'", "serif"],
        mono: ["ui-monospace", "Consolas", "'SFMono-Regular'", "monospace"],
      },
      colors: {
        background: c("paper"),
        foreground: c("ink"),
        card: c("surface"),
        "card-foreground": c("ink"),
        primary: c("green-800"),
        "primary-foreground": c("surface"),
        secondary: c("sepia-100"),
        "secondary-foreground": c("ink"),
        muted: c("paper-deep"),
        "muted-foreground": c("ink-muted"),
        accent: c("sepia-700"),
        "accent-foreground": c("surface"),
        border: c("line"),
        input: c("line"),
        ring: c("green-700"),
        paper: { DEFAULT: c("paper"), deep: c("paper-deep") },
        sage: c("sage"),
        surface: c("surface"),
        code: c("code"),
        green: {
          100: c("green-100"),
          200: c("green-200"),
          300: c("green-300"),
          700: c("green-700"),
          800: c("green-800"),
          900: c("green-900"),
        },
        sepia: {
          100: c("sepia-100"),
          200: c("sepia-200"),
          300: c("sepia-300"),
          700: c("sepia-700"),
          800: c("sepia-800"),
        },
        olive: {
          100: c("olive-100"),
          300: c("olive-300"),
          800: c("olive-800"),
        },
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
      boxShadow: {
        soft: "0 1px 2px oklch(0.3 0.04 100 / 0.06), 0 12px 32px oklch(0.3 0.04 100 / 0.08)",
        lift: "0 2px 4px oklch(0.3 0.04 100 / 0.08), 0 20px 40px oklch(0.3 0.04 100 / 0.14)",
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, oklch(0.4 0.05 100 / 0.09) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

export default config;
