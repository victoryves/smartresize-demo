import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
} from "remotion";

const SRIcon: React.FC<{ size: number; glowOpacity: number }> = ({ size, glowOpacity }) => {
  const cell = size / 2 - 4;
  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Glow */}
      <div
        style={{
          position: "absolute",
          width: size * 2.5,
          height: size * 2.5,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(20,115,230,${0.4 * glowOpacity}) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `${cell}px ${cell}px`,
          gridTemplateRows: `${cell}px ${cell}px`,
          gap: 6,
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ width: cell, height: cell, backgroundColor: "#1473e6", borderRadius: 7 }} />
        <div style={{ width: cell * 0.6, height: cell, backgroundColor: "#1473e6", borderRadius: 7, alignSelf: "start" }} />
        <div style={{ width: cell, height: cell * 0.6, backgroundColor: "#1473e6", borderRadius: 7, alignSelf: "end" }} />
        <div style={{ width: cell * 0.6, height: cell * 0.6, backgroundColor: "#1473e6", borderRadius: 7, alignSelf: "end" }} />
      </div>
    </div>
  );
};

export const EndCardScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Fade in from black
  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Icon
  const iconScale = spring({
    frame: Math.max(0, frame - 20),
    fps: 60,
    config: { damping: 14, stiffness: 160, mass: 0.8 },
  });
  const iconOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "Smart Resize" springs in frame 30-90
  const titleScale = spring({
    frame: Math.max(0, frame - 30),
    fps: 60,
    config: { damping: 14, stiffness: 180, mass: 0.8 },
  });
  const titleOpacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtitle fades in 90-150
  const subtitleOpacity = interpolate(frame, [90, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Price fades in 150-210
  const priceOpacity = interpolate(frame, [150, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // URL fades in 240-270
  const urlOpacity = interpolate(frame, [240, 270], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulsing glow from frame 270
  const glowPulse =
    frame >= 270
      ? Math.sin(((frame - 270) / 60) * Math.PI) * 0.5 + 0.5
      : 0;
  const glowBase = interpolate(frame, [270, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowOpacity = glowBase * (0.5 + 0.5 * glowPulse);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a0a",
        opacity: fadeIn,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 0,
      }}
    >
      {/* Icon */}
      <div
        style={{
          transform: `scale(${iconScale})`,
          opacity: iconOpacity,
          marginBottom: 28,
        }}
      >
        <SRIcon size={100} glowOpacity={glowOpacity} />
      </div>

      {/* Smart Resize */}
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 96,
          fontWeight: 700,
          color: "#ffffff",
          letterSpacing: "-0.04em",
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
          transformOrigin: "center center",
          lineHeight: 1,
          marginBottom: 16,
        }}
      >
        Smart Resize
      </div>

      {/* for Adobe Photoshop */}
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 40,
          fontWeight: 400,
          color: "#999999",
          letterSpacing: "-0.01em",
          opacity: subtitleOpacity,
          marginBottom: 36,
        }}
      >
        for Adobe Photoshop
      </div>

      {/* Price */}
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 48,
          fontWeight: 600,
          color: "#1473e6",
          letterSpacing: "-0.02em",
          opacity: priceOpacity,
          marginBottom: 60,
        }}
      >
        $79 — one-time purchase
      </div>

      {/* URL */}
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 28,
          fontWeight: 400,
          color: "#666666",
          letterSpacing: "-0.01em",
          opacity: urlOpacity,
        }}
      >
        smartresize.me
      </div>
    </AbsoluteFill>
  );
};
