import {
	TRACK_ROAD,
	TRACK_WALL,
	DECOR,
	TRACK_GOAL,
	TRACK_DOOR,
	TRACK_KEY,
	PORTAL_IN,
	PORTAL_KEY,
	GREEN_PORTAL_KEY,
	GHOST_START,
	ZOMBIE_START,
	SPIDER_START,
	BOMB_BOSS_START,
	WEB,
	POISON,
	APPLE,
	GRAPES,
	LEVEL_UP,
	CAGE,
	SHOP,
	BLACKSMITH,
	ARMORER,
	GEMSMITH,
	FARMER,
	TRACK_ICE,
	GREEN_PORTAL_IN,
	CHEST,
	TELEPORT,
	SPIKES_IN,
	SPIKES_OUT,
	NORTH,
	EAST,
	SOUTH,
	WEST,
	SPAWN_NORTH,
	SPAWN_EAST,
	SPAWN_SOUTH,
	SPAWN_WEST,
	TRACK_START,
	GHOST_DAMAGED,
	ZOMBIE_DAMAGED,
	SPIDER_DAMAGED,
} from './mapConstants.js';

export var HUD = document.createElement('img');

export var charPic = document.createElement('img');

export var ghostFrozen = document.createElement('img');
export var zombieFrozen = document.createElement('img');
export var spiderFrozen = document.createElement('img');

export var ghostBurning = document.createElement('img');
export var zombieBurning = document.createElement('img');
export var spiderBurning = document.createElement('img');

export var coinPic = document.createElement('img');
export var mediumCoinPic = document.createElement('img');
export var highCoinPic = document.createElement('img');

export var healthCounter = document.createElement('img');
export var healthCounterEmpty = document.createElement('img');
export var keyCounter = document.createElement('img');
export var portalKeyCounter = document.createElement('img');
export var greenPortalKeyCounter = document.createElement('img');

export var companionEye = document.createElement('img');
export var companionMonster = document.createElement('img');
export var companionOrb = document.createElement('img');

export var burningEffectIconPic = document.createElement('img');
export var lifeStealEffectIconPic = document.createElement('img');
export var knockbackEffectIconPic = document.createElement('img');
export var reflectDamageEffectIconPic = document.createElement('img');
export var speedDefenseEffectIconPic = document.createElement('img');

export var fireballPic = document.createElement('img');
export var lightningPic = document.createElement('img');
export var snowflakePic = document.createElement('img');

export var fireballRadialPic = document.createElement('img');
export var lightningRadialPic = document.createElement('img');
export var snowflakeRadialPic = document.createElement('img');

export var fireballMultishotPic = document.createElement('img');
export var lightningBouncingPic = document.createElement('img');
export var snowflakeRotatingPic = document.createElement('img');
export var fireballSpiralingPic = document.createElement('img');

export var bombPic = document.createElement('img');

export var healthAuraPic = document.createElement('img');
export var healthRegenAuraPic = document.createElement('img');
export var defenseAuraPic = document.createElement('img');
export var damageAuraPic = document.createElement('img');

export var healthAuraDisplayPic = document.createElement('img');
export var healthRegenAuraDisplayPic = document.createElement('img');
export var defenseAuraDisplayPic = document.createElement('img');
export var damageAuraDisplayPic = document.createElement('img');

export var redGemPic = document.createElement('img');
export var blueGemPic = document.createElement('img');
export var greenGemPic = document.createElement('img');
export var blackGemPic = document.createElement('img');
export var whiteGemPic = document.createElement('img');
export var purpleGemPic = document.createElement('img');

export var redGemTrianglePic = document.createElement('img');
export var blueGemTrianglePic = document.createElement('img');
export var greenGemTrianglePic = document.createElement('img');
export var blackGemTrianglePic = document.createElement('img');
export var whiteGemTrianglePic = document.createElement('img');
export var purpleGemTrianglePic = document.createElement('img');

export var redGemDiamondPic = document.createElement('img');
export var blueGemDiamondPic = document.createElement('img');
export var greenGemDiamondPic = document.createElement('img');
export var blackGemDiamondPic = document.createElement('img');
export var whiteGemDiamondPic = document.createElement('img');
export var purpleGemDiamondPic = document.createElement('img');

export var bruteFace = document.createElement('img');
export var nerdFace = document.createElement('img');
export var wizardFace = document.createElement('img');

export var nakedTorso = document.createElement('img');
export var nakedFeet = document.createElement('img');

