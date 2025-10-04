let humanScore = 0;
let computerScore = 0

function getComputerChoice() {
    let choice = Math.random() * 3
    if (choice >=1) {
        return "Computer: Rock"
    } else if (choice >1 && choice <= 2) {
        return "Computer: Paper"
    } else {
        return "Computer: Scissors"
    }
}

function getHumanChoice() {
    let choice = prompt("Please enter a choice of the following 3 options:\nRock\nPaper\nScissors");
}
