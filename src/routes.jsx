// Single source of truth for every page: the router, page titles, search
// metadata, prerendered HTML and sitemap.xml are all derived from this list.
import { MainPage } from "./Pages/MainPages/MainPage";
import { PeoplePage } from "./Pages/MainPages/PeoplePage";
import { NewsPage } from "./Pages/MainPages/NewsPage";
import { ProjectPage } from "./Pages/MainPages/ProjectPage";
import { PublicationPage } from "./Pages/MainPages/PublicationPage";
import { CoursePage } from "./Pages/MainPages/CoursePage";
import { CHI26Page } from "./Pages/CHI26Page/CHI26Page";
import { ProjectCategoryPage } from "./Pages/ProjectPages/ProjectCategoryPage";
import { ResearchPage } from "./Pages/ResearchPages/ResearchPage";

import projectCategories from "./Data/project_category.json";
import publications from "./Data/bib.json";
import { labJsonLd, publicationPage } from "./seo";

/**
 * To add a page, add one entry with `path`, `element`, `title`, `description`
 * (and optionally `image`). For a dynamic path such as "/publication/:id",
 * list the concrete pages in `pages` instead of giving a title.
 */
export const routes = [
  {
    path: "/",
    element: <MainPage />,
    title: "DxD Lab | Human-Computer Interaction Research at KAIST",
    description:
      "DxD Lab (Data Interaction Design) is a human-computer interaction and human-AI interaction research group in the Department of Industrial Design at KAIST.",
    jsonLd: labJsonLd,
  },
  {
    path: "/people",
    element: <PeoplePage />,
    title: "People",
    description:
      "Meet the professor, researchers, graduate students, and alumni of DxD Lab, the HCI research group led by Hwajung Hong at KAIST Industrial Design.",
  },
  {
    path: "/news",
    element: <NewsPage />,
    title: "News",
    description:
      "Latest news from DxD Lab at KAIST: accepted papers, awards, conference talks, thesis defenses, and new members.",
  },
  {
    path: "/project",
    element: <ProjectPage />,
    title: "Projects",
    description:
      "Research projects at DxD Lab, KAIST: human-centered AI for health, neurodiversity and accessibility, AI alignment, and human-AI agent collectives.",
  },
  {
    path: "/publication",
    element: <PublicationPage />,
    title: "Publications",
    description:
      "HCI and human-AI interaction publications by DxD Lab at KAIST, including papers at CHI, DIS, and CSCW, with PDFs and DOIs.",
  },
  {
    path: "/chi26",
    element: <CHI26Page />,
    title: "DxD Lab at CHI 2026",
    description:
      "DxD Lab at ACM CHI 2026: our accepted papers, awards, presentation schedule, and the lab members attending the conference.",
  },
  {
    path: "/course",
    element: <CoursePage />,
    title: "Courses",
    description:
      "Courses taught by DxD Lab in the Department of Industrial Design at KAIST.",
  },
  ...projectCategories.map((category) => ({
    path: `/project/${category.slug}`,
    element: <ProjectCategoryPage key={category.slug} {...category} />,
    title: category.title,
    description: category.description,
    image: category.banner,
  })),
  {
    path: "/publication/:id",
    element: <ResearchPage />,
    // Every bib.json entry with its own WEB page.
    pages: publications
      .filter((pub) => pub.web === true && pub.pdf)
      .map(publicationPage),
  },
];

/** Every concrete page of the site, with its search metadata. */
export const pages = routes.flatMap((route) => route.pages ?? [route]);

/** Find a page's metadata by URL path; "/people" and "/people/" both match. */
export const findPage = (pathname) => {
  const path = pathname.replace(/\/+$/, "") || "/";
  return pages.find((page) => page.path === path);
};
