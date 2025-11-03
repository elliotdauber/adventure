import { currentLevel, enemies, fps, warrior } from "./GameState";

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