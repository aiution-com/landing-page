import React from "react";
import { Composition } from "remotion";
import { LaunchVideo, TOTAL_FRAMES } from "./LaunchVideo";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="LaunchVideo"
      component={LaunchVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
