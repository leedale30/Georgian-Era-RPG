/**
 * ============================================
 * BOOT SCENE - Asset Loading & Processing
 * ============================================
 */

import {
    TILE_SIZE,
    CHAR_WIDTH,
    CHAR_HEIGHT,
    COLORS
} from '../constants.js';
import { AssetProcessor } from '../utils/AssetProcessor.js';

export class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Show loading text
        this.add.text(
            this.cameras.main.centerX,
            this.cameras.main.centerY,
            'Processing Georgian Era...',
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '16px',
                color: '#f4e4bc'
            }
        ).setOrigin(0.5);

        // 1. Load raw AI assets
        this.load.image('player_raw', 'assets/sprites/player.png');
        this.load.image('redcoat_raw', 'assets/sprites/redcoat.png');
        this.load.image('merchant_raw', 'assets/sprites/merchant.png');
        this.load.image('tavernkeeper_raw', 'assets/sprites/tavernkeeper.png');
        this.load.image('blacksmith_raw', 'assets/sprites/blacksmith.png');
        this.load.image('villager_raw', 'assets/sprites/villager.png');
        this.load.image('thief_raw', 'assets/sprites/thief.png');
        this.load.image('scholar_raw', 'assets/sprites/scholar.png');
        this.load.image('tile_cobblestone', 'assets/tiles/cobblestone.png');
        this.load.image('tile_building', 'assets/tiles/building.png');
    }

    create() {
        console.log('🎞️ Processing asset transparency...');

        // 2. Remove white backgrounds
        AssetProcessor.removeWhiteBackground(this, 'player_raw', 'player_processed');
        AssetProcessor.removeWhiteBackground(this, 'redcoat_raw', 'redcoat');

        // Process merchant sprite if it exists
        try {
            AssetProcessor.removeWhiteBackground(this, 'merchant_raw', 'merchant');
            AssetProcessor.removeWhiteBackground(this, 'tavernkeeper_raw', 'tavernkeeper');
            AssetProcessor.removeWhiteBackground(this, 'blacksmith_raw', 'blacksmith');
            AssetProcessor.removeWhiteBackground(this, 'villager_raw', 'villager');
            AssetProcessor.removeWhiteBackground(this, 'thief_raw', 'thief');
            AssetProcessor.removeWhiteBackground(this, 'scholar_raw', 'scholar');
        } catch (error) {
            console.warn('⚠️ Some sprites not found, using fallback...');
        }

        // 3. Slice spritesheets from processed canvas
        const playerTexture = this.textures.get('player_processed');
        this.textures.addSpriteSheet('player_sheet', playerTexture.getSourceImage(), { frameWidth: 32, frameHeight: 48 });

        // Helper to slice NPC sheets
        const sliceNPC = (key) => {
            const tex = this.textures.get(key);
            if (tex) {
                this.textures.addSpriteSheet(`${key}_sheet`, tex.getSourceImage(), { frameWidth: 32, frameHeight: 48 });
            }
        };

        ['merchant', 'tavernkeeper', 'blacksmith', 'villager', 'thief', 'scholar', 'redcoat'].forEach(key => sliceNPC(key));


        // 4. Create animations
        this.createAnimations();

        console.log('✅ 2.5D Assets ready');

        // Check if we need to load a game
        if (this.scene.settings.data.loadGame) {
            this.scene.start('GameScene', { loadGame: true });
        } else {
            this.scene.start('GameScene');
        }
    }

    createAnimations() {
        const directions = ['down', 'left', 'right', 'up'];
        const framesPerRow = 4; // 4 frames per direction

        directions.forEach((dir, rowIndex) => {
            this.anims.create({
                key: `walk_${dir}`,
                frames: this.anims.generateFrameNumbers('player_sheet', {
                    start: rowIndex * framesPerRow,
                    end: rowIndex * framesPerRow + 3
                }),
                frameRate: 8,
                repeat: -1
            });

            this.anims.create({
                key: `idle_${dir}`,
                frames: [{ key: 'player_sheet', frame: rowIndex * framesPerRow }],
                frameRate: 1
            });
        });
    }
}
