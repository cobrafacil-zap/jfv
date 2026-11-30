import type { Metadata } from "next";
import { getLandingContent } from "@/lib/landing-content";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Jeito Fácil de Vender | LP de Vendas",
  description:
    "LP focada na assinatura JFV R$19,90/mês. Converta mais com copy persuasiva e CTAs estratégicos.",
  keywords: ["jfv", "assinatura", "R$ 19,90", "metodo jfv", "vender mais"],
  openGraph: {
    title: "Jeito Fácil de Vender | LP de Vendas",
    description: "LP focada na assinatura JFV R$19,90/mês. Converta mais com copy persuasiva e CTAs estratégicos.",
    url: "https://jfv.smdigtal.com/lp",
    siteName: "Priscila Sinópolis · Método JFV",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function LpPage() {
  const c = await getLandingContent();

  return (
    <main className="ps-landing">
      <Navbar content={c.nav} />

      {/* Header with strong sales focus */}
      <section className="ps-apresentacao" style={{
        background: "var(--bg-primary)",
        padding: "clamp(80px, 16vh, 160px) 24px clamp(40px, 10vw, 100px)",
        minHeight: "auto",
        position: "relative",
      }}>
        <div style={{
          maxWidth: 760,
          margin: "0 auto",
          textAlign: "center",
          color: "var(--text-primary)",
        }}>
          <div style={{
            marginBottom: "16px",
            borderBottom: "1px solid rgba(248, 244, 236, 0.12)",
            paddingBottom: "16px",
          }}>
            <span style={{
              fontFamily: "var(--font-label)",
              fontSize: "0.62rem",
              fontWeight: "700",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              display: "inline-block",
            }}>
              MÉTODO JFV
            </span>
          </div>

          <h1 style={{
            fontFamily: "var(--font-display)",
            fontWeight: "700",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            lineHeight: "1.15",
            color: "var(--text-primary)",
            margin: "24px 0 20px",
            letterSpacing: "-0.02em",
          }}>
            Jeito Fácil de Vender
          </h1>

          <p style={{
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            lineHeight: "1.5",
            color: "rgba(248, 244, 236, 0.74)",
            margin: "0 0 36px",
            maxWidth: "540px",
            marginLeft: "auto",
            marginRight: "auto",
          }}>
            A assinatura que ensina você a vender todos os dias com método estruturado. R$19,90/mês e comece hoje mesmo.
          </p>

          {/* Triple CTA section - foco em conversão */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            alignItems: "center",
            marginBottom: "32px",
          }}>
            <a
              style={{
                display: "inline-block",
                padding: "18px 40px",
                fontSize: "1.05rem",
                fontWeight: "700",
                background: "var(--accent)",
                color: "var(--accent-contrast)",
                borderRadius: "999px",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                textDecoration: "none",
              }}
              target="_blank"
              rel="noopener noreferrer"
            >
              🟥 Assinar por R$19,90/mês
              <span aria-hidden>→</span>
            </a>
            <a
              style={{
                display: "inline-block",
                padding: "18px 40px",
                fontSize: "1.05rem",
                fontWeight: "600",
                background: "transparent",
                color: "var(--accent)",
                border: "2px solid var(--accent)",
                borderRadius: "999px",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                textDecoration: "none",
              }}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver mais detalhes
            </a>
            <a
              style={{
                display: "inline-block",
                padding: "18px 40px",
                fontSize: "1.05rem",
                fontWeight: "600",
                background: "transparent",
                color: "var(--accent-contrast)",
                border: "2px solid var(--accent-contrast)",
                borderRadius: "999px",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                textDecoration: "none",
              }}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp
            </a>
          </div>

          {/* Social proof */}
          <div style={{
            background: "rgba(24, 19, 14, 0.78)",
            borderRadius: "16px",
            border: "1px solid rgba(248, 244, 236, 0.1)",
            padding: "24px",
            marginTop: "24px",
          }}>
            <p style={{ fontSize: "0.66rem", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(248, 244, 236, 0.58)", marginBottom: "12px" }}>Por que escolher?</p>
            <div style={{ display: "grid", gap: "8px" }}>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: "700", fontSize: "1rem", color: "var(--text-primary)", letterSpacing: "-0.01em" }}>+7 anos de método</p>
              <p style={{ fontSize: "0.58rem", color: "rgba(248, 244, 236, 0.5)" }}>+500 alunos</p>
              <p style={{ fontSize: "0.58rem", color: "rgba(248, 244, 236, 0.5)" }}>100% online</p>
            </div>
          </div>
        </div>
      </section>

      {/* Outros produtos section - mencionando mas focando no R$19,90 */}
      <section style={{
        padding: "clamp(40px, 15vw, 100px) 24px",
        background: "var(--bg-primary)",
      }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontWeight: "700",
            fontSize: "clamp(1.5rem, 3vw, 1.8rem)",
            color: "var(--text-primary)",
            marginBottom: "24px",
            textAlign: "center",
          }}>
            Outros programas disponíveis
          </h2>
          <p style={{
            fontSize: "0.9rem",
            lineHeight: "1.7",
            color: "rgba(248, 244, 236, 0.6)",
            marginBottom "20px",
            textAlign: "center",
          }}>
            Além da assinatura R$19,90/mês, temos outras opções de acompanhamento:
          </p>
          <div style={{ display: "grid", gap: "16px" }}>
            <div style={{
              padding: "16px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "10px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "0.82rem", fontWeight: "600", color: "var(--accent)", marginBottom: "6px" }}>Do Zero aos 10k</h3>
              <p style={{ fontSize: "0.7rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>
                Programa individual para estruturar seu negócio.
              </p>
              <a
                style={{
                  marginTop: "8px",
                  padding: "6px 12px",
                  fontSize: "0.64rem",
                  fontWeight: "600",
                  background: "var(--accent)",
                  color: "var(--accent-contrast)",
                  borderRadius: "5px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  textDecoration: "none",
                }}
                target="_blank"
                rel="noopener noreferrer"
                href="https://forms.gle/rEyppDKmzZypoSd76">
                Mais info
              </a>
            </div>

            <div style={{
              padding: "16px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "10px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "0.82rem", fontWeight: "600", color: "var(--accent)", marginBottom: "6px" }}>Mentoria Individual</h3>
              <p style={{ fontSize: "0.7rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>
                Acompanhamento 1:1 com Priscila.
              </p>
              <a
                style={{
                  marginTop: "8px",
                  padding: "6px 12px",
                  fontSize: "0.64rem",
                  fontWeight: "600",
                  background: "var(--accent)",
                  color: "var(--accent-contrast)",
                  borderRadius: "5px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  textDecoration: "none",
                }}
                target="_blank"
                rel="noopener noreferrer"
                href="https://forms.gle/rEyppDKmzZypoSd76">
                Mais info
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer content={c.footer} />
      <WhatsAppFloat />
    </main>
  );
}