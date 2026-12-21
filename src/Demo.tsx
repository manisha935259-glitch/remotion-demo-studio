import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { items } from "./gallery.gen";

export const SLOT = 90;
export const TOTAL = Math.max(1, items.length) * SLOT;

class Safe extends React.Component<{ children: React.ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() {
    return { bad: true };
  }
  render() {
    return this.state.bad ? (
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontSize: 50 }}>
        Isko extra settings chahiye
      </AbsoluteFill>
    ) : (
      this.props.children
    );
  }
}

const pick = (name: string, mod: any) => {
  const pascal = name.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("");
  return mod[pascal] ?? Object.entries(mod).find(([k, v]) => /^[A-Z][a-z]/.test(k) && typeof v === "function")?.[1];
};

export const Demo: React.FC = () => (
  <AbsoluteFill style={{ background: "#ffffff", color: "#171717", fontFamily: "sans-serif" }}>
    <Series>
      {items.map(({ name, mod }, i) => {
        const C: any = pick(name, mod);
        return (
          <Series.Sequence key={name} durationInFrames={SLOT}>
            <Safe>{C ? <C text="Remotion Demo Studio" /> : null}</Safe>
            <div style={{ position: "absolute", left: 50, bottom: 40, fontSize: 36 }}>
              {i + 1}. {name}
            </div>
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
