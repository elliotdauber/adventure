// utils.js - Utility functions to break circular dependencies

// Random integer function - moved from levelMaker.js to break circular dependency
export function randomInt(min, max) {
	var random = Math.random();
	var num = random * (max + 1 - min) + min;
	return Math.floor(num);
}

