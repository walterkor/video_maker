import { Sequence } from "remotion";
import { Pill, Pop, Scene, Stage } from "../../../shared";
import { Caps, Column, Slot, Term, useClock } from "../parts";

// 설계도 S10. 칼리에서 이 폴더를 HTTP 웹 서버로 연다.
export const S10Server: React.FC = () => {
  const c = useClock("S10");
  const T = c.T;
  return (
    <Scene>
      <Stage>
        <Column>
          <Term
            title="kali"
            width={900}
            height={390}
            fontSize={30}
            lines={[
              { kind: "cmd", text: "ls", at: c.f(T[0] + 0.2), typing: 6 },
              { kind: "out", text: "test.ps1", at: c.f(T[0] + 0.7) },
              {
                kind: "cmd",
                text: "python3 -m http.server 80",
                at: c.f(T[1]),
                typing: 24,
              },
              {
                kind: "out",
                text: "Serving HTTP on 0.0.0.0 port 80 (http://0.0.0.0:80/) ...",
                at: c.f(T[1]) + 32,
              },
            ]}
          />
          <Slot h={80}>
            <Sequence from={c.f(T[3])} layout="none" name="Pill">
              <Pop name="Pill">
                <Pill tone="brand">test.ps1을 웹에서 받아 갈 수 있다</Pill>
              </Pop>
            </Sequence>
          </Slot>
        </Column>
      </Stage>

      <Caps scene="S10" />
    </Scene>
  );
};
