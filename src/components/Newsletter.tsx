"use client";

export function Newsletter() {
  return (
    <section className="newsletter">
      <div className="container newsletter-inner">
        <div>
          <h2 className="newsletter-title">
            Poskrbite zase &mdash; prijavite se na novice
          </h2>
          <p className="newsletter-text">
            {"\u017delite biti obve\u0161\u010deni, ko bo objavljen nov \u010dlanek? Vnesite svoj e-po\u0161tni naslov in ime."}
          </p>
        </div>
        <form
          className="newsletter-form"
          onSubmit={(e) => e.preventDefault()}
          aria-label="Prijava na novice"
        >
          <input
            type="text"
            name="name"
            placeholder="Ime"
            className="newsletter-input"
            aria-label="Ime"
          />
          <input
            type="email"
            name="email"
            placeholder="E-po\u0161ta"
            className="newsletter-input"
            aria-label="E-po\u0161ta"
            required
          />
          <button type="submit" className="btn btn-primary">
            Prijavite se na novice
          </button>
        </form>
        <p className="newsletter-note">
          {"Va\u0161i podatki so varni. (Demo \u2014 obrazec ni povezan.)"}
        </p>
      </div>
    </section>
  );
}
