/**
 * CATÁLOGO DE PRODUTOS — fonte única do Cardápio digital
 * ------------------------------------------------------------------
 * Regras do projeto:
 * - `price: null`       → o site mostra "Consulte" (preço ainda não informado).
 * - `description: null` → nenhuma descrição é exibida (não inventamos ingredientes).
 * - `image: null`       → placeholder identificado "Foto em breve".
 * Para adicionar um produto: coloque a foto em /public/images e inclua um item aqui.
 */
import type { CategorySlug } from "./categories";

export type Product = {
  /** Identificador único, em minúsculas e com hífens (usado em links). */
  id: string;
  name: string;
  category: CategorySlug;
  /** Subgrupo dentro da categoria, ex.: "Fatias", "Coxinhas". */
  group: string;
  description: string | null;
  /** Preço em reais (ex.: 12.5). `null` = ainda não informado. */
  price: number | null;
  image: string | null;
  imageAlt?: string;
  /** Destaque na Home / topo do cardápio. */
  featured?: boolean;
};

export const products: Product[] = [
  // ——— SOBREMESAS · Fatias ———
  {
    id: "fatia-torta-morango-ninho",
    name: "Torta de Morango com Ninho",
    category: "sobremesas",
    group: "Fatias",
    description:
      "Uma deliciosa combinação de camadas macias, recheio cremoso de Leite Ninho, morangos fresquinhos e uma generosa cobertura de chantilly. Uma sobremesa irresistível, perfeita para quem ama a combinação de morango com leite em pó!",
    price: 18,
    image: "/images/fatia-torta-morango-ninho.jpg",
    imageAlt: "Fatia de torta de morango com Ninho: massa amanteigada, creme e morangos inteiros",
    featured: true,
  },
  {
    id: "fatia-bem-casado",
    name: "Fatia Bem Casado",
    category: "sobremesas",
    group: "Fatias",
    description:
      "Uma deliciosa combinação de camadas macias e sabor irresistível! Nossa Fatia Bem Casado é preparada com massa fofinha, recheio cremoso e uma cobertura especial que completa essa experiência. Perfeita para adoçar o seu dia!",
    price: 16,
    image: "/images/fatia-bem-casado.jpg",
    imageAlt: "Fatia de bolo bem-casado com camadas de recheio, decorada com bem-casados",
  },
  {
    id: "fatia-cookie-kinder-bueno-avela",
    name: "Fatia Cookie com Kinder Bueno e Avelã",
    category: "sobremesas",
    group: "Fatias",
    description:
      "Para quem não resiste a uma sobremesa especial! Cookie recheado com creme de avelã e o sabor inconfundível de Kinder Bueno. Uma combinação marcante, cremosa e cheia de personalidade.",
    price: 20,
    image: "/images/fatia-cookie-kinder-bueno-avela.jpg",
    imageAlt: "Fatia de torta cookie com gotas de chocolate e recheio cremoso de avelã",
  },
  {
    id: "fatia-bolo-de-noiva",
    name: "Fatia Bolo de Noiva",
    category: "sobremesas",
    group: "Fatias",
    description:
      "Uma fatia de tradição e sabor para tornar seu momento ainda mais especial! Bolo de sabor marcante, textura delicada e aquele toque clássico que faz dessa sobremesa uma escolha inesquecível.",
    price: 20,
    image: "/images/fatia-bolo-de-noiva.jpg",
    imageAlt: "Fatia de bolo de noiva escuro com cobertura branca, passas e frutas cristalizadas",
  },

  // ——— BOLOS ———
  // Nomes descritivos PROVISÓRIOS (baseados nas fotos) — confirmar com a doceria.
  {
    id: "bolo-morango-ninho",
    name: "Bolo de Morango com Ninho",
    category: "bolos",
    group: "Bolos Inteiros",
    description:
      "Massa amanteigada que desmancha, camadas generosas de creme de Ninho e morangos fresquinhos escondidos em cada fatia. No topo, morangos inteiros brilhando como joias. Daqueles bolos que fazem a mesa inteira suspirar.",
    price: null,
    image: "/images/torta-morango.jpg",
    imageAlt: "Bolo de morango com Ninho fatiado, com creme e morangos inteiros por cima",
    featured: true,
  },
  {
    id: "bolo-kinder-bueno",
    name: "Bolo Kinder Bueno",
    category: "bolos",
    group: "Bolos Inteiros",
    description:
      "Para quem é apaixonado por Kinder Bueno: cobertura cremosa escorrendo pelas bordas, pedaços crocantes do chocolate por cima e farofa de biscoito ao redor. Cada fatia é um convite para fechar os olhos e repetir.",
    price: null,
    image: "/images/bolo-kinder-bueno.jpg",
    imageAlt: "Bolo com cobertura cremosa, pedaços de Kinder Bueno e farofa de biscoito de chocolate",
  },
  {
    id: "bolo-brigadeiro-beijinho",
    name: "Bolo Brigadeiro e Beijinho",
    category: "bolos",
    group: "Bolos Inteiros",
    description:
      "O encontro dos dois docinhos mais amados das festas brasileiras. Creme aveludado de chocolate, granulado por toda parte e docinhos meio brigadeiro, meio beijinho coroando cada fatia. Impossível escolher um lado.",
    price: null,
    image: "/images/bolo-brigadeiro-beijinho.jpg",
    imageAlt: "Bolo com creme de chocolate, decorado com docinhos meio brigadeiro, meio beijinho",
  },
  {
    id: "bolo-nuvem",
    name: "Bolo Nuvem",
    category: "bolos",
    group: "Minibolos",
    description:
      "Leve como o nome promete: massa de chocolate fofinha coberta por uma nuvem de creme à base de Ninho, que escorre generosa até o prato, finalizada com granulado. Cada colherada derrete na boca.",
    price: null,
    image: "/images/bolo-vulcao-chocolate.jpg",
    imageAlt: "Bolo Nuvem: bolo de chocolate coberto por creme de Ninho escorrendo e granulado",
  },
  {
    id: "minibolo-chocolate-brigadeiro",
    name: "Minibolo de Chocolate com Brigadeiro",
    category: "bolos",
    group: "Minibolos",
    description:
      "Pequeno no tamanho, gigante no sabor. Chocolate em camadas, cobertura brilhante e brigadeiros enroladinhos no topo, tudo envolto em fita como um presente. Perfeito para presentear, ou para guardar só para você.",
    price: null,
    image: "/images/minibolo-chocolate-brigadeiro.jpg",
    imageAlt: "Minibolo de chocolate com brigadeiros no topo, envolto em fita verde-água",
  },

  {
    id: "pote-supremo-ninho-brownie",
    name: "Supremo de Ninho com Brownie e Chocolate",
    category: "bolos",
    group: "Bolos no Pote",
    description:
      "Camadas e mais camadas de creme de Ninho, pedaços de brownie e chocolate, até a tampa. Cada colherada mistura o cremoso, o macio e o intenso. Supremo no nome e no sabor.",
    price: 15,
    image: "/images/pote-supremo-ninho-brownie.jpg",
    imageAlt: "Bolo no pote com camadas de creme de Ninho, brownie e chocolate",
    featured: true,
  },
  {
    id: "pote-pacoca-ninho",
    name: "Bolo no Pote Paçoca e Ninho",
    category: "bolos",
    group: "Bolos no Pote",
    description:
      "Massa amanteigada intercalada com creme de paçoca e Ninho, naquele equilíbrio viciante entre o docinho e o salgadinho. Um pote que tem gosto de infância, festa junina e vontade de mais.",
    price: 11,
    image: "/images/pote-pacoca-ninho.jpg",
    imageAlt: "Bolo no pote com massa amanteigada e creme de paçoca com Ninho",
  },
  {
    id: "pote-bem-casado",
    name: "Bolo no Pote Bem Casado",
    category: "bolos",
    group: "Bolos no Pote",
    description:
      "Todo o carinho do bem-casado em versão de colher: camadas de massa macia e creme de Ninho, finalizadas com cobertura de chocolate. Uma homenagem doce a quem ama os clássicos.",
    price: 11,
    image: "/images/pote-bem-casado.jpg",
    imageAlt: "Bolo no pote de chocolate com creme claro e cobertura de chocolate",
  },
  {
    id: "pote-pistache-ninho",
    name: "Bolo no Pote de Pistache e Ninho",
    category: "bolos",
    group: "Bolos no Pote",
    description:
      "Creme de pistache e Ninho entre camadas de massa leve, com um toque de geleia de morango que dá cor e frescor. Sofisticado, diferente e impossível de esquecer depois da primeira colherada.",
    price: 11,
    image: "/images/pote-pistache-ninho.jpg",
    imageAlt: "Bolo no pote com creme de pistache, Ninho e camada de geleia vermelha",
  },
  {
    id: "pote-chocolate-maracuja",
    name: "Bolo no Pote Chocolate com Maracujá",
    category: "bolos",
    group: "Bolos no Pote",
    description:
      "Massa de chocolate com uma camada generosa de creme de maracujá por cima: o intenso e o azedinho em harmonia perfeita. Para quem ama contrastes e não abre mão de chocolate.",
    price: 11,
    image: "/images/pote-chocolate-maracuja.jpg",
    imageAlt: "Bolo no pote de chocolate com creme de maracujá por cima",
  },
  {
    id: "pote-ninho-maracuja-morango",
    name: "Bolo no Pote Ninho com Maracujá e Geleia de Morango",
    category: "bolos",
    group: "Bolos no Pote",
    description:
      "Creme de Ninho, maracujá e geleia de morango em camadas coloridas sobre massa fofinha. Um pote cheio de frescor, cremosidade e aquele azedinho que deixa tudo mais gostoso.",
    price: 11,
    image: "/images/pote-ninho-maracuja-morango.jpg",
    imageAlt: "Bolo no pote com creme de Ninho, maracujá e geleia de morango",
  },
  {
    id: "pote-chocolate",
    name: "Bolo no Pote de Chocolate",
    category: "bolos",
    group: "Bolos no Pote",
    description:
      "Para os chocólatras de verdade: massa de chocolate e creme de chocolate, camada sobre camada, do topo ao fundo do pote. Sem distrações, só o puro prazer do chocolate.",
    price: 11,
    image: "/images/pote-chocolate.jpg",
    imageAlt: "Bolo no pote de chocolate com camadas de creme de chocolate",
  },
  {
    id: "pote-olho-de-sogra",
    name: "Bolo no Pote Olho de Sogra",
    category: "bolos",
    group: "Bolos no Pote",
    description:
      "Inspirado no docinho clássico das festas de antigamente: doce de leite, creme branco e ameixa sobre massa macia. Um sabor afetivo, de mesa de vó, em versão de colher.",
    price: 11,
    image: "/images/pote-olho-de-sogra.jpg",
    imageAlt: "Bolo no pote com doce de leite, creme branco e ameixa no topo",
  },

  // ——— SALGADOS ———
  {
    id: "coraxinha",
    name: "Coraxinha",
    category: "salgados",
    group: "Salgados",
    description:
      "A nossa coxinha em forma de coração: casquinha dourada e crocante por fora, recheio cremoso de presunto e muçarela por dentro, puxando fio a cada mordida. Feita com amor, para ser comida sem moderação.",
    price: 13,
    image: "/images/coraxinha.jpg",
    imageAlt: "Coraxinha: coxinha empanada em formato de coração, recheada com presunto e muçarela",
    featured: true,
  },
  {
    id: "coxinha-camarao",
    name: "Coxinha com Camarão",
    category: "salgados",
    group: "Salgados",
    description:
      "Coxinha recheada com camarão e a caudinha do camarão à mostra, servida com uma pipeta de azeite para você finalizar na hora. Crocante por fora, suculenta por dentro e irresistível desde a primeira mordida.",
    price: 13,
    image: "/images/coxinha-camarao.jpg",
    imageAlt: "Duas coxinhas com cauda de camarão e pipeta de molho, servidas em forminhas",
  },
  {
    id: "coxinha-camarao-queijo-reino",
    name: "Coxinha de Camarão com Queijo do Reino",
    category: "salgados",
    group: "Salgados",
    description:
      "Recheio farto de camarões com queijo do reino, envolto em massa dourada e crocante. Finalize com o azeite da pipeta e descubra por que ela é a estrela da vitrine.",
    price: 13,
    image: "/images/coxinha-camarao-queijo-reino.jpg",
    imageAlt: "Coxinha aberta recheada com camarões inteiros e queijo, finalizada com azeite na pipeta",
  },
  {
    id: "empada-camarao",
    name: "Empada de Camarão",
    category: "salgados",
    group: "Salgados",
    description:
      "Massa amanteigada que se desfaz na boca e recheio cremoso de camarão. Combina perfeitamente com um cafezinho no fim da tarde, e é difícil comer uma só.",
    price: 9,
    image: "/images/empada-camarao.jpg",
    imageAlt: "Empada de camarão partida ao meio, servida com café",
  },
  {
    id: "pastel-de-forno",
    name: "Pastel de Forno",
    category: "salgados",
    group: "Salgados",
    description:
      "Massa dourada e macia, assada no forno e finalizada com gergelim preto, guardando um recheio generoso de frango cremoso. Um salgado com gosto de casa, quentinho e impossível de comer um só.",
    price: 9,
    image: "/images/pastel-de-forno.jpg",
    imageAlt: "Dois pastéis de forno dourados, finalizados com gergelim preto",
  },
  {
    id: "sanduiche-natural",
    name: "Sanduíche Natural",
    category: "salgados",
    group: "Pães Artesanais",
    description:
      "Pão integral macio com frango desfiado cremoso, milho e folhas verdes fresquinhas. Leve, saboroso e perfeito para quem quer comer bem sem abrir mão do prazer.",
    price: 11,
    image: "/images/sanduiche-natural.jpg",
    imageAlt: "Sanduíche natural no pão integral, recheado com frango desfiado, milho e folhas verdes",
  },
  {
    id: "hot-dog-de-forno",
    name: "Hot Dog de Forno",
    category: "salgados",
    group: "Pães Artesanais",
    description:
      "Pão fofinho assado no forno, recheado com salsicha e catupiry e coberto com queijo gratinado e douradinho. Cremoso por dentro, crocante por cima: o lanche que conquista adultos e crianças na primeira mordida.",
    price: 8,
    image: "/images/hot-dog-de-forno.jpg",
    imageAlt: "Dois hot dogs de forno com cobertura de queijo gratinado",
  },

  // ——— JANTAR ———
  {
    id: "cuscuz-frango",
    name: "Cuscuz de Frango",
    category: "jantar",
    group: "Cuscuz Recheado",
    description:
      "Cuscuz nordestino recheado com frango desfiado, ovo e verdurinhas, coberto por um creme de muçarela que escorre generoso pelas bordas. Conforto em forma de jantar, do jeitinho que o Nordeste ama.",
    price: 23,
    image: "/images/cuscuz-frango.jpg",
    imageAlt: "Cuscuz recheado com frango, coberto com creme de queijo",
    featured: true,
  },
  {
    id: "cuscuz-charque",
    name: "Cuscuz de Charque",
    category: "jantar",
    group: "Cuscuz Recheado",
    description:
      "Cuscuz recheado com charque desfiada, ovo e verdurinhas, coberto com creme de muçarela derretendo. O sabor marcante do sertão em uma versão cremosa e irresistível.",
    price: 23,
    image: "/images/cuscuz-charque.jpg",
    imageAlt: "Cuscuz recheado com charque, aberto ao meio e coberto com creme de queijo",
  },
  // ——— BEBIDAS ———
  {
    id: "cafe-expresso",
    name: "Café Expresso",
    category: "bebidas",
    group: "Cafés",
    description:
      "Encorpado, aromático e com crema dourada. Curto no tamanho e intenso no sabor, é o par perfeito para qualquer doce da vitrine.",
    price: 6,
    image: "/images/cafe-expresso.jpg",
    imageAlt: "Café expresso em xícara verde de cerâmica sobre pires marrom",
  },
  {
    id: "cafe-descafeinado",
    name: "Café Descafeinado",
    category: "bebidas",
    group: "Cafés",
    description:
      "Todo o aroma e o sabor de um bom café, sem a cafeína. Para saborear a qualquer hora, inclusive no fim do dia, sem perder o sono.",
    price: 6,
    image: "/images/cafe-descafeinado.jpg",
    imageAlt: "Café descafeinado em xícara laranja sobre pires florido",
  },
  {
    id: "cafe-com-leite",
    name: "Café com Leite",
    category: "bebidas",
    group: "Cafés",
    description:
      "O clássico que abraça: café com leite quentinho, servido na caneca de vidro. Combina com tudo, especialmente com uma fatia de bolo.",
    price: 10,
    image: "/images/cafe-com-leite.jpg",
    imageAlt: "Café com leite servido em caneca de vidro",
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "bebidas",
    group: "Cafés",
    description:
      "Café, leite vaporizado, chocolate e um toque de canela que perfuma a xícara inteira. Cremoso, aveludado e reconfortante, é um carinho em forma de bebida para acompanhar a sua sobremesa preferida.",
    price: 12,
    image: "/images/cappuccino.jpg",
    imageAlt: "Cappuccino cremoso em caneca de vidro sobre pires marrom",
    featured: true,
  },
  {
    id: "cha-morango-laranja",
    name: "Chá de Morango com Laranja",
    category: "bebidas",
    group: "Chás Gelados",
    description:
      "Chá gelado vermelho e vibrante de morango com laranja, servido com muito gelo. Refrescante, perfumado e tão bonito que dá pena de beber, mas só até o primeiro gole.",
    price: 10,
    image: "/images/cha-morango-laranja.jpg",
    imageAlt: "Chá gelado vermelho de morango com laranja, servido em taça com gelo",
    featured: true,
  },
  {
    id: "ice-tea-limao",
    name: "Ice Tea com Limão",
    category: "bebidas",
    group: "Chás Gelados",
    description:
      "Chá gelado com limão, leve e refrescante, servido em taça com bastante gelo. A pausa perfeita para os dias quentes do Recife.",
    price: 10,
    image: "/images/ice-tea-limao.jpg",
    imageAlt: "Ice tea com limão servido em taça com gelo",
  },
  {
    id: "cha-verde-gengibre-limao",
    name: "Chá Verde com Gengibre e Limão",
    category: "bebidas",
    group: "Chás Gelados",
    description:
      "Chá verde gelado com o toque picante do gengibre e o frescor do limão. Revigorante, leve e cheio de personalidade.",
    price: 10,
    image: "/images/cha-verde-gengibre-limao.jpg",
    imageAlt: "Chá verde gelado com gengibre e limão, servido em taça com gelo",
  },
];

export const formatPrice = (price: number | null) =>
  price === null
    ? "Consulte"
    : price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
