"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Pixel da Meta (JFV - Compras) nas landing pages.
 * Dispara PageView em cada página pública e InitiateCheckout quando a pessoa
 * clica no botão de compra, para a campanha ter um evento de intenção e parar
 * de depender só da compra final para otimizar.
 */

const PIXEL_ID = "1771901527211335";
const EXCLUDED_PATHS = ["/metricas", "/painel", "/admin", "/membros", "/auth", "/api"];

type FbqFn = ((...args: unknown[]) => void) & {
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  callMethod?: (...args: unknown[]) => void;
};

declare global {
  interface Window {
    fbq?: FbqFn;
    _fbq?: FbqFn;
  }
}

const PIXEL_SNIPPET = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');`;

function isExcluded(pathname: string): boolean {
  return EXCLUDED_PATHS.some((path) => pathname.startsWith(path));
}

function track(event: string, data?: Record<string, unknown>): void {
  try {
    window.fbq?.("track", event, data);
  } catch {
    // pixel indisponível não pode travar a navegação
  }
}

function cookie(nome: string): string | undefined {
  const achou = document.cookie.match(new RegExp(`(?:^|; )${nome}=([^;]*)`));
  return achou ? decodeURIComponent(achou[1]) : undefined;
}

/**
 * Anexa os identificadores de atribuição da Meta (`fbp`, `fbc`) ao link de
 * checkout da Kiwify. Assim o webhook da consegue casar a compra
 * com o clique e o Purchase enviado via CAPI volta atribuído à campanha.
 */
function comAtribuicaoMeta(anchor: HTMLAnchorElement, href: string): void {
  try {
    const url = new URL(href, window.location.href);
    const fbp = cookie("_fbp");
    const fbc = cookie("_fbc");
    if (fbp) url.searchParams.set("fbp", fbp);
    if (fbc) url.searchParams.set("fbc", fbc);
    anchor.setAttribute("href", url.toString());
  } catch {
    // link malformado segue sem os parâmetros
  }
}

export function PixelJFV() {
  const pathname = usePathname();
  const carregado = useRef(false);

  useEffect(() => {
    if (isExcluded(pathname)) return;

    if (!carregado.current) {
      carregado.current = true;
      if (!window.fbq) {
        const script = document.createElement("script");
        script.innerHTML = PIXEL_SNIPPET;
        document.head.appendChild(script);
      }
    }

    track("PageView");
  }, [pathname]);

  useEffect(() => {
    const handleClick = (event: Event) => {
      if (isExcluded(pathname)) return;

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a");
      const href = anchor?.getAttribute("href") || "";

      if (/kiwify\.com|\/checkout/i.test(href)) {
        track("InitiateCheckout", { content_name: "Assinatura JFV" });
        if (anchor) comAtribuicaoMeta(anchor, href);
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [pathname]);

  return (
    <noscript>
      <img
        height={1}
        width={1}
        style={{ display: "none" }}
        src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
        alt=""
      />
    </noscript>
  );
}
