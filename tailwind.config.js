/** @type {import('tailwindcss').Config} */
const channel = (name) => `rgb(var(${name}) / <alpha-value>)`;

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm paper ramp. Values live in src/index.css.
        paper: channel("--paper"),
        surface: channel("--surface"),
        raised: channel("--raised"),
        ink: {
          DEFAULT: channel("--ink"),
          2: channel("--ink-2"),
          3: channel("--ink-3"),
        },
        line: {
          DEFAULT: "rgb(var(--ink) / 0.08)",
          strong: "rgb(var(--ink) / 0.14)",
        },
        // Logo blue, the one accent
        brand: {
          DEFAULT: channel("--brand"),
          hover: channel("--brand-hover"),
        },
        // Warm dark ramp for the footer
        night: {
          DEFAULT: "#161513",
          card: "#1c1a18",
          raised: "#262421",
          ink: "#efe9de",
          "ink-2": "#aaa398",
          "ink-3": "#8a847a",
          line: "rgb(239 233 222 / 0.08)",
        },
        // Colors of the real Flexor app, used only inside its phone preview
        flexor: {
          cream: "#f8f5f2",
          clay: "#cc8469",
          "clay-soft": "#f5e8e2",
          ink: "#1f1c1a",
          muted: "#8b8580",
        },
      },
      fontFamily: {
        sans: ['"Instrument Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        sm: "0 1px 2px rgb(31 27 22 / 0.05)",
        float: "0 8px 24px rgb(31 27 22 / 0.06)",
        phone:
          "0 24px 48px -16px rgb(31 27 22 / 0.24), 0 8px 16px -8px rgb(31 27 22 / 0.16)",
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.22, 1, 0.36, 1)",
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        DEFAULT: "150ms",
      },
      keyframes: {
        enter: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        menu: {
          from: { opacity: "0", transform: "translateY(-6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        enter: "enter 480ms cubic-bezier(0.22, 1, 0.36, 1) both",
        menu: "menu 200ms cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
