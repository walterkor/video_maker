"""2단계: 받아쓴 단어 타임스탬프(asr_words.json)에 자막을 맞춰 ../timing.ts 와 ../captions.ts 를 다시 쓴다.

    python3 tools/align_captions.py       # 이 영상 폴더(src/videos/<id>/)에서 실행

자막 문구와 장면 묶음은 지금 있는 captions.ts에서 읽는다(문구를 고치려면 captions.ts의 text만 고치고 다시 돌린다).
자막은 화면 표기(IEX, .exe)라서, TTS가 읽은 표기(아이이엑스, 이엑스이)로 바꾼 뒤 받아쓰기와 글자 단위로 정렬한다.
"""
import difflib
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
VIDEO = HERE.parent
# 화면 표기 → TTS가 읽은 표기 (narration.txt 기준)
REP = [(".exe", "이엑스이"), (".dll", "디엘엘"), ("VM", "브이엠"), ("PC", "피씨"), ("HTTP", "에이치티티피"),
       ("test.ps1", "테스트 피에스원"), ("DownloadString", "다운로드스트링"), ("Invoke-Expression", "인보크 익스프레션"), ("IEX", "아이이엑스")]

norm = lambda s: re.sub(r"[^0-9a-z가-힣]", "", s.lower())


def spoken(text):
    t = text.replace("**", "")
    for a, b in REP:
        t = t.replace(a, b)
    return norm(t)


caps, key = [], None  # (장면 키, 자막 원문)
for line in (VIDEO / "captions.ts").read_text(encoding="utf-8").splitlines():
    m = re.match(r"\s{2}(S\d+): \[", line)
    if m:
        key = m.group(1)
        continue
    m = re.match(r"\s*\{ from: [\d.]+, to: [\d.]+, text: (\".*\") \},", line)
    if m and key:
        caps.append((key, json.loads(m.group(1))))
keys = list(dict.fromkeys(k for k, _ in caps))

asr = json.load(open(HERE / "asr_words.json", encoding="utf-8"))
wchars = []  # (글자, 시작, 끝)
for w in asr["words"]:
    t = norm(w["w"])
    for k, ch in enumerate(t):
        wchars.append((ch, w["s"] + (w["e"] - w["s"]) * k / len(t), w["s"] + (w["e"] - w["s"]) * (k + 1) / len(t)))
wstr = "".join(c[0] for c in wchars)

cstr, bounds = "", []
for _, text in caps:
    a = len(cstr)
    cstr += spoken(text)
    bounds.append((a, len(cstr)))

c2w = {}
for blk in difflib.SequenceMatcher(None, cstr, wstr, autojunk=False).get_matching_blocks():
    for k in range(blk.size):
        c2w[blk.a + k] = blk.b + k
print(f"글자 일치율 {len(c2w) / len(cstr):.1%} (자막 {len(cstr)}자 / 받아쓰기 {len(wstr)}자)")

speech = []  # 자막별 (말 시작, 말 끝)
for i, (a, b) in enumerate(bounds):
    first = next((k for k in range(a, b) if k in c2w), None)
    last = next((k for k in range(b - 1, a - 1, -1) if k in c2w), None)
    if first is None:
        sys.exit(f"자막 {i}번이 받아쓰기와 전혀 안 맞는다: {caps[i][1]}")
    # 맞춘 글자가 자막 첫 글자보다 뒤면 그만큼 앞으로 당긴다(글자당 평균 길이)
    per = (wchars[c2w[last]][2] - wchars[c2w[first]][1]) / max(1, last - first + 1)
    speech.append((wchars[c2w[first]][1] - per * (first - a), wchars[c2w[last]][2] + per * (b - 1 - last)))

dur = asr["duration"]
idx = {k: [i for i, (kk, _) in enumerate(caps) if kk == k] for k in keys}
spans = {}
for n, k in enumerate(keys):
    start = 0.0 if n == 0 else spans[keys[n - 1]][1]
    end = dur + 0.5 if n == len(keys) - 1 else (speech[idx[k][-1]][1] + speech[idx[keys[n + 1]][0]][0]) / 2
    spans[k] = (round(start, 2), round(end, 2))

rows = {}
for k in keys:
    out = []
    for j, i in enumerate(idx[k]):
        frm = max(spans[k][0], speech[i][0] - 0.05)
        if j + 1 < len(idx[k]):
            nxt = speech[idx[k][j + 1]][0] - 0.05
            to = nxt if nxt - speech[i][1] < 0.6 else speech[i][1] + 0.3
        else:
            to = min(spans[k][1], speech[i][1] + 0.3)
        out.append((round(frm, 2), round(to, 2), caps[i][1]))
    rows[k] = out

flat = [r for k in keys for r in rows[k]]
bad = [r for r in flat if r[1] - r[0] < 0.5]
if bad or any(b[0] < a[0] for a, b in zip(flat, flat[1:])):
    print("의심 자막:", bad)
    sys.exit("타이밍이 이상하다 — 정렬 결과를 확인할 것")

(VIDEO / "timing.ts").write_text(f"""// 설계도: study/doc/shorts/powershell-in-memory-execution.html (19장면 → 같은 그림이 이어지는 장면을 합쳐 {len(keys)}장면).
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
export const SCENE_SPANS = {{
""" + "".join(f"  {k}: [{spans[k][0]}, {spans[k][1]}],\n" for k in keys) + """} as const;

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
""", encoding="utf-8")

(VIDEO / "captions.ts").write_text("""import type { SceneKey } from "./timing";

// 자막 = 대본 원문을 쇼츠 폭에 맞게 끊은 것(문장은 바꾸지 않았다). **…** = 강조(<Em>).
// from·to는 나레이션 절대 초. timing.ts와 함께 받아쓰기 결과에서 만든 생성물이다(tools/align_captions.py).
export type Cap = { from: number; to: number; text: string };

export const CAPTIONS: Record<SceneKey, readonly Cap[]> = {
""" + "".join(f"  {k}: [\n" + "".join(f"    {{ from: {a}, to: {b}, text: {json.dumps(t, ensure_ascii=False)} }},\n" for a, b, t in rows[k]) + "  ],\n" for k in keys) + "};\n", encoding="utf-8")

for k in keys:
    print(f"{k:>4} {spans[k][0]:7.2f}–{spans[k][1]:7.2f}  ({spans[k][1] - spans[k][0]:5.2f}s, 자막 {len(rows[k])})")
print(f"총 {dur:.2f}s · 자막 {len(flat)}개 · 가장 짧은 자막 {min(r[1] - r[0] for r in flat):.2f}s")
