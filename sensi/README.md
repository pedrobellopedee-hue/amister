# Andezin Sensi X — site estático

Projeto preparado para publicação no **GitHub Pages**.

## Publicar

1. Crie um repositório no GitHub.
2. Envie todo o conteúdo desta pasta para a raiz do repositório (o `index.html` deve ficar na raiz).
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e a pasta `/ (root)`, depois salve.
6. Aguarde a publicação e abra a URL exibida pelo GitHub Pages.

## Estrutura

- `index.html`: página inicial.
- `css/`: estilos.
- `js/`: scripts da página e bibliotecas locais.
- `images/`: imagens.
- `fonts/`: fontes locais.
- `.nojekyll`: evita processamento Jekyll dos arquivos.
- `404.html`: fallback visual para rotas estáticas.

## Observações importantes

- A página depende de serviços externos para player de vídeo, checkout e pixels de métricas. Esses serviços continuam sendo carregados pelos endereços configurados no HTML; o GitHub Pages não hospeda nem garante a disponibilidade deles.
- Antes de divulgar, teste os vídeos, links de checkout, formulários e rastreamento no domínio publicado.
- O GitHub Pages hospeda arquivos estáticos; não executa PHP, Node.js, banco de dados ou código de servidor.
- Se o repositório for publicado em uma URL de projeto (`usuario.github.io/nome-do-repositorio/`), os recursos locais desta versão usam caminhos relativos para evitar erros de subpasta.
