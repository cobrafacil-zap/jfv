import type { Metadata } from "next";
import { StickyCta } from "@/components/landing/StickyCta";
import {
  CheckCircle2,
  ArrowRight,
  Compass,
  Users,
  TrendingUp,
  MessageCircle,
} from "lucide-react";
import "./mentoria.css";

export const metadata: Metadata = {
  title: "Mentoria Do Zero aos 10k | Priscila Sinópolis",
  description:
    "Acompanhamento individual para estruturar seu negócio do zero e alcançar seus primeiros R$ 10 mil por mês. Turma com vagas limitadas e seleção por aplicação.",
  keywords: [
    "mentoria de vendas",
    "mentoria do zero aos 10k",
    "acompanhamento individual",
    "vender mais",
    "priscila sinópolis",
  ],
  openGraph: {
    title: "Mentoria Do Zero aos 10k | Priscila Sinópolis",
    description:
      "O acompanhamento individual para estruturar seu negócio do zero e alcançar seus primeiros R$ 10 mil por mês. Vagas limitadas.",
    url: "https://jfv.smdigtal.com/mentoria",
    siteName: "Priscila Sinópolis · Método JFV",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "https://jfv.smdigtal.com/mentoria/vsl-poster.jpg" }],
  },
  robots: { index: true, follow: true },
};

const WHATSAPP_URL = `https://wa.me/5543996820296?text=${encodeURIComponent(
  "Olá, Priscila! Assisti ao vídeo da Mentoria Do Zero aos 10k e quero saber se ainda tem vaga."
)}`;

const paraQuemE = [
  "Você está começando do zero e quer estruturar um negócio que gere renda de verdade",
  "Já vende, mas sem processo — cada mês é uma aposta diferente",
  "Quer acompanhamento próximo, com alguém olhando para o SEU caso",
  "Está disposto(a) a aplicar o método, não só assistir",
];

const paraQuemNaoE = [
  "Quer resultado sem aplicar nada",
  "Procura atalho mágico ou fórmula pronta",
  "Não tem tempo nenhum na semana para colocar a mão na massa",
];

const entregaveis = [
  {
    icon: Compass,
    title: "Diagnóstico e plano de ação",
    desc: "No primeiro encontro mapeamos o seu momento e montamos um plano claro: o que fazer, em que ordem e com qual meta.",
  },
  {
    icon: Users,
    title: "Encontros individuais",
    desc: "Mentoria particular, olhando para o seu negócio — não é aula em grupo gravada. Cada sessão parte da sua realidade.",
  },
  {
    icon: TrendingUp,
    title: "Método JFV aplicado ao seu caso",
    desc: "As seis etapas do método adaptadas para o seu produto, seu mercado e o seu momento. Teoria só quando serve para a sua venda.",
  },
  {
    icon: MessageCircle,
    title: "Acompanhamento entre os encontros",
    desc: "Dúvida no meio da semana não espera: você tem suporte por WhatsApp para não travar na aplicação.",
  },
];

const passos = [
  {
    n: "1",
    t: "Você fala com a gente no WhatsApp",
    d: "Clique no botão e conte um pouco do seu momento. É uma conversa, não um formulário frio.",
  },
  {
    n: "2",
    t: "Conversa de alinhamento",
    d: "Entendemos seu objetivo, seu momento e se a mentoria faz sentido para você agora.",
  },
  {
    n: "3",
    t: "Seleção e proposta",
    d: "As vagas são limitadas para manter a qualidade do acompanhamento. Se houver fit, você recebe a proposta.",
  },
  {
    n: "4",
    t: "Começamos a mentoria",
    d: "Plano de ação na primeira semana e a partir daí: execução, acompanhamento e ajuste de rota.",
  },
];

