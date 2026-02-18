const result = document.querySelector('.result');
const humanScore = document.querySelector('#human-score');
const machineScore = document.querySelector('#machine-score');
const roundNumberEl = document.querySelector('#round-number');
const container = document.querySelector('.container');
const toggleThemeBtn = document.getElementById('toggle-theme');
const tipsEl = document.querySelector('.tips');
const conquistaEl = document.querySelector('.conquista');

const soundMove = document.getElementById('sound-move');
const soundWin = document.getElementById('sound-win');
const soundLose = document.getElementById('sound-lose');

const GAME_OPTIONS = {
    PEDRA: 'pedra',
    PAPEL: 'papel',
    TESOURA: 'tesoura',
};

let humanScoreNumber = 0;
let machineScoreNumber = 0;
let roundNumber = 1;

// Mensagens divertidas
const messages = {
    win: ['Você arrasou!', 'Campeão!', 'Mandou bem!'],
    lose: ['Ah, que pena!', 'Tente de novo!', 'Não desista!'],
    tie: ['Empate!', 'Quase lá!', 'Mais uma vez!'],
};

// Dicas variadas
const dicas = [
    'Dica: Pedra ganha de tesoura!',
    'Dica: Papel ganha de pedra!',
    'Dica: Tesoura ganha de papel!',
    'Dica: Tente prever o próximo movimento da Alexa.',
];

// Função para mostrar mensagem aleatória
function showMessage(resultType) {
    const arr = messages[resultType];
    const msg = arr[Math.floor(Math.random() * arr.length)];
    result.textContent = msg;
}

// Função para mostrar dica aleatória
function showTip() {
    const tip = dicas[Math.floor(Math.random() * dicas.length)];
    tipsEl.textContent = tip;
}

// Função para mostrar efeito visual de vitória/derrota
function showEffect(resultType) {
    container.classList.remove('victory', 'defeat');
    if (resultType === 'win') {
        container.classList.add('victory');
    } else if (resultType === 'lose') {
        container.classList.add('defeat');
    }
    // Remove o efeito após 2 segundos
    setTimeout(() => {
        container.classList.remove('victory', 'defeat');
    }, 2000);
}

// Atualiza o indicador de rodada
function updateRoundNumber() {
    roundNumberEl.textContent = roundNumber;
}

// Função para criar confete animado
function createConfetti() {
    const colors = ['#FFC700', '#FF0000', '#2E3192', '#41BBC7', '#732982'];
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti-piece');
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.animationDelay = (Math.random() * 3) + 's';
        confetti.style.width = confetti.style.height = (Math.random() * 8 + 4) + 'px';
        document.body.appendChild(confetti);
        confetti.addEventListener('animationend', () => confetti.remove());
    }
}

// Função para mostrar conquistas
function showAchievement(message) {
    conquistaEl.textContent = message;
    conquistaEl.style.display = 'block';
    setTimeout(() => {
        conquistaEl.style.display = 'none';
    }, 4000);
}

// Verifica conquistas com base na pontuação humana
function checkAchievements() {
    if (humanScoreNumber === 3) {
        showAchievement('🎉 Parabéns! Você alcançou o nível Novato!');
    } else if (humanScoreNumber === 5) {
        showAchievement('🏅 Você é um jogador Intermediário!');
    } else if (humanScoreNumber === 10) {
        showAchievement('🏆 Campeão! Você dominou o JokenPo!');
    }
}

// Função principal do jogo
const playTheGame = (human, machine) => {
    if (human === machine) {
        showMessage('tie');
        showEffect(null);
    } else if (
        (human === GAME_OPTIONS.PAPEL && machine === GAME_OPTIONS.PEDRA) ||
        (human === GAME_OPTIONS.PEDRA && machine === GAME_OPTIONS.TESOURA) ||
        (human === GAME_OPTIONS.TESOURA && machine === GAME_OPTIONS.PAPEL)
    ) {
        humanScoreNumber++;
        humanScore.textContent = humanScoreNumber;
        showMessage('win');
        showEffect('win');
        soundWin.currentTime = 0;
        soundWin.play();
        createConfetti();
        checkAchievements();
    } else {
        machineScoreNumber++;
        machineScore.textContent = machineScoreNumber;
        showMessage('lose');
        showEffect('lose');
        soundLose.currentTime = 0;
        soundLose.play();
    }
    roundNumber++;
    updateRoundNumber();
    showTip();
};

// Função da jogada do humano (botão)
const playHuman = (humanChoice) => {
    soundMove.currentTime = 0;
    soundMove.play();
    const machineChoice = playMachine();
    playTheGame(humanChoice, machineChoice);
};

// Função da jogada da máquina (aleatória)
const playMachine = () => {
    const choices = [GAME_OPTIONS.PEDRA, GAME_OPTIONS.PAPEL, GAME_OPTIONS.TESOURA];
    const randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
};

// Botão para trocar tema claro/escuro
toggleThemeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');
});