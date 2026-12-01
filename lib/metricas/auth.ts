import { createHash, createHmac, randomBytes, timingSafeEqual } from "crypto";

/**
 * Acesso da página /metricas: senha única e sessão em cookie assinado.
 * Tudo autocontido, sem depender de variáveis de ambiente.
 */

export const METRICAS_COOKIE = "jfv_metricas_session";
export const METRICAS_SESSION_TTL = 12 * 60 * 60; // 12 horas

const SESSION_SECRET = "jfv-metricas-session-2026-nao-expor";

// SHA-256 da senha de acesso. A senha em si não fica no repositório.
const PASSWORD_SHA256 =
  "13025b4dcf51b4d9e73fedd6b07f47b4ea40f901679dd4ba2f9952a4c9e4bab2";

function digest(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

export function verifyMetricasPassword(password: string): boolean {
  const actual = digest(password);
  const expected = Buffer.from(PASSWORD_SHA256, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function createMetricasSession(): string {
  const expiresAt = Math.floor(Date.now() / 1000) + METRICAS_SESSION_TTL;
  const nonce = randomBytes(12).toString("hex");
  const payload = `${expiresAt}.${nonce}`;
  const signature = createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("hex");
  return `${payload}.${signature}`;
}

export function verifyMetricasSession(token: string | undefined): boolean {
  if (!token) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [expiresAt, nonce, signature] = parts;
  const payload = `${expiresAt}.${nonce}`;
  const expected = createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("hex");

  const actualBuf = Buffer.from(signature, "hex");
  const expectedBuf = Buffer.from(expected, "hex");
  if (
    actualBuf.length !== expectedBuf.length ||
    !timingSafeEqual(actualBuf, expectedBuf)
  ) {
    return false;
  }

  return Number(expiresAt) * 1000 > Date.now();
}

export function metricasCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: METRICAS_SESSION_TTL,
  };
}
