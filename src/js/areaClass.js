import { area1Levels, area2Levels, area2Start, lobby, bossRoom } from './allLevels.js';
import {
	iceCreamNPC,
	kyleNPC,
	questBaseball,
	questBaseballBat,
	questCar,
	questCar2,
	questHeart,
} from './questClass.js';
import { linkLevels, loadLevel, setSpawn } from './levelClass.js';
import { currentLevel, allLevelsArray } from './GameState.js';
import { TELEPORT, TRACK_GOAL } from './mapConstants.js';
import { createPlayableRandomLevels } from './levelMaker.js';

var randomAreasArray = [];
var currentRandomArea = 0;
// allLevelsArray moved to GameState.js to break circular dependency

export function loadArea(area) {
	currentArea = area;
	currentLevel = area.firstLevel;
	// allLevelsArray is imported from GameState.js and can be reassigned
	allLevelsArray = area.levelArray;
	linkLevels(allLevelsArray);
	loadLevel(currentLevel);
}

export function areaNextObject() {
	this.trackCodes = [];
	this.areas = [];
}

areaNextObject.prototype.addPair = function (trackCode, nextArea) {
	this.trackCodes.push(trackCode);
	this.areas.push(nextArea);
	return this;
};

export var area1;
export var area2 = new areaClass(area2Levels, area2Start, 'area 2', null);

var area1Next = new areaNextObject().addPair(TRACK_GOAL, area2);

export function areaClass(levelArray, firstLevel, name, next) {
	this.levelArray = levelArray;
	this.firstLevel = firstLevel;
	this.name = name;
	this.visited = false;
	this.next = next; //this will probably be some sort of array at some point
}

export function randomAreaClass(numLevels, NPCArray, questItemsArray, bossRoom) {
	this.numLevels = numLevels;
	this.levelArray = [];
	// this.firstLevel = firstLevel;
	this.NPCArray = NPCArray;
	this.questItemsArray = questItemsArray;
	this.bossRoom = bossRoom; //this will probably be some sort of array at some point

	this.createLevels = function () {
		createPlayableRandomLevels(this.numLevels, this.bossRoom, this.NPCArray, this.questItemsArray);
	};
}

area1 = new areaClass(area1Levels, lobby, 'area 1', area1Next);

export var currentArea = area1;

//var allAreasArray = [area1, area2];

export function setRandomAreas(numRandomLevels) {
	var randomArea1 = new randomAreaClass(numRandomLevels, [iceCreamNPC], [questCar, questCar2, questHeart], bossRoom);
	var randomArea2 = new randomAreaClass(10, [kyleNPC], [questBaseball, questBaseballBat], bossRoom);

	randomAreasArray = [randomArea1, randomArea2];
	currentRandomArea = 0;
}

export function loadNextRandomArea() {
	setSpawn(TELEPORT);
	if (currentRandomArea < randomAreasArray.length) {
		randomAreasArray[currentRandomArea].createLevels();
	}
	currentRandomArea++;
	if (currentRandomArea != 1) {
		loadLevel(currentLevel); //first one is loaded in mainAdv.js
	}
}
