import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  Easing,
} from "remotion";

const SIZES = [
  "2892×396",
  "432×288",
  "356×416",
  "568×452",
  "292×432",
  "432×768",
  "2352×720",
  "1824×308",
  "1080×1080",
  "1200×628",
  "300×600",
  "728×90",
  "970×250",
  "320×50",
  "160×600",
  "300×250",
  "414×896",
  "390×844",
  "1080×1920",
];

function parseSize(s: string): { w: number; h: number } {
  const parts = s.split("×");
  return { w: parseInt(parts[0], 10), h: parseInt(parts[1], 10) };
}

function getDisplayAspect(w: number, h: number): { dw: number; dh: number } {
  const ratio = w / h;
  const BASE = 100;
  if (ratio > 4) {
    return { dw: BASE * 2.5, dh: BASE * 0.35 };
  } else if (ratio > 2) {
    return { dw: BASE * 2.0, dh: BASE * 0.6 };
  } else if (ratio > 1) {
    return { dw: BASE * 1.6, dh: BASE * 0.9 };
  } else if (ratio === 1) {
    return { dw: BASE, dh: BASE };
  } else if (ratio > 0.6) {
    return { dw: BASE * 0.9, dh: BASE * 1.3 };
  } else if (ratio > 0.4) {
    return { dw: BASE * 0.65, dh: BASE * 1.6 };
  } else {
    return { dw: BASE * 0.45, dh: BASE * 2.0 };
  }
}

interface SizeCardProps {
  label: string;
  index: number;
  frame: number;
  tintRed: boolean;
}

const SizeCard: React.FC<SizeCardProps> = ({ label, index, frame, tintRed }) => {
  const appearFrame = index * 15;
  const localFrame = Math.max(0, frame - appearFrame);

  const scaleValue = spring({
    frame: localFrame,
    fps: 60,
    config: { damping: 14, stiffness: 180, mass: 0.7 },
  });

  const opacity = interpolate(localFrame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const { w, h } = parseSize(label);
  const { dw, dh } = getDisplayAspect(w, h);

  const redOverlay = tintRed
    ? interpolate(frame, [350, 390], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div
      style={{
        width: dw,
        height: dh,
        backgroundColor: "#1e1e1e",
        border: "1px solid #333333",
        borderRadius: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${scaleValue})`,
        opacity,
        position: "relative",
        overflow: "hidden",
        margin: 4,
        flexShrink: 0,
      }}
    >
      {/* Red tint overlay */}
      {redOverlay > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(215,55,63,${0.4 * redOverlay})`,
            borderRadius: 4,
          }}
        />
      )}
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: Math.min(dw, dh) * 0.18,
          color: "#ffffff",
          fontWeight: 600,
          letterSpacing: "-0.02em",
          textAlign: "center",
          padding: "0 4px",
          lineHeight: 1.2,
          position: "relative",
          zIndex: 1,
        }}
      >
        {label}
      </span>
    </div>
  );
};

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();

  const tintRed = frame >= 350;

  const crossOpacity = interpolate(frame, [350, 390], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const crossScale = spring({
    frame: Math.max(0, frame - 350),
    fps: 60,
    config: { damping: 12, stiffness: 200, mass: 0.8 },
  });

  const line1Opacity = interpolate(frame, [240, 270], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const line2Opacity = interpolate(frame, [380, 410], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Grid of size cards */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 160,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: 8,
            maxWidth: 1700,
            padding: "0 40px",
          }}
        >
          {SIZES.map((size, i) => (
            <SizeCard
              key={size}
              label={size}
              index={i}
              frame={frame}
              tintRed={tintRed}
            />
          ))}
        </div>
      </AbsoluteFill>

      {/* Big X overlay */}
      {crossOpacity > 0 && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 160,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontSize: 220,
              color: "#d7373f",
              fontWeight: 700,
              fontFamily: "Inter, sans-serif",
              opacity: crossOpacity,
              transform: `scale(${crossScale})`,
              textShadow: "0 0 80px rgba(215,55,63,0.6)",
              lineHeight: 1,
            }}
          >
            ✕
          </div>
        </AbsoluteFill>
      )}

      {/* Text overlay at bottom */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: 60,
          gap: 12,
        }}
      >
        <div
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 48,
            fontWeight: 700,
            color: "#ffffff",
            opacity: line1Opacity,
            letterSpacing: "-0.02em",
            textAlign: "center",
          }}
        >
          1 keyvisual. 19 sizes. Every campaign.
        </div>
        <div
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 36,
            fontWeight: 600,
            color: "#d7373f",
            opacity: line2Opacity,
            letterSpacing: "-0.01em",
            textAlign: "center",
          }}
        >
          Manual resize = hours of repetitive work
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
