// client/src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
// Removed: import { FilterProvider } from "./components/FilterContext.tsx"; 
// The provider logic has been moved back into App.tsx.

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Only render App, which will handle the FilterProvider inside */}
    <App />
  </StrictMode>
);