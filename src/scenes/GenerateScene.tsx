import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  Easing,
} from "remotion";

const RESULT_ROWS = [
  { dims: "2892×396", pct: 62, color: "#e68619" },
  { dims: "432×288", pct: 81, color: "#2d9d78" },
  { dims: "356×416", pct: 85, color: "#2d9d78" },
  { dims: "432×768", pct: 98, color: "#2d9d78" },
  { dims: "1080×1080", pct: 88, color: "#2d9d78" },
];

// Canvas aspect ratio mockups
const CANVASES = [
  {
    label: "2892×396",
    ratio: 2892 / 396,
    type: "panoramic",
    bg: "linear-gradient(135deg, #0f2040 0%, #1a3a6e 100%)",
  },
  {
    label: "432×768",
    ratio: 432 / 768,
    type: "tall",
    bg: "linear-gradient(160deg, #1a0f2e 0%, #2d1a4e 100%)",
  },
  {
    label: "1080×1080",
    ratio: 1,
    type: "square",
    bg: "linear-gradient(135deg, #0a1e2e 0%, #0f3050 100%)",
  },
  {
    label: "300×250",
    ratio: 300 / 250,
    type: "banner",
    bg: "linear-gradient(135deg, #1a1a0f 0%, #2e2d0a 100%)",
  },
];

interface CanvasMockupProps {
  frame: number;
}

