/**
 * Meta Conversions API (CAPI): envia eventos de conversão do servidor para o
 * pixel "JFV - Compras".
 *
 * Sem isso, campanhas de VENDAS ficam sem sinal: a compra acontece no checkout
 * da Kiwify (outro domínio) e o pixel do site nunca vê o evento Purchase.
 * Com a CAPI cada venda aprovada vira um Purchase para o Meta otimizar.
 *
 * Credenciais por variáveis de ambiente (nunca no código) — ver META_CAPI_SETUP.md:
 * - META_PIXEL_ID             id do pixel (default: pixel JFV)
 * - META_CAPI_ACCESS_TOKEN    token com permissão de escrita de eventos
 * - META_CAPI_TEST_EVENT_CODE opcional, só para depurar no Gerenciador de Eventos
 */

import { createHash } from "crypto";

const BASE = "https://graph.facebook.com/v21.0";
const PIXEL_PADRAO = "1771901527211335";

export type CompraMeta = {
  /** Id do pedido na Kiwify. Vira `event_id` para deduplicação. */
  pedidoId: string;
  /** Valor pago em reais. */
  valor: number;
  /** Data/hora ISO da aprovação da compra. */
  dataISO?: string;
  nome?: string;
  email?: string;
  telefone?: string;
  ip?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
  pagina?: string;
};

function pixelId(): string {
  return process.env.META_PIXEL_ID || PIXEL_PADRAO;
}

export function capiConfigurado(): boolean {
  return Boolean(process.env.META_CAPI_ACCESS_TOKEN);
}

function sha256(valor: string): string {
  return createHash("sha256").update(valor).digest("hex");
}

function semAcentos(valor: string): string {
  return valor.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function normalizarEmail(valor: string): string {
  return valor.trim().toLowerCase();
}

/**
 * Telefone em formato Meta: só dígitos, com DDI. Números locais do Brasil
 * (até 11 dígitos) ganham o prefixo 55 automaticamente.
 */
function normalizarTelefone(valor: string): string {
  const digitos = valor.replace(/\D/g, "");
  if (!digitos) return "";
  return digitos.length <= 11 ? `55${digitos}` : digitos;
}

function normalizarNome(valor: string): string {
  return semAcentos(valor.trim().toLowerCase()).replace(/[^a-z]/g, "");
}

function primeiroUltimoNome(
  nome: string
): { fn: string; ln: string } {
  const partes = nome.trim().split(/\s+/);
  const fn = normalizarNome(partes[0] ?? "");
  const ln = normalizarNome(partes.length > 1 ? partes[partes.length - 1] : "");
  return { fn, ln };
}

function epochSegundos(dataISO?: string): number {
  const data = dataISO ? new Date(dataISO) : null;
  const ms = data && !Number.isNaN(data.getTime()) ? data.getTime() : Date.now();
  return Math.floor(ms / 1000);
}

type EventoCapi = {
  event_name: string;
  event_time: number;
  event_id: string;
  event_source_url?: string;
  action_source: string;
  user_data: Record<string, unknown>;
  custom_data?: Record<string, unknown>;
};

/**
 * Envia eventos para o pixel. Lança erro se a Meta recusar, para que o
 * chamador possa reenviar depois (a deduplicação é pelo `event_id`).
 */
export async function enviarEventosCapi(
  eventos: EventoCapi[]
): Promise<void> {
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  if (!token) return;
  if (eventos.length === 0) return;

  const testEventCode = process.env.META_CAPI_TEST_EVENT_CODE;
  const body: Record<string, unknown> = { data: eventos };
  if (testEventCode) body.test_event_code = testEventCode;

  const response = await fetch(`${BASE}/${pixelId()}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) {
    const detalhe = await response.text().catch(() => "");
    throw new Error(`CAPI respondeu ${response.status}: ${detalhe.slice(0, 300)}`);
  }
}

/** Monta e envia o evento Purchase de uma venda aprovada. */
export async function registrarCompraMeta(compra: CompraMeta): Promise<void> {
  const userData: Record<string, unknown> = {};

  if (compra.email) {
    userData.em = [sha256(normalizarEmail(compra.email))];
  }
  if (compra.telefone) {
    const ph = normalizarTelefone(compra.telefone);
    if (ph) userData.ph = [sha256(ph)];
  }
  if (compra.nome) {
    const { fn, ln } = primeiroUltimoNome(compra.nome);
    if (fn) userData.fn = [sha256(fn)];
    if (ln) userData.ln = [sha256(ln)];
  }
  if (compra.ip) userData.client_ip_address = compra.ip;
  if (compra.userAgent) userData.client_user_agent = compra.userAgent;
  if (compra.fbp) userData.fbp = compra.fbp;
  if (compra.fbc) userData.fbc = compra.fbc;
  userData.external_id = sha256(compra.pedidoId);

  await enviarEventosCapi([
    {
      event_name: "Purchase",
      event_time: epochSegundos(compra.dataISO),
      event_id: `kiwify_${compra.pedidoId}`,
      event_source_url: compra.pagina,
      action_source: "website",
      user_data: userData,
      custom_data: {
        value: compra.valor,
        currency: "BRL",
        content_name: "Assinatura JFV",
        content_type: "product",
        order_id: compra.pedidoId,
      },
    },
  ]);
}
