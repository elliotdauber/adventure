// GameState.js - Centralized game state management
// This module breaks circular dependencies by providing a single source of truth for game state

import { Vector } from './Queue.js';

// Game state variables - previously scattered across multiple files
export var warrior = null; // Will be set by main game
export var enemies = []; // Array of enemy objects
export var projectiles = new Vector(); // Vector of projectile objects
export var currentLevel = null; // Current level object
export var currentArea = null; // Current area object

// Game control state
export var paused = false;
export var gamePaused = false;
export var gameStarted = false;
export var gameLoading = false;
export var levelLoading = false;

// Level arrays - moved here to break circular dependencies
export var allLevelsArray = null;
export var trackGrid = []; // Track grid - moved here to break circular dependency between levelClass and shop/chest

// Game settings
export var gameMode = 'random'; // 'random' or 'story'
export var fps = 50;

// UI state
export var notification = null;
export var selectedTab = 'Game';
export var showingLoseScreen = false;
export var showingWinScreen = false;
export var mouseOverHUD = false;

// Functions to update game state (avoiding direct mutation from other modules)
export function setWarrior(newWarrior) {
    warrior = newWarrior;
}

export function setCurrentLevel(level) {
    currentLevel = level;
}

export function setCurrentArea(area) {
    currentArea = area;
}

export function setGameStarted(started) {
    gameStarted = started;
}

export function setGamePaused(paused) {
    gamePaused = paused;
}

export function setGameLoading(loading) {
    gameLoading = loading;
}

export function setLevelLoading(loading) {
    levelLoading = loading;
}

export function setPaused(pausedState) {
    paused = pausedState;
}

export function setGameMode(mode) {
    gameMode = mode;
}

export function setNotification(notif) {
    notification = notif;
}

export function setSelectedTab(tab) {
	selectedTab = tab;
}

export function setShowingLoseScreen(show) {
	showingLoseScreen = show;
}

export function setShowingWinScreen(show) {
	showingWinScreen = show;
}

export function setMouseOverHUD(over) {
	mouseOverHUD = over;
}

// Functions to reset game state
export function resetProjectilesAndEnemies() {
    projectiles = new Vector();
    enemies = [];
}

export function resetGameState() {
    warrior = null;
    currentLevel = null;
    currentArea = null;
    paused = false;
    gamePaused = false;
    gameStarted = false;
    gameLoading = false;
    levelLoading = false;
    notification = null;
    resetProjectilesAndEnemies();
} 