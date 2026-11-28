# video_maker

Remotion으로 유튜브 설명 영상을 만드는 프로젝트. 사용자가 한국어 대본을 주면 Claude가 장면을 구성한다.
대화는 한국어로 한다. 새 영상을 만들 때는 remotion-create / remotion-markup 스킬을 먼저 읽는다.
스킬은 `.agents/skills/`에 있어야 한다(`skills-lock.json`이 목록). 없으면 `npx skills add remotion-dev/skills --skill <이름> -y`로 복구한다.
이전 영상을 걷어내고 새로 시작할 때는 remotion-clean을 먼저 읽는다. 이건 직접 만든 로컬 스킬이라
`skills-lock.json`에 없다(`npx skills`로 복구되지 않으니 지우지 않는다).

## 폴더 구조

```
src/
  Root.tsx                 컴포지션 등록 (메인 영상 + 장면별 + Templates + Assets)
  shared/                  모든 영상이 공유하는 디자인 시스템
    fonts.ts               sans = Inter + Noto Sans KR, mono = JetBrains Mono (@remotion/google-fonts)
    theme.ts               colors / typeScale / radius / shadow / layout / motion 토큰 + alpha()
    components/            Scene, Stage, Caption(+Em), Text, TitleCard, ChapterChip, Pop, Block,
                           Pill, Card, Stamp, Strike, Terminal, Icons(Check/Cross/Lock/Arrow), Background,
                           Screenshot(브라우저 프레임 스크린샷), BeforeAfter(전·후 비교)
    index.ts               배럴. 영상 코드는 `import { ... } from "../../../shared"` 한 줄로 가져온다
  videos/
    _template/             새 영상 시작점. TemplateVideo.tsx(장면 하나) + TemplateMain.tsx(TransitionSeries 연결 예시)
    <video-id>/            실제 영상. 영상 하나 = 폴더 하나. <Pascal>.tsx(장면 연결) + scenes/S<n>*.tsx
  assets/                  영상이 아닌 재사용 부품. 투명 배경으로 렌더해 다른 편집툴에 얹는다
    _shared/AssetRoot.tsx  에셋의 루트. Scene과 달리 Background를 깔지 않는다
scripts/                   검증 스크립트 (contact sheet, 에셋 렌더)
public/style_guide.css     디자인 시스템의 원본 스타일 가이드(웹용). theme.ts가 이를 영상 스케일로 옮긴 것
public/<video-id>/         그 영상의 이미지 (NN-desc.png)
public/assets/<asset-id>/  그 에셋의 음원·이미지
out/                       렌더 결과물 (git 무시). 에셋은 out/assets/
```

## 디자인 시스템

기준은 `public/style_guide.css`(linear.app에서 추출한 다크 SaaS 스타일 가이드)다. 웹 값은 1920x1080에 맞게
환산해 `theme.ts`에 토큰으로 옮겨 두었다(글자 ~2.5배, 라운딩 ~1.6배, 보더·필 알파는 영상 압축을 견디도록 약간 올림).
느낌: 거의 검은 배경, 1px 헤어라인 보더, 중간 굵기(500/600)의 타이트한 헤드라인, 필 배지, 인디고 브랜드 컬러.
굵기 700 이상·기울임·회전 스티커·형광 강조는 쓰지 않는다.

- 캔버스는 유튜브 1920x1080과 쇼츠 1080x1920 두 가지, 30fps. 모든 컴포지션에 `platform` prop(youtube/shorts)이 있어
  Studio 오른쪽 Props 패널의 드롭다운으로 고르면 캔버스가 바뀐다(Root.tsx의 `calculateMetadata`). 장면 파일 하나로 두 캔버스를 다 만든다.
  CLI는 `--props='{"platform":"shorts"}'`. Studio의 Render 버튼은 쇼츠일 때 파일명에 `-shorts`를 붙인다.
