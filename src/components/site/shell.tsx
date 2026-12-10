import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { capabilities, families, faqs } from "@/data/content";

const nav = [
  ["Demo", "/#demo"],
  ["Threats", "/#threats"],
  ["How it works", "/#scan"],
  ["Editions", "/#download"],
  ["FAQ", "/#faq"],
] as const;

const catalog = [
  ...nav.map(([label, href]) => ({ label, href, hint: "Section" })),
  ...families.map((item) => ({ label: item.name, href: "/#threats", hint: item.level })),
  ...capabilities.map((item) => ({ label: item.title, href: "/#scan", hint: "Capability" })),
  ...faqs.map((item) => ({ label: item.q, href: "/#faq", hint: "FAQ" })),
  { label: "GitHub", href: "https://github.com/WindSecurity/roe", hint: "Source" },
];

export function Shell({ children }: { children: ReactNode }) {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [findOpen, setFindOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector<HTMLElement>(".hero-stage");
      setSolid(hero ? window.scrollY > hero.offsetHeight - 72 : window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        setFindOpen(false);
        return;
      }
      const target = event.target as HTMLElement | null;
      const typing =
        !!target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "m" || event.key === "M") {
        event.preventDefault();
        setMenu((open) => !open);
        setFindOpen(false);
      }
      if (event.key === "f" || event.key === "F") {
        event.preventDefault();
        setFindOpen((open) => !open);
        setMenu(false);
      }
    };

    const openFind = () => {
      setFindOpen(true);
      setMenu(false);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("roe:find", openFind);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("roe:find", openFind);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu || findOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu, findOpen]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return catalog.slice(0, 6);
    return catalog.filter((item) => item.label.toLowerCase().includes(needle)).slice(0, 8);
  }, [query]);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-bg focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className={`site-header ${solid ? "is-solid" : ""}`}>
        <p className="site-kicker">
          <span className="kicker-full">Agent visibility / Browser security</span>
          <span className="kicker-short">Windsec</span>
        </p>
        <a href="/" className="site-wordmark">
          ROE
        </a>
        <div className="site-actions">
          <a className="chrome-btn" href="https://github.com/WindSecurity/roe" target="_blank" rel="noreferrer">
            GitHub
            <ArrowUpRight />
          </a>
          <button
            type="button"
            className="chrome-btn"
            aria-expanded={menu}
            onClick={() => {
              setMenu((open) => !open);
              setFindOpen(false);
            }}
          >
            <MenuIcon />
            <span className="btn-label">Menu</span>
            <span className="chrome-key">[M]</span>
          </button>
        </div>
      </header>

      {menu ? <MenuOverlay onClose={() => setMenu(false)} /> : null}
      {findOpen ? (
        <FindOverlay
          query={query}
          results={results}
          onQuery={setQuery}
          onClose={() => setFindOpen(false)}
        />
      ) : null}
      {children}
    </div>
  );
}

function MenuOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="menu-bar">
        <p className="site-kicker">Windsec</p>
        <p className="site-wordmark">ROE</p>
        <button type="button" className="chrome-btn" onClick={onClose}>
          Close
          <span className="chrome-key">[Esc]</span>
        </button>
      </div>
      <nav className="menu-list">
        {nav.map(([label, href], index) => (
          <a key={href} href={href} onClick={onClose}>
            <span>0{index + 1}</span>
            {label}
          </a>
        ))}
        <a href="https://github.com/WindSecurity/roe" target="_blank" rel="noreferrer" onClick={onClose}>
          <span>06</span>
          GitHub
        </a>
      </nav>
    </div>
  );
}

function FindOverlay({
  query,
  results,
  onQuery,
  onClose,
}: {
  query: string;
  results: { label: string; href: string; hint: string }[];
  onQuery: (value: string) => void;
  onClose: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="find-scrim" onClick={onClose}>
      <div
        className="find-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Find"
        onClick={(event) => event.stopPropagation()}
      >
        <label className="find-field">
          <SearchIcon />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder="Find a section, threat, or question"
          />
        </label>
        <ul>
          {results.length === 0 ? <li className="find-empty">Nothing matches.</li> : null}
          {results.map((item) => (
            <li key={item.href + item.label}>
              <a href={item.href} onClick={onClose}>
                <span>{item.label}</span>
                <small>{item.hint}</small>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M3.5 10.5 10.5 3.5M5 3.5h5.5V9" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M2 3.5h10M2 7h10M2 10.5h10" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true">
      <circle cx="6.5" cy="6.5" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9.6 9.6 13 13" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
