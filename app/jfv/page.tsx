import type { Metadata } from "next";
import { getLandingContent } from "@/lib/landing-content";
import { Navbar } from "@/components/landing/Navbar";
import { Apresentacao } from "@/components/landing/Apresentacao";
import { ProdutosShowcase } from "@/components/landing/ProdutosShowcase";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Jeito Fácil de Vender | Método JFV",
  description:
    "O método completo para quem quer vender todos os dias com sistema, sem improvisar. Comunidade, conteúdo semanal e suporte para construir sua base de vendas.",
  keywords: [
    "jfv",
    "jeito facil de vender",
    "priscila sinonpolis",
    "metodo jfv",
    "vendas",
    "mentoria",
  ],
  openGraph: {
    title: "Jeito Fácil de Vender | Método JFV",
    description:
      "O método completo para quem quer vender todos os dias com sistema, sem improvisar. Comunidade, conteúdo semanal e suporte para construir sua base de vendas.",
    url: "https://jfv.smdigtal.com/jfv",
    siteName: "Priscila Sinópolis · Método JFV",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function JFVPage() {
  const c = await getLandingContent();

  return (
    <main className="ps-landing">
      <Navbar content={c.nav} />

      {/* Seção Hero */}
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
            fontSize: "clamp(1.7rem, 3.4vw, 2.6rem)",
            lineHeight: "1.14",
            color: "var(--text-primary)",
            margin: "24px 0 16px",
            letterSpacing: "-0.02em",
          }}>
            Jeito Fácil de Vender
          </h1>

          <p style={{
            fontSize: "clamp(1rem, 1.5vw, 1.18rem)",
            lineHeight: "1.65",
            color: "rgba(248, 244, 236, 0.74)",
            margin: "0 0 32px",
            maxWidth: "560px",
            marginLeft: "auto",
            marginRight: "auto",
          }}>
            Comunidade e conteúdo semanal para quem quer vender todos os dias com método, sem improvisar. R$ 19,90 por mês.
          </p>

          <div style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "32px",
          }}>
            <a
              style={{
                padding: "13px 22px",
                fontSize: "0.76rem",
                fontWeight: "600",
                background: "var(--accent)",
                color: "var(--accent-contrast)",
                borderRadius: "999px",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                textDecoration: "none",
              }}
              target="_blank"
              rel="noopener noreferrer"
              href="https://pay.kiwify.com.br/3X8I06c">
              CONHEÇA O PROGRAMA
            </a>
          </div>

          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "24px",
            marginTop: "48px",
            padding: "24px",
            background: "rgba(24, 19, 14, 0.42)",
            borderRadius: "16px",
            border: "1px solid rgba(248, 244, 236, 0.1)",
          }}>
            <div style={{ textAlign: "left", flex: "1" }}>
              <p style={{ fontSize: "0.7rem", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(248, 244, 236, 0.58)" }}>Provas</p>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: "700", fontSize: "1.2rem", color: "var(--text-primary)", letterSpacing: "-0.012em" }}>+7 anos em vendas</p>
              <p style={{ fontSize: "0.64rem", color: "rgba(248, 244, 236, 0.58)" }}>+500 clientes atendidos</p>
              <p style={{ fontSize: "0.64rem", color: "rgba(248, 244, 236, 0.58)" }}>Atuação internacional</p>
              <p style={{ fontSize: "0.64rem", color: "rgba(248, 244, 236, 0.58)" }}>Método próprio</p>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section style={{
        padding: "clamp(60px, 10vw, 120px) 24px",
        background: "var(--bg-primary)",
      }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontWeight: "700",
            fontSize: "clamp(1.5rem, 3vw, 1.8rem)",
            color: "var(--text-primary)",
            marginBottom: "32px",
            textAlign: "center",
          }}>
            Por que escolher o Jeito Fácil de Vender?
          </h2>

          <div style={{ display: "grid", gap: "24px", marginBottom: "32px" }}>
            <div style={{
              padding: "24px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "16px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--text-primary)", marginBottom: "12px" }}>Comunidade Ativa</h3>
              <p style={{ fontSize: "0.96rem", lineHeight: "1.7", color: "rgba(248, 244, 236, 0.74)" }}>
                Acesse aulas, lives com a Priscila e conteúdos semanais para aplicar no mesmo dia.
              </p>
            </div>

            <div style={{
              padding: "24px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "16px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--text-primary)", marginBottom: "12px" }}></h3>
              <p style={{ fontSize: "0.96rem", lineHeight: "1.7", color: "rgba(248, 244, 236, 0.74)" }}>
                Acompanhamento próximo para estruturar seu negócio do zero até os primeiros R$ 10k por mês.
              </p>
            </div>
          </div>

          <a
            style={{
              display: "block",
              width: "100%",
              maxWidth: "280px",
              padding: "16px",
              fontSize: "0.92rem",
              fontWeight: "600",
              textAlign: "center",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              background: "var(--accent)",
              color: "var(--accent-contrast)",
              margin: "0 auto",
              marginTop: "32px",
              borderRadius: "8px",
              textDecoration: "none",
            }}
            target="_blank"
            rel="noopener noreferrer"
            href="https://pay.kiwify.com.br/3X8I06c">
            Assinar por R$ 19,90/mês
          </a>
        </div>
      </section>

      <Footer content={c.footer} />
      <WhatsAppFloat />
    </main>
  );
}