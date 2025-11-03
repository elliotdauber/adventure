import { gameStarted, warrior } from './GameState.js';

export function getJson() {
	const baseURL = 'http://localhost:3000/character';
	var json;

	const todoPromise = fetch(baseURL);
	todoPromise
		.then((data) => data.json())
		.then((jsonData) => {
			console.log(jsonData);
			loadSave(jsonData);
			gameStarted = true;
		})
		.catch((err) => {
			console.log(err);
		});
}

export function loadSave(json) {
	// Note: characterChoice and setCharacterStats access moved to avoid circular imports
	warrior.keys = json.numKeys;
	warrior.exp = json.exp;
}
