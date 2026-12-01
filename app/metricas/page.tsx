"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import "./metricas.css";

type Line = {
  key: string;
  visits: number;
  uniqueVisitors: number;
  sessions: number;
  checkouts: number;
  whatsapp: number;
  leads: number;
  checkoutRate: number;
};

type DayLine = {
  day: string;
  visits: number;
  checkouts: number;
  leads: number;
};

type VendaLinha = {
  id: string;
  data: string;
  pagamento: string;
  valor: number;
  produto: string;
  cliente: string;
};

type VendasResumo = {
  disponivel: boolean;
  total: number;
  faturamento: number;
  ticketMedio: number;
  porDia: Array<{ day: string; vendas: number; faturamento: number }>;
  ultimas: VendaLinha[];
  erro?: string;
};

type Report = {
  totals: Line;
  pages: Line[];
  ads: Line[];
  days: DayLine[];
  devices: { mobile: number; desktop: number };
  vendas: VendasResumo;
  period: { from: string; to: string; days: number };
  updatedAt: string;
};

const PERIODS = [
  { id: "hoje", label: "Hoje", days: 0 },
  { id: "7d", label: "7 dias", days: 6 },
  { id: "30d", label: "30 dias", days: 29 },
  { id: "90d", label: "90 dias", days: 89 },
];

function dayISO(offset: number): string {
  const date = new Date();
  date.setDate(date.getDate() - offset);
  return date.toISOString().slice(0, 10);
}

function formatDay(day: string): string {
  const [year, month, date] = day.split("-");
  return `${date}/${month}/${year.slice(2)}`;
}

function formatPercent(value: number): string {
  return `${(value * 100).toFixed(1).replace(".", ",")}%`;
}

function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
}

