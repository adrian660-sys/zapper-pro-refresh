import Link from "next/link";
import type { NavItem } from "@/lib/content";

type HeaderProps = {
  navigation: NavItem[];
};

function NavDropdown({ item }: { item: NavItem }) {
  if (!item.children?.length) {
    return (
      <Link href={item.href} className="nav-link">
        {item.label}
      </Link>
    );
  }

  return (
    <div className="nav-dropdown group relative">
      <Link href={item.href} className="nav-link flex items-center gap-1">
        {item.label}
        <svg
          className="h-3.5 w-3.5 opacity-60 transition group-hover:rotate-180"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </Link>
      <div className="nav-dropdown-panel">
        {item.children.map((child) => (
          <div key={child.href}>
            {child.children?.length ? (
              <div className="nav-submenu">
                <Link href={child.href} className="nav-dropdown-link font-medium">
                  {child.label}
                </Link>
                <div className="mt-1 space-y-0.5 pl-3">
                  {child.children.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="nav-dropdown-link text-sm"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link href={child.href} className="nav-dropdown-link">
                {child.label}
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Header({ navigation }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Frekven?na terapija in celostno zdravje</span>
          <div className="topbar-links">
            <a href="https://zapper-pro.si/kontakt/" target="_blank" rel="noopener noreferrer">
              Kontakt
            </a>
            <span className="topbar-sep">|</span>
            <span className="lang-placeholder" title="Ve?jezi?nost v prihodnji fazi">
              SL
            </span>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="container header-inner">
          <Link href="/" className="logo">
            <span className="logo-mark">ZP</span>
            <span className="logo-text">Zapper-Pro</span>
          </Link>

          <nav className="desktop-nav" aria-label="Glavna navigacija">
            {navigation.map((item) => (
              <NavDropdown key={item.href} item={item} />
            ))}
          </nav>

          <details className="mobile-nav">
            <summary className="mobile-nav-toggle" aria-label="Odpri meni">
              <span />
              <span />
              <span />
            </summary>
            <div className="mobile-nav-panel">
              {navigation.map((item) => (
                <div key={item.href} className="mobile-nav-group">
                  <Link href={item.href} className="mobile-nav-link font-medium">
                    {item.label}
                  </Link>
                  {item.children?.map((child) => (
                    <div key={child.href}>
                      <Link href={child.href} className="mobile-nav-link pl-4">
                        {child.label}
                      </Link>
                      {child.children?.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="mobile-nav-link pl-8 text-sm"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
