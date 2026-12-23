import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { findPage } from "../routes";
import { pageTitle, pageUrl } from "../seo";

/**
 * Keeps the title and canonical URL correct while navigating inside the app.
 * The first page load already has them in its prerendered HTML.
 * @returns {null} This component doesn't render anything
 */
function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = findPage(pathname);
    document.title = pageTitle(page);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.href = page ? pageUrl(page) : window.location.href;
    }
  }, [pathname]);

  return null;
}

export default PageMeta;
