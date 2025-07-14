export const TRACK_W = 50;
export const TRACK_H = 50;
export const TRACK_COLS = 50; //30;
export const TRACK_ROWS = 32; //18;
export const TRACK_COLS_ON_SCREEN = 24;
export const TRACK_ROWS_ON_SCREEN = 12;

export const TRACK_ROAD = 0;
export const TRACK_WALL = 1;
export const TRACK_START = 2;
export const TRACK_GOAL = 3;
export const TRACK_DOOR = 4;
export const TRACK_KEY = 5;
export const TELEPORT = 6;
export const PORTAL_IN = 7;
export const PORTAL_KEY = 9;
export const ZOMBIE_START = 10;
export const GHOST_START = 11;
export const APPLE = 12;
export const ZOMBIE_SPOT_TAKEN = 13; //dont think this is used
export const DECOR = 14;
export const LEVEL_UP = 15;
export const SHOP = 16;
export const TRACK_ICE = 17;
export const GRAPES = 18;
export const GREEN_PORTAL_IN = 19;
export const GREEN_PORTAL_KEY = 21;
export const CHEST = 22;
export const SPIKES_IN = 23;
export const SPIKES_OUT = 24;
export const CAGE = 25; //not initialized, used in bossCageAttack

export const BLACKSMITH = 60;
export const ARMORER = 61;
export const GEMSMITH = 62;
export const FARMER = 63;

export const SPIDER_START = 30;
export const WEB = 31;
export const POISON = 32;

export const NORTH = 40;
export const EAST = 41;
export const SOUTH = 42;
export const WEST = 43;

export const SPAWN_NORTH = 50;
export const SPAWN_EAST = 51;
export const SPAWN_SOUTH = 52;
export const SPAWN_WEST = 53;

export const BOMB_BOSS_START = 90;

//damaged enemy pics -- here on a formality, never initialized
export const ZOMBIE_DAMAGED = 110;
export const GHOST_DAMAGED = 111;
export const SPIDER_DAMAGED = 130;

export function returnTileType(col, row) {
	if (col >= 0 && col < TRACK_COLS && row >= 0 && row < TRACK_ROWS) {
		var index = getIndex(col, row);
		return trackGrid[index];
	} else {
		return TRACK_WALL;
	}
}

export function getIndexFromXY(x, y) {
	var col = Math.floor(x / TRACK_W);
	var row = Math.floor(y / TRACK_H);
	return getIndex(col, row);
}

export function getIndex(col, row) {
	return TRACK_COLS * row + col;
}

export function getRow(index) {
	return Math.floor(index / TRACK_COLS);
}

export function getCol(index) {
	var row = getRow(index);
	return index - TRACK_COLS * row;
}

export function tileHasTransparency(image) {
	if (image == TRACK_ROAD || image == TRACK_WALL) {
		return false;
	} else return true;
}

export function isBlockNearbyXY(x, y, block) {
	var bottom = trackGrid[getIndexFromXY(x, y + 16)] == block;
	var top = trackGrid[getIndexFromXY(x, y - 16)] == block;
	var left = trackGrid[getIndexFromXY(x - 16, y)] == block;
	var right = trackGrid[getIndexFromXY(x + 16, y)] == block;
	return bottom || top || left || right;
}

function getInventoryLocation(player) {
	var inventoryQuadrant = 0; // Default inventory position
	if (inventoryQuadrant == 0) {
		player.INV_X = (TRACK_COLS_ON_SCREEN - 4) * TRACK_W + 10;
		player.INV_Y = TRACK_H + 10;
	} else if (inventoryQuadrant == 1) {
		player.INV_X = TRACK_W + 10;
		player.INV_Y = TRACK_H + 10;
	} else if (inventoryQuadrant == 2) {
		player.INV_X = TRACK_W + 10;
		player.INV_Y = (TRACK_ROWS_ON_SCREEN - 1) * TRACK_H - 10 - player.INV_H;
	} else if (inventoryQuadrant == 3) {
		player.INV_X = (TRACK_COLS_ON_SCREEN - 4) * TRACK_W + 10;
		player.INV_Y = (TRACK_ROWS_ON_SCREEN - 1) * TRACK_H - 10 - player.INV_H;
	}
}

import { trackPics } from './imageLoadingAdv.js';
import { trackGrid } from './levelClass.js';
import { currentLevel } from './mainAdv.js';

// Global variables from window
var ctx = window.ctx;

export function drawTracks() {
	var index = 0;
	var drawTileX = 0;
	var drawTileY = 0;
	for (var row = 0; row < TRACK_ROWS; row++) {
		for (var col = 0; col < TRACK_COLS; col++) {
			var tileKindHere = trackGrid[index];
			var useImg = trackPics[tileKindHere][currentLevel.theme];
			if (tileHasTransparency(tileKindHere)) {
				ctx.drawImage(trackPics[TRACK_ROAD][currentLevel.theme], drawTileX, drawTileY);
			}
			ctx.drawImage(useImg, drawTileX, drawTileY);
			drawTileX += TRACK_W;
			index++;
		}
		drawTileY += TRACK_H;
		drawTileX = 0; //reset for next row
	}
}

export function isAdjacent(player, enemy, max) {
	var playerCol = Math.floor(player.x / TRACK_W);
	var playerRow = Math.floor(player.y / TRACK_H);
	var enemyCol = Math.floor(enemy.x / TRACK_W);
	var enemyRow = Math.floor(enemy.y / TRACK_H);
	var colDiff = Math.abs(playerCol - enemyCol);
	var rowDiff = Math.abs(playerRow - enemyRow);
	if (colDiff <= max && rowDiff <= max && (colDiff != max || rowDiff != max)) return true;
	return false;
}

export function isAdjacentXY(player, enemy, maxX, maxY) {
	var dX = Math.abs(player.x - enemy.x);
	var dY = Math.abs(player.y - enemy.y);
	if (dX <= maxX && dY <= maxY) return true;
	return false;
}
