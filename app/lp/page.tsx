import type { Metadata } from "next";
import Link from "next/link";
import { getLandingContent } from "@/lib/landing-content";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";
import { StickyCta } from "@/components/landing/StickyCta";
import {
  CalculadoraVendas,
  DiagnosticoRapido,
  JfiADemo,
  KitFerramentas,
} from "@/components/landing/JfiInterativo";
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
  Bot,
} from "lucide-react";
import "./lp.css";

export const metadata: Metadata = {
  title: "Assinatura JFV: R$19,90/mês | Jeito Fácil de Vender",
  description:
    "Assine o Método JFV por R$19,90/mês: aulas, lives com a Priscila, comunidade ativa, kit de organização e o JFI.A, uma IA que te ajuda 24h. Acesso imediato.",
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
    title: "Assinatura JFV: R$19,90/mês | Jeito Fácil de Vender",
    description:
      "Aulas, lives, comunidade, kit de organização e o JFI.A, a IA que te ajuda 24h, para você vender com método. Apenas R$19,90/mês.",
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
  "Lives semanais comigo, pra tirar dúvida ao vivo",
  "Comunidade ativa pra trocar ideia todo dia",
  "Kit de ferramentas de presente: CRM, organização de KPIs e gerador de contratos",
  "JFI.A, a IA que te dá dicas de vendas e gestão 24h",
  "Scripts e modelos de abordagem pra você aplicar hoje",
];

const passos = [
  {
    n: "01",
    t: "Assine e entre na hora",
    d: "O pagamento cai em minutos e você já começa a primeira aula hoje mesmo. Sem esperar nada chegar pelo correio.",
  },
  {
    n: "02",
    t: "Aplique do seu jeito",
    d: "Aulas curtas, pra quem tem pouco tempo. Você aplica o que aprendeu no mesmo dia: no WhatsApp, na loja, com os seus clientes.",
  },
  {
    n: "03",
    t: "Venda todo dia, sem improviso",
    d: "Com a rotina do JFV e o JFI.A te dando dica na hora certa, vender deixa de ser sorte e vira um processo simples, que se repete.",
  },
];