const depoimentos = [
  {
    phrase: "Eu tinha vergonha de vender.",
    text: "O método me tirou do automático. Hoje eu negocio com clareza e sem me sentir invasiva. Fecho mais e durmo melhor.",
    name: "Juliana Prado",
    role: "Prestadora de serviços",
    result: "Agenda cheia em 60 dias",
    photo: "/priscila/depoimentos/d4.jpg",
  },
  {
    phrase: "Em três meses meu faturamento dobrou.",
    text: "O método me mostrou quem abordar e quando insistir. O trabalho caiu pela metade e o resultado dobrou.",
    name: "Camila Ferreira",
    role: "Consultora autônoma",
    result: "Faturamento 2x em 90 dias",
    photo: "/priscila/depoimentos/d1.jpg",
  },
  {
    phrase: "O follow-up mudou tudo.",
    text: "Eu perdia venda porque desistia no primeiro não. Quando aprendi a conduzir a continuidade, fechamos o que já estava praticamente perdido.",
    name: "Larissa Nunes",
    role: "Sócia, agência",
    result: "Recuperação de leads frios",
    photo: "/priscila/depoimentos/d6.jpg",
  },
];

const faq = [
  {
    q: "Como funciona a seleção?",
    a: "As vagas são limitadas para garantir acompanhamento de verdade. A conversa inicial serve para entender seu momento e alinhar expectativas — se houver fit, você recebe a proposta.",
  },
  {
    q: "Serve para o meu tipo de negócio?",
    a: "O método funciona para serviços, varejo, imóveis, infoprodutos, B2B, consultoria e tecnologia. Onde existe alguém decidindo uma compra, ele se aplica.",
  },
  {
    q: "Quanto tempo por semana eu preciso dedicar?",
    a: "O suficiente para executar o plano: a mentoria é curta e objetiva, mas exige aplicação. O que você coloca em campo é o que gera resultado.",
  },
  {
    q: "Tem garantia?",
    a: "Cada caso é discutido na conversa inicial, com transparência sobre o que a mentoria entrega. Sem promessa vazia: combinamos expectativas antes de começar.",
  },
];

