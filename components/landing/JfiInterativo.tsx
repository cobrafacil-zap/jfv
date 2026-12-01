"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import "./jfi-interativo.css";

const CHECKOUT = "https://pay.kiwify.com.br/5eytqTh";

/* ============================================================
   Demo do JFI.A: o visitante escolhe uma pergunta e vê a
   resposta da assistente aparecer como numa conversa real.
   ============================================================ */

const perguntas = [
  {
    id: "pensar",
    q: 'O cliente disse "vou pensar". E agora?',
    a: 'Respira, isso não é um não. Eu te mando o script exato pra retomar a conversa em 2 dias sem parecer que você tá cobrando. O segredo está em combinar o próximo passo antes de encerrar a conversa, e eu te mostro como fazer isso frase por frase.',
  },
  {
    id: "desconto",
    q: "Cliente pediu desconto, o que eu respondo?",
    a: "Antes de mexer no preço, a gente descobre o que ele realmente precisa. Eu te dou 3 perguntas que protegem a sua margem e, mesmo assim, fazem o cliente se sentir bem atendido. Já resgatei muita venda assim.",
  },
  {
    id: "rotina",
    q: "Como montar minha rotina de vendas?",
    a: "Eu te entrego um modelo simples de rotina semanal: quantos contatos fazer, quando fazer follow-up e como acompanhar cada negociação. Você preenche em 5 minutos e nunca mais perde cliente por esquecimento.",
  },
  {
    id: "gestao",
    q: "E a gestão da minha operação?",
    a: "Eu te ajudo a organizar metas, funil e prioridades. Me conta como tá seu mês e eu te dou uma dica prática de gestão pra você decidir onde focar amanhã de manhã.",
  },
];

type Msg = { from: "user" | "bot"; text: string };

