import { currentLevel, enemies, fps, warrior } from "./GameState";
import { burningEffectIconPic, knockbackEffectIconPic, lifeStealEffectIconPic, lightningBouncingPic, reflectDamageEffectIconPic, snowflakePic, speedDefenseEffectIconPic } from "./imageLoadingAdv";
import { BOUNCES, burnDefense, DAMAGE, DISTANCE, DPS, DURATION, EffectFunction, knockbackDefense, PERCENT, PROBABILITY, reflectDamage, SPEED, speedIncreaseOnHit } from "./itemEffects";
import { bouncingProjectile, charProjectile, meteorProjectile, rotatingProjectile, spiralingProjectile } from "./magicProjectile";
import { isAdjacentXY } from "./map";
import { lightningBouncingSpell } from "./lightningBouncingSpell.js";

export function multishotAF(mouseX, mouseY) {
	//idea: increase num projectiles with rank
	console.log('multishot');
	var tan = (mouseY - warrior.y) / (mouseX / warrior.x);
	var angle = Math.abs(Math.atan(tan));
	new charProjectile(warrior, mouseX, mouseY);
	if (angle >= Math.PI / 4 && angle <= (3 * Math.PI) / 4) {
		new charProjectile(warrior, mouseX + 50, mouseY);
		new charProjectile(warrior, mouseX - 50, mouseY);
	} else {
		new charProjectile(warrior, mouseX, mouseY + 50);
		new charProjectile(warrior, mouseX, mouseY - 50);
	}
}

export function rotatingAF() {
	new rotatingProjectile(warrior, 50);
}

export function spiralingAF(_mouseX, _mouseY) {
	new spiralingProjectile(warrior);
}

export function meteorAF(mouseX, mouseY) {
	new meteorProjectile(warrior, mouseX, mouseY);
}

export function rankUpSpeed(spell) {
	spell.speed += 1;
}

export function rankUpIncreaseBounces(spell) {
	spell.numBounces++;
}	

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