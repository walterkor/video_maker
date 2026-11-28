// 설계도: study/doc/shorts/powershell-in-memory-execution.html (19장면 → 같은 그림이 이어지는 장면을 합쳐 15장면).
// 장면 경계와 자막 시각(captions.ts)은 narration.mp3를 faster-whisper(medium, 단어 타임스탬프)로
// 받아쓴 뒤 대본에 글자 단위로 맞춘 값이다. 나레이션을 바꾸면 두 파일을 다시 만든다:
//   python3 tools/asr_words.py && python3 tools/align_captions.py   (이 영상 폴더에서)
// 음성 파일은 공개 저장소라 커밋하지 않는다(.gitignore). 원본은 vault의 study/blog/assets/<video-id>/narration.mp3 이고,
// 복원할 때 public/<video-id>/narration.mp3 로 복사한다.
export const NARRATION = "powershell-in-memory-execution/narration.mp3";

const FPS = 30;
const FADE = 15; // 장면 사이 fade 프레임

// [시작, 끝] 나레이션 절대 초. 장면 길이에 FADE를 더해 두면 전환 겹침이 상쇄되어
// 각 장면이 아래 시각에 정확히 시작한다. 장면 코드도 절대 초로 쓰고 useClock()이 환산한다.
// 키는 설계도 장면 번호다. S2 = 설계도 S2·S3, S13 = S13~S15, S16 = S16·S17.
export const SCENE_SPANS = {
  S1: [0.0, 9.7],
  S2: [9.7, 20.92],
  S4: [20.92, 26.72],
  S5: [26.72, 33.74],
  S6: [33.74, 44.52],
  S7: [44.52, 53.29],
  S8: [53.29, 60.6],
  S9: [60.6, 71.88],
  S10: [71.88, 79.94],
  S11: [79.94, 86.94],
  S12: [86.94, 91.78],
  S13: [91.78, 111.46],
  S16: [111.46, 126.85],
  S18: [126.85, 133.21],
  S19: [133.21, 143.37],
} as const;

export type SceneKey = keyof typeof SCENE_SPANS;

const frames = ([from, to]: readonly [number, number]) =>
  Math.round((to - from) * FPS) + FADE;

export const SCENE_FRAMES = Object.fromEntries(
  Object.entries(SCENE_SPANS).map(([k, span]) => [k, frames(span)]),
) as Record<SceneKey, number>;

export const FADE_FRAMES = FADE;

// Σ(장면) − (장면 수 − 1) × FADE
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * FADE;
