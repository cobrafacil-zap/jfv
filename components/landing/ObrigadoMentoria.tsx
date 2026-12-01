"use client";

import { useEffect, useRef } from "react";

/**
 * Página de obrigado da mentoria: marca a conversão (clique em "ir pro
 * WhatsApp") no pixel da Meta e no painel interno e depois redireciona
 * para o WhatsApp.
 */

const WHATSAPP_URL = `https://wa.me/5543996820296?text=${encodeURIComponent(
  "Oi, Priscila! Vim pela página da Mentoria Do Zero aos 10k e quero saber se ainda tem vaga."
)}`;

const ATRASO_MS = 1800;

function marcarConversao(origem: string, utm: string) {
  // Evento de conversão no pixel da Meta (o pixel carrega junto com a página
  // e pode ainda não existir: tenta de novo até ele aparecer).
  const dispararPixel = (tentativa = 0) => {
    if (window.fbq) {
      window.fbq("track", "Lead", {
        content_name: "Mentoria Do Zero aos 10k · WhatsApp",
        origin: origem || "direto",
      });
      return;
    }
    if (tentativa < 12) window.setTimeout(() => dispararPixel(tentativa + 1), 250);
  };
  dispararPixel();

  // Evento no painel interno (/metricas), com os mesmos ids do Tracker.
  try {
    const visitorId = window.localStorage.getItem("jfv_vid") || "";
    const sessionId = window.sessionStorage.getItem("jfv_sid") || "";
    if (!visitorId) return;

    const params = new URLSearchParams(utm);
    void fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        events: [
          {
            type: "click_whatsapp",
            visitor_id: visitorId,
            session_id: sessionId || undefined,
            page: "/mentoria/obrigado",
            placement: origem || "obrigado",
            utm_source: params.get("utm_source") ?? undefined,
            utm_medium: params.get("utm_medium") ?? undefined,
            utm_campaign: params.get("utm_campaign") ?? undefined,
            ts: new Date().toISOString(),
          },
        ],
      }),
    });
  } catch {
    // analytics indisponível não pode segurar o redirecionamento
  }
}

export function ObrigadoMentoria() {
  const iniciado = useRef(false);

  useEffect(() => {
    if (iniciado.current) return;
    iniciado.current = true;

    const params = new URLSearchParams(window.location.search);
    marcarConversao(params.get("origem") || "obrigado", window.location.search);

    const redirecionar = window.setTimeout(() => {
      window.location.href = WHATSAPP_URL;
    }, ATRASO_MS);

    return () => window.clearTimeout(redirecionar);
  }, []);

  return (
    <section className="mn-obrigado">
      <div className="mn-wrap">
        <p className="mn-kicker">
          <span className="mn-dot" aria-hidden />
          VALEU POR CHEGAR ATÉ AQUI
        </p>
        <h1 className="mn-h1">
          Já te levando pro WhatsApp
          <span className="mn-h1-destaque"> para continuar de lá</span>
        </h1>
        <p className="mn-sub">
          Em alguns segundos a conversa com a Priscila abre sozinha. Se não
          abrir, é só tocar no botão aqui embaixo.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mn-cta"
          data-wa-placement="obrigado"
        >
          Abrir o WhatsApp agora
        </a>
        <p className="mn-cta-note">
          Seleção por aplicação · vagas limitadas · resposta pelo WhatsApp
        </p>
      </div>
    </section>
  );
}
