/**
 * Sincronização de vendas Kiwify → Meta Conversions API.
 *
 * Guarda quais pedidos já foram enviados para a Meta (mesma tabela
 * `site_settings` usada pelas credenciais da Kiwify) para não disparar o
 * mesmo Purchase de novo a cada consulta — o webhook da Kiwify e o
 * carregamento do /metricas compartilham esta fila.
 */

import type { CompraMeta } from "@/lib/meta/capi";
import { capiConfigurado, registrarCompraMeta } from "@/lib/meta/capi";

const KV_KEY = "meta:capi:compras";
const LIMITE_MEMORIA = 500;

async function lerEnviadas(): Promise<Set<string>> {
  try {
    const { supabaseAdmin } = await import("@/lib/supabase");
    const { data, error } = await supabaseAdmin
      .from("site_settings")
      .select("value")
      .eq("key", KV_KEY)
      .limit(1);
    if (error || !data?.length) return new Set();
    const lista = JSON.parse(String(data[0].value)) as string[];
    return new Set(Array.isArray(lista) ? lista : []);
  } catch {
    return new Set();
  }
}

async function marcarEnviadas(ids: string[]): Promise<void> {
  if (ids.length === 0) return;
  try {
    const { supabaseAdmin } = await import("@/lib/supabase");
    const atuais = await lerEnviadas();
    for (const id of ids) atuais.add(id);
    const lista = [...atuais].slice(-LIMITE_MEMORIA);
    const { error } = await supabaseAdmin
      .from("site_settings")
      .upsert([{ key: KV_KEY, value: JSON.stringify(lista) }], {
        onConflict: "key",
      });
    if (error) {
      console.warn("[meta-capi] Não consegui marcar compras como enviadas:", error);
    }
  } catch (error) {
    console.warn("[meta-capi] Falha ao salvar fila de compras:", error);
  }
}

/**
 * Envia Purchase para cada compra ainda não enviada. Compras que falham
 * não são marcadas e voltam a ser tentadas na próxima chamada.
 */
export async function sincronizarComprasMeta(
  compras: CompraMeta[]
): Promise<{ enviadas: number }> {
  if (!capiConfigurado() || compras.length === 0) return { enviadas: 0 };

  const enviadas = await lerEnviadas();
  const pendentes = compras.filter(
    (compra) => compra.pedidoId && !enviadas.has(compra.pedidoId)
  );
  if (pendentes.length === 0) return { enviadas: 0 };

  const resultados = await Promise.allSettled(
    pendentes.map((compra) => registrarCompraMeta(compra))
  );

  const confirmadas: string[] = [];
  resultados.forEach((resultado, indice) => {
    if (resultado.status === "fulfilled") {
      confirmadas.push(pendentes[indice].pedidoId);
    } else {
      console.warn(
        "[meta-capi] Falha ao enviar compra para a Meta:",
        resultado.reason
      );
    }
  });

  await marcarEnviadas(confirmadas);
  return { enviadas: confirmadas.length };
}