const depoimentos = [
  {
    phrase: "Eu vendia todo mês, mas não sabia por quê.",
    text: "Depois do JFV, passei a entender quem abordar, como conversar e quando insistir. Em três meses, meu faturamento dobrou e o trabalho caiu pela metade.",
    name: "Camila Ferreira",
    role: "Consultora autônoma",
    result: "Faturamento 2x em 90 dias",
    photo: "/priscila/depoimentos/d1.jpg",
  },
  {
    phrase: "Vender virou processo, não improviso.",
    text: "Hoje eu tenho script, cadência e números. Sei o que fazer em cada etapa. Mudou minha relação inteira com vendas.",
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
    a: "Não. O Método JFV foi feito pra funcionar do zero ao avançado. Você começa pela mentalidade e vai avançando pelos seis movimentos, do seu jeito e no seu ritmo.",
  },
  {
    q: "Como funciona a assinatura JFV?",
    a: "São R$ 19,90 por mês e você tem acesso às aulas, às lives comigo, à comunidade, ao kit de organização e ao JFI.A. Pode cancelar quando quiser, sem fidelidade.",
  },
  {
    q: "O que é o JFI.A?",
    a: "É um kit de organização de vendas com inteligência artificial que vem junto da assinatura. Ele te ajuda com dicas de vendas e de gestão a qualquer hora do dia. Você tira dúvida às 2 da manhã se quiser, ele responde.",
  },
  {
    q: "O método funciona para qualquer segmento?",
    a: "Sim. O que eu ensino é o processo de vendas, não um produto específico. Funciona pra serviços, varejo, imóveis, infoprodutos, B2B, consultoria e tecnologia. Onde existe alguém decidindo uma compra, funciona.",
  },
  {
    q: "Em quanto tempo consigo aplicar?",
    a: "As primeiras mudanças de abordagem aparecem nas primeiras semanas. Resultado mais consistente costuma vir entre 30 e 90 dias, dependendo da sua dedicação.",
  },
  {
    q: "E se eu quiser mais acompanhamento?",
    a: "Além da assinatura, existem dois programas com acompanhamento próximo: o Do Zero aos 10k, que é mentoria individual, e a Aceleração Comercial, pra empresas. É só falar com a equipe no WhatsApp.",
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
            Vender todo dia <em>sem depender de sorte</em> custa menos que um café
          </h1>

          <p className="lpj-lead">
            Eu reuni tudo o que me fez sair do improviso em um só lugar: aulas,
            lives, comunidade, um kit de organização e o JFI.A, uma IA que te ajuda
            de dia e de madrugada. Tudo por{" "}
            <strong style={{ color: "#fff" }}>R$19,90/mês</strong>. Você entra hoje
            e cancela quando quiser.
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

      {/* ============================ DIAGNÓSTICO INTERATIVO ============================ */}
      <section className="lpj-section">
        <DiagnosticoRapido />
      </section>

      {/* ============================ DOR ============================ */}
      <section className="lpj-section">
        <div className="lpj-wrap">
          <div style={{ maxWidth: 720 }}>
            <span className="lpj-eyebrow">Por que isso acontece</span>
            <h2 className="lpj-h2">
              Nunca foi falta de esforço. É falta de <em>método</em>.
            </h2>
            <p className="lpj-lead">
              Eu vejo isso todo dia: gente que posta quando lembra, responde quando
              dá e torce pra alguém comprar. Sem processo, todo mês vira uma aposta.
              Eu já vivi isso, e sei como é cansativo.
            </p>
          </div>

          <div className="lpj-grid lpj-grid--3" style={{ marginTop: 40 }}>
            <div className="lpj-card">
              <span className="lpj-ico">
                <Target />
              </span>
              <h3>Você não sabe o que dizer</h3>
              <p>
                Sem script e sem estrutura de conversa, a abordagem trava e o
                cliente some sem dar sinal.
              </p>
            </div>
            <div className="lpj-card">
              <span className="lpj-ico">
                <CalendarClock />
              </span>
              <h3>Você vende só quando aperta</h3>
              <p>
                Sem rotina comercial, a venda acontece por acaso. E quando o mês
                aperta, já é tarde pra correr atrás.
              </p>
            </div>
            <div className="lpj-card">
              <span className="lpj-ico">
                <MessageCircle />
              </span>
              <h3>O "não" te desanima</h3>
              <p>
                Sem saber conduzir objeção e follow-up, você desiste no primeiro
                não e perde venda que já estava quentinha.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ CALCULADORA ============================ */}
      <section className="lpj-section">
        <CalculadoraVendas />
      </section>

      {/* ============================ SOLUÇÃO + CTA ============================ */}
      <section className="lpj-section">
        <div className="lpj-wrap">
          <div style={{ maxWidth: 720 }}>
            <span className="lpj-eyebrow">A solução</span>
            <h2 className="lpj-h2">
              O Jeito Fácil de Vender: o processo que faltava{" "}
              <em>na sua operação</em>
            </h2>
            <p className="lpj-lead">
              Eu não gosto de teoria que empoeira na estante. Aqui você aprende o
              que fazer amanhã de manhã, com ferramenta que já vem pronta e uma IA
              te ajudando quando travar.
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

      {/* ============================ JFI.A ============================ */}
      <section className="lpj-section">
        <JfiADemo />
      </section>

      {/* ============================ KIT DE FERRAMENTAS ============================ */}
      <section className="lpj-section">
        <KitFerramentas />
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
              Tudo começou com <em>uma mudança no processo</em>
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
        <div className="lpj-wrap lpj-about">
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
              Priscila Sinópolis, <em>+7 anos</em> vivendo de vendas
            </h2>
            <p className="lpj-lead" style={{ marginBottom: 16 }}>
              Eu comecei vendendo bolo, montei uma agência e já ajudei mais de 500
              clientes a vender melhor, inclusive fora do Brasil. Nada disso veio
              de livro: veio de errar muito e entender o que funciona.
            </p>
            <p className="lpj-lead">
              O JFV é o processo que eu uso e que eu ensino todo dia dentro da
              assinatura. Sem segredo guardado, sem enrolação.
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
              Menos de R$0,70 por dia. Sem burocracia e sem fidelidade.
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
              A assinatura é o começo. Pra quem quer minha ajuda de perto, são dois
              programas com vagas limitadas:
            </p>
          </div>

          <div className="lpj-grid lpj-grid--2">
            <div className="lpj-card">
              <span className="lpj-ico">
                <BookOpenCheck />
              </span>
              <h3>Do Zero aos 10k</h3>
              <p>
                Mentoria individual pra estruturar um negócio do zero e chegar aos
                primeiros R$10 mil por mês. Seleção por aplicação.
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
                <Bot />
              </span>
              <h3>Aceleração Comercial</h3>
              <p>
                Consultoria estratégica pra empresas que querem faturar mais e
                estruturar o time de vendas. Agenda limitada.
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
            Daqui a 30 dias você pode estar vendendo com método,{" "}
            <em>ou exatamente onde está hoje</em>
          </h2>
          <p className="lpj-lead" style={{ margin: "0 auto 36px" }}>
            A diferença entre os dois cenários é uma decisão de R$19,90. E o risco
            é todo meu.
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
      <StickyCta>
        <div className="lpj-sticky">
          <span className="lpj-sticky-price">Assinatura JFV · R$19,90/mês</span>
          <a className="lpj-cta" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
            Assinar agora
          </a>
        </div>
      </StickyCta>
    </main>
  );
}
