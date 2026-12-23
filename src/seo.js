// Turns page metadata into <head> tags, structured data and sitemap.xml.
export const SITE_URL = "https://dxd-lab.github.io";
const SITE_NAME = "DxD Lab";
const DEFAULT_IMAGE = "/images/thumbnail.png";
const DESCRIPTION_LENGTH = 160;

// GitHub Pages redirects "/people" to "/people/", so use the final URL.
export const pageUrl = (page) =>
  SITE_URL + (page.path === "/" ? "/" : `${page.path}/`);

export const pageTitle = (page) =>
  !page
    ? SITE_NAME
    : page.title.includes(SITE_NAME)
      ? page.title
      : `${page.title} | ${SITE_NAME}`;

const truncate = (text) => {
  if (text.length <= DESCRIPTION_LENGTH) return text;
  const cut = text.slice(0, DESCRIPTION_LENGTH - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
};

export const labJsonLd = {
  "@context": "https://schema.org",
  "@type": "ResearchOrganization",
  name: SITE_NAME,
  alternateName: "Data Interaction Design Lab",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo.png`,
  parentOrganization: {
    "@type": "CollegeOrUniversity",
    name: "KAIST",
    url: "https://www.kaist.ac.kr/",
  },
};

/** Build a publication page's metadata from its bib.json entry. */
export const publicationPage = (pub) => {
  const path = `/publication/${pub.pdf}`;
  const authors = pub.author.replace(/\*/g, "").split(", ");
  const pdfUrl = `${SITE_URL}/pdf/${pub.pdf}.pdf`;

  return {
    path,
    title: pub.title,
    description: pub.abstract || `${pub.author}. ${pub.venue}.`,
    type: "article",
    // Citation tags read by Google Scholar and reference managers.
    meta: [
      ["citation_title", pub.title],
      ...authors.map((author) => ["citation_author", author]),
      ["citation_publication_date", pub.year],
      [
        pub.type === "journal"
          ? "citation_journal_title"
          : "citation_conference_title",
        pub.venue,
      ],
      ["citation_pdf_url", pdfUrl],
    ],
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ScholarlyArticle",
      headline: pub.title,
      author: authors.map((name) => ({ "@type": "Person", name })),
      datePublished: String(pub.year),
      isPartOf: { "@type": "CreativeWork", name: pub.venue },
      abstract: pub.abstract || undefined,
      sameAs: pub.doi || undefined,
      url: pageUrl({ path }),
    },
  };
};

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Render every search and social tag for a page as an HTML string. */
export const renderHead = (page) => {
  const title = pageTitle(page);
  const description = truncate(page.description);
  const url = pageUrl(page);
  const meta = (key, name, content) =>
    `<meta ${key}="${name}" content="${escapeHtml(content)}" />`;

  return [
    `<title>${escapeHtml(title)}</title>`,
    meta("name", "description", description),
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    meta("property", "og:site_name", SITE_NAME),
    meta("property", "og:type", page.type ?? "website"),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("property", "og:url", url),
    meta("property", "og:image", SITE_URL + (page.image ?? DEFAULT_IMAGE)),
    meta("name", "twitter:card", "summary_large_image"),
    ...(page.meta ?? []).map(([name, content]) => meta("name", name, content)),
    page.jsonLd &&
      `<script type="application/ld+json">${JSON.stringify(page.jsonLd).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
};

export const renderSitemap = (pages) =>
  [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...pages.map((page) => `  <url><loc>${escapeHtml(pageUrl(page))}</loc></url>`),
    `</urlset>`,
    ``,
  ].join("\n");