function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export default function MetricasPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [periodId, setPeriodId] = useState("7d");
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const period = useMemo(
    () => PERIODS.find((item) => item.id === periodId) ?? PERIODS[1],
    [periodId]
  );

  const load = useCallback(async (days: number) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `/api/metricas?from=${dayISO(days)}&to=${dayISO(0)}`,
        { cache: "no-store" }
      );
      if (response.status === 401) {
        setAuthed(false);
        setReport(null);
        return;
      }
      if (!response.ok) {
        setError("Não foi possível carregar as métricas agora.");
        return;
      }
      setAuthed(true);
      setReport(await response.json());
    } catch {
      setError("Falha de conexão ao carregar as métricas.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(period.days);
  }, [load, period.days]);

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/metricas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setError(data.error || "Senha incorreta.");
        return;
      }
      setPassword("");
      await load(period.days);
    } catch {
      setError("Falha de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/metricas", { method: "DELETE" }).catch(() => undefined);
    setAuthed(false);
    setReport(null);
  }

  if (authed === false) {
    return (
      <main className="mx-page">
        <form className="mx-login" onSubmit={handleLogin}>
          <h1>Métricas JFV</h1>
          <p>Área restrita. Digite a senha para ver os resultados das LPs.</p>
          <input
            className="mx-input"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Senha"
            autoFocus
            required
          />
          <button className="mx-btn" type="submit" disabled={loading}>
            {loading ? "Verificando..." : "Entrar"}
          </button>
          {error ? <div className="mx-error">{error}</div> : null}
        </form>
      </main>
    );
  }

  return (
    <main className="mx-page">
      <div className="mx-wrap">
        <header className="mx-header">
          <div>
            <h1>Métricas JFV</h1>
            <p className="mx-sub">
              {report
                ? `Período de ${formatDay(report.period.from)} até ${formatDay(
                    report.period.to
                  )}`
                : "Carregando..."}
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div className="mx-periods">
              {PERIODS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`mx-period${item.id === periodId ? " is-active" : ""}`}
                  onClick={() => setPeriodId(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button type="button" className="mx-ghost" onClick={handleLogout}>
              Sair
            </button>
          </div>
        </header>

        {error ? <div className="mx-error" style={{ marginBottom: 16 }}>{error}</div> : null}

        {report ? (
          <>
            <section className="mx-kpis">
              <div className="mx-kpi">
                <div className="mx-label">Chegaram (visitas)</div>
                <div className="mx-value">{report.totals.visits}</div>
                <div className="mx-hint">
                  {report.totals.uniqueVisitors} visitantes únicos
                </div>
              </div>
              <div className="mx-kpi">
                <div className="mx-label">Sessões</div>
                <div className="mx-value">{report.totals.sessions}</div>
              </div>
              <div className="mx-kpi">
                <div className="mx-label">Foram ao checkout</div>
                <div className="mx-value">{report.totals.checkouts}</div>
                <div className="mx-hint">
                  {formatPercent(report.totals.checkoutRate)} das visitas
                </div>
              </div>
              <div className="mx-kpi">
                <div className="mx-label">Vendas confirmadas</div>
                <div className="mx-value">
                  {report.vendas?.disponivel ? report.vendas.total : "—"}
                </div>
                <div className="mx-hint">
                  {report.vendas?.disponivel
                    ? "pago na Kiwify"
                    : "conectar a Kiwify"}
                </div>
              </div>
              <div className="mx-kpi">
                <div className="mx-label">Faturamento</div>
                <div className="mx-value">
                  {report.vendas?.disponivel ? formatBRL(report.vendas.faturamento) : "—"}
                </div>
                <div className="mx-hint">
                  {report.vendas?.disponivel
                    ? `ticket médio ${formatBRL(report.vendas.ticketMedio)}`
                    : "vendas da Kiwify"}
                </div>
              </div>
              <div className="mx-kpi">
                <div className="mx-label">Cliques no WhatsApp</div>
                <div className="mx-value">{report.totals.whatsapp}</div>
              </div>
              <div className="mx-kpi">
                <div className="mx-label">Leads (formulários)</div>
                <div className="mx-value">{report.totals.leads}</div>
              </div>
              <div className="mx-kpi">
                <div className="mx-label">Celular</div>
                <div className="mx-value">{report.devices.mobile}</div>
                <div className="mx-hint">{report.devices.desktop} no computador</div>
              </div>
            </section>

            <section className="mx-card">
              <h2>Funil de conversão</h2>
              <p className="mx-desc">
                Do primeiro acesso até a intenção de compra.
              </p>
              <div className="mx-funnel">
                {[
                  { label: "Visitas", value: report.totals.visits },
                  { label: "Checkout", value: report.totals.checkouts },
                  {
                    label: "Vendas",
                    value: report.vendas?.disponivel ? report.vendas.total : 0,
                  },
                  { label: "Leads", value: report.totals.leads },
                ].map((step) => {
                  const base = report.totals.visits || 1;
                  return (
                    <div className="mx-funnel-row" key={step.label}>
                      <div>{step.label}</div>
                      <div className="mx-bar-track">
                        <div
                          className="mx-bar"
                          style={{ width: `${(step.value / base) * 100}%` }}
                        />
                      </div>
                      <div className="mx-num">{step.value}</div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="mx-card">
              <h2>Por página</h2>
              <p className="mx-desc">
                Quantos chegaram e quantos foram ao checkout em cada LP.
              </p>
              {report.pages.length === 0 ? (
                <div className="mx-empty">Sem eventos no período.</div>
              ) : (
                <table className="mx-table">
                  <thead>
                    <tr>
                      <th>Página</th>
                      <th className="mx-num">Visitas</th>
                      <th className="mx-num">Únicos</th>
                      <th className="mx-num">Checkout</th>
                      <th className="mx-num">WhatsApp</th>
                      <th className="mx-num">Leads</th>
                      <th className="mx-num">Taxa checkout</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.pages.map((line) => (
                      <tr key={line.key}>
                        <td>{line.key}</td>
                        <td className="mx-num">{line.visits}</td>
                        <td className="mx-num">{line.uniqueVisitors}</td>
                        <td className="mx-num">{line.checkouts}</td>
                        <td className="mx-num">{line.whatsapp}</td>
                        <td className="mx-num">{line.leads}</td>
                        <td className="mx-num">
                          {formatPercent(line.checkoutRate)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>

            <section className="mx-card">
              <h2>Por anúncio</h2>
              <p className="mx-desc">
                Resultado de cada criativo das campanhas (utm_campaign).
              </p>
              {report.ads.length === 0 ? (
                <div className="mx-empty">Sem eventos no período.</div>
              ) : (
                <table className="mx-table">
                  <thead>
                    <tr>
                      <th>Anúncio</th>
                      <th className="mx-num">Visitas</th>
                      <th className="mx-num">Únicos</th>
                      <th className="mx-num">Checkout</th>
                      <th className="mx-num">WhatsApp</th>
                      <th className="mx-num">Leads</th>
                      <th className="mx-num">Taxa checkout</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.ads.map((line) => (
                      <tr key={line.key}>
                        <td>{line.key}</td>
                        <td className="mx-num">{line.visits}</td>
                        <td className="mx-num">{line.uniqueVisitors}</td>
                        <td className="mx-num">{line.checkouts}</td>
                        <td className="mx-num">{line.whatsapp}</td>
                        <td className="mx-num">{line.leads}</td>
                        <td className="mx-num">
                          {formatPercent(line.checkoutRate)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>

            <section className="mx-card">
              <h2>Vendas confirmadas</h2>
              <p className="mx-desc">
                Compras pagas na Kiwify, o número que fecha a conta.
              </p>
              {!report.vendas?.disponivel ? (
                <div className="mx-empty">
                  {report.vendas?.erro ||
                    "Conectando com a Kiwify..."}{" "}
                </div>
              ) : report.vendas.ultimas.length === 0 ? (
                <div className="mx-empty">Nenhuma venda confirmada no período.</div>
              ) : (
                <table className="mx-table">
                  <thead>
                    <tr>
                      <th>Cliente</th>
                      <th>Produto</th>
                      <th>Pagamento</th>
                      <th>Data</th>
                      <th className="mx-num">Valor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.vendas.ultimas.map((venda) => (
                      <tr key={venda.id}>
                        <td>{venda.cliente || "Cliente"}</td>
                        <td>{venda.produto || "Assinatura JFV"}</td>
                        <td>{venda.pagamento || "—"}</td>
                        <td>{venda.data ? formatDay(venda.data.slice(0, 10)) : "—"}</td>
                        <td className="mx-num">{formatBRL(venda.valor)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>

            <section className="mx-card">
              <h2>Por dia</h2>
              <p className="mx-desc">Visitas, checkouts e leads por dia.</p>
              {report.days.length === 0 ? (
                <div className="mx-empty">Sem eventos no período.</div>
              ) : (
                <table className="mx-table">
                  <thead>
                    <tr>
                      <th>Dia</th>
                      <th className="mx-num">Visitas</th>
                      <th className="mx-num">Checkout</th>
                      <th className="mx-num">Vendas</th>
                      <th className="mx-num">Leads</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...report.days].reverse().map((line) => {
                      const vendaDia = report.vendas?.porDia.find(
                        (v) => v.day === line.day
                      );
                      return (
                        <tr key={line.day}>
                          <td>{formatDay(line.day)}</td>
                          <td className="mx-num">{line.visits}</td>
                          <td className="mx-num">{line.checkouts}</td>
                          <td className="mx-num">
                            {vendaDia ? vendaDia.vendas : 0}
                          </td>
                          <td className="mx-num">{line.leads}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
              <div className="mx-updated">
                Atualizado em {formatDateTime(report.updatedAt)}
                {loading ? " · atualizando..." : ""}
              </div>
            </section>
          </>
        ) : (
          <div className="mx-empty">Carregando métricas...</div>
        )}
      </div>
    </main>
  );
}
