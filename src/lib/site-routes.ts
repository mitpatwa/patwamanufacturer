import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import { blogCategories, blogPosts } from "@/data/blog-posts";
import { SITE_URL } from "@/lib/structured-data";

type PageModule = { default: ComponentType };
type PageLoader = () => Promise<PageModule>;

export interface PageMetadata {
  title: string;
  description: string;
  canonical?: string;
  indexable: boolean;
  type: "website" | "article";
}

export interface SiteRoute {
  path: string;
  title: string;
  description: string;
  indexable: boolean;
  changefreq?: "weekly" | "monthly" | "yearly";
  priority?: string;
  load: PageLoader;
  Component: LazyExoticComponent<ComponentType>;
}

const defineRoute = (
  path: string,
  title: string,
  description: string,
  load: PageLoader,
  options: Pick<SiteRoute, "indexable" | "changefreq" | "priority"> = {},
): SiteRoute => ({
  path,
  title,
  description,
  indexable: options.indexable ?? true,
  changefreq: options.changefreq,
  priority: options.priority,
  load,
  Component: lazy(load),
});

export const siteRoutes: SiteRoute[] = [
  defineRoute(
    "/",
    "Passementerie Manufacturer | Patwa Manufacturer",
    "Tassels, curtain tiebacks, decorative fringes, braids, cords and textile trims for interior designers and furnishing manufacturers. Made to order in India.",
    () => import("@/pages/Index"),
    { changefreq: "weekly", priority: "1.0" },
  ),
  defineRoute(
    "/about",
    "About Patwa Manufacturer | Passementerie",
    "We make decorative passementerie for interior designers, curtain makers, furnishing manufacturers and B2B buyers. Explore tassels, fringes, braids, cords and trims.",
    () => import("@/pages/About"),
    { changefreq: "monthly", priority: "0.7" },
  ),
  defineRoute(
    "/passementerie-manufacturer",
    "Passementerie Manufacturer in India | Patwa",
    "Manufacturer and supplier of decorative passementerie for interior designers, furnishing makers and B2B buyers. Browse tassels, fringes, braids, cords and trims.",
    () => import("@/pages/PassementerieManufacturer"),
    { changefreq: "monthly", priority: "0.9" },
  ),
  defineRoute(
    "/collections",
    "Passementerie Collections | Patwa Manufacturer",
    "Browse decorative tassels, curtain tiebacks, fringes, braids, cords and trims for interior and furnishing projects.",
    () => import("@/pages/CollectionsIndex"),
    { changefreq: "weekly", priority: "0.9" },
  ),
  defineRoute(
    "/collections/tassels",
    "Decorative Tassels | Patwa Manufacturer",
    "Browse decorative tassels for curtains, upholstery and furnishing projects. Ask about colours, materials and custom requirements.",
    () => import("@/pages/collections/TasselsCollection"),
    { changefreq: "weekly", priority: "0.9" },
  ),
  defineRoute(
    "/collections/fringes",
    "Decorative Fringe Trims | Patwa Manufacturer",
    "Explore decorative fringe trims for curtains, upholstery, furniture and textile finishing.",
    () => import("@/pages/collections/FringesCollection"),
    { changefreq: "weekly", priority: "0.9" },
  ),
  defineRoute(
    "/collections/braids",
    "Decorative Braids and Gimp | Patwa Manufacturer",
    "Browse decorative braids and gimp trims for upholstery, curtains and furnishing details.",
    () => import("@/pages/collections/BraidsCollection"),
    { changefreq: "weekly", priority: "0.9" },
  ),
  defineRoute(
    "/collections/cords",
    "Decorative Cords | Patwa Manufacturer",
    "Explore decorative cords and rope trims for curtains, upholstery and interior projects.",
    () => import("@/pages/collections/CordsCollection"),
    { changefreq: "weekly", priority: "0.9" },
  ),
  defineRoute(
    "/collections/embellishments",
    "Decorative Textile Embellishments | Patwa Manufacturer",
    "Browse decorative embellishments and textile trims for cushions, lampshades, headboards and furnishing projects.",
    () => import("@/pages/collections/EmbelishmentsCollection"),
    { changefreq: "weekly", priority: "0.8" },
  ),
  defineRoute(
    "/collections/window-treatments",
    "Curtain and Window Treatment Trims | Patwa Manufacturer",
    "Explore passementerie details for curtains, drapery and window treatments, including braid, fringe and tiebacks.",
    () => import("@/pages/collections/WindowTreatmentsCollection"),
    { changefreq: "weekly", priority: "0.8" },
  ),
  defineRoute(
    "/collections/furniture-trims",
    "Furniture and Upholstery Trims | Patwa Manufacturer",
    "Browse decorative trims for upholstered furniture, including borders, fringe, braid and cord details.",
    () => import("@/pages/collections/FurnitureTrimsCollection"),
    { changefreq: "weekly", priority: "0.8" },
  ),
  defineRoute(
    "/collections/tie-backs",
    "Curtain Tiebacks | Patwa Manufacturer",
    "Explore decorative curtain tiebacks and holders for interior designers, curtain makers and furnishing projects.",
    () => import("@/pages/collections/TieBacksCollection"),
    { changefreq: "weekly", priority: "0.9" },
  ),
  defineRoute(
    "/collections/table-linens",
    "Decorative Table Linen Trims | Patwa Manufacturer",
    "Browse passementerie details for table linens, runners and furnishing projects.",
    () => import("@/pages/collections/TableLinensCollection"),
    { changefreq: "weekly", priority: "0.7" },
  ),
  defineRoute(
    "/collections/outdoor-fabrics",
    "Outdoor Textile Trims | Patwa Manufacturer",
    "Explore decorative trims for outdoor fabric and covered furnishing projects. Ask us about material suitability for your use.",
    () => import("@/pages/collections/OutdoorFabricsCollection"),
    { changefreq: "weekly", priority: "0.7" },
  ),
  defineRoute(
    "/collections/home-accessories",
    "Home Accessories and Textile Trims | Patwa Manufacturer",
    "Browse decorative textile details for cushions, throws, lampshades and home accessories.",
    () => import("@/pages/collections/HomeAccessoriesCollection"),
    { changefreq: "weekly", priority: "0.7" },
  ),
  defineRoute(
    "/collections/window-shades",
    "Window Shade Trims | Patwa Manufacturer",
    "Explore braid, fringe and other passementerie details for Roman shades and window treatments.",
    () => import("@/pages/collections/WindowShadesCollection"),
    { changefreq: "weekly", priority: "0.7" },
  ),
  defineRoute(
    "/custom-services",
    "Custom Passementerie Trims | Patwa Manufacturer",
    "Discuss custom tassels, fringes, braids, cords and decorative trims for your interior or furnishing project.",
    () => import("@/pages/CustomServices"),
    { changefreq: "monthly", priority: "0.8" },
  ),
  defineRoute(
    "/craftsmanship",
    "Passementerie Craftsmanship | Patwa Manufacturer",
    "Explore decorative passementerie for curtains, upholstery and furnishing projects, including tassels, fringes, braids and cords.",
    () => import("@/pages/CraftsmanshipPage"),
    { changefreq: "monthly", priority: "0.7" },
  ),
  defineRoute(
    "/sustainability",
    "Materials and Production | Patwa Manufacturer",
    "Ask about the fibres and production details for a specific decorative trim or furnishing project.",
    () => import("@/pages/Sustainability"),
    { indexable: false },
  ),
  defineRoute(
    "/analysis",
    "Website Analysis | Patwa Manufacturer",
    "Internal website analysis page.",
    () => import("@/pages/SiteAnalysis"),
    { indexable: false },
  ),
  defineRoute(
    "/seo",
    "SEO Tools | Patwa Manufacturer",
    "Internal SEO tools page.",
    () => import("@/pages/SEO"),
    { indexable: false },
  ),
  defineRoute(
    "/blog",
    "Passementerie Journal | Patwa Manufacturer",
    "Articles about decorative trims, tassels, curtain tiebacks, fringes, braids and interior finishing.",
    () => import("@/pages/Blog"),
    { changefreq: "weekly", priority: "0.8" },
  ),
  defineRoute(
    "/blog/category/:category",
    "Passementerie Articles | Patwa Manufacturer",
    "Browse articles about decorative passementerie and interior finishing.",
    () => import("@/pages/BlogCategory"),
    { changefreq: "weekly", priority: "0.6" },
  ),
  defineRoute(
    "/blog/:slug",
    "Passementerie Article | Patwa Manufacturer",
    "Read an article about passementerie, textile trims and interior finishing.",
    () => import("@/pages/BlogPost"),
    { changefreq: "monthly", priority: "0.7" },
  ),
  defineRoute(
    "/content-calendar",
    "Content Calendar | Patwa Manufacturer",
    "Internal content calendar page.",
    () => import("@/components/ContentCalendar"),
    { indexable: false },
  ),
  defineRoute(
    "/trade-program",
    "Trade and Wholesale | Patwa Manufacturer",
    "Information for interior designers, furnishing makers, architects and wholesale buyers looking for decorative passementerie and textile trims.",
    () => import("@/pages/TradeProgram"),
    { changefreq: "monthly", priority: "0.8" },
  ),
  defineRoute(
    "/find-designer",
    "Designer Directory | Patwa Manufacturer",
    "Designer directory information from Patwa Manufacturer.",
    () => import("@/pages/FindDesigner"),
    { indexable: false },
  ),
  defineRoute(
    "/support",
    "Contact Patwa Manufacturer | Product Support",
    "Contact Patwa Manufacturer about decorative tassels, fringes, braids, cords, tiebacks and custom trim projects.",
    () => import("@/pages/Support"),
    { changefreq: "yearly", priority: "0.5" },
  ),
  defineRoute(
    "/order-samples",
    "Request Passementerie Samples | Patwa Manufacturer",
    "Ask about samples of decorative tassels, fringes, braids, cords and textile trims for your project.",
    () => import("@/pages/OrderSamples"),
    { changefreq: "monthly", priority: "0.8" },
  ),
  defineRoute(
    "/inquiry",
    "Request a Passementerie Quote | Patwa Manufacturer",
    "Tell us about your project and ask for a quote on decorative tassels, fringes, braids, cords, tiebacks or textile trims.",
    () => import("@/pages/Inquiry"),
    { changefreq: "monthly", priority: "0.8" },
  ),
  defineRoute(
    "/returns-exchanges",
    "Returns and Exchanges | Patwa Manufacturer",
    "Read the returns and exchanges information or contact Patwa Manufacturer with a question about your order.",
    () => import("@/pages/ReturnsExchanges"),
    { changefreq: "yearly", priority: "0.4" },
  ),
  defineRoute(
    "/privacy-policy",
    "Privacy Policy | Patwa Manufacturer",
    "Read Patwa Manufacturer's privacy information, including how contact and inquiry details are handled.",
    () => import("@/pages/PrivacyPolicy"),
    { changefreq: "yearly", priority: "0.3" },
  ),
  defineRoute(
    "/terms-of-service",
    "Terms of Service | Patwa Manufacturer",
    "Read the terms that apply when using the Patwa Manufacturer website and services.",
    () => import("@/pages/TermsOfService"),
    { changefreq: "yearly", priority: "0.3" },
  ),
  defineRoute(
    "/ai-access",
    "Product Catalog Data | Patwa Manufacturer",
    "Read the machine-readable product catalog for Patwa Manufacturer's decorative passementerie and textile trims.",
    () => import("@/pages/AIAccess"),
    { changefreq: "monthly", priority: "0.5" },
  ),
  defineRoute(
    "/configurator",
    "Decorative Trim Configurator | Patwa Manufacturer",
    "Explore decorative trim options and prepare project details to discuss with Patwa Manufacturer.",
    () => import("@/pages/ProductConfigurator"),
    { changefreq: "monthly", priority: "0.7" },
  ),
];

