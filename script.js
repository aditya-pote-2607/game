const choices = ["rock", "paper", "scissors"];

    const rockBtn = document.querySelector("#rockBtn");
    const paperBtn = document.querySelector("#paperBtn");
    const scissorsBtn = document.querySelector("#scissorsBtn");
    const result = document.querySelector("#result");

    let winnerCount = document.querySelector("#winerCount");
    let lossCount = document.querySelector("#lossCount");
    let drawCount = document.querySelector("#drawCount");

    // Load saved counts (or default to 0)
    let draw = parseInt(localStorage.getItem("draw")) || 0;
    let win = parseInt(localStorage.getItem("win")) || 0;
    let loss = parseInt(localStorage.getItem("loss")) || 0;

    // Display initial counts
    drawCount.textContent = draw;
    winnerCount.textContent = win;
    lossCount.textContent = loss;

    function getComputerChoice() {
        return choices[Math.floor(Math.random() * choices.length)];
    }

    function playGame(userChoice) {
        const computerChoice = getComputerChoice();
        let winner = "";

        if (userChoice === computerChoice) {
            winner = "It's a draw!";
        } else if (
            (userChoice === "rock" && computerChoice === "scissors") ||
            (userChoice === "paper" && computerChoice === "rock") ||
            (userChoice === "scissors" && computerChoice === "paper")
        ) {
            winner = "You win!";
        } else {
            winner = "Computer wins!";
        }

        result.textContent = `${winner}`;
        updateScores(winner);
    }

    function updateScores(winner) {
        if (winner === "It's a draw!") {
            draw++;
            localStorage.setItem("draw", draw);
        } else if (winner === "You win!") {
            win++;
            localStorage.setItem("win", win);
        } else {
            loss++;
            localStorage.setItem("loss", loss);
        }

        drawCount.textContent = draw;
        winnerCount.textContent = win;
        lossCount.textContent = loss;
    }

    rockBtn.addEventListener("click", () => playGame("rock"));
    paperBtn.addEventListener("click", () => playGame("paper"));
    scissorsBtn.addEventListener("click", () => playGame("scissors"));