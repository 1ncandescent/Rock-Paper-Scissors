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
    choice = choice.toLowerCase();
    return choice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0

    function playRound(humanChoice, computerChoice) {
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
    for (i=0; i<5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        console.log("Game " + (i + 1) + " of 5\n")
        playRound(humanSelection, computerSelection);
    }
    console.log("Game Over!\n Final scores:\nHuman: " + humanScore + "\nComputer: " + computerScore);
}

playGame();


