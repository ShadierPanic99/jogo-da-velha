// Minimax para o jogo-da-velha do Jorge (ShadierPanic99).
// Funções puras: recebem o tabuleiro (array de 9 posições com 'X', 'O' ou '')
// e não mexem na tela. Assim dá pra testar sem navegador (ver teste-minimax.js)
// e ligar no script.js chamando melhorJogada(this.board, 'O', 'X').

const LINHAS_VENCEDORAS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
  [0, 4, 8], [2, 4, 6],            // diagonais
];

// Retorna 'X', 'O', 'empate' ou null (jogo ainda rolando).
function resultadoDoJogo(board) {
  for (const [a, b, c] of LINHAS_VENCEDORAS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return board.every((casa) => casa !== '') ? 'empate' : null;
}

// Pontua um tabuleiro final do ponto de vista do computador.
// profundidade entra na conta pra ele preferir ganhar rápido
// e, se for perder, demorar o máximo possível.
function minimax(board, ehVezDoComputador, computador, humano, profundidade) {
  const resultado = resultadoDoJogo(board);
  if (resultado === computador) return 10 - profundidade;
  if (resultado === humano) return profundidade - 10;
  if (resultado === 'empate') return 0;

  let melhor = ehVezDoComputador ? -Infinity : Infinity;
  for (let i = 0; i < 9; i++) {
    if (board[i] !== '') continue;
    board[i] = ehVezDoComputador ? computador : humano;
    const pontos = minimax(board, !ehVezDoComputador, computador, humano, profundidade + 1);
    board[i] = '';
    melhor = ehVezDoComputador ? Math.max(melhor, pontos) : Math.min(melhor, pontos);
  }
  return melhor;
}

// Retorna o índice (0-8) da melhor casa para o computador, ou -1 se não houver jogada.
function melhorJogada(board, computador = 'O', humano = 'X') {
  let melhorPontos = -Infinity;
  let melhorCasa = -1;
  for (let i = 0; i < 9; i++) {
    if (board[i] !== '') continue;
    board[i] = computador;
    const pontos = minimax(board, false, computador, humano, 0);
    board[i] = '';
    if (pontos > melhorPontos) {
      melhorPontos = pontos;
      melhorCasa = i;
    }
  }
  return melhorCasa;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LINHAS_VENCEDORAS, resultadoDoJogo, melhorJogada };
}

// Escolhe a jogada do computador conforme a dificuldade.
// Fácil: jogada aleatória. Médio: vence ou bloqueia se der, senão mistura
// melhor jogada com aleatória. Difícil: minimax completo, nunca perde.
function jogadaAleatoria(board) {
    const livres = [];
    board.forEach((casa, i) => { if (casa === '') livres.push(i); });
    if (livres.length === 0) return -1;
    return livres[Math.floor(Math.random() * livres.length)];
}

function jogadaQueFechaLinha(board, jogador) {
    for (const [a, b, c] of LINHAS_VENCEDORAS) {
        const casas = [a, b, c];
        const valores = casas.map((i) => board[i]);
        if (valores.filter((v) => v === jogador).length === 2 && valores.includes('')) {
            return casas[valores.indexOf('')];
        }
    }
    return -1;
}

function jogadaDoComputador(board, dificuldade) {
    if (dificuldade === 'facil') {
        return jogadaAleatoria(board);
    }
    if (dificuldade === 'medio') {
        const vencer = jogadaQueFechaLinha(board, 'O');
        if (vencer >= 0) return vencer;
        const bloquear = jogadaQueFechaLinha(board, 'X');
        if (bloquear >= 0) return bloquear;
        return Math.random() < 0.5
            ? melhorJogada([...board], 'O', 'X')
            : jogadaAleatoria(board);
    }
    return melhorJogada([...board], 'O', 'X'); // difícil
}

class JogoDaVelha {
    constructor() {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.modoComputador = false;
        this.dificuldade = 'dificil';
        this.rodada = 0; // evita o computador jogar numa partida já reiniciada
        this.score = {
            x: 0,
            o: 0,
            draw: 0
        };
        
        this.winningConditions = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];
        
