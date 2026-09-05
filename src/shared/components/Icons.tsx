import { interpolate, useCurrentFrame } from "remotion";
import { colors } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Check: React.FC<{ size: number; color?: string }> = ({
  size,
  color = colors.success,
}) => {
  const frame = useCurrentFrame();
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle
        cx="50"
        cy="50"
        r="44"
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={280}
        strokeDashoffset={interpolate(frame, [0, 22], [280, 0], clamp)}
      />
      <path
        d="M28 52 L44 68 L74 36"
        fill="none"
        stroke={color}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={80}
        strokeDashoffset={interpolate(frame, [12, 30], [80, 0], clamp)}
      />
    </svg>
  );
};

export const Cross: React.FC<{ size: number; color?: string }> = ({
  size,
  color = colors.danger,
}) => {
  const frame = useCurrentFrame();
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle
        cx="50"
        cy="50"
        r="44"
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeDasharray={280}
        strokeDashoffset={interpolate(frame, [0, 22], [280, 0], clamp)}
      />
      <path
        d="M34 34 L66 66 M66 34 L34 66"
        fill="none"
        stroke={color}
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={100}
        strokeDashoffset={interpolate(frame, [10, 30], [100, 0], clamp)}
      />
    </svg>
  );
};

export const Lock: React.FC<{ size: number; color?: string }> = ({
  size,
  color = colors.highlight,
}) => {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
};

// A horizontal arrow that draws itself from left to right.
export const Arrow: React.FC<{ width: number; color?: string }> = ({
  width,
  color = colors.accent,
}) => {
  const frame = useCurrentFrame();
  return (
    <svg width={width} height={40} viewBox={`0 0 ${width} 40`}>
      <path
        d={`M4 20 H${width - 8}`}
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={width}
        strokeDashoffset={interpolate(frame, [0, 18], [width, 0], clamp)}
      />
      <path
        d={`M${width - 24} 6 L${width - 6} 20 L${width - 24} 34`}
        fill="none"
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={interpolate(frame, [14, 22], [0, 1], clamp)}
      />
    </svg>
  );
};
