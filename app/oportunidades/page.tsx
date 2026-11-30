import type { Metadata } from "next";
import { getLandingContent } from "@/lib/landing-content";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Oportunidades JFV | Método Priscila Sinópolis",
  description:
    "Conheça as oportunidades e programas do Método JFV. Encontre o caminho certo para vender mais com estrutura e método. Produto principal: Jeito Fácil de Vender - R$19,90/mês.",
  keywords: [
    "oportunidades jfv",
    "programas jfv",
    "priscila sinonpolis",
    "vender mais",
    "metodo jfv",
    "assinatura jfv",
  ],
  openGraph: {
    title: "Oportunidades JFV | Método Priscila Sinópolis",
    description:
      "Conheça as oportunidades e programas do Método JFV. Encontre o caminho certo para vender mais com estrutura e método. Produto principal: Jeito Fácil de Vender - R$19,90/mês.",
    type: "website",
    locale: "pt_BR",
  },
};

export default async function OportunidadesPage() {
  const c = await getLandingContent();

  return (
    <main className="ps-landing">
      <Navbar content={c.nav} />

      {/* Seção Hero — foco em conversão para R$19,90 */}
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
            Vender não precisa ser complicado.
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
            Transformei anos de experiência comercial em um método simples para quem precisa vender mais — produtos, serviços ou empresas inteiras. O produto principal é a Assinatura JFV por apenas R$19,90/mês.
          </p>

          {/* Múltiplos CTAs de conversão */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: "32px",
          }}>
            <a
              style={{
                padding: "15px 32px",
                fontSize: "0.86rem",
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
              href="https://pay.kiwify.com.br/5eytqTh">
                🟥 Assinar JFV por R$19,90/mês
              <span aria-hidden>→</span>
            </a>
            <a
              style={{
                padding: "15px 32px",
                fontSize: "0.86rem",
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
              Conheça todos os programas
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

      {/* Seção chamada para ação destacada */}
      <section style={{
        padding: "clamp(40px, 15vw, 100px) 24px",
        background: "var(--accent)",
        textAlign: "center",
        color: "var(--accent-contrast)",
      }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontWeight: "800",
            fontSize: "clamp(1.8rem, 4vw, 2.2rem)",
            marginBottom: "16px",
          }}>
            Comece a vender hoje mesmo
          </h2>
          <p style={{ fontSize: "1.1rem", opacity: 0.9, marginBottom: "32px" }}>
            A Assinatura JFV custa apenas R$19,90/mês e inclui acesso total à comunidade, aulas semanais e conteúdo para vender todos os dias.
          </p>
          <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              style={{
                padding: "14px 28px",
                fontSize: "0.82rem",
                fontWeight: "600",
                background: "var(--accent-contrast)",
                color: "var(--accent)",
                borderRadius: "999px",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                textDecoration: "none",
              }}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ir para Kiwify
            </a>
            <a
              style={{
                padding: "14px 28px",
                fontSize: "0.82rem",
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
              Mais informações
            </a>
          </div>
        </div>
      </section>

      <Footer content={c.footer} />
      <WhatsAppFloat />
    </main>
  );
}