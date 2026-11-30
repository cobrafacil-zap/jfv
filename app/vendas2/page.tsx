import type { Metadata } from "next";
import { getLandingContent } from "@/lib/landing-content";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Primeira Venda JFV | Vendas com Método",
  description:
    "Como fazer sua primeira venda usando o Método JFV. Passo a passo completo para sua primeira cliente.",
  keywords: ["primeira venda", "jfv", "metodo jfv", "primeira cliente", "vender no whatsapp"],
  openGraph: {
    title: "Primeira Venda JFV | Vendas com Método",
    description: "Como fazer sua primeira venda usando o Método JFV. Passo a passo completo para sua primeira cliente.",
    url: "https://jfv.smdigtal.com/vendas2",
    siteName: "Priscila Sinópolis · Método JFV",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function Vendas2Page() {
  const c = await getLandingContent();

  return (
    <main className="ps-landing">
      <Navbar content={c.nav} />

      {/* Hero section with step-by-step focus */}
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
            Sua Primeira Venda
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
            Passo a passo para conseguir sua primeira cliente usando apenas o celular e o Método JFV. Estrutura comprovada.
          </p>

          {/* Process steps */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            marginBottom: "32px",
          }}>
            <div style={{
              background: "rgba(24, 19, 14, 0.78)",
              borderRadius: "10px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
              padding: "20px",
              marginBottom: "8px",
            }}>
              <p style={{ fontSize: "0.7rem", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "8px" }}>Passo 1</p>
              <p style={{ fontSize: "0.85rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>Aplique o método nas suas abordagens</p>
            </div>
            <div style={{
              background: "rgba(24, 19, 14, 0.78)",
              borderRadius: "10px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
              padding: "20px",
              marginBottom: "8px",
            }}>
              <p style={{ fontSize: "0.7rem", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "8px" }}>Passo 2</p>
              <p style={{ fontSize: "0.85rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>Use os scripts fornecidos</p>
            </div>
            <div style={{
              background: "rgba(24, 19, 14, 0.78)",
              borderRadius: "10px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
              padding: "20px",
            }}>
              <p style={{ fontSize: "0.7rem", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "8px" }}>Passo 3</p>
              <p style={{ fontSize: "0.85rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>Converta em cliente</p>
            </div>
          </div>

          {/* Main CTA */}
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
              🟥 Quero Minha Primeira Venda
              <span aria-hidden>→</span>
            </a>
          </a>
        </div>
      </section>

      {/* Benefits section */}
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
            O que você vai aprender
          </h2>
          <div style={{ display: "grid", gap: "16px" }}>
            <div style={{
              padding: "16px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "10px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "0.9rem", fontWeight: "600", color: "var(--accent)", marginBottom: "6px" }}>Abordagem de Vendas</h3>
              <p style={{ fontSize: "0.75rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>
                Como abordar clientes usando o Método JFV sem ser agressivo.
              </p>
            </div>

            <div style={{
              padding: "16px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "10px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "0.9rem", fontWeight: "600", color: "var(--accent)", marginBottom: "6px" }}>Scripts Prontos</h3>
              <p style={{ fontSize: "0.75rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>
                Modelagens de mensagem no WhatsApp que convertem.
              </p>
            </div>

            <div style={{
              padding: "16px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "10px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "0.9rem", fontWeight: "600", color: "var(--accent)", marginBottom: "6px" }}>Mentalidade</h3>
              <p style={{ fontSize: "0.75rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>
                Como desenvolver a mentalidade de vendedor usando o JFV.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer content={c.footer} />
      <WhatsAppFloat />
    </main>
  );
}