export default function MentoriaPage() {
  return (
    <main className="mn">
      {/* ---------- HERO + VSL ---------- */}
      <section className="mn-hero">
        <div className="mn-wrap">
          <p className="mn-kicker">
            <span className="mn-dot" aria-hidden />
            MENTORIA DO ZERO AOS 10K · VAGAS LIMITADAS
          </p>
          <h1 className="mn-h1">
            O acompanhamento individual para você sair do zero e alcançar seus
            <span className="mn-h1-destaque"> primeiros R$ 10 mil por mês</span>
          </h1>
          <p className="mn-sub">
            Não é curso gravado nem turma de 200 pessoas. É mentoria particular,
            olhando para o seu negócio, com plano de ação e acompanhamento de
            perto até a venda acontecer.
          </p>

          <div className="mn-video-frame">
            <video
              className="mn-video"
              controls
              playsInline
              preload="metadata"
              poster="/mentoria/vsl-poster.jpg"
            >
              <source src="/mentoria/vsl.mp4" type="video/mp4" />
              Seu navegador não suporta vídeo embutido.
            </video>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mn-cta"
            data-wa-placement="hero"
          >
            Quero saber se ainda tem vaga
            <ArrowRight size={18} aria-hidden />
          </a>
          <p className="mn-cta-note">
            Seleção por aplicação · vagas limitadas · resposta pelo WhatsApp
          </p>
        </div>
      </section>

      {/* ---------- DOR ---------- */}
      <section className="mn-secao mn-secao-soft">
        <div className="mn-wrap">
          <p className="mn-kicker">
            <span className="mn-dot" aria-hidden />
            O PONTO DE VIRADA
          </p>
          <h2 className="mn-h2">
            Vender no improviso cansa. Vender com processo muda o jogo.
          </h2>
          <div className="mn-dor-grid">
            <p>
              Toda semana é a mesma história: você tenta, às vezes funciona, e
              no mês seguinte recomeça do zero. Sem script, sem cadência, sem
              números — só esforço e torcida.
            </p>
            <p>
              A mentoria existe para acabar com isso. Em poucas semanas você
              tem um processo claro, sabe exatamente o que fazer todo dia e
              para de depender de sorte para fechar venda.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- PARA QUEM É ---------- */}
      <section className="mn-secao">
        <div className="mn-wrap">
          <p className="mn-kicker">
            <span className="mn-dot" aria-hidden />
            PARA QUEM É
          </p>
          <h2 className="mn-h2">Esta mentoria é para você se...</h2>
          <div className="mn-split">
            <ul className="mn-lista mn-lista-sim">
              {paraQuemE.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={20} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <ul className="mn-lista mn-lista-nao">
              {paraQuemNaoE.map((item) => (
                <li key={item}>
                  <span className="mn-x" aria-hidden>
                    ×
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- ENTREGÁVEIS ---------- */}
      <section className="mn-secao mn-secao-soft">
        <div className="mn-wrap">
          <p className="mn-kicker">
            <span className="mn-dot" aria-hidden />
            O QUE VOCÊ RECEBE
          </p>
          <h2 className="mn-h2">Acompanhamento de perto, do diagnóstico à venda</h2>
          <div className="mn-cards">
            {entregaveis.map(({ icon: Icon, title, desc }) => (
              <article className="mn-card" key={title}>
                <span className="mn-card-icon" aria-hidden>
                  <Icon size={22} />
                </span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- COMO FUNCIONA ---------- */}
      <section className="mn-secao">
        <div className="mn-wrap">
          <p className="mn-kicker">
            <span className="mn-dot" aria-hidden />
            COMO FUNCIONA
          </p>
          <h2 className="mn-h2">Do primeiro contato ao plano em campo</h2>
          <ol className="mn-passos">
            {passos.map((passo) => (
              <li key={passo.n}>
                <span className="mn-passo-n">{passo.n}</span>
                <div>
                  <h3>{passo.t}</h3>
                  <p>{passo.d}</p>
                </div>
              </li>
            ))}
          </ol>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mn-cta"
            data-wa-placement="meio"
          >
            Começar minha aplicação no WhatsApp
            <ArrowRight size={18} aria-hidden />
          </a>
        </div>
      </section>

      {/* ---------- DEPOIMENTOS ---------- */}
      <section className="mn-secao mn-secao-soft">
        <div className="mn-wrap">
          <p className="mn-kicker">
            <span className="mn-dot" aria-hidden />
            QUEM JÁ PASSOU POR AQUI
          </p>
          <h2 className="mn-h2">Resultado de quem parou de improvisar</h2>
          <div className="mn-depoimentos">
            {depoimentos.map((d) => (
              <figure className="mn-depo" key={d.name}>
                <blockquote>“{d.phrase}”</blockquote>
                <p>{d.text}</p>
                <figcaption>
                  <img src={d.photo} alt={d.name} loading="lazy" />
                  <span>
                    <strong>{d.name}</strong>
                    <small>{d.role}</small>
                  </span>
                  <em className="mn-depo-resultado">{d.result}</em>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- MENTORA ---------- */}
      <section className="mn-secao">
        <div className="mn-wrap mn-mentora">
          <img
            className="mn-mentora-foto"
            src="/priscila/depoimentos/d1.jpg"
            alt="Priscila Sinópolis"
            loading="lazy"
          />
          <div>
            <p className="mn-kicker">
              <span className="mn-dot" aria-hidden />
              QUEM CONDUZ
            </p>
            <h2 className="mn-h2">Priscila Sinópolis</h2>
            <p>
              Criadora do Método JFV — Jeito Fácil de Vender. Já acompanhou de
              perto profissionais e empresas que precisavam parar de improvisar
              e colocar um processo de vendas de verdade para rodar. Na
              mentoria, você não recebe aula: recebe acompanhamento.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="mn-secao mn-secao-soft">
        <div className="mn-wrap">
          <p className="mn-kicker">
            <span className="mn-dot" aria-hidden />
            DÚVIDAS FREQUENTES
          </p>
          <h2 className="mn-h2">Perguntas frequentes</h2>
          <div className="mn-faq">
            {faq.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA FINAL ---------- */}
      <section className="mn-final">
        <div className="mn-wrap">
          <h2 className="mn-h2">
            As próximas vagas são limitadas. Se faz sentido, vamos conversar.
          </h2>
          <p className="mn-sub">
            Uma conversa de alinhamento, sem compromisso — para entender o seu
            momento e ver se a mentoria é a jogada certa para você agora.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mn-cta"
            data-wa-placement="final"
          >
            Falar com a Priscila no WhatsApp
            <ArrowRight size={18} aria-hidden />
          </a>
          <p className="mn-cta-note">
            Turma com vagas limitadas · seleção por aplicação
          </p>
        </div>
      </section>

      <StickyCta>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mn-cta mn-cta-sticky"
          data-wa-placement="sticky"
        >
          Quero saber se ainda tem vaga
        </a>
      </StickyCta>
    </main>
  );
}
