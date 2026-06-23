/*------------------------ Cached Element References ------------------------*/
const boardEls = document.querySelector(".board");
const squareEls = document.querySelectorAll(`.sqr`);
const messageEls = document.querySelector(`#message`);
const resetBtnEls = document.querySelector(`#reset`);

/*-------------------------------- Constants --------------------------------*/
const board = [``, ``, ``, ``, ``, ``, ``, ``, ``];
const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

/*---------------------------- Variables (state) ----------------------------*/
let boards = ["", "", "", "", "", "", "", "", ""];
let turn = "X";
let winner = false;
let tie = false;

/*-------------------------------- Functions --------------------------------*/

function init() {
  board.fill("");
  winner = false;
  tie = false;
  turn = "X";
  render();
}

function render() {
  updateBoard();

  updateMessage();
}

function updateBoard() {
  board.forEach((cell, index) => {
    const squareEl = squareEls[index];

    console.log(squareEl);
    squareEls[index].textContent = cell;
  });
}

function updateMessage() {
  if (winner === false && tie === false) {
    messageEls.textContent = `It's ${turn}'s turn!`;
  } else if (winner === false && tie === true) {
    messageEls.textContent = "It's a tie game!";
  } else {
    messageEls.textContent = `Congratulations! Player ${turn} wins!`;
  }
}

function handleClick(event) {
  const squareIndex = event.target.id;

  if (board[squareIndex] === "X" || board[squareIndex] === "O") return;
  if (winner) return;

  placePiece(squareIndex);
  checkWinner();
  checkTie();
  switchPlayerTurn();
  render();
}

function placePiece(index) {
  board[index] = turn;
  console.log(board);

  if (turn === "X") {
    squareEls[index].style.color = "blue";
  } else if (turn === "O") {
    squareEls[index].style.color = "red";
  } else {
    squareEls[index].style.color = "black";
  }
}

function checkWinner() {
  winningCombos.forEach((combo) => {
    const a = board[combo[0]];
    const b = board[combo[1]];
    const c = board[combo[2]];

    if (a && a === b && b === c) {
      winner = true;
    }
  });
}

function checkTie() {
  if (winner !== false) return;

  if (!board.includes("")) {
    tie = true;
  }
}

function switchPlayerTurn() {
  if (winner !== false) return;
  if (turn === "X") {
    turn = "O";
  } else if (turn === "O") {
    turn = "X";
  }
}

init();

/*----------------------------- Event Listeners -----------------------------*/
boardEls.addEventListener(`click`, handleClick);
resetBtnEls.addEventListener(`click`, init);
