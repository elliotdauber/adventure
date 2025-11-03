// levelThemes.js - Level theme constants
// Moved here to break circular dependency between levelClass and questClass/allLevels

export const DUNGEON_THEME = 0;
export const FOREST_THEME = 1;
export const BEACH_THEME = 2;
export const MOON_THEME = 3;

export const THEME_SETTINGS_ARRAY = [
	{
		//dungeon theme
		wallTransparency: false,
	},
	{
		//forest theme
		wallTransparency: false,
	},
	{
		//beach theme
		wallTransparency: false,
	},
	{
		//moon theme
		wallTransparency: true,
	},
];