const brandSuffix = " | Patwa Manufacturer";

const fitTitle = (value: string) => {
  const cleaned = value.replace(/\s+/g, " ").trim();
  const branded = cleaned.toLowerCase().includes("patwa manufacturer")
    ? cleaned
    : `${cleaned}${brandSuffix}`;
  if (branded.length <= 60) return branded;
  return `${branded.slice(0, 57).trimEnd()}…`;
};

const fitDescription = (value: string) => {
  const cleaned = value.replace(/\s+/g, " ").trim();
  if (cleaned.length <= 160) return cleaned;
  const excerpt = cleaned.slice(0, 157);
  const lastSpace = excerpt.lastIndexOf(" ");
  return `${excerpt.slice(0, lastSpace > 110 ? lastSpace : 157).trimEnd()}...`;
};

export const getPageMetadata = (pathname: string): PageMetadata => {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const exactRoute = siteRoutes.find((route) => route.path === normalizedPath);
  if (exactRoute) {
    return {
      title: fitTitle(exactRoute.title),
      description: fitDescription(exactRoute.description),
      canonical: `${SITE_URL}${normalizedPath === "/" ? "/" : normalizedPath}`,
      indexable: exactRoute.indexable,
      type: "website",
    };
  }

  const categoryPrefix = "/blog/category/";
  if (normalizedPath.startsWith(categoryPrefix)) {
    const slug = normalizedPath.slice(categoryPrefix.length);
    const category = blogCategories.find((item) => item.slug === slug);
    if (category) {
      const hasArticles = blogPosts.some((post) => post.category === category.name);
      return {
        title: fitTitle(`${category.name} articles`),
        description: fitDescription(category.description),
        canonical: `${SITE_URL}${normalizedPath}`,
        indexable: hasArticles,
        type: "website",
      };
    }
  }

  const postPrefix = "/blog/";
  if (normalizedPath.startsWith(postPrefix)) {
    const slug = normalizedPath.slice(postPrefix.length);
    const post = blogPosts.find((item) => item.slug === slug);
    if (post) {
      return {
        title: fitTitle(post.seoTitle || post.title),
        description: fitDescription(post.seoDescription || post.excerpt),
        canonical: `${SITE_URL}${normalizedPath}`,
        indexable: true,
        type: "article",
      };
    }
  }

  return {
    title: "Page not found | Patwa Manufacturer",
    description: "The page you requested could not be found.",
    indexable: false,
    type: "website",
  };
};

export interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: SiteRoute["changefreq"];
  priority?: string;
}

export const getPrerenderPaths = () => {
  const staticPaths = siteRoutes.map((route) => route.path).filter((path) => !path.includes(":"));
  const categoryPaths = blogCategories.map((category) => `/blog/category/${category.slug}`);
  const articlePaths = blogPosts.map((post) => `/blog/${post.slug}`);
  return [...new Set([...staticPaths, ...categoryPaths, ...articlePaths, "/__not-found"])];
};

export const getSitemapEntries = (): SitemapEntry[] => {
  const staticEntries = siteRoutes
    .filter((route) => route.indexable && !route.path.includes(":"))
    .map(({ path, changefreq, priority }) => ({ path, changefreq, priority }));

  const categoryEntries = blogCategories
    .filter((category) => blogPosts.some((post) => post.category === category.name))
    .map((category) => ({
      path: `/blog/category/${category.slug}`,
      changefreq: "weekly" as const,
      priority: "0.6",
    }));

  const articleEntries = blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    lastmod: post.date,
    changefreq: "monthly" as const,
    priority: "0.7",
  }));

  return [...staticEntries, ...categoryEntries, ...articleEntries];
};