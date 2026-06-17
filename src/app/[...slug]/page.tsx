import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoNotice } from "@/components/DemoNotice";
import { PageContent } from "@/components/PageContent";
import { SearchPageClient } from "@/components/SearchPageClient";
import {
  getAllRoutes,
  getAllTitles,
  getContentByPath,
  isCommunityPath,
  isShopPath,
  pathToSlugSegments,
} from "@/lib/content";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

export function generateStaticParams() {
  return getAllRoutes().map((slug) => ({
    slug: slug.split("/").filter(Boolean),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const routePath = slug.join("/");
  const content = getContentByPath(routePath);

  if (!content) {
    return { title: "Stran ni najdena" };
  }

  return {
    title: content.title,
    description: content.excerpt || undefined,
  };
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const routePath = slug.join("/");
  const content = getContentByPath(routePath);

  if (!content) {
    notFound();
  }

  const liveUrl = `https://zapper-pro.si/${pathToSlugSegments(content.path)}/`;

  if (routePath === "iskalnik-zapper-pro-si") {
    return <SearchPageClient items={getAllTitles()} />;
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero-title">{content.title}</h1>
        </div>
      </section>

      <section className="page-body">
        <div className="container">
          {isCommunityPath(routePath) ? (
            <DemoNotice
              title="Skupnost Zapper-Pro"
              description={
                "Forum, skupine, sporo\u010dila in prijava so interaktivne funkcije, ki v demo prototipu niso vklju\u010dene. Celotna skupnost je na voljo na obstoje\u010di spletni strani."
              }
              liveUrl={liveUrl}
            />
          ) : isShopPath(routePath) ? (
            <DemoNotice
              title="Spletna trgovina"
              description={
                "Nakup in checkout sta na voljo na obstoje\u010di WooCommerce trgovini. Spodaj je prikazana vsebina strani."
              }
              liveUrl={liveUrl}
            />
          ) : null}

          <PageContent html={content.html} title={content.title} />
        </div>
      </section>
    </>
  );
}
