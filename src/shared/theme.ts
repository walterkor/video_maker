import { Easing, useVideoConfig } from "remotion";

// Design tokens shared by every video. Change here, and every video follows.
//
// Source: public/style_guide.css (dark SaaS landing style extracted from
// linear.app). Web values are re-scaled for a 1920x1080 canvas: type sizes
// ~2.5x, radii ~1.6x, and border/fill alphas nudged up slightly so 1px
// hairlines survive video compression.

// Blend a hex colour with an alpha, e.g. alpha(colors.brand, 0.15).
export const alpha = (hex: string, a: number) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

export const colors = {
  // Background layers, darkest to lightest (guide: base → raised → surface → elevated)
  bg: "#08090a",
  bgMuted: "#000000", // inset: code blocks and dimmed scenes
  bgRaised: "#0f1011",
  surface: "#101112", // cards, panels
  surfaceElevated: "#161718", // modals, terminal chrome
  surfaceHover: "#1c1c1d",
  surfaceActive: "#23252a", // selected surface, solid divider lines

  // Translucent white overlays: fills and hairline borders
  fill: "rgba(255,255,255,0.06)",
  fillStrong: "rgba(255,255,255,0.10)",
  borderSoft: "rgba(255,255,255,0.06)",
  border: "rgba(255,255,255,0.10)",
  borderStrong: "rgba(255,255,255,0.16)",

  // Text (primary → quaternary)
  text: "#f7f8f8",
  textSecondary: "#d0d6e0",
  textMuted: "#8a8f98",
  textDim: "#62666d",
  textInverse: "#08090a", // on light buttons

  // Brand indigo: badges, chapter numbers, CTA fills
  brand: "#5e6ad2",
  brandTint: "rgba(109,120,213,0.15)",
  highlight: "#a8b0f0", // light indigo: emphasised words, brand badge text
  accent: "#6ea8fe", // accent blue: prompts, structure lines, numbers

  // Status. `success`/`danger` are the on-dark text tones; *Fill are the solid guide colours.
  success: "#4ade80",
  successFill: "#27a644",
  successTint: "rgba(39,166,68,0.15)",
  danger: "#f87171",
  dangerFill: "#eb5757",
  dangerTint: "rgba(235,87,87,0.15)",

  // Light "primary button" surface
  primary: "#e5e5e6",
} as const;

// Type scale for a 1920px-wide canvas. Use through <Text variant="...">.
// Weights follow the guide (510 headline / 590 card title / 400 body) and
// tracking tightens as size grows (-0.022em at hero sizes).
export const typeScale = {
  display: { fontSize: 170, fontWeight: 500, letterSpacing: "-0.024em", lineHeight: 1.08 },
  hero: { fontSize: 132, fontWeight: 500, letterSpacing: "-0.022em", lineHeight: 1.15 },
  title: { fontSize: 100, fontWeight: 500, letterSpacing: "-0.022em", lineHeight: 1.15 },
  heading: { fontSize: 84, fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.2 },
  subheading: { fontSize: 64, fontWeight: 600, letterSpacing: "-0.012em", lineHeight: 1.3 },
  lead: { fontSize: 60, fontWeight: 400, letterSpacing: "-0.011em", lineHeight: 1.4 },
  strong: { fontSize: 48, fontWeight: 600, letterSpacing: "-0.012em", lineHeight: 1.3 },
  body: { fontSize: 40, fontWeight: 400, letterSpacing: "-0.011em", lineHeight: 1.5 },
  overline: { fontSize: 32, fontWeight: 500, letterSpacing: "0.04em", lineHeight: 1.4 },
  small: { fontSize: 28, fontWeight: 400, letterSpacing: "-0.011em", lineHeight: 1.5 },
  label: { fontSize: 24, fontWeight: 500, letterSpacing: "0.02em", lineHeight: 1.4 },
} as const;

export type TextVariant = keyof typeof typeScale;

// Corner radii (guide 4/6/8/12/16/24 → canvas scale)
export const radius = {
  xs: 6, // inline code, tiny controls
  sm: 10, // inputs, small chips
  md: 14, // buttons, small cards
  lg: 20, // cards, panels, terminals
  xl: 28,
  xxl: 40, // large media frames
  full: 999, // pills, badges
} as const;

// Low-intensity layered shadows. Cards get a 1px inner top highlight.
export const shadow = {
  card: `0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 ${colors.borderSoft}`,
  elevated: `0 16px 64px rgba(0,0,0,0.5), inset 0 1px 0 ${colors.border}`,
  button: "0 3px 2px rgba(0,0,0,0.04), 0 1px 1px rgba(0,0,0,0.07), 0 0 1px rgba(0,0,0,0.08)",
  ring: `0 0 0 2px ${colors.brand}`,
} as const;

export const layout = {
  width: 1920,
  height: 1080,
  fps: 30,
  portrait: false,
  safeX: 120, // keep key content this far from the left/right edge
  stageTop: 140, // below the chapter chip
  stageBottom: 300, // reserved for the caption band
  chipLeft: 80,
  chipTop: 64,
  captionFontSize: 42,
  captionBottom: 110,
  captionInset: 200,
  shotWidth: 1400, // Screenshot defaults: one landscape capture fits the stage
  shotMaxHeight: 590,
  pairWidth: 800, // BeforeAfter defaults: two captures side by side
  pairMaxHeight: 500,
} as const;

// Shorts (9:16). The Shorts UI covers roughly the bottom 420px and the right
// edge, so the stage ends higher and captions sit above that band.
export const layoutShorts = {
  width: 1080,
  height: 1920,
  fps: 30,
  portrait: true,
  safeX: 90,
  stageTop: 260,
  stageBottom: 640,
  chipLeft: 60,
  chipTop: 150,
  captionFontSize: 48,
  captionBottom: 440,
  captionInset: 90,
  shotWidth: 900,
  shotMaxHeight: 900,
  pairWidth: 900, // BeforeAfter stacks vertically in portrait
  pairMaxHeight: 360,
} as const;

// Pick the layout from the composition size, so one scene file renders on
// both platforms. The platform is chosen in Root.tsx (calculateMetadata).
export const useLayout = () => {
  const { width, height } = useVideoConfig();
  return height > width ? layoutShorts : layout;
};

// Restrained motion: ease-out, no overshoot, short durations.
export const motion = {
  fadeFrames: 10,
  popFrames: 20,
  transitionFrames: 15, // fade between scenes
  titleCardSeconds: 3,
  easeOut: Easing.bezier(0.16, 1, 0.3, 1), // expo-out: quick start, soft landing
  easeSoft: Easing.bezier(0.25, 0.46, 0.45, 0.94), // guide --ease-out, for subtle drifts
  spring: Easing.spring({ damping: 200 }), // critically damped, no bounce
} as const;
