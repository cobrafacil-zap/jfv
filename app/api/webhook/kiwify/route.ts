/**
 * Webhook da Kiwify → Meta Conversions API.
 *
 * Cada venda aprovada dispara um evento Purchase no pixel "JFV - Compras",
 * com `event_id` = `kiwify_<pedido>` (a Meta deduplica qualquer reenvio).
 *
 * Configuração: cadastre esta URL no painel da Kiwify (Webhooks):
 *   https://<dominio>/api/webhook/kiwify
 * Se definir `KIWIFY_WEBHOOK_SECRET`, a assinatura `x-kiwify-signature`
 * (HMAC-SHA256 do corpo) passa a ser obrigatória.
 */

import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import type { CompraMeta } from "@/lib/meta/capi";
import { sincronizarComprasMeta } from "@/lib/meta/compras";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUS_APROVADOS = ["paid", "approved", "authorized"];

function assinaturaValida(request: Request, corpo: string): boolean {
  const secret = process.env.KIWIFY_WEBHOOK_SECRET;
  if (!secret) return true;

  const recebida = request.headers.get("x-kiwify-signature") ?? "";
  if (!recebida) return false;

  const esperada = createHmac("sha256", secret).update(corpo).digest("hex");
  const a = Buffer.from(recebida);
  const b = Buffer.from(esperada);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Valor da venda em reais. A API da Kiwify devolve centavos; alguns webhooks
 * mandam reais. Valores >= 1000 são tratados como centavos (a assinatura
 * JFV custa R$19,90, então a faixa é segura aqui).
 */
function valorEmReais(bruto: unknown): number {
  const n = Number(bruto);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return n >= 1000 ? n / 100 : n;
}

/** Aceita os formatos de webhook da Kiwify sem depender de um schema único. */
function mapearCompra(corpo: Record<string, any>): CompraMeta | null {
  const pedido = (corpo.order ?? corpo) as Record<string, any>;
  const cliente = (pedido.customer ?? corpo.customer ?? {}) as Record<string, any>;
  const pagamento = (pedido.payment ?? {}) as Record<string, any>;

  const pedidoId = String(
    pedido.order_id ?? pedido.id ?? pedido.reference ?? ""
  );
  if (!pedidoId) return null;

  const status = String(pedido.status ?? "").toLowerCase();
  const evento = String(
    corpo.webhook_event ?? corpo.event ?? corpo.event_type ?? ""
  ).toLowerCase();
  const aprovada =
    STATUS_APROVADOS.some((valor) => status.includes(valor)) ||
    /paid|approved/.test(evento);
  if (!aprovada) return null;

  const bruto =
    pagamento.charge_amount ??
    pedido.total_amount ??
    pedido.net_amount ??
    pedido.price ??
    0;
  const valor = valorEmReais(bruto);
  if (valor <= 0) return null;

  return {
    pedidoId,
    valor,
    dataISO: String(
      pedido.approved_date ?? pedido.created_at ?? new Date().toISOString()
    ),
    nome: cliente.name ? String(cliente.name) : undefined,
    email: cliente.email ? String(cliente.email) : undefined,
    telefone: cliente.phone
      ? String(cliente.phone)
      : cliente.mobile
        ? String(cliente.mobile)
        : undefined,
    fbp: pedido.fbp ? String(pedido.fbp) : undefined,
    fbc: pedido.fbc ? String(pedido.fbc) : undefined,
  };
}

export async function POST(request: Request) {
  const corpo = await request.text();
  if (!corpo) {
    return NextResponse.json({ error: "Corpo vazio." }, { status: 400 });
  }

  if (!assinaturaValida(request, corpo)) {
    return NextResponse.json({ error: "Assinatura inválida." }, { status: 401 });
  }

  let payload: Record<string, any>;
  try {
    payload = JSON.parse(corpo);
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const compra = mapearCompra(payload);
  if (!compra) {
    // Evento que não é compra aprovada: confirma para a Kiwify não reenviar.
    return NextResponse.json({ ok: true, ignorado: true });
  }

  try {
    const { enviadas } = await sincronizarComprasMeta([compra]);
    return NextResponse.json({ ok: true, enviadas });
  } catch (error) {
    console.error("[webhook-kiwify] Falha ao registrar compra:", error);
    return NextResponse.json(
      { error: "Falha ao registrar a compra." },
      { status: 500 }
    );
  }
}
