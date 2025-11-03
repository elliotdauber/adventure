// inventoryHelpers.js - Helper functions for inventory/shop UI
// Separated from shop.js and inventoryScreen.js to break circular dependencies

export function getItemIndexUnderMouse(x, y, gridX, gridY, gridSlotsX, gridSlotsY, numCols) {
	var relativeX = x - gridX;
	var relativeY = y - gridY;
	var col = Math.floor(relativeX / gridSlotsX);
	var row = Math.floor(relativeY / gridSlotsY);
	var index = col + row * numCols;
	return index;
}

export function getItemColUnderMouse(x, y, gridX, gridY, gridSlotsX) {
	var relativeX = x - gridX;
	var relativeY = y - gridY;
	var col = Math.floor(relativeX / gridSlotsX);
	return col;
}

export function getItemRowUnderMouse(x, y, gridX, gridY, gridSlotsY) {
	var relativeX = x - gridX;
	var relativeY = y - gridY;
	var row = Math.floor(relativeY / gridSlotsY);
	return row;
}

