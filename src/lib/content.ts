import fs from "fs";
import path from "path";

export type ContentItem = {
  id: number;
  slug: string;
  path: string;
  title: string;
  html: string;
  excerpt: string;
  parent: number;
  featuredImage: string | null;
  date: string;
  modified: string;
  type: "page" | "post";
};

export type HomeCard = {
  title: string;
  url: string;
  description: string;
  image: string | null;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

const CONTENT_DIR = path.join(process.cwd(), "content");

function readJson<T>(filePath: string): T {
  return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
}

function loadItems(dir: string, type: "page" | "post"): ContentItem[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const item = readJson<ContentItem>(path.join(dir, f));
      return { ...item, type };
    });
}

let _pages: ContentItem[] | null = null;
let _posts: ContentItem[] | null = null;
let _byPath: Map<string, ContentItem> | null = null;

function ensureLoaded() {
  if (!_pages) {
    _pages = loadItems(path.join(CONTENT_DIR, "pages"), "page");
    _posts = loadItems(path.join(CONTENT_DIR, "posts"), "post");
    _byPath = new Map<string, ContentItem>();
    for (const item of _pages) {
      const key = normalizePath(item.path);
      _byPath.set(key, item);
    }
    for (const item of _posts) {
      const key = normalizePath(item.path);
      if (!_byPath.has(key)) {
        _byPath.set(key, item);
      }
    }
  }
}

export function normalizePath(p: string): string {
  let normalized = p.startsWith("/") ? p : `/${p}`;
  if (!normalized.endsWith("/")) normalized += "/";
  return normalized === "//" ? "/" : normalized;
}

export function pathToSlugSegments(routePath: string): string {
  return routePath.replace(/^\/|\/$/g, "");
}

export function getAllPages(): ContentItem[] {
  ensureLoaded();
  return _pages!.filter((p) => p.slug !== "home");
}

export function getAllPosts(): ContentItem[] {
  ensureLoaded();
  return _posts!;
}

export function getAllRoutes(): string[] {
  const pages = getAllPages();
  const posts = getAllPosts();
  const routes = new Set<string>();

  for (const item of [...pages, ...posts]) {
    const segments = pathToSlugSegments(item.path);
    if (segments) routes.add(segments);
  }

  return Array.from(routes);
}

export function getContentByPath(routePath: string): ContentItem | null {
  ensureLoaded();
  const key = normalizePath(routePath === "" ? "/" : `/${routePath}`);
  if (key === "/") {
    return _pages!.find((p) => p.slug === "home") ?? null;
  }
  return _byPath!.get(key) ?? null;
}

export function getHomeCards(): HomeCard[] {
  const file = path.join(CONTENT_DIR, "home-cards.json");
  if (!fs.existsSync(file)) return [];
  return readJson<HomeCard[]>(file);
}

export function getNavigation(): NavItem[] {
  const file = path.join(CONTENT_DIR, "navigation.json");
  if (!fs.existsSync(file)) return [];
  return readJson<NavItem[]>(file);
}

export function getAllTitles(): { title: string; href: string }[] {
  const items = [...getAllPages(), ...getAllPosts()];
  return items.map((item) => ({
    title: item.title,
    href: item.path,
  }));
}

export const COMMUNITY_PATHS = [
  "/skupnost-zapper-pro/",
  "/skupnost-zapper-pro/forum/",
  "/skupnost-zapper-pro/skupine/",
  "/skupnost-zapper-pro/sporocila/",
  "/skupnost-zapper-pro/druzbeni-zid/",
  "/skupnost-zapper-pro/prijava/",
  "/skupnost-zapper-pro/registracija/",
  "/skupnost-zapper-pro/moj-profil/",
];

export function isCommunityPath(routePath: string): boolean {
  const normalized = normalizePath(`/${routePath}`);
  return COMMUNITY_PATHS.some((p) => normalized.startsWith(p));
}

export function isShopPath(routePath: string): boolean {
  const normalized = normalizePath(`/${routePath}`);
  return (
    normalized.startsWith("/spletna-trgovina/") ||
    normalized.startsWith("/izdelek/")
  );
}
