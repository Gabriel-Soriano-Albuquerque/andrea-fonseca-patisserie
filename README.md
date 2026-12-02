<div align="center">

<img src="public/brand/logo-andrea-fonseca-transparente.png" alt="Andréa Fonseca Pâtisserie" width="260" />

# Andréa Fonseca Pâtisserie: site institucional e cardápio digital

Site de uma confeitaria real do Espinheiro, em Recife. Apresenta a marca, mostra o cardápio e direciona os pedidos para iFood, 99Food e WhatsApp.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-A11y_100_·_SEO_100-0B6F67)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

**[🌐 Ver site ao vivo: www.andreafonsecapatisserie.com.br](https://www.andreafonsecapatisserie.com.br)**
</div>

<p align="center">
  <img src="docs/screenshots/home.webp" alt="Página inicial do site" width="100%" />
</p>

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Telas](#telas)
- [Stack](#stack)
- [Arquitetura e decisões técnicas](#arquitetura-e-decisões-técnicas)
- [Qualidade: performance, acessibilidade e SEO](#qualidade-performance-acessibilidade-e-seo)
- [Segurança](#segurança)
- [Como rodar](#como-rodar)
- [Como editar o conteúdo](#como-editar-o-conteúdo)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Próximos passos](#próximos-passos)

---

## Sobre o projeto

A **Andréa Fonseca Pâtisserie** abriu as portas em outubro de 2026. Antes do site, os pedidos estavam espalhados entre balcão, iFood, 99Food, Instagram e WhatsApp, sem um lugar único que apresentasse a marca e o cardápio.

O site foi pensado com três objetivos de negócio:

1. **Apresentar a marca** com uma identidade visual sofisticada e coerente com a logo.
2. **Direcionar pedidos** para os canais que a doceria já usa (iFood, 99Food e WhatsApp), sem criar um sistema de pagamento próprio.
3. **Facilitar orçamentos de bolos personalizados**, que antes exigiam longas conversas de ida e volta no WhatsApp.

O projeto foi desenvolvido do briefing à entrega, com validação a cada etapa junto à cliente.

---

## Funcionalidades

| Área | Destaques |
|---|---|
| **Home** | Banner com moldura em arco, atalhos de delivery, categorias do cardápio, prévia da história, nota do Google e chamadas para encomenda. |
| **Cardápio digital** | 33 produtos em 5 categorias, filtros fixos com contagem por categoria, URL compartilhável (`?categoria=`), detalhe do produto em `<dialog>` nativo e **preço de balcão** sinalizado. |
| **Monte seu bolo** | Assistente em 8 etapas com campos livres e sugestões. No fim, gera uma **mensagem de WhatsApp pré-preenchida** com o pedido completo. O calendário respeita a antecedência mínima (3 dias) e bloqueia domingos. |
| **Encomendas** | Kits de festa com galeria, lista de itens e pedido de orçamento por kit. |
| **Delivery** | Cartões para iFood, 99Food e WhatsApp nas cores de cada marca. |
| **Sobre nós** | História real da doceria em uma linha do tempo animada. |
| **Contato** | Mapa do Google incorporado, horário, telefone e todos os canais. |
| **Avaliações** | Nota e total de avaliações do Google, com atualização automática opcional via Places API. |
| **Global** | Cabeçalho inteligente (compacta, some e reaparece com a rolagem), barra de pedidos fixa no celular, botão flutuante de WhatsApp e rodapé completo. |

---

## Telas

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/cardapio.webp" alt="Cardápio com filtros por categoria" /><br/><sub><b>Cardápio:</b> filtros fixos e cards com preço de balcão</sub></td>
    <td width="50%"><img src="docs/screenshots/dialog.webp" alt="Detalhe do produto" /><br/><sub><b>Detalhe do produto:</b> pedido por WhatsApp, iFood ou 99Food</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/builder.webp" alt="Montador de bolo personalizado" /><br/><sub><b>Monte seu bolo:</b> 8 etapas, com resumo lateral em tempo real</sub></td>
    <td width="50%"><img src="docs/screenshots/sobre.webp" alt="Linha do tempo da história" /><br/><sub><b>Sobre nós:</b> linha do tempo da trajetória</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/mobile.webp" alt="Versão mobile: home, cardápio e delivery" width="90%" /><br/>
  <sub><b>Mobile-first:</b> barra de pedidos fixa, botões grandes e cardápio em lista</sub>
</p>

---

## Stack

| Camada | Tecnologia | Por quê |
|---|---|---|
| Framework | **Next.js 15** (App Router) | Geração estática (SSG) para velocidade e SEO, `next/image`, Metadata API, sitemap e robots nativos |
| UI | **React 19** + **TypeScript** (strict) | Componentes tipados e reutilizáveis |
| Estilo | **Tailwind CSS v4** | Tokens de design via `@theme`, sem CSS morto |
| Ícones | **Lucide** + SVGs de marca (Simple Icons, CC0) | Leves e consistentes |
| Fontes | **Cormorant Garamond** + **Manrope** (self-hosted via Fontsource) | Sem requisições a terceiros |
| Dados externos | **Google Places API (New)**, opcional | Nota e total de avaliações atualizados uma vez por dia |
| Deploy | **Vercel** | HTTPS, CDN e deploy a cada push |

---

## Arquitetura e decisões técnicas

### 1. Conteúdo separado do código
Todo o conteúdo editável fica em `src/content/`, em arquivos TypeScript tipados: produtos, preços, horários, links, textos da história e kits. Alguém sem experiência em React consegue atualizar o cardápio mudando uma linha. A camada também está pronta para migrar para um CMS headless, como Sanity ou Keystatic, sem reescrever as páginas.

### 2. Regra de "nenhum dado inventado"
Campos sem informação real são `null`, e a interface reage a isso:
- link de delivery `null` → o botão **não é renderizado**;
- `price: null` → o card mostra **"Consulte"**;
- avaliações vazias → a seção de depoimentos não aparece.

Assim, o site nunca exibe um botão quebrado nem uma informação falsa.

### 3. Pedido sem backend
Não há carrinho nem pagamento. Toda ação de compra gera um link `wa.me` com **mensagem pré-preenchida e codificada** (`encodeURIComponent`) ou abre o app de delivery. O resultado é custo zero de infraestrutura, nenhum dado pessoal armazenado e uma superfície de ataque mínima.

### 4. Identidade visual como sistema
A paleta foi **extraída da logo original**, com variações "deep" calculadas para garantir contraste WCAG AA em textos e botões. Os padrões visuais (moldura em arco, borda em festonê e florais em aquarela) são componentes reutilizáveis (`<Scallop />`, `rounded-arch`, `<PageHero />`).

### 5. Componentes acessíveis por padrão
- Detalhe do produto em `<dialog>` nativo: foco preso, `Esc` e backdrop sem bibliotecas.
- Animações de entrada com `IntersectionObserver` e respeito a `prefers-reduced-motion`. Sem JavaScript, o conteúdo continua visível.
- Link "Pular para o conteúdo", `aria-current`, `aria-pressed`, `aria-live` no montador e textos alternativos descritivos em todas as fotos.

### 6. Integração resiliente com o Google
`src/lib/google-rating.ts` consulta a Places API **no servidor** (a chave nunca vai para o navegador), guarda o resultado em cache por 24 h com ISR e, se a API falhar ou não houver chave, usa os valores salvos. A seção nunca quebra.

---

## Qualidade: performance, acessibilidade e SEO

Auditoria com o **Lighthouse 12** (simulação mobile), em build de produção:

| Página | Performance | Acessibilidade | Boas práticas | SEO |
|---|:---:|:---:|:---:|:---:|
| Home | 93 | **100** | **100** | **100** |
| Cardápio | 90 | **100** | **100** | **100** |
| Sobre nós | 94 | **100** | **100** | **100** |
| Contato | 94 | **100** | **100** | **100** |
| Encomendas | 82 | **100** | **100** | **100** |

**Otimizações aplicadas a partir da auditoria:**
- Remoção da animação de opacidade nos elementos de LCP. O LCP caiu de 4,1 s para 2,6 s na Home.
- Imagens decorativas sem `priority` quando ficam ocultas no mobile.
- `browserslist` moderno para eliminar polyfills legados.
- Ajustes de contraste e de nomes acessíveis apontados pelo axe.

**SEO local:** metadados por página, Open Graph, `sitemap.xml`, `robots.txt` e **JSON-LD `Bakery`** com endereço, telefone, redes sociais e horário (`openingHoursSpecification`), apenas com dados confirmados pela cliente.

---

## Segurança

Cabeçalhos HTTP aplicados a todas as rotas (`next.config.ts`):

| Cabeçalho | Proteção |
|---|---|
| `Content-Security-Policy` | Restringe scripts, imagens, conexões e frames a origens conhecidas; `object-src 'none'`; `frame-ancestors 'none'` |
| `Strict-Transport-Security` | HTTPS obrigatório por 2 anos (`preload`) |
| `X-Frame-Options: DENY` | Clickjacking |
| `X-Content-Type-Options: nosniff` | MIME sniffing |
| `Referrer-Policy` | Não vaza URLs completas para sites externos |
| `Permissions-Policy` | Câmera, microfone, geolocalização, pagamento e USB desativados |
| `Cross-Origin-Opener/Resource-Policy` | Isolamento de origem |

Outras medidas:
- `poweredByHeader: false`, para não expor a tecnologia do servidor.
- Dependência vulnerável (**PostCSS**, advisory GHSA-qx2v-qp2m-jg93) corrigida com `overrides` no `package.json`, sem forçar um upgrade major do Next.js.
- Limite de tamanho (`maxLength`) nos campos do montador, para evitar links de WhatsApp abusivos.
- Segredos apenas em `.env.local`, fora do controle de versão (`.env.example` documenta as variáveis).
- Todos os links externos usam `rel="noopener noreferrer"`.

---

## Como rodar

**Pré-requisitos:** Node.js 18.18 ou superior.

```bash
git clone https://github.com/Gabriel-Soriano-Albuquerque/andrea-fonseca-patisserie.git
cd andrea-fonseca-patisserie
npm install
npm run dev          # http://localhost:3000
```

Build de produção:

```bash
npm run build && npm start
```

### Variáveis de ambiente (opcionais)

Copie `.env.example` para `.env.local`:

| Variável | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Domínio de produção (canonical, sitemap, Open Graph, JSON-LD) |
| `GOOGLE_PLACES_API_KEY` | Ativa a atualização automática da nota do Google |
| `GOOGLE_PLACE_ID` | Opcional. Sem ele, o lugar é buscado por nome e endereço |

---

## Como editar o conteúdo

| Quero mudar… | Arquivo |
|---|---|
| Produtos, preços e descrições | `src/content/products.ts` |
| Categorias do cardápio | `src/content/categories.ts` |
| Endereço, horário, WhatsApp, links de delivery | `src/content/site.ts` |
| Kits de festa | `src/content/special-orders.ts` |
| Etapas e sugestões do "Monte seu bolo" | `src/content/cake-builder.ts` |
| História e linha do tempo | `src/content/about.ts` |
| Fotos | `public/images/` |

---

## Estrutura de pastas

```
src/
├─ app/                     # Rotas (App Router)
│  ├─ page.tsx              # Home
│  ├─ cardapio/             # Cardápio digital
│  ├─ bolos-personalizados/ # Montador de bolo
│  ├─ encomendas/  delivery/  sobre/  contato/  avaliacoes/
│  ├─ layout.tsx            # Header, footer, metadados globais, JSON-LD
│  ├─ sitemap.ts  robots.ts
│  └─ icon.png  apple-icon.png
├─ components/
│  ├─ brand/                # Logo, ícones de marca, festonê
│  ├─ cake-builder/         # Assistente "Monte seu bolo"
│  ├─ delivery/             # Botões de iFood / 99Food / WhatsApp
│  ├─ home/                 # Seções da página inicial
│  ├─ layout/               # Header, Footer, barra mobile, WhatsApp flutuante
│  ├─ menu/                 # Cardápio: filtros, card, diálogo
│  └─ ui/                   # Button, Container, Reveal, PageHero…
├─ content/                 # Conteúdo editável (fonte única de verdade)
└─ lib/                     # JSON-LD, integração com Google, utilitários
```

---

## Próximos passos

- [ ] Painel de edição (CMS headless) para a equipe atualizar o cardápio sem código
- [ ] Fotos próprias para todos os kits de festa
- [ ] Depoimentos selecionados do Google na página de avaliações
- [ ] Analytics com respeito à privacidade (Vercel Analytics / Plausible)

---

<div align="center">

Desenvolvido por **[Gabriel Soriano Albuquerque](https://github.com/Gabriel-Soriano-Albuquerque)**

<sub>Fotos dos produtos: Andréa Fonseca Pâtisserie. Algumas imagens dos kits de festa são de referência (Pexels, licença livre).<br/>
Marca e logotipo © Andréa Fonseca Pâtisserie. Todos os direitos reservados.</sub>

</div>
