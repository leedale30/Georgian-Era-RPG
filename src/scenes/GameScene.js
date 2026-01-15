/**
 * ============================================
 * GAME SCENE - Main Outdoor Gameplay
 * ============================================
 */

import {
    TILE_SIZE,
    MAP_WIDTH,
    MAP_HEIGHT,
    PLAYER_START_X,
    PLAYER_START_Y,
    COLORS,
    DIALOGUES,
    AREAS
} from '../constants.js';
import { Player } from '../entities/Player.js';
import { NPC } from '../entities/NPC.js';
import { UIManager } from '../utils/UIManager.js';
// import { MapManager } from '../utils/MapManager.js'; // Assuming it exists but keeping simple for now

export class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        console.log('🌳 Starting GameScene...');

        // 1. Create Map (Simple tile-based)
        this.createMap();

        // 2. Create decorations (Lanterns, etc.)
        this.drawLanterns();

        // 3. Create Player
        this.createPlayer();

        // 4. Create NPCs (Using new Nanobanana assets)
        this.createNPCs();

        // 5. Setup Camera
        this.setupCamera();

        // 6. Setup UI
        this.uiManager = new UIManager(this);
        this.uiManager.createUI(this.player); // Pass player for inventory/stats access

        // 7. Setup Inputs
        this.setupInputs();

        // 8. Collisions
        this.physics.add.collider(this.player.sprite, this.walls);
        this.npcs.forEach(npc => {
            this.physics.add.collider(this.player.sprite, npc.sprite);
        });

        console.log('✅ GameScene initialized');
    }

    update() {
        if (!this.player) return;

        // Handle Player Movement
        const up = this.inputs.W.isDown || this.inputs.cursors.up.isDown;
        const down = this.inputs.S.isDown || this.inputs.cursors.down.isDown;
        const left = this.inputs.A.isDown || this.inputs.cursors.left.isDown;
        const right = this.inputs.D.isDown || this.inputs.cursors.right.isDown;

        this.player.update(up, down, left, right);

        // Update NPCs (if they have AI)
        this.npcs.forEach(npc => npc.update());

        // Check for interactions
        if (Phaser.Input.Keyboard.JustDown(this.inputs.E)) {
            this.handleInteraction();
        }

        // Toggle UI
        if (Phaser.Input.Keyboard.JustDown(this.inputs.I)) {
            this.uiManager.toggleInventory();
        }
        if (Phaser.Input.Keyboard.JustDown(this.inputs.Q)) {
            this.uiManager.toggleQuestLog();
        }
    }

    /**
     * Create the world map
     */
    createMap() {
        // Set world bounds
        this.physics.world.setBounds(0, 0, MAP_WIDTH * TILE_SIZE, MAP_HEIGHT * TILE_SIZE);

        // Ground Layer (Cobblestone)
        this.add.tileSprite(
            (MAP_WIDTH * TILE_SIZE) / 2,
            (MAP_HEIGHT * TILE_SIZE) / 2,
            MAP_WIDTH * TILE_SIZE,
            MAP_HEIGHT * TILE_SIZE,
            'tile_cobblestone'
        );

        // Walls Group
        this.walls = this.physics.add.staticGroup();

        // Add some buildings/walls (Simple placeholder layout)
        // Top border
        // this.walls.create(0, 0, 'tile_building').setOrigin(0).setScale(MAP_WIDTH, 1).refreshBody(); // Scale creates issues with texture, using loop or tilemap is better usually, but simple approach:

        // Creating bounds with invisible walls or just visual buildings
        // Let's place a few "Building" blocks
        this.placeBuilding(10, 5, 4, 3); // Tavern area?
        this.placeBuilding(25, 5, 5, 4); // Shop area?
    }

    placeBuilding(tx, ty, w, h) {
        // Simple block building
        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                const wall = this.walls.create((tx + x) * TILE_SIZE + 16, (ty + y) * TILE_SIZE + 16, 'tile_building');
                wall.setTint(COLORS.BUILDING);
            }
        }
    }

    drawLanterns() {
        // Placed manually for atmosphere
        const lanternPositions = [
            { x: 12, y: 9 },
            { x: 28, y: 10 },
            { x: 5, y: 15 }
        ];

        lanternPositions.forEach(pos => {
            const lantern = this.add.circle(pos.x * TILE_SIZE, pos.y * TILE_SIZE, 3, COLORS.LANTERN);
            this.tweens.add({
                targets: lantern,
                alpha: 0.5,
                duration: 1000 + Math.random() * 1000,
                yoyo: true,
                repeat: -1
            });
        });
    }

    createPlayer() {
        const startX = PLAYER_START_X * TILE_SIZE;
        const startY = PLAYER_START_Y * TILE_SIZE;
        this.player = new Player(this, startX, startY);
    }

    createNPCs() {
        this.npcs = [];

        const npcConfig = [
            { type: 'MERCHANT', x: 8, y: 8, sprite: 'merchant_sheet' },
            { type: 'TAVERNKEEPER', x: 12, y: 8, sprite: 'tavernkeeper_sheet' },
            { type: 'BLACKSMITH', x: 20, y: 15, sprite: 'blacksmith_sheet' },
            { type: 'VILLAGER', x: 15, y: 20, sprite: 'villager_sheet' },
            { type: 'THIEF', x: 35, y: 35, sprite: 'thief_sheet' },
            { type: 'SCHOLAR', x: 28, y: 8, sprite: 'scholar_sheet' },
            { type: 'REDCOAT', x: 10, y: 25, sprite: 'redcoat_sheet' }
        ];

        npcConfig.forEach(cfg => {
            if (DIALOGUES[cfg.type]) {
                const npc = new NPC(
                    this,
                    cfg.x * TILE_SIZE,
                    cfg.y * TILE_SIZE,
                    cfg.sprite,
                    DIALOGUES[cfg.type]
                );
                this.npcs.push(npc);
            }
        });
    }

    setupCamera() {
        this.cameras.main.setBounds(0, 0, MAP_WIDTH * TILE_SIZE, MAP_HEIGHT * TILE_SIZE);
        this.cameras.main.startFollow(this.player.sprite, true, 0.1, 0.1);
        this.cameras.main.setZoom(2); // Zoom in to see the pixel art better
    }

    setupInputs() {
        this.inputs = {
            W: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
            A: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
            S: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
            D: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
            E: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            I: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.I),
            Q: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            cursors: this.input.keyboard.createCursorKeys()
        };
    }

    handleInteraction() {
        // Find nearest NPC
        const nearestNPC = this.npcs.find(npc => npc.isPlayerInRange(this.player.sprite));
        if (nearestNPC && this.uiManager) {
            const dialogue = nearestNPC.getDialogue();
            // Assuming UIManager has a showDialogue method
            // If not, we fall back to console or simple text
            if (this.uiManager.showDialogue) {
                this.uiManager.showDialogue(dialogue);
            } else {
                console.log("Interact with", dialogue);
            }
        } else {
            // Check for door/transition?
            // Simple distance check to 'buildings' logic if implemented
        }
    }

    /**
     * Show a temporary notification to the player
     * @param {string} message - Notification message
     * @param {number} duration - Duration in milliseconds
     */
    showNotification(message, duration = 2000) {
        // Create notification text
        const notification = this.add.text(
            this.cameras.main.centerX,
            this.cameras.main.centerY - 100,
            message,
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '16px',
                color: '#ffd700',
                align: 'center',
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                padding: { x: 20, y: 10 }
            }
        ).setOrigin(0.5).setDepth(1000);

        // Add fade-in animation
        notification.alpha = 0;
        this.tweens.add({
            targets: notification,
            alpha: 1,
            duration: 300,
            ease: 'Sine.easeOut'
        });

        // Add fade-out animation after delay
        this.tweens.add({
            targets: notification,
            alpha: 0,
            duration: 500,
            delay: duration,
            ease: 'Sine.easeIn',
            onComplete: () => {
                notification.destroy();
            }
        });
    }
}