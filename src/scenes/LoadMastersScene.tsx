import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
} from "remotion";

const LAYER_ROWS = [
  { name: "Hero_Image", badge: "HERO", color: "#1473e6" },
  { name: "ENG_Headline", badge: "HEADLINE", color: "#8b5cf6" },
  { name: "Logo", badge: "LOGO", color: "#1473e6" },
  { name: "Sticker", badge: "STICKER", color: "#e68619" },
  { name: "Legal", badge: "LEGAL", color: "#666666" },
];

interface FileSlotProps {
  label: string;
  filename: string;
  startFrame: number;
  frame: number;
}

const FileSlot: React.FC<FileSlotProps> = ({ label, filename, startFrame, frame }) => {
  const local = Math.max(0, frame - startFrame);

  // Phase 0-30: empty slot
  // Phase 30-60: loading dots
  // Phase 60-90: filename appears
  // Phase 90+: green checkmark

  const loadingOpacity = interpolate(local, [30, 40, 60, 70], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const filenameOpacity = interpolate(local, [60, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const checkScale = spring({
    frame: Math.max(0, local - 85),
    fps: 60,
    config: { damping: 12, stiffness: 200, mass: 0.6 },
  });
  const checkOpacity = interpolate(local, [85, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slotOpacity = interpolate(local, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated loading dots
  const dot1 = interpolate(local % 20, [0, 10, 20], [0.3, 1, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dot2 = interpolate((local + 6) % 20, [0, 10, 20], [0.3, 1, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dot3 = interpolate((local + 12) % 20, [0, 10, 20], [0.3, 1, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 14px",
        backgroundColor: "#2b2b2b",
        border: "1px solid #333333",
        borderRadius: 6,
        opacity: slotOpacity,
        marginBottom: 8,
      }}
    >
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 12,
          fontWeight: 600,
          color: "#999999",
          width: 70,
          flexShrink: 0,
        }}
      >
        {label}
      </div>
      <div style={{ flex: 1, position: "relative", height: 20 }}>
        {/* Loading dots */}
        {loadingOpacity > 0 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              gap: 4,
              opacity: loadingOpacity,
            }}
          >
            {[dot1, dot2, dot3].map((d, i) => (
              <div
                key={i}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  backgroundColor: "#1473e6",
                  opacity: d,
                }}
              />
            ))}
          </div>
        )}
        {/* Filename */}
        {filenameOpacity > 0 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              opacity: filenameOpacity,
              fontFamily: "Inter, sans-serif",
              fontSize: 13,
              color: "#ffffff",
              whiteSpace: "nowrap",
              overflow: "hidden",
            }}
          >
            {filename}
          </div>
        )}
      </div>
      {/* Checkmark */}
      <div
        style={{
          width: 22,
          height: 22,
          borderRadius: "50%",
          backgroundColor: "#2d9d78",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: checkOpacity,
          transform: `scale(${checkScale})`,
          flexShrink: 0,
        }}
      >
        <span style={{ color: "#ffffff", fontSize: 13, fontWeight: 700, lineHeight: 1 }}>✓</span>
      </div>
    </div>
  );
};

interface LayerRowProps {
  name: string;
  badge: string;
  color: string;
  index: number;
  frame: number;
}

const LayerRow: React.FC<LayerRowProps> = ({ name, badge, color, index, frame }) => {
  const startFrame = 300 + index * 20;
  const local = Math.max(0, frame - startFrame);

  const x = interpolate(local, [0, 20], [-40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(local, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "7px 14px",
        backgroundColor: "#222222",
        borderBottom: "1px solid #2a2a2a",
        transform: `translateX(${x}px)`,
        opacity,
      }}
    >
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: 2,
          backgroundColor: color,
          flexShrink: 0,
        }}
      />
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 13,
          color: "#cccccc",
          flex: 1,
        }}
      >
        {name}
      </div>
      <div
        style={{
          padding: "2px 8px",
          borderRadius: 3,
          backgroundColor: color + "33",
          border: `1px solid ${color}66`,
          fontFamily: "Inter, sans-serif",
          fontSize: 10,
          fontWeight: 700,
          color: color,
          letterSpacing: "0.05em",
        }}
      >
        {badge}
      </div>
    </div>
  );
};

