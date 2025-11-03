import { trackPics } from './imageLoadingAdv.js';
import { trackGrid, currentLevel } from './GameState.js';
import { TRACK_COLS, TRACK_ROWS, TRACK_W, TRACK_H, TRACK_ROAD, TRACK_WALL, TRACK_COLS_ON_SCREEN, TRACK_ROWS_ON_SCREEN } from './mapConstants.js';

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
