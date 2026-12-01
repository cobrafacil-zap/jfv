/**
 * Integração com a API da Kiwify para trazer as vendas reais para o /metricas.
 *
 * Documentação: https://docs.kiwify.com.br
 * As credenciais vêm das variáveis de ambiente (KIWIFY_CLIENT_ID,
 * KIWIFY_CLIENT_SECRET, KIWIFY_ACCOUNT_ID) ou do cadastro feito pelo próprio
 * painel de métricas, guardado no banco. Nunca ficam no código.
 */

const BASE = "https://public-api.kiwify.com/v1";

export type KiwifyCreds = {
  client_id: string;
  client_secret: string;
  account_id: string;
};

export type Venda = {
  id: string;
  data: string;
  status: string;
  pagamento: string;
  /** Valor cobrado do cliente, em reais. */
  valor: number;
  produto: string;
  cliente: string;
  /** Dados usados no rastreamento de compra da Meta (CAPI). */
  email?: string;
  telefone?: string;
};

export type ResumoVendas = {
  disponivel: boolean;
  total: number;
  faturamento: number;
  ticketMedio: number;
  porDia: Array<{ day: string; vendas: number; faturamento: number }>;
  ultimas: Venda[];
  erro?: string;
};

const KV_KEY = "metricas:kiwify";
const STATUS_CONFIRMADAS = ["paid", "approved", "authorized"];

let tokenCache: { token: string; expiraEm: number } | null = null;

function envCreds(): KiwifyCreds | null {
  const client_id = process.env.KIWIFY_CLIENT_ID;
  const client_secret = process.env.KIWIFY_CLIENT_SECRET;
  const account_id = process.env.KIWIFY_ACCOUNT_ID;
  if (client_id && client_secret && account_id) {
    return { client_id, client_secret, account_id };
  }
  return null;
}

