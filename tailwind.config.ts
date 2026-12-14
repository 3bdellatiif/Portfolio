import type { Config } from "tailwindcss";
const v = (n: string) => `var(--${n})`;
export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        bg: v("bg"),
        surface: v("surface"),
        fg: v("fg"),
        muted: v("muted"),
        line: v("line"),
        accent: v("accent"),
        "on-accent": v("on-accent"),
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
};
