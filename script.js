let wins = 0;
let losses = 0;
let randomNumber;
let attempts;
let guessHistory = [];

function initializeGame() {
    randomNumber = Math.floor(Math.random() * 99) + 1;
    console.log("Random number: " + randomNumber);
    attempts = 7;
    guessHistory = [];
    
    document.querySelector("#guessBtn").style.display = "inline";
    document.querySelector("#resetBtn").style.display = "inline";
    
    let playerGuess = document.querySelector("#playerGuess");
    playerGuess.disabled = false;
    playerGuess.focus();
    playerGuess.value = "";
    
    let feedback = document.querySelector("#feedback");
    if (feedback) {
        feedback.textContent = "";
    }
    
    let guesses = document.querySelector("#guesses");
    if (guesses) {
        guesses.textContent = "";
    }
    
    updateStatsDisplay();
}

function checkGuess() {
    let feedback = document.querySelector("#feedback");
    feedback.textContent = "";
    
    let guess = parseInt(document.querySelector("#playerGuess").value);
    console.log("Player guess: " + guess);
    
    if (isNaN(guess) || guess < 1 || guess > 99) {
        feedback.textContent = "Enter a number between 1 and 99";
        feedback.style.color = "red";
        return;
    }
    
    guessHistory.push(guess);
    attempts--;
    
    if (guess === randomNumber) {
        feedback.textContent = "Correct! You won!";
        feedback.style.color = "green";
        wins++;
        endGame();
    } else if (attempts === 0) {
        feedback.textContent = "Game Over! The number was " + randomNumber;
        feedback.style.color = "red";
        losses++;
        endGame();
    } else {
        // Give hint
        if (guess < randomNumber) {
            feedback.textContent = "Too low! Try higher.";
        } else {
            feedback.textContent = "Too high! Try lower.";
        }
        feedback.style.color = "orange";
    }
    
    updateGuessHistory();
    updateStatsDisplay();
    
    document.querySelector("#playerGuess").value = "";
    document.querySelector("#playerGuess").focus();
}

function updateGuessHistory() {
    let guessesEl = document.querySelector("#guesses");
    if (guessesEl) {
        guessesEl.textContent = "Your guesses: " + guessHistory.join(", ");
    }
}

function updateStatsDisplay() {
    let attemptsEl = document.querySelector("#attemptsLeft");
    let winsEl = document.querySelector("#totalWins");
    let lossesEl = document.querySelector("#totalLosses");
    
    if (attemptsEl) attemptsEl.textContent = attempts;
    if (winsEl) winsEl.textContent = wins;
    if (lossesEl) lossesEl.textContent = losses;
}

function endGame() {
    document.querySelector("#guessBtn").style.display = "inline";
    document.querySelector("#resetBtn").style.display = "inline";
    document.querySelector("#playerGuess").disabled = true;
}

function resetGame() {
    initializeGame();
}

document.querySelector("#guessBtn").onclick = checkGuess;
document.querySelector("#resetBtn").onclick = resetGame;

document.querySelector("#playerGuess").onkeypress = function(e) {
    if (e.key === "Enter") {
        checkGuess();
    }
};
