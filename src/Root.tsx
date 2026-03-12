import { Composition } from "remotion";
import { SmartResizeDemo } from "./Video";
import { SmartResizeSocial } from "./Social";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

export const Root = () => (
  <>
    <Composition
      id="SmartResizeDemo"
      component={SmartResizeDemo}
      durationInFrames={3600}
      fps={60}
      width={1920}
      height={1080}
    />
    <Composition
      id="SmartResizeSocial"
      component={SmartResizeSocial}
      durationInFrames={900}
      fps={60}
      width={1080}
      height={1080}
    />
  </>
);
