import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import { initAnalytics } from "./lib/analytics";
import { slugFrom } from "./lib/paths";
import "./styles.css";

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <App slug={slugFrom(location.pathname)} />
  </React.StrictMode>
);

// Сигнал для запасного таймера в index.html: скрипты живы, анимации можно не отменять
(window as unknown as { __app?: boolean }).__app = true;

// После сборки в #root уже лежит готовый HTML страницы, браузер его «оживляет». В режиме разработки #root пустой.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

initAnalytics();
