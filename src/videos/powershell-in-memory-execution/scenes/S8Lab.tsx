import { alpha, Card, colors, Scene, Stage, Text } from "../../../shared";
import { Caps, Column, Show, useClock } from "../parts";

const LINE = {
  fill: "none",
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
const DEVICE: React.CSSProperties = { flex: 1, gap: 10, padding: "30px 16px" };
const PANES = [
  [42, 30],
  [62, 30],
  [42, 50],
  [62, 50],
] as const;

// 서버(랙 세 칸). 칼리 리눅스 = 악성코드 서버 역할.
const ServerIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width={150} height={150} viewBox="0 0 120 120" {...LINE} stroke={color}>
    {[14, 47, 80].map((y) => (
      <g key={y}>
        <rect x="10" y={y} width="100" height="26" rx="6" />
        <path d={`M62 ${y + 13} H96`} />
        <circle cx="26" cy={y + 13} r="3.5" fill={colors.success} stroke="none" />
        <circle cx="38" cy={y + 13} r="3.5" fill={colors.success} stroke="none" />
      </g>
    ))}
  </svg>
);

// PC(모니터). 화면에 창 네 칸. 윈도우 VM = 사용자 PC 역할.
const PcIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width={150} height={150} viewBox="0 0 120 120" {...LINE} stroke={color}>
    <rect x="8" y="14" width="104" height="68" rx="8" />
    <path d="M48 82 L44 102 H76 L72 82" />
    <path d="M32 106 H88" />
    {PANES.map(([x, y]) => (
      <rect
        key={`${x}-${y}`}
        x={x}
        y={y}
        width="16"
        height="16"
        rx="2"
        fill={colors.accent}
        stroke="none"
      />
    ))}
  </svg>
);

// 설계도 S8. 실습 환경: 칼리 = 악성코드 서버 역할(서버 모양), 윈도우 VM = 사용자 PC 역할(모니터 모양).
// 나레이션에 격리 안내가 없어서 화면 문구(점선 영역 라벨)로만 넣는다. 0프레임부터 보인다.
export const S8Lab: React.FC = () => {
  const c = useClock("S8");
  const T = c.T;
  const kali = c.now >= T[1]; // "칼리 리눅스는 악성코드가 있는 서버,"
  const win = c.now >= T[2]; // "윈도우는 사용자 PC라고…"
  return (
    <Scene>
      <Stage>
        <Column>
          <div
            style={{
              width: "100%",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              padding: "32px 28px 36px",
              borderRadius: 20,
              border: `2px dashed ${alpha(colors.success, 0.35)}`,
            }}
          >
            <Text variant="small" color={colors.success}>
              격리된 실습망 · 본인 장비에서만
            </Text>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                width: "100%",
              }}
            >
              <Card
                style={{
                  ...DEVICE,
                  border: `1px solid ${kali ? colors.brand : colors.border}`,
                  backgroundColor: kali ? colors.brandTint : colors.surface,
                }}
              >
                <ServerIcon
                  color={kali ? colors.highlight : colors.textSecondary}
                />
                <Text variant="strong" style={{ fontSize: 40 }}>
                  칼리 리눅스
                </Text>
                <Show p={c.ramp(T[1])} dy={8}>
                  <Text variant="small" color={colors.textMuted}>
                    악성코드 서버 역할
                  </Text>
                  <Text variant="small" mono color={colors.textDim}>
                    192.0.2.10
                  </Text>
                </Show>
              </Card>

              {/* 두 VM을 잇는 실습망 */}
              <svg
                width={48}
                height={40}
                viewBox="0 0 48 40"
                {...LINE}
                stroke={colors.textDim}
                style={{ flex: "none", opacity: c.ramp(0.4, 0.4) }}
              >
                <path d="M6 20 H42 M14 10 L4 20 L14 30 M34 10 L44 20 L34 30" />
              </svg>

              <Card
                style={{
                  ...DEVICE,
                  border: `1px solid ${win ? alpha(colors.accent, 0.6) : colors.border}`,
                }}
              >
                <PcIcon color={win ? colors.text : colors.textSecondary} />
                <Text variant="strong" style={{ fontSize: 40 }}>
                  윈도우 VM
                </Text>
                <Show p={c.ramp(T[2])} dy={8}>
                  <Text variant="small" color={colors.textMuted}>
                    사용자 PC 역할
                  </Text>
                  {/* 왼쪽 카드와 높이를 맞추는 빈 줄 */}
                  <Text variant="small">{" "}</Text>
                </Show>
              </Card>
            </div>
          </div>
        </Column>
      </Stage>

      <Caps scene="S8" />
    </Scene>
  );
};
