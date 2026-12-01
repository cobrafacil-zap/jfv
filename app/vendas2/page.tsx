import type { Metadata } from "next";
import Link from "next/link";
import { getLandingContent } from "@/lib/landing-content";
import {
  CalculadoraVendas,
  JfiADemo,
  KitFerramentas,
} from "@/components/landing/JfiInterativo";
import { StickyCta } from "@/components/landing/StickyCta";
import {
  CheckCircle2,
  ArrowRight,
  Zap,
  BadgeCheck,
  ShieldCheck,
  BellRing,
  UserPlus,
  Sparkles,
} from "lucide-react";
import "./vendas2.css";

export const metadata: Metadata = {
  title: "Assinatura JFV por R$19,90 | Jeito Fácil de Vender",
  description:
    "Mesmo começando do zero, sua primeira venda pode sair esta semana. Aulas, lives com a Priscila, comunidade, kit de organização e o JFI.A, a IA que te ajuda 24h.",
  keywords: [
    "assinatura jfv",
    "jeito facil de vender",
    "vender mais",
    "metodo jfv",
    "R$ 19,90",
  ],
  openGraph: {
    title: "Assinatura JFV por R$19,90 | Jeito Fácil de Vender",
    description:
      "Aulas, lives, comunidade, kit de organização e o JFI.A para você vender todos os dias. Apenas R$19,90/mês.",
    url: "https://jfv.smdigtal.com/vendas2",
    siteName: "Priscila Sinópolis · Método JFV",
    locale: "pt_BR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const CHECKOUT = "https://pay.kiwify.com.br/5eytqTh";

const numCards = [
  {
    n: "1",
    t: "Método completo, do zero ao avançado",
    d: "Você começa pela mentalidade e vai avançando pelos seis movimentos do JFV, mesmo que nunca tenha vendido nada na vida.",
  },
  {
    n: "2",
    t: "Lives semanais comigo",
    d: "Toda semana eu abro espaço pra você tirar dúvida ao vivo. Nada de teoria longe da realidade, é sempre sobre o que está acontecendo na sua venda.",
  },
  {
    n: "3",
    t: "Kit de ferramentas + JFI.A, a IA 24h",
    d: "CRM, organização de KPIs e gerador de contratos, que vêm de presente pra colocar ordem na operação. E uma inteligência artificial que te dá dica de vendas e de gestão a qualquer hora.",
  },
  {
    n: "4",
    t: "Comunidade de quem está vendendo",
    d: "Você troca ideia todo dia com gente que está aplicando o mesmo método e acelera junto com o grupo.",
  },
];

const prints = [
  {
    name: "Camila Ferreira",
    role: "Consultora autônoma",
    text: "Em três meses meu faturamento dobrou e o trabalho caiu pela metade. O método me mostrou quem abordar e quando insistir.",
    result: "Faturamento 2x em 90 dias",
    photo: "/priscila/depoimentos/d1.jpg",
  },
  {
    name: "Juliana Prado",
    role: "Prestadora de serviços",
    text: "Eu tinha vergonha de vender. Hoje negocio com clareza e sem me sentir invasiva. Fecho mais e durmo melhor.",
    result: "Agenda cheia em 60 dias",
    photo: "/priscila/depoimentos/d4.jpg",
  },
  {
    name: "Bruno Tavares",
    role: "Fundador, empresa B2B",
    text: "Vender virou processo, não improviso. Tenho script, cadência e números. Mudou a cultura comercial inteira.",
    result: "Conversão +40% em 30 dias",
    photo: "/priscila/depoimentos/d3.jpg",
  },
];

const inclui = [
  "Aulas práticas do Método JFV, acesso imediato",
  "Lives semanais com a Priscila Sinópolis",
  "Comunidade ativa pra trocar experiência todo dia",
  "Kit de ferramentas de presente: CRM, organização de KPIs e gerador de contratos",
  "JFI.A, a IA que te dá dica de vendas e gestão 24h",
  "Scripts e modelos de abordagem prontos",
];

export default async function Vendas2Page() {
  const c = await getLandingContent();

  return (
    <main className="v2">
      {/* ============================ HERO ============================ */}
      <section className="v2-hero">
        <div className="v2-wrap">
          <div className="v2-hero-grid">
            <div>
              <span className="v2-kicker">
                <span className="v2-dot" /> Método JFV · Acesso imediato
              </span>

              <h1 className="v2-h1">
                Mesmo começando do absoluto zero, a sua{" "}
                <em>primeira venda</em> pode sair esta semana
              </h1>

              <p className="v2-p">
                Você só precisa de um celular. O resto eu já deixo pronto pra você:{" "}
                <strong>método, scripts, lives, comunidade e o JFI.A</strong>, uma
                IA que te ajuda com vendas e gestão 24h por dia.
              </p>

              <div style={{ marginTop: 32 }}>
                <a className="v2-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
                  Quero assinar por R$19,90
                  <span className="v2-btn-arrow">
                    <ArrowRight />
                  </span>
                </a>
                <p className="v2-btn-note">Apenas R$19,90/mês · Cancele quando quiser</p>
              </div>
            </div>

            {/* Visual com notificações flutuantes */}
            <div className="v2-hero-visual">
              <img
                className="v2-hero-photo"
                src="/priscila/hero.jpg"
                alt="Priscila Sinópolis, Método JFV"
              />
              <div className="v2-toast v2-toast--a">
                <span className="v2-toast-icon">
                  <BadgeCheck />
                </span>
                <div>
                  <p className="v2-toast-title">Venda aprovada no Pix!</p>
                  <p className="v2-toast-sub">Aluna JFV · agora há pouco</p>
                </div>
              </div>
              <div className="v2-toast v2-toast--b">
                <span className="v2-toast-icon">
                  <UserPlus />
                </span>
                <div>
                  <p className="v2-toast-title">Novo cliente fechado</p>
                  <p className="v2-toast-sub">Usando o script do módulo 3</p>
                </div>
              </div>
              <div className="v2-toast v2-toast--c">
                <span className="v2-toast-icon">
                  <BellRing />
                </span>
                <div>
                  <p className="v2-toast-title">Live hoje às 20h</p>
                  <p className="v2-toast-sub">Com a Priscila · só para assinantes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Selos de confiança */}
          <div className="v2-trust" style={{ marginTop: 52 }}>
            <span className="v2-trust-item">
              <Zap /> Acesso imediato
            </span>
            <span className="v2-trust-item">
              <Sparkles /> Apenas R$19,90
            </span>
            <span className="v2-trust-item">
              <ShieldCheck /> Cancele quando quiser
            </span>
          </div>
        </div>
      </section>

      {/* ============================ CARDS NUMERADOS ============================ */}
      <section className="v2-section">
        <div className="v2-wrap">
          <div className="v2-section-head">
            <span className="v2-kicker">
              <span className="v2-dot" /> O que você recebe
            </span>
            <h2 className="v2-h2">
              Tudo pronto pra você <em>sair do zero</em> e vender com método
            </h2>
            <p className="v2-p">
              Nada de curso que empoeira na estante. É conteúdo vivo, aplicado e feito
              pra realidade de quem precisa vender todo dia.
            </p>
          </div>

          <div className="v2-numbers">
            {numCards.map((card) => (
              <div className="v2-num-card" key={card.n}>
                <span className="v2-num">{card.n}</span>
                <h3>{card.t}</h3>
                <p>{card.d}</p>
              </div>
            ))}
          </div>

          <div className="v2-cta-block" style={{ marginTop: 52 }}>
            <a className="v2-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Quero minha assinatura agora
              <span className="v2-btn-arrow">
                <ArrowRight />
              </span>
            </a>
            <p className="v2-btn-note">Acesso imediato após o pagamento</p>
          </div>
        </div>
      </section>

      {/* ============================ CALCULADORA ============================ */}
      <section className="v2-section v2-section--soft">
        <CalculadoraVendas />
      </section>

      {/* ============================ DEPOIMENTOS (prints) ============================ */}
      <section className="v2-section v2-section--soft">
        <div className="v2-wrap">
          <div className="v2-section-head">
            <span className="v2-kicker">
              <span className="v2-dot" /> Prova real
            </span>
            <h2 className="v2-h2">
              Quem aplica o método <em>colhe resultado</em>
            </h2>
          </div>

          <div className="v2-prints">
            {prints.map((p) => (
              <figure className="v2-print" key={p.name}>
                <div className="v2-print-head">
                  <img src={p.photo} alt={p.name} loading="lazy" />
                  <div>
                    <strong>{p.name}</strong>
                    <span>{p.role}</span>
                  </div>
                </div>
                <div className="v2-bubble">{p.text}</div>
                <figcaption className="v2-result">
                  <CheckCircle2 /> {p.result}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="v2-cta-block" style={{ marginTop: 52 }}>
            <a className="v2-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Quero esses resultados também
              <span className="v2-btn-arrow">
                <ArrowRight />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ============================ JFI.A ============================ */}
      <section className="v2-section">
        <JfiADemo />
      </section>

      {/* ============================ KIT DE FERRAMENTAS ============================ */}
      <section className="v2-section">
        <KitFerramentas />
      </section>

      {/* ============================ ÁREA DE MEMBROS ============================ */}
      <section className="v2-section">
        <div className="v2-wrap">
          <div className="v2-inside">
            <img
              className="v2-inside-photo"
              src="/priscila/jfv-assinatura.jpg"
              alt="Área de membros JFV"
              loading="lazy"
            />
            <div>
              <span className="v2-kicker">
                <span className="v2-dot" /> Dentro da assinatura
              </span>
              <h2 className="v2-h2">
                Um plano de vendas <em>na palma da sua mão</em>
              </h2>
              <p className="v2-p">
                Você acessa pelo celular onde estiver. Tudo organizado pra você não
                se perder e começar a aplicar já na primeira aula.
              </p>
              <ul className="v2-checklist">
                {inclui.map((item) => (
                  <li key={item}>
                    <CheckCircle2 />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="v2-cta-block" style={{ marginTop: 56 }}>
            <a className="v2-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Assinar o JFV por R$19,90/mês
              <span className="v2-btn-arrow">
                <ArrowRight />
              </span>
            </a>
            <p className="v2-btn-note">Compra segura via Kiwify</p>
          </div>
        </div>
      </section>

      {/* ============================ GARANTIA / RISCO ============================ */}
      <section className="v2-guarantee">
        <div className="v2-wrap">
          <span className="v2-guarantee-badge">
            <ShieldCheck /> Sem risco para você
          </span>
          <h2>
            <em>O risco é todo meu.</em>
            Você entra, aplica o método e, se não for pra você, cancele quando quiser.
          </h2>
          <p className="v2-p" style={{ maxWidth: 620, margin: "0 auto 36px" }}>
            A assinatura é mensal e sem fidelidade: nenhum contrato longo, nenhuma
            multa. Se você sentir que o JFV não é pra você, é só cancelar. Simples
            assim.
          </p>
          <a className="v2-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
            Quero começar sem risco
            <span className="v2-btn-arrow">
              <ArrowRight />
            </span>
          </a>
          <p className="v2-btn-note">R$19,90/mês · Cancele quando quiser</p>
        </div>
      </section>

      {/* ============================ SOBRE A PRISCILA ============================ */}
      <section className="v2-section">
        <div className="v2-wrap">
          <div className="v2-about">
            <img
              className="v2-about-photo"
              src="/priscila/sobre-main.jpg"
              alt="Priscila Sinópolis"
              loading="lazy"
            />
            <div>
              <span className="v2-kicker">
                <span className="v2-dot" /> Quem ensina
              </span>
              <h2 className="v2-h2">
                Priscila Sinópolis: <em>+7 anos</em> vivendo de vendas
              </h2>
              <p className="v2-p">
                Eu comecei vendendo bolo, montei uma agência e já ajudei mais de 500
                clientes a vender melhor, inclusive fora do Brasil. Nada disso veio
                de teoria, veio da prática e de errar muito antes de acertar.
              </p>
              <p className="v2-p" style={{ marginTop: 14 }}>
                O JFV é o processo que eu uso e que eu ensino todo dia dentro da
                assinatura. Se eu uso, eu posso te ensinar.
              </p>
              <div className="v2-about-stats">
                <div className="v2-about-stat">
                  <strong>+7 anos</strong>
                  <span>em vendas</span>
                </div>
                <div className="v2-about-stat">
                  <strong>+500</strong>
                  <span>clientes atendidos</span>
                </div>
                <div className="v2-about-stat">
                  <strong>BR +</strong>
                  <span>atuação internacional</span>
                </div>
                <div className="v2-about-stat">
                  <strong>JFV</strong>
                  <span>método próprio</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ CTA FINAL ============================ */}
      <section className="v2-guarantee" style={{ paddingBottom: 120 }}>
        <div className="v2-wrap">
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>
            <em>Comece hoje.</em>
            Daqui a 30 dias, você agradece a si mesmo.
          </h2>
          <p className="v2-p" style={{ maxWidth: 560, margin: "0 auto 36px" }}>
            Tudo o que você precisa pra vender com método está dentro da Assinatura
            JFV, por menos de R$0,70 por dia.
          </p>
          <a className="v2-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
            Assinar agora por R$19,90
            <span className="v2-btn-arrow">
              <ArrowRight />
            </span>
          </a>
          <p className="v2-btn-note">Acesso imediato · Cancele quando quiser</p>

          <p className="v2-p" style={{ marginTop: 44, fontSize: "0.95rem" }}>
            Quer acompanhamento próximo? Conheça o{" "}
            <Link href="/aplicacao" style={{ color: "#e88e58" }}>
              Do Zero aos 10k
            </Link>{" "}
            ou a{" "}
            <Link href="/aceleracao" style={{ color: "#e88e58" }}>
              Aceleração Comercial
            </Link>
            .
          </p>
        </div>
      </section>

      <footer className="v2-footer">
        <div className="v2-wrap">
          <p>
            <strong>{c.footer.brand}</strong> · {c.footer.method}
          </p>
          <p>{c.footer.copyright}</p>
          <p style={{ fontSize: "0.75rem", maxWidth: 640, margin: "12px auto 0" }}>
            Este produto não garante resultados. Os depoimentos refletem experiências
            individuais e seus resultados dependem de dedicação, constância e
            aplicação do método.
          </p>
        </div>
      </footer>

      {/* Barra fixa mobile */}
      <StickyCta>
        <div className="v2-sticky">
          <a className="v2-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
            Assinar por R$19,90
            <span className="v2-btn-arrow">
              <ArrowRight />
            </span>
          </a>
        </div>
      </StickyCta>
    </main>
  );
}
