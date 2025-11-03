// transformUtils.js - Transform utility functions for stats display
// Separated from statsScreen.js to break circular dependencies

export function transformHealth(health) {
	return Math.ceil(health * 10);
}

export function transformMana(mana) {
	return Math.ceil(mana * 10);
}

export function transformDefense(defense) {
	return Math.ceil(defense * 10);
}

export function transformDamage(damage) {
	return Math.ceil(damage * 5);
}

export function transformSpeed(speed) {
	return Math.ceil(speed * 2);
}

export function transformAttackRate(attackRate) {
	return Math.ceil((1100 - attackRate) / 20);
}