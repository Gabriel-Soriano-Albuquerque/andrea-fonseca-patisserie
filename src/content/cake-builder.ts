/**
 * MONTE SEU BOLO — configuração das etapas
 * ------------------------------------------------------------------
 * A doceria trabalha com criatividade sem limites: TODAS as etapas são
 * de texto livre. As `suggestions` são apenas ideias para inspirar o
 * cliente (um toque preenche o campo) — não são uma lista fechada.
 * Para mudar uma sugestão, basta editar o texto aqui.
 */
export type StepField = {
  key: string;
  label: string;
  placeholder: string;
  suggestions?: string[];
  multiline?: boolean;
};

export type BuilderStep = {
  id: string;
  title: string;
  question: string;
  hint?: string;
  fields: StepField[];
};

export const builderSteps: BuilderStep[] = [
  {
    id: "ocasiao",
    title: "Ocasião",
    question: "Qual é a celebração?",
    fields: [
      {
        key: "ocasiao",
        label: "Ocasião",
        placeholder: "Ex.: aniversário de 5 anos da Alice",
        suggestions: ["Aniversário", "Casamento", "Batizado", "Chá revelação", "Festa infantil", "Evento especial"],
      },
    ],
  },
  {
    id: "tamanho",
    title: "Tamanho",
    question: "Para quantas pessoas?",
    hint: "Fazemos bolos de qualquer tamanho. Se souber o número de convidados, nos ajuda muito.",
    fields: [
      {
        key: "tamanho",
        label: "Tamanho ou número de pessoas",
        placeholder: "Ex.: cerca de 30 pessoas, dois andares",
        suggestions: ["Pequeno", "Médio", "Grande", "Mais de um andar", "Ainda não sei"],
      },
    ],
  },
  {
    id: "massa",
    title: "Massa",
    question: "Qual massa você imagina?",
    hint: "Pode pedir qualquer sabor — as opções abaixo são só ideias.",
    fields: [
      {
        key: "massa",
        label: "Massa",
        placeholder: "Ex.: massa amanteigada de baunilha",
        suggestions: ["Baunilha", "Chocolate", "Red velvet", "Cenoura", "Quero uma sugestão"],
      },
    ],
  },
  {
    id: "recheio",
    title: "Recheio",
    question: "E o recheio?",
    hint: "Pode combinar mais de um sabor.",
    fields: [
      {
        key: "recheio",
        label: "Recheio",
        placeholder: "Ex.: Ninho com morango e brigadeiro",
        suggestions: ["Ninho", "Brigadeiro", "Doce de leite", "Morango", "Maracujá", "Pistache", "Quero uma sugestão"],
      },
    ],
  },
  {
    id: "cobertura",
    title: "Cobertura",
    question: "Como deve ser a cobertura?",
    fields: [
      {
        key: "cobertura",
        label: "Cobertura",
        placeholder: "Ex.: chantininho com flores naturais",
        suggestions: ["Chantininho", "Buttercream", "Ganache", "Naked cake", "Quero uma sugestão"],
      },
    ],
  },
  {
    id: "design",
    title: "Tema e design",
    question: "Conte como você imagina o bolo",
    fields: [
      {
        key: "tema",
        label: "Tema",
        placeholder: "Ex.: jardim encantado, fundo do mar, minimalista",
      },
      {
        key: "cores",
        label: "Paleta de cores",
        placeholder: "Ex.: rosa claro, verde-água e dourado",
      },
      {
        key: "estilo",
        label: "Estilo de decoração e acabamento",
        placeholder: "Ex.: flores de açúcar, topo personalizado, macarons",
        multiline: true,
      },
      {
        key: "frase",
        label: "Nome ou frase no bolo",
        placeholder: "Ex.: Feliz 5 anos, Alice",
      },
    ],
  },
  {
    id: "referencias",
    title: "Referências",
    question: "Tem alguma inspiração?",
    hint: "Fotos de referência ajudam muito! Você poderá enviá-las pelo WhatsApp logo após mandar o pedido.",
    fields: [
      {
        key: "referencias",
        label: "Descreva suas referências (opcional)",
        placeholder: "Ex.: vi um bolo no Instagram de vocês com flores brancas e gostei muito",
        multiline: true,
      },
    ],
  },
  {
    id: "data",
    title: "Data",
    question: "Para quando é o bolo?",
    hint: "Encomende com pelo menos 3 dias de antecedência. A retirada é feita na loja, de segunda a sábado, das 11h às 20h, e a disponibilidade da data é confirmada pela nossa equipe.",
    fields: [],
  },
];

/** Faixas de horário para retirada (loja aberta das 11h às 20h). */
export const periodOptions = ["11h às 14h", "14h às 17h", "17h às 20h"];
