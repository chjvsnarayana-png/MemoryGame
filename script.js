const board = document.getElementById("gameBoard");
const movesText = document.getElementById("moves");
const resultText = document.getElementById("result");

let symbols = ["🍎","🍌","🍇","🍓","🍍","🥝","🍒","🍉"];
let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matched = 0;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
  board.innerHTML = "";
  cards = shuffle([...symbols, ...symbols]);

  cards.forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <div class="front">${symbol}</div>
      <div class="back">❓</div>
    `;

    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.add("flip");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  moves++;
  movesText.innerText = "Moves: " + moves;

  checkMatch();
}

function checkMatch() {
  let isMatch =
    firstCard.querySelector(".front").innerText ===
    secondCard.querySelector(".front").innerText;

  if (isMatch) {
    matched++;
    resetTurn();

    if (matched === 8) {
      resultText.innerText = "🎉 You Won!";
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flip");
      secondCard.classList.remove("flip");
      resetTurn();
    }, 800);
  }
}

function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function restartGame() {
  moves = 0;
  matched = 0;
  movesText.innerText = "Moves: 0";
  resultText.innerText = "";
  createBoard();
}

createBoard();