const CanvasMockup: React.FC<CanvasMockupProps> = ({ frame }) => {
  // Each canvas shows for ~200 frames starting from frame 60
  const localFrame = Math.max(0, frame - 60);
  const canvasIndex = Math.min(
    Math.floor(localFrame / 200),
    CANVASES.length - 1
  );
  const withinCanvas = localFrame % 200;

  const canvas = CANVASES[canvasIndex];
  const nextCanvas = CANVASES[Math.min(canvasIndex + 1, CANVASES.length - 1)];

  // Transition: outgoing shrinks/fades, incoming scales in
  const isTransitioning = withinCanvas < 30 && canvasIndex > 0;
  const scaleIn = spring({
    frame: withinCanvas,
    fps: 60,
    config: { damping: 16, stiffness: 180, mass: 0.8 },
  });
  const fadeIn = interpolate(withinCanvas, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const MAX_W = 680;
  const MAX_H = 440;
  const ratio = canvas.ratio;
  let w = MAX_W;
  let h = w / ratio;
  if (h > MAX_H) {
    h = MAX_H;
    w = h * ratio;
  }
  w = Math.max(w, 60);
  h = Math.max(h, 40);

  return (
    <div
      style={{
        width: MAX_W,
        height: MAX_H,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      <div
        style={{
          width: Math.round(w),
          height: Math.round(h),
          background: canvas.bg,
          border: "1px solid #444444",
          borderRadius: 6,
          transform: `scale(${scaleIn})`,
          opacity: fadeIn,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          boxShadow: "0 4px 32px rgba(0,0,0,0.5)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative content lines */}
        <div
          style={{
            width: "60%",
            height: Math.max(6, h * 0.06),
            backgroundColor: "rgba(255,255,255,0.15)",
            borderRadius: 3,
          }}
        />
        <div
          style={{
            width: "40%",
            height: Math.max(4, h * 0.04),
            backgroundColor: "rgba(255,255,255,0.08)",
            borderRadius: 3,
          }}
        />
        {h > 60 && (
          <div
            style={{
              width: "30%",
              height: Math.max(3, h * 0.03),
              backgroundColor: "rgba(20,115,230,0.4)",
              borderRadius: 3,
            }}
          />
        )}
        {/* Size label */}
        <div
          style={{
            position: "absolute",
            bottom: 8,
            right: 10,
            fontFamily: "Inter, sans-serif",
            fontSize: Math.max(9, Math.min(14, w * 0.025)),
            color: "rgba(255,255,255,0.5)",
            letterSpacing: "-0.01em",
          }}
        >
          {canvas.label}
        </div>
      </div>
    </div>
  );
};

interface ResultRowProps {
  dims: string;
  pct: number;
  color: string;
  index: number;
  frame: number;
}

const ResultRow: React.FC<ResultRowProps> = ({ dims, pct, color, index, frame }) => {
  const startFrame = 700 + index * 20;
  const local = Math.max(0, frame - startFrame);

  const x = interpolate(local, [0, 20], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(local, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dotted fill between dims and pct
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "7px 0",
        transform: `translateX(${x}px)`,
        opacity,
        borderBottom: "1px solid #1e1e1e",
      }}
    >
      <span style={{ color: "#2d9d78", fontSize: 14, fontWeight: 700, width: 20 }}>✓</span>
      <span
        style={{
          fontFamily: "'Courier New', Courier, monospace",
          fontSize: 14,
          color: "#ffffff",
          width: 110,
          flexShrink: 0,
        }}
      >
        {dims}
      </span>
      <span
        style={{
          flex: 1,
          borderBottom: "2px dotted #333333",
          height: 1,
          marginBottom: -2,
        }}
      />
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: color,
          width: 48,
          textAlign: "right",
          flexShrink: 0,
        }}
      >
        {pct}%
      </span>
    </div>
  );
};

export const GenerateScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Generate button pulse: 0-60 frames
  const btnPulseScale = interpolate(
    frame % 40,
    [0, 20, 40],
    [1, 1.05, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.ease),
    }
  );
  const btnPulseGlow = interpolate(frame % 40, [0, 20, 40], [0.3, 0.8, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const btnOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor click at frame 60
  const cursorOpacity = interpolate(frame, [40, 55, 60, 80], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorScale = interpolate(frame, [55, 60], [1, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Progress bar: frame 60-900
  const progressPct = interpolate(frame, [60, 900], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });

  // Progress counter text
  const counterText = (() => {
    if (frame < 200) return "0 / 9";
    if (frame < 400) return "4 / 9";
    if (frame < 600) return "6 / 9";
    if (frame < 800) return "8 / 9";
    return "9 / 9";
  })();

  // Canvas mockup appears at frame 60
  const canvasOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Results section
  const resultsSectionOpacity = interpolate(frame, [690, 720], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bottom text
  const textOpacity = interpolate(frame, [100, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Left panel */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 60,
          width: 560,
          bottom: 120,
          backgroundColor: "#1a1a1a",
          border: "1px solid #333333",
          borderRadius: 10,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "14px 18px",
            borderBottom: "1px solid #333333",
            backgroundColor: "#1f1f1f",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "9px 9px",
              gridTemplateRows: "9px 9px",
              gap: 2,
            }}
          >
            <div style={{ backgroundColor: "#1473e6", borderRadius: 2 }} />
            <div style={{ backgroundColor: "#1473e6", borderRadius: 2, opacity: 0.6 }} />
            <div style={{ backgroundColor: "#1473e6", borderRadius: 2, opacity: 0.6 }} />
            <div style={{ backgroundColor: "#1473e6", borderRadius: 2, opacity: 0.3 }} />
          </div>
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            Smart Resize
          </span>
        </div>

        {/* Generate button */}
        <div style={{ padding: "20px 18px 0" }}>
          <div
            style={{
              padding: "14px 24px",
              backgroundColor: "#1473e6",
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              cursor: "pointer",
              opacity: btnOpacity,
              transform: frame < 60 ? `scale(${btnPulseScale})` : "scale(1)",
              boxShadow:
                frame < 60
                  ? `0 0 ${24 * btnPulseGlow}px rgba(20,115,230,${0.6 * btnPulseGlow})`
                  : "none",
              position: "relative",
            }}
          >
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 15,
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "0.01em",
              }}
            >
              Generate All Sizes
            </span>
            {/* Cursor indicator */}
            {cursorOpacity > 0 && (
              <div
                style={{
                  position: "absolute",
                  right: 16,
                  top: "50%",
                  transform: `translateY(-50%) scale(${cursorScale})`,
                  opacity: cursorOpacity,
                  fontSize: 18,
                }}
              >
                👆
              </div>
            )}
          </div>
        </div>

        {/* Progress bar section */}
        {frame >= 60 && (
          <div style={{ padding: "20px 18px 0" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8,
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 12,
                  color: "#999999",
                }}
              >
                Generating...
              </span>
              <span
                style={{
                  fontFamily: "'Courier New', Courier, monospace",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#1473e6",
                }}
              >
                {counterText}
              </span>
            </div>
            <div
              style={{
                height: 8,
                backgroundColor: "#2b2b2b",
                borderRadius: 4,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${progressPct}%`,
                  height: "100%",
                  backgroundColor: "#1473e6",
                  borderRadius: 4,
                  transition: "none",
                  boxShadow: "0 0 8px rgba(20,115,230,0.6)",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 6,
              }}
            >
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 12,
                  color: "#555555",
                }}
              >
                0%
              </span>
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 12,
                  color: "#1473e6",
                  fontWeight: 600,
                }}
              >
                {Math.round(progressPct)}%
              </span>
            </div>
          </div>
        )}

        {/* Results list */}
        {resultsSectionOpacity > 0 && (
          <div
            style={{
              padding: "16px 18px 0",
              opacity: resultsSectionOpacity,
              flex: 1,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 11,
                fontWeight: 700,
                color: "#555555",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Results
            </div>
            {RESULT_ROWS.map((r, i) => (
              <ResultRow
                key={r.dims}
                dims={r.dims}
                pct={r.pct}
                color={r.color}
                index={i}
                frame={frame}
              />
            ))}
          </div>
        )}
      </div>

      {/* Right side: canvas mockup */}
      <div
        style={{
          position: "absolute",
          left: 680,
          right: 80,
          top: 60,
          bottom: 120,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: canvasOpacity,
        }}
      >
        {/* Photoshop-like frame */}
        <div
          style={{
            backgroundColor: "#1a1a1a",
            border: "1px solid #333333",
            borderRadius: 10,
            overflow: "hidden",
            width: 760,
            height: 540,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Window chrome */}
          <div
            style={{
              height: 36,
              backgroundColor: "#252525",
              borderBottom: "1px solid #333333",
              display: "flex",
              alignItems: "center",
              padding: "0 14px",
              gap: 8,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ff5f57" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#febc2e" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#28c840" }} />
            <div
              style={{
                flex: 1,
                textAlign: "center",
                fontFamily: "Inter, sans-serif",
                fontSize: 12,
                color: "#666666",
                marginLeft: -60,
              }}
            >
              Adobe Photoshop
            </div>
          </div>
          {/* Canvas area */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#111111",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <CanvasMockup frame={frame} />
          </div>
        </div>
      </div>

      {/* Bottom text overlay */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: 40,
        }}
      >
        <div
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 40,
            fontWeight: 700,
            color: "#ffffff",
            opacity: textOpacity,
            letterSpacing: "-0.02em",
          }}
        >
          Every size. Every format. One click.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
