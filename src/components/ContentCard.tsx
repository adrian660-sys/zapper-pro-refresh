import Image from "next/image";
import Link from "next/link";
import type { HomeCard } from "@/lib/content";

type ContentCardProps = {
  card: HomeCard;
};

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='240' viewBox='0 0 400 240'%3E%3Crect fill='%23e8eef4' width='400' height='240'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%231E73BE' font-family='sans-serif' font-size='18'%3EZapper-Pro%3C/text%3E%3C/svg%3E";

export function ContentCard({ card }: ContentCardProps) {
  const href = card.url.startsWith("/") ? card.url : `/${card.url}`;
  const imageSrc = card.image || PLACEHOLDER;

  return (
    <article className="content-card">
      <Link href={href} className="content-card-image-wrap">
        <Image
          src={imageSrc}
          alt=""
          width={400}
          height={240}
          className="content-card-image"
          unoptimized
        />
      </Link>
      <div className="content-card-body">
        <h2 className="content-card-title">
          <Link href={href}>{card.title}</Link>
        </h2>
        {card.description ? (
          <p className="content-card-desc">{card.description}</p>
        ) : null}
        <Link href={href} className="content-card-link">
          Preberi ve?
          <span aria-hidden>?</span>
        </Link>
      </div>
    </article>
  );
}
