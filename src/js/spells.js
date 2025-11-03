import {
	bouncingProjectile,
	charProjectile,
	meteorProjectile,
	rotatingProjectile,
	spiralingProjectile,
} from './magicProjectile.js';
import { warrior } from './GameState.js';
import { createEffectCopy } from './itemEffects.js';
import { burnEffect, freezeEffect } from './itemAttackEffects.js';
import {
	fireballPic,
	lightningPic,
	snowflakePic,
	fireballRadialPic,
	lightningRadialPic,
	snowflakeRadialPic,
	fireballMultishotPic,
	snowflakeRotatingPic,
	fireballSpiralingPic,
} from './imageLoadingAdv.js';
import { Spell } from './spellClass.js';

function radialAF() {
	new charProjectile(warrior, warrior.x + 1, warrior.y);
	new charProjectile(warrior, warrior.x + 1, warrior.y + 1);
	new charProjectile(warrior, warrior.x, warrior.y + 1);
	new charProjectile(warrior, warrior.x - 1, warrior.y + 1);
	new charProjectile(warrior, warrior.x - 1, warrior.y);
	new charProjectile(warrior, warrior.x - 1, warrior.y - 1);
	new charProjectile(warrior, warrior.x, warrior.y - 1);
	new charProjectile(warrior, warrior.x + 1, warrior.y - 1);
}

function multishotAF(mouseX, mouseY) {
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

function basicAF(mouseX, mouseY) {
	new charProjectile(warrior, mouseX, mouseY);
}

function rotatingAF() {
	new rotatingProjectile(warrior, 50);
}

export function bouncingAF(mouseX, mouseY) {
	new bouncingProjectile(warrior, mouseX, mouseY);
}

function spiralingAF(_mouseX, _mouseY) {
	new spiralingProjectile(warrior);
}

function meteorAF(mouseX, mouseY) {
	new meteorProjectile(warrior, mouseX, mouseY);
}

function rankUpDamage(spell) {
	spell.damage += 0.1;
}

function rankUpSpeed(spell) {
	spell.speed += 1;
}

export var fireballSpell = new Spell('fireball')
	.setDamage(1)
	.setSpeed(10)
	.setRange(300)
	.setAccuracy(0.95)
	.setAttackRate(-200)
	.setRank(1)
	.setPic(fireballPic)
	.setDisplayPic(fireballPic)
	.setAttackFunction(basicAF)
	.setManaCost(0.5)
	.setRankUpFunction(rankUpDamage)
	.addEffectFunction(createEffectCopy(burnEffect).setDuration(3000).setDPS(0.5).setProbability(0.8))
	.setPrerequisites([]);

export var snowflakeSpell = new Spell('snowflake')
	.setDamage(2)
	.setSpeed(5)
	.setRange(200)
	.setAccuracy(0.8)
	.setAttackRate(-300)
	.setRank(1)
	.setPic(snowflakePic)
	.setDisplayPic(snowflakePic)
	.setAttackFunction(basicAF)
	.setManaCost(0.5)
	.setRankUpFunction(rankUpDamage)
	.addEffectFunction(createEffectCopy(freezeEffect).setDuration(3000).setProbability(0.8))
	.setPrerequisites([]);

export var fireballRadialSpell = new Spell('fireball radial')
	.setDamage(1)
	.setSpeed(4)
	.setRange(300)
	.setAccuracy(0.95)
	.setAttackRate(-200)
	.setRank(0)
	.setPic(fireballPic)
	.setDisplayPic(fireballRadialPic)
	.setAttackFunction(radialAF)
	.setManaCost(1.5)
	.setRankUpFunction(rankUpDamage)
	.addEffectFunction(createEffectCopy(burnEffect).setDuration(3000).setDPS(0.5).setProbability(1))
	.setPrerequisites([[fireballSpell, 1]]);

export var snowflakeRadialSpell = new Spell('snowflake radial')
	.setDamage(2)
	.setSpeed(5)
	.setRange(200)
	.setAccuracy(0.8)
	.setAttackRate(-300)
	.setRank(0)
	.setPic(snowflakePic)
	.setDisplayPic(snowflakeRadialPic)
	.setAttackFunction(radialAF)
	.setManaCost(1.5)
	.setRankUpFunction(rankUpDamage)
	.addEffectFunction(createEffectCopy(freezeEffect).setDuration(5000).setProbability(1))
	.setPrerequisites([[snowflakeSpell, 3]]);

export var fireballMultishotSpell = new Spell('fireball multishot')
	.setDamage(2)
	.setSpeed(7)
	.setAccuracy(0.95)
	.setAttackRate(0)
	.setRank(0)
	.setPic(fireballPic)
	.setDisplayPic(fireballMultishotPic)
	.setManaCost(1)
	.setAttackFunction(multishotAF)
	.setRankUpFunction(rankUpDamage)
	.addEffectFunction(createEffectCopy(burnEffect).setDuration(3000).setDPS(0.5).setProbability(0.5))
	.setPrerequisites([
		[fireballRadialSpell, 2],
		// [lightningRadialSpell, 2],
	]);

export var snowflakeRotatingSpell = new Spell('snowflake rotating')
	.setDamage(0)
	.setSpeed(7)
	.setAccuracy(0.95)
	.setAttackRate(0)
	.setRank(0)
	.setPic(snowflakePic)
	.setDisplayPic(snowflakeRotatingPic)
	.setManaCost(5)
	.setAttackFunction(rotatingAF)
	.setRankUpFunction(rankUpSpeed)
	.addEffectFunction(createEffectCopy(freezeEffect).setDuration(1000).setProbability(1))
	.setPrerequisites([[snowflakeRadialSpell, 1]]);

export var fireballSpiralingSpell = new Spell('fireball spiraling')
	.setDamage(0)
	.setSpeed(8)
	.setRange(200)
	.setAccuracy(1.0)
	.setAttackRate(-300)
	.setRank(0)
	.setPic(fireballPic)
	.setDisplayPic(fireballSpiralingPic)
	.setManaCost(1)
	.setAttackFunction(spiralingAF)
	.setRankUpFunction(rankUpDamage)
	.addEffectFunction(createEffectCopy(burnEffect).setDuration(3000).setDPS(0.5).setProbability(0.75))
	.setPrerequisites([[fireballMultishotSpell, 1]]);

export var meteorSpell = new Spell('meteor')
	.setDamage(4)
	.setSpeed(4)
	.setRange(300)
	.setAccuracy(1)
	.setAttackRate(-300)
	.setRank(0)
	.setPic(fireballPic)
	.setDisplayPic(fireballPic)
	.setAttackFunction(meteorAF)
	.setManaCost(2.0)
	.setRankUpFunction(rankUpDamage)
	.addEffectFunction(createEffectCopy(burnEffect).setDuration(4000).setDPS(1).setProbability(1))
	.setPrerequisites([]);
