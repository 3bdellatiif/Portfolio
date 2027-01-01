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
        // Blocks and ores
        grass: v("grass"),
        dirt: v("dirt"),
        stone: v("stone"),
        diamond: v("diamond"),
        gold: v("gold"),
        redstone: v("redstone"),
      },
      fontFamily: {
        display: ['"Pixelify Sans"', "system-ui", "sans-serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
};
