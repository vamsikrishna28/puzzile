const puzzleContainer = document.getElementById("puzzle-container");
const moveCountEl = document.getElementById("move-count");
const timerEl = document.getElementById("timer");
const shuffleBtn = document.getElementById("shuffle");
const gridSizeSelect = document.getElementById("grid-size");
const tileModeSelect = document.getElementById("tile-mode");
const darkToggle = document.getElementById("dark-toggle");
const moveSound = document.getElementById("move-sound");
const winSound = document.getElementById("win-sound");

let size = 3;
let useImage = true;
let imageUrl = "https://picsum.photos/320";
let tiles = [];
let moves = 0;
let seconds = 0;
let timerInterval = null;

function startTimer() {
  clearInterval(timerInterval);
  seconds = 0;
  timerInterval = setInterval(() => {
    seconds++;
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    timerEl.textContent = `${mins}:${secs}`;
  }, 1000);
}

function init() {
  const total = size * size;
  tiles = [...Array(total - 1).keys()].map(n => n + 1);
  tiles.push("");
  render();
  moves = 0;
  moveCountEl.textContent = moves;
  startTimer();
}

function render() {
  puzzleContainer.style.gridTemplateColumns = `repeat(${size}, 80px)`;
  puzzleContainer.innerHTML = "";
  const tileSize = 80;

  tiles.forEach((value, index) => {
    const tile = document.createElement("div");
    tile.className = "tile";

    if (value === "") {
      tile.classList.add("empty");
    } else if (useImage) {
      tile.classList.add("image-tile");
      const row = Math.floor((value - 1) / size);
      const col = (value - 1) % size;
      tile.style.backgroundImage = `url(${imageUrl})`;
      tile.style.backgroundSize = `${tileSize * size}px ${tileSize * size}px`;
      tile.style.backgroundPosition = `-${col * tileSize}px -${row * tileSize}px`;
    } else {
      tile.classList.add("number-tile");
      tile.textContent = value;
    }

    tile.addEventListener("click", () => moveTile(index));
    puzzleContainer.appendChild(tile);
  });
}

function moveTile(index) {
  const emptyIndex = tiles.indexOf("");
  const row = Math.floor(index / size);
  const col = index % size;
  const emptyRow = Math.floor(emptyIndex / size);
  const emptyCol = emptyIndex % size;

  const isAdjacent =
    (row === emptyRow && Math.abs(col - emptyCol) === 1) ||
    (col === emptyCol && Math.abs(row - emptyRow) === 1);

  if (isAdjacent) {
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    render();
    moveSound.play();
    moves++;
    moveCountEl.textContent = moves;
    checkWin();
  }
}

function shuffleTiles() {
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  render();
  moves = 0;
  moveCountEl.textContent = moves;
  startTimer();
}

function checkWin() {
  const expected = [...Array(size * size - 1).keys()].map(n => n + 1).concat("");
  if (tiles.join() === expected.join()) {
    clearInterval(timerInterval);
    winSound.play();
    setTimeout(() => {
      alert(`🎉 You won in ${moves} moves and ${timerEl.textContent} time!`);
    }, 100);
  }
}

shuffleBtn.addEventListener("click", shuffleTiles);

gridSizeSelect.addEventListener("change", () => {
  size = parseInt(gridSizeSelect.value);
  init();
});

tileModeSelect.addEventListener("change", () => {
  useImage = tileModeSelect.value === "image";
  render();
});

darkToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});

init();
