// ----- GAME STATE (variables) -----
let secretNumber = generateSecretNumber();
let attempts = 0;
let guessHistory = [];   // array to remember every guess this round
let gameOver = false;

// grab elements from the DOM once, so we don't query repeatedly
const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const newGameBtn = document.getElementById('newGameBtn');
const messageEl = document.getElementById('message');
const attemptsEl = document.getElementById('attempts');
const historyList = document.getElementById('historyList');

// ----- FUNCTIONS -----

// returns a random whole number from 1 to 100
function generateSecretNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

// the core game logic, runs every time the player guesses
function checkGuess() {
  if (gameOver) return;

  const guess = Number(guessInput.value);

  // basic validation
  if (!guess || guess < 1 || guess > 100) {
    messageEl.textContent = 'Enter a number between 1 and 100.';
    messageEl.className = 'message too-high';
    return;
  }

  attempts++;
  guessHistory.push(guess);

  // ----- CONDITION (if / else) that drives the rules -----
  if (guess === secretNumber) {
    messageEl.textContent = `Correct! The number was ${secretNumber}. You got it in ${attempts} tries.`;
    messageEl.className = 'message correct';
    gameOver = true;
  } else if (guess > secretNumber) {
    messageEl.textContent = 'Too high. Try a lower number.';
    messageEl.className = 'message too-high';
  } else {
    messageEl.textContent = 'Too low. Try a higher number.';
    messageEl.className = 'message too-low';
  }

  attemptsEl.textContent = `Attempts: ${attempts}`;
  renderHistory();
  guessInput.value = '';
  guessInput.focus();
}

// rebuilds the <li> list from guessHistory using a loop
function renderHistory() {
  historyList.innerHTML = ''; // clear old list first

  for (const pastGuess of guessHistory) {
    const li = document.createElement('li');
    li.textContent = pastGuess;
    historyList.appendChild(li);
  }
}

// resets everything for a fresh round
function startNewGame() {
  secretNumber = generateSecretNumber();
  attempts = 0;
  guessHistory = [];
  gameOver = false;

  messageEl.textContent = 'Make your first guess!';
  messageEl.className = 'message';
  attemptsEl.textContent = 'Attempts: 0';
  historyList.innerHTML = '';
  guessInput.value = '';
  guessInput.focus();
}

// ----- EVENTS -----
guessBtn.addEventListener('click', checkGuess);
newGameBtn.addEventListener('click', startNewGame);

// bonus: let Enter key submit a guess too
guessInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') checkGuess();
});