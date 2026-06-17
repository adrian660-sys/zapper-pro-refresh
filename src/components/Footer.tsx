import Link from "next/link";
import { Newsletter } from "./Newsletter";

export function Footer() {
  return (
    <footer className="site-footer">
      <Newsletter />
      <div className="footer-main">
        <div className="container footer-grid">
          <div>
            <Link href="/" className="footer-logo">
              Zapper-Pro
            </Link>
            <p className="footer-tagline">
              {"Informacije o frekven\u010dni terapiji, Zapperju-Pro in celostnem pristopu k zdravju."}
            </p>
          </div>
          <div>
            <h3 className="footer-heading">Navigacija</h3>
            <ul className="footer-links">
              <li>
                <Link href="/kaj-je-zapper/">Kaj je Zapper?</Link>
              </li>
              <li>
                <Link href="/delovanje/zapper-pro/">Zapper-Pro</Link>
              </li>
              <li>
                <Link href="/spletna-trgovina/">Spletna trgovina</Link>
              </li>
              <li>
                <Link href="/kontakt/">Kontakt</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="footer-heading">Pravno</h3>
            <ul className="footer-links">
              <li>
                <Link href="/omejitev-odgovornosti/">Omejitev odgovornosti</Link>
              </li>
              <li>
                <Link href="/pogoji-poslovanja/">Pogoji poslovanja</Link>
              </li>
              <li>
                <Link href="/pogosta-vprasanja/">Pogosta vpra\u0161anja</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Zapper-Pro. Demo prototip &mdash; vsebina iz
            zapper-pro.si
          </p>
        </div>
      </div>
    </footer>
  );
}
