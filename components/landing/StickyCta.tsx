"use client";

import { useEffect, useState } from "react";

/**
 * Controla a barra fixa de CTA no mobile: ela só aparece enquanto a pessoa
 * está lendo o meio da página. No topo e no fim, onde já existe um botão
 * na tela, ela se esconde para não virar dois botões ao mesmo tempo.
 */
export function StickyCta({ children }: { children: React.ReactNode }) {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const fim = document.documentElement.scrollHeight - window.innerHeight;
      setVisivel(y > window.innerHeight * 0.9 && y < fim - 420);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className={`jfi-sticky-wrap${visivel ? " is-visible" : ""}`}>{children}</div>
  );
}