export const LoadMastersScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Right side: vertical master file
  const vertScale = spring({
    frame: Math.max(0, frame - 90),
    fps: 60,
    config: { damping: 14, stiffness: 160, mass: 0.8 },
  });
  const vertOpacity = interpolate(frame, [90, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Right side: horizontal master file
  const horizScale = spring({
    frame: Math.max(0, frame - 180),
    fps: 60,
    config: { damping: 14, stiffness: 160, mass: 0.8 },
  });
  const horizOpacity = interpolate(frame, [180, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Confirmed badge
  const confirmedOpacity = interpolate(frame, [520, 550], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const confirmedScale = spring({
    frame: Math.max(0, frame - 520),
    fps: 60,
    config: { damping: 12, stiffness: 200, mass: 0.7 },
  });

  // Layer map section opacity
  const layerSectionOpacity = interpolate(frame, [280, 310], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bottom text
  const text1Opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) * interpolate(frame, [270, 310], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const text2Opacity = interpolate(frame, [300, 330], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Left half: plugin panel */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 60,
          width: 680,
          bottom: 120,
          backgroundColor: "#1a1a1a",
          border: "1px solid #333333",
          borderRadius: 10,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Panel header */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid #333333",
            display: "flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "#1f1f1f",
          }}
        >
          {/* Mini SR icon */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "10px 10px",
              gridTemplateRows: "10px 10px",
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
              fontSize: 15,
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            Smart Resize
          </span>
        </div>

        {/* Master Files section */}
        <div style={{ padding: "16px 20px 8px" }}>
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 11,
              fontWeight: 700,
              color: "#666666",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            Master Files
          </div>
          <FileSlot
            label="Vertical"
            filename="keyvisual_vertical.psb"
            startFrame={60}
            frame={frame}
          />
          <FileSlot
            label="Horizontal"
            filename="keyvisual_horizontal.psb"
            startFrame={150}
            frame={frame}
          />
        </div>

        {/* Layer map section */}
        <div style={{ opacity: layerSectionOpacity }}>
          <div
            style={{
              padding: "12px 20px 8px",
              borderTop: "1px solid #2a2a2a",
            }}
          >
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 11,
                fontWeight: 700,
                color: "#666666",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Layer Map
            </div>
          </div>
          <div>
            {LAYER_ROWS.map((row, i) => (
              <LayerRow
                key={row.name}
                name={row.name}
                badge={row.badge}
                color={row.color}
                index={i}
                frame={frame}
              />
            ))}
          </div>

          {/* Confirmed badge */}
          {confirmedOpacity > 0 && (
            <div
              style={{
                margin: "16px 20px 0",
                padding: "10px 16px",
                backgroundColor: "rgba(45,157,120,0.15)",
                border: "1px solid rgba(45,157,120,0.4)",
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                gap: 8,
                opacity: confirmedOpacity,
                transform: `scale(${confirmedScale})`,
                transformOrigin: "left center",
              }}
            >
              <span style={{ color: "#2d9d78", fontSize: 16 }}>✓</span>
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#2d9d78",
                }}
              >
                Confirmed
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Right half: master file representations */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 60,
          width: 960,
          bottom: 120,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
        }}
      >
        {/* Vertical master (tall) */}
        <div
          style={{
            transform: `scale(${vertScale})`,
            opacity: vertOpacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 220,
              height: 360,
              background: "linear-gradient(160deg, #0d2b1f 0%, #1a4a35 100%)",
              border: "2px solid #2d9d78",
              borderRadius: 8,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              boxShadow: "0 0 40px rgba(45,157,120,0.2)",
            }}
          >
            <span style={{ fontSize: 56, color: "#2d9d78", fontWeight: 700, fontFamily: "Inter, sans-serif" }}>V</span>
            <span style={{ fontSize: 13, color: "#2d9d78", fontFamily: "Inter, sans-serif", opacity: 0.7 }}>1080×1920</span>
          </div>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#999999" }}>keyvisual_vertical.psb</span>
        </div>

        {/* Horizontal master (wide) */}
        <div
          style={{
            transform: `scale(${horizScale})`,
            opacity: horizOpacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 480,
              height: 270,
              background: "linear-gradient(160deg, #0f1e35 0%, #1a3460 100%)",
              border: "2px solid #1473e6",
              borderRadius: 8,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              boxShadow: "0 0 40px rgba(20,115,230,0.2)",
            }}
          >
            <span style={{ fontSize: 56, color: "#1473e6", fontWeight: 700, fontFamily: "Inter, sans-serif" }}>H</span>
            <span style={{ fontSize: 13, color: "#1473e6", fontFamily: "Inter, sans-serif", opacity: 0.7 }}>1920×1080</span>
          </div>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#999999" }}>keyvisual_horizontal.psb</span>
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
        {text1Opacity > 0 && (
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 40,
              fontWeight: 700,
              color: "#ffffff",
              opacity: text1Opacity,
              letterSpacing: "-0.02em",
            }}
          >
            Load your master keyvisuals
          </div>
        )}
        {text2Opacity > 0 && (
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 40,
              fontWeight: 700,
              color: "#ffffff",
              opacity: text2Opacity,
              letterSpacing: "-0.02em",
            }}
          >
            Layers detected automatically
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
