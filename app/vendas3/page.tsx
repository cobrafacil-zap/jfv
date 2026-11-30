import type { Metadata } from "next";
import { getLandingContent } from "@/lib/landing-content";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";

export const metadata: Metadata = {
  title: "JFV Estrutura de Vendas | Método Completo",
  description:
    "Estrutura completa de vendas do Método JFV. Como vender mais todos os dias com sistema e metodologia comprovada.",
  keywords: ["jfv", "estrutura de vendas", "metodo jfv", "vender todos os dias", "metodologia"],
  openGraph: {
    title: "JFV Estrutura de Vendas | Método Completo",
    description: "Estrutura completa de vendas do Método JFV. Como vender mais todos os dias com sistema e metodologia comprovada.",
    url: "https://jfv.smdigtal.com/vendas3",
    siteName: "Priscila Sinópolis · Método JFV",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function Vendas3Page() {
  const c = await getLandingContent();

  return (
    <main className="ps-landing">
      <Navbar content={c.nav} />

      {/* Full sales structure hero */}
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
              JFV
            </span>
          </div>

          <h1 style={{
            fontFamily: "var(--font-display)",
            fontWeight: "700",
            fontSize: "clamp(2rem, 5vw, 3.2rem)",
            lineHeight: "1.15",
            color: "var(--text-primary)",
            margin: "24px 0 20px",
            letterSpacing: "-0.02em",
          }}>
            Vender Mais com Sistema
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
            Sistema completo para vender todos os dias. Do prospect inicial ao fechamento. Método JFV comprovado com +500 clientes.
          </p>

          {/* Sales methodology overview */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginBottom: "32px",
          }}>
            <a
              style={{
                display: "inline-block",
                padding: "18px 40px",
                fontSize: "1.05rem",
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
            >
              🟥 Assinar JFV - R$19,90/mês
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
              Conhecer Metodologia
            </a>
          </div>

          {/* Key pillars */}
          <div style={{
            background: "rgba(24, 19, 14, 0.78)",
            borderRadius: "16px",
            border: "1px solid rgba(248, 244, 236, 0.1)",
            padding: "24px",
            marginTop: "24px",
          }}>
            <p style={{ fontSize: "0.66rem", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(248, 244, 236, 0.58)", marginBottom: "12px" }}>Pilares do Sistema</p>
            <div style={{ display: "grid", gap: "8px" }}>
              <p style={{ fontSize: "0.55rem", color: "rgba(248, 244, 236, 0.5)" }}>Prospecção ativa</p>
              <p style={{ fontSize: "0.55rem", color: "rgba(248, 244, 236, 0.5)" }}>Conversão sistemática</p>
              <p style={{ fontSize: "0.55rem", color: "rgba(248, 244, 236, 0.5)" }}>Retenção de cliente</p>
              <p style={{ fontSize: "0.55rem", color: "rgba(248, 244, 236, 0.5)" }}>Análise de dados</p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete methodology section */}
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
            Metodologia JFV Completa
          </h2>
          <p style={{
            fontSize: "0.9rem",
            lineHeight: "1.7",
            color: "rgba(248, 244, 236, 0.6)",
            marginBottom "20px",
            textAlign: "center",
          }}>
            O Método JFV foi desenvolvido ao longo de 7+ anos e +500 clientes atendidos. Nossa estrutura comprovada funciona para qualquer segmento.
          </p>
          <div style={{ display: "grid", gap: "16px" }}>
            <div style={{
              padding: "16px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "10px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--accent)", marginBottom: "6px" }}>7 Etapas Fundamentais</h3>
              <p style={{ fontSize: "0.7rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>
                Do prospect ao cliente fiel, cada etapa é essencial.
              </p>
            </div>

            <div style={{
              padding: "16px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "10px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--accent)", marginBottom: "6px" }}>Suporte Contínuo</h3>
              <p style={{ fontSize: "0.7rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>
                Acompanhamento e atualização constante do método.
              </p>
            </div>

            <div style={{
              padding: "16px",
              background: "rgba(24 19 14, 0.78)",
              borderRadius: "10px",
              border: "1px solid rgba(248, 244, 236, 0.1)",
            }}>
              <h3 style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--accent)", marginBottom: "6px" }}>Comunidade Ativa</h3>
              <p style={{ fontSize: "0.7rem", lineHeight: "1.5", color: "rgba(248, 244, 236, 0.7)" }}>
                Rede de empreendedores vendendo todos os dias.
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