export var questExclamationPic = document.createElement('img');
export var questQuestionPic = document.createElement('img');

export var skillsPageButton = document.createElement('img');

export var trackPics = [];
export var armorPics = [];
export var helmetPics = [];
export var shieldPics = [];
export var weaponPics = [];
export var bootsPics = [];

export var picsToLoad = 0;

export function launch(onDone) {
	picsToLoad--;
	if (picsToLoad == 0) {
		onDone();
	}
}

export function loadCharacterPics(itemCode, filename, type, onDone) {
	if (type == 'armor') {
		armorPics[itemCode] = document.createElement('img');
		beginLoading(armorPics[itemCode], filename, onDone);
	} else if (type == 'helmet') {
		helmetPics[itemCode] = document.createElement('img');
		beginLoading(helmetPics[itemCode], filename, onDone);
	} else if (type == 'shield') {
		shieldPics[itemCode] = document.createElement('img');
		beginLoading(shieldPics[itemCode], filename, onDone);
	} else if (type == 'weapon') {
		weaponPics[itemCode] = document.createElement('img');
		beginLoading(weaponPics[itemCode], filename, onDone);
	} else if (type == 'boots') {
		bootsPics[itemCode] = document.createElement('img');
		beginLoading(bootsPics[itemCode], filename, onDone);
	}
}

export function beginLoading(image, filename, onDone) {
	image.src = `images/${filename}`; //this could be in the wrong spot
	image.onload = () => launch(onDone);
	// image.src = "images/" + filename;
}

export function loadTrackImage(trackCode, filenames, onDone) {
	var theme1 = document.createElement('img');
	var theme2 = document.createElement('img');
	var theme3 = document.createElement('img');
	var theme4 = document.createElement('img');
	trackPics[trackCode] = {
		0: theme1, //DUNGEON_THEME
		1: theme2, //FOREST_THEME
		2: theme3, //BEACH_THEME
		3: theme4, //MOON_THEME
	};
	if (filenames.length == 1) {
		beginLoading(theme1, filenames[0], onDone);
		beginLoading(theme2, filenames[0], onDone);
		beginLoading(theme3, filenames[0], onDone);
		beginLoading(theme4, filenames[0], onDone);
	} else {
		beginLoading(theme1, filenames[0]);
		beginLoading(theme2, filenames[1], onDone);
		beginLoading(theme3, filenames[2], onDone);
		beginLoading(theme4, filenames[3], onDone);
	}
}