        this.initializeGame();
    }
    
    initializeGame() {
        this.cells = document.querySelectorAll('.cell');
        this.statusElement = document.getElementById('status');
        this.resetButton = document.getElementById('reset-btn');
        this.scoreX = document.getElementById('score-x');
        this.scoreO = document.getElementById('score-o');
        this.scoreDraw = document.getElementById('score-draw');
        
        this.cells.forEach(cell => {
            cell.addEventListener('click', this.handleCellClick.bind(this));
        });
        
        this.resetButton.addEventListener('click', this.resetGame.bind(this));
        
        this.modeButton = document.getElementById('mode-btn');
        this.modeButton.addEventListener('click', this.toggleMode.bind(this));
        
        this.difficultyButton = document.getElementById('difficulty-btn');
        this.difficultyButton.addEventListener('click', this.toggleDifficulty.bind(this));
        
        // Nomes dos jogadores e histórico salvo neste aparelho (localStorage)
        this.nameXInput = document.getElementById('name-x');
        this.nameOInput = document.getElementById('name-o');
        this.scoreXLabel = document.getElementById('score-x-label');
        this.scoreOLabel = document.getElementById('score-o-label');
        this.historyBody = document.getElementById('history-body');
        this.historyEmpty = document.getElementById('history-empty');
        this.clearHistoryButton = document.getElementById('clear-history-btn');
        
        this.carregarNomes();
        [this.nameXInput, this.nameOInput].forEach(input => {
            input.addEventListener('input', () => {
                this.salvarNomes();
                this.atualizarRotulos();
                this.updateStatus();
            });
        });
        this.clearHistoryButton.addEventListener('click', () => {
            if (confirm('Deseja zerar o histórico salvo neste aparelho? O placar da sessão continua.')) {
                this.zerarHistorico();
            }
        });
        this.renderHistorico();
        this.atualizarRotulos();
        
        // Painel de fim de partida (Jogar de novo / Encerrar partida)
        this.endOverlay = document.getElementById('end-overlay');
        this.endTitle = document.getElementById('end-title');
        this.endScore = document.getElementById('end-score');
        this.playAgainButton = document.getElementById('play-again-btn');
        this.endSessionButton = document.getElementById('end-session-btn');
        this.painelAberto = false;
        this.playAgainButton.addEventListener('click', () => this.jogarDeNovo());
        this.endSessionButton.addEventListener('click', () => this.encerrarPartida());
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && this.painelAberto) {
                this.fecharPainel(); // só fecha; tabuleiro final continua visível
            }
        });
        
        // Acessibilidade: Enter ou Espaço joga na célula focada
        this.cells.forEach(cell => {
            cell.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    cell.click();
                }
            });
        });
        
        this.updateStatus();
        this.updateScore();
    }
    
    handleCellClick(event) {
        const cell = event.target;
        const index = parseInt(cell.getAttribute('data-index'));
        
        if (this.painelAberto || this.board[index] !== '' || !this.gameActive) {
            return;
        }
        
        if (this.modoComputador && this.currentPlayer === 'O') {
            return; // vez do computador
        }
        
        this.makeMove(index, cell);
    }
    
    makeMove(index, cell) {
        this.board[index] = this.currentPlayer;
        cell.textContent = this.currentPlayer;
        cell.classList.add(this.currentPlayer.toLowerCase());
        cell.setAttribute('aria-label', `Casa ${index + 1}, ocupada por ${this.currentPlayer}`);
        
        if (this.checkWinner()) {
            this.gameActive = false;
            this.highlightWinningCells();
            this.statusElement.textContent = `${this.nomeJogador(this.currentPlayer)} venceu!`;
            this.registrarResultado(this.currentPlayer);
            this.score[this.currentPlayer.toLowerCase()]++;
            this.updateScore();
            this.celebrateWin();
            this.mostrarFimDeJogo(this.currentPlayer);
        } else if (this.checkDraw()) {
            this.gameActive = false;
            this.statusElement.textContent = 'Empate!';
            this.registrarResultado('empate');
            this.score.draw++;
            this.updateScore();
            this.mostrarFimDeJogo('empate');
        } else {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.updateStatus();
            
            if (this.modoComputador && this.gameActive && this.currentPlayer === 'O') {
                const rodada = this.rodada;
                setTimeout(() => {
                    if (rodada === this.rodada) this.computerMove();
                }, 400); // uma pausinha pra parecer que ele "pensou"
            }
        }
    }
    
    checkWinner() {
        return this.winningConditions.some(condition => {
            const [a, b, c] = condition;
            return this.board[a] && 
                   this.board[a] === this.board[b] && 
                   this.board[a] === this.board[c];
        });
    }
    
    checkDraw() {
        return this.board.every(cell => cell !== '');
    }
    
    highlightWinningCells() {
        this.winningConditions.forEach(condition => {
            const [a, b, c] = condition;
            if (this.board[a] && 
                this.board[a] === this.board[b] && 
                this.board[a] === this.board[c]) {
                this.cells[a].classList.add('winner');
                this.cells[b].classList.add('winner');
                this.cells[c].classList.add('winner');
            }
        });
    }
    
    celebrateWin() {
        // Adiciona um pequeno efeito de celebração
        setTimeout(() => {
            const winnerCells = document.querySelectorAll('.winner');
            winnerCells.forEach(cell => {
                cell.style.animation = 'winner-pulse 0.6s ease-in-out infinite';
            });
        }, 100);
    }
    
    updateStatus() {
        if (this.gameActive) {
            this.statusElement.textContent = `Vez de ${this.nomeJogador(this.currentPlayer)} (${this.currentPlayer})`;
        }
    }
    
    updateScore() {
        this.scoreX.textContent = this.score.x;
        this.scoreO.textContent = this.score.o;
        this.scoreDraw.textContent = this.score.draw;
    }
    
    resetGame() {
        this.fecharPainel();
        this.rodada++;
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.gameActive = true;
        
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.className = 'cell';
            cell.style.animation = '';
            cell.setAttribute('aria-label', `Casa ${parseInt(cell.getAttribute('data-index')) + 1}, vazia`);
        });
        
        this.updateStatus();
    }
    
    resetScore() {
        this.score = { x: 0, o: 0, draw: 0 };
        this.updateScore();
    }
    

    // --- Painel de fim de partida ---
    resumoPlacar() {
        return `${this.nomeJogador('X')} ${this.score.x} × ${this.score.o} ${this.nomeJogador('O')} · Empates: ${this.score.draw}`;
    }
    
    mostrarFimDeJogo(resultado) {
        const rodada = this.rodada;
        // Pausinha pra ver a linha vencedora antes do painel subir
        setTimeout(() => {
            if (rodada !== this.rodada || this.gameActive) return;
            this.endTitle.textContent = resultado === 'empate'
                ? '🤝 Empate!'
                : `🏆 ${this.nomeJogador(resultado)} venceu!`;
            this.endScore.textContent = `Placar: ${this.resumoPlacar()}`;
            this.playAgainButton.textContent = 'Jogar de novo';
            this.endSessionButton.hidden = false;
            this.abrirPainel();
        }, 600);
    }
    
    abrirPainel() {
        this.painelAberto = true;
        this.endOverlay.hidden = false;
        this.playAgainButton.focus();
    }
    
    fecharPainel() {
        this.painelAberto = false;
        if (this.endOverlay) this.endOverlay.hidden = true;
    }
    
    // Nova partida mantendo placar da sessão e histórico
    jogarDeNovo() {
        this.fecharPainel();
        if (!this.gameActive) this.resetGame();
    }
    
    // Encerra a sessão: mostra o campeão, zera o placar da sessão
    // (o histórico salvo no aparelho continua) e deixa o tabuleiro limpo
    encerrarPartida() {
        const { x, o } = this.score;
        const resumo = this.resumoPlacar();
        const titulo = x === o
            ? '🤝 Sessão empatada!'
            : `🏆 ${this.nomeJogador(x > o ? 'X' : 'O')} campeão da sessão!`;
        this.resetScore();
        this.resetGame(); // limpa o tabuleiro (e fecha o painel)
        this.endTitle.textContent = titulo;
        this.endScore.textContent = `Placar final: ${resumo}. Placar da sessão zerado — histórico salvo continua.`;
        this.playAgainButton.textContent = 'Começar nova sessão';
        this.endSessionButton.hidden = true;
        this.abrirPainel();
    }

    computerMove() {
        if (!this.gameActive || this.currentPlayer !== 'O') return;
        const index = jogadaDoComputador([...this.board], this.dificuldade);
        if (index >= 0) this.makeMove(index, this.cells[index]);
    }
    
    toggleMode() {
        this.modoComputador = !this.modoComputador;
        this.modeButton.textContent = this.modoComputador
            ? 'Modo: contra o computador'
            : 'Modo: 2 jogadores';
        this.difficultyButton.hidden = !this.modoComputador;
        if (this.modoComputador) {
            this.nomeOSalvo = this.nameOInput.value;
            this.nameOInput.value = 'Computador';
            this.nameOInput.disabled = true;
        } else {
            this.nameOInput.value = this.nomeOSalvo || '';
            this.nameOInput.disabled = false;
        }
        this.atualizarRotulos();
        this.resetGame();
    }
    
    toggleDifficulty() {
        const niveis = ['facil', 'medio', 'dificil'];
        const rotulos = { facil: 'Fácil', medio: 'Médio', dificil: 'Difícil' };
        const proximo = (niveis.indexOf(this.dificuldade) + 1) % niveis.length;
        this.dificuldade = niveis[proximo];
        this.difficultyButton.textContent = `Dificuldade: ${rotulos[this.dificuldade]}`;
        this.resetGame();
    }
    // --- Nomes e histórico salvo no aparelho (localStorage) ---
    // Chaves próprias do jogo, pra não misturar com outros sites/apps.
    static CHAVE_HISTORICO = 'jogo-da-velha:historico';
    static CHAVE_NOMES = 'jogo-da-velha:nomes';
    
    // Nome exibido de cada símbolo. Vazio vira "Jogador X"/"Jogador O".
    // Se os dois nomes forem iguais, o O ganha " (O)" pra não misturar
    // os registros dos dois no histórico.
    nomeJogador(simbolo) {
        if (simbolo === 'O' && this.modoComputador) return 'Computador';
        const digitado = (simbolo === 'X' ? this.nameXInput.value : this.nameOInput.value).trim();
        const nome = digitado || `Jogador ${simbolo}`;
        if (simbolo === 'O') {
            const nomeX = this.nameXInput.value.trim() || 'Jogador X';
            if (this.chaveNome(nome) === this.chaveNome(nomeX)) return `${nome} (O)`;
        }
        return nome;
    }
    
    // "Jorge", "jorge" e "  Jorge  " são o mesmo jogador no histórico.
    chaveNome(nome) {
        return nome.trim().toLowerCase();
    }
    
    atualizarRotulos() {
        this.scoreXLabel.textContent = `${this.nomeJogador('X')}:`;
        this.scoreOLabel.textContent = `${this.nomeJogador('O')}:`;
    }
    
    lerStorage(chave) {
        try {
            const bruto = localStorage.getItem(chave);
            return bruto ? JSON.parse(bruto) : null;
        } catch (e) {
            return null; // navegador sem localStorage ou dado corrompido
        }
    }
    
    gravarStorage(chave, valor) {
        try {
            localStorage.setItem(chave, JSON.stringify(valor));
        } catch (e) {
            // sem espaço ou sem permissão: o jogo continua, só não salva
        }
    }
    
    carregarNomes() {
        const nomes = this.lerStorage(JogoDaVelha.CHAVE_NOMES);
        if (nomes) {
            this.nameXInput.value = nomes.x || '';
            this.nameOInput.value = nomes.o || '';
        }
    }
    
    salvarNomes() {
        // No modo computador o campo do O mostra "Computador"; guarda o
        // nome humano que estava lá antes, pra ele voltar ao trocar o modo.
        const nomeO = this.modoComputador ? (this.nomeOSalvo || '') : this.nameOInput.value;
        this.gravarStorage(JogoDaVelha.CHAVE_NOMES, { x: this.nameXInput.value, o: nomeO });
    }
    
    carregarHistorico() {
        const historico = this.lerStorage(JogoDaVelha.CHAVE_HISTORICO);
        return (historico && typeof historico === 'object') ? historico : {};
    }
    
    // Registra o fim da partida pros dois nomes (inclusive o Computador,
    // pra tabela ficar completa). vencedor: 'X', 'O' ou 'empate'.
    registrarResultado(vencedor) {
        const historico = this.carregarHistorico();
        const garantir = (nome) => {
            const chave = this.chaveNome(nome);
            if (!historico[chave]) {
                historico[chave] = { nome, vitorias: 0, empates: 0, derrotas: 0 };
            }
            historico[chave].nome = nome; // exibe como digitado da última vez
            return historico[chave];
        };
        const registroX = garantir(this.nomeJogador('X'));
        const registroO = garantir(this.nomeJogador('O'));
        if (vencedor === 'empate') {
            registroX.empates++;
            registroO.empates++;
        } else if (vencedor === 'X') {
            registroX.vitorias++;
            registroO.derrotas++;
        } else {
            registroO.vitorias++;
            registroX.derrotas++;
        }
        this.gravarStorage(JogoDaVelha.CHAVE_HISTORICO, historico);
        this.renderHistorico();
    }
    
    renderHistorico() {
        const jogadores = Object.values(this.carregarHistorico())
            .sort((a, b) => b.vitorias - a.vitorias || a.derrotas - b.derrotas || a.nome.localeCompare(b.nome));
        this.historyBody.textContent = '';
        jogadores.forEach(jogador => {
            const linha = document.createElement('tr');
            // textContent (nunca innerHTML) pra nome com HTML não virar código
            [jogador.nome, jogador.vitorias, jogador.empates, jogador.derrotas].forEach((valor, i) => {
                const celula = document.createElement('td');
                celula.textContent = valor;
                if (i === 0) celula.title = jogador.nome; // nome inteiro ao passar o dedo/mouse, mesmo truncado
                linha.appendChild(celula);
            });
            this.historyBody.appendChild(linha);
        });
        this.historyEmpty.hidden = jogadores.length > 0;
    }
    
    zerarHistorico() {
        try {
            localStorage.removeItem(JogoDaVelha.CHAVE_HISTORICO);
        } catch (e) { /* sem localStorage, nada a limpar */ }
        this.renderHistorico();
    }
}

