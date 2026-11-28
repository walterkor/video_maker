import { Pill, Scene, Stage } from "../../../shared";
import { ArrowDown, Box, Caps, Column, useClock, XMark } from "../parts";

const CODE = '"function Invoke-MemTest { … }"';

// 설계도 S5. 인메모리 실행이란: 네트워크에서 받은 코드가 문자열로 메모리에 올라가 바로 실행된다.
export const S5Define: React.FC = () => {
  const c = useClock("S5");
  const T = c.T;
  const typed = CODE.slice(0, Math.round(c.lin(T[2], 0.9) * CODE.length));
  const run = c.mix(2, 0.45); // "바로 실행"
  return (
    <Scene>
      <Stage>
        <Column gap={18}>
          <Pill>
            디스크 저장 <XMark />
          </Pill>
          <div style={{ height: 12 }} />
          <Box tone="mid" sub="받아 온 코드">
            네트워크
          </Box>
          <ArrowDown show={c.ramp(T[1])} />
          {/* 문자열이 타이핑되는 동안 높이가 변하지 않게 빈 줄을 채워 둔다 */}
          <Box tone="brand" show={c.ramp(T[1])} sub={typed || " "} subMono>
            메모리
          </Box>
          <ArrowDown show={c.ramp(run)} />
          <Box tone="ok" show={c.ramp(run)}>
            바로 실행
          </Box>
        </Column>
      </Stage>

      <Caps scene="S5" />
    </Scene>
  );
};
