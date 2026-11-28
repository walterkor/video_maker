import { Sequence } from "remotion";
import {
  alpha,
  Card,
  colors,
  mono,
  Pill,
  Pop,
  sans,
  Scene,
  Stage,
  Stamp,
  Text,
} from "../../../shared";
import {
  Caps,
  Column,
  DriveIcon,
  ShieldIcon,
  Show,
  useClock,
} from "../parts";

const FILES = ["setup_crack.exe", "helper.dll"] as const;
const SWEEP = 1.0; // 백신이 목록을 훑는 시간(초)
const ROW_H = 96;
const CENTER: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};
const RESULT: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  fontFamily: sans,
  fontSize: 34,
  fontWeight: 600,
  whiteSpace: "nowrap",
};

const DocIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width={44} height={56} viewBox="0 0 44 56" style={{ flex: "none" }}>
    <path
      d="M4 3 H28 L40 15 V53 H4 Z"
      fill={colors.surfaceElevated}
      stroke={color}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <path
      d="M28 3 V15 H40"
      fill="none"
      stroke={color}
      strokeWidth={3}
      strokeLinejoin="round"
    />
  </svg>
);

// 설계도 S2·S3. 디스크를 파일 목록 창으로, 백신을 검사 패널로 보여 준다:
// 실행 파일이 목록에 생기고 → 백신이 훑으며 "탐지" → (S3) 파일이 빠진 빈 목록을 다시 훑으면 0개.
export const S2Disk: React.FC = () => {
  const c = useClock("S2");
  const T = c.T;
  const gone = c.ramp(T[3], 0.5); // S3: 파일이 목록에서 빠진다
  const scan1 = T[2] + 0.35;
  const scan2 = T[4];
  const p1 = c.lin(scan1, SWEEP);
  const second = c.now >= scan2; // 빈 디스크를 다시 검사
  const progress = second ? c.lin(scan2, SWEEP) : p1 * (1 - gone);

  return (
    <Scene>
      <Stage>
        <Column gap={28}>
          {/* 디스크 = 파일 목록 창 */}
          <Card
            width={900}
            style={{
              padding: 0,
              overflow: "hidden",
              alignItems: "stretch",
              justifyContent: "flex-start",
            }}
          >
            <div
              style={{
                height: 76,
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "0 28px",
                backgroundColor: colors.surfaceElevated,
                borderBottom: `1px solid ${colors.borderSoft}`,
              }}
            >
              <DriveIcon />
              <Text variant="strong" style={{ fontSize: 36 }}>
                디스크
              </Text>
              <Text variant="small" mono color={colors.textMuted}>
                {"C:\\"}
              </Text>
            </div>

            <div style={{ position: "relative", height: ROW_H * FILES.length }}>
              {FILES.map((name, i) => {
                const p = c.ramp(T[1] + i * 0.35, 0.45);
                const caughtAt = scan1 + (SWEEP * (i + 1)) / FILES.length;
                const scanning =
                  !second &&
                  p1 > i / FILES.length &&
                  p1 < (i + 1) / FILES.length;
                return (
                  <div
                    key={name}
                    style={{
                      height: ROW_H,
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      gap: 20,
                      padding: "0 28px",
                      borderTop: i ? `1px solid ${colors.borderSoft}` : "none",
                      backgroundColor: scanning
                        ? alpha(colors.success, 0.1)
                        : "transparent",
                      opacity: p * (1 - gone),
                      translate: `${gone * 60}px ${(1 - p) * -24}px`,
                    }}
                  >
                    <DocIcon
                      color={
                        c.now >= caughtAt ? colors.danger : colors.textSecondary
                      }
                    />
                    <div
                      style={{
                        flex: 1,
                        textAlign: "left",
                        fontFamily: mono,
                        fontSize: 34,
                        fontWeight: 500,
                        color: colors.text,
                      }}
                    >
                      {name}
                    </div>
                    <Sequence
                      from={c.f(caughtAt)}
                      layout="none"
                      name={`Caught ${name}`}
                    >
                      <Pop name="Caught">
                        <Pill tone="danger" fontSize={28}>
                          탐지
                        </Pill>
                      </Pop>
                    </Sequence>
                  </div>
                );
              })}
              <div style={{ ...CENTER, opacity: c.ramp(T[3] + 0.4, 0.4) }}>
                <Text variant="small" color={colors.textDim}>
                  저장된 파일 없음
                </Text>
              </div>
            </div>
          </Card>

          {/* 백신 = 검사 패널. 진행 막대가 목록을 훑는 것과 같이 찬다 */}
          <Show p={c.ramp(T[2], 0.4)}>
            <Card
              width={900}
              style={{
                padding: "24px 28px",
                flexDirection: "row",
                justifyContent: "flex-start",
                gap: 22,
              }}
            >
              <ShieldIcon />
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <Text
                  variant="strong"
                  style={{ fontSize: 36, textAlign: "left" }}
                >
                  백신 검사
                </Text>
                <div
                  style={{
                    height: 12,
                    borderRadius: 6,
                    overflow: "hidden",
                    backgroundColor: colors.fillStrong,
                  }}
                >
                  <div
                    style={{
                      width: `${progress * 100}%`,
                      height: "100%",
                      backgroundColor: colors.success,
                    }}
                  />
                </div>
              </div>
              <div style={{ position: "relative", width: 190, height: 56 }}>
                <div
                  style={{
                    ...RESULT,
                    color: colors.danger,
                    opacity: c.ramp(scan1 + SWEEP, 0.3) * (1 - gone),
                  }}
                >
                  2개 탐지
                </div>
                <div
                  style={{
                    ...RESULT,
                    color: colors.textMuted,
                    opacity: c.ramp(scan2 + SWEEP, 0.3),
                  }}
                >
                  0개
                </div>
              </div>
            </Card>
          </Show>

          <div style={{ position: "relative", width: "100%", height: 100 }}>
            <div style={{ ...CENTER, opacity: 1 - gone }}>
              <Sequence from={c.f(c.mix(2, 0.6))} layout="none" name="Pill">
                <Pop name="Pill">
                  <Pill tone="success">파일이 남으니 잡을 수 있다</Pill>
                </Pop>
              </Sequence>
            </div>
            <div style={CENTER}>
              <Sequence from={c.f(c.mix(4, 0.55))} layout="none" name="Stamp">
                <Stamp tone="danger">파일이 없다면?</Stamp>
              </Sequence>
            </div>
          </div>
        </Column>
      </Stage>

      <Caps scene="S2" />
    </Scene>
  );
};
