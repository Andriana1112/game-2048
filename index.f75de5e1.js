"use strict";
// Game class definition
class Game {
    /**
   * Creates a new game instance.
   *
   * @param {number[][]} initialState
   * The initial state of the board.
   * @default
   * [[0, 0, 0, 0],
   *  [0, 0, 0, 0],
   *  [0, 0, 0, 0],
   *  [0, 0, 0, 0]]
   *
   * If passed, the board will be initialized with the provided
   * initial state.
   */ constructor(initialState){
        this.board = initialState || [
            [
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0
            ]
        ];
        this.score = 0;
        this.status = "idle";
        this.size = 4;
    }
    /**
   * Moves all tiles to the left
   */ moveLeft() {
        if (this.status !== "playing") return false;
        let moved = false;
        const newBoard = this.board.map((row)=>{
            const filteredRow = row.filter((cell)=>cell !== 0);
            const mergedRow = [];
            for(let i = 0; i < filteredRow.length; i++)if (i < filteredRow.length - 1 && filteredRow[i] === filteredRow[i + 1]) {
                mergedRow.push(filteredRow[i] * 2);
                this.score += filteredRow[i] * 2;
                i++; // Skip next element
            } else mergedRow.push(filteredRow[i]);
            while(mergedRow.length < this.size)mergedRow.push(0);
            if (JSON.stringify(mergedRow) !== JSON.stringify(row)) moved = true;
            return mergedRow;
        });
        if (moved) {
            this.board = newBoard;
            this.addRandomTile();
            this.checkGameStatus();
        }
        return moved;
    }
    /**
   * Moves all tiles to the right
   */ moveRight() {
        if (this.status !== "playing") return false;
        let moved = false;
        const newBoard = this.board.map((row)=>{
            const filteredRow = row.filter((cell)=>cell !== 0);
            const mergedRow = [];
            for(let i = filteredRow.length - 1; i >= 0; i--)if (i > 0 && filteredRow[i] === filteredRow[i - 1]) {
                mergedRow.unshift(filteredRow[i] * 2);
                this.score += filteredRow[i] * 2;
                i--; // Skip next element
            } else mergedRow.unshift(filteredRow[i]);
            while(mergedRow.length < this.size)mergedRow.unshift(0);
            if (JSON.stringify(mergedRow) !== JSON.stringify(row)) moved = true;
            return mergedRow;
        });
        if (moved) {
            this.board = newBoard;
            this.addRandomTile();
            this.checkGameStatus();
        }
        return moved;
    }
    /**
   * Moves all tiles up
   */ moveUp() {
        if (this.status !== "playing") return false;
        let moved = false;
        const newBoard = [];
        for(let col = 0; col < this.size; col++){
            const column = [];
            for(let row = 0; row < this.size; row++)column.push(this.board[row][col]);
            const filteredColumn = column.filter((cell)=>cell !== 0);
            const mergedColumn = [];
            for(let i = 0; i < filteredColumn.length; i++)if (i < filteredColumn.length - 1 && filteredColumn[i] === filteredColumn[i + 1]) {
                mergedColumn.push(filteredColumn[i] * 2);
                this.score += filteredColumn[i] * 2;
                i++; // Skip next element
            } else mergedColumn.push(filteredColumn[i]);
            while(mergedColumn.length < this.size)mergedColumn.push(0);
            if (JSON.stringify(mergedColumn) !== JSON.stringify(column)) moved = true;
            for(let row = 0; row < this.size; row++){
                if (!newBoard[row]) newBoard[row] = [];
                newBoard[row][col] = mergedColumn[row];
            }
        }
        if (moved) {
            this.board = newBoard;
            this.addRandomTile();
            this.checkGameStatus();
        }
        return moved;
    }
    /**
   * Moves all tiles down
   */ moveDown() {
        if (this.status !== "playing") return false;
        let moved = false;
        const newBoard = [];
        for(let col = 0; col < this.size; col++){
            const column = [];
            for(let row = 0; row < this.size; row++)column.push(this.board[row][col]);
            const filteredColumn = column.filter((cell)=>cell !== 0);
            const mergedColumn = [];
            for(let i = filteredColumn.length - 1; i >= 0; i--)if (i > 0 && filteredColumn[i] === filteredColumn[i - 1]) {
                mergedColumn.unshift(filteredColumn[i] * 2);
                this.score += filteredColumn[i] * 2;
                i--; // Skip next element
            } else mergedColumn.unshift(filteredColumn[i]);
            while(mergedColumn.length < this.size)mergedColumn.unshift(0);
            if (JSON.stringify(mergedColumn) !== JSON.stringify(column)) moved = true;
            for(let row = 0; row < this.size; row++){
                if (!newBoard[row]) newBoard[row] = [];
                newBoard[row][col] = mergedColumn[row];
            }
        }
        if (moved) {
            this.board = newBoard;
            this.addRandomTile();
            this.checkGameStatus();
        }
        return moved;
    }
    /**
   * @returns {number}
   */ getScore() {
        return this.score;
    }
    /**
   * @returns {number[][]}
   */ getState() {
        return this.board.map((row)=>[
                ...row
            ]);
    }
    /**
   * Returns the current game status.
   *
   * @returns {string} One of: 'idle', 'playing', 'win', 'lose'
   *
   * `idle` - the game has not started yet (the initial state);
   * `playing` - the game is in progress;
   * `win` - the game is won;
   * `lose` - the game is lost
   */ getStatus() {
        return this.status;
    }
    /**
   * Starts the game.
   */ start() {
        this.board = [
            [
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0
            ]
        ];
        this.score = 0;
        this.status = "playing";
        this.addRandomTile();
        this.addRandomTile();
    }
    /**
   * Resets the game.
   */ restart() {
        this.start();
    }
    /**
   * Adds a random tile (2 or 4) to an empty cell
   */ addRandomTile() {
        const emptyCells = [];
        for(let row = 0; row < this.size; row++){
            for(let col = 0; col < this.size; col++)if (this.board[row][col] === 0) emptyCells.push({
                row,
                col
            });
        }
        if (emptyCells.length > 0) {
            const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            this.board[randomCell.row][randomCell.col] = Math.random() < 0.9 ? 2 : 4;
        }
    }
    /**
   * Checks if the game is won or lost
   */ checkGameStatus() {
        // Check for win condition (2048 tile)
        for(let row = 0; row < this.size; row++){
            for(let col = 0; col < this.size; col++)if (this.board[row][col] === 2048) {
                this.status = "win";
                return;
            }
        }
        // Check for lose condition (no moves available)
        if (!this.hasAvailableMoves()) this.status = "lose";
    }
    /**
   * Checks if there are any available moves
   */ hasAvailableMoves() {
        // Check for empty cells
        for(let row = 0; row < this.size; row++)for(let col = 0; col < this.size; col++){
            if (this.board[row][col] === 0) return true;
        }
        // Check for possible merges
        for(let row = 0; row < this.size; row++)for(let col = 0; col < this.size; col++){
            const current = this.board[row][col];
            if (row < this.size - 1 && this.board[row + 1][col] === current || col < this.size - 1 && this.board[row][col + 1] === current) return true;
        }
        return false;
    }
}
// Create game instance
const game = new Game();
// DOM elements
const gameField = document.querySelector(".game-field");
const gameScore = document.querySelector(".game-score");
const startButton = document.querySelector(".button");
const messageStart = document.querySelector(".message-start");
const messageWin = document.querySelector(".message-win");
const messageLose = document.querySelector(".message-lose");
// Game state
let gameStarted = false;
// Initialize the game
function initGame() {
    updateDisplay();
    updateMessages();
}
// Update the game display
function updateDisplay() {
    const state = game.getState();
    // Update score
    gameScore.textContent = game.getScore();
    // Update cells
    const cells = gameField.querySelectorAll(".field-cell");
    cells.forEach((cell, index)=>{
        const row = Math.floor(index / 4);
        const col = index % 4;
        const value = state[row][col];
        // Remove all value classes
        cell.className = "field-cell";
        // Add value class if cell has a value
        if (value > 0) {
            cell.classList.add(`field-cell--${value}`);
            cell.textContent = value;
        } else cell.textContent = "";
    });
}
// Update messages and button
function updateMessages() {
    const gameStatus = game.getStatus();
    // Hide all messages
    messageStart.classList.add("hidden");
    messageWin.classList.add("hidden");
    messageLose.classList.add("hidden");
    // Show appropriate message and update button
    if (gameStatus === "idle") {
        messageStart.classList.remove("hidden");
        startButton.textContent = "Start";
        startButton.classList.remove("restart");
        startButton.classList.add("start");
    } else if (gameStatus === "win") {
        messageWin.classList.remove("hidden");
        startButton.textContent = "Restart";
        startButton.classList.remove("start");
        startButton.classList.add("restart");
    } else if (gameStatus === "lose") {
        messageLose.classList.remove("hidden");
        startButton.textContent = "Restart";
        startButton.classList.remove("start");
        startButton.classList.add("restart");
    } else if (gameStatus === "playing") {
        if (gameStarted) {
            startButton.textContent = "Restart";
            startButton.classList.remove("start");
            startButton.classList.add("restart");
        }
    }
}
// Handle button click
function handleButtonClick() {
    const gameStatus = game.getStatus();
    if (gameStatus === "idle" || gameStatus === "win" || gameStatus === "lose") {
        game.start();
        gameStarted = true;
        updateDisplay();
        updateMessages();
    } else if (gameStatus === "playing") {
        game.restart();
        updateDisplay();
        updateMessages();
    }
}
// Handle keyboard input
function handleKeyDown(keyboardEvent) {
    if (game.getStatus() !== "playing") return;
    let moved = false;
    switch(keyboardEvent.key){
        case "ArrowLeft":
            moved = game.moveLeft();
            break;
        case "ArrowRight":
            moved = game.moveRight();
            break;
        case "ArrowUp":
            moved = game.moveUp();
            break;
        case "ArrowDown":
            moved = game.moveDown();
            break;
        default:
            return;
    }
    if (moved) {
        updateDisplay();
        updateMessages();
    }
}
// Event listeners
startButton.addEventListener("click", handleButtonClick);
document.addEventListener("keydown", handleKeyDown);
// Initialize the game when page loads
document.addEventListener("DOMContentLoaded", initGame);

//# sourceMappingURL=index.f75de5e1.js.map
