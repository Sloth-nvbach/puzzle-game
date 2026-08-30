"use strict";

const ROWS = 3;
const COLS = 4;
const EMPTY = 0;
const GOAL_BOARD = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, EMPTY];
const TILE_COLORS = {
  1: "bg-green-100 text-green-500",
  2: "bg-red-100 text-red-500",
  3: "bg-blue-100 text-blue-500",
  4: "bg-purple-100 text-purple-500",
  5: "bg-yellow-100 text-yellow-500",
  6: "bg-pink-100 text-pink-500",
  7: "bg-indigo-100 text-indigo-500",
  8: "bg-gray-100 text-gray-500",
  9: "bg-emerald-100 text-emerald-500",
  10: "bg-amber-100 text-amber-500",
  11: "bg-lime-100 text-lime-500"
};

const boardElement = document.querySelector("#board");
const gameButton = document.querySelector("#game-button");
const replayButton = document.querySelector("#replay-button");
const timerElement = document.querySelector("#timer");
const movesElement = document.querySelector("#moves");
const winMessage = document.querySelector("#win-message");
const historyBody = document.querySelector("#history-body");
const emptyHistory = document.querySelector("#empty-history");

let board = [...GOAL_BOARD];
let moves = 0;
let seconds = 0;
let timerId = null;
let isPlaying = false;
let history = [];

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const remainingSeconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function updateStatus() {
  timerElement.textContent = formatTime(seconds);
  movesElement.textContent = moves;
}

function renderBoard() {
  boardElement.replaceChildren();

  board.forEach((value, index) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "tile";
    tile.dataset.index = index;

    if (value === EMPTY) {
      tile.classList.add("tile-empty");
      tile.setAttribute("aria-label", "Ô đen trống");
      tile.disabled = true;
    } else {
      tile.className += ` ${TILE_COLORS[value]}`;
      tile.textContent = value;
      tile.setAttribute("aria-label", `Ô số ${value}`);
      tile.addEventListener("click", () => moveTile(index));
    }

    boardElement.append(tile);
  });
}

function getDestination(direction) {
  const emptyIndex = board.indexOf(EMPTY);
  const row = Math.floor(emptyIndex / COLS);
  const col = emptyIndex % COLS;
  const offsets = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
  const [rowOffset, colOffset] = offsets[direction];
  const nextRow = row + rowOffset;
  const nextCol = col + colOffset;

  if (nextRow < 0 || nextRow >= ROWS || nextCol < 0 || nextCol >= COLS) return -1;
  return nextRow * COLS + nextCol;
}

function swapEmptyWith(destination) {
  const emptyIndex = board.indexOf(EMPTY);
  [board[emptyIndex], board[destination]] = [board[destination], board[emptyIndex]];
}

function move(direction) {
  if (!isPlaying) return false;
  const destination = getDestination(direction);
  if (destination === -1) return false;

  swapEmptyWith(destination);
  moves += 1;
  renderBoard();
  updateStatus();
  checkWin();
  return true;
}

function moveTile(tileIndex) {
  if (!isPlaying) return;
  const emptyIndex = board.indexOf(EMPTY);
  const rowDistance = Math.abs(Math.floor(tileIndex / COLS) - Math.floor(emptyIndex / COLS));
  const colDistance = Math.abs((tileIndex % COLS) - (emptyIndex % COLS));

  if (rowDistance + colDistance !== 1) return;
  swapEmptyWith(tileIndex);
  moves += 1;
  renderBoard();
  updateStatus();
  checkWin();
}

function shuffleOneHundredTimes() {
  do {
    board = [...GOAL_BOARD];
    let previousDirection = null;
    const opposites = { up: "down", down: "up", left: "right", right: "left" };

    for (let count = 0; count < 100; count += 1) {
      let options = ["up", "down", "left", "right"].filter((direction) => getDestination(direction) !== -1);
      if (previousDirection && options.length > 1) {
        options = options.filter((direction) => direction !== opposites[previousDirection]);
      }
      const direction = options[Math.floor(Math.random() * options.length)];
      swapEmptyWith(getDestination(direction));
      previousDirection = direction;
    }
  } while (isSolved());
}

function isSolved() {
  return board.every((value, index) => value === GOAL_BOARD[index]);
}

function startTimer() {
  clearInterval(timerId);
  timerId = setInterval(() => {
    seconds += 1;
    updateStatus();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function startGame() {
  stopTimer();
  shuffleOneHundredTimes();
  moves = 0;
  seconds = 0;
  isPlaying = true;
  gameButton.textContent = "Kết thúc";
  winMessage.classList.add("hidden");
  renderBoard();
  updateStatus();
  startTimer();
}

function endGame() {
  stopTimer();
  board = [...GOAL_BOARD];
  moves = 0;
  seconds = 0;
  isPlaying = false;
  gameButton.textContent = "Bắt đầu";
  winMessage.classList.add("hidden");
  renderBoard();
  updateStatus();
}

function checkWin() {
  if (!isSolved()) return;

  isPlaying = false;
  stopTimer();
  history.push({ moves, time: formatTime(seconds) });
  renderHistory();
  gameButton.textContent = "Bắt đầu";
  winMessage.classList.remove("hidden");
}

function renderHistory() {
  historyBody.replaceChildren();
  emptyHistory.classList.toggle("hidden", history.length > 0);

  history.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `<td class="px-4 py-3">${index + 1}</td><td class="px-4 py-3">${item.moves}</td><td class="px-4 py-3 tabular-nums">${item.time}</td>`;
    historyBody.append(row);
  });
}

gameButton.addEventListener("click", () => (isPlaying ? endGame() : startGame()));
replayButton.addEventListener("click", startGame);

document.addEventListener("keydown", (event) => {
  const directions = {
    w: "up", arrowup: "up",
    a: "left", arrowleft: "left",
    s: "down", arrowdown: "down",
    d: "right", arrowright: "right"
  };
  const direction = directions[event.key.toLowerCase()];
  if (!direction) return;
  event.preventDefault();
  move(direction);
});

renderBoard();
updateStatus();
renderHistory();
