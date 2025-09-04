'use strict';

import Game from '../modules/Game.class.js';

// Create game instance
const game = new Game();

// DOM elements
const gameField = document.querySelector('.game-field');
const gameScore = document.querySelector('.game-score');
const startButton = document.querySelector('.button');
const messageStart = document.querySelector('.message-start');
const messageWin = document.querySelector('.message-win');
const messageLose = document.querySelector('.message-lose');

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
  const cells = gameField.querySelectorAll('.field-cell');

  cells.forEach((cell, index) => {
    const row = Math.floor(index / 4);
    const col = index % 4;
    const value = state[row][col];

    // Remove all value classes
    cell.className = 'field-cell';

    // Add value class if cell has a value
    if (value > 0) {
      cell.classList.add(`field-cell--${value}`);
      cell.textContent = value;
    } else {
      cell.textContent = '';
    }
  });
}

// Update messages and button
function updateMessages() {
  const gameStatus = game.getStatus();

  // Hide all messages
  messageStart.classList.add('hidden');
  messageWin.classList.add('hidden');
  messageLose.classList.add('hidden');

  // Show appropriate message and update button
  if (gameStatus === 'idle') {
    messageStart.classList.remove('hidden');
    startButton.textContent = 'Start';
    startButton.classList.remove('restart');
    startButton.classList.add('start');
  } else if (gameStatus === 'win') {
    messageWin.classList.remove('hidden');
    startButton.textContent = 'Restart';
    startButton.classList.remove('start');
    startButton.classList.add('restart');
  } else if (gameStatus === 'lose') {
    messageLose.classList.remove('hidden');
    startButton.textContent = 'Restart';
    startButton.classList.remove('start');
    startButton.classList.add('restart');
  } else if (gameStatus === 'playing') {
    if (gameStarted) {
      startButton.textContent = 'Restart';
      startButton.classList.remove('start');
      startButton.classList.add('restart');
    }
  }
}

// Handle button click
function handleButtonClick() {
  const gameStatus = game.getStatus();

  if (gameStatus === 'idle' || gameStatus === 'win' || gameStatus === 'lose') {
    game.start();
    gameStarted = true;
    updateDisplay();
    updateMessages();
  } else if (gameStatus === 'playing') {
    game.restart();
    updateDisplay();
    updateMessages();
  }
}

// Handle keyboard input
function handleKeyDown(keyboardEvent) {
  if (game.getStatus() !== 'playing') {
    return;
  }

  let moved = false;

  switch (keyboardEvent.key) {
    case 'ArrowLeft':
      moved = game.moveLeft();
      break;
    case 'ArrowRight':
      moved = game.moveRight();
      break;
    case 'ArrowUp':
      moved = game.moveUp();
      break;
    case 'ArrowDown':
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
startButton.addEventListener('click', handleButtonClick);
document.addEventListener('keydown', handleKeyDown);

// Initialize the game when page loads
document.addEventListener('DOMContentLoaded', initGame);
