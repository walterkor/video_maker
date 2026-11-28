import { interpolate } from "remotion";
import { alpha, Card, colors, Scene, Stage, Text } from "../../../shared";
import {
  Caps,
  Column,
  DownloadMark,
  Envelope,
  FileChip,
  Monitor,
  Show,
  Skull,
  useClock,
} from "../parts";

const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const INNER: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 10,
  width: "100%",
};
const CHIP_ROW: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 10,
};

// 훅(설계도 S1). 0프레임부터 큰 모니터 + 해골이 보이고(썸네일), 자막마다 화면이 바뀐다.
// 인트로는 이목을 끌어야 해서 멈춰 있는 구간을 만들지 않는다.
export const S1Hook: React.FC = () => {
  const c = useClock("S1");
  const T = c.T;
  const big = 1 - c.ramp(T[1], 0.8); // 1 = 화면 가득(시작), 0 = 제자리
  const zoom = 1 + 0.075 * (1 - c.ramp(0, 0.6)); // 첫 0.6초 살짝 줌아웃
  // 0.7초에 글리치 두 번(좌우 6px), 같은 때 눈이 깜빡인다.
  const glitch =
    c.now >= 0.7 && c.now < 0.77 ? -6 : c.now >= 0.77 && c.now < 0.84 ? 6 : 0;
  const blink =
    (c.now >= 0.7 && c.now < 0.77) || (c.now >= 0.9 && c.now < 0.97);
  const eyes = blink ? 0.2 : 0.15 + 0.85 * c.lin(0.4, 0.15);
  // "그런 모습일 겁니다": 해골이 한 번 맥박 치고 카드 테두리가 붉게 번쩍인다.
  const pulse = interpolate(
    c.now,
    [T[4], T[4] + 0.25, T[4] + 0.5],
    [1, 1.15, 1],
    CL,
  );
  const flash = interpolate(
    c.now,
    [T[4], T[4] + 0.15, T[4] + 0.7],
    [0, 1, 0],
    CL,
  );
  const cardStyle: React.CSSProperties = {
    flex: 1,
    gap: 12,
    padding: "28px 18px",
    border: `1px solid ${flash > 0.02 ? alpha(colors.danger, 0.25 + 0.75 * flash) : colors.border}`,
  };
  const loadFrom = c.mix(3, 0.15);
  const progress = c.lin(loadFrom, c.mix(3, 0.6) - loadFrom);

  return (
    <Scene>
      <Stage>
        <Column>
          <Text variant="heading">
            악성코드 <span style={{ color: colors.danger }}>감염</span>
          </Text>

          <div style={{ height: 245, display: "flex", justifyContent: "center" }}>
            <div
              style={{
                transformOrigin: "50% 0%",
                scale: (1 + big) * zoom,
                translate: `0px ${60 * big}px`,
              }}
            >
              <Monitor scan={c.lin(0.6, 1)}>
                <div style={{ translate: `${glitch}px 0px`, scale: pulse }}>
                  <Skull size={118} eyes={eyes} />
                </div>
              </Monitor>
            </div>
          </div>

          <Show
            p={c.ramp(T[1], 0.7)}
            style={{ display: "flex", gap: 24, width: "100%" }}
          >
            <Card style={cardStyle}>
              <Show p={c.ramp(T[2], 0.5)} dx={-40} dy={0} style={INNER}>
                <Envelope />
                <Text variant="label" color={colors.textMuted}>
                  이메일
                </Text>
                <Text variant="strong">첨부파일</Text>
              </Show>
              <div style={CHIP_ROW}>
                <Show p={c.ramp(c.mix(2, 0.45))}>
                  <FileChip bad>invoice.pdf.exe</FileChip>
                </Show>
                <Show p={c.ramp(c.mix(2, 0.75))} dy={0}>
                  <Skull size={46} />
                </Show>
              </div>
            </Card>

            <Card style={cardStyle}>
              <Show p={c.ramp(T[3], 0.5)} dx={40} dy={0} style={INNER}>
                <DownloadMark />
                <Text variant="label" color={colors.textMuted}>
                  다운로드
                </Text>
                <Text variant="strong">크랙 프로그램</Text>
                <div
                  style={{
                    width: "100%",
                    height: 12,
                    borderRadius: 6,
                    overflow: "hidden",
                    backgroundColor: colors.fillStrong,
                  }}
                >
                  <div
                    style={{
                      width: `${progress * 100}%`,
                      height: "100%",
                      backgroundColor: colors.danger,
                    }}
                  />
                </div>
              </Show>
              <div style={CHIP_ROW}>
                <Show p={c.ramp(c.mix(3, 0.65))}>
                  <FileChip bad>setup_crack.exe</FileChip>
                </Show>
                <Show p={c.ramp(c.mix(3, 0.85))} dy={0}>
                  <Skull size={46} />
                </Show>
              </div>
            </Card>
          </Show>
        </Column>
      </Stage>

      <Caps scene="S1" />
    </Scene>
  );
};
