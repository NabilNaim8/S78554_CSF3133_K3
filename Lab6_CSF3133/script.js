// ---------- 1. Questions array ----------
// Each question has the text, a list of options, and the index of the correct option.
const questions = [
  {
    question: "What do plants use to make their food?",
    options: ["soil", "sunlight,water & air", "cake", "moonlight"],
    answer: 1
  },
  {
    question: "Which part of the plant is mostly where photosynthesis happens?",
    options: ["the roots", "the pot", "the leaves", "the seeds"],
    answer: 2
  },
  {
    question: "What gives leaves their green color and helps catch sunlight?",
    options: ["chlorophyll", "sugar", "paint", "mitochondria"],
    answer: 0
  },
  {
    question: "What gas do plants give off during photosynthesis that people need to breathe?",
    options: [
      "steam",
      "oxygen",
      "carbon dioxide",
      "Helium"
    ],
    answer: 1
  },
  {
    question: "What would happen to a plant if you kept it in a dark closet for a long time?",
    options: ["It would turn into a tree",
         "Nothing would happen", 
         "It would become weak",
          "the grow became fast"],
    answer: 2
  }
];

// ---------- Variables that change while the quiz runs ----------
const TIME_PER_QUESTION = 15; // seconds
let currentIndex = 0;
let score = 0;
let timeLeft = TIME_PER_QUESTION;
let timerId = null;
let selectedIndex = null;
let answered = false;

// ---------- Grab the HTML elements ----------
const startScreen  = document.getElementById("start-screen");
const quizSection  = document.getElementById("quiz-section");
const startBtn     = document.getElementById("start-btn");
const actionBtn    = document.getElementById("action-btn");
const questionText = document.getElementById("question-text");
const optionsBox   = document.getElementById("options");
const feedbackBox  = document.getElementById("feedback");
const timerEl      = document.getElementById("timer");
const progressEl   = document.getElementById("progress");
const scoreEl      = document.getElementById("score");

// ---------- 2. shuffleQuestions() ----------
// Fisher-Yates shuffle: swaps each item with a random earlier item.
function shuffleQuestions() {
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
}

// ---------- 3. startTimer() ----------
function startTimer() {
  clearInterval(timerId);          // stop any old timer first
  timeLeft = TIME_PER_QUESTION;
  updateTimerText();

  timerId = setInterval(function () {
    timeLeft--;
    updateTimerText();
    if (timeLeft <= 0) {
      clearInterval(timerId);
      timeUp();
    }
  }, 1000);
}

function updateTimerText() {
  timerEl.textContent = "Time left: " + timeLeft + "s";
  timerEl.classList.toggle("warning", timeLeft <= 5);
}

// Called when the timer reaches 0 without an answer being submitted
function timeUp() {
  answered = true;
  revealAnswer();
  showFeedback("Time's up! The correct answer is highlighted.", false);
  setActionButton();
}

// ---------- 4. displayQuestion() ----------
function displayQuestion() {
  const q = questions[currentIndex];
  answered = false;
  selectedIndex = null;

  progressEl.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
  questionText.textContent = q.question;
  feedbackBox.textContent = "";
  feedbackBox.className = "";

  // Build one button per option
  optionsBox.innerHTML = "";
  q.options.forEach(function (text, index) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.textContent = text;
    btn.addEventListener("click", function () {
      if (answered) return;
      selectedIndex = index;
      // highlight only the chosen option
      document.querySelectorAll(".option").forEach(function (b) {
        b.classList.remove("selected");
      });
      btn.classList.add("selected");
      actionBtn.disabled = false;
    });
    optionsBox.appendChild(btn);
  });

  actionBtn.textContent = "Submit answer";
  actionBtn.disabled = true;   // must choose an option first
  startTimer();
}

// ---------- 5. checkAnswer() ----------
function checkAnswer() {
  if (selectedIndex === null || answered) return;

  clearInterval(timerId);
  answered = true;

  const correctIndex = questions[currentIndex].answer;
  const isCorrect = selectedIndex === correctIndex;

  if (isCorrect) {
    score++;
    scoreEl.textContent = "Score: " + score;
    showFeedback("Correct! Well done.", true);
  } else {
    showFeedback("Incorrect. The correct answer is highlighted.", false);
  }

  revealAnswer();
  setActionButton();
}

// Colours the right answer green and a wrong choice red, then locks the buttons
function revealAnswer() {
  const correctIndex = questions[currentIndex].answer;
  const buttons = document.querySelectorAll(".option");
  buttons.forEach(function (btn, index) {
    btn.disabled = true;
    if (index === correctIndex) {
      btn.classList.add("correct");
    } else if (index === selectedIndex) {
      btn.classList.add("wrong");
    }
  });
}

function showFeedback(message, isCorrect) {
  feedbackBox.textContent = message;
  feedbackBox.className = isCorrect ? "correct" : "wrong";
}

// After answering, the button becomes "Next question" (or "See results")
function setActionButton() {
  const isLast = currentIndex === questions.length - 1;
  actionBtn.textContent = isLast ? "See results" : "Next question";
  actionBtn.disabled = false;
}

// ---------- 6. nextQuestion() ----------
function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    displayQuestion();   // also resets the timer
  } else {
    finishQuiz();
  }
}

// ---------- End of quiz ----------
function finishQuiz() {
  clearInterval(timerId);
  progressEl.textContent = "Quiz finished";
  timerEl.textContent = "";
  questionText.textContent = "You scored " + score + " out of " + questions.length + ".";
  optionsBox.innerHTML = "";
  feedbackBox.textContent = "";
  feedbackBox.className = "";
  scoreEl.textContent = "Final score: " + score + " / " + questions.length;

  actionBtn.textContent = "Play again";
  actionBtn.disabled = false;
}

// ---------- 7. startQuiz() ----------
function startQuiz() {
  score = 0;
  currentIndex = 0;
  scoreEl.textContent = "Score: 0";

  shuffleQuestions();
  startScreen.classList.add("hidden");
  quizSection.classList.remove("hidden");
  displayQuestion();
}

// ---------- Button wiring ----------
startBtn.addEventListener("click", startQuiz);

// One button does three jobs depending on the quiz state
actionBtn.addEventListener("click", function () {
  if (actionBtn.textContent === "Submit answer") {
    checkAnswer();
  } else if (actionBtn.textContent === "Play again") {
    startQuiz();
  } else {
    nextQuestion();
  }
});0..toExponential






















