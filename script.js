// ─────────────────────────────────────────────
//  SPACE QUIZ  –  script.js
//  Uses: arrays, objects, functions, loops, conditions
// ─────────────────────────────────────────────

// ── 1. DATA  (array of question objects) ──────
const questions = [
  {
    question: "What is the closest star to Earth (besides the Sun)?",
    options: ["Barnard's Star", "Proxima Centauri", "Sirius", "Betelgeuse"],
    correct: 1,
    explanation: "Proxima Centauri is about 4.24 light-years away — our nearest stellar neighbour."
  },
  {
    question: "How many planets are in our Solar System?",
    options: ["7", "8", "9", "10"],
    correct: 1,
    explanation: "There are 8 planets. Pluto was reclassified as a dwarf planet in 2006."
  },
  {
    question: "Which planet has the most moons?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    correct: 1,
    explanation: "Saturn holds the record with over 140 confirmed moons."
  },
  {
    question: "What is a light-year?",
    options: [
      "The time it takes light to travel to the Moon",
      "The distance light travels in one year",
      "One billion kilometres",
      "The speed of light"
    ],
    correct: 1,
    explanation: "A light-year is a unit of distance — about 9.46 trillion kilometres."
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Mars", "Mercury"],
    correct: 2,
    explanation: "Mars appears red due to iron oxide (rust) on its surface."
  },
  {
    question: "What is the name of the galaxy that contains our Solar System?",
    options: ["Andromeda", "Triangulum", "The Milky Way", "Sombrero"],
    correct: 2,
    explanation: "We live in the Milky Way, a barred spiral galaxy."
  },
  {
    question: "Approximately how old is the Universe?",
    options: ["4.5 billion years", "9 billion years", "13.8 billion years", "20 billion years"],
    correct: 2,
    explanation: "The Universe is approximately 13.8 billion years old, dating back to the Big Bang."
  },
  {
    question: "What type of object is a pulsar?",
    options: ["A young star", "A rapidly rotating neutron star", "A type of black hole", "A comet"],
    correct: 1,
    explanation: "Pulsars are highly magnetised, rotating neutron stars that emit beams of radiation."
  },
  {
    question: "Which space telescope was launched in December 2021?",
    options: ["Hubble", "Spitzer", "Chandra", "James Webb"],
    correct: 3,
    explanation: "The James Webb Space Telescope launched on 25 December 2021."
  },
  {
    question: "What force keeps planets in orbit around the Sun?",
    options: ["Magnetism", "Nuclear force", "Gravity", "Dark energy"],
    correct: 2,
    explanation: "Gravity is the attractive force between masses that holds planets in their orbits."
  }
];

// ── 2. STATE ───────────────────────────────────
let currentIndex = 0;
let score        = 0;
let answered     = false;
const results    = [];   // stores { correct: bool } for each question

// ── 3. DOM REFERENCES ─────────────────────────
const startScreen   = document.getElementById('start-screen');
const quizScreen    = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

const startBtn    = document.getElementById('start-btn');
const nextBtn     = document.getElementById('next-btn');
const restartBtn  = document.getElementById('restart-btn');

const questionCounter  = document.getElementById('question-counter');
const scoreDisplay     = document.getElementById('score-display');
const progressFill     = document.getElementById('progress-fill');
const questionText     = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackText     = document.getElementById('feedback-text');

const resultIcon      = document.getElementById('result-icon');
const resultHeading   = document.getElementById('result-heading');
const resultScore     = document.getElementById('result-score');
const resultMessage   = document.getElementById('result-message');
const resultBreakdown = document.getElementById('result-breakdown');

// ── 4. FUNCTIONS ──────────────────────────────

// Show one screen, hide the others
function showScreen(screenToShow) {
  const allScreens = [startScreen, quizScreen, resultsScreen];
  for (const screen of allScreens) {
    screen.classList.remove('active');
  }
  screenToShow.classList.add('active');
}

