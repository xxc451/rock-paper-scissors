function getComputerChoice() {
    const randNum = Math.random();
    if (randNum <= 0.33) {
        return "rock";
    } else if (randNum <= 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}


function getHumanChoice() {
    const choice = prompt("What will you play: ");
    return choice;
}