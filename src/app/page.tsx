import { ContentCard } from "@/components/ContentCard";
import { getHomeCards } from "@/lib/content";

export default function HomePage() {
  const cards = getHomeCards();

  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="hero-eyebrow">Zapper-Pro</p>
          <h1 className="hero-title">
            {"Frekven\u010dna terapija in celostno zdravje"}
          </h1>
          <p className="hero-lead">
            {
              "Obi\u0161\u010dite nas na \u00bbDnevu odprtih vrat\u00ab in izvedite ve\u010d o Zapperju-Pro ter ostalih na\u0161ih izdelkih. Informacije o frekven\u010dni tehnologiji, skupnosti in celostnem pristopu k po\u010dutju."
            }
          </p>
        </div>
      </section>

      <section className="cards-section">
        <div className="container cards-grid">
          {cards.map((card) => (
            <ContentCard key={card.url + card.title} card={card} />
          ))}
        </div>
      </section>
    </>
  );
}
