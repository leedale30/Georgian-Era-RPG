/**
 * ============================================
 * GAME CONSTANTS - 18th Century RPG
 * ============================================
 * 
 * This file contains all configurable values for the game.
 * When you generate assets with Nanobanana Light, update the
 * file paths in the ASSETS section below.
 */

// ============================================
// TILE & SPRITE DIMENSIONS
// ============================================

export const TILE_SIZE = 32;           // Standard tile: 32x32 pixels
export const CHAR_WIDTH = 32;          // Character sprite width
export const CHAR_HEIGHT = 48;         // Character sprite height (taller than tile)

// ============================================
// MAP CONFIGURATION
// ============================================

export const MAP_WIDTH = 60;           // Map width in tiles (doubled from 30)
export const MAP_HEIGHT = 40;          // Map height in tiles (doubled from 20)

export const AREAS = {
    VILLAGE: { name: 'Bramblewood Village', minX: 0, maxX: 30, minY: 0, maxY: 20 },
    MOORS: { name: 'Blackmoor Moors', minX: 30, maxX: 60, minY: 0, maxY: 20 },
    FOREST: { name: 'Whispering Woods', minX: 0, maxX: 30, minY: 20, maxY: 40 },
    RUINS: { name: 'Ancient Ruins', minX: 30, maxX: 60, minY: 20, maxY: 40 }
};

// ============================================
// PLAYER SETTINGS
// ============================================

export const PLAYER_SPEED = 160;       // Movement speed in pixels/second
export const PLAYER_START_X = 5;       // Starting tile X
export const PLAYER_START_Y = 10;      // Starting tile Y

// ============================================
// NPC SETTINGS
// ============================================

export const NPC_INTERACTION_RADIUS = 50;  // Distance in pixels to trigger interaction

// ============================================
// DIALOGUE SETTINGS
// ============================================

export const TYPEWRITER_SPEED = 30;    // Milliseconds per character

// ============================================
// PLACEHOLDER COLORS (Used until Nanobanana assets are ready)
// ============================================

export const COLORS = {
    // Environment
    COBBLESTONE: 0x4a4a5a,      // Dark grey cobblestone streets
    GRASS: 0x3d6b3d,            // Countryside green
    WALL: 0x6b4423,             // Brick wall brown
    WATER: 0x2a5a8a,            // River/pond blue
    
    // Characters
    PLAYER: 0x8b4513,           // Player (brown frock coat)
    PLAYER_HAT: 0x2a2a2a,       // Tricorn hat (dark)
    
    // NPCs
    REDCOAT: 0xcc2222,          // British soldier red
    MERCHANT: 0x6b5b3a,         // Merchant brown
    
    // Structures
    BUILDING: 0x8b7355,         // Building walls
    TAVERN: 0x5a4a3a,           // Tavern exterior
    LANTERN: 0xffd700,          // Gas lantern glow
};

// ============================================
// ASSET PATHS
// ============================================
// 
// ╔══════════════════════════════════════════════════════════════╗
// ║  NANOBANANA ASSET REPLACEMENT GUIDE                          ║
// ╠══════════════════════════════════════════════════════════════╣
// ║                                                              ║
// ║  1. Generate your assets using Nanobanana Light              ║
// ║  2. Save them to the /assets/ folder                         ║
// ║  3. Update the paths below to point to your PNGs             ║
// ║  4. The game will automatically use your new assets!         ║
// ║                                                              ║
// ║  RECOMMENDED PROMPTS FOR NANOBANANA:                         ║
// ║                                                              ║
// ║  PLAYER SPRITE:                                              ║
// ║  "16-bit pixel art sprite sheet of an 18th-century British   ║
// ║   gentleman adventurer, tricorn hat, frock coat, boots,      ║
// ║   walking animation, 4 directions, neutral background,       ║
// ║   32x48 pixels per frame"                                    ║
// ║                                                              ║
// ║  COBBLESTONE TILE:                                           ║
// ║  "16-bit pixel art seamless tile texture, dark London        ║
// ║   cobblestone street, wet reflection, Georgian mood,         ║
// ║   32x32 pixels"                                              ║
// ║                                                              ║
// ║  REDCOAT NPC:                                                ║
// ║  "16-bit pixel art British Redcoat soldier, standing pose,   ║
// ║   musket, tricorn hat, 1750s uniform, 32x48 pixels"          ║
// ║                                                              ║
// ╚══════════════════════════════════════════════════════════════╝

