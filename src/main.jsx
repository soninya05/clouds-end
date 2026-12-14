// Starting point: loads the shared styles and launches the app.
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { GameProvider } from "./state/GameContext.jsx";
import "./styles/global.css";
import "./styles/transitions.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GameProvider>
      <App />
    </GameProvider>
  </React.StrictMode>
);
