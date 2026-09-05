import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadNotoKR } from "@remotion/google-fonts/NotoSansKR";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

// Inter for Latin and digits (the guide's typeface), Noto Sans KR for Hangul.
// Weights: 400 body / 500 headlines, buttons / 600 card titles, emphasis.
const inter = loadInter("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

const notoKR = loadNotoKR("normal", {
  weights: ["400", "500", "600"],
  subsets: ["korean", "latin"],
  ignoreTooManyRequestsWarning: true,
});

const jetbrains = loadMono("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

export const sans = `${inter.fontFamily}, ${notoKR.fontFamily}, sans-serif`;
export const mono = `${jetbrains.fontFamily}, ${notoKR.fontFamily}, monospace`;