- `Stage`가 세이프 에어리어를 잡아 준다. 유튜브: 좌우 120, 위 140, 아래 300(자막 영역). 쇼츠: 좌우 90, 위 260, 아래 640
  (쇼츠 UI가 덮는 하단 약 420px 회피 + 자막) → 쇼츠 Stage는 900 × 1020. 값은 `theme.ts`의 `layout`/`layoutShorts`이고
  공용 컴포넌트는 `useLayout()`으로 읽는다. 장면 코드에서 가로폭을 고정해야 하면 `useLayout().portrait`로 분기한다.
  쇼츠에서 `title`(100px)보다 큰 변형은 피한다(한 줄에 한글 약 9자).
- **쇼츠는 작게 만든다**(사용자 확정 2026-11-28: 폰에서 보니 콘텐츠가 전체적으로 너무 컸다). 쇼츠는 폰 화면을 꽉 채워
  보이므로, Stage를 가득 채우는 유튜브식 크기 감각으로 만들면 과하다. 아래 숫자는 출발점이고, 사용자가 폰에서 보고
  더 줄이라고 하면 그 값을 여기에 고쳐 적는다.
  - Stage(900 × 1020)를 꽉 채우지 않는다. 카드·터미널·도식의 폭은 760 안팎(Stage의 약 85%)으로 잡고,
    세로도 Stage의 2/3 정도까지만 쓴다. 여백이 남는 것이 정상이다.
  - 글자는 한 단계 작은 variant를 쓴다: `title`(100) 자리에 `heading`(84), `heading` 자리에 `subheading`(64).
    흐름 상자 글자는 30 안팎, 터미널은 24~26.
  - 자막은 42px(`<Caption fontSize={42}>`. `layoutShorts`의 기본값은 48이다), `Stamp`는 44px.
    1편(network-basics)에서도 사용자가 같은 값으로 줄였다.
  - 아이콘 타일은 120 안팎, 카드 안 아이콘은 56~64.
  - 컨택트 시트만 보고 크기를 판단하지 않는다. Studio 미리보기를 실제 폰 화면 크기(높이 약 15cm)로 줄여 보거나,
    mp4를 폰으로 옮겨서 본다.
- 배경은 `shared/components/Background.tsx` 하나로 고정한다(사용자 확정). 영상·장면마다 새 배경(다른 글로우 색, 그리드,
  이미지, 그라데이션)을 만들지 않고, Background.tsx의 색·글로우·비네트도 바꾸지 않는다. 어두운 장면은 `<Scene muted>`만 쓴다.
  배경 단독 이미지는 `npx remotion still Background --image-format=png out/background.png`(Root.tsx의 Assets 폴더, 쇼츠는 `BackgroundShorts`).
