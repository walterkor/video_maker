import { Pill, Scene, Stage } from "../../../shared";
import { Caps, Column, Term, useClock } from "../parts";

// 설계도 S9. 테스트 스크립트 test.ps1: 악성코드가 아니라 메시지만 찍는다.
export const S9Script: React.FC = () => {
  const c = useClock("S9");
  const T = c.T;
  return (
    <Scene>
      <Stage>
        <Column>
          <Pill tone="success">악성코드 아님 · 메시지만 찍는다</Pill>
          <Term
            title="test.ps1"
            width={900}
            height={390}
            fontSize={26}
            lines={[
              { kind: "out", text: "function Invoke-MemTest {", at: c.f(T[2]) },
              {
                kind: "ok",
                text: '  Write-Host "[+] 메모리에서 실행됨 → 호스트: $env:COMPUTERNAME / 유저: $env:USERNAME"',
                at: c.f(T[3]),
              },
              { kind: "out", text: "}", at: c.f(T[3]) + 6 },
              { kind: "out", text: "Invoke-MemTest", at: c.f(T[4]) },
            ]}
          />
        </Column>
      </Stage>

      <Caps scene="S9" />
    </Scene>
  );
};
