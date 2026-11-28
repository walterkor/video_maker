import { alpha, Card, colors, Scene, Stage, Text } from "../../../shared";
import { Caps, ChipIcon, Column, Show, useClock } from "../parts";

const LINE = {
  fill: "none",
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
const CARD: React.CSSProperties = { gap: 10, padding: "28px 18px" };

// 파일 없음(문서 + 사선).
const FileOffIcon: React.FC = () => (
  <svg width={76} height={76} viewBox="0 0 72 72" {...LINE} stroke={colors.textSecondary}>
    <path d="M18 8 H42 L56 22 V64 H18 Z" />
    <path d="M42 8 V22 H56" />
    <path d="M10 62 L62 10" stroke={colors.danger} strokeWidth={5} />
  </svg>
);

// 설계도 S4. 오늘의 주제: 파워셸 인메모리 실행 · 파일리스 공격.
// 파워셸 앱 아이콘(>_)을 첫 프레임부터 두고, 두 용어를 아이콘 카드로 나눠 보여 준다.
export const S4Topic: React.FC = () => {
  const c = useClock("S4");
  const T = c.T;
  const cursor = Math.floor(c.now * 2) % 2 === 0; // 프롬프트 커서 깜빡임
  return (
    <Scene>
      <Stage>
        <Column gap={30}>
          <div
            style={{
              width: 160,
              height: 160,
              flex: "none",
              borderRadius: 36,
              backgroundColor: colors.brandTint,
              border: `1px solid ${alpha(colors.brand, 0.5)}`,
              scale: 1.06 - 0.06 * c.ramp(0, 0.6),
            }}
          >
            <svg
              width={160}
              height={160}
              viewBox="0 0 160 160"
              {...LINE}
              stroke={colors.highlight}
              strokeWidth={12}
            >
              <path d="M46 52 L84 80 L46 108" />
              <path d="M94 112 H122" opacity={cursor ? 1 : 0.25} />
            </svg>
          </div>
          <Text variant="overline" color={colors.textMuted}>
            공격자들이 자주 쓰는 기법
          </Text>
          <Show p={c.ramp(c.mix(0, 0.5), 0.5)}>
            <Text variant="title">
              파워셸
              <br />
              <span style={{ color: colors.highlight }}>인메모리 실행</span>
            </Text>
          </Show>

          <div style={{ display: "flex", gap: 24, width: "100%" }}>
            <Show p={c.ramp(T[1], 0.45)} style={{ flex: 1 }}>
              <Card style={CARD}>
                <ChipIcon />
                <Text variant="strong" style={{ fontSize: 40 }}>
                  인메모리
                </Text>
                <Text variant="small" color={colors.textMuted}>
                  메모리에서 바로 실행
                </Text>
              </Card>
            </Show>
            <Show p={c.ramp(c.mix(1, 0.45), 0.45)} style={{ flex: 1 }}>
              <Card style={CARD}>
                <FileOffIcon />
                <Text variant="strong" style={{ fontSize: 40 }}>
                  파일리스
                </Text>
                <Text variant="small" color={colors.textMuted}>
                  디스크에 파일 없음
                </Text>
              </Card>
            </Show>
          </div>
        </Column>
      </Stage>

      <Caps scene="S4" />
    </Scene>
  );
};
