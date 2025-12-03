import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./i18n";
import App from "./App.tsx";
import { DeviceTypeProvider } from "./context/DeviceTypeContext.tsx";
import { MenuProvider } from "./context/MenuContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MenuProvider>
      <DeviceTypeProvider>
        <App />
      </DeviceTypeProvider>
    </MenuProvider>
  </StrictMode>
);
