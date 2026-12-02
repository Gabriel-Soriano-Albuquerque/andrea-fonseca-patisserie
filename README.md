# Andréa Fonseca Pâtisserie — site

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Lucide.

## Rodar

```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm start
```

### Variáveis de ambiente

| Variável | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Domínio de produção (SEO, sitemap, Open Graph, JSON-LD). Ex.: `https://www.andreafonsecapatissier.com.br` |
| `NEXT_PUBLIC_SHOW_PENDING` | `true` só para revisão: mostra marcadores "link pendente" onde ainda faltam dados. **Não usar em produção.** |

## Onde editar o conteúdo

Tudo fica em `src/content/`:

| Arquivo | O que contém |
|---|---|
| `site.ts` | Nome, endereço, WhatsApp, Instagram, **links do iFood e 99**, link do Google, **horários** |
| `categories.ts` | Categorias do cardápio (e fotos de cada uma) |
| `about.ts` | Textos da história (provisórios: `isProvisional: true`) |
| `reviews.ts` | Somente avaliações reais; com a lista vazia, a seção não aparece |
| `navigation.ts` | Itens do menu e do rodapé |

**Regra do projeto:** campo `null` significa dado ainda não informado. O botão ou a informação correspondente não aparece no site até ser preenchido. Nada é inventado.

## Marca

`public/brand/`: recortes **sem alteração** do arquivo original enviado (logo, florais, banner).
São versões provisórias com fundo creme. Substitua pelos arquivos transparentes exportados do arquivo-fonte.

## Páginas

Home · Cardápio · Bolos personalizados (montador → WhatsApp) · Encomendas · Delivery · Sobre nós · Contato · Avaliações.

## Conteúdo extra

| Arquivo | O que contém |
|---|---|
| `src/content/products.ts` | Cardápio (preço de balcão; `null` = "Consulte") |
| `src/content/special-orders.ts` | Kits de festa da página Encomendas |
| `src/content/cake-builder.ts` | Etapas e sugestões do "Monte seu bolo" |

## Segurança e qualidade

Cabeçalhos de segurança (CSP, HSTS, etc.) em `next.config.ts`. Lighthouse: Acessibilidade, Boas práticas e SEO = 100.