export const ASSETS = {
    // --------------------------------
    // SPRITES (Characters)
    // --------------------------------
    
    // Player character sprite sheet
    // Expected: 32x48 per frame, 4 frames per direction (down, left, right, up)
    // Total size: 128x192 pixels
    PLAYER_SPRITE: 'assets/sprites/player.png',
    
    // Redcoat soldier NPC
    // Expected: 32x48 pixels (static or animated)
    REDCOAT_SPRITE: 'assets/sprites/redcoat.png',
    
    // Merchant NPC
    // Expected: 32x48 pixels
    MERCHANT_SPRITE: 'assets/sprites/merchant.png',
    
    // --------------------------------
    // TILES (Environment)
    // --------------------------------
    
    // Cobblestone street tile
    // Expected: 32x32 pixels, seamless
    TILE_COBBLESTONE: 'assets/tiles/cobblestone.png',
    
    // Grass tile (countryside)
    // Expected: 32x32 pixels, seamless
    TILE_GRASS: 'assets/tiles/grass.png',
    
    // Brick wall tile
    // Expected: 32x32 pixels
    TILE_WALL: 'assets/tiles/wall.png',
    
    // Building exterior tile
    // Expected: 32x32 pixels
    TILE_BUILDING: 'assets/tiles/building.png',
    
    // Tavern sign/decoration
    // Expected: 32x32 pixels
    TILE_TAVERN: 'assets/tiles/tavern.png',
};

// ============================================
// DIALOGUE CONTENT
// ============================================

export const DIALOGUES = {
    REDCOAT: [
        {
            speaker: "Redcoat Soldier",
            lines: [
                "Halt! Have you business with the Magistrate, sir?",
                "These streets grow dangerous after dark. 'Twould be wise to carry a lantern.",
                "The King's law must be upheld, even in these troubled times."
            ]
        }
    ],
    MERCHANT: [
        {
            speaker: "Street Merchant",
            lines: [
                "Fine wares! Fresh from the East India Company, I assure you!",
                "Tobacco, spices, silks... What catches your fancy, good sir?",
                "Mind the pickpockets 'round Covent Garden. Rogues, the lot of 'em!"
            ]
        }
    ],
    TAVERNKEEPER: [
        {
            speaker: "Tavern Keeper",
            lines: [
                "Welcome to The Crown Tavern, traveler!",
                "Care for a pint of ale? Best in town, I say!",
                "Have you heard about the strange lights on the moors?",
                "Lord Harrington's men have been asking questions about strangers."
            ]
        }
    ],
    BLACKSMITH: [
        {
            speaker: "Blacksmith",
            lines: [
                "Ho there! Need a weapon sharpened or a horseshoe replaced?",
                "I've heard tales of a secret forge in the hills...",
                "Lord Harrington's men took my best tools. Said they were 'confiscating contraband.'"
            ]
        }
    ],
    VILLAGER: [
        {
            speaker: "Village Elder",
            lines: [
                "Ah, the blacksmith's apprentice. My condolences for your loss.",
                "The old forge holds secrets, young one. Secrets worth dying for.",
                "Beware the Magistrate's men. They're not here for the King's justice."
            ]
        }
    ],
    THIEF: [
        {
            speaker: "Masked Thief",
            lines: [
                "Psst! Over here, friend...",
                "Looking for something valuable? I know where the Magistrate keeps his gold.",
                "But if you're planning to go after Harrington, you'll need more than just courage."
            ]
        }
    ],
    SCHOLAR: [
        {
            speaker: "Wise Scholar",
            lines: [
                "Greetings, seeker of knowledge!",
                "The Engine you speak of... It's based on ancient alchemical principles.",
                "To stop it, you'll need the Philosopher's Tome from the library."
            ]
        }
    ]
};
