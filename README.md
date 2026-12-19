# Para Soso — um livro de você

Livro interativo para o aniversário de 19 anos da Sophia, em 20/12/2026. Feito em HTML, CSS e JavaScript, sem dependências de instalação. A experiência começa com a capa fechada, que abre com animação. Todo o conteúdo fica dentro do livro.

O formato foi pensado para iPhone 13 e 14 em retrato (390 × 844 px de referência). O livro exibe uma página por vez, usa a altura disponível no navegador, respeita as áreas seguras da tela e mantém os controles de navegação ao alcance do polegar. Textos mais longos podem ser rolados dentro da folha. A prévia no computador mantém o formato vertical do celular.

## Abrir

Abra `index.html` no navegador. Para usar o servidor local sem instalar dependências, execute `node server.cjs` e acesse `http://127.0.0.1:4174`.

## Interações

- Capa azul com o retrato da Soso, abertura animada e retorno à capa por “Fechar”.
- Oito páginas: cinco de fotos, uma de vídeos, uma de cartinhas e uma de aniversário. Cada folha ocupa a largura do livro e vira em perspectiva 3D, tanto ao avançar quanto ao voltar.
- A primeira página demonstra o gesto de arrastar a ponta dobrada. Puxe a estrelinha ou deslize horizontalmente pelo papel para folhear. A página acompanha o dedo e revela a próxima lembrança com estrelas e iluminação. Solte após avançar o suficiente para virar, ou puxe de volta para cancelar. Os indicadores mostram o progresso e as pontas também são acessíveis por toque ou teclado; Escape retorna à capa quando não há uma janela aberta.
- As sete fotos foram incorporadas ao projeto. Toque em uma foto para ampliar e ver sua legenda.
- Os quatro vídeos têm capas extraídas dos próprios arquivos e tocam ao ser selecionados, com controles nativos no celular. O servidor local aceita requisições parciais de arquivos de vídeo para permitir que o Safari carregue e avance os clipes.
- Três envelopes animados revelam desejos de aniversário em cartinhas acessíveis, com fechamento por Escape.
- Toque no bolo de aniversário ou em “Apagar a vela e fazer um pedido” para apagar a chama, comemorar com confetes e revelar a mensagem final. Todas as animações respeitam a preferência de movimento reduzido.

As fotos, os vídeos e as respectivas capas ficam em `media/`. A versão compartilhável usa diretamente esses arquivos. A prévia de autoria, acessível em `http://127.0.0.1:4174/?editar=1`, também permite personalizar os textos e substituir fotos localmente. Essas alterações de prévia ficam apenas no navegador do autor.

## Personalizar a versão final

As páginas e as cartinhas ficam em `app.js`; cores e composição em `styles.css`. O nome e a data estão em `index.html` e `app.js`. Novas fotos e vídeos podem ser adicionados em `media/` e incluídos na lista de páginas do álbum.

As fontes do Google Fonts são opcionais: sem internet, o layout usa as fontes alternativas do sistema. Nenhuma foto é enviada a um servidor ao usar o seletor local.

## Publicar no GitHub Pages

O projeto é um site estático e pode ser publicado diretamente pela branch `main`, na pasta raiz (`/`). No repositório do GitHub, abra **Settings → Pages**, selecione **Deploy from a branch**, escolha `main` e `/(root)` e salve. O arquivo `.nojekyll` permite servir os arquivos HTML, CSS, JavaScript e mídias diretamente.
