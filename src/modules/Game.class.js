'use strict';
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
   */
  constructor(initialState) {
    this.board = initialState || [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];
    this.score = 0;
    this.status = 'idle';
    this.size = 4;
  }

  /**
   * Moves all tiles to the left
   */
  moveLeft() {
    if (this.status !== 'playing') {
      return false;
    }

    let moved = false;
    const newBoard = this.board.map((row) => {
      const filteredRow = row.filter((cell) => cell !== 0);
      const mergedRow = [];

      for (let i = 0; i < filteredRow.length; i++) {
        if (
          i < filteredRow.length - 1 &&
          filteredRow[i] === filteredRow[i + 1]
        ) {
          mergedRow.push(filteredRow[i] * 2);
          this.score += filteredRow[i] * 2;
          i++; // Skip next element
        } else {
          mergedRow.push(filteredRow[i]);
        }
      }

      while (mergedRow.length < this.size) {
        mergedRow.push(0);
      }

      if (JSON.stringify(mergedRow) !== JSON.stringify(row)) {
        moved = true;
      }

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
   */
  moveRight() {
    if (this.status !== 'playing') {
      return false;
    }

    let moved = false;
    const newBoard = this.board.map((row) => {
      const filteredRow = row.filter((cell) => cell !== 0);
      const mergedRow = [];

      for (let i = filteredRow.length - 1; i >= 0; i--) {
        if (i > 0 && filteredRow[i] === filteredRow[i - 1]) {
          mergedRow.unshift(filteredRow[i] * 2);
          this.score += filteredRow[i] * 2;
          i--; // Skip next element
        } else {
          mergedRow.unshift(filteredRow[i]);
        }
      }

      while (mergedRow.length < this.size) {
        mergedRow.unshift(0);
      }

      if (JSON.stringify(mergedRow) !== JSON.stringify(row)) {
        moved = true;
      }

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
   */
  moveUp() {
    if (this.status !== 'playing') {
      return false;
    }

    let moved = false;
    const newBoard = [];

    for (let col = 0; col < this.size; col++) {
      const column = [];

      for (let row = 0; row < this.size; row++) {
        column.push(this.board[row][col]);
      }

      const filteredColumn = column.filter((cell) => cell !== 0);
      const mergedColumn = [];

      for (let i = 0; i < filteredColumn.length; i++) {
        if (
          i < filteredColumn.length - 1 &&
          filteredColumn[i] === filteredColumn[i + 1]
        ) {
          mergedColumn.push(filteredColumn[i] * 2);
          this.score += filteredColumn[i] * 2;
          i++; // Skip next element
        } else {
          mergedColumn.push(filteredColumn[i]);
        }
      }

      while (mergedColumn.length < this.size) {
        mergedColumn.push(0);
      }

      if (JSON.stringify(mergedColumn) !== JSON.stringify(column)) {
        moved = true;
      }

      for (let row = 0; row < this.size; row++) {
        if (!newBoard[row]) {
          newBoard[row] = [];
        }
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
   */
  moveDown() {
    if (this.status !== 'playing') {
      return false;
    }

    let moved = false;
    const newBoard = [];

    for (let col = 0; col < this.size; col++) {
      const column = [];

      for (let row = 0; row < this.size; row++) {
        column.push(this.board[row][col]);
      }

      const filteredColumn = column.filter((cell) => cell !== 0);
      const mergedColumn = [];

      for (let i = filteredColumn.length - 1; i >= 0; i--) {
        if (i > 0 && filteredColumn[i] === filteredColumn[i - 1]) {
          mergedColumn.unshift(filteredColumn[i] * 2);
          this.score += filteredColumn[i] * 2;
          i--; // Skip next element
        } else {
          mergedColumn.unshift(filteredColumn[i]);
        }
      }

      while (mergedColumn.length < this.size) {
        mergedColumn.unshift(0);
      }

      if (JSON.stringify(mergedColumn) !== JSON.stringify(column)) {
        moved = true;
      }

      for (let row = 0; row < this.size; row++) {
        if (!newBoard[row]) {
          newBoard[row] = [];
        }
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
   */
  getScore() {
    return this.score;
  }

  /**
   * @returns {number[][]}
   */
  getState() {
    return this.board.map((row) => [...row]);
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
   */
  getStatus() {
    return this.status;
  }

  /**
   * Starts the game.
   */
  start() {
    this.board = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];
    this.score = 0;
    this.status = 'playing';
    this.addRandomTile();
    this.addRandomTile();
  }

  /**
   * Resets the game.
   */
  restart() {
    this.start();
  }

  /**
   * Adds a random tile (2 or 4) to an empty cell
   */
  addRandomTile() {
    const emptyCells = [];

    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size; col++) {
        if (this.board[row][col] === 0) {
          emptyCells.push({ row, col });
        }
      }
    }

    if (emptyCells.length > 0) {
      const randomCell =
        emptyCells[Math.floor(Math.random() * emptyCells.length)];

      this.board[randomCell.row][randomCell.col] = Math.random() < 0.9 ? 2 : 4;
    }
  }

  /**
   * Checks if the game is won or lost
   */
  checkGameStatus() {
    // Check for win condition (2048 tile)
    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size; col++) {
        if (this.board[row][col] === 2048) {
          this.status = 'win';

          return;
        }
      }
    }

    // Check for lose condition (no moves available)
    if (!this.hasAvailableMoves()) {
      this.status = 'lose';
    }
  }

  /**
   * Checks if there are any available moves
   */
  hasAvailableMoves() {
    // Check for empty cells
    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size; col++) {
        if (this.board[row][col] === 0) {
          return true;
        }
      }
    }

    // Check for possible merges
    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size; col++) {
        const current = this.board[row][col];

        if (
          (row < this.size - 1 && this.board[row + 1][col] === current) ||
          (col < this.size - 1 && this.board[row][col + 1] === current)
        ) {
          return true;
        }
      }
    }

    return false;
  }
}

export default Game;
