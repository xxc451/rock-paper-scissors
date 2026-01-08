let humanScore = 0;
let computerScore = 0;
const humanScoreElement = document.querySelector("#player");
const computerScoreElement = document.querySelector("#computer");
const roundResult = document.querySelector("#round-result");
const buttons = document.querySelectorAll("button");
const finalResult = document.createElement("p");
const results = document.querySelector("div");
let gameEnd = false;

function getComputerChoice() {
    const randNum = Math.random();
    if (randNum <= 0.33) {
        return "Rock";
    } else if (randNum <= 0.66) {
        return "Paper";
    } else {
        return "Scissors";
    }
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        roundResult.textContent = "Tie!";
    } else if (humanChoice === "Rock" && computerChoice === "Scissors" || humanChoice === "Paper" && computerChoice === "Rock" || humanChoice === "Scissors" && computerChoice === "Paper") {
        humanScore++;
        roundResult.textContent = `You Win This Round! ${humanChoice} beats ${computerChoice}`;
        humanScoreElement.textContent = humanScore;
    } else {
        computerScore++;
        roundResult.textContent = `You lose This Round! ${computerChoice} beats ${humanChoice}`;
        computerScoreElement.textContent = computerScore;
    }
}

buttons.forEach((button) => {
    button.addEventListener("click", (e) => {
        if (gameEnd) {
            results.removeChild(finalResult);
            humanScore = 0;
            computerScore = 0;
            humanScoreElement.textContent = humanScore;
            computerScoreElement.textContent = computerScore;
            gameEnd = false;
        }

        playRound(e.target.textContent, getComputerChoice());

        if (humanScore >= 5) {
            finalResult.textContent = `You win! The final score is ${humanScore} to ${computerScore}`;
            results.appendChild(finalResult);
            gameEnd = true;
        } else if (computerScore >= 5) {
            finalResult.textContent = `You lose! The final score is ${humanScore} to ${computerScore}`;
            results.appendChild(finalResult);
            gameEnd = true;
        }
    });
});