- 색은 `theme.ts`의 `colors`만 쓴다. hex를 직접 쓰지 않는다. 투명도가 필요하면 `alpha(colors.brand, 0.2)`.
  - 배경 레이어: `bg`(#08090a) → `bgRaised` → `surface`(카드) → `surfaceElevated`(터미널 크롬) → `surfaceHover`/`surfaceActive`.
    `bgMuted`(#000)는 코드블록 본문과 어두운 장면.
  - 보더·필: `borderSoft`/`border`/`borderStrong`(흰색 6·10·16%), `fill`/`fillStrong`. 보더는 항상 1px.
  - 글자: `text`(흰색) / `textSecondary`(자막 본문, 카드 제목) / `textMuted`(설명) / `textDim`(캡션) / `textInverse`(밝은 버튼 위).
  - `brand`(인디고) = 배지·챕터 번호·CTA 채움, `brandTint` = 그 배경. `highlight`(연한 인디고) = 강조 단어, 배지 글자.
  - `accent`(파랑) = 프롬프트·구조선·숫자. `success`/`danger` = 글자·아이콘용, `*Fill` = 채움용, `*Tint` = 배경용.
  - `primary`(#e5e5e6) = 밝은 버튼 표면.
- 글자는 `<Text variant="...">`로 쓴다. Inter(라틴·숫자) + Noto Sans KR(한글), 굵기 400/500/600만 로드.
  스케일: display 170 / hero 132 / title 100 / heading 84(이상 굵기 500, 자간 -0.022em) /
  subheading 64 / strong 48(굵기 600) / lead 60 / body 40 / small 28(굵기 400) / overline 32 / label 24(굵기 500).
  스케일에 없는 크기는 `style`로 덮어쓰되 한 장면에 한두 번 이상 쓰지 않는다. 코드·숫자는 `mono` prop.
- 강조는 색이 아니라 대비로 만든다: 핵심 단어는 `text` 흰색 또는 `highlight`, 나머지 문장은 `textSecondary`/`textMuted`.
- 자막(`Caption`)은 42px, `textSecondary`, 하단 110px(쇼츠: 48px, 하단 440px). 강조어는 `<Em>`(highlight + 굵기 600).
  한 자막은 두 줄을 넘기지 않는다. 쇼츠는 폭 900이라 한 줄에 한글 약 18자이니 긴 문장은 더 잘게 나눈다.
- 라운딩은 `radius` 토큰(xs 6 / sm 10 / md 14 / lg 20 카드·터미널 / xl 28 / xxl 40 / full 필). 그림자는 `shadow.card`/`elevated`/`button`/`ring`.
- 배지·태그는 `Pill`(tone: neutral / brand / primary / success / danger), 큰 스티커는 `Stamp`(tone, filled). 회전 없음.
- 모션: 등장은 `Pop`(페이드 + 16px 상승 + 96%→100%, 오버슈트 없음), 블록 전환은 `Block`(페이드),
  시차는 `<Sequence from layout="none">`. 이징은 `motion.easeOut`, 스프링은 `motion.spring`(damping 200)만.
  CSS transition/animation 금지. 모든 움직임은 `useCurrentFrame` + `interpolate`.
- 이모지 금지(렌더 환경마다 다르게 나옴). 아이콘은 `Icons.tsx`에 SVG로 추가한다.
- **되도록 아이콘을 쓴다**(사용자 확정 2026-11-28). 글자만 든 상자로 장면을 채우지 않는다. 개념·장치·단계가 나오면
  선 아이콘을 붙인다: 카드나 흐름 상자의 왼쪽·위, 또는 장면 맨 위의 아이콘 타일. 장면 첫 프레임부터 아이콘 하나는 보이게 한다.
  - 모양: 단순한 선 아이콘(SVG, 선 굵기 3~5, 둥근 끝). 색은 `colors` 토큰(중립 `textSecondary`, 강조 `highlight`, 정상 `success`, 위험 `danger`).
  - 화면을 큰 사물 그림 하나로 채우기보다 **카드 + 선 아이콘** 조합을 쓴다(파일 목록 창, 검사 패널, 장치 카드처럼).
  - 한 영상에서만 쓰는 아이콘은 그 영상의 `parts.tsx`나 장면 파일에 둔다. 두 번째 영상에서도 쓰이면 `Icons.tsx`로 올린다.
  - 상표 로고(OS·제품 로고)는 직접 그리지 않고 일반 도형(서버, 모니터 등)으로 대신한다. 공식 로고가 필요하면
    사용자가 준 이미지 파일을 `public/<video-id>/`에 두고 `<Img>`로 쓴다.
  - 참고 구현: `src/videos/powershell-in-memory-execution/`의 S2(파일 목록 + 검사 패널), S4·S6(아이콘 타일), S8(장치 카드), S19(아이콘 카드 흐름).
- 이미지는 `public/<video-id>/NN-desc.png`에 두고 `<Img src={staticFile(...)}>`로만 쓴다. `<img>`·외부 URL·import 금지.
- 스크린샷은 맨 이미지로 두지 않는다. `Screenshot`(브라우저 크롬 + 헤어라인 보더 + radius.xxl)로 감싸고,
  전·후 비교는 `BeforeAfter`(Screenshot 두 장 + Before/After 필, `afterAt`으로 오른쪽 등장 지연)로 만든다.
  둘 다 `src`는 public 기준 경로 `"<video-id>/NN-desc.png"`를 받고 안에서 `staticFile`을 붙인다.
  기본값은 Stage에 맞춰져 있다. 유튜브: 단독 1400 × 최대 590, 비교 800 × 2 × 최대 500. 쇼츠: 단독 900 × 최대 900,
  비교는 세로로 쌓아 900 × 2 × 최대 360(16:9 캡처를 다 보이려면 `width` 640). 세로가 넘치면 아래를 자른다(위 정렬).
  전체를 보여줘야 하면 `width`를 줄인다(16:9 캡처는 1040). 비율은 유지하고 늘이지 않는다. 레티나 원본을 리사이즈하지 않는다.
- Studio에서 편집 가능하도록 애니메이션 값은 `Interactive.Div` 안에 인라인 `interpolate()`로 둔다
  (remotion-interactivity 스킬 참고).

## 장면 작성 규칙

- 장면 파일 하나 = `<Scene>` 안에 `ChapterChip` / `Stage`(비주얼) / `TitleCard` / `Caption`들.
- 시간은 `const s = (sec: number) => Math.round(sec * fps)` 헬퍼로 초 단위로 쓴다.
- `Caption`은 `from`/`to`를 초로 받는다. 대본 문장을 그대로 넣고, 긴 문장은 두 개로 나눈다.
- 이유·챕터 장면은 `TitleCard` 3초로 시작하고, 첫 비주얼은 2.6초에 시작해 겹치게 한다(빈 프레임 방지).
- 나중에 나타나는 요소 자리에는 고정 크기 슬롯 `div`를 미리 두어 레이아웃이 점프하지 않게 한다.
- 장면 길이는 대본 타임스탬프를 따른다. 장면 사이 fade 15프레임. 총 길이 = 장면 합 − 전환 수 × 15.
- 나레이션이 없으면 자막이 대본을 전달한다. 나레이션 mp3가 생기면 `public/`에 넣고
  `@remotion/media`의 `<Audio>`로 추가한 뒤 자막 타이밍을 음성에 맞춘다.

## 새 영상 만들기

1. 사용자가 대본을 직접 준다(장면 구분·타임스탬프·자막 문장, 필요하면 이미지). 폴더는 `src/videos/<video-id>/`,
   컴포넌트·컴포지션 id는 PascalCase(`<Pascal>`). 이미지는 `public/<video-id>/NN-desc.png`에 둔다.
2. `src/videos/_template/TemplateVideo.tsx`를 참고해 장면마다 `scenes/S<n><제목>.tsx`를 만들고, `<Pascal>.tsx`에서
   `TransitionSeries`로 잇는다(연결 예시는 `src/videos/_template/TemplateMain.tsx`).
3. `Root.tsx`에 메인 컴포지션(`id="<Pascal>"`)과 `<Folder name="<Pascal>-Scenes">` 안 장면별 컴포지션(`S<n>-<제목>`)을 등록한다.
   둘 다 `defaultProps={{ platform: "youtube" }} {...FRAME}`를 붙인다(defaultProps는 Studio가 되써야 하므로 인라인 리터럴로).
4. `npm run lint` 통과 → `npm run preview -- <CompId>`로 `out/sheets/`의 컨택트 시트를 눈으로 확인 →
   의심되는 프레임은 `npx remotion still <CompId> --frame=N --scale=0.5 out/check.jpg`.
   쇼츠도 낼 영상이면 `npm run preview -- <CompId> 60 --props='{"platform":"shorts"}'`로 한 번 더 본다.
5. 사용자와 장면 단위로 수정한다. 피드백은 "S3 캡션 2번", "S2 비주얼 늦춰줘"처럼 장면 번호로 받는다.
6. mp4 렌더는 사용자가 요청할 때만: `npx remotion render <CompId> out/<video-id>.mp4`,
   쇼츠는 `npx remotion render <CompId> --props='{"platform":"shorts"}' out/<video-id>-shorts.mp4`. 렌더 후 경로와 길이를 알린다.

## 에셋 만들기 (영상이 아닌 부품)

영상 한 편이 아니라 다른 편집툴에 얹을 부품(로어서드, 카운트다운, 진행 바 등)은
`src/assets/<asset-id>/`에 만든다. 영상과 다른 부분만 적는다.

- 루트는 `<Scene>`이 아니라 `AssetRoot`. 에셋은 **투명 배경**으로 렌더하므로 Background를 깔지 않는다.
  배경색을 주는 스타일도 넣지 않는다(투명이 죽는다).
- Root.tsx의 `<Folder name="Assets">`에 두 개를 등록한다: `<CompId>`(투명, 실제 납품물)와
  `<CompId>-Check`(`backdrop="dark"`, 눈으로 확인용). jpeg 컨택트 시트는 투명을 검게 보여주므로
  `npm run preview`는 항상 `-Check` 쪽으로 돌린다.
- 디자인 토큰(colors / radius / Text / Pop / Card)은 영상과 똑같이 shared에서 가져온다.
  그 에셋에서만 쓰는 부품(전용 아이콘 등)은 shared에 올리지 말고 에셋 폴더 안에 둔다.
- 음원·이미지는 `public/assets/<asset-id>/`에 둔다.
- 길이가 소재(음원 등)를 따라가야 하면 `calculateMetadata`에서 잡는다.
- **오디오 분석은 쓰지 않는다.** `@remotion/media-utils`의 `useAudioData` / `visualizeAudio` /
  `getWaveformPortion`은 음원 전체를 메모리로 디코딩해서 노트북 메모리·CPU를 순간적으로 크게 잡아먹는다.
  파형이나 비트에 반응하는 비주얼은 만들지 않는다(사용자 확정). 음악은 `@remotion/media`의 `<Audio>`로
  재생만 한다.
- 렌더: `npm run asset -- <CompId> [webm|mov|both] [--with-audio]` → `out/assets/`
  - webm = vp9 + yuva420p(웹·프리미어), mov = ProRes 4444(프리미어·파컷에서 가장 안전)
  - 에셋은 오버레이라 기본이 `--muted`다. 소리를 넣으려면 `--with-audio`.
  - 뒤에 붙인 플래그는 그대로 remotion render로 넘어간다(`--props=...`, `--frames=0-29` 등).
  - **투명 렌더 함정 두 개.** `remotion.config.ts`가 image format을 jpeg으로 잡아 두어
    `--image-format=png`이 없으면 결과가 불투명해진다. ProRes는 `--prores-profile=4444`만 주면
    `-pix_fmt yuv420p`로 인코딩되어 알파가 사라지므로 `--pixel-format=yuva444p10le`도 필요하다.
    둘 다 `scripts/asset.sh`가 처리한다.
  - 알파 확인: `ffprobe -v error -select_streams v:0 -show_entries stream=pix_fmt,profile -of default=nw=1 <파일>`
    (webm은 알파를 별도 트랙에 두어 pix_fmt가 yuv420p로 보인다. `stream_tags`의 `alpha_mode=1`을 보거나
    `ffmpeg -c:v libvpx-vp9 -i x.webm -vf alphaextract -vframes 1 a.png`로 마스크를 직접 본다.)
    등장 애니메이션 때문에 0번 프레임은 원래 완전 투명이니 중간 프레임으로 확인한다.

## 공용 컴포넌트 변경 규칙

- `src/shared/`를 바꾸면 모든 영상에 영향이 간다. 영상 하나만을 위한 변경은 넣지 않는다.
  필요하면 prop(옵션)을 추가하거나, 그 영상 폴더 안에 로컬 컴포넌트를 만든다.
- shared를 바꾼 뒤에는 기존 영상을 `npm run preview`로 다시 확인한다.
- 새로 만든 부품이 두 번째 영상에서도 쓰이면 그때 shared로 올린다.

## 명령어

```
npm run dev                          Studio 미리보기 (localhost:3000)
npm run lint                         eslint + tsc
npm run preview -- <CompId> [N] [render 플래그...]   N프레임 간격 컨택트 시트 → out/sheets/ (Pillow 필요)
npm run preview -- <CompId> 60 --props='{"platform":"shorts"}'   쇼츠 컨택트 시트
npm run asset -- <CompId> [webm|mov|both]   투명 배경 에셋 렌더 → out/assets/
npx remotion render <CompId> out/x.mp4
npx remotion render <CompId> --props='{"platform":"shorts"}' out/x-shorts.mp4
npx remotion add <package>           @remotion/* 패키지는 반드시 이걸로 설치 (버전 일치)
```

## 기타

- Tailwind v4가 스캐폴드에 포함되어 있지만 쓰지 않는다. 스타일은 전부 인라인.
- 한글 폰트는 서브셋 요청이 많아 `fonts.ts`에 `ignoreTooManyRequestsWarning`을 켜 두었다.
- Remotion 4.0.541 고정. 업그레이드는 remotion-upgrade 스킬로.