// Render the current question and its options
function renderQuestion() {
  const q = questions[currentIndex];
  answered = false;

  // Update header
  questionCounter.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  scoreDisplay.textContent    = `Score: ${score}`;

  // Update progress bar
  const pct = ((currentIndex + 1) / questions.length) * 100;
  progressFill.style.width = pct + '%';

  // Update question text
  questionText.textContent = q.question;

  // Clear old options and feedback
  optionsContainer.innerHTML = '';
  feedbackText.textContent   = '';
  feedbackText.className     = 'feedback-text';
  nextBtn.classList.add('hidden');

  // Build option buttons using a loop
  for (let i = 0; i < q.options.length; i++) {
    const btn = document.createElement('button');
    btn.className   = 'option-btn';
    btn.textContent = q.options[i];
    btn.dataset.index = i;
    btn.addEventListener('click', handleAnswer);
    optionsContainer.appendChild(btn);
  }
}

// Handle a player's answer selection
function handleAnswer(event) {
  if (answered) return;   // prevent double-clicks
  answered = true;

  const chosen  = parseInt(event.currentTarget.dataset.index);
  const correct = questions[currentIndex].correct;
  const isRight = chosen === correct;

  // Update score
  if (isRight) {
    score++;
    scoreDisplay.textContent = `Score: ${score}`;
  }

  // Record result for breakdown
  results.push({ correct: isRight });

  // Apply visual feedback to all buttons
  const allBtns = optionsContainer.querySelectorAll('.option-btn');
  for (const btn of allBtns) {
    btn.disabled = true;
    const idx = parseInt(btn.dataset.index);
    if (idx === correct) {
      btn.classList.add('correct');
    } else if (idx === chosen && !isRight) {
      btn.classList.add('wrong');
    }
  }

  // Show text feedback + explanation
  if (isRight) {
    feedbackText.textContent = `✓ Correct! ${questions[currentIndex].explanation}`;
    feedbackText.classList.add('correct-msg');
  } else {
    feedbackText.textContent = `✗ Not quite. ${questions[currentIndex].explanation}`;
    feedbackText.classList.add('wrong-msg');
  }

  // Last question: show "See Results", else "Next Question"
  if (currentIndex === questions.length - 1) {
    nextBtn.textContent = 'See Results →';
  } else {
    nextBtn.textContent = 'Next Question →';
  }
  nextBtn.classList.remove('hidden');
}

// Move to the next question or end the game
function advanceQuiz() {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResults();
  }
}

// Build and display the results screen
function showResults() {
  const pct = Math.round((score / questions.length) * 100);

  // Pick icon and message based on score
  let icon, heading, message;

  if (pct === 100) {
    icon    = '🏆';
    heading = 'Perfect Mission!';
    message = 'Flawless. You know the cosmos inside-out.';
  } else if (pct >= 70) {
    icon    = '🌟';
    heading = 'Mission Accomplished!';
    message = 'Great knowledge of space — only a few blind spots remain.';
  } else if (pct >= 40) {
    icon    = '🚀';
    heading = 'Partial Success';
    message = 'A promising start. The universe has more secrets to reveal.';
  } else {
    icon    = '🪐';
    heading = 'Mission Incomplete';
    message = 'Space is vast and full of surprises. Try again!';
  }

  resultIcon.textContent    = icon;
  resultHeading.textContent = heading;
  resultScore.textContent   = `${score} / ${questions.length}`;
  resultMessage.textContent = message;

  // Build question-by-question breakdown using a loop
  resultBreakdown.innerHTML = '';
  for (let i = 0; i < results.length; i++) {
    const item = document.createElement('div');
    item.className = `breakdown-item ${results[i].correct ? 'pass' : 'fail'}`;

    const iconSpan = document.createElement('span');
    iconSpan.className   = 'breakdown-icon';
    iconSpan.textContent = results[i].correct ? '✓' : '✗';

    const textSpan = document.createElement('span');
    textSpan.textContent = `Q${i + 1}: ${questions[i].question}`;

    item.appendChild(iconSpan);
    item.appendChild(textSpan);
    resultBreakdown.appendChild(item);
  }

  showScreen(resultsScreen);
}

// Reset all state and restart the game
function restartGame() {
  currentIndex = 0;
  score        = 0;
  answered     = false;
  results.length = 0;   // clear the results array in place
  renderQuestion();
  showScreen(quizScreen);
}

// ── 5. EVENT LISTENERS ────────────────────────
startBtn.addEventListener('click', function () {
  renderQuestion();
  showScreen(quizScreen);
});

nextBtn.addEventListener('click', advanceQuiz);

restartBtn.addEventListener('click', restartGame);
