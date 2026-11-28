import { Sequence } from "remotion";
import {
  Card,
  colors,
  Cross,
  Pill,
  Pop,
  Scene,
  Stage,
  Strike,
  Text,
} from "../../../shared";
import {
  ArrowDown,
  Caps,
  Column,
  ShieldIcon,
  Show,
  Slot,
  useClock,
} from "../parts";

const LINE = {
  width: 76,
  height: 76,
  viewBox: "0 0 72 72",
  fill: "none",
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  style: { flex: "none" },
} as const;
const ROW: React.CSSProperties = {
  flexDirection: "row",
  justifyContent: "flex-start",
  gap: 24,
  padding: "26px 32px",
};
const TOOL: React.CSSProperties = { gap: 12, padding: "28px 16px" };

// 파일 스캔(문서 + 돋보기).
const FileSearchIcon: React.FC = () => (
  <svg {...LINE} stroke={colors.textSecondary}>
    <path d="M30 64 H16 V6 H38 L52 20 V32" />
    <path d="M38 6 V20 H52" />
    <circle cx="46" cy="50" r="11" />
    <path d="M54 58 L64 68" />
  </svg>
);

// 지켜본다(눈).
const EyeIcon: React.FC = () => (
  <svg {...LINE} stroke={colors.highlight}>
    <path d="M6 36 C16 18 56 18 66 36 C56 54 16 54 6 36 Z" />
    <circle cx="36" cy="36" r="9" />
  </svg>
);

// 로그(줄이 적힌 기록).
const LogIcon: React.FC = () => (
  <svg {...LINE} stroke={colors.textSecondary}>
    <rect x="12" y="8" width="48" height="56" rx="8" />
    <path d="M22 24 H50 M22 36 H50 M22 48 H40" />
  </svg>
);

// 설계도 S19. 파일 스캔으로는 못 잡는다 → 실행되는 순간을 본다 → 윈도우에 이미 있는 장치(다음 편).
export const S19Outro: React.FC = () => {
  const c = useClock("S19");
  const T = c.T;
  const strikeAt = T[1] + 0.3; // "…방식으로는 못 잡습니다"
  return (
    <Scene>
      <Stage>
        <Column gap={18}>
          {/* 파일 스캔: 못 잡는다 */}
          <Card
            width={900}
            style={{ ...ROW, opacity: 1 - 0.45 * c.ramp(strikeAt + 0.4, 0.4) }}
          >
            <FileSearchIcon />
            <div style={{ flex: 1, textAlign: "left" }}>
              <Text variant="strong" style={{ fontSize: 44 }}>
                {c.now < strikeAt ? (
                  "파일 스캔"
                ) : (
                  <Sequence from={c.f(strikeAt)} layout="none" name="Strike">
                    <Strike>파일 스캔</Strike>
                  </Sequence>
                )}
              </Text>
              <Text variant="small" color={colors.textMuted}>
                검사할 파일이 없다
              </Text>
            </div>
            <div style={{ width: 64, height: 64, flex: "none" }}>
              <Sequence from={c.f(strikeAt)} layout="none" name="Cross">
                <Cross size={64} />
              </Sequence>
            </div>
          </Card>

          <ArrowDown show={c.ramp(T[2])} />

          {/* 대신 실행되는 순간을 본다 */}
          <Show p={c.ramp(T[2], 0.5)}>
            <Card
              width={900}
              style={{
                ...ROW,
                padding: "32px 32px",
                border: `1px solid ${colors.brand}`,
                backgroundColor: colors.brandTint,
              }}
            >
              <EyeIcon />
              <Text
                variant="strong"
                style={{ fontSize: 52, textAlign: "left", lineHeight: 1.25 }}
              >
                실행되는{" "}
                <span style={{ color: colors.highlight }}>순간</span>을 본다
              </Text>
            </Card>
          </Show>

          <div style={{ height: 12 }} />

          {/* 윈도우에 이미 있는 장치 → 다음 편 */}
          <Show p={c.ramp(T[3])} dy={0}>
            <Text variant="small" color={colors.textMuted}>
              윈도우에 이미 있는 장치
            </Text>
          </Show>
          <div style={{ display: "flex", gap: 24, width: "100%" }}>
            <Show p={c.ramp(T[3], 0.45)} style={{ flex: 1 }}>
              <Card style={TOOL}>
                <LogIcon />
                <Text variant="strong" style={{ fontSize: 34 }}>
                  스크립트 블록 로깅
                </Text>
              </Card>
            </Show>
            <Show p={c.ramp(T[3] + 0.3, 0.45)} style={{ flex: 1 }}>
              <Card style={TOOL}>
                <ShieldIcon size={66} />
                <Text variant="strong" style={{ fontSize: 34 }}>
                  AMSI
                </Text>
              </Card>
            </Show>
          </div>
          <Slot h={80}>
            <Sequence from={c.f(T[4])} layout="none" name="Next">
              <Pop name="Next">
                <Pill tone="brand">다음 편에서 계속</Pill>
              </Pop>
            </Sequence>
          </Slot>
        </Column>
      </Stage>

      <Caps scene="S19" />
    </Scene>
  );
};
