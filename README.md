# video_maker

Remotion으로 유튜브 영상(1920x1080)과 쇼츠(1080x1920)를 만드는 프로젝트.
이 문서는 자주 까먹는 명령 모음이고, 디자인·장면 작성 규칙은 [CLAUDE.md](CLAUDE.md)에 있다.

## 자주 쓰는 명령

| 하고 싶은 것 | 명령 |
| --- | --- |
| Studio 켜기 | `npm run dev` → http://localhost:3000 |
| Studio 끄기 | 켜 둔 터미널에서 `Ctrl+C` |
| 컴포지션 이름(`<CompId>`) 보기 | `npx remotion compositions` |
| 코드 검사 | `npm run lint` |
| 컨택트 시트로 훑어보기 | `npm run preview -- <CompId>` → `out/sheets/` |
| 유튜브 mp4 | `npx remotion render <CompId> out/<이름>.mp4` |
| 쇼츠 mp4 | `npx remotion render <CompId> --props='{"platform":"shorts"}' out/<이름>-shorts.mp4` |
| 투명 배경 에셋 | `npm run asset -- <CompId> both` → `out/assets/` |
| Remotion 업데이트 | [아래 순서](#remotion-업데이트)대로 |

처음 받았거나 `node_modules`가 없으면 `npm install`부터 한다.
Studio는 `yarn dev`로 켜도 되지만, 설치는 npm으로만 한다(`package-lock.json` 기준).

## Studio

- 쇼츠로 보기: 오른쪽 Props 패널의 `platform`을 `shorts`로 바꾼다.
- 켜 둔 터미널을 못 찾겠으면 3000번 포트를 쓰는 프로세스를 끈다.

  ```bash
  kill $(lsof -ti tcp:3000 -sTCP:LISTEN)
  ```

## Remotion 업데이트

1. **Studio를 끈다.** 켜 둔 채로 업데이트하면 Studio는 다시 켤 때까지 옛 버전으로 돈다.
2. 설치된 버전과 최신 버전을 비교한다.

   ```bash
   npx remotion versions
   npm view remotion version
   ```

3. 업데이트한다. `remotion`, `@remotion/*` 패키지와 `.agents/skills/`의 Remotion 스킬이 함께 올라간다.

   ```bash
   npx remotion upgrade
   ```

4. 깨진 곳이 없는지 확인한다.

   ```bash
   npx remotion versions
   npm run lint
   npm run preview -- TemplateMain
   ```

5. `CLAUDE.md` 맨 아래의 "Remotion x.x.x 고정"을 새 버전으로 고친다.
6. 커밋하고 `npm run dev`로 Studio를 다시 켠다.

문제가 생기면 커밋 전에는 이렇게 되돌린다.

```bash
git restore package.json package-lock.json skills-lock.json .agents
npm ci
```

`@remotion/*` 패키지를 새로 추가할 때는 `npm install` 대신 `npx remotion add <패키지>`를 쓴다(버전이 어긋나지 않는다).

## 영상 만드는 순서

1. 이전 영상 정리: Claude에게 "이전 영상 지워줘"라고 한다(`remotion-clean` 스킬).
   `out/`은 git에 없어서 지우면 복구할 수 없으니, 필요한 mp4는 먼저 옮겨 둔다.
2. 대본을 Claude에게 준다. 영상은 `src/videos/<video-id>/`, 이미지는 `public/<video-id>/`에 만들어진다.
3. Studio에서 보면서 "S3 자막 2번 고쳐줘"처럼 장면 번호로 수정한다.
4. mp4로 렌더한다.

지난 영상은 git 태그로 남아 있다. 지금 작업을 건드리지 않고 옆 폴더에 꺼내 본다.

```bash
git tag
git worktree add ../video_maker-old video/<video-id>
```

## 폴더

| 경로 | 내용 |
| --- | --- |
| `src/videos/` | 영상. 하나당 폴더 하나, `_template/`이 시작점 |
| `src/shared/` | 공용 디자인 시스템. 바꾸면 모든 영상에 영향 |
| `src/assets/` | 다른 편집툴에 얹는 투명 배경 부품 |
| `src/Root.tsx` | 컴포지션 등록 |
| `public/` | 이미지·음원 |
| `out/` | 렌더 결과물 (git에 안 올라감) |
