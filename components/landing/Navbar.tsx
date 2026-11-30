"use client";

import { useEffect, useState } from "react";
import type { NavContent } from "@/lib/landing-content";
import { ThemeToggle } from "@/components/theme/theme-toggle";

/**
 * Navbar — header minimalista.
 * Transparente no topo, com blur ao rolar.
 */
export function Navbar({ content }: { content: NavContent }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isExternal = (href: string) => href.startsWith("http");

  return (
    <header className={`ps-nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="ps-nav-inner">
        <a href="#apresentacao" className="ps-nav-logo" aria-label={content.brand}>
          {content.brand}
        </a>

        <nav className={`ps-nav-links${open ? " is-open" : ""}`} aria-label="Navegação principal">
          {content.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target={isExternal(l.href) ? "_blank" : undefined}
              rel={isExternal(l.href) ? "noopener noreferrer" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="/oportunidades"
            target={isExternal("/oportunidades") ? "_blank" : undefined}
            rel={isExternal("/oportunidades") ? "noopener noreferrer" : undefined}
            className="ps-nav-cta"
            onClick={() => setOpen(false)}
          >
            Oportunidades JFV
          </a>
          <a
            href="/jfv"
            target={isExternal("/jfv") ? "_blank" : undefined}
            rel={isExternal("/jfv") ? "noopener noreferrer" : undefined}
            className="ps-nav-cta"
            onClick={() => setOpen(false)}
          >
            JFV Jeito Fácil
          </a>
          <a
            href="/lp"
            target={isExternal("/lp") ? "_blank" : undefined}
            rel={isExternal("/lp") ? "noopener noreferrer" : undefined}
            className="ps-nav-cta"
            onClick={() => setOpen(false)}
          >
            LP de Vendas
          </a>
          <a
            href="/vendas2"
            target={isExternal("/vendas2") ? "_blank" : undefined}
            rel={isExternal("/vendas2") ? "noopener noreferrer" : undefined}
            className="ps-nav-cta"
            onClick={() => setOpen(false)}
          >
            Vendas 2
          </a>
          <a
            href="/vendas3"
            target={isExternal("/vendas3") ? "_blank" : undefined}
            rel={isExternal("/vendas3") ? "noopener noreferrer" : undefined}
            className="ps-nav-cta"
            onClick={() => setOpen(false)}
          >
            Vendas 3
          </a>
          <a
            href={content.cta.href}
            target={isExternal(content.cta.href) ? "_blank" : undefined}
            rel={isExternal(content.cta.href) ? "noopener noreferrer" : undefined}
            className="ps-nav-cta"
            onClick={() => setOpen(false)}
          >
            {content.cta.label}
          </a>
        </nav>

        <div className="ps-nav-actions">
          <ThemeToggle variant="landing" />
          <button
            type="button"
            className={`ps-nav-toggle${open ? " is-open" : ""}`}
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