export function loadTrackImages(onDone) {
	//PICS FOR GRID MAKER INTERFACE, THIS export function NOT USED IN GAME
	var trackImageList = [
		{ trackType: TRACK_ROAD, filenames: ['dungeonGround.png', 'grassRoad.png', 'sand.png', 'moonFloor.png'] }, //dungeonGround.png
		{ trackType: TRACK_WALL, filenames: ['brick.png', 'treeWall.png', 'water6.png', 'space.png'] }, //brick.png
		{ trackType: DECOR, filenames: ['boulderDecor.png', 'oakTree.png', 'palmTree.png', 'boulderDecor.png'] },
		{ trackType: TRACK_GOAL, filenames: ['star.png'] },
		{ trackType: TRACK_DOOR, filenames: ['door.png'] },
		{ trackType: TRACK_KEY, filenames: ['key.png'] },
		{ trackType: PORTAL_IN, filenames: ['portal.png'] },
		{ trackType: PORTAL_KEY, filenames: ['pinkPortalKey.png'] },
		{ trackType: GREEN_PORTAL_KEY, filenames: ['greenPortalKey.png'] },

		{ trackType: GHOST_START, filenames: ['ghost.png'] },
		{ trackType: ZOMBIE_START, filenames: ['zombie.png'] },
		{ trackType: SPIDER_START, filenames: ['spider.png'] },
		{ trackType: BOMB_BOSS_START, filenames: ['bombBoss.png'] },

		{ trackType: WEB, filenames: ['web.png'] },
		{ trackType: POISON, filenames: ['poisonCloud.png'] },

		{ trackType: APPLE, filenames: ['appleSmall.png'] },
		{ trackType: GRAPES, filenames: ['grapesSmall.png'] },
		{ trackType: LEVEL_UP, filenames: ['levelUp.png'] },

		{ trackType: CAGE, filenames: ['cage.png'] },

		{ trackType: SHOP, filenames: ['shop.png'] },
		{ trackType: BLACKSMITH, filenames: ['blacksmith.png'] },
		{ trackType: ARMORER, filenames: ['armorer.png'] },
		{ trackType: GEMSMITH, filenames: ['gemsmith.png'] },
		{ trackType: FARMER, filenames: ['farmer.png'] },

		{ trackType: TRACK_ICE, filenames: ['ice80.png', 'snow.png', 'snow.png', 'snow.png'] },
		{ trackType: GREEN_PORTAL_IN, filenames: ['greenPortal.png'] },
		{ trackType: CHEST, filenames: ['chest.png'] },
		{ trackType: TELEPORT, filenames: ['teleport.png'] },

		{
			trackType: SPIKES_IN,
			filenames: ['spikesInLight.png', 'spikesInNormal.png', 'spikesInNormal.png', 'spikesInNormal.png'],
		},
		{
			trackType: SPIKES_OUT,
			filenames: ['spikesOutDungeon.png', 'spikesOutForest.png', 'spikesOutBeach.png', 'spikesOutForest.png'],
		},

		{
			trackType: NORTH,
			filenames: ['northExit.png', 'treesNorthExit.png', 'bridgeNorthExit.png', 'moonNorthExit.png'],
		},
		{ trackType: EAST, filenames: ['eastExit.png', 'treesEastExit.png', 'bridgeEastExit.png', 'moonEastExit.png'] },
		{
			trackType: SOUTH,
			filenames: ['southExit.png', 'treesSouthExit.png', 'bridgeSouthExit.png', 'moonSouthExit.png'],
		},
		{ trackType: WEST, filenames: ['westExit.png', 'treesWestExit.png', 'bridgeWestExit.png', 'moonWestExit.png'] },
		{ trackType: SPAWN_NORTH, filenames: ['dungeonGround.png', 'grassRoad.png', 'sand.png', 'moonFloor.png'] },
		{ trackType: SPAWN_EAST, filenames: ['dungeonGround.png', 'grassRoad.png', 'sand.png', 'moonFloor.png'] },
		{ trackType: SPAWN_SOUTH, filenames: ['dungeonGround.png', 'grassRoad.png', 'sand.png', 'moonFloor.png'] },
		{ trackType: SPAWN_WEST, filenames: ['dungeonGround.png', 'grassRoad.png', 'sand.png', 'moonFloor.png'] },
	];

	for (var i = 0; i < trackImageList.length; i++) {
		picsToLoad += 5; //this ensures we won't load the game when using gridBuilder program, CHANGE WHEN ADDING THEMES
		loadTrackImage(trackImageList[i].trackType, trackImageList[i].filenames, onDone);
	}
}

