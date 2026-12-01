"use client";

import type { MouseEvent } from "react";
import { ArrowRight } from "lucide-react";

/**
 * CTA de WhatsApp da LP da mentoria. Mantém o link direto para o WhatsApp
 * (caso o JavaScript falhe), mas intercepta o clique para passar pela página
 * de obrigado, que marca o evento de conversão e redireciona.
 */

const WHATSAPP_URL = `https://wa.me/5543996820296?text=${encodeURIComponent(
  "Oi, Priscila! Vim pela página da Mentoria Do Zero aos 10k e quero saber se ainda tem vaga."
)}`;

export function CtaMentoria({
  placement,
  label,
  sticky = false,
}: {
  placement: string;
  label: string;
  sticky?: boolean;
}) {
  function irParaObrigado(evento: MouseEvent<HTMLAnchorElement>) {
    evento.preventDefault();

    const params = new URLSearchParams();
    params.set("origem", placement);
    for (const [chave, valor] of new URLSearchParams(window.location.search)) {
      if (chave.startsWith("utm_") || chave === "fbclid" || chave === "gclid") {
        params.set(chave, valor);
      }
    }
    window.location.href = `/mentoria/obrigado?${params.toString()}`;
  }

  return (
    <a
      href={WHATSAPP_URL}
      onClick={irParaObrigado}
      target="_blank"
      rel="noopener noreferrer"
      className={sticky ? "mn-cta mn-cta-sticky" : "mn-cta"}
      data-wa-placement={placement}
    >
      {label}
      {!sticky && <ArrowRight size={18} aria-hidden />}
    </a>
  );
}
