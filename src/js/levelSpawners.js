// levelSpawners.js - Functions for spawning chests and shops in levels
// Separated from chest.js and shop.js to break circular dependencies
// This file handles the spawning logic without creating cycles

import { GC } from './GlobalConstants.js';
import { TRACK_ROWS, TRACK_COLS, TRACK_W, TRACK_H, SHOP, BLACKSMITH, ARMORER, GEMSMITH, FARMER, CHEST } from './mapConstants.js';
import { trackGrid } from './GameState.js';
import { randomInt } from './utils.js';
import { allGems } from './gem.js';
import { armors, boots, consumables, helmets, shields, weapons } from './item.js';
import { chestClass, chests } from './chest.js';
import { shopClass, shops } from './shop.js';
import { getIndex } from './map.js';

export function spawnChests(maxNumItems, maxCoins, itemArray) {
	chests.length = 0; // Clear array
	for (var row = 0; row < TRACK_ROWS; row++) {
		for (var col = 0; col < TRACK_COLS; col++) {
			var index = getIndex(col, row);
			if (trackGrid[index] == CHEST) {
				var random = Math.floor(Math.random() * maxNumItems); //this max is exclusive
				var newChest = new chestClass(random);
				newChest.x = col * TRACK_W + TRACK_W / 2;
				newChest.y = row * TRACK_H + TRACK_H / 2;
				newChest.generateItems(itemArray);
				newChest.coinYield = randomInt(0, maxCoins);
				chests.push(newChest);
			}
		}
	}
}

export function spawnShops(minNumItems, maxNumItems) {
	shops.length = 0; // Clear array
	for (var row = 0; row < TRACK_ROWS; row++) {
		for (var col = 0; col < TRACK_COLS; col++) {
			var index = getIndex(col, row);
			var itemsArray;
			var type;
			if (trackGrid[index] == SHOP) {
				itemsArray = GC.ALL_SHOP_ITEMS;
				type = 'Shop';
				console.log(`shop at ${index}`);
			} else if (trackGrid[index] == BLACKSMITH) {
				itemsArray = weapons;
				type = 'Blacksmith';
				console.log(`blacksmith at ${index}`);
			} else if (trackGrid[index] == ARMORER) {
				itemsArray = armors.concat(helmets).concat(boots).concat(shields);
				type = 'Armorer';
				console.log(`armorer at ${index}`);
			} else if (trackGrid[index] == GEMSMITH) {
				itemsArray = allGems;
				type = 'Gemsmith';
				console.log(`gemsmith at ${index}`);
			} else if (trackGrid[index] == FARMER) {
				itemsArray = consumables;
				type = 'Farmer';
				console.log(`farmer at ${index}`);
			} else {
				continue;
			}
			var random = Math.floor(Math.random() * (maxNumItems - minNumItems) + minNumItems); //this max is exclusive
			const newShop = new shopClass(type, random, itemsArray);
			newShop.x = col * TRACK_W + TRACK_W / 2;
			newShop.y = row * TRACK_H + TRACK_H / 2;
			shops.push(newShop);
		}
	}
}

