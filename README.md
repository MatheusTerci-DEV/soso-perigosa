# Para Soso — um livro de você

Livro interativo para o aniversário de 19 anos da Sophia, em 20/12/2026. Feito em HTML, CSS e JavaScript, sem dependências de instalação. A experiência começa com a capa fechada, que abre com animação. Todo o conteúdo fica dentro do livro.

O formato foi pensado para iPhone 13 e 14 em retrato (390 × 844 px de referência). O livro exibe uma página por vez, utiliza a altura efetivamente visível e adapta as fotos e o bolo para preservar a leitura de cada mensagem inteira. A prévia no computador mantém o formato vertical do celular.

## Abrir

Abra `index.html` no navegador. Para usar o servidor local sem instalar dependências, execute `node server.cjs` e acesse `http://127.0.0.1:4174`.

## Interações

- Capa azul com o retrato da Soso, abertura animada e retorno à capa por “Fechar”.
- Onze páginas: cinco de fotos, quatro de vídeos intercalados entre as lembranças, uma de cartinhas e uma de aniversário. Cada folha ocupa a largura do livro e vira em perspectiva 3D, tanto ao avançar quanto ao voltar.
- A primeira página demonstra o gesto de arrastar a ponta dobrada. Puxe a estrelinha com um gesto curto, inclusive diagonal, ou deslize horizontalmente em qualquer parte do papel para folhear. A página acompanha o dedo e revela a próxima lembrança com estrelas e iluminação. Também é possível tocar na ponta para virar. O gesto pode ser cancelado com um movimento de volta e os indicadores mostram o progresso.
- As sete fotos foram incorporadas ao projeto. Toque em uma foto para ampliar e ver sua legenda.
- Cada vídeo tem sua própria página, com uma capa extraída do arquivo e uma mensagem. Ao tocar na capa, o vídeo abre com controles nativos no celular. Se o carregamento via streaming falhar, o site tenta carregar o arquivo inteiro para reprodução.
- Três envelopes animados revelam desejos de aniversário em cartinhas acessíveis, com fechamento por Escape.
- Toque no bolo de aniversário ou em “Apagar a vela e fazer um pedido” para apagar a chama, comemorar com confetes e revelar a mensagem final. Todas as animações respeitam a preferência de movimento reduzido.

As fotos, os vídeos e as respectivas capas ficam em `media/`. As imagens também estão agrupadas em `media-images.js`, para ficarem disponíveis antes de virar as páginas. A prévia de autoria, acessível em `http://127.0.0.1:4174/?editar=1`, também permite personalizar os textos e substituir fotos localmente. Essas alterações de prévia ficam apenas no navegador do autor.

## Personalizar a versão final

As páginas e as cartinhas ficam em `app.js`; cores e composição em `styles.css`. O nome e a data estão em `index.html` e `app.js`. Novas fotos e vídeos podem ser adicionados em `media/` e incluídos na lista de páginas do álbum. Execute `node build-media.cjs` após alterar as fotos ou capas para atualizar `media-images.js`.

As fontes do Google Fonts são opcionais: sem internet, o layout usa as fontes alternativas do sistema. Nenhuma foto é enviada a um servidor ao usar o seletor local.

## Publicar no GitHub Pages

O projeto é um site estático e pode ser publicado diretamente pela branch `main`, na pasta raiz (`/`). No repositório do GitHub, abra **Settings → Pages**, selecione **Deploy from a branch**, escolha `main` e `/(root)` e salve. O arquivo `.nojekyll` permite servir os arquivos HTML, CSS, JavaScript e mídias diretamente.
