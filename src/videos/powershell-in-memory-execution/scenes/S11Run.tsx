import { Scene, Stage } from "../../../shared";
import { Caps, Column, IEX_CMD, RESULT, Term, useClock } from "../parts";

// 설계도 S11. 윈도우 파워셸에서 한 줄로 받아서 실행한다.
export const S11Run: React.FC = () => {
  const c = useClock("S11");
  const T = c.T;
  return (
    <Scene>
      <Stage>
        <Column>
          <Term
            title="Windows PowerShell"
            chrome="windows"
            width={900}
            height={360}
            fontSize={30}
            lines={[
              {
                kind: "cmd",
                prompt: "PS> ",
                text: IEX_CMD,
                at: c.f(T[1]),
                typing: 36,
              },
              { kind: "ok", text: RESULT, at: c.f(c.mix(2, 0.3)) },
            ]}
          />
        </Column>
      </Stage>

      <Caps scene="S11" />
    </Scene>
  );
};
