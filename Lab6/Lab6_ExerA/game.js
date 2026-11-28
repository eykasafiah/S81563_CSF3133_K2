// Game state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

// Start the game after checking player name
function startGame() {
  const nameInput = document.getElementById("playerName").value.trim();

  if (nameInput === "") {
    alert("Please enter your name.");
    return;
  }

  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + nameInput + "!";
  document.getElementById("startTime").innerHTML = "Started on: " + new Date();
}

// Randomly pick rock, paper, or scissors for the computer
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

// Play one round and update UI, score, and history
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();
  roundCount++;

  // Update images for both player and computer
  document.getElementById("playerImg").src = playerChoice + ".jpg";
  document.getElementById("computerImg").src = computerChoice + ".jpg";

  let outcome = "";
  let color = "grey";

  // Decide winner using if...else
  if (playerChoice === computerChoice) {
    outcome = "Draw";
    draws++;
    color = "grey";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
    wins++;
    color = "green";
  } else {
    outcome = "Lose";
    losses++;
    color = "red";
  }

  // Update result text and color
  const resultEl = document.getElementById("result");
  resultEl.innerHTML = "Round " + roundCount + ": You chose " + playerChoice + ", Computer chose " + computerChoice + " — " + outcome + "!";
  resultEl.style.color = color;

  // Update scoreboard
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Store result and append row to history table
  results.push(outcome);
  document.getElementById("historyBody").innerHTML +=
    "<tr>" +
      "<td>" + roundCount + "</td>" +
      "<td>" + playerChoice + "</td>" +
      "<td>" + computerChoice + "</td>" +
      "<td style='color:" + color + "; font-weight:bold;'>" + outcome + "</td>" +
    "</tr>";
}

// Calculate total rounds and rounded win percentage using a loop
function showSummary() {
  if (results.length === 0) {
    document.getElementById("summary").innerHTML = "No rounds played yet.";
    return;
  }

  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const percentage = Math.round((winCount / results.length) * 100);
  document.getElementById("summary").innerHTML =
    "You played " + results.length + " rounds and won " + percentage + "%.";
}

// Reset scores, results array, history table, and messages
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];

  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("summary").innerHTML = "";
}