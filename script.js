
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * 3);

    switch (randomIndex) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
           
    }
}   


function getHumanChoice() {
    let input = prompt("Type Rock, Paper or Scissors:");
    const choices = ["rock", "paper", "scissors"];          

    return input.toLowerCase();
}               


function playGame() {
    
    let humanScore = 0;
    let computerScore = 0;      

    function playRound(humanChoice, computerChoice) {
         humanChoice = humanChoice.toLowerCase();

            if (humanChoice === computerChoice){
                return "It's a tie!";   
            } else if (             
                (humanChoice === "rock" && computerChoice === "scissors") ||
                (humanChoice === "paper" && computerChoice === "rock") ||
                (humanChoice === "scissors" && computerChoice === "paper")  
            ) {
                return "You win! " + humanChoice + " beats " + computerChoice;          
            } else {
                return "You lose! " + computerChoice + " beats " + humanChoice;                 

            }

}
    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice(); 
        const result = playRound(humanChoice, computerChoice);
        if (result.startsWith("You win")) {
            humanScore++;
        } else if (result.startsWith("You lose")) {
            computerScore++;
        }          
         console.log(result);                       
    }
    console.log(`Final Score - You: ${humanScore}, Computer: ${computerScore}`);
}



playGame();

