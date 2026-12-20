# Jogo da Velha

Jogo da velha feito com HTML, CSS e JavaScript puro, sem nenhuma biblioteca.
Dá pra jogar de dois no mesmo aparelho ou contra o computador, com três
níveis de dificuldade. Tem placar, sons e destaque animado da linha vencedora.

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

## Tecnologias

- HTML5, CSS3 (Grid, gradientes, animações e layout responsivo) e
  JavaScript puro (classe `JogoDaVelha`).
- Sons gerados com a Web Audio API, sem arquivos de áudio.
- Cérebro do computador no nível difícil: algoritmo **minimax**, testado de
  forma exaustiva (569 partidas simuladas, 0 derrotas).

## Como rodar localmente

Não precisa instalar nada: baixe os arquivos (`index.html`, `script.js` e
`style.css`) e abra o `index.html` no navegador.
