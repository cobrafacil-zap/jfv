import type { Metadata } from "next";
import { StickyCta } from "@/components/landing/StickyCta";
import { VideoVsl } from "@/components/landing/VideoVsl";
import { CtaMentoria } from "@/components/landing/CtaMentoria";
import {
  CheckCircle2,
  Compass,
  Users,
  TrendingUp,
  MessageCircle,
} from "lucide-react";
import "./mentoria.css";

export const metadata: Metadata = {
  title: "Mentoria Do Zero aos 10k | Priscila Sinópolis",
  description:
    "Acompanhamento individual pra você estruturar seu negócio do zero e chegar aos seus primeiros R$ 10 mil por mês. Turma com vagas limitadas e seleção por aplicação.",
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
      "O acompanhamento individual pra você sair do zero e chegar aos seus primeiros R$ 10 mil por mês. Vagas limitadas.",
    url: "https://jfv.smdigtal.com/mentoria",
    siteName: "Priscila Sinópolis · Método JFV",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "https://jfv.smdigtal.com/mentoria/vsl-poster.jpg" }],
  },
  robots: { index: true, follow: true },
};

const WHATSAPP_URL = `https://wa.me/5543996820296?text=${encodeURIComponent(
  "Oi, Priscila! Vi o vídeo da Mentoria Do Zero aos 10k e quero saber se ainda tem vaga."
)}`;

const paraQuemE = [
  "Você tá começando do zero e quer montar um negócio que gere renda de verdade",
  "Já vende, mas vive no improviso e cada mês vira uma aposta diferente",
  "Quer alguém de perto, olhando pro seu caso e não pro caso de mais 200 pessoas",
  "Topa aplicar o método na prática, não só assistir",
];

const paraQuemNaoE = [
  "Quer resultado sem colocar a mão na massa",
  "Procura atalho mágico ou fórmula de bolo",
  "Não tem nenhum tempo na semana pra dedicar ao negócio",
];

const entregaveis = [
  {
    icon: Compass,
    title: "Diagnóstico e plano de ação",
    desc: "Logo no primeiro encontro a gente entende onde você está e monta um plano claro: o que fazer, em que ordem e com qual meta.",
  },
  {
    icon: Users,
    title: "Encontros individuais",
    desc: "É você e eu, olhando pro seu negócio. Nada de aula em grupo gravada: cada sessão parte da sua realidade.",
  },
  {
    icon: TrendingUp,
    title: "Método JFV aplicado ao seu caso",
    desc: "As seis etapas do método ajustadas pro seu produto, seu mercado e o seu momento. Teoria só quando ajuda na sua venda.",
  },
  {
    icon: MessageCircle,
    title: "Acompanhamento entre os encontros",
    desc: "Travou no meio da semana? Não precisa esperar: o suporte por WhatsApp tá lá pra você não parar.",
  },
];

const passos = [
  {
    n: "1",
    t: "Você fala com a gente no WhatsApp",
    d: "É só clicar no botão e contar um pouco do seu momento. Uma conversa de gente pra gente, sem formulário frio.",
  },
  {
    n: "2",
    t: "A gente se conhece",
    d: "Entendemos seu objetivo e seu momento, e vemos juntos se a mentoria faz sentido pra você agora.",
  },
  {
    n: "3",
    t: "Seleção e proposta",
    d: "As vagas são limitadas pra cuidar direito de cada pessoa. Se fizer sentido prós dois, você recebe a proposta.",
  },
  {
    n: "4",
    t: "Começamos a mentoria",
    d: "Plano de ação já na primeira semana. Depois disso é executar, acompanhar e ajustar a rota junto.",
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
    a: "As vagas são limitadas pra garantir acompanhamento de verdade. A conversa inicial é pra entender seu momento e alinhar expectativas. Se fizer sentido, você recebe a proposta.",
  },
  {
    q: "Serve pro meu tipo de negócio?",
    a: "O método funciona pra serviços, varejo, imóveis, infoprodutos, B2B, consultoria e tecnologia. Onde existe alguém decidindo uma compra, ele se aplica.",
  },
  {
    q: "Quanto tempo por semana eu preciso dedicar?",
    a: "O suficiente pra executar o plano. A mentoria é curta e objetiva, mas pede aplicação: é o que você coloca em campo que gera resultado.",
  },
  {
    q: "Tem garantia?",
    a: "Cada caso a gente conversa abertamente logo no início, com total transparência sobre o que a mentoria entrega. Sem promessa vazia: combinamos as expectativas antes de começar.",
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
            Acompanhamento individual pra você sair do zero e chegar aos seus
            <span className="mn-h1-destaque"> primeiros R$ 10 mil por mês</span>
          </h1>
          <p className="mn-sub">
            Isso aqui não é curso gravado nem turão de 200 pessoas. É mentoria,
            do tipo que a gente senta e olha pro seu negócio de verdade. Com
            plano de ação na mão e alguém acompanhando você de perto até a venda
            sair.
          </p>

          <VideoVsl src="/mentoria/vsl.mp4" poster="/mentoria/vsl-poster.jpg" />

          <CtaMentoria
            placement="hero"
            label="Quero saber se ainda tem vaga"
          />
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
            Vender no improviso cansa qualquer um. Com um processo nas mãos,
            tudo muda.
          </h2>
          <div className="mn-dor-grid">
            <p>
              Toda semana é a mesma história: você tenta, às vezes dá certo, e
              aí no mês seguinte recomeça tudo de novo. Sem script, sem
              cadência, sem números. Só esforço e muita torcida.
            </p>
            <p>
              A mentoria existe justamente pra acabar com isso. Em poucas
              semanas você tem um processo claro, sabe o que fazer todo dia e
              para de depender de sorte pra fechar venda.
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
          <h2 className="mn-h2">Esta mentoria é pra você se...</h2>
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
          <h2 className="mn-h2">
            Acompanhamento de perto, do diagnóstico até a venda acontecer
          </h2>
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

          <CtaMentoria
            placement="meio"
            label="Começar minha aplicação no WhatsApp"
          />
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
            src="/priscila/aplicacao-retrato.jpg"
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
              Criadora do Método JFV, o Jeito Fácil de Vender. Ao longo dos
              anos acompanhou de perto profissionais e empresas que precisavam
              parar de improvisar e colocar um processo de vendas de verdade
              pra rodar. Na mentoria você não recebe aula, recebe
              acompanhamento.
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
            As próximas vagas são limitadas. Se você sentiu que faz sentido,
            bora conversar.
          </h2>
          <p className="mn-sub">
            É só uma conversa, sem compromisso, pra entender seu momento e ver
            se a mentoria é a jogada certa pra você agora.
          </p>
          <CtaMentoria
            placement="final"
            label="Falar com a Priscila no WhatsApp"
          />
          <p className="mn-cta-note">
            Turma com vagas limitadas · seleção por aplicação
          </p>
        </div>
      </section>

      <StickyCta>
        <CtaMentoria
          placement="sticky"
          label="Quero saber se ainda tem vaga"
          sticky
        />
      </StickyCta>
    </main>
  );
}
