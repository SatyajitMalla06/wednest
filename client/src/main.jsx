import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./styles/global.css";

import AppRouter from "./routes/AppRouter";
import { ExperienceProvider } from "./context/ExperienceContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ExperienceProvider>
      <AppRouter />
    </ExperienceProvider>
  </StrictMode>
);