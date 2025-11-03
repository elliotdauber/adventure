# Adventure Game - Vite TypeScript Migration

This project has been migrated from a traditional HTML/JS project to a modern Vite TypeScript project.

## Project Structure

```
adventure/
├── public/           # Static assets and entry points
│   ├── images/       # Game images  
│   ├── music/        # Game music
│   ├── sounds/       # Game sounds
│   ├── game.html     # Static game page
│   ├── grid.html     # Static grid maker page
│   ├── gameMain.js   # Game entry point (imports from src/js/)
│   └── gridMakerMain.js # Grid maker entry point (imports from src/js/)
├── src/              # Source code
│   ├── js/           # Original JavaScript files with ES modules
│   ├── routes/       # TanStack Router routes
│   └── main.tsx      # React Router entry point
├── dist/             # Build output
├── index.html        # Main HTML file
├── package.json      # Dependencies and scripts
├── tsconfig.json     # TypeScript configuration
└── vite.config.ts    # Vite configuration
```

## Development

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

**Available Routes:**
- `/` - Home page with navigation buttons
- `/grid` - Grid maker interface (redirects to static version)
- `/game.html` - Adventure game (direct static access)
- `/grid.html` - Grid maker (direct static access)

## Building

To build the project for production:

```bash
npm run build
```

The build output will be in the `dist` folder.

## Preview

To preview the production build:

```bash
npm run preview
```

## Migration Notes

- All original JavaScript files moved to `src/js/` with ES module support
- Assets (images, music, sounds) moved to `public/` folder
- Entry point files (`gameMain.js`, `gridMakerMain.js`) in `public/` import from `src/js/`
- Modern build system with Hot Module Replacement (HMR)
- TypeScript support enabled (but original JS files preserved)
- ES modules system for better bundling and tree-shaking
- Added proper ES module imports/exports while maintaining global compatibility:
  - `Queue.js` exports `Vector`, `Queue`, `Stack` classes
  - `mainAdv.js` exports `warrior`, `projectiles`, `enemies`, `canvas`, `ctx`, `GC`, `OSC` and other global variables
  - `coin.js` exports `coins`, `Coin`, `createCoins`
  - Files import dependencies they need (e.g., `Vector` from `Queue.js`)
  - Global variables still available on `window` for backward compatibility
- **TanStack Router Setup**:
  - Route `/` - Home page with navigation to game and grid maker
  - Route `/grid` - Grid maker interface (redirects to `/grid.html`)
  - Static files `/game.html` and `/grid.html` for standalone access
  - Both static files use ES modules with `type="module"` 