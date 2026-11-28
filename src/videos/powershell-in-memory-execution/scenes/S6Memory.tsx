import { alpha, colors, Scene, Stage, Text } from "../../../shared";
import {
  ArrowDown,
  Box,
  Caps,
  ChipIcon,
  Column,
  DriveIcon,
  PlayIcon,
  useClock,
} from "../parts";

// 설계도 S6. 코드는 원래 메모리에서 돈다: 평소에도 디스크 → 메모리 → 실행 순서다.
// 맨 위에 메모리 칩 타일을 첫 프레임부터 두고, 상자마다 아이콘을 붙였다(드라이브 · 메모리 칩 · 재생 버튼).
export const S6Memory: React.FC = () => {
  const c = useClock("S6");
  const T = c.T;
  const run = c.mix(4, 0.45); // "…올린 다음 실행하거든요"
  return (
    <Scene>
      <Stage>
        <Column gap={18}>
          <div
            style={{
              width: 132,
              height: 132,
              flex: "none",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 32,
              backgroundColor: colors.brandTint,
              border: `1px solid ${alpha(colors.brand, 0.5)}`,
              scale: 1.06 - 0.06 * c.ramp(0, 0.6),
            }}
          >
            <ChipIcon size={84} />
          </div>
          <Text variant="subheading">
            코드는 원래
            <br />
            <span style={{ color: colors.highlight }}>메모리</span>에서 돈다
          </Text>
          <div style={{ height: 10 }} />
          <Box
            h={120}
            icon={<DriveIcon size={68} />}
            show={c.ramp(T[1])}
            sub="파일 = 보관 장소"
          >
            디스크
          </Box>
          <ArrowDown show={c.ramp(T[3])} />
          <Box
            h={120}
            tone="brand"
            icon={<ChipIcon size={68} />}
            show={c.ramp(T[3])}
          >
            메모리
          </Box>
          <ArrowDown show={c.ramp(run)} />
          <Box
            h={120}
            tone="ok"
            icon={<PlayIcon size={64} />}
            show={c.ramp(run)}
          >
            실행
          </Box>
        </Column>
      </Stage>

      <Caps scene="S6" />
    </Scene>
  );
};
