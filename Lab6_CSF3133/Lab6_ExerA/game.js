// ===== Global variables =====
var gameStarted = false;   // becomes true after a valid name is entered
var wins = 0;              // score counters
var losses = 0;
var draws = 0;
var results = [];          // stores "Win", "Lose" or "Draw" for every round
var round = 0;             // round number

// Header row of the history table (used again when resetting)
var historyHeader = "<tr><th>Round</th><th>You</th><th>Computer</th><th>Result</th></tr>";

// ===== startGame(): read the name and allow the game to start =====
function startGame() {
  var name = document.getElementById("playerName").value;
  if (name == "") {
    alert("Please enter your name.");
    return;                                   // stop here
  }
  document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";
  document.getElementById("startTime").innerHTML = "Game started: " + new Date();
  gameStarted = true;
}

// ===== getComputerChoice(): random choice from an array =====
function getComputerChoice() {
  var choices = ["rock", "paper", "scissors"];
  var index = Math.floor(Math.random() * 3);  // 0, 1 or 2
  return choices[index];
}

// ===== playRound(): play one round =====
function playRound(playerChoice) {
  // Check that the game has been started
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  var computerChoice = getComputerChoice();
  var result;

  // Decide the winner with if...else
  if (playerChoice == computerChoice) {
    result = "Draw";
  } else if (playerChoice == "rock" && computerChoice == "scissors") {
    result = "Win";
  } else if (playerChoice == "scissors" && computerChoice == "paper") {
    result = "Win";
  } else if (playerChoice == "paper" && computerChoice == "rock") {
    result = "Win";
  } else {
    result = "Lose";
  }

  // Change the images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  // Show the result and change its colour
  var resultEl = document.getElementById("result");
  if (result == "Win") {
    resultEl.innerHTML = "You win!";
    resultEl.style.color = "green";
    wins++;
  } else if (result == "Lose") {
    resultEl.innerHTML = "You lose!";
    resultEl.style.color = "red";
    losses++;
  } else {
    resultEl.innerHTML = "It's a draw!";
    resultEl.style.color = "grey";
    draws++;
  }

  // Update the scoreboard
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Store the result and add a row to the history table
  results.push(result);
  round++;
  document.getElementById("history").innerHTML +=
    "<tr><td>" + round + "</td><td>" + playerChoice + "</td><td>" +
    computerChoice + "</td><td>" + result + "</td></tr>";
}

// ===== showSummary(): count wins with a for loop =====
function showSummary() {
  var total = results.length;
  if (total == 0) {
    document.getElementById("summary").innerHTML = "No rounds played yet.";
    return;
  }
  var winCount = 0;
  for (var i = 0; i < results.length; i++) {
    if (results[i] == "Win") {
      winCount++;
    }
  }
  var percent = Math.round((winCount / total) * 100);   // rounded win percentage
  document.getElementById("summary").innerHTML =
    "You played " + total + " rounds and won " + percent + "%";
}

// ===== resetGame(): put everything back to the start =====
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  round = 0;
  results = [];                                   // empty the array
  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("history").innerHTML = historyHeader;  // clear history rows
  document.getElementById("result").innerHTML = "";              // clear result message
  document.getElementById("summary").innerHTML = "";
  document.getElementById("playerImg").src = "rock.png";
  document.getElementById("computerImg").src = "rock.png";
}