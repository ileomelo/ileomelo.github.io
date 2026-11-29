# Leonardo Melo · Portfólio de Dados

Portfólio de análise de dados e BI em português do Brasil. A página reúne cinco projetos de dashboards, análise exploratória e engenharia de dados, além de competências e canais de contato.

## Arquivos

```text
.
├── .nojekyll
├── 404.html
├── README.md
├── index.html
├── assets/
│   └── favicon.svg
├── css/
│   └── styles.css
└── js/
    ├── main.js
    └── projects.js
```

## Visualizar e editar

1. Na raiz do repositório, execute `python -m http.server 8000`.
2. Abra [http://localhost:8000](http://localhost:8000).
3. Edite o array em `js/projects.js` para incluir ou alterar projetos. Execute `node js/projects.js` para sincronizar os cards estáticos do `index.html`.
4. Execute `node js/projects.js --check` para conferir a sincronização.

O GitHub Pages serve os arquivos diretamente. O HTML já inclui todos os cards para leitura sem JavaScript. Os filtros, a entrada da headline e o cursor são melhorias progressivas. O movimento de rolagem usa GSAP e ScrollTrigger 3.12.7 e Lenis 1.3.11 via jsDelivr. O CSS respeita `prefers-reduced-motion`, e a página continua navegável se o CDN ou as fontes estiverem indisponíveis.

## Publicar no GitHub Pages

1. Faça commit dos arquivos atualizados e envie o commit para a branch `main` do repositório `ileomelo/ileomelo.github.io`.
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Em **Branch**, selecione **main** e **/ (root)**. Clique em **Save**.
5. Confira o deploy em **Actions** e abra o endereço em **Settings → Pages**. A URL esperada é [ileomelo.github.io](https://ileomelo.github.io/). [Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Campos pendentes

- **Artigos** — títulos e URLs.
- **LinkedIn** — URL do perfil público.
