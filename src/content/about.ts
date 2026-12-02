/**
 * NOSSA HISTÓRIA — texto oficial enviado pela doceria.
 * Para editar, altere os textos abaixo (a página /sobre e a prévia
 * da Home são montadas a partir daqui).
 */
export const about = {
  isProvisional: false,

  /** Prévia exibida na Home. */
  teaser: {
    eyebrow: "Nossa história",
    title: "Um sonho que cresceu com amor, dedicação e perseverança",
    text: "Tudo começou em 2007, com bolos feitos em casa para a cantina escolar. Uma barraca de doces, muitas encomendas e cursos depois, a Andréa Fonseca Pâtisserie abriu suas portas em outubro de 2026.",
  },

  /** Foto real da proprietária. */
  image: "/images/andrea-fonseca-chef.jpg" as string | null,

  intro: {
    title: "Nossa história",
    subtitle: "Um sonho que cresceu com amor, dedicação e perseverança.",
    paragraphs: [
      "Toda grande história começa com um sonho. A de Andréa Fonseca começou muito antes de existir uma loja, uma vitrine ou uma marca. Começou com o amor pela cozinha, o carinho em preparar doces e o desejo de transformar esse talento em algo especial.",
    ],
  },

  /** Linha do tempo (os textos são os da história original). */
  timeline: [
    {
      mark: "2006",
      title: "O começo de tudo",
      text: "Andréa viveu a alegria de se tornar mãe pela primeira vez. Naquela época, conciliava a maternidade com o trabalho em uma empresa, enfrentando os desafios de uma rotina que nem sempre era fácil. Mas, mesmo em meio às dificuldades, havia um sonho que continuava vivo.",
    },
    {
      mark: "2007",
      title: "Os primeiros bolos",
      text: "Começou a fazer bolos em casa para vender na cantina escolar de seu esposo. O que parecia ser apenas uma pequena atividade foi despertando algo muito maior: uma verdadeira paixão pela confeitaria e pela panificação.",
    },
    {
      mark: "Formação",
      title: "Talento, técnica e conhecimento",
      text: "Com o passar do tempo, Andréa foi descobrindo seu talento, aperfeiçoando suas técnicas e buscando conhecimento. Investiu em sua formação profissional, participando de cursos e experiências em diferentes lugares, como Recife, Santa Catarina e Aracaju.",
    },
    {
      mark: "Passo a passo",
      title: "Da barraca às encomendas",
      text: "Teve uma pequena e simples barraca de doces, onde vendia seus produtos com amor e alegria. Depois, passou a trabalhar com encomendas, produzindo em casa bolos e kits de festas, sempre com dedicação e determinação para conquistar cada cliente.",
    },
    {
      mark: "O sonho",
      title: "A doceria, do início ao fim",
      text: "Depois de muito trabalho, noites dedicadas à produção e dias de esforço incansável, surgiu a oportunidade tão esperada: ter sua própria confeitaria. Com a ajuda e o apoio de sua família, especialmente de seu esposo e de seus três filhos, Andréa construiu a doceria do início ao fim. Cada etapa representava uma conquista, cada desafio superado aproximava ainda mais aquele sonho da realidade.",
    },
    {
      mark: "25/10/2026",
      title: "Portas abertas",
      text: "Em 25 de outubro de 2026, a Andréa Fonseca Pâtisserie abriu suas portas.",
      highlight: true,
    },
  ],

  today:
    "Hoje, a confeitaria reúne tudo aquilo que fez parte dessa caminhada: bolos, doces, salgados, pães artesanais e cafés, além de bolos personalizados e kits de festas preparados sob encomenda.",

  /** Compromisso com o cliente (palavras da própria doceria). */
  commitment: {
    text: "Mais do que oferecer produtos, queremos proporcionar momentos especiais, despertar boas lembranças e levar carinho a cada pessoa que escolhe fazer parte da nossa história.",
    pillars: [
      { title: "Dedicação", text: "Cada receita carrega um pouco de dedicação." },
      { title: "Confiança", text: "Cada encomenda representa uma confiança." },
      { title: "Gratidão", text: "Cada cliente é parte dessa conquista." },
    ],
  },

  closing: {
    signature: "Andréa Fonseca Pâtisserie.",
    text: "De um pequeno sonho, nasceu uma história feita de amor, coragem e sabor.",
  },
};
