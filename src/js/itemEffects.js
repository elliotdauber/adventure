import { currentLevel, enemies, fps, warrior } from "./GameState";
import { burningEffectIconPic, knockbackEffectIconPic, lifeStealEffectIconPic, lightningBouncingPic, reflectDamageEffectIconPic, snowflakePic, speedDefenseEffectIconPic } from "./imageLoadingAdv";
import { bouncingProjectile } from "./magicProjectile";
import { isAdjacentXY } from "./map";
import { lightningBouncingSpell } from "./spells";

export const DURATION = 0;
export const DAMAGE = 1;
export const DISTANCE = 2;
export const SPEED = 3;
export const PERCENT = 4;
export const PROBABILITY = 5;
export const BOUNCES = 6;
export const DPS = 7;

export function EffectFunction(name) {
	this.name = name;
	this.attackFunction = null;
	this.defenseFunction = null;
	this.params = [null, null, null, null, null, null, null, null];
	this.icon;
	this.chanceToBind = 1;

	this.setAttackFunction = function (fn) {
		this.attackFunction = fn;
		return this;
	};

	this.setDefenseFunction = function (fn) {
		this.defenseFunction = fn;
		return this;
	};

	this.setIcon = function (pic) {
		this.icon = pic;
		return this;
	};

	this.setDuration = function (duration) {
		this.params[DURATION] = duration;
		return this;
	};

	this.setDamage = function (damage) {
		this.params[DAMAGE] = damage;
		return this;
	};

	this.setDistance = function (distance) {
		this.params[DISTANCE] = distance;
		return this;
	};

	this.setSpeed = function (speed) {
		this.params[SPEED] = speed;
		return this;
	};

	this.setPercent = function (percent) {
		this.params[PERCENT] = percent;
		return this;
	};

	this.setProbability = function (prob) {
		this.params[PROBABILITY] = prob;
		return this;
	};

	this.setBounces = function (bounces) {
		this.params[BOUNCES] = bounces;
		return this;
	};

	this.setDPS = function (dps) {
		this.params[DPS] = dps;
		return this;
	};

	this.setChanceToBind = function (prob) {
		this.chanceToBind = prob;
		return this;
	};
}

export var lifeStealEffect = new EffectFunction('Life Steal')
	.setAttackFunction(lifeSteal)
	.setIcon(lifeStealEffectIconPic);

export var knockbackEffect = new EffectFunction('Knockback')
	.setAttackFunction(knockback)
	.setIcon(knockbackEffectIconPic);

export var freezeEffect = new EffectFunction('Freeze').setAttackFunction(freeze).setIcon(snowflakePic);

export var burnEffect = new EffectFunction('Burn').setAttackFunction(burn).setIcon(burningEffectIconPic);

export var lightningChainEffect = new EffectFunction('Lightning Chain')
	.setAttackFunction(lightningChain)
	.setIcon(lightningBouncingPic);

export var splashDamageEffect = new EffectFunction('Splash Damage')
	.setAttackFunction(splashDamage)
	.setIcon(lightningBouncingPic);

export var speedIncreaseOnHitEffect = new EffectFunction('Run Away')
	.setDefenseFunction(speedIncreaseOnHit)
	.setIcon(speedDefenseEffectIconPic);

export var reflectDamageEffect = new EffectFunction('Reflect Damage')
	.setDefenseFunction(reflectDamage)
	.setIcon(reflectDamageEffectIconPic);

export var burnDefenseEffect = new EffectFunction('Burn Attacker')
	.setDefenseFunction(burnDefense)
	.setIcon(burningEffectIconPic);

export var knockbackDefenseEffect = new EffectFunction('Knockback Attacker')
	.setDefenseFunction(knockbackDefense)
	.setIcon(knockbackEffectIconPic);

export function lifeSteal(target, params) {
	if (Math.random() > params[PROBABILITY]) {
		return;
	}
	warrior.health += target.maxHealth * (params[PERCENT] / 100);
	if (warrior.health > warrior.maxHealth) {
		warrior.health = warrior.maxHealth;
	}
}

