import { Composition } from "remotion";
import { Demo } from "./Demo";

export const Root: React.FC = () => {
  return (
    <Composition
      id="Demo"
      component={Demo}
      durationInFrames={300}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
