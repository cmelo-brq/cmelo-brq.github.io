# cmelo-brq.github.io

Catálogo de ferramentas feitas na BRQ, para o pessoal da BRQ: <https://cmelo-brq.github.io/>

Tem ferramenta para várias tarefas do dia a dia, e não só para o Claude. As skills do Claude
são um dos tipos de ferramenta do catálogo.

Site estático para o GitHub Pages: **HTML5 + Tailwind CSS + BRQ Design System**. Não usa framework nem
build no servidor; o CSS já vai compilado em `assets/css/site.css`.

## Estrutura

```
index.html              a página (catálogo, instalação, repositórios)
404.html                página de erro do GitHub Pages
assets/css/site.css     CSS gerado pelo Tailwind (não edite à mão)
assets/js/main.js       botões "Copiar" e lista de repositórios da API do GitHub (JS puro)
assets/fonts/           Aspekta, Inter e Geist Mono (woff2, licença SIL OFL 1.1)
assets/img/             og-image.png (cartão social 1200×630), favicons
src/tailwind.css        tokens do design system (@theme) e componentes: btn, tag, mono, display
```

## Adicionar uma ferramenta

1. Em `index.html`, na seção `#ferramentas`, copie um bloco `<article>` de ferramenta e troque nome, textos,
   números, tag de categoria (`tag-roxo`, `tag-verde`, `tag-laranja` ou `tag-azul`) e links.
2. Na seção `#instalacao`, copie um card de instalação e troque os dois comandos do plugin.
3. Se usou alguma classe nova do Tailwind, gere o CSS de novo (abaixo).
4. A lista de repositórios se atualiza sozinha pela API do GitHub. Para um repositório sem descrição,
   preencha a descrição no GitHub ou em `DESCRICAO`, no `assets/js/main.js`.

## Gerar o CSS

Precisa de Node.js 18+.

```
npm install        # só na primeira vez
npm run build      # gera assets/css/site.css
npm run watch      # gera de novo a cada alteração, enquanto você edita
```

Para ver o site localmente: `npx serve .` (ou qualquer servidor estático) e abra <http://localhost:3000>.

## Cartão social (Open Graph)

As tags `og:*` e `twitter:*` estão no `<head>` do `index.html` e apontam para `assets/img/og-image.png`
(1200×630). Ao trocar a imagem, mantenha esse tamanho. LinkedIn, WhatsApp e Teams guardam o cartão em cache:
para ver a versão nova no LinkedIn, use o [Post Inspector](https://www.linkedin.com/post-inspector/).

## Publicar

Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.

---

Feito por CMelo.