// Funcionalidades extras
document.addEventListener('DOMContentLoaded', function() {
    const game = new JogoDaVelha();
    
    // Adiciona funcionalidade de reset do placar com duplo clique
    const scoreContainer = document.querySelector('.score');
    scoreContainer.addEventListener('dblclick', function() {
        if (confirm('Deseja zerar o placar?')) {
            game.resetScore();
        }
    });
    
    // Adiciona efeitos sonoros simples usando Web Audio API
    const playSound = (frequency, duration) => {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = frequency;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + duration);
        } catch (e) {
            // Navegador não suporta Web Audio API
        }
    };
    
    // Sons do jogo: clique na jogada válida e som de vitória.
    // O som de clique fica aqui dentro porque, num listener de clique
    // separado, ele rodava depois do makeMove e a célula já estava
    // preenchida — por isso o som nunca tocava.
    const originalMakeMove = game.makeMove.bind(game);
    game.makeMove = function(index, cell) {
        const jogadaValida = this.board[index] === '' && this.gameActive;
        originalMakeMove(index, cell);
        if (jogadaValida) {
            playSound(800, 0.1);
        }
        if (!this.gameActive && this.checkWinner()) {
            setTimeout(() => playSound(1200, 0.3), 100);
        }
    };
});

// Adiciona suporte a teclado
document.addEventListener('keydown', function(event) {
    if (event.target && (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA')) {
        return; // digitando o nome, as teclas são do campo, não do jogo
    }
    const overlay = document.getElementById('end-overlay');
    if (overlay && !overlay.hidden) {
        return; // painel de fim de partida aberto: só Esc/Enter nos botões
    }
    const keyMap = {
        '1': 0, '2': 1, '3': 2,
        '4': 3, '5': 4, '6': 5,
        '7': 6, '8': 7, '9': 8
    };
    
    const index = keyMap[event.key];
    if (index !== undefined) {
        const cell = document.querySelector(`[data-index="${index}"]`);
        if (cell) {
            cell.click();
        }
    }
    
    if (event.key === 'r' || event.key === 'R') {
        document.getElementById('reset-btn').click();
    }
});
