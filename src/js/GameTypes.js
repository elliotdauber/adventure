// GameTypes.js - Centralized game type definitions
// This module defines all game classes and types to break circular dependencies

// Base class for all game entities
export class GameEntity {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
        this.alive = true;
        this.id = Math.random().toString(36).substring(2, 15);
    }
    
    update() {
        // Override in subclasses
    }
    
    draw() {
        // Override in subclasses
    }
    
    isAlive() {
        return this.alive;
    }
    
    destroy() {
        this.alive = false;
    }
}

// Event types for the game event system
export const EVENT_TYPES = {
    // Game lifecycle events
    GAME_START: 'game_start',
    GAME_PAUSE: 'game_pause',
    GAME_RESUME: 'game_resume',
    GAME_OVER: 'game_over',
    
    // Level events
    LEVEL_LOAD: 'level_load',
    LEVEL_COMPLETE: 'level_complete',
    LEVEL_CHANGE: 'level_change',
    
    // Character events
    PLAYER_MOVE: 'player_move',
    PLAYER_ATTACK: 'player_attack',
    PLAYER_TAKE_DAMAGE: 'player_take_damage',
    PLAYER_LEVEL_UP: 'player_level_up',
    
    // Enemy events
    ENEMY_SPAWN: 'enemy_spawn',
    ENEMY_DEATH: 'enemy_death',
    ENEMY_ATTACK: 'enemy_attack',
    
    // Item events
    ITEM_PICKUP: 'item_pickup',
    ITEM_USE: 'item_use',
    ITEM_DROP: 'item_drop',
    
    // UI events
    INVENTORY_OPEN: 'inventory_open',
    INVENTORY_CLOSE: 'inventory_close',
    MENU_OPEN: 'menu_open',
    MENU_CLOSE: 'menu_close',
    
    // Audio events
    PLAY_SOUND: 'play_sound',
    PLAY_MUSIC: 'play_music',
    STOP_MUSIC: 'stop_music',
};

// Game modes
export const GAME_MODES = {
    STORY: 'story',
    RANDOM: 'random',
    SURVIVAL: 'survival',
    TUTORIAL: 'tutorial',
};

// Screen types
export const SCREEN_TYPES = {
    OPENING: 'opening',
    GAME: 'game',
    INVENTORY: 'inventory',
    SHOP: 'shop',
    STATS: 'stats',
    SETTINGS: 'settings',
    QUESTS: 'quests',
    SKILLS: 'skills',
    LOADING: 'loading',
};

// Input types
export const INPUT_TYPES = {
    KEYBOARD: 'keyboard',
    MOUSE: 'mouse',
    TOUCH: 'touch',
    GAMEPAD: 'gamepad',
};

// Animation states
export const ANIMATION_STATES = {
    IDLE: 'idle',
    WALKING: 'walking',
    RUNNING: 'running',
    ATTACKING: 'attacking',
    TAKING_DAMAGE: 'taking_damage',
    DYING: 'dying',
};

// Collision types
export const COLLISION_TYPES = {
    NONE: 'none',
    SOLID: 'solid',
    TRIGGER: 'trigger',
    DAMAGE: 'damage',
};

// Direction constants
export const DIRECTIONS = {
    NORTH: 'north',
    SOUTH: 'south',
    EAST: 'east',
    WEST: 'west',
    NORTHEAST: 'northeast',
    NORTHWEST: 'northwest',
    SOUTHEAST: 'southeast',
    SOUTHWEST: 'southwest',
};

// Utility functions for game types
export function createGameEvent(type, data = {}) {
    return {
        type,
        data,
        timestamp: Date.now(),
    };
}

export function isValidGameMode(mode) {
    return Object.values(GAME_MODES).includes(mode);
}

export function isValidScreenType(screenType) {
    return Object.values(SCREEN_TYPES).includes(screenType);
}

export function isValidDirection(direction) {
    return Object.values(DIRECTIONS).includes(direction);
}

// Export all types for easy access
export const ALL_TYPES = {
    GameEntity,
    EVENT_TYPES,
    GAME_MODES,
    SCREEN_TYPES,
    INPUT_TYPES,
    ANIMATION_STATES,
    COLLISION_TYPES,
    DIRECTIONS,
}; 