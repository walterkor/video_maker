import { Sequence } from "remotion";
import { Pill, Pop, Scene, Stage } from "../../../shared";
import { Caps, Column, Slot, Term, useClock } from "../parts";

// 설계도 S12. 칼리 쪽 터미널에 test.ps1을 가져간 요청 기록이 한 줄 남는다.
// 192.0.2.20은 윈도우 VM 예시 주소, 줄 모양은 python http.server 기본 로그 형식.
export const S12Log: React.FC = () => {
  const c = useClock("S12");
  const T = c.T;
  return (
    <Scene>
      <Stage>
        <Column>
          <Term
            title="kali"
            width={900}
            height={350}
            fontSize={26}
            lines={[
              { kind: "cmd", text: "python3 -m http.server 80", at: 0 },
              {
                kind: "out",
                text: "Serving HTTP on 0.0.0.0 port 80 (http://0.0.0.0:80/) ...",
                at: 0,
              },
              {
                kind: "ok",
                text: '192.0.2.20 - - [28/Nov/2026 12:00:00] "GET /test.ps1 HTTP/1.1" 200 -',
                at: c.f(T[1]),
              },
            ]}
          />
          <Slot h={80}>
            <Sequence from={c.f(T[2])} layout="none" name="Pill">
              <Pop name="Pill">
                <Pill tone="brand">요청 기록 한 줄</Pill>
              </Pop>
            </Sequence>
          </Slot>
        </Column>
      </Stage>

      <Caps scene="S12" />
    </Scene>
  );
};
