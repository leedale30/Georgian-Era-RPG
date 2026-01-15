/**
 * ============================================
 * MAIN GAME CONFIGURATION
 * ============================================
 * 
 * Entry point for the Phaser 3 game.
 * Configures the game canvas and loads scenes.
 */

import { BootScene } from './scenes/BootScene.js';
import { GameScene } from './scenes/GameScene.js';
import { TitleScene } from './scenes/TitleScene.js';
import { InteriorScene } from './scenes/InteriorScene.js';
import {
    TILE_SIZE,
    MAP_WIDTH,
    MAP_HEIGHT,
    PLAYER_START_X,
    PLAYER_START_Y,
    PLAYER_SPEED,
    COLORS,
    DIALOGUES,
    ASSETS,
    AREAS
} from './constants.js';

// Calculate canvas dimensions based on map size
const GAME_WIDTH = MAP_WIDTH * TILE_SIZE;    // 960px
const GAME_HEIGHT = MAP_HEIGHT * TILE_SIZE;  // 640px

/**
 * Phaser Game Configuration
 */
const config = {
    type: Phaser.AUTO,

    // Canvas dimensions
    width: GAME_WIDTH,
    height: GAME_HEIGHT,

    // Render to our container div
    parent: 'game-container',

    // Crisp pixel art rendering (no anti-aliasing)
    pixelArt: true,

    // Background color (dark blue-grey)
    backgroundColor: '#1a1a2e',

    // Physics configuration (Arcade for simple AABB collision)
    physics: {
        default: 'arcade',
        arcade: {
            // No gravity for top-down game
            gravity: { y: 0 },
            // Enable debug drawing (set to false in production)
            debug: false
        }
    },

    // Scene order: Title first, then Boot, then Game, then interiors
    scene: [
        TitleScene,
        BootScene,
        GameScene,
        new InteriorScene('tavern'),
        new InteriorScene('shop'),
        new InteriorScene('residence'),
        new InteriorScene('laboratory')
    ],

    // Scale configuration for responsive display
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

// Create and start the game
const game = new Phaser.Game(config);

// Store constants in game registry for easy access
const constants = {
    TILE_SIZE,
    MAP_WIDTH,
    MAP_HEIGHT,
    PLAYER_START_X,
    PLAYER_START_Y,
    PLAYER_SPEED,
    COLORS,
    DIALOGUES,
    ASSETS,
    AREAS
};

game.registry.set('constants', constants);

// Log startup message
console.log('🎩 Georgian Era RPG initialized');
console.log(`📐 Canvas: ${GAME_WIDTH}x${GAME_HEIGHT}px`);
