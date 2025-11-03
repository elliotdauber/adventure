# Dependency Analysis and Circular Dependencies

## Key Circular Dependencies Identified:

### 1. **mainAdv.js ↔ character.js**
- mainAdv.js imports: `charClass` from character.js
- character.js imports: `enemies, gameMode, warrior` from mainAdv.js

### 2. **mainAdv.js ↔ inputAdv.js**
- mainAdv.js imports: `handleMouseClick, updateMousePos, setupInput, showingLoseScreen, showingWinScreen` from inputAdv.js
- inputAdv.js imports: `warrior, gameStarted, gamePaused, gameLoading` from mainAdv.js

### 3. **mainAdv.js ↔ areaClass.js**
- mainAdv.js imports: `setRandomAreas, loadNextRandomArea, loadArea, area1` from areaClass.js
- areaClass.js imports: `currentLevel` from mainAdv.js

### 4. **mainAdv.js ↔ levelClass.js**
- mainAdv.js imports: `loadLevel` from levelClass.js
- levelClass.js imports: `warrior, enemies, currentLevel, resetProjectilesAndEnemies, levelLoading` from mainAdv.js

### 5. **GlobalConstants.js ↔ item.js**
- GlobalConstants.js imports: `allItems` from item.js
- item.js imports: `GC` from GlobalConstants.js

### 6. **GlobalConstants.js ↔ gem.js → item.js**
- GlobalConstants.js imports: `allGems` from gem.js
- gem.js imports: `createEffectCopy` from item.js
- item.js imports: `GC` from GlobalConstants.js

### 7. **character.js ↔ item.js**
- character.js imports: `appleEffect, consumables, createItemCopy, getItem, grapeEffect, itemTypes, weapons, armors, helmets, boots, shields` from item.js
- item.js imports: `enemies, currentLevel, warrior, fps` from mainAdv.js (indirect cycle through mainAdv.js)

## Refactoring Strategy:

1. **Create GameState module** - Extract shared game state variables
2. **Create Constants module** - Move all constants to avoid circular imports
3. **Create EventSystem module** - Handle game events and state changes
4. **Create GameTypes module** - Define all game classes and types
5. **Break mainAdv.js dependencies** - Make it a coordinator, not a data holder 