export function knockback(target, params) {
	if (Math.random() > params[PROBABILITY]) {
		return;
	}
	var dX = target.x - warrior.x;
	var dY = target.y - warrior.y;
	var dist = Math.sqrt(dX * dX + dY * dY);

	target.gotoX = target.x;
	target.gotoY = target.y;

	//fix this with an Object.assign
	while (params[DISTANCE] > 0) {
		var moveX = (params[SPEED] * dX) / dist;
		var moveY = (params[SPEED] * dY) / dist;
		params[DISTANCE] -= Math.sqrt(moveX * moveX + moveY * moveY);

		target.gotoX += moveX;
		target.gotoY += moveY;
	}
	target.knockedBack = true;
	target.knockbackSpeed = params[SPEED];
}

export function freeze(target, params) {
	if (Math.random() > params[PROBABILITY]) {
		return;
	}
	target.frozen = true;
	var index = target.enemiesArrayIndex;
	var currLevel = currentLevel;
	setTimeout(function () {
		if (currentLevel == currLevel) enemies[index].frozen = false;
		else currLevel.enemies[index].frozen = false;
	}, params[DURATION]);
}
	
export function burn(target, params) {
	if (Math.random() > params[PROBABILITY]) {
		return;
	}
	target.burning = true;
	target.burningDamage = params[DPS] / fps;
	var index = target.enemiesArrayIndex;
	var currLevel = currentLevel;
	setTimeout(function () {
		if (currentLevel == currLevel) enemies[index].burning = false;
		else currLevel.enemies[index].burning = false;
	}, params[DURATION]);
}
	
export function lightningChain(target, params) {
	//could add in other parameters here
	if (Math.random() > params[PROBABILITY]) {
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

export function splashDamage(target, params) {
	if (Math.random() > params[PROBABILITY]) {
		return;
	}
	for (var i = 0; i < enemies.length; i++) {
		if (isAdjacentXY(target, enemies[i], params[DISTANCE], params[DISTANCE])) {
			enemies[i].takeDamage(warrior.damage * params[PERCENT] * 0.01);
		}
	}
}

//defense

export function reflectDamage(target, damageDealt, params) {
	//always contain target and damageDealt!!! or it will fail!!! (for armor only)
	if (Math.random() > params[PROBABILITY] || !target) {
		return;
	}
	var damage = damageDealt * (params[PERCENT] * 0.01);
	warrior.health += damage;
	target.takeDamage(damage);
}

export function speedIncreaseOnHit(_target, _damageDealt, params) {
	if (Math.random() > params[PROBABILITY]) {
		return;
	}
	warrior.speed += params[SPEED];
	setTimeout(function () {
		warrior.speed -= params[SPEED];
	}, params[DURATION]); //TODO: edge case if you die before the timeout ends, it will fuck up you speed
}

export function burnDefense(target, _damageDealt, params) {
	//doesn't totally work on melee enemies :(
	if (Math.random() > params[PROBABILITY] || !target) {
		return;
	}
	target.burning = true;
	target.burningDamage = params[DPS] / fps;
	var index = target.enemiesArrayIndex;
	var currLevel = currentLevel;
	setTimeout(function () {
		if (currentLevel == currLevel) enemies[index].burning = false;
		else currLevel.enemies[index].burning = false;
	}, params[DURATION]);
}

export function knockbackDefense(target, _damageDealt, params) {
	if (Math.random() > params[PROBABILITY] || !target) {
		return;
	}
	var dX = target.x - warrior.x;
	var dY = target.y - warrior.y;
	var dist = Math.sqrt(dX * dX + dY * dY);

	target.gotoX = target.x;
	target.gotoY = target.y;

	while (params[DISTANCE] > 0) {
		var moveX = (params[SPEED] * dX) / dist;
		var moveY = (params[SPEED] * dY) / dist;
		params[DISTANCE] -= Math.sqrt(moveX * moveX + moveY * moveY);

		target.gotoX += moveX;
		target.gotoY += moveY;
	}
	target.knockedBack = true;
	target.knockbackSpeed = params[SPEED];
}

export function createEffectCopy(effectToCopy) {
	var effect = Object.assign({}, effectToCopy);
	effect.params = effect.params.slice();
	return effect;
}