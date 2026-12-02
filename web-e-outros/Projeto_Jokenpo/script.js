let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const Jogadas = ["Pedra", "Papel", "Tesoura"];

    const Resultado = Jogadas[Math.floor(Math.random() * Jogadas.length)];

    console.log(Resultado.toUpperCase());
    return Resultado;
}

function getHumanChoice() {
    let escolha = prompt("Escolha a sua jogada (Pedra, Papel ou Tesoura):");

    if (escolha.toLowerCase() === "pedra" || escolha.toLowerCase() === "papel" || escolha.toLowerCase() === "tesoura") {
        console.log(escolha.toUpperCase());
        return escolha;
    }

    else {
        alert("Escolha inválida, digite novamente");
        return getHumanChoice();
    }
}

function playRound(humanChoice, computerChoice) {

    if (humanChoice.toUpperCase() === computerChoice.toUpperCase()) {
        alert("A rodada deu empate.");
        return console.log("A rodada deu empate.");
    }

    if (humanChoice.toUpperCase() === "PEDRA") {
        if (computerChoice.toUpperCase() === "PAPEL") {
            computerScore++;
            alert("Você perdeu! Papel venceu Pedra.");
            return console.log("Você perdeu! Papel venceu Pedra.");
        }

        else {
            humanScore++;
            alert("Você venceu! Pedra venceu Tesoura.")
            return console.log("Você venceu! Pedra venceu Tesoura.");
        }
    }

    if (humanChoice.toUpperCase() === "PAPEL") {
        if (computerChoice.toUpperCase() === "TESOURA") {
            computerScore++;
            alert("Você perdeu! Tesoura venceu Papel.");
            return console.log("Você perdeu! Tesoura venceu Papel.");
        }

        else {
            humanScore++;
            alert("Você venceu! Papel venceu Pedra.")
            return console.log("Você venceu! Papel venceu Pedra.");
        }
    }

    if (humanChoice.toUpperCase() === "TESOURA") {
        if (computerChoice.toUpperCase() === "PEDRA") {
            computerScore++;
            alert("Você perdeu! Pedra venceu Tesoura.")
            return console.log("Você perdeu! Pedra venceu Tesoura.");
        }

        else {
            humanScore++;
            alert("Você venceu! Tesoura venceu Papel.")
            return console.log("Você venceu! Tesoura venceu Papel.");
        }
    }
}

function playGame() {
    
    for (i = 1; i <= 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }

    if (humanScore > computerScore) {
        alert("Você venceu!")
        return console.log("Você venceu!");
    }

    if (computerScore > humanScore) {
        alert("Você perdeu.")
        return console.log("Você perdeu.");
    }
}

playGame();