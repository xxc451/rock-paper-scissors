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

function getHumanChoice() {
    const choice = prompt("What will you play: ");
    return choice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.at(0).toUpperCase() + humanChoice.toLowerCase().slice(1);
        console.log(humanChoice)
        switch (true) {
            case humanChoice === "Rock" && computerChoice === "Rock":
                console.log("Tie!");
                break;
            case humanChoice === "Rock" && computerChoice === "Paper":
                computerScore++;
                console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
                break;
            case humanChoice === "Rock" && computerChoice === "Scissors":
                humanScore++;
                console.log(`You Win! ${humanChoice} beats ${computerChoice}`);
                break;

            case humanChoice === "Paper" && computerChoice === "Rock":
                humanScore++;
                console.log(`You Win! ${humanChoice} beats ${computerChoice}`);
                break;
            case humanChoice === "Paper" && computerChoice === "Paper":
                console.log("Tie!");
                break;
            case humanChoice === "Paper" && computerChoice === "Scissors":
                computerScore++;
                console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
                break;

            case humanChoice === "Scissors" && computerChoice === "Rock":
                computerScore++;
                console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
                break;
            case humanChoice === "Scissors" && computerChoice === "Paper":
                humanScore++;
                console.log(`You Win! ${humanChoice} beats ${computerChoice}`);
                break;
            case humanChoice === "Scissors" && computerChoice === "Scissors":
                console.log("Tie!");
                break;
        }
    }

    for (let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }
    
    if (humanScore > computerScore) {
        console.log(`You win! The final score is ${humanScore} to ${computerScore}`)
    } else if (humanScore < computerScore) {
        console.log(`You lose! The final score is ${humanScore} to ${computerScore}`)
    } else {
        console.log(`Tie! The final score is ${humanScore} to ${computerScore}`)
    }
}

playGame()