// ============================================================
// NAV MENU (side bar)
// PROGRESS and CHARACTERS at the top of the left side bar.
// Hovering a link slides in a white block behind it; the screen
// that's open stays highlighted. Clicking the open screen's link
// again closes it and returns to the story.
// ============================================================

import { useGame } from "../state/GameContext.jsx";
import "./NavMenu.css";

const LINKS = [
  { screen: "progress", label: "PROGRESS" },
  { screen: "characters", label: "CHARACTERS" },
];

export default function NavMenu() {
  const { state, setScreen } = useGame();

  /** Opens a screen, or goes back to the story if it's already open. */
  function handleNavigate(screenName, event) {
    event.stopPropagation(); // don't also advance the dialogue
    setScreen(state.screen === screenName ? "story" : screenName);
  }

  return (
    <nav className="nav-menu">
      {LINKS.map((link) => (
        <button
          key={link.screen}
          className={`nav-link ${state.screen === link.screen ? "is-active" : ""}`}
          onClick={(e) => handleNavigate(link.screen, e)}
          aria-pressed={state.screen === link.screen}
        >
          <span className="nav-link-label">{link.label}</span>
        </button>
      ))}
    </nav>
  );
}
