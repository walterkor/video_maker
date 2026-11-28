import { Sequence } from "remotion";
import { colors, Scene, Stage, Stamp, Strike, Text } from "../../../shared";
import { ArrowDown, Box, Caps, Column, Gone, Slot, useClock } from "../parts";

const LANE: React.CSSProperties = {
  width: 438,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 14,
};

// 설계도 S7. 보통 실행과 나란히 놓고, 인메모리 실행은 맨 위 디스크가 네트워크로 바뀐다.
export const S7Skip: React.FC = () => {
  const c = useClock("S7");
  const T = c.T;
  const swap = c.ramp(c.mix(1, 0.6), 0.3); // 디스크 → 네트워크
  return (
    <Scene>
      <Stage>
        <Column>
          <div style={{ display: "flex", gap: 24 }}>
            <div style={LANE}>
              <Text variant="small" color={colors.textMuted}>
                보통 실행
              </Text>
              <Box>디스크</Box>
              <ArrowDown />
              <Box tone="brand">메모리</Box>
              <ArrowDown />
              <Box tone="ok">실행</Box>
            </div>

            <div style={{ ...LANE, opacity: c.ramp(0.3, 0.5) }}>
              <Text variant="small" color={colors.highlight}>
                인메모리 실행
              </Text>
              <div style={{ position: "relative", width: "100%", height: 120 }}>
                <Box style={{ position: "absolute", opacity: 1 - swap }}>
                  {c.now < T[1] ? (
                    "디스크"
                  ) : (
                    <Sequence from={c.f(T[1])} layout="none" name="Strike">
                      <Strike>디스크</Strike>
                    </Sequence>
                  )}
                </Box>
                <Box
                  tone="mid"
                  sub={<Gone>디스크</Gone>}
                  style={{ position: "absolute", opacity: swap }}
                >
                  네트워크
                </Box>
              </div>
              <ArrowDown show={c.ramp(T[2])} color={colors.brand} />
              <Box tone="brand">메모리</Box>
              <ArrowDown />
              <Box tone="ok">실행</Box>
            </div>
          </div>

          <Slot h={100}>
            <Sequence from={c.f(T[3])} layout="none" name="Stamp">
              <Stamp tone="danger">검사할 파일 없음</Stamp>
            </Sequence>
          </Slot>
        </Column>
      </Stage>

      <Caps scene="S7" />
    </Scene>
  );
};
