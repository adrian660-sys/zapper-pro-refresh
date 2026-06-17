import { sanitizeHtml } from "@/lib/sanitize";

type PageContentProps = {
  html: string;
  title: string;
};

export function PageContent({ html, title }: PageContentProps) {
  const clean = sanitizeHtml(html);

  if (!clean.trim()) {
    return (
      <div className="page-content-empty">
        <p>Vsebina za &ldquo;{title}&rdquo; je na voljo na izvirni strani.</p>
      </div>
    );
  }

  return (
    <div
      className="page-content prose"
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
}
