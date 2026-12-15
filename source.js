//selecting the DOM elements
let choiceButtons = document.querySelectorAll(".selection > button");

let playerScoreDisplay = document.querySelector("#player-score");
playerScoreDisplay.classList.add("font");

let computerScoreDisplay = document.querySelector("#computer-score");
computerScoreDisplay.classList.add("font");

let roundCountDisplay = document.querySelector("#round-count");
roundCountDisplay.classList.add("font");

let userPara = document.querySelector("#user-result");
userPara.classList.add("font");

let compPara = document.querySelector("#computer-result");
compPara.classList.add("font");

let announce = document.querySelector("#round-result");
announce.classList.add("font");

let gameResult = document.querySelector("#game-result");
gameResult.classList.add("font");

let restartButton = document.querySelector("#restart");
restartButton.classList.add("font");

//game variables
let choices = ["rock", "paper", "scissors"];

let playerScore = 0;
let computerScore = 0;
let roundCount = 0;

const maxRounds = 5;

//getting computer choice
function getComputerChoice() {
    let computerValue = choices[Math.floor(Math.random() * choices.length)];
    return computerValue;
}


//getiing user choice
function userChoice(value) {
    return value;
}

//determining round winner
function determineWinner(userValue, computerValue) {
    if(userValue === computerValue) {
        return "DRAW";
    }
    if(
        (userValue === "rock" && computerValue === "scissors") ||
        (userValue === "paper" && computerValue === "rock") ||
        (userValue === "scissors" && computerValue === "paper")
    ) {
        return "PLAYER";
    }
    return "COMPUTER";
}

//play one round
function playRound(userValue) {
    let computerValue = getComputerChoice();

    userPara.textContent = `You chose: ${userValue}`;
    compPara.textContent = `Computer chose: ${computerValue}`;

    let winner = determineWinner(userValue, computerValue);

    if(winner === "PLAYER") {
        playerScore++;
        announce.textContent = "PLAYER WON"; //try "winner" with template literals
    } else if(winner === "COMPUTER") {
        computerScore++;
        announce.textContent = "COMPUTER WON";
    } else {
        announce.textContent = "DRAW";
    }

    //update round count
    roundCount++;
    
    //update scoreboard
    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
    roundCountDisplay.textContent = roundCount;

    //check whether game has ended
    checkGameOver();
}

//checking the end of game
function checkGameOver() {
    if(roundCount === maxRounds) {
        choiceButtons.forEach((button) => {
            button.disabled = true;
        });

        if(playerScore > computerScore) {
            gameResult.textContent = "YOU WON THE GAME!";
        } else if(computerScore > playerScore) {
            gameResult.textContent = "COMPUTER WON THE GAME";
        } else {
            gameResult.textContent = "THE GAME IS A DRAW!";
        }

        restartButton.hidden = false;
    }
}

choiceButtons.forEach((item) => {
    item.addEventListener("click", () => {
        let userValue = userChoice(item.value);
        playRound(userValue);
    });
});

//restarting the game
restartButton.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    roundCount = 0;

    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
    roundCountDisplay.textContent = roundCount;

    userPara.textContent = "";
    compPara.textContent = "";
    announce.textContent = "";
    gameResult.textContent = "";

    choiceButtons.forEach((button) => {
        button.disabled = false;
    });

    restartButton.hidden = true;
});