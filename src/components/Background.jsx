// ============================================================
// BACKGROUND
// The full-screen background behind everything.
//
// Now: a placeholder gradient from backgrounds.js. When the
// background name changes, the new gradient fades in over the old.
// Later: set USE_RIVE = true in backgrounds.js and this plays
// background.riv instead, switching its state machine input.
// ============================================================

import { useEffect, useState } from "react";
import { useRive, useStateMachineInput } from "@rive-app/react-canvas";
import { backgrounds, USE_RIVE, RIVE_BACKGROUND } from "../data/backgrounds.js";
import "./Background.css";

/** Looks up the visual for a background name. */
export function getBackgroundVisual(name) {
  const bg = backgrounds[name];
  if (!bg) console.warn(`Background "${name}" isn't in backgrounds.js`);
  return bg ?? { gradient: "#888", riveIndex: 0 };
}

export default function Background({ name }) {
  return USE_RIVE ? <RiveBackground name={name} /> : <GradientBackground name={name} />;
}

// --- Placeholder version: crossfading gradients ---
function GradientBackground({ name }) {
  const [current, setCurrent] = useState(name);
  const [previous, setPrevious] = useState(null);

  // playTransition: keep the old background underneath while the new one fades in
  useEffect(() => {
    if (name === current) return;
    setPrevious(current);
    setCurrent(name);
    const timer = setTimeout(() => setPrevious(null), 1200); // match .bg-fade-in length
    return () => clearTimeout(timer);
  }, [name]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="background">
      {previous && (
        <div className="background-layer" style={{ background: getBackgroundVisual(previous).gradient }} />
      )}
      <div
        key={current}
        className="background-layer bg-fade-in"
        style={{ background: getBackgroundVisual(current).gradient }}
      />
    </div>
  );
}

// --- Rive version: one file, its state changes per background ---
function RiveBackground({ name }) {
  const { rive, RiveComponent } = useRive({
    src: RIVE_BACKGROUND.file,
    stateMachines: RIVE_BACKGROUND.stateMachine,
    autoplay: true,
  });
  const bgInput = useStateMachineInput(rive, RIVE_BACKGROUND.stateMachine, RIVE_BACKGROUND.input);

  // Setting the number triggers the transition you built in Rive
  useEffect(() => {
    if (bgInput) bgInput.value = getBackgroundVisual(name).riveIndex;
  }, [bgInput, name]);

  return (
    <div className="background">
      <RiveComponent className="background-layer" />
    </div>
  );
}
