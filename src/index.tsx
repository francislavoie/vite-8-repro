import { createRoot } from "react-dom/client";
import { createElement } from "react";
import type { AdminConfig, IdMap } from "./types";

// Map the pages to their built files
const modules = import.meta.glob("./!(stories|types|Common|lib|const|admin-ui)/*!(spec|test|stories).tsx") as Record<
  string,
  () => Promise<IdMap<any>>
>;

declare global {
  interface Window {
    AdminConfig: AdminConfig;
  }
}

// Load injected config
let config: AdminConfig = window.AdminConfig;

// Get the page from the module map, if available
const pageModule = modules[`./${config.category}/${config.component}.tsx`] ?? null;

if (pageModule === null) {
  // If the page isn't in the map, render the NotFound page
  console.error(`Module ${config.category}/${config.component} not found`);
  modules[`./Errors/NotFound.tsx`]().then((module) => {
    const Component = module.NotFound;
    createRoot(config.target).render(createElement(Component));
  });
} else {
  // Import and render the page component
  console.time("Load");
  pageModule()
    .then((module) => {
      const Component = module[config.component];
      createRoot(config.target).render(
        createElement(Component, {
          ...config.params,
          ...config.initial,
        })
      );
    })
    .catch((e) => {
      console.error(e);
      modules[`./Errors/NotFound.tsx`]().then((module) => {
        const Component = module.NotFound;
        createRoot(config.target).render(createElement(Component));
      });
    })
    .finally(() => {
      if (config.loader) {
        config.loader.style.display = "none";
      }
      console.timeEnd("Load");
    });
}
