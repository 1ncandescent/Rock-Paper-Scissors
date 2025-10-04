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

}
