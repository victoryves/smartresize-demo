import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";

const TYPED_TEXT = `2892x396
432x288
356x416
568x452
292x432
432x768
2352x720
1824x308
1080x1080`;

const PARSED_SIZES = [
  { dims: "2892×396", orientation: "Wide Horizontal", pct: 62, color: "#e68619" },
  { dims: "432×288", orientation: "Horizontal", pct: 81, color: "#2d9d78" },
  { dims: "356×416", orientation: "Square", pct: 85, color: "#2d9d78" },
  { dims: "568×452", orientation: "Horizontal", pct: 78, color: "#2d9d78" },
  { dims: "292×432", orientation: "Vertical", pct: 91, color: "#2d9d78" },
  { dims: "432×768", orientation: "Vertical", pct: 98, color: "#2d9d78" },
  { dims: "2352×720", orientation: "Wide Horizontal", pct: 70, color: "#e68619" },
  { dims: "1824×308", orientation: "Wide Horizontal", pct: 65, color: "#e68619" },
  { dims: "1080×1080", orientation: "Square", pct: 88, color: "#2d9d78" },
];

interface SizeRowProps {
  dims: string;
  orientation: string;
  pct: number;
  color: string;
  index: number;
  frame: number;
}

const SizeRow: React.FC<SizeRowProps> = ({ dims, orientation, pct, color, index, frame }) => {
  const startFrame = 200 + index * 15;
  const local = Math.max(0, frame - startFrame);

  const x = interpolate(local, [0, 20], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(local, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const barWidth = interpolate(local, [10, 35], [0, pct], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "10px 16px",
        backgroundColor: "#1e1e1e",
        border: "1px solid #2a2a2a",
        borderRadius: 6,
        transform: `translateX(${x}px)`,
        opacity,
        marginBottom: 6,
      }}
    >
      {/* Dimensions */}
      <div
        style={{
          fontFamily: "'Courier New', Courier, monospace",
          fontSize: 14,
          fontWeight: 600,
          color: "#ffffff",
          width: 100,
          flexShrink: 0,
          letterSpacing: "-0.01em",
        }}
      >
        {dims}
      </div>

      {/* Orientation label */}
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 12,
          color: "#999999",
          width: 130,
          flexShrink: 0,
        }}
      >
        {orientation}
      </div>

      {/* Progress bar */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            flex: 1,
            height: 6,
            backgroundColor: "#2b2b2b",
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${barWidth}%`,
              height: "100%",
              backgroundColor: color,
              borderRadius: 3,
              transition: "none",
            }}
          />
        </div>
        <div
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 13,
            fontWeight: 600,
            color: color,
            width: 40,
            textAlign: "right",
            flexShrink: 0,
          }}
        >
          {pct}%
        </div>
      </div>
    </div>
  );
};

export const PasteSizesScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Typewriter: 0 to 200 frames for full text
  const charCount = Math.floor(
    interpolate(frame, [0, 200], [0, TYPED_TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const displayedText = TYPED_TEXT.slice(0, charCount);

  // Panel fade in
  const panelOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Right side opacity (parsed results)
  const rightOpacity = interpolate(frame, [190, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bottom text
  const textOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Left panel: plugin with textarea */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 60,
          width: 560,
          bottom: 120,
          opacity: panelOpacity,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Plugin panel frame */}
        <div
          style={{
            backgroundColor: "#1a1a1a",
            border: "1px solid #333333",
            borderRadius: 10,
            overflow: "hidden",
            flex: 1,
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

          {/* Target sizes section */}
          <div style={{ padding: "16px 18px", flex: 1, display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 11,
                fontWeight: 700,
                color: "#666666",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Target Sizes (px)
            </div>
            {/* Textarea mockup */}
            <div
              style={{
                flex: 1,
                backgroundColor: "#111111",
                border: "1px solid #3a3a3a",
                borderRadius: 6,
                padding: "12px 14px",
                fontFamily: "'Courier New', Courier, monospace",
                fontSize: 15,
                color: "#cccccc",
                lineHeight: 1.7,
                whiteSpace: "pre",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {displayedText}
              {/* Blinking cursor */}
              {frame < 210 && (
                <span
                  style={{
                    display: "inline-block",
                    width: 2,
                    height: 18,
                    backgroundColor: "#1473e6",
                    marginLeft: 1,
                    verticalAlign: "text-bottom",
                    opacity: Math.floor(frame / 18) % 2 === 0 ? 1 : 0,
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right side: parsed results */}
      <div
        style={{
          position: "absolute",
          left: 680,
          right: 80,
          top: 60,
          bottom: 120,
          opacity: rightOpacity,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 12,
            fontWeight: 700,
            color: "#555555",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          Parsed — 9 sizes detected
        </div>
        {PARSED_SIZES.map((s, i) => (
          <SizeRow
            key={s.dims}
            dims={s.dims}
            orientation={s.orientation}
            pct={s.pct}
            color={s.color}
            index={i}
            frame={frame}
          />
        ))}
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
          Paste your sizes in pixels
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
