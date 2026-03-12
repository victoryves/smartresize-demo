import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";

const FolderIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 16,
  color = "#e6a817",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ flexShrink: 0 }}
  >
    <path
      d="M1 4C1 3.45 1.45 3 2 3H6.5L8 5H14C14.55 5 15 5.45 15 6V13C15 13.55 14.55 14 14 14H2C1.45 14 1 13.55 1 13V4Z"
      fill={color}
      fillOpacity={0.85}
    />
  </svg>
);

const FileIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 14,
  color = "#999999",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 14 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ flexShrink: 0 }}
  >
    <path
      d="M2 1C1.45 1 1 1.45 1 2V14C1 14.55 1.45 15 2 15H12C12.55 15 13 14.55 13 14V5L9 1H2Z"
      fill={color}
      fillOpacity={0.5}
      stroke={color}
      strokeOpacity={0.3}
      strokeWidth={0.5}
    />
    <path d="M9 1V5H13" stroke={color} strokeOpacity={0.5} strokeWidth={0.5} />
  </svg>
);

const FILES = ["2892x396px", "432x288px", "356x416px", "432x768px", "1080x1080px"];
const FORMATS = [
  { ext: "psd", color: "#4a9eff", openAt: 0 },
  { ext: "jpg", color: "#f0a050", openAt: 30 },
  { ext: "png", color: "#7dd87d", openAt: 60 },
];

interface FolderSectionProps {
  ext: string;
  color: string;
  folderOpenFrame: number;
  frame: number;
  yOffset: number;
}

const FolderSection: React.FC<FolderSectionProps> = ({
  ext,
  color,
  folderOpenFrame,
  frame,
  yOffset,
}) => {
  const folderOpacity = interpolate(frame, [folderOpenFrame, folderOpenFrame + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const folderX = interpolate(frame, [folderOpenFrame, folderOpenFrame + 20], [-20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity: folderOpacity,
        transform: `translateX(${folderX}px)`,
      }}
    >
      {/* Folder row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "6px 12px",
          borderRadius: 4,
          backgroundColor: "rgba(255,255,255,0.04)",
          marginBottom: 2,
          cursor: "pointer",
        }}
      >
        <FolderIcon color={color} size={16} />
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 14,
            color: "#cccccc",
            fontWeight: 500,
          }}
        >
          {ext.toUpperCase()}/
        </span>
      </div>

      {/* File rows */}
      <div style={{ paddingLeft: 28 }}>
        {FILES.map((file, i) => {
          const fileStartFrame = folderOpenFrame + 20 + i * 10;
          const fileOpacity = interpolate(
            frame,
            [fileStartFrame, fileStartFrame + 12],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
          const fileX = interpolate(
            frame,
            [fileStartFrame, fileStartFrame + 12],
            [-12, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          return (
            <div
              key={file}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "4px 8px",
                borderRadius: 3,
                opacity: fileOpacity,
                transform: `translateX(${fileX}px)`,
              }}
            >
              <FileIcon color={color} size={13} />
              <span
                style={{
                  fontFamily: "'Courier New', Courier, monospace",
                  fontSize: 13,
                  color: "#aaaaaa",
                }}
              >
                {file}.{ext}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const OutputScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Window fade in
  const windowOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Output root folder
  const rootOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Text overlay
  const textOpacity = interpolate(frame, [200, 230], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* File browser window */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 60,
          bottom: 140,
          width: 820,
          transform: "translateX(-50%)",
          opacity: windowOpacity,
          backgroundColor: "#1a1a1a",
          border: "1px solid #333333",
          borderRadius: 12,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 8px 48px rgba(0,0,0,0.6)",
        }}
      >
        {/* Window chrome */}
        <div
          style={{
            height: 44,
            backgroundColor: "#252525",
            borderBottom: "1px solid #333333",
            display: "flex",
            alignItems: "center",
            padding: "0 16px",
            gap: 8,
            flexShrink: 0,
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ff5f57" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#febc2e" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#28c840" }} />
          {/* Path bar */}
          <div
            style={{
              flex: 1,
              marginLeft: 16,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <div
              style={{
                flex: 1,
                backgroundColor: "#1a1a1a",
                border: "1px solid #3a3a3a",
                borderRadius: 6,
                padding: "4px 12px",
                fontFamily: "Inter, sans-serif",
                fontSize: 12,
                color: "#666666",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span style={{ color: "#555555" }}>~/Desktop/</span>
              <span style={{ color: "#aaaaaa" }}>Campaign_2024/</span>
              <span style={{ color: "#ffffff" }}>Output</span>
            </div>
          </div>
        </div>

        {/* Sidebar + content */}
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
          {/* Sidebar */}
          <div
            style={{
              width: 180,
              backgroundColor: "#161616",
              borderRight: "1px solid #2a2a2a",
              padding: "12px 8px",
              flexShrink: 0,
            }}
          >
            {["Favorites", "Recents", "Desktop", "Documents", "Downloads"].map((item, i) => (
              <div
                key={item}
                style={{
                  padding: "6px 10px",
                  borderRadius: 4,
                  fontFamily: "Inter, sans-serif",
                  fontSize: 12,
                  color: i === 2 ? "#1473e6" : "#555555",
                  backgroundColor: i === 2 ? "rgba(20,115,230,0.1)" : "transparent",
                  marginBottom: 2,
                }}
              >
                {item}
              </div>
            ))}
          </div>

          {/* Main content */}
          <div
            style={{
              flex: 1,
              padding: "16px 20px",
              overflowY: "auto",
            }}
          >
            {/* Output root */}
            <div style={{ opacity: rootOpacity }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 12px",
                  borderRadius: 4,
                  backgroundColor: "rgba(255,255,255,0.06)",
                  marginBottom: 4,
                }}
              >
                <FolderIcon color="#e6a817" size={18} />
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 15,
                    color: "#ffffff",
                    fontWeight: 600,
                  }}
                >
                  Output/
                </span>
              </div>

              {/* Subfolders */}
              <div style={{ paddingLeft: 24 }}>
                {FORMATS.map((fmt) => (
                  <FolderSection
                    key={fmt.ext}
                    ext={fmt.ext}
                    color={fmt.color}
                    folderOpenFrame={fmt.openAt}
                    frame={frame}
                    yOffset={0}
                  />
                ))}
              </div>
            </div>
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
          Organized. Editable. Ready to deliver.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
