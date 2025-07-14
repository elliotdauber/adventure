//web worker!! must be in this separate file

import { colorRect, drawImageRotatedScaled } from './graphicsCommon.js';

// canvas is available globally via window.canvas in main
var canvas = window.canvas;

var loadingImage = document.createElement('img');
loadingImage.src = 'images/loadingCircle.png';
var loadingRadians = 0;

export var loadingInterval = setInterval(loadingScreen, 20);

export function loadingScreen() {
	console.log('loading...');
	colorRect(0, 0, canvas.width, canvas.height, 'black');
	drawImageRotatedScaled(loadingImage, canvas.width / 2, canvas.height / 2, loadingRadians, 1);
	loadingRadians += 0.1;
}
