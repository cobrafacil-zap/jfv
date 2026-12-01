import type { Metadata } from "next";
import Link from "next/link";
import { getLandingContent } from "@/lib/landing-content";
import {
  DiagnosticoRapido,
  JfiADemo,
  KitFerramentas,
} from "@/components/landing/JfiInterativo";
import { StickyCta } from "@/components/landing/StickyCta";
import {
  Play,
  ChevronDown,
  CheckCircle2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import "./vendas3.css";

export const metadata: Metadata = {
  title: "Método JFV: venda todos os dias com método | Priscila Sinópolis",
  description:
    "O Jeito Fácil de Vender: aulas, lives semanais, comunidade ativa, kit de organização e o JFI.A, a IA que te ajuda 24h. Por R$19,90/mês.",
  keywords: [
    "metodo jfv",
    "jeito facil de vender",
    "assinatura jfv",
    "vender mais",
    "priscila sinonpolis",
    "R$ 19,90",
  ],
  openGraph: {
    title: "Método JFV: venda todos os dias com método",
    description:
      "Aulas, lives semanais, comunidade ativa, kit de organização e o JFI.A. Por apenas R$19,90/mês.",
    url: "https://jfv.smdigtal.com/vendas3",
    siteName: "Priscila Sinópolis · Método JFV",
    locale: "pt_BR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const CHECKOUT = "https://pay.kiwify.com.br/5eytqTh";

const modulos = [
  {
    tag: "Movimento 1",
    t: "Mentalidade de quem vende",
    d: "Tudo começa aqui: perder o medo de vender, assumir postura e entender que vender é ajudar alguém a decidir.",
  },
  {
    tag: "Movimento 2",
    t: "Encontrar quem compra",
    d: "Como identificar e atrair pessoas dispostas a pagar pelo seu trabalho, sem depender de sorte ou indicação.",
  },
  {
    tag: "Movimento 3",
    t: "Abordagem que abre portas",
    d: "Scripts e modelos de conversa pro WhatsApp, telefone ou presencial. Você nunca mais trava na primeira mensagem.",
  },
  {
    tag: "Movimento 4",
    t: "Despertar o interesse",
    d: "Como posicionar a sua oferta e conduzir a conversa pra que o cliente veja valor antes de falar de preço.",
  },
  {
    tag: "Movimento 5",
    t: "Fechar sem parecer insistente",
    d: "Técnicas de fechamento e negociação pra levar o cliente à decisão com clareza, sem pressão e sem desespero.",
  },
  {
    tag: "Movimento 6",
    t: "Vender todo dia",
    d: "Rotina, follow-up e recorrência: o que fazer pra não depender de meses bons e manter as vendas constantes.",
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
    name: "Larissa Nunes",
    role: "Sócia, agência",
    text: "O follow-up mudou tudo. Eu perdia venda porque desistia no primeiro não. Hoje fecho o que antes estava praticamente perdido.",
    result: "Recuperação de leads frios",
    photo: "/priscila/depoimentos/d6.jpg",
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
  "Acesso imediato às aulas do Método JFV",
  "Lives semanais com a Priscila Sinópolis",
  "Comunidade ativa + conteúdo novo toda semana",
  "Kit de ferramentas de presente: CRM, organização de KPIs e gerador de contratos",
  "JFI.A, a IA que te dá dica de vendas e gestão 24h",
];

const faq = [
  {
    q: "Preciso ter experiência com vendas?",
    a: "Não. O Método JFV foi feito pra funcionar do zero ao avançado. Você começa pela mentalidade e avança pelos seis movimentos, no seu ritmo.",
  },
  {
    q: "Como funciona a assinatura?",
    a: "São R$ 19,90 por mês com acesso às aulas, às lives comigo, à comunidade, ao kit de organização e ao JFI.A. Pode cancelar quando quiser, sem fidelidade.",
  },
  {
    q: "O que é o JFI.A?",
    a: "É o kit de organização de vendas com inteligência artificial que vem junto da assinatura. Ele te ajuda com dica de vendas e de gestão a qualquer hora, inclusive de madrugada.",
  },
  {
    q: "Funciona para o meu segmento?",
    a: "Sim. O que eu ensino é o processo de vendas, não um produto específico. Funciona pra serviços, varejo, imóveis, infoprodutos, B2B, consultoria e tecnologia.",
  },
  {
    q: "Em quanto tempo vejo resultado?",
    a: "As primeiras mudanças de abordagem aparecem nas primeiras semanas. Resultado mais consistente costuma vir entre 30 e 90 dias, dependendo da aplicação.",
  },
  {
    q: "Quero mais acompanhamento, existe essa opção?",
    a: "Sim. Além da assinatura, existem o Do Zero aos 10k, que é mentoria individual, e a Aceleração Comercial, pra empresas. Fala com a equipe pelo WhatsApp.",
  },
];

export default async function Vendas3Page() {
  const c = await getLandingContent();

  return (
    <main className="v3">
      {/* ============================ HERO ============================ */}
      <section className="v3-hero">
        <div className="v3-wrap">
          <span className="v3-pill">
            <Play /> Método JFV · Jeito Fácil de Vender
          </span>

          <h1 className="v3-h1">
            Como eu transformei <span className="v3-underline">+7 anos de vendas</span>{" "}
            em um método que <span className="v3-hl">qualquer pessoa aplica</span>
          </h1>

          <p className="v3-p">
            Fica comigo aqui mais alguns minutos. Em breve você vai entender como
            vender todo dia com processo, <strong>sem improviso e sem depender de
            sorte</strong>, por menos de R$0,70 por dia.
          </p>

          {/* Bloco visual no lugar do VSL */}
          <div className="v3-video">
            <img
              src="/priscila/palestra-bg.jpg"
              alt="Priscila Sinópolis apresentando o Método JFV"
            />
            <div className="v3-video-play">
              <span>
                <Play />
              </span>
            </div>
            <p className="v3-video-caption">
              Priscila Sinópolis · criadora do Método JFV · +500 clientes atendidos
            </p>
          </div>
          <p className="v3-small" style={{ marginTop: 14 }}>
            Pode rolar a página. Vale cada linha.
          </p>

          {/* Setas animadas */}
          <div className="v3-arrows" aria-hidden>
            <ChevronDown />
            <ChevronDown />
            <ChevronDown />
          </div>

          <div className="v3-cta">
            <a className="v3-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Quero o Método JFV agora
            </a>
            <p className="v3-btn-note">Acesso imediato</p>
          </div>
        </div>
      </section>

      {/* ============================ DOR / OBJEÇÃO ============================ */}
      <section className="v3-section">
        <div className="v3-wrap" style={{ maxWidth: 720, textAlign: "center" }}>
          <h2 className="v3-h2">
            Você não precisa <span className="v3-hl">ter talento</span>, bater de
            porta em porta nem decorar aquele discurso constrangedor
          </h2>
          <p className="v3-p">
            O que separa quem vende todo dia de quem vive no improviso não é sorte e
            não é carisma. É ter um <strong>método replicável</strong>, com passos
            que qualquer pessoa consegue seguir, mesmo começando do zero. Foi assim
            comigo e é assim com os meus alunos.
          </p>
          <div className="v3-cta" style={{ marginTop: 38 }}>
            <a className="v3-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Quero começar agora por R$19,90
            </a>
            <p className="v3-btn-note">Acesso imediato</p>
          </div>
        </div>
      </section>

      {/* ============================ DIAGNÓSTICO ============================ */}
      <section className="v3-section v3-section--alt">
        <DiagnosticoRapido />
      </section>

      {/* ============================ MÓDULOS ============================ */}
      <section className="v3-section v3-section--alt">
        <div className="v3-wrap">
          <div className="v3-section-head">
            <h2 className="v3-h2">
              No JFV você aprende <span className="v3-hl">o que funciona de verdade</span>
            </h2>
            <p className="v3-p">
              São aulas práticas, direto ao ponto, com eu mostrando tudo na tela.
              Seis movimentos que deixam vendas simples e aplicáveis à sua realidade.
            </p>
          </div>

          <div className="v3-carousel">
            {modulos.map((m) => (
              <div className="v3-module" key={m.tag}>
                <span className="v3-module-tag">{m.tag}</span>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </div>
            ))}
          </div>

          <div className="v3-cta" style={{ marginTop: 34 }}>
            <a className="v3-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Quero o Método JFV agora
            </a>
            <p className="v3-btn-note">Acesso imediato</p>
          </div>
        </div>
      </section>

      {/* ============================ JFI.A ============================ */}
      <section className="v3-section">
        <JfiADemo />
      </section>

      {/* ============================ KIT DE FERRAMENTAS ============================ */}
      <section className="v3-section">
        <KitFerramentas />
      </section>

      {/* ============================ ANCORAGEM DE PREÇO ============================ */}
      <section className="v3-anchor">
        <div className="v3-wrap">
          <h2 className="v3-h2" style={{ maxWidth: 640, margin: "0 auto 18px" }}>
            Eu poderia cobrar muito mais por isso,{" "}
            <span className="v3-hl">e já cobrei</span>
          </h2>
          <p className="v3-p" style={{ maxWidth: 620, margin: "0 auto 30px" }}>
            Um acompanhamento individual comigo tem outro investimento. A Aceleração
            Comercial pra empresas também. Mas eu queria que o método chegasse em
            quem está começando, por isso a assinatura custa o preço de um cafezinho
            por dia.
          </p>

          <p className="v3-price-old">R$ 297</p>
          <p className="v3-price-label">Por apenas</p>
          <p className="v3-price-big">
            R$19,90<span>/mês</span>
          </p>
          <p className="v3-price-sub">Cancele quando quiser · sem fidelidade</p>

          <div className="v3-cta">
            <a className="v3-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Quero pagar só R$19,90 por mês
            </a>
            <p className="v3-btn-note">Acesso imediato</p>
          </div>
        </div>
      </section>

      {/* ============================ DEPOIMENTOS ============================ */}
      <section className="v3-section v3-section--alt">
        <div className="v3-wrap">
          <div className="v3-section-head">
            <h2 className="v3-h2">
              Olha só o que <span className="v3-hl">quem aplica está falando</span>
            </h2>
            <p className="v3-p">Arraste para ver mais depoimentos →</p>
          </div>

          <div className="v3-prints">
            {prints.map((p) => (
              <figure className="v3-print" key={p.name}>
                <div className="v3-print-head">
                  <img src={p.photo} alt={p.name} loading="lazy" />
                  <div>
                    <strong>{p.name}</strong>
                    <span>{p.role}</span>
                  </div>
                </div>
                <div className="v3-bubble">{p.text}</div>
                <figcaption className="v3-result">
                  <CheckCircle2 /> {p.result}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ OFERTA ============================ */}
      <section className="v3-section">
        <div className="v3-wrap">
          <div className="v3-offer">
            <span className="v3-offer-tag">Assinatura JFV</span>
            <h2>
              Tudo o que você precisa pra vender com método, por R$19,90/mês
            </h2>
            <p className="v3-price-sub">ou o equivalente a menos de R$0,70 por dia</p>

            <ul className="v3-offer-list">
              {inclui.map((item) => (
                <li key={item}>
                  <CheckCircle2 />
                  {item}
                </li>
              ))}
            </ul>

            <a className="v3-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Garantir meu acesso agora
            </a>
            <p className="v3-btn-note">Acesso imediato</p>
            <span className="v3-secure">
              <Lock /> Compra segura · Pagamento via Kiwify
            </span>
          </div>
        </div>
      </section>

      {/* ============================ GARANTIA ============================ */}
      <section className="v3-guarantee">
        <div className="v3-wrap">
          <span className="v3-pill">
            <ShieldCheck /> Risco zero
          </span>
          <h2>
            <span className="v3-hl">O risco é todo meu.</span> Se não for pra você,
            cancele quando quiser.
          </h2>
          <p className="v3-p" style={{ maxWidth: 600, margin: "0 auto" }}>
            Entra, assiste tudo, aplica. Se sentir que o JFV não é pra você, é só
            cancelar a assinatura. Sem contrato longo, sem multa, sem climão.
          </p>
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section className="v3-section v3-section--alt">
        <div className="v3-wrap">
          <div className="v3-section-head">
            <h2 className="v3-h2">Perguntas que todo mundo faz</h2>
          </div>

          <div className="v3-faq">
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
      <section className="v3-hero" style={{ paddingTop: 80, paddingBottom: 110 }}>
        <div className="v3-wrap">
          <h2 className="v3-h2" style={{ maxWidth: 680, margin: "0 auto 18px" }}>
            Daqui a 30 dias você pode estar{" "}
            <span className="v3-hl">vendendo com método</span>, ou na mesma tela de
            hoje
          </h2>
          <p className="v3-p" style={{ maxWidth: 600, margin: "0 auto 34px" }}>
            Eu comecei exatamente de onde você está agora. O que mudou tudo foi dar
            o primeiro passo.
          </p>
          <div className="v3-cta">
            <a className="v3-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
              Quero o Método JFV agora
            </a>
            <p className="v3-btn-note">Acesso imediato · Cancele quando quiser</p>
          </div>

          <p className="v3-small" style={{ marginTop: 40 }}>
            Quer mais acompanhamento? Conheça o{" "}
            <Link href="/aplicacao">Do Zero aos 10k</Link> ou a{" "}
            <Link href="/aceleracao">Aceleração Comercial</Link>.
          </p>
        </div>
      </section>

      <footer className="v3-footer">
        <div className="v3-wrap">
          <p>
            {c.footer.brand} · {c.footer.method}
          </p>
          <p>
            <a href="https://wa.me/5543996820296" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a
              href="https://www.instagram.com/priscila_jeito_facil_de_vender/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </p>
          <p style={{ fontSize: "0.75rem", maxWidth: 640, margin: "12px auto 0" }}>
            Este produto não garante resultados. Os depoimentos refletem experiências
            individuais e seus resultados dependem de dedicação, constância e
            aplicação do método.
          </p>
          <p>{c.footer.copyright}</p>
        </div>
      </footer>

      {/* Barra fixa mobile */}
      <StickyCta>
        <div className="v3-sticky">
          <a className="v3-btn" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
            Assinar por R$19,90/mês
          </a>
        </div>
      </StickyCta>
    </main>
  );
}
