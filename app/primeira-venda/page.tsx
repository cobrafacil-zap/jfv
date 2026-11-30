import type { Metadata } from "next";
import { getLandingContent } from "@/lib/landing-content";
import { Navbar } from "@/components/landing/Navbar";
import { Apresentacao } from "@/components/landing/Apresentacao";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Primeira Venda | Método JFV",
  description:
    "Sua primeira venda usando o Método JFV. Passo a passo para sua primeira cliente usando o celular.",
  keywords: [
    "primeira venda",
    "jfv",
    "priscila sinonpolis",
    "metodo jfv",
    "vender primeiro cliente",
  ],
  openGraph: {
    title: "Primeira Venda | Método JFV",
    description:
      "Sua primeira venda usando o Método JFV. Passo a passo para sua primeira cliente usando o celular.",
    url: "https://jfv.smdigtal.com/primeira-venda",
    siteName: "Priscila Sinópolis · Método JFV",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function PrimeiraVendaPage() {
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
            Sua Primeira Venda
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
            Passo a passo para conseguir sua primeira cliente usando apenas o celular e o Método JFV. Não precisa de estrutura complexa.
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
              href="https://pay.kiwify.com.br/5eytqTh">
              Quero Fazer Minha Primeira Venda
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
              <p style={{ fontSize: "0.7rem", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(248, 244, 236, 0.58)" }}>Passo a Passo</p>
              <ul style={{ fontSize: "0.9rem", lineHeight: "1.8", color: "rgba(248, 244, 236, 0.74)", margin: "16px 0 0 0" }}>
                <li style={{ marginBottom: "8px" }}>
                  <strong>1. </strong>Aplique o método nas suas abordagens
                </li>
                <li style={{ marginBottom: "8px" }}>
                  <strong>2. </strong>Use scripts de conversa fornecidos
                </li>
                <li style={{ marginBottom: "8px" }}>
                  <strong>3. </strong>Converta seu primeiro contato em cliente
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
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
            O que você vai aprender
          </h2>

          <div style={{ display: "grid", gap: "24px", marginBottom: "32px" }}>
            <div style={{
              padding: "24px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "16px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--text-primary)", marginBottom: "12px" }}>Mentalidade de Vendas</h3>
              <p style={{ fontSize: "0.96rem", lineHeight: "1.7", color: "rgba(248, 244, 236, 0.74)" }}>
                Como superar o medo de vender e ter confiança na abordagem.
              </p>
            </div>

            <div style={{
              padding: "24px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "16px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--text-primary)", marginBottom: "12px" }}>Scripts Prontos</h3>
              <p style={{ fontSize: "0.96rem", lineHeight: "1.7", color: "rgba(248, 244, 236, 0.74)" }}
                >
                Modelos de mensagem e conversa que funcionam no WhatsApp e e-mail.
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
            href="https://pay.kiwify.com.br/5eytqTh">
            Acessar Treinamento
          </a>
        </div>
      </section>

      <Footer content={c.footer} />
      <WhatsAppFloat />
    </main>
  );
}