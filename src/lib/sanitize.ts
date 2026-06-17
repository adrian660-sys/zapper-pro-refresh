import DOMPurify from "isomorphic-dompurify";

const ALLOWED_TAGS = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "a",
  "ul",
  "ol",
  "li",
  "strong",
  "em",
  "b",
  "i",
  "br",
  "img",
  "blockquote",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "figure",
  "figcaption",
  "div",
  "span",
  "hr",
  "iframe",
];

const ALLOWED_ATTR = [
  "href",
  "src",
  "alt",
  "title",
  "class",
  "target",
  "rel",
  "width",
  "height",
  "loading",
];

const ZAPPER_ORIGIN = "https://zapper-pro.si";

export function sanitizeHtml(html: string): string {
  let cleaned = html
    .replace(/\[vc_[^\]]*\]/gi, "")
    .replace(/\[\/vc_[^\]]*\]/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\sclass="[^"]*vc_[^"]*"/gi, "")
    .replace(/\sstyle="[^"]*"/gi, "");

  cleaned = DOMPurify.sanitize(cleaned, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
  });

  // Internal links only — do NOT strip domain from img src
  cleaned = cleaned.replace(
    /href="https:\/\/zapper-pro\.si/g,
    'href="'
  );
  cleaned = cleaned.replace(/href="\/\//g, 'href="https://');

  // Fix images that lost their domain (legacy bad export)
  cleaned = cleaned.replace(
    /src="\/wp-content\//g,
    `src="${ZAPPER_ORIGIN}/wp-content/`
  );

  // Relative image paths from WP
  cleaned = cleaned.replace(
    /src="\/images\//g,
    'src="/images/'
  );

  return cleaned;
}

export function normalizeImageUrl(url: string | null): string | null {
  if (!url) return null;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return url;
  return `/${url}`;
}
