// effectUtils.js - Effect utility functions
// Separated from item.js to break circular dependencies with spells.js

import { warrior } from './GameState.js';
import { bouncingProjectile } from './magicProjectile.js';
import { BOUNCES, DAMAGE } from './item.js';

// Import spell definition dynamically to avoid circular dependency
var lightningBouncingSpell = null;

export function setLightningBouncingSpell(spell) {
	lightningBouncingSpell = spell;
}

export function bouncingEffect(target, params) {
	if (lightningBouncingSpell == null) {
		console.error('lightningBouncingSpell not initialized');
		return;
	}
	if (!warrior.currentSpell) {
		return;
	}
	var tempSpell = Object.assign({}, lightningBouncingSpell);
	tempSpell.numBounces = params[BOUNCES];
	tempSpell.damage = params[DAMAGE];
	var lastSpell = warrior.currentSpell;
	warrior.currentSpell = tempSpell;
	new bouncingProjectile(warrior, target.x, target.y);
	warrior.currentSpell = lastSpell;
}

