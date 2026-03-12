import { AbsoluteFill, Sequence } from "remotion";
import { ProblemScene } from "./scenes/ProblemScene";
import { SolutionScene } from "./scenes/SolutionScene";
import { GenerateScene } from "./scenes/GenerateScene";

// 900 frames @ 60fps = 15s
// Layout: 1080x1080, scenes from 1920x1080 are scaled down
// Scale factor: 1080/1920 = 0.5625

export const SmartResizeSocial = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a0a",
        fontFamily: "Inter, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Scaled container: centers the 1920x1080 content into 1080x1080 */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 1920,
            height: 1080,
            transform: "scale(0.5625)",
            transformOrigin: "center center",
            position: "relative",
            flexShrink: 0,
          }}
        >
          {/* Scene 1 - ProblemScene: 0-300 frames (5s condensed from 8s) */}
          <Sequence from={0} durationInFrames={300}>
            <ProblemScene />
          </Sequence>
          {/* Scene 2 - SolutionScene: 300-540 frames (4s condensed from 6s) */}
          <Sequence from={300} durationInFrames={240}>
            <SolutionScene />
          </Sequence>
          {/* Scene 5 - GenerateScene: 540-900 frames (6s condensed from 16s) */}
          <Sequence from={540} durationInFrames={360}>
            <GenerateScene />
          </Sequence>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
