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

  cleaned = cleaned
    .replace(/https:\/\/zapper-pro\.si/g, "")
    .replace(/href="\/\//g, 'href="https://');

  return cleaned;
}
