import { renderToString } from "react-dom/server";
import { App } from "./App";
import { contacts, faq, services, type QA } from "./content/site";
import { notFound, pages, servicePages, type PageMeta } from "./content/pages";
import { settings } from "./content/settings";
import { SITE_URL } from "./lib/paths";

/** Используется только при сборке: превращает страницы в готовый HTML с разметкой для поиска. */
export { pages, notFound, settings, SITE_URL };

export const renderPage = (slug: string) => renderToString(<App slug={slug} />);

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
export const pageUrl = (slug: string) => `${SITE_URL}/${slug ? slug + "/" : ""}`;

/** Заголовок, описание, canonical, карточка для мессенджеров, подтверждение прав и JSON-LD. */
export function renderHead(p: PageMeta) {
  const url = pageUrl(p.slug);
  const missing = p.slug === notFound.slug;
  const image = SITE_URL + (p.image ?? "/og-image.jpg");
  const tags = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    missing ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    settings.yandexVerification &&
      `<meta name="yandex-verification" content="${esc(settings.yandexVerification)}" />`,
    settings.googleVerification &&
      `<meta name="google-site-verification" content="${esc(settings.googleVerification)}" />`,
    `<meta property="og:type" content="${p.article ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="Юрий Баринов, контент-продюсер" />`,
    `<meta property="og:locale" content="ru_RU" />`,
    !missing && `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(p.image ? p.crumb : "Юрий Баринов, контент-продюсер")}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    !missing &&
      `<script type="application/ld+json">${JSON.stringify(structuredData(p)).replace(/</g, "\\u003c")}</script>`,
  ];
  return tags.filter(Boolean).join("\n    ");
}

const faqNode = (url: string, items: QA[]) => ({
  "@type": "FAQPage",
  "@id": url + "#faq",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: [i.a].flat().join("\n\n") },
  })),
});

function structuredData(p: PageMeta) {
  const home = pageUrl("");
  const url = pageUrl(p.slug);
  const id = { person: home + "#person", service: home + "#service", site: home + "#website" };
  const person = {
    "@type": "Person",
    "@id": id.person,
    name: "Юрий Баринов",
    alternateName: ["Юра Баринов", "Yuri Barinov"],
    jobTitle: "Контент-продюсер, режиссёр монтажа",
    description:
      "Контент-продюсер: стратегия, сценарии, монтаж Reels, Shorts и YouTube, развитие личного бренда экспертов, блогеров и компаний.",
    url: home,
    image: `${SITE_URL}/og-image.jpg`,
    sameAs: [contacts.telegram, contacts.vk, contacts.kwork, contacts.channel],
    knowsAbout: [
      "контент-продюсирование",
      "Reels",
      "YouTube Shorts",
      "монтаж видео",
      "личный бренд",
      "контент-стратегия",
      "сценарии для коротких видео",
    ],
  };
  const website = {
    "@type": "WebSite",
    "@id": id.site,
    url: home,
    name: "Юрий Баринов, контент-продюсер",
    inLanguage: "ru",
    publisher: { "@id": id.person },
  };
  const crumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: home },
      { "@type": "ListItem", position: 2, name: p.crumb, item: url },
    ],
  };

  let graph: object[];
  const sp = servicePages.find((s) => s.slug === p.slug);
  if (p.slug === "") {
    const service = {
      "@type": "ProfessionalService",
      "@id": id.service,
      name: "Юрий Баринов, контент-продюсирование",
      url: home,
      image: `${SITE_URL}/og-image.jpg`,
      provider: { "@id": id.person },
      areaServed: "RU",
      serviceType: services.map((s) => s.title),
    };
    graph = [website, person, service, faqNode(home, faq)];
  } else if (sp) {
    const service = {
      "@type": "Service",
      "@id": url + "#service",
      name: sp.h1,
      description: sp.lead,
      url,
      provider: { "@id": id.person },
      areaServed: "RU",
    };
    graph = [website, person, service, crumbs, faqNode(url, sp.faq)];
  } else if (p.article) {
    const article = {
      "@type": "Article",
      "@id": url + "#article",
      headline: p.crumb,
      description: p.description,
      image: SITE_URL + p.image,
      inLanguage: "ru",
      mainEntityOfPage: url,
      author: { "@id": id.person },
      publisher: { "@id": id.person },
      about: { "@type": "Person", name: "Игорь Воронцов" },
    };
    graph = [website, person, article, crumbs];
  } else {
    graph = [
      website,
      person,
      { "@type": "ProfilePage", "@id": url, url, name: p.title, mainEntity: { "@id": id.person } },
      crumbs,
    ];
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function sitemap() {
  const items = pages.map(
    (p) =>
      `  <url>\n    <loc>${pageUrl(p.slug)}</loc>\n    <lastmod>${settings.contentUpdated}</lastmod>\n  </url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</urlset>\n`;
}
