import { AbsoluteFill, Sequence } from "remotion";
import { SoftBlurIn } from "@/components/remocn/soft-blur-in";

export const Demo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0b0f1a", fontFamily: "sans-serif" }}>
      <Sequence durationInFrames={150}>
        <SoftBlurIn text="Remotion Demo Studio" fontSize={120} fontWeight={700} color="#ffffff" />
      </Sequence>
      <Sequence from={150}>
        <SoftBlurIn text="Remocn: Soft Blur In" fontSize={90} fontWeight={600} color="#4f8cff" />
      </Sequence>
    </AbsoluteFill>
  );
};
