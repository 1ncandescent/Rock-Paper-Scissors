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
    if (humanChoice === "rock") {
        if (computerChoice === "paper") {
            console.log("Human: Rock\nComputer: Paper\n\nComputer Wins");
            computerScore++
            console.log("Player score: " + humanScore + "\nComputer score: " + computerScore);
        } else if (computerChoice === "scissors") {
            console.log("Human: Rock\nComputer: Scissors\n\nPlayer Wins");
            humanScore++
            console.log("Player score: " + humanScore + "\nComputer score: " + computerScore);
        } else if (humanChoice === computerChoice) {
            console.log("Human: Rock\nComputer: Rock\n\nTie game")
        }
    } else if (humanChoice === "paper") {
        if (computerChoice === "rock") {
            console.log("Human: Paper\nComputer: Rock\n\nPlayer Wins")
            humanScore++
            console.log("Player score: " + humanScore + "\nComputer score: " + computerScore);
        } else if (computerChoice === "scissors") {
            console.log("Human: Paper\nComputer: Scissors\n\nComputer Wins");
            computerScore++
            console.log("Player score: " + humanScore + "\nComputer score: " + computerScore);
        } else if (humanChoice === computerChoice) {
            console.log("Human: Paper\nComputer: Paper\n\nTie game")
        }
    } else if (humanChoice === "scissors") {
        if (computerChoice === "rock") {
            console.log("Human: Scissors\nComputer: Rock\n\nComputer Wins");
            computerScore++
            console.log("Player score: " + humanScore + "\nComputer score: " + computerScore);
        } else if (computerChoice === "paper") {
            console.log("Human: Scissors\nComputer: Paper\n\nPlayer Wins");
            humanScore++
            console.log("Player score: " + humanScore + "\nComputer score: " + computerScore);
        } else if (humanChoice === computerChoice) {
            console.log("Human: Paper\nComputer: Paper\n\nTie game")
        }
    }
}
