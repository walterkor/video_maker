---
name: remotion-clean
description: 새 영상을 시작하기 전에 이전 영상의 흔적만 지우고 공통 자산은 남긴다. "이전 영상 지워줘", "새 영상 시작할 거니까 정리해줘", "프로젝트 비워줘", "<video-id> 삭제해줘" 같은 요청에 사용한다. remotion-create 이전 단계다.
---

이 프로젝트(video_maker)는 스캐폴드를 다시 만들지 않는다. 영상 하나 = 폴더 하나이므로
"초기화"란 **영상 폴더와 그 자산만 걷어내고 디자인 시스템은 그대로 두는 것**을 뜻한다.
절대 `npx create-video`를 돌리거나 프로젝트를 새로 만들지 않는다.

## 지우는 것

`<video-id>`는 지울 영상의 폴더 이름(kebab-case), `<Pascal>`은 그 컴포지션 id다.

- `src/videos/<video-id>/` — 장면 파일, `timing.ts`, `<Pascal>.tsx` 전부
- `public/<video-id>/` — 그 영상의 이미지 폴더
- `public/` 루트에 떨어져 있는 그 영상 전용 나레이션·음원 파일 (mp3 등)
- `src/Root.tsx`에서 그 영상의 `import` 줄, 메인 `<Composition>`, `<Folder name="<Pascal>-Scenes">` 블록
- `out/` — 렌더 결과물·컨택트 시트. gitignore 대상이라 **git으로 복구 불가**하니 목록에 반드시 드러낸다
- 스캐폴드 잔재 `src/NewComposition.tsx`, `src/Test.tsx` — Root.tsx가 참조하지 않을 때만, 사용자에게 따로 물어보고

## 절대 지우지 않는 것 (공통 자산)

지워도 되는지 헷갈리면 지우지 않는다. 아래는 물어보지도 말고 남긴다.

- `src/shared/` 전체 — theme, fonts, components, index.ts
- `src/videos/_template/` — 새 영상의 시작점
- `src/assets/` 전체 — 에셋은 영상이 아니라 다른 편집툴에 얹는 재사용 부품이다. `public/assets/`도 같이 남긴다
- `public/style_guide.css` — 디자인 시스템 원본
- `scripts/`, `remotion.config.ts`, `package.json`, `package-lock.json`, `tsconfig.json`, `eslint.config.mjs`
- `CLAUDE.md`, `README.md`, `.agents/`, `.claude/`, `.gitignore`, `node_modules/`
- `src/index.css`, `src/index.ts`, `src/Root.tsx` — Root.tsx는 파일을 지우는 게 아니라 **해당 블록만** 걷어낸다

## 절차

### 1. 대상 조사

사용자가 영상 id를 지정하지 않았으면 현재 있는 영상을 먼저 보여주고 고르게 한다.

```bash
ls -1 src/videos/            # _template 제외한 것이 후보
ls -1 public/                # style_guide.css, assets/ 제외
ls -1 out/ 2>/dev/null
git status --short
```

Root.tsx에서 그 영상이 어디에 걸려 있는지도 미리 확인한다.

```bash
grep -n "<video-id>\|<Pascal>" src/Root.tsx
```

### 2. 목록을 보여주고 승인을 받는다

**승인 전에는 아무것도 지우지 않는다.** 지울 경로를 한 줄씩, 남길 것도 같이 적어 대조하게 한다.

```
지울 것
  src/videos/ai-publishing-skills/     (장면 7개)
  public/ai-publishing-skills/         (이미지 12장)
  out/                                 (렌더 결과 — git으로 복구 불가)
  src/Root.tsx                         (import 9줄 + 컴포지션 8개 제거)
남길 것
  src/shared/, src/videos/_template/, src/assets/, public/style_guide.css, public/assets/
```

`git status --short`에 커밋되지 않은 변경이 있으면 경고 한 줄을 덧붙인다
("커밋 안 된 변경이 N개 있습니다. 지우면 되돌릴 수 없습니다"). 커밋을 강제하지는 말고
사용자가 진행하라고 하면 진행한다.

### 3. 삭제

승인받은 것만 지운다. 와일드카드로 뭉뚱그리지 말고 경로를 하나씩 적는다.

```bash
rm -rf src/videos/<video-id> public/<video-id>
rm -rf out
```

### 4. Root.tsx 정리

해당 영상의 import와 컴포지션만 걷어낸다. 지우고 나면 Templates와 Assets 폴더만 남는다.

```tsx
import "./index.css";
import { Composition, Folder, Still } from "remotion";
import { ... } from "./assets/music-player/MusicPlayer";
import { Background } from "./shared";
import { TemplateMain } from "./videos/_template/TemplateMain";
import { TemplateVideo } from "./videos/_template/TemplateVideo";

const FRAME = { fps: 30, width: 1920, height: 1080 } as const;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Templates">{/* Template, TemplateMain */}</Folder>
      <Folder name="Assets">{/* Background, MusicPlayer, MusicPlayer-Check */}</Folder>
    </>
  );
};
```

남은 `FRAME`·`F` 같은 상수가 아무 데서도 안 쓰이면 같이 지운다(lint가 잡는다).

### 5. 검증

```bash
npm run lint      # eslint + tsc — 끊어진 import가 있으면 여기서 잡힌다
npm run dev       # Studio에 Templates / Assets만 남았는지 눈으로 확인
```

lint가 통과하고 Studio가 뜨면 정리 끝. 사용자에게 **지운 것 / 남은 것**을 한 줄씩 보고한다.

## 되돌리기

커밋된 상태였다면 삭제는 되돌릴 수 있다.

```bash
git restore src/videos/<video-id> public/<video-id> src/Root.tsx   # 워킹 트리 복구
git status --short                                                 # 확인
```

`out/`은 gitignore라 복구할 수 없다. 다시 렌더해야 한다.

## 다음 단계

정리가 끝나면 새 영상은 `CLAUDE.md`의 "새 영상 만들기" 절차를 따른다.
`src/videos/_template/`를 복사해 시작하고, 필요하면 remotion-markup 스킬을 읽는다.
