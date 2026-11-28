import { Sequence } from "remotion";
import {
  colors,
  Pill,
  Pop,
  Scene,
  Stage,
  Stamp,
  Text,
} from "../../../shared";
import { Caps, Column, RESULT, Show, Slot, Term, useClock } from "../parts";

// 설계도 S16·S17. 같은 파워셸 창에서: 함수는 다시 실행되는데(메모리에 있다) 파일은 없다(False).
export const S16Proof: React.FC = () => {
  const c = useClock("S16");
  const T = c.T;
  return (
    <Scene>
      <Stage>
        <Column gap={28}>
          <Term
            title="Windows PowerShell"
            chrome="windows"
            width={900}
            height={400}
            fontSize={30}
            lines={[
              {
                kind: "cmd",
                prompt: "PS> ",
                text: "Invoke-MemTest",
                at: c.f(T[1]),
                typing: 16,
              },
              { kind: "ok", text: RESULT, at: c.f(T[2]) },
              {
                kind: "cmd",
                prompt: "PS> ",
                text: "Test-Path $env:TEMP\\test.ps1",
                at: c.f(T[4]),
                typing: 26,
              },
              { kind: "err", text: "False", at: c.f(T[5]) },
            ]}
          />
          <Slot h={80}>
            <Sequence from={c.f(T[3])} layout="none" name="Pill">
              <Pop name="Pill">
                <Pill tone="brand">함수는 메모리에 있다</Pill>
              </Pop>
            </Sequence>
          </Slot>
          <Slot h={90}>
            <Sequence from={c.f(T[5] + 0.25)} layout="none" name="Stamp">
              <Stamp tone="danger">False</Stamp>
            </Sequence>
          </Slot>
          <Show p={c.ramp(T[6])}>
            <Text variant="body" color={colors.textMuted}>
              DownloadString은 파일을 쓰지 않는다
            </Text>
          </Show>
        </Column>
      </Stage>

      <Caps scene="S16" />
    </Scene>
  );
};
