import { AbsoluteFill, Sequence } from "remotion";
import { ProblemScene } from "./scenes/ProblemScene";
import { SolutionScene } from "./scenes/SolutionScene";
import { LoadMastersScene } from "./scenes/LoadMastersScene";
import { PasteSizesScene } from "./scenes/PasteSizesScene";
import { GenerateScene } from "./scenes/GenerateScene";
import { OutputScene } from "./scenes/OutputScene";
import { EndCardScene } from "./scenes/EndCardScene";

export const SmartResizeDemo = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a", fontFamily: "Inter, sans-serif" }}>
      <Sequence from={0} durationInFrames={480}>
        <ProblemScene />
      </Sequence>
      <Sequence from={480} durationInFrames={360}>
        <SolutionScene />
      </Sequence>
      <Sequence from={840} durationInFrames={600}>
        <LoadMastersScene />
      </Sequence>
      <Sequence from={1440} durationInFrames={480}>
        <PasteSizesScene />
      </Sequence>
      <Sequence from={1920} durationInFrames={960}>
        <GenerateScene />
      </Sequence>
      <Sequence from={2880} durationInFrames={420}>
        <OutputScene />
      </Sequence>
      <Sequence from={3300} durationInFrames={300}>
        <EndCardScene />
      </Sequence>
    </AbsoluteFill>
  );
};
