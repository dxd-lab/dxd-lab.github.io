// Build-time entry used by scripts/prerender.mjs; never shipped to the browser.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export { pages } from "./routes";
export { renderHead, renderSitemap } from "./seo";

export const renderPage = (page) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={page.path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
