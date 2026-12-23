import { Route, Routes } from "react-router-dom";
import "./App.css";

import { routes } from "./routes";
import { NotFound } from "./Components/NotFound/NotFound";
import PageMeta from "./Util/PageMeta";
import ScrollToTop from "./Util/ScrollToTop";

// The router itself is provided by index.jsx (browser) or prerender.jsx (build).
function App() {
  return (
    <>
      <PageMeta />
      {/* ScrollToTop component will reset scroll position on route changes */}
      <ScrollToTop />
      <div className="App">
        <Routes>
          {routes.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}

          {/* Catch-all route for 404 errors */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
