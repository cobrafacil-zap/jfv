import type { Metadata } from "next";
import { getLandingContent } from "@/lib/landing-content";
import { Navbar } from "@/components/landing/Navbar";
import { ProdutosShowcase } from "@/components/landing/ProdutosShowcase";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Oportunidades JFV | Método Priscila Sinópolis",
  description:
    "Conheça as oportunidades e programas do Método JFV. Encontre o caminho certo para vender mais com estrutura e método.",
  keywords: [
    "oportunidades jfv",
    "programas jfv",
    "priscila sinonpolis",
    "vender mais",
    "metodo jfv",
  ],
  openGraph: {
    title: "Oportunidades JFV | Método Priscila Sinópolis",
    description:
      "Conheça as oportunidades e programas do Método JFV. Encontre o caminho certo para vender mais com estrutura e método.",
    type: "website",
    locale: "pt_BR",
  },
};

export default async function OportunidadesPage() {
  const c = await getLandingContent();

  return (
    <main className="ps-landing">
      <Navbar content={c.nav} />

      {/* Seção Hero — estilo YouTube reference adaptado */}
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
            Transformei anos de experiência comercial em um método simples para quem precisa vender mais — produtos, serviços ou empresas inteiras.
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
              href="https://pay.kiwify.com.br/3X8I06c"
            >
              CONHEÇA OS PROGRAMAS
            </a>
            <a
              style={{
                padding: "13px 22px",
                fontSize: "0.76rem",
                fontWeight: "600",
                background: "transparent",
                color: "rgb(248 244 236)",
                border: "1px solid rgba(248, 244, 236, 0.4)",
                borderRadius: "999px",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                textDecoration: "none",
              }}
              target="_blank"
              rel="noopener noreferrer"
            >
              FALAR NO WHATSAPP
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

      {/* Seção Produtos Principais */}
      <section className="ps-produtos" style={{
        padding: "clamp(60px, 10vw, 120px) 24px",
        background: "var(--bg-primary)",
      }}>
        <div className="ps-produtos-inner" style={{ maxWidth: 880, margin: "0 auto" }}>
          <header className="ps-sh ps-sh--center fade-up" style={{ marginBottom: "40px" }}>
            <div style={{
              fontFamily: "var(--font-label)",
              fontSize: "0.66rem",
              fontWeight: "700",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "16px",
              display: "block",
            }}>
              PROGRAMAS
            </div>
            <h2 className="ps-sh-title" style={{ fontSize: "clamp(1.4rem, 2vw, 1.7rem)", color: "var(--text-primary)" }}>
              Os programas do Método JFV
            </h2>
            <p className="ps-sh-sub" style={{ fontSize: "1.02rem", color: "rgba(248, 244, 236, 0.72)", maxWidth: "600px", margin: "0 auto" }}>
              Quatro caminhos diferentes para o mesmo objetivo: tirar vendas do improviso e transformar em processo.
            </p>
          </header>

          <div className="ps-produtos-list" style={{ gap: "24px" }}>
            {/* Cards dos produtos - usando dados do landing content */}
            {[
              {
                id: "jfv-assinatura",
                title: "Jeito Fácil de Vender",
                desc: "Comunidade e conteúdo semanal para quem quer vender todos os dias com método, sem improvisar.",
                idealFor: "Para quem está começando e quer construir base.",
                price: "R$ 19,90",
                priceSuffix: "/mês",
                buttonLabel: "Assinar agora",
                href: "https://pay.kiwify.com.br/3X8I06c",
                category: "assinatura",
              },
              {
                id: "zero-10k",
                title: "Do Zero aos 10k",
                desc: "Programa individual para estruturar um negócio do zero e alcançar os primeiros R$ 10 mil por mês.",
                idealFor: "Para quem quer acompanhamento próximo.",
                price: "R$ 10k",
                priceSuffix: "/meta mensal",
                buttonLabel: "Aplicar para a mentoria",
                href: "https://forms.gle/rEyppDKmzZypoSd76",
                category: "mentoria",
              },
              {
                id: "mentoria-individual",
                title: "Mentoria Individual",
                desc: "Acompanhamento 1:1 com a Priscila para construir uma estratégia comercial sob medida.",
                idealFor: "Para quem quer acompanhamento próximo e personalizado.",
                price: "Sob consulta",
                buttonLabel: "Quero aplicar",
                href: "https://forms.gle/rEyppDKmzZypoSd76",
                category: "mentoria",
              },
            ].map((card) => (
              <div
                key={card.id}
                style={{
                  background: "rgba(24 19 14, 0.78)",
                  backdropFilter: "blur(6px)",
                  border: "1px solid rgba(248, 244, 236, 0.08)",
                  borderRadius: "20px",
                  padding: "32px 24px",
                  transition: "transform 0.3s ease",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ marginBottom: "20px" }}>
                  <span style={{
                    fontFamily: "var(--font-label)",
                    fontSize: "0.7rem",
                    fontWeight: "700",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    marginBottom: "8px",
                    display: "block",
                  }}>
                    {card.category}
                  </span>
                  <h3 style={{ fontFamily: "var(--font-display)", fontWeight: "800", fontSize: "1.4rem", color: "var(--text-primary)", margin: "0 0 8px", letterSpacing: "-0.018em" }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: "0.96rem", lineHeight: "1.7", color: "rgba(248, 244, 236, 0.74)", margin: "0 0 16px" }}>
                    {card.desc}
                  </p>
                </div>

                <div style={{ marginTop: "auto" }}>
                  <span style={{ fontSize: "0.78rem", fontWeight: "600" }}>
                    {card.price || "Sob consulta"}
                  </span>
                  <a
                    style={{
                      marginTop: "12px",
                      width: "100%",
                      padding: "12px",
                      fontSize: "0.78rem",
                      fontWeight: "600",
                      textAlign: "center",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      background: "var(--accent)",
                      color: "var(--accent-contrast)",
                      borderRadius: "8px",
                      textDecoration: "none",
                    }}
                    href={card.href}
                  >
                    {card.buttonLabel}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer content={c.footer} />
      <WhatsAppFloat />
    </main>
  );
}