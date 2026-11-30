import type { Metadata } from "next";
import Link from "next/link";
import { getLandingContent } from "@/lib/landing-content";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";
import {
  CheckCircle2,
  Zap,
  Users,
  CalendarClock,
  MessageCircle,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  BookOpenCheck,
  Target,
} from "lucide-react";
import "./lp.css";

export const metadata: Metadata = {
  title: "Assinatura JFV — R$19,90/mês | Jeito Fácil de Vender",
  description:
    "Assine o Método JFV por apenas R$19,90/mês: aulas, lives com a Priscila, comunidade ativa e conteúdo semanal para você vender todos os dias. Acesso imediato.",
  keywords: [
    "assinatura jfv",
    "jeito facil de vender",
    "metodo jfv",
    "priscila sinonpolis",
    "R$ 19,90",
    "vender mais",
    "curso de vendas",
  ],
  openGraph: {
    title: "Assinatura JFV — R$19,90/mês | Jeito Fácil de Vender",
    description:
      "Aulas, lives com a Priscila, comunidade ativa e conteúdo semanal para vender todos os dias com método. Apenas R$19,90/mês.",
    url: "https://jfv.smdigtal.com/lp",
    siteName: "Priscila Sinópolis · Método JFV",
    locale: "pt_BR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const CHECKOUT = "https://pay.kiwify.com.br/5eytqTh";

const inclui = [
  "Aulas práticas do Método JFV, do zero ao avançado",
  "Lives semanais com a Priscila Sinópolis",
  "Comunidade ativa para trocar experiências todo dia",
  "Conteúdo novo toda semana para aplicar no dia seguinte",
  "Scripts e modelos de abordagem prontos para usar",
  "Acesso imediato assim que a assinatura for aprovada",
];

const passos = [
  {
    n: "01",
    t: "Assine e acesse na hora",
    d: "O pagamento é aprovado em minutos. Você entra na área de membros e já começa pela primeira aula hoje mesmo.",
  },
  {
    n: "02",
    t: "Aplique o método na sua realidade",
    d: "Aulas curtas e diretas, feitas para quem tem pouco tempo. Você aplica o que aprendeu no mesmo dia — no WhatsApp, no comércio, nos seus clientes.",
  },
  {
    n: "03",
    t: "Venda todo dia, sem improviso",
    d: "Com a rotina e as ferramentas do JFV, vender deixa de ser sorte e vira processo: previsível, simples e repetível.",
  },
];

const depoimentos = [
  {
    phrase: "Eu vendia todo mês, mas não sabia por quê.",
    text: "Depois do JFV, passei a entender quem abordar, como conversar e quando insistir. Em três meses, o faturamento dobrou e o trabalho caiu pela metade.",
    name: "Camila Ferreira",
    role: "Consultora autônoma",
    result: "Faturamento 2x em 90 dias",
    photo: "/priscila/depoimentos/d1.jpg",
  },
  {
    phrase: "Vender virou processo, não improviso.",
    text: "Hoje tenho script, cadência e números. Eu sei o que fazer em cada etapa. Mudou minha relação inteira com vendas.",
    name: "Bruno Tavares",
    role: "Fundador, empresa B2B",
    result: "Conversão +40% em 30 dias",
    photo: "/priscila/depoimentos/d3.jpg",
  },
  {
    phrase: "Eu tinha vergonha de vender.",
    text: "O método me tirou do automático. Hoje eu negocio com clareza e sem me sentir invasiva. Fecho mais e durmo melhor.",
    name: "Juliana Prado",
    role: "Prestadora de serviços",
    result: "Agenda cheia em 60 dias",
    photo: "/priscila/depoimentos/d4.jpg",
  },
];

const faq = [
  {
    q: "Preciso ter experiência com vendas?",
    a: "Não. O Método JFV foi desenhado para funcionar do zero ao avançado. Você começa pela mentalidade e segue pelos seis movimentos, independente do seu ponto de partida.",
  },
  {
    q: "Como funciona a assinatura JFV?",
    a: "Você paga R$ 19,90 por mês e tem acesso a aulas, lives com a Priscila, comunidade ativa e conteúdos semanais para aplicar no mesmo dia. Pode cancelar quando quiser.",
  },
  {
    q: "O método funciona para qualquer segmento?",
    a: "Sim. O método ensina o processo de vendas, não um produto específico. Funciona para serviços, varejo, imóveis, infoprodutos, B2B, consultorias e tecnologia — qualquer mercado onde exista alguém decidindo uma compra.",
  },
  {
    q: "Em quanto tempo consigo aplicar o método?",
    a: "As primeiras mudanças de mentalidade e abordagem aparecem nas primeiras semanas. Resultados consistentes costumam aparecer entre 30 e 90 dias, dependendo da sua dedicação na aplicação.",
  },
  {
    q: "E se eu quiser mais acompanhamento?",
    a: "Além da assinatura, existem dois programas com acompanhamento próximo: o Do Zero aos 10k (mentoria individual) e a Aceleração Comercial (para empresas). Fale com a equipe no WhatsApp.",
  },
];

export default async function LpPage() {
  const c = await getLandingContent();

  return (
    <main className="ps-landing lpj">
      {/* ============================ HERO ============================ */}
      <section
        style={{
          padding: "clamp(88px, 12vh, 140px) 0 clamp(56px, 8vh, 88px)",
          background:
            "radial-gradient(1100px 480px at 50% -8%, rgba(218, 122, 72, 0.14), transparent 62%)",
        }}
      >
        <div className="lpj-wrap lpj-center">
          <span className="lpj-eyebrow">Assinatura JFV · Vendas sem complicação</span>

          <h1 className="lpj-h1" style={{ maxWidth: 820, margin: "20px auto" }}>
            Vender todos os dias <em>sem depender de sorte</em> custa menos que um café por dia
          </h1>

          <p className="lpj-lead">
            Comunidade, aulas, lives e conteúdo semanal para você sair do improviso e vender com
            método — por apenas <strong style={{ color: "#fff" }}>R$19,90/mês</strong>. Acesso
            imediato, cancele quando quiser.
          </p>

          <div style={{ marginTop: 36 }}>
            <a className="lpj-cta" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Quero assinar por R$19,90
            </a>
            <p className="lpj-cta-note">Acesso imediato · Cancele quando quiser</p>
          </div>

          <div className="lpj-seals">
            <span className="lpj-seal">
              <Zap /> Acesso imediato
            </span>
            <span className="lpj-seal">
              <Users /> +500 clientes atendidos
            </span>
            <span className="lpj-seal">
              <TrendingUp /> +7 anos em vendas
            </span>
            <span className="lpj-seal">
              <ShieldCheck /> Cancele quando quiser
            </span>
          </div>
        </div>
      </section>

      {/* ============================ DOR ============================ */}
      <section className="lpj-section">
        <div className="lpj-wrap">
          <div style={{ maxWidth: 720 }}>
            <span className="lpj-eyebrow">Por que isso acontece</span>
            <h2 className="lpj-h2">
              O problema nunca foi falta de esforço. É falta de <em>método</em>.
            </h2>
            <p className="lpj-lead">
              A maioria das pessoas vende no automático: posta quando lembra, responde quando dá e
              torce para o cliente aparecer. Sem processo, cada mês vira uma aposta.
            </p>
          </div>

          <div className="lpj-grid lpj-grid--3" style={{ marginTop: 40 }}>
            <div className="lpj-card">
              <span className="lpj-ico">
                <Target />
              </span>
              <h3>Você não sabe o que dizer</h3>
              <p>
                Sem script e sem estrutura de conversa, a abordagem trava — e o cliente some sem
                dar sinal.
              </p>
            </div>
            <div className="lpj-card">
              <span className="lpj-ico">
                <CalendarClock />
              </span>
              <h3>Você vende só quando precisa</h3>
              <p>
                Sem rotina comercial, a venda acontece por acaso. Quando o mês aperta, já é tarde
                para correr atrás.
              </p>
            </div>
            <div className="lpj-card">
              <span className="lpj-ico">
                <MessageCircle />
              </span>
              <h3>O "não" te desanima</h3>
              <p>
                Sem saber conduzir objeções e follow-up, você desiste no primeiro não — e perde
                vendas que já estavam quentinhas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ SOLUÇÃO + CTA ============================ */}
      <section className="lpj-section">
        <div className="lpj-wrap">
          <div style={{ maxWidth: 720 }}>
            <span className="lpj-eyebrow">A solução</span>
            <h2 className="lpj-h2">
              O Jeito Fácil de Vender: o processo que faltava <em>na sua operação</em>
            </h2>
            <p className="lpj-lead">
              O JFV transforma vendas em algo simples, estratégico e aplicável à realidade de
              qualquer negócio. Você não aprende teoria — aprende o que fazer amanhã de manhã.
            </p>
          </div>

          <ul className="lpj-checks" style={{ marginTop: 36, maxWidth: 680 }}>
            {inclui.map((item) => (
              <li key={item}>
                <CheckCircle2 />
                {item}
              </li>
            ))}
          </ul>

          <div style={{ marginTop: 40, textAlign: "center" }}>
            <a className="lpj-cta" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Sim, quero começar hoje
            </a>
            <p className="lpj-cta-note">R$19,90/mês · Pagamento seguro via Kiwify</p>
          </div>
        </div>
      </section>

      {/* ============================ COMO FUNCIONA ============================ */}
      <section className="lpj-section">
        <div className="lpj-wrap">
          <div className="lpj-center" style={{ maxWidth: 680, margin: "0 auto 44px" }}>
            <span className="lpj-eyebrow" style={{ justifyContent: "center" }}>
              Como funciona
            </span>
            <h2 className="lpj-h2">Três passos. Um processo. Vendas previsíveis.</h2>
          </div>

          <div className="lpj-grid" style={{ gap: 16 }}>
            {passos.map((p) => (
              <div className="lpj-step" key={p.n}>
                <span className="lpj-step-num">{p.n}</span>
                <div>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40, textAlign: "center" }}>
            <a className="lpj-cta" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Assinar o JFV por R$19,90
            </a>
            <p className="lpj-cta-note">Acesso imediato após o pagamento</p>
          </div>
        </div>
      </section>

      {/* ============================ DEPOIMENTOS ============================ */}
      <section className="lpj-section">
        <div className="lpj-wrap">
          <div className="lpj-center" style={{ maxWidth: 680, margin: "0 auto 44px" }}>
            <span className="lpj-eyebrow" style={{ justifyContent: "center" }}>
              Resultados
            </span>
            <h2 className="lpj-h2">
              Resultados que começaram com <em>uma mudança no processo</em>
            </h2>
          </div>

          <div className="lpj-grid lpj-grid--3">
            {depoimentos.map((d) => (
              <figure className="lpj-quote" key={d.name}>
                <span className="lpj-result">{d.result}</span>
                <p className="lpj-phrase">&ldquo;{d.phrase}&rdquo;</p>
                <p className="lpj-text">{d.text}</p>
                <footer>
                  <img src={d.photo} alt={d.name} loading="lazy" />
                  <div>
                    <strong>{d.name}</strong>
                    <span>{d.role}</span>
                  </div>
                </footer>
              </figure>
            ))}
          </div>

          <div style={{ marginTop: 44, textAlign: "center" }}>
            <a className="lpj-cta" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Quero esses resultados também
            </a>
          </div>
        </div>
      </section>

      {/* ============================ QUEM É A PRISCILA ============================ */}
      <section className="lpj-section">
        <div
          className="lpj-wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(260px, 380px) 1fr",
            gap: "clamp(28px, 5vw, 64px)",
            alignItems: "center",
          }}
        >
          <img
            src="/priscila/sobre-main.jpg"
            alt="Priscila Sinópolis"
            loading="lazy"
            style={{
              width: "100%",
              borderRadius: 22,
              objectFit: "cover",
              aspectRatio: "4 / 5",
              border: "1px solid var(--line)",
            }}
          />
          <div>
            <span className="lpj-eyebrow">Quem é</span>
            <h2 className="lpj-h2">
              Priscila Sinópolis — <em>+7 anos</em> transformando vendas em processo
            </h2>
            <p className="lpj-lead" style={{ marginBottom: 16 }}>
              Empresária, mentora e estrategista comercial, com mais de 500 clientes atendidos e
              atuação internacional. Já esteve do outro lado: do vendedor de bolo ao dono de
              agência.
            </p>
            <p className="lpj-lead">
              A missão é simples: ensinar pessoas comuns e empresários a venderem melhor. Foi com
              esse propósito que ela criou o JFV — o Jeito Fácil de Vender.
            </p>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "1.15rem",
                color: "rgb(var(--accent))",
                marginTop: 22,
              }}
            >
              &ldquo;Porque vender não é sorte. É processo.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* ============================ OFERTA ============================ */}
      <section className="lpj-section" id="assinar">
        <div className="lpj-wrap">
          <div className="lpj-offer">
            <span className="lpj-eyebrow" style={{ justifyContent: "center" }}>
              Oferta
            </span>
            <h2 className="lpj-h2" style={{ maxWidth: 560, margin: "14px auto 0" }}>
              Comece hoje a vender com método
            </h2>

            <div className="lpj-price-row">
              <span className="lpj-price">
                R$19,90 <small>/mês</small>
              </span>
            </div>
            <p className="lpj-price-sub">
              Menos de R$0,70 por dia. Cancele quando quiser, sem burocracia.
            </p>

            <ul
              className="lpj-checks"
              style={{ maxWidth: 480, margin: "0 auto 32px", textAlign: "left" }}
            >
              {inclui.slice(0, 4).map((item) => (
                <li key={item}>
                  <CheckCircle2 />
                  {item}
                </li>
              ))}
            </ul>

            <a className="lpj-cta" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              <Sparkles /> Quero minha assinatura agora
            </a>
            <p className="lpj-cta-note">
              Compra segura · Acesso imediato · Cancele quando quiser
            </p>
          </div>
        </div>
      </section>

      {/* ============================ OUTROS PROGRAMAS ============================ */}
      <section className="lpj-section">
        <div className="lpj-wrap">
          <div className="lpj-center" style={{ maxWidth: 680, margin: "0 auto 40px" }}>
            <span className="lpj-eyebrow" style={{ justifyContent: "center" }}>
              Outros programas JFV
            </span>
            <h2 className="lpj-h2">Quer mais acompanhamento? Existe o próximo nível.</h2>
            <p className="lpj-lead">
              A assinatura é o começo. Para quem quer acompanhamento próximo, temos dois programas
              com vagas limitadas:
            </p>
          </div>

          <div className="lpj-grid lpj-grid--2">
            <div className="lpj-card">
              <span className="lpj-ico">
                <BookOpenCheck />
              </span>
              <h3>Do Zero aos 10k</h3>
              <p>
                Mentoria individual para estruturar um negócio do zero e alcançar os primeiros R$10
                mil por mês. Seleção por aplicação.
              </p>
              <Link
                href="/aplicacao"
                className="lpj-cta lpj-cta--sm"
                style={{ marginTop: 18 }}
              >
                Quero me candidatar
              </Link>
            </div>
            <div className="lpj-card">
              <span className="lpj-ico">
                <TrendingUp />
              </span>
              <h3>Aceleração Comercial</h3>
              <p>
                Consultoria estratégica para empresas que querem aumentar faturamento e estruturar
                equipes de vendas. Agenda limitada.
              </p>
              <Link
                href="/aceleracao"
                className="lpj-cta lpj-cta--sm"
                style={{ marginTop: 18 }}
              >
                Solicitar diagnóstico
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section className="lpj-section">
        <div className="lpj-wrap" style={{ maxWidth: 780 }}>
          <div className="lpj-center" style={{ margin: "0 auto 40px" }}>
            <span className="lpj-eyebrow" style={{ justifyContent: "center" }}>
              Dúvidas frequentes
            </span>
            <h2 className="lpj-h2">Perguntas que todo mundo faz</h2>
          </div>

          <div className="lpj-faq">
            {faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ FECHAMENTO ============================ */}
      <section
        className="lpj-section"
        style={{
          background:
            "radial-gradient(1000px 420px at 50% 120%, rgba(218, 122, 72, 0.16), transparent 62%)",
          textAlign: "center",
        }}
      >
        <div className="lpj-wrap">
          <h2 className="lpj-h2" style={{ maxWidth: 640, margin: "0 auto 12px" }}>
            Daqui a 30 dias você pode estar vendendo com método — <em>ou no mesmo lugar</em>
          </h2>
          <p className="lpj-lead" style={{ margin: "0 auto 36px" }}>
            A diferença entre os dois cenários é uma decisão de R$19,90.
          </p>
          <a className="lpj-cta" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
            Assinar o JFV por R$19,90/mês
          </a>
          <p className="lpj-cta-note">Acesso imediato · Cancele quando quiser</p>
        </div>
      </section>

      <Footer content={c.footer} />
      <WhatsAppFloat />

      {/* Barra fixa de CTA no mobile */}
      <div className="lpj-sticky">
        <span className="lpj-sticky-price">Assinatura JFV · R$19,90/mês</span>
        <a className="lpj-cta" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
          Assinar agora
        </a>
      </div>
    </main>
  );
}
