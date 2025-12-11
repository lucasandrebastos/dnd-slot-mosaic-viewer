import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Controlbar } from "./components/Controlbar/index.tsx";
import LayoutViewer from "./components/LayoutViewer/index.tsx";
import { SlotProvider } from "./contexts/SlotContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SlotProvider>
      <App>
        <Controlbar />
        <LayoutViewer />
      </App>
    </SlotProvider>
  </StrictMode>
);
