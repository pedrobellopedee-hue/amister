# Drama Flix

App estático em português para GitHub Pages. Os arquivos na raiz funcionam sem compilação, npm ou TypeScript. A versão entregue tem 57 fichas. São 50 séries, cinco novelinhas em vídeo único e dois filmes românticos asiáticos. O destaque inicial é **A Vida Secreta do Meu Marido Bilionário**, já presente no material original.

## Antes de receber tráfego pago

- Os três links de pagamento foram preservados. Confirme na Lowify se cada produto entrega acesso ao catálogo ampliado pelo prazo indicado. A descrição original cobria quatro filmes. O app não alterou produtos, preços, webhooks ou a área de membros.
- A tela de compra é uma barreira da interface. Não autentica compradores, confirma Pix, concede acesso ou expira planos. Uma entrega protegida exige validação no servidor, uma sessão por comprador e mídia autorizada para cada acesso. Não use o link de retorno do checkout como comprovante.
- Confira a autorização de exibição comercial dos vídeos, capas e metadados e as condições dos players. Verifique anúncios de terceiros, política de privacidade, consentimento para medições e suporte ao comprador. Os embeds podem carregar anúncios ou medições externas. Este projeto não controla os menus, a reprodução interna nem eventuais atalhos oferecidos por esses players.
- Teste som, tela cheia e o fim de um capítulo no Android e no iPhone. Simule uma compra no ambiente de teste da plataforma antes de ativar campanhas. A entrega paga e os vídeos remotos não foram validados de ponta a ponta.
- O histórico e os contadores são do aparelho. Sem métricas nacionais, a vitrine usa seleção editorial e ordenação local. “TOP 1” só aparece depois de uma abertura, para o líder do aparelho. O rótulo “Dublado” se restringe aos quatro títulos com essa informação. A disponibilidade de idiomas dos demais pode variar.

## Abrir e publicar

Para uso local, na pasta descompactada, rode `python3 -m http.server 8080` e abra [o app local](http://localhost:8080). O HTML avulso de demonstração contém as mídias de capa e funciona sem servidor. Os vídeos sempre precisam de rede.

Para manter a hospedagem do projeto original, publique o conteúdo da pasta na raiz do repositório. Preserve `.nojekyll` e o `CNAME` se o domínio continuar sendo `dramascomflix.online`. Revise os links, a configuração de domínio e os produtos antes de trocar a versão publicada. Nada foi publicado automaticamente.

## Conteúdo e atualização

O serviço `assets/js/catalog.js` é compartilhado pelo navegador e pelas ferramentas de manutenção. Os dois feeds contêm IDs do TMDB, sem nomes, classificação, áudio ou episódios. O site usa um catálogo local revisado e sincronizado antes da publicação. Dessa forma cada visita faz uma requisição ao catálogo local e não milhares de buscas na API.

- Os feeds de disponibilidade são [filmes](https://mgeb.space/api/movie) e [séries](https://mgeb.space/api/series).
- O cruzamento utilizou os IDs enviados e os [índices diários do TMDB](https://developer.themoviedb.org/docs/daily-id-exports) de 17 de dezembro de 2026, com conferência das fichas selecionadas no MegaEmbed. As capas locais derivam das imagens de catálogo do TMDB e das quatro capas originais. O TMDB não certifica nem endossa o produto.
- A busca e curadoria consideram títulos, nomes alternativos, origens, gêneros, temas, palavras-chave e sinopses. O filtro de exclusão tem precedência. Títulos novos exigem ficha revisada com `reviewed` igual a `true`, ID e tipo corretos, capa e temporadas reais. Isso impede que uma comédia genérica ou um homônimo entre só por conter “CEO”.
- A lista de prioridades em `catalog.js` contempla os nove nomes pedidos. Não se confirmaram as outras oito correspondências com as listas disponíveis. Não há fichas fictícias ou episódios inventados.
- Para atualizar a disponibilidade com Node 20 ou superior, rode `node tools/sincronizar.cjs`. Para usar arquivos locais, rode `node tools/sincronizar.cjs /pasta/com/os/json` com os dois arquivos originais. A rotina consulta os feeds uma única vez, limita a espera e preserva a versão anterior em caso de falha. Não publica nada e não exige chaves. Se necessário, atualize as listas de episódios em `data/catalog.json` após conferência. Os feeds não trazem as temporadas.
- Para conferir a curadoria e as regras, rode `node tools/verificar.cjs`. Ao modificar artes sem trocar o nome de arquivo, troque a constante de versão do cache em `sw.js`.
- As fontes DM Sans e Playfair Display estão no pacote, com as licenças em `assets/fonts`.

## Episódios e pagamento

A propriedade `site.freeEpisodes` define o total gratuito por série, somando todas as temporadas. Com o valor 3, o episódio 4 abre a oferta, inclusive em links diretos. O número não se reinicia a cada temporada. Filmes e novelinhas que chegaram em vídeo único usam a configuração `site.previewSeconds`, de 90 segundos.

A oferta dá destaque ao plano de 1 mês por R$ 10. Também há 24 horas por R$ 5 e vitalício por R$ 19,90. O botão fixo atualiza destino e preço junto com o rádio selecionado. Os parâmetros `utm_*`, `fbclid`, `gclid` e `src` acompanham a compra sem trocar o identificador do produto.

O player HTML de vídeo direto usa o evento `ended` para avançar e apresentar a oferta após o último capítulo livre. Para séries com arquivos de vídeo próprios, o campo opcional `videoFiles` recebe uma matriz de URLs por temporada e episódio, na mesma ordem de `seasons`. Cadastre apenas os arquivos gratuitos. Nunca exponha endereços premium em arquivos públicos.

O iframe do MegaEmbed não documenta um evento de fim que a página hospedeira possa usar. O acesso pelo app é bloqueado no toque em “Desbloquear” ou no número do episódio. Não há cronômetro artificial para os episódios gratuitos. No caso de vídeos únicos externos, a janela de prévia conta 90 segundos após o carregamento, inclusive se o player estiver pausado. Para vídeos MP4, o limite acompanha o tempo da mídia.

## Campanhas e testes

A planilha CSV `links-anuncios.csv` contém um link direto por história e uma sugestão de UTM. Use esses endereços somente depois da publicação no domínio correto. O parâmetro `v=a` mantém o botão principal “Assistir Grátis Agora”. A alternativa `v=b` usa “Começar grátis” e destaca o preço inicial. O botão para copiar o link remove os dados da campanha.

Os códigos já existentes do Meta Pixel e LowTrack continuam restritos ao domínio original. A versão HTML de demonstração não inicia esses rastreadores. A abertura do iframe registra `PreviewOpen` separadamente da reprodução confirmada de um vídeo nativo, `PreviewPlay`. Há ainda `PageView`, `ViewContent`, `PreviewLocked` e `InitiateCheckout`. A confirmação de compra continua fora do front-end.

O teste de interface utilizou Chromium em 12 larguras de 320 a 1.920 pixels, respostas locais para os players e interceptação do checkout antes de sair do navegador. Foram verificados os botões de episódio, as três ofertas, os parâmetros de campanha, a troca de temporada, o bloqueio, a retomada do vídeo direto, a busca, as capas alternativas e a resposta a falhas. A verificação não mede taxa de conversão nem disponibilidade real de cada mídia.