export function JfiADemo() {
  const [ativa, setAtiva] = useState<string | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [digitando, setDigitando] = useState(false);

  function escolher(id: string) {
    const item = perguntas.find((p) => p.id === id);
    if (!item || digitando) return;

    setAtiva(id);
    setMsgs([{ from: "user", text: item.q }]);
    setDigitando(true);

    window.setTimeout(() => {
      setDigitando(false);
      setMsgs((atual) => [...atual, { from: "bot", text: item.a }]);
    }, 1100);
  }

  return (
    <div className="jfi-block">
      <div className="jfi-card jfi-card--ia">
        <div className="jfi-orb jfi-orb--a" aria-hidden />
        <div className="jfi-orb jfi-orb--b" aria-hidden />
        <span className="jfi-eyebrow">Conheça o JFI.A</span>
        <h2 className="jfi-title">
          Sua parceira de vendas e gestão que não dorme nunca
        </h2>
        <p className="jfi-sub">
          O JFI.A é o kit de organização de vendas com inteligência artificial que
          entra junto na sua assinatura. Ele organiza sua operação e te dá dica de
          vendas e de gestão na hora que você precisar, de dia ou de madrugada.
          Testa aí, escolhe uma pergunta:
        </p>

        <div className="jfi-chat" aria-live="polite">
          <div className="jfi-chat-head">
            <span className="jfi-avatar">IA</span>
            <div className="jfi-chat-id">
              <strong>JFI.A</strong>
              <small>
                <i className="jfi-online" /> online agora · disponível 24h
              </small>
            </div>
            <span className="jfi-chat-tag">IA de vendas</span>
          </div>

          {msgs.length === 0 && !digitando && (
            <div className="jfi-chat-row">
              <div className="jfi-bubble--bot jfi-bubble">
                Oi! Eu sou o JFI.A. Me conta o que tá travando nas suas vendas hoje
                que eu te ajudo na hora.
              </div>
            </div>
          )}

          {msgs.map((m, i) => (
            <div
              key={i}
              className={`jfi-chat-row ${m.from === "user" ? "jfi-chat-row--user" : ""}`}
            >
              <div
                className={`jfi-bubble ${
                  m.from === "user" ? "jfi-bubble--user" : "jfi-bubble--bot"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {digitando && (
            <div className="jfi-typing" aria-label="JFI.A está respondendo">
              <i />
              <i />
              <i />
            </div>
          )}
        </div>

        <div className="jfi-chips">
          {perguntas.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`jfi-chip ${ativa === p.id ? "is-active" : ""}`}
              onClick={() => escolher(p.id)}
            >
              {p.q}
            </button>
          ))}
        </div>

        <a className="jfi-cta" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
          Quero o JFI.A comigo 24h
        </a>
        <p className="jfi-cta-note">
          Ele já vem incluído na Assinatura JFV por R$19,90/mês
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   Kit de ferramentas: CRM, organização pessoal de KPIs e
   gerador de contratos, com abas e uma prévia de cada um.
   ============================================================ */

const ferramentas = [
  {
    id: "crm",
    nome: "CRM simples",
    titulo: "Nenhum cliente some mais no meio do caminho",
    texto:
      "Um CRM leve, feito pra quem vende todo dia. Você cadastra o contato, acompanha pelo funil e sabe exatamente em que etapa está cada negociação.",
    itens: [
      "Funil visual com as etapas da sua venda",
      "Lembrete de follow-up pra ninguém ficar pra trás",
      "Histórico de cada conversa em um lugar só",
    ],
  },
  {
    id: "kpis",
    nome: "Organização de KPIs",
    titulo: "Seus números pessoais, organizados sem esforço",
    texto:
      "Eu prego que vender é processo, e processo se mede. Aqui você acompanha os seus próprios indicadores e vê onde está acertando e onde precisa ajustar.",
    itens: [
      "Acompanhe contatos, propostas e fechamentos",
      "Taxa de conversão calculada pra você",
      "Visão do mês pra saber onde focar amanhã",
    ],
  },
  {
    id: "contratos",
    nome: "Gerador de contratos",
    titulo: "Contrato pronto em minutos",
    texto:
      "Modelos de contrato prontos pra você preencher e enviar com cara de gente grande. Menos burocracia e mais venda fechada com segurança.",
    itens: [
      "Modelos prontos pra serviços e vendas",
      "Preenchimento rápido, sem advogado",
      "Visual profissional que passa confiança",
    ],
  },
];

export function KitFerramentas() {
  const [ativa, setAtiva] = useState("crm");
  const ferramenta = ferramentas.find((f) => f.id === ativa) ?? ferramentas[0];

  return (
    <div className="jfi-block">
      <div className="jfi-card">
        <span className="jfi-eyebrow">Bônus incluso na assinatura</span>
        <h2 className="jfi-title">
          Ao assinar, você ainda leva o Kit de Ferramentas de presente
        </h2>
        <p className="jfi-sub">
          Além das aulas, das lives, da comunidade e do JFI.A, eu te dou esse kit
          pra colocar ordem na sua operação. Sem pagar nada a mais por ele. Clica
          em cada ferramenta pra conhecer:
        </p>

        <div className="jfi-tabs" role="tablist">
          {ferramentas.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={ativa === f.id}
              className={`jfi-tab ${ativa === f.id ? "is-active" : ""}`}
              onClick={() => setAtiva(f.id)}
            >
              {f.nome}
            </button>
          ))}
        </div>

        <div className="jfi-tool">
          <div>
            <h3>{ferramenta.titulo}</h3>
            <p>{ferramenta.texto}</p>
            <ul>
              {ferramenta.itens.map((item) => (
                <li key={item}>
                  <Check size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="jfi-visual" aria-hidden>
            <div className="jfi-visual-head">
              <span>{ferramenta.nome}</span>
              <span>
                <i className="jfi-visual-dot" />
              </span>
            </div>

            {ferramenta.id === "crm" && (
              <div className="jfi-pipe">
                <div className="jfi-pipe-col">
                  Novo contato
                  <div className="jfi-pipe-card">Marina · indicação</div>
                  <div className="jfi-pipe-card">Loja do Zé</div>
                </div>
                <div className="jfi-pipe-col">
                  Em conversa
                  <div className="jfi-pipe-card">Bruno · orçamento</div>
                </div>
                <div className="jfi-pipe-col">
                  Fechado
                  <div className="jfi-pipe-card">Camila · aprovado</div>
                </div>
              </div>
            )}

            {ferramenta.id === "kpis" && (
              <div className="jfi-goal">
                <div className="jfi-goal-row">
                  <span>Contatos feitos</span>
                  <strong>42 de 60</strong>
                </div>
                <div className="jfi-goal-bar">
                  <div className="jfi-goal-fill" style={{ width: "70%" }} />
                </div>
                <div className="jfi-goal-row" style={{ marginTop: 14 }}>
                  <span>Propostas enviadas</span>
                  <strong>11 de 15</strong>
                </div>
                <div className="jfi-goal-bar">
                  <div className="jfi-goal-fill" style={{ width: "73%" }} />
                </div>
                <div className="jfi-goal-row" style={{ marginTop: 14 }}>
                  <span>Taxa de conversão</span>
                  <strong>18%</strong>
                </div>
                <div className="jfi-goal-bar">
                  <div className="jfi-goal-fill" style={{ width: "62%" }} />
                </div>
              </div>
            )}

            {ferramenta.id === "contratos" && (
              <div className="jfi-doc">
                <div className="jfi-doc-line w-50" />
                <div className="jfi-doc-line w-90" />
                <div className="jfi-doc-line w-70" />
                <div className="jfi-doc-line w-90" />
                <div className="jfi-doc-line w-70" />
                <span className="jfi-doc-btn">Gerar contrato</span>
              </div>
            )}
          </div>
        </div>

        <a className="jfi-cta" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
          Quero meu kit de ferramentas
        </a>
        <p className="jfi-cta-note">
          Vem de presente na Assinatura JFV por R$19,90/mês, sem custo adicional
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   Calculadora: quanto está entrando hoje e quanto pode entrar
   quando a conversão melhora com método.
   ============================================================ */

function brl(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export function CalculadoraVendas() {
  const [contatos, setContatos] = useState(60);
  const [ticket, setTicket] = useState(300);
  const [conversao, setConversao] = useState(5);

  const { vendas, faturamento, melhorado } = useMemo(() => {
    const contatosMes = contatos * 4;
    const vendas = Math.round((contatosMes * conversao) / 100);
    const faturamento = vendas * ticket;
    const melhorado = Math.round(vendas * 1.4) * ticket;
    return { vendas, faturamento, melhorado };
  }, [contatos, ticket, conversao]);

  return (
    <div className="jfi-block">
      <div className="jfi-card">
        <span className="jfi-eyebrow">Calculadora de vendas</span>
        <h2 className="jfi-title">Quanto está entrando no seu caixa hoje?</h2>
        <p className="jfi-sub">
          Mexe nas alavancas aí embaixo e vê o retrato do seu mês. É rápido e dá
          pra ver na hora onde está a maior oportunidade.
        </p>

        <div className="jfi-calc-grid">
          <div className="jfi-field">
            <label>
              Contatos por semana
              <strong>{contatos}</strong>
            </label>
            <input
              className="jfi-range"
              type="range"
              min={10}
              max={200}
              step={5}
              value={contatos}
              onChange={(e) => setContatos(Number(e.target.value))}
            />
          </div>

          <div className="jfi-field">
            <label>
              Ticket médio
              <strong>{brl(ticket)}</strong>
            </label>
            <input
              className="jfi-range"
              type="range"
              min={50}
              max={2000}
              step={50}
              value={ticket}
              onChange={(e) => setTicket(Number(e.target.value))}
            />
          </div>

          <div className="jfi-field" style={{ gridColumn: "1 / -1" }}>
            <label>
              Sua taxa de conversão hoje
              <strong>{conversao}%</strong>
            </label>
            <input
              className="jfi-range"
              type="range"
              min={1}
              max={25}
              step={1}
              value={conversao}
              onChange={(e) => setConversao(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="jfi-calc-out">
          <div className="jfi-calc-box">
            <small>Hoje você vende por mês</small>
            <strong>
              {vendas} {vendas === 1 ? "venda" : "vendas"}
            </strong>
          </div>
          <div className="jfi-calc-box">
            <small>Faturamento atual</small>
            <strong>{brl(faturamento)}</strong>
          </div>
          <div className="jfi-calc-box is-highlight" style={{ gridColumn: "1 / -1" }}>
            <small>
              Se a sua conversão melhorar 40%, como aconteceu com quem aplica o método
            </small>
            <strong>{brl(melhorado)} por mês</strong>
          </div>
        </div>

        <p className="jfi-calc-note">
          A conta usa os seus números, nada de achismo. A melhora de 40% vem do
          resultado que o Bruno relatou depois de 30 dias aplicando o JFV. O seu
          resultado depende da sua aplicação.
        </p>

        <a className="jfi-cta" href={CHECKOUT} target="_blank" rel="noopener noreferrer">
          Quero melhorar minha conversão
        </a>
      </div>
    </div>
  );
}

/* ============================================================
   Diagnóstico rápido: o visitante marca o que vive e recebe um
   retorno personalizado na hora.
   ============================================================ */

const sintomas = [
  "Vendo quando lembro, sem rotina fixa",
  "Travo na hora de dar o primeiro oi",
  "Desisto no primeiro não",
  "Não sei o que dizer quando o cliente trava",
  "Deixo follow-up pra depois e o cliente some",
];

const diagnosticos = [
  {
    max: 1,
    titulo: "Você já está mais perto do que imagina",
    texto:
      "Com poucos ajustes de rotina e um script pra segurar quando travar, seu mês muda de figura. O JFV foi feito exatamente pra isso.",
  },
  {
    max: 3,
    titulo: "Seu problema é método, não esforço",
    texto:
      "Você já tenta, mas falta um processo pra guiar a conversa e manter o ritmo todo dia. É exatamente isso que os seis movimentos do JFV resolvem, um degrau por vez.",
  },
  {
    max: 5,
    titulo: "Você tá trabalhando muito e vendendo por sorte",
    texto:
      "Sem rotina, sem script e sem follow-up, cada mês vira uma aposta. A boa notícia: dá pra começar a reverter isso ainda esta semana, e eu vou estar do seu lado pra isso.",
  },
];

export function DiagnosticoRapido() {
  const [marcados, setMarcados] = useState<number[]>([]);

  function alternar(indice: number) {
    setMarcados((atual) =>
      atual.includes(indice)
        ? atual.filter((i) => i !== indice)
        : [...atual, indice]
    );
  }

  const resultado =
    marcados.length === 0
      ? null
      : diagnosticos.find((d) => marcados.length <= d.max) ?? diagnosticos[2];

  return (
    <div className="jfi-block">
      <div className="jfi-card">
        <span className="jfi-eyebrow">Diagnóstico rápido</span>
        <h2 className="jfi-title">Marca aí o que acontece com você hoje</h2>
        <p className="jfi-sub">
          Sem julgamento, é só pra você ver onde está travando. Clica nas frases
          que te representam:
        </p>

        <div className="jfi-checks">
          {sintomas.map((s, i) => {
            const on = marcados.includes(i);
            return (
              <button
                key={s}
                type="button"
                className={`jfi-check ${on ? "is-on" : ""}`}
                onClick={() => alternar(i)}
                aria-pressed={on}
              >
                <span className="jfi-check-box">{on ? <Check size={14} /> : null}</span>
                {s}
              </button>
            );
          })}
        </div>

        {resultado && (
          <div className="jfi-result">
            <strong>{resultado.titulo}</strong>
            <p>{resultado.texto}</p>
            <a
              className="jfi-cta"
              href={CHECKOUT}
              target="_blank"
              rel="noopener noreferrer"
            >
              Quero resolver isso com o JFV
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
