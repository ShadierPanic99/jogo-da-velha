# Jogo da Velha

Jogo da velha feito com HTML, CSS e JavaScript puro, sem nenhuma biblioteca.
Dá pra jogar de dois no mesmo aparelho ou contra o computador, com três
níveis de dificuldade. Tem placar com nome dos jogadores, histórico salvo
no próprio aparelho, sons e destaque animado da linha vencedora.

**Jogue online:** https://shadierpanic99.github.io/jogo-da-velha/

## Como jogar

- **2 jogadores:** X e O se alternam clicando nas casas, na mesma tela.
- **Contra o computador:** clique no botão **"Modo: 2 jogadores"** para virar
  **"Modo: contra o computador"**. Você é o X e o computador responde sozinho
  como O, depois de uma pausinha.
- **Dificuldade:** no modo contra o computador aparece o botão de dificuldade,
  que alterna entre:
  - **Fácil** — o computador joga em casas aleatórias;
  - **Médio** — ele vence ou bloqueia quando dá, mas às vezes joga aleatório;
  - **Difícil** — ele usa o algoritmo minimax e **nunca perde** (no máximo empata).

## Controles

- **Mouse/toque:** clique numa casa vazia para jogar.
- **Teclas 1–9:** jogam na casa correspondente (1 = canto superior esquerdo,
  5 = centro, 9 = canto inferior direito).
- **Tab + Enter ou Espaço:** navega pelas casas e joga na casa focada.
- **R** ou botão **Reiniciar Jogo:** começa uma nova partida.
- **Duplo clique no placar:** zera o placar (pede confirmação).

O placar (vitórias do X, vitórias do O e empates) fica guardado entre uma
partida e outra, até você zerar.

## Fim de partida

Quando a partida termina (vitória ou empate), sobe um painel com o
resultado e o placar da sessão, com dois botões:

- **Jogar de novo** — limpa o tabuleiro e começa outra partida, **continuando
  a contabilizar** o placar da sessão e o histórico.
- **Encerrar partida** — mostra o resumo final da sessão (quem foi o campeão
  ou se empatou), **zera o placar da sessão** pra próxima e deixa o
  tabuleiro limpo. O histórico salvo no aparelho **não** é apagado.

Apertar **Esc** só fecha o painel, mantendo o tabuleiro final visível
(depois é só usar o botão **Reiniciar Jogo**). Com o painel aberto, as
teclas 1–9 e R não jogam.

## Nomes e histórico

- Escreva o nome de quem é o **X** e de quem é o **O** nos campos acima do
  tabuleiro (se deixar vazio, vale "Jogador X"/"Jogador O"). No modo contra
  o computador, o O é o **Computador**.
- Ao fim de cada partida, o resultado entra no **histórico salvo neste
  aparelho** (`localStorage` do navegador): vitórias, empates e derrotas por
  nome, acumulando mesmo fechando e reabrindo o jogo. A tabela abaixo do
  placar mostra o ranking, ordenado por vitórias.
- "Jorge" e "jorge" contam como o mesmo jogador. Se os dois usarem o mesmo
  nome, o O aparece como "Nome (O)" pra não misturar os registros.
- Os nomes digitados também ficam salvos, pra não precisar escrever de novo.
- O botão **Zerar histórico** apaga o histórico salvo (pede confirmação) e
  não mexe no placar da sessão — e o duplo clique no placar zera só a
  sessão, sem apagar o histórico.
- Como fica salvo no aparelho, cada celular/PC tem seu próprio histórico;
  limpar os dados do navegador também apaga.

## Tecnologias

- HTML5, CSS3 (Grid, gradientes, animações e layout responsivo) e
  JavaScript puro (classe `JogoDaVelha`).
- Sons gerados com a Web Audio API, sem arquivos de áudio.
- Cérebro do computador no nível difícil: algoritmo **minimax**, testado de
  forma exaustiva (569 partidas simuladas, 0 derrotas).

## Como rodar localmente

Não precisa instalar nada: baixe os arquivos (`index.html`, `script.js` e
`style.css`) e abra o `index.html` no navegador.

## Instalar como aplicativo (PWA)

O jogo é um PWA: dá pra instalar no celular e jogar offline, sem passar por loja de aplicativos.

- **Android (Chrome):** abra o site, toque nos três pontinhos e escolha **Instalar app** (ou **Adicionar à tela inicial**).
- **iPhone (Safari):** abra o site, toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.

Depois de instalado, ele abre em tela cheia, com ícone próprio, e funciona sem internet. O histórico continua salvo no aparelho.
