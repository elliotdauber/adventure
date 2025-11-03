export class Spell {
	constructor(name) {
		this.name = name;
		this.attackFunction;
		this.effectFunctions = [];
		this.manaCost;
		this.pic;
		this.displayPic;
		this.damage;
		this.speed;
		this.accuracy;
		this.attackRate;
		this.range;
		this.rank;
		this.prerequisites = [];
		this.rankUpFunction;
		this.skillTreeX;
		this.skillTreeY;
		this.numBounces = 3; //only used for boucing spells
	}
	setDamage(damage) {
		this.damage = damage;
		return this;
	}
	setSpeed(speed) {
		this.speed = speed;
		return this;
	}
	setAccuracy(acc) {
		this.accuracy = acc;
		return this;
	}
	setAttackRate(attackRate) {
		this.attackRate = attackRate;
		return this;
	}
	setRange(range) {
		this.range = range;
		return this;
	}
	setPic(pic) {
		this.pic = pic;
		return this;
	}
	setDisplayPic(displayPic) {
		this.displayPic = displayPic;
		return this;
	}
	setRank(rank) {
		this.rank = rank;
		return this;
	}
	setNextSpells(spellArray) {
		this.nextSpells = spellArray;
		return this;
	}
	setAttackFunction(attackFunction) {
		this.attackFunction = attackFunction;
		return this;
	}
	setManaCost(manaCost) {
		this.manaCost = manaCost;
		return this;
	}
	setSkillTreeXY(x, y) {
		this.skillTreeX = x;
		this.skillTreeY = y;
		return this;
	}
	setPrerequisites(prerequisites) {
		this.prerequisites = prerequisites;
		return this;
	}
	setRankUpFunction(fn) {
		this.rankUpFunction = fn;
		return this;
	}
	// Spell.prototype.addSpecialAttackFunction = function(fn, paramsArray) {
	// 	this.specialAttackFunctions.push({
	// 										attackFunction: fn,
	// 										params: paramsArray
	// 									})
	// 	return this;
	// };
	addEffectFunction(effectFunction) {
		this.effectFunctions.push(effectFunction); //effectFunction refers to the class
		return this;
	}
}