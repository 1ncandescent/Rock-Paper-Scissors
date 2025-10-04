let humanScore = 0;
let computerScore = 0

function getComputerChoice() {
    let choice = Math.random() * 3
    if (choice >=1) {
        return "rock"
    } else if (choice >1 && choice <= 2) {
        return "paper"
    } else {
        return "scissors"
    }
}

function getHumanChoice() {
    let choice = prompt("Please enter a choice of the following 3 options:\nRock\nPaper\nScissors");
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === "rock")
        if (computerChoice === "paper") {
            console.log("Human: Rock\nComputer: Paper\n\nComputer Wins")
        } else if (computerChoice === "scissors") {
            console.log("Human: Rock\nComputer: Scissors\n\nPlayer Wins");
        } else if (humanChoice === computerChoice) {
            console.log("Human: Rock\nComputer: Rock\n\nCTie game")
        }
}
