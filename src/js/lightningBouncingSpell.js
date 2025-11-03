import { warrior } from "./GameState";
import { lightningBouncingPic, lightningPic, lightningRadialPic } from "./imageLoadingAdv";
import { bouncingProjectile, charProjectile } from "./magicProjectile";
import { Spell } from "./spellClass.js";

export function radialAF() {
	new charProjectile(warrior, warrior.x + 1, warrior.y);
	new charProjectile(warrior, warrior.x + 1, warrior.y + 1);
	new charProjectile(warrior, warrior.x, warrior.y + 1);
	new charProjectile(warrior, warrior.x - 1, warrior.y + 1);
	new charProjectile(warrior, warrior.x - 1, warrior.y);
	new charProjectile(warrior, warrior.x - 1, warrior.y - 1);
	new charProjectile(warrior, warrior.x, warrior.y - 1);
	new charProjectile(warrior, warrior.x + 1, warrior.y - 1);
}

export function bouncingAF(mouseX, mouseY) {
	new bouncingProjectile(warrior, mouseX, mouseY);
}

export function basicAF(mouseX, mouseY) {
	new charProjectile(warrior, mouseX, mouseY);
}

export function rankUpDamage(spell) {
	spell.damage += 0.1;
}

export function rankUpIncreaseBounces(spell) {
	spell.numBounces++;
}

export var lightningSpell = new Spell('lightning')
	.setDamage(0.5)
	.setSpeed(15)
	.setRange(500)
	.setAccuracy(0.5)
	.setAttackRate(-400)
	.setRank(1)
	.setPic(lightningPic)
	.setDisplayPic(lightningPic)
	.setAttackFunction(basicAF)
	.setManaCost(0.5)
	.setRankUpFunction(rankUpDamage)
	.setPrerequisites([]);


export var lightningRadialSpell = new Spell('lightning radial')
	.setDamage(0.5)
	.setSpeed(10)
	.setRange(500)
	.setAccuracy(0.5)
	.setAttackRate(-400)
	.setRank(0)
	.setPic(lightningPic)
	.setDisplayPic(lightningRadialPic)
	.setAttackFunction(radialAF)
	.setManaCost(1.5)
	.setRankUpFunction(rankUpDamage)
	.setPrerequisites([[lightningSpell, 2]]);

export var lightningBouncingSpell = new Spell('lightning bouncing')
	.setDamage(0)
	.setSpeed(10)
	.setRange(500)
	.setAccuracy(1.0)
	.setAttackRate(0)
	.setRank(0)
	.setPic(lightningPic)
	.setDisplayPic(lightningBouncingPic)
	.setManaCost(1)
	.setAttackFunction(bouncingAF)
	.setRankUpFunction(rankUpIncreaseBounces)
	.setPrerequisites([[lightningRadialSpell, 1]]);