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
      {/* Glow behind icon */}
      <div
        style={{
          position: "absolute",
          width: size * 2,
          height: size * 2,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(20,115,230,${0.35 * glowOpacity}) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />
      {/* 2×2 grid of squares */}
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
        <div style={{ width: cell, height: cell, backgroundColor: "#1473e6", borderRadius: 6 }} />
        <div style={{ width: cell * 0.6, height: cell, backgroundColor: "#1473e6", borderRadius: 6, alignSelf: "start" }} />
        <div style={{ width: cell, height: cell * 0.6, backgroundColor: "#1473e6", borderRadius: 6, alignSelf: "end" }} />
        <div style={{ width: cell * 0.6, height: cell * 0.6, backgroundColor: "#1473e6", borderRadius: 6, alignSelf: "end" }} />
      </div>
    </div>
  );
};

export const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Fade in from black
  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // SR logo springs in frame 30-90
  const logoScale = spring({
    frame: Math.max(0, frame - 30),
    fps: 60,
    config: { damping: 14, stiffness: 160, mass: 0.8 },
  });
  const logoOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "Smart Resize" text slides up from frame 90
  const titleY = interpolate(frame, [90, 150], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleOpacity = interpolate(frame, [90, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtitle fades in frame 150-210
  const subtitleOpacity = interpolate(frame, [150, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Price fades in frame 240-300
  const priceOpacity = interpolate(frame, [240, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulsing glow (sin wave from frame 60 onward)
  const glowProgress = frame >= 60 ? Math.sin(((frame - 60) / 60) * Math.PI) * 0.5 + 0.5 : 0;
  const glowOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) * (0.6 + 0.4 * glowProgress);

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
      {/* Logo */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          opacity: logoOpacity,
          marginBottom: 32,
        }}
      >
        <SRIcon size={120} glowOpacity={glowOpacity} />
      </div>

      {/* Smart Resize title */}
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 80,
          fontWeight: 700,
          color: "#ffffff",
          letterSpacing: "-0.03em",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          marginBottom: 16,
        }}
      >
        Smart Resize
      </div>

      {/* Subtitle */}
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 36,
          fontWeight: 400,
          color: "#999999",
          letterSpacing: "-0.01em",
          opacity: subtitleOpacity,
          marginBottom: 48,
        }}
      >
        for Adobe Photoshop
      </div>

      {/* Price */}
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 32,
          fontWeight: 600,
          color: "#1473e6",
          letterSpacing: "-0.01em",
          opacity: priceOpacity,
          padding: "12px 32px",
          border: "1px solid rgba(20,115,230,0.4)",
          borderRadius: 8,
          backgroundColor: "rgba(20,115,230,0.1)",
        }}
      >
        $79 — one-time license
      </div>
    </AbsoluteFill>
  );
};
