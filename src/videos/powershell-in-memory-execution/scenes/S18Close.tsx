import { colors, Scene, Stage, Text } from "../../../shared";
import {
  Box,
  Caps,
  Column,
  Gone,
  RESULT,
  Show,
  Term,
  useClock,
} from "../parts";

// 설계도 S18. 파워셸 창을 닫으면 함수도 사라진다 → 메모리에도 디스크에도 본체가 없다.
export const S18Close: React.FC = () => {
  const c = useClock("S18");
  const T = c.T;
  const close = c.ramp(T[1] - 0.45, 0.4); // 창이 닫히고 곧바로 다음 상자가 뜬다
  return (
    <Scene>
      <Stage>
        <Column>
          <div style={{ position: "relative", width: 900, height: 260 }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: 1 - close,
                scale: 1 - 0.08 * close,
              }}
            >
              <Term
                title="Windows PowerShell"
                chrome="windows"
                width={900}
                height={260}
                fontSize={28}
                lines={[
                  { kind: "cmd", prompt: "PS> ", text: "Invoke-MemTest", at: 0 },
                  { kind: "ok", text: RESULT, at: 0 },
                ]}
              />
            </div>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                gap: 24,
              }}
            >
              <Box
                tone="off"
                h={150}
                show={c.ramp(T[1])}
                sub={<Gone>Invoke-MemTest</Gone>}
                subMono
                style={{ flex: 1 }}
              >
                메모리
              </Box>
              <Box
                tone="off"
                h={150}
                show={c.ramp(T[2])}
                sub={<Gone>test.ps1</Gone>}
                subMono
                style={{ flex: 1 }}
              >
                디스크
              </Box>
            </div>
          </div>
          <Show p={c.ramp(T[3])}>
            <Text variant="subheading">
              본체가
              <br />
              <span style={{ color: colors.highlight }}>어디에도 없다</span>
            </Text>
          </Show>
        </Column>
      </Stage>

      <Caps scene="S18" />
    </Scene>
  );
};
