import type { Metadata } from "next";
import { getLandingContent } from "@/lib/landing-content";
import { Navbar } from "@/components/landing/Navbar";
import { Apresentacao } from "@/components/landing/Apresentacao";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Jeito Fácil de Vender | Método JFV",
  description:
    "Assinatura JFV - R$19,90/mês. Comunidade e conteúdo semanal para vender todos os dias.",
  keywords: [
    "jfv",
    "jeito facil de vender",
    "priscila sinonpolis",
    "metodo jfv",
    "assinatura jfv",
    "R$ 19,90",
  ],
  openGraph: {
    title: "Jeito Fácil de Vender | Método JFV",
    description:
      "Assinatura JFV - R$19,90/mês. Comunidade e conteúdo semanal para vender todos os dias.",
    url: "https://jfv.smdigtal.com/",
    siteName: "Priscila Sinópolis · Método JFV",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function Home() {
  const c = await getLandingContent();

  return (
    <main className="ps-landing">
      <Navbar content={c.nav} />

      {/* Seção Hero — foco intenso em conversão para R$19,90 */}
      <section className="ps-apresentacao" style={{
        background: "var(--bg-primary)",
        padding: "clamp(96px, 14vh, 148px) 24px clamp(48px, 7vh, 80px)",
        minHeight: "auto",
        position: "relative",
      }}>
        <div style={{
          maxWidth: 800,
          margin: "0 auto",
          textAlign: "center",
          color: "var(--text-primary)",
        }}>
          <div style={{
            marginBottom: "24px",
            borderBottom: "1px solid rgba(248, 244, 236, 0.12)",
            paddingBottom: "24px",
          }}>
            <span style={{
              fontFamily: "var(--font-label)",
              fontSize: "0.66rem",
              fontWeight: "700",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              display: "inline-block",
            }}>
              MÉTODO JFV • VENDAS SEM COMPLICAÇÃO
            </span>
          </div>

          <h1 style={{
            fontFamily: "var(--font-display)",
            fontWeight: "700",
            fontSize: "clamp(2rem, 4vw, 2.8rem)",
            lineHeight: "1.15",
            color: "var(--text-primary)",
            margin: "24px 0 20px",
            letterSpacing: "-0.02em",
          }}>
            Jeito Fácil de Vender
          </h1>

          <p style={{
            fontSize: "clamp(1.1rem, 1.8vw, 1.3rem)",
            lineHeight: "1.55",
            color: "rgba(248, 244, 236, 0.74)",
            margin: "0 0 40px",
            maxWidth: "600px",
            marginLeft: "auto",
            marginRight: "auto",
          }}>
            Comunidade e conteúdo semanal para quem quer vender todos os dias com método, sem improvisar. Apenas R$19,90/mês. Comece hoje mesmo.
          </p>

          {/* Grande CTA destacada - o foco principal da página */}
          <div style={{
            marginBottom: "40px",
            marginTop: "32px",
          }}>
            <a
              style={{
                display: "inline-block",
                padding: "20px 48px",
                fontSize: "1.1rem",
                fontWeight: "700",
                background: "var(--accent)",
                color: "var(--accent-contrast)",
                borderRadius: "999px",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                textDecoration: "none",
              }}
              target="_blank"
              rel="noopener noreferrer"
            >
              🟥 QUERO ASSINAR POR R$19,90
              <span aria-hidden>→</span>
            </a>
          </div>

          {/* Provas abaixo do CTA principal */}
          <div style={{
            background: "rgba(24, 19, 14, 0.78)",
            borderRadius: "16px",
            border: "1px solid rgba(248, 244, 236, 0.1)",
            padding: "28px",
            marginTop: "32px",
          }}>
            <p style={{ fontSize: "0.7rem", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(248, 244, 236, 0.58)", marginBottom: "16px" }}>Provas</p>
            <div style={{ display: "grid", gap: "8px" }}>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: "700", fontSize: "1.1rem", color: "var(--text-primary)", letterSpacing: "-0.012em" }}>+7 anos em vendas</p>
              <p style={{ fontSize: "0.64rem", color: "rgba(248, 244, 236, 0.58)" }}>+500 clientes atendidos</p>
              <p style={{ fontSize: "0.64rem", color: "rgba(248, 244, 236, 0.58)" }}>Atuação internacional</p>
              <p style={{ fontSize: "0.64rem", color: "rgba(248, 244, 236, 0.58)" }}>Método próprio comprovado</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menção aos outros produtos - mas foco no R$19,90 */}
      <section style={{
        padding: "clamp(40px, 15vw, 100px) 24px",
        background: "var(--bg-primary)",
      }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontWeight: "700",
            fontSize: "clamp(1.5rem, 3vw, 1.8rem)",
            color: "var(--text-primary)",
            marginBottom: "24px",
            textAlign: "center",
          }}>
            Outros programas JFV
          </h2>
          <p style={{
            fontSize: "0.95rem",
            lineHeight: "1.7",
            color: "rgba(248, 244, 236, 0.6)",
            marginBottom: "24px",
            textAlign: "center",
          }}>
            Além da Assinatura R$19,90/mês, temos outras opções para quem quer mais acompanhamento:
          </p>
          <div style={{ display: "grid", gap: "16px", marginBottom: "24px" }}>
            <div style={{
              padding: "16px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "10px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "0.9rem", fontWeight: "600", color: "var(--accent)", marginBottom: "8px" }}>Do Zero aos 10k</h3>
              <p style={{ fontSize: "0.78rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>
                Programa individual para estruturar seu negócio e alcançar os primeiros R$ 10 mil/mês.
              </p>
              <a
                style={{
                  marginTop: "8px",
                  padding: "6px 12px",
                  fontSize: "0.68rem",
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
              <h3 style={{ fontSize: "0.9rem", fontWeight: "600", color: "var(--accent)", marginBottom: "8px" }}>Mentoria Individual</h3>
              <p style={{ fontSize: "0.78rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>
                Acompanhamento 1:1 com Priscila para estratégia comercial personalizada.
              </p>
              <a
                style={{
                  marginTop: "8px",
                  padding: "6px 12px",
                  fontSize: "0.68rem",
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

          {/* CTA final continuando foco no R$19,90 */}
          <div style={{
            maxWidth: "300px",
            margin: "0 auto",
            textAlign: "center",
          }}>
            <a
              style={{
                display: "block",
                padding: "18px 36px",
                fontSize: "1rem",
                fontWeight: "600",
                background: "var(--accent)",
                color: "var(--accent-contrast)",
                borderRadius: "8px",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                textDecoration: "none",
              }}
              target="_blank"
              rel="noopener noreferrer"
            >
              🟥 AGORA MESMO QUERO ASSINAR R$19,90
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      <Footer content={c.footer} />
      <WhatsAppFloat />
    </main>
  );
}