import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { fetchEvents } from "@/lib/analytics/store";
import { PeriodError, parsePeriod } from "@/lib/analytics/period";
import { addDays, dayStartISO } from "@/lib/analytics/time";
import type { StoredEvent } from "@/lib/analytics/types";
import { loadVendas, saveCreds } from "@/lib/metricas/kiwify";
import {
  METRICAS_COOKIE,
  createMetricasSession,
  metricasCookieOptions,
  verifyMetricasPassword,
  verifyMetricasSession,
} from "@/lib/metricas/auth";
import {
  checkLoginRateLimit,
  clientIp,
  recordLoginFailure,
  resetLoginRateLimit,
} from "@/lib/painel/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Os cliques no checkout são gravados como click_programa com este id. */
const CHECKOUT_ID = "checkout";

type Line = {
  key: string;
  visits: number;
  visitors: Set<string>;
  sessions: Set<string>;
  checkouts: number;
  whatsapp: number;
  leads: number;
};

function newLine(key: string): Line {
  return {
    key,
    visits: 0,
    visitors: new Set<string>(),
    sessions: new Set<string>(),
    checkouts: 0,
    whatsapp: 0,
    leads: 0,
  };
}

function closeLine(line: Line) {
  return {
    key: line.key,
    visits: line.visits,
    uniqueVisitors: line.visitors.size,
    sessions: line.sessions.size,
    checkouts: line.checkouts,
    whatsapp: line.whatsapp,
    leads: line.leads,
    checkoutRate: line.visits > 0 ? line.checkouts / line.visits : 0,
  };
}

function isCheckout(event: StoredEvent): boolean {
  return event.type === "click_programa" && event.programId === CHECKOUT_ID;
}

function adKey(event: StoredEvent): string {
  return event.utmCampaign || event.utmSource || "Orgânico / direto";
}

function buildReport(events: StoredEvent[]) {
  const byPage = new Map<string, Line>();
  const byAd = new Map<string, Line>();
  const byDay = new Map<
    string,
    { day: string; visits: number; checkouts: number; leads: number }
  >();
  const devices = { mobile: 0, desktop: 0 };
  const totals = newLine("Total");

  const lineOf = (map: Map<string, Line>, key: string) => {
    const current = map.get(key);
    if (current) return current;
    const created = newLine(key);
    map.set(key, created);
    return created;
  };

  for (const event of events) {
    const page = lineOf(byPage, event.page || "(sem página)");
    const ad = lineOf(byAd, adKey(event));
    const day = byDay.get(event.day) ?? {
      day: event.day,
      visits: 0,
      checkouts: 0,
      leads: 0,
    };
    byDay.set(day.day, day);

    const targets: Line[] = [totals, page, ad];

    if (event.type === "pageview") {
      for (const line of targets) {
        line.visits += 1;
        line.visitors.add(event.visitorId);
        if (event.sessionId) line.sessions.add(event.sessionId);
      }
      day.visits += 1;
      devices[event.device === "mobile" ? "mobile" : "desktop"] += 1;
      continue;
    }

    if (isCheckout(event)) {
      for (const line of targets) line.checkouts += 1;
      day.checkouts += 1;
      continue;
    }

    if (event.type === "click_whatsapp") {
      for (const line of targets) line.whatsapp += 1;
      continue;
    }

    if (event.type === "form_submit") {
      for (const line of targets) line.leads += 1;
      day.leads += 1;
    }
  }

  const pages = [...byPage.values()]
    .map(closeLine)
    .sort((a, b) => b.visits - a.visits);
  const ads = [...byAd.values()]
    .map(closeLine)
    .sort((a, b) => b.visits - a.visits);
  const days = [...byDay.values()].sort((a, b) => a.day.localeCompare(b.day));

  return {
    totals: closeLine(totals),
    pages,
    ads,
    days,
    devices,
  };
}

export async function GET(request: Request) {
  const token = cookies().get(METRICAS_COOKIE)?.value;

  if (!verifyMetricasSession(token)) {
    return NextResponse.json(
      { error: "Não autorizado." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const url = new URL(request.url);

  try {
    const period = parsePeriod(url.searchParams);
    const current = await fetchEvents({
      fromISO: dayStartISO(period.from),
      toISO: dayStartISO(addDays(period.to, 1)),
      fromDay: period.from,
      toDayExclusive: addDays(period.to, 1),
    });

    return NextResponse.json(
      {
        ...buildReport(current.events),
        vendas: await loadVendas(period.from, period.to),
        period: { from: period.from, to: period.to, days: period.length },
        storage: current.mode,
        truncated: current.truncated,
        updatedAt: new Date().toISOString(),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    if (error instanceof PeriodError) {
      return NextResponse.json(
        { error: error.message },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    console.error("[metricas] Erro ao carregar métricas:", error);
    return NextResponse.json(
      { error: "Não foi possível carregar as métricas agora." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } }
  );
  response.cookies.set(METRICAS_COOKIE, "", {
    ...metricasCookieOptions(),
    maxAge: 0,
  });
  return response;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  // Cadastro das credenciais da Kiwify: exige sessão válida do /metricas.
  if (body?.kiwify) {
    const token = cookies().get(METRICAS_COOKIE)?.value;
    if (!verifyMetricasSession(token)) {
      return NextResponse.json(
        { error: "Não autorizado." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    const kiwify = body.kiwify as {
      client_id?: unknown;
      client_secret?: unknown;
      account_id?: unknown;
    };

    const client_id = String(kiwify.client_id ?? "").trim();
    const client_secret = String(kiwify.client_secret ?? "").trim();
    const account_id = String(kiwify.account_id ?? "").trim();

    if (!client_id || !client_secret || !account_id) {
      return NextResponse.json(
        { error: "Informe client_id, client_secret e account_id." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const salvo = await saveCreds({ client_id, client_secret, account_id });
    return NextResponse.json(
      { ok: salvo },
      {
        status: salvo ? 200 : 500,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  const ip = clientIp(request);
  const limit = checkLoginRateLimit(ip);

  if (!limit.ok) {
    return NextResponse.json(
      {
        error:
          "Muitas tentativas de acesso. Aguarde alguns minutos antes de tentar novamente.",
      },
      {
        status: 429,
        headers: limit.retryAfter
          ? { "Cache-Control": "no-store", "Retry-After": String(limit.retryAfter) }
          : { "Cache-Control": "no-store" },
      }
    );
  }

  const password = typeof body?.password === "string" ? body.password : "";

  if (!verifyMetricasPassword(password)) {
    recordLoginFailure(ip);
    return NextResponse.json(
      { error: "Senha incorreta." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  resetLoginRateLimit(ip);

  const response = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } }
  );
  response.cookies.set(
    METRICAS_COOKIE,
    createMetricasSession(),
    metricasCookieOptions()
  );
  return response;
}