export async function getCreds(): Promise<KiwifyCreds | null> {
  const porEnv = envCreds();
  if (porEnv) return porEnv;

  try {
    const { supabaseAdmin } = await import("@/lib/supabase");
    const { data, error } = await supabaseAdmin
      .from("site_settings")
      .select("value")
      .eq("key", KV_KEY)
      .limit(1);
    if (error || !data?.length) return null;
    const parsed = JSON.parse(String(data[0].value)) as KiwifyCreds;
    if (parsed?.client_id && parsed?.client_secret && parsed?.account_id) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function saveCreds(creds: KiwifyCreds): Promise<boolean> {
  try {
    const { supabaseAdmin } = await import("@/lib/supabase");
    const { error } = await supabaseAdmin
      .from("site_settings")
      .upsert([{ key: KV_KEY, value: JSON.stringify(creds) }], {
        onConflict: "key",
      });
    tokenCache = null;
    return !error;
  } catch {
    return false;
  }
}

async function getToken(): Promise<string | null> {
  if (tokenCache && tokenCache.expiraEm > Date.now() + 60_000) {
    return tokenCache.token;
  }

  const creds = await getCreds();
  if (!creds) return null;

  const response = await fetch(`${BASE}/oauth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: creds.client_id,
      client_secret: creds.client_secret,
    }),
    cache: "no-store",
  });

  const data = await response.json().catch(() => ({}));
  if (!data.access_token) return null;

  tokenCache = {
    token: data.access_token,
    expiraEm: Date.now() + (Number(data.expires_in) || 86_400) * 1000,
  };
  return tokenCache.token;
}

function diaISO(data: string): string {
  return data.slice(0, 10);
}

function emReais(centavos: unknown): number {
  const valor = Number(centavos);
  return Number.isFinite(valor) ? valor / 100 : 0;
}

export async function loadVendas(
  fromDay: string,
  toDay: string
): Promise<ResumoVendas> {
  const vazio: ResumoVendas = {
    disponivel: false,
    total: 0,
    faturamento: 0,
    ticketMedio: 0,
    porDia: [],
    ultimas: [],
  };

  const creds = await getCreds();
  if (!creds) {
    return { ...vazio, erro: "Credenciais da Kiwify não configuradas." };
  }

  const token = await getToken();
  if (!token) {
    return { ...vazio, erro: "Não consegui autenticar na Kiwify." };
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    "x-kiwify-account-id": creds.account_id,
  };

  try {
    const vendas: Venda[] = [];
    let pagina = 1;
    const tamanho = 100;

    while (pagina <= 10) {
      const url = new URL(`${BASE}/sales`);
      url.searchParams.set("start_date", fromDay);
      url.searchParams.set("end_date", toDay);
      url.searchParams.set("page_size", String(tamanho));
      url.searchParams.set("page_number", String(pagina));

      const response = await fetch(url, { headers, cache: "no-store" });
      if (!response.ok) {
        return {
          ...vazio,
          erro: `A Kiwify respondeu ${response.status} ao listar as vendas.`,
        };
      }

      const payload = await response.json();
      const linhas: unknown[] = payload?.data ?? [];

      for (const linha of linhas) {
        const venda = linha as Record<string, any>;
        const pagamento = venda.payment ?? {};
        const bruto =
          pagamento.charge_amount ??
          venda.total_amount ??
          venda.net_amount ??
          0;
        vendas.push({
          id: String(venda.id ?? venda.reference ?? ""),
          data: String(venda.approved_date ?? venda.created_at ?? ""),
          status: String(venda.status ?? ""),
          pagamento: String(venda.payment_method ?? ""),
          valor: emReais(bruto),
          produto: String(venda.product?.name ?? venda.type ?? ""),
          cliente: String(venda.customer?.name ?? ""),
          email: venda.customer?.email
            ? String(venda.customer.email)
            : undefined,
          telefone: venda.customer?.phone
            ? String(venda.customer.phone)
            : venda.customer?.mobile
              ? String(venda.customer.mobile)
              : undefined,
        });
      }

      if (linhas.length < tamanho) break;
      pagina += 1;
    }

    const confirmadas = vendas.filter((v) =>
      STATUS_CONFIRMADAS.includes(v.status)
    );

    // Envia as vendas aprovadas para a Meta (Purchase via CAPI). Pedidos já
    // enviados (pelo webhook ou por consultas anteriores) são ignorados.
    try {
      const { sincronizarComprasMeta } = await import("@/lib/meta/compras");
      await sincronizarComprasMeta(
        confirmadas.map((v) => ({
          pedidoId: v.id,
          valor: v.valor,
          dataISO: v.data || undefined,
          nome: v.cliente || undefined,
          email: v.email,
          telefone: v.telefone,
        }))
      );
    } catch (error) {
      console.warn("[meta-capi] Sincronização de compras falhou:", error);
    }

    const faturamento = confirmadas.reduce((soma, v) => soma + v.valor, 0);

    const porDiaMap = new Map<string, { vendas: number; faturamento: number }>();
    for (const venda of confirmadas) {
      const dia = diaISO(venda.data) || toDay;
      const atual = porDiaMap.get(dia) ?? { vendas: 0, faturamento: 0 };
      atual.vendas += 1;
      atual.faturamento += venda.valor;
      porDiaMap.set(dia, atual);
    }

    return {
      disponivel: true,
      total: confirmadas.length,
      faturamento,
      ticketMedio: confirmadas.length ? faturamento / confirmadas.length : 0,
      porDia: [...porDiaMap.entries()]
        .map(([day, valores]) => ({ day, ...valores }))
        .sort((a, b) => a.day.localeCompare(b.day)),
      ultimas: confirmadas
        .slice()
        .sort((a, b) => b.data.localeCompare(a.data))
        .slice(0, 8),
    };
  } catch (error) {
    return {
      ...vazio,
      erro: "Não consegui falar com a Kiwify agora. Tente de novo em instantes.",
    };
  }
}
