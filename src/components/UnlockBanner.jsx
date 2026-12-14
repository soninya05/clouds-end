// ============================================================
// UNLOCK BANNER
// The notice in the middle of the left side bar when the player
// meets a new character ("character unlock notif" moments): the
// name between two red diamond lines. It fades in, stays a few
// seconds, then fades. The character is now unlocked on the
// Characters screen.
// ============================================================

import { useEffect, useState } from "react";
import { useGame } from "../state/GameContext.jsx";
import { characters } from "../data/characters.js";
import "./UnlockBanner.css";

const SHOW_FOR_MS = 4500;

export default function UnlockBanner() {
  const { state } = useGame();
  const ids = state.newUnlocks ?? [];
  const key = `${state.sceneId}-${state.momentIndex}-${ids.join(",")}`;
  const [hiddenKey, setHiddenKey] = useState(null);

  useEffect(() => {
    if (!ids.length) return;
    const t = setTimeout(() => setHiddenKey(key), SHOW_FOR_MS);
    return () => clearTimeout(t);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!ids.length || hiddenKey === key || state.screen !== "story") return null;

  return (
    <div className="unlock-banners" key={key}>
      <span className="unlock-divider" aria-hidden="true" />
      <span className="unlock-banner-label">[NEW CHARACTER UNLOCKED]</span>
      {ids.map((id) => (
        <span key={id} className="unlock-banner-name">
          {(characters[id]?.name ?? id).toUpperCase()}
        </span>
      ))}
      <span className="unlock-divider" aria-hidden="true" />
    </div>
  );
}