export function loadImages(onDone) {
	var imageList = [
		{ image: HUD, filename: 'HUD4.png' },

		{ image: charPic, filename: 'warrior.png' },
		{ image: companionEye, filename: 'companion.png' },
		{ image: companionMonster, filename: 'companionMonster.png' },
		{ image: companionOrb, filename: 'companionOrb.png' },

		{ image: ghostFrozen, filename: 'ghostFrozen.png' },
		{ image: zombieFrozen, filename: 'zombieFrozen.png' },
		{ image: spiderFrozen, filename: 'spiderFrozen.png' },

		{ image: ghostBurning, filename: 'ghostBurning.png' },
		{ image: zombieBurning, filename: 'zombieBurning.png' },
		{ image: spiderBurning, filename: 'spiderBurning.png' },

		{ image: coinPic, filename: 'coin.png' },
		{ image: mediumCoinPic, filename: 'blueCoin.png' },
		{ image: highCoinPic, filename: 'redCoin.png' },

		{ image: burningEffectIconPic, filename: 'burningEffectIcon.png' },
		{ image: lifeStealEffectIconPic, filename: 'lifeStealEffectIcon.png' },
		{ image: knockbackEffectIconPic, filename: 'knockbackEffectIcon.png' },
		{ image: reflectDamageEffectIconPic, filename: 'reflectEffectIcon.png' },
		{ image: speedDefenseEffectIconPic, filename: 'speedDefenseEffectIcon.png' },

		{ image: fireballPic, filename: 'fireball.png' },
		{ image: lightningPic, filename: 'lightning.png' },
		{ image: snowflakePic, filename: 'snowflake.png' },

		{ image: fireballRadialPic, filename: 'fireballRadial.png' },
		{ image: lightningRadialPic, filename: 'lightningRadial.png' },
		{ image: snowflakeRadialPic, filename: 'snowflakeRadial.png' },

		{ image: fireballMultishotPic, filename: 'fireballMultishot.png' },
		{ image: lightningBouncingPic, filename: 'lightningBouncing.png' },
		{ image: snowflakeRotatingPic, filename: 'snowflakeRotating.png' },
		{ image: fireballSpiralingPic, filename: 'fireballSpiraling.png' },

		{ image: bombPic, filename: 'bomb.png' },

		{ image: healthAuraPic, filename: 'healthBoostAura.png' },
		{ image: healthRegenAuraPic, filename: 'healthRegenAura.png' },
		{ image: defenseAuraPic, filename: 'defenseAura.png' },
		{ image: damageAuraPic, filename: 'damageAura.png' },

		{ image: healthAuraDisplayPic, filename: 'healthBoostAuraDisplay.png' },
		{ image: healthRegenAuraDisplayPic, filename: 'healthRegenAuraDisplay.png' },
		{ image: defenseAuraDisplayPic, filename: 'defenseAuraDisplay.png' },
		{ image: damageAuraDisplayPic, filename: 'damageAuraDisplay.png' },

		{ image: redGemPic, filename: 'redGem.png' },
		{ image: blueGemPic, filename: 'blueGem.png' },
		{ image: greenGemPic, filename: 'greenGem.png' },
		{ image: blackGemPic, filename: 'blackGem.png' },
		{ image: whiteGemPic, filename: 'whiteGem.png' },
		{ image: purpleGemPic, filename: 'purpleGem.png' },

		{ image: redGemTrianglePic, filename: 'redGemTriangle.png' },
		{ image: blueGemTrianglePic, filename: 'blueGemTriangle.png' },
		{ image: greenGemTrianglePic, filename: 'greenGemTriangle.png' },
		{ image: blackGemTrianglePic, filename: 'blackGemTriangle.png' },
		{ image: whiteGemTrianglePic, filename: 'whiteGemTriangle.png' },
		{ image: purpleGemTrianglePic, filename: 'purpleGemTriangle.png' },

		{ image: redGemDiamondPic, filename: 'redGemDiamond.png' },
		{ image: blueGemDiamondPic, filename: 'blueGemDiamond.png' },
		{ image: greenGemDiamondPic, filename: 'greenGemDiamond.png' },
		{ image: blackGemDiamondPic, filename: 'blackGemDiamond.png' },
		{ image: whiteGemDiamondPic, filename: 'whiteGemDiamond.png' },
		{ image: purpleGemDiamondPic, filename: 'purpleGemDiamond.png' },

		{ image: bruteFace, filename: 'bruteFace.png' },
		{ image: nerdFace, filename: 'nerdFace.png' },
		{ image: wizardFace, filename: 'wizardFace.png' },

		{ image: nakedTorso, filename: 'nakedTorso.png' },
		{ image: nakedFeet, filename: 'nakedFeet.png' },

		{ image: questExclamationPic, filename: 'questExclamation.png' },
		{ image: questQuestionPic, filename: 'questQuestion.png' },

		{ image: healthCounter, filename: 'heart.png' },
		{ image: healthCounterEmpty, filename: 'emptyHeart.png' },
		{ image: keyCounter, filename: 'key.png' },
		{ image: portalKeyCounter, filename: 'pinkPortalKey.png' },
		{ image: greenPortalKeyCounter, filename: 'greenPortalKey.png' },

		{ image: skillsPageButton, filename: 'skillsTriangleButton.png' },

		{ trackType: TRACK_ROAD, filenames: ['dungeonGround.png', 'grassRoad.png', 'sand.png', 'moonFloor.png'] },
		{ trackType: TRACK_START, filenames: ['dungeonGround.png', 'grassRoad.png', 'sand.png', 'moonFloor.png'] }, //dungeonGround.png
		{ trackType: TRACK_WALL, filenames: ['brick.png', 'treeWall.png', 'water6.png', 'space.png'] }, //brick.png
		{ trackType: DECOR, filenames: ['boulderDecor.png', 'oakTree.png', 'palmTree.png', 'boulderDecor.png'] },
		{ trackType: TRACK_GOAL, filenames: ['star.png'] },
		{ trackType: TRACK_DOOR, filenames: ['door.png'] },
		{ trackType: TRACK_KEY, filenames: ['key.png'] },
		{ trackType: PORTAL_IN, filenames: ['portal.png'] },
		{ trackType: PORTAL_KEY, filenames: ['pinkPortalKey.png'] },
		{ trackType: GREEN_PORTAL_KEY, filenames: ['greenPortalKey.png'] },

		{ trackType: GHOST_START, filenames: ['ghost.png'] },
		{ trackType: ZOMBIE_START, filenames: ['zombie.png'] },
		{ trackType: SPIDER_START, filenames: ['spider.png'] },
		{ trackType: BOMB_BOSS_START, filenames: ['bombBoss.png'] },

		{ trackType: GHOST_DAMAGED, filenames: ['ghostDamaged.png'] },
		{ trackType: ZOMBIE_DAMAGED, filenames: ['zombieDamaged.png'] },
		{ trackType: SPIDER_DAMAGED, filenames: ['spiderDamaged.png'] },

		{ trackType: WEB, filenames: ['web.png'] },
		{ trackType: POISON, filenames: ['poisonCloud.png'] },

		{ trackType: APPLE, filenames: ['appleSmall.png'] },
		{ trackType: GRAPES, filenames: ['grapesSmall.png'] },
		{ trackType: LEVEL_UP, filenames: ['levelUp.png'] },

		{ trackType: CAGE, filenames: ['cage.png'] },

		{ trackType: SHOP, filenames: ['shop.png'] },
		{ trackType: BLACKSMITH, filenames: ['blacksmith.png'] },
		{ trackType: ARMORER, filenames: ['armorer.png'] },
		{ trackType: GEMSMITH, filenames: ['gemsmith.png'] },
		{ trackType: FARMER, filenames: ['farmer.png'] },

		{ trackType: TRACK_ICE, filenames: ['ice80.png', 'snow.png', 'snow.png', 'snow.png'] }, //ice80.png
		{ trackType: GREEN_PORTAL_IN, filenames: ['greenPortal.png'] },
		{ trackType: CHEST, filenames: ['chest.png'] },
		{ trackType: TELEPORT, filenames: ['teleport.png'] },

		{
			trackType: SPIKES_IN,
			filenames: ['spikesInLight.png', 'spikesInNormal.png', 'spikesInNormal.png', 'spikesInNormal.png'],
		},
		{
			trackType: SPIKES_OUT,
			filenames: ['spikesOutDungeon.png', 'spikesOutForest.png', 'spikesOutBeach.png', 'spikesOutDungeon.png'],
		},

		{
			trackType: NORTH,
			filenames: ['northExit.png', 'treesNorthExit.png', 'bridgeNorthExit.png', 'moonNorthExit.png'],
		},
		{ trackType: EAST, filenames: ['eastExit.png', 'treesEastExit.png', 'bridgeEastExit.png', 'moonEastExit.png'] },
		{
			trackType: SOUTH,
			filenames: ['southExit.png', 'treesSouthExit.png', 'bridgeSouthExit.png', 'moonSouthExit.png'],
		},
		{ trackType: WEST, filenames: ['westExit.png', 'treesWestExit.png', 'bridgeWestExit.png', 'moonWestExit.png'] },
		{ trackType: SPAWN_NORTH, filenames: ['dungeonGround.png', 'grassRoad.png', 'sand.png', 'moonFloor.png'] },
		{ trackType: SPAWN_EAST, filenames: ['dungeonGround.png', 'grassRoad.png', 'sand.png', 'moonFloor.png'] },
		{ trackType: SPAWN_SOUTH, filenames: ['dungeonGround.png', 'grassRoad.png', 'sand.png', 'moonFloor.png'] },
		{ trackType: SPAWN_WEST, filenames: ['dungeonGround.png', 'grassRoad.png', 'sand.png', 'moonFloor.png'] },
	];

	//picsToLoad = imageList.length;

	picsToLoad = 0;
	for (var i = 0; i < imageList.length; i++) {
		if (imageList[i].charImg != undefined) {
			picsToLoad++;
			loadCharacterPics(imageList[i].charImg, imageList[i].filename, imageList[i].type, onDone);
		} else if (imageList[i].image != undefined) {
			picsToLoad++;
			beginLoading(imageList[i].image, imageList[i].filename, onDone);
		} else {
			picsToLoad += 4; //change this if adding more themes
			loadTrackImage(imageList[i].trackType, imageList[i].filenames, onDone);
		}
	}
}
