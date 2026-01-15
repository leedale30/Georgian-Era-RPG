/**
 * ============================================
 * PLAYER CLASS - Character Controller
 * ============================================
 * 
 * Handles:
 * - 8-direction movement
 * - Velocity normalization (diagonal movement same speed)
 * - Physics body for collision
 * 
 * SPRITE SPECIFICATIONS (for Nanobanana):
 * - Size: 32x48 pixels per frame
 * - Animations: 4 frames per direction (down, left, right, up)
 * - Total spritesheet: 128x192 pixels
 */

import { PLAYER_SPEED, CHAR_WIDTH, CHAR_HEIGHT } from '../constants.js';
import { Inventory } from './Inventory.js';
import { Item } from './Item.js';
import { Quest, QuestLog } from './Quest.js';

export class Player {
    /**
     * Create a new player
     * @param {Phaser.Scene} scene - The scene this player belongs to
     * @param {number} x - Starting X position
     * @param {number} y - Starting Y position
     */
    constructor(scene, x, y) {
        this.scene = scene;

        // Create physics-enabled sprite
        this.sprite = scene.physics.add.sprite(x, y, 'player_sheet', 0);

        // Scale AI sprite down if needed (AI frames are often large)
        this.sprite.setScale(0.8);

        // ============================================
        // 2.5D FEET-ONLY COLLISION
        // ============================================
        // Set body size to feet area (bottom of sprite)
        // This allows the head/torso to overlap buildings at the top
        this.sprite.body.setSize(24, 16);
        this.sprite.body.setOffset(4, 32);

        // Prevent being pushed around
        this.sprite.body.setImmovable(false);

        // Track current direction for animations
        this.facing = 'down';
        
        // Initialize player stats and progression
        this.level = 1;
        this.experience = 0;
        this.experienceToNextLevel = 100;
        
        // Character stats
        this.stats = {
            strength: 10,
            dexterity: 10,
            intelligence: 10,
            health: 100,
            maxHealth: 100,
            mana: 50,
            maxMana: 50
        };
        
        // Initialize player inventory with 12 slots
        this.inventory = new Inventory(12);
        
        // Add some starting items
        this.inventory.addItem(new Item(
            'pocket_watch',
            'Pocket Watch',
            'A fine brass pocket watch that keeps excellent time.',
            'misc',
            25,
            false
        ));
        
        this.inventory.addItem(new Item(
            'coins',
            'Gold Coins',
            'Shiny gold coins from the Royal Mint.',
            'currency',
            1,
            true
        ));
        
        this.inventory.items[1].quantity = 50; // Start with 50 gold coins
        
        // Initialize quest log and add starting quest
        this.questLog = new QuestLog();
        
        // Add the main story quest line
        this.questLog.addQuest(new Quest(
            'main_story_1',
            'The Blacksmith\'s Secret',
            'Investigate the murder of your blacksmith mentor and uncover the truth behind his death.',
            [
                { description: 'Find the half-burned letter in the forge' },
                { description: 'Speak to the village tavern keeper for information' },
                { description: 'Investigate Lord Harrington\'s mansion' }
            ],
            [
                { type: 'experience', value: 100 },
                { type: 'item', id: 'old_map', quantity: 1 },
                { type: 'currency', value: 100 }
            ]
        ));
        
        // Second main quest
        this.questLog.addQuest(new Quest(
            'main_story_2',
            'The Engine of Madness',
            'Discover the secret behind Lord Harrington\'s mysterious Engine.',
            [
                { description: 'Speak to the Wise Scholar about The Engine' },
                { description: 'Retrieve the Philosopher\'s Tome from the library' },
                { description: 'Decipher the ancient texts' }
            ],
            [
                { type: 'experience', value: 200 },
                { type: 'item', id: 'ancient_key', quantity: 1 },
                { type: 'currency', value: 200 }
            ]
        ));
        
        // Third main quest
        this.questLog.addQuest(new Quest(
            'main_story_3',
            'Harrington\'s Downfall',
            'Confront Lord Harrington and put an end to his evil plans.',
            [
                { description: 'Infiltrate Harrington\'s laboratory' },
                { description: 'Disable The Engine' },
                { description: 'Face Lord Harrington in final confrontation' }
            ],
            [
                { type: 'experience', value: 500 },
                { type: 'item', id: 'magistrate_badge', quantity: 1 },
                { type: 'currency', value: 500 }
            ]
        ));
        
        // Add side quests
        this.questLog.addQuest(new Quest(
            'side_tavern_1',
            'The Missing Ale',
            'Help the tavern keeper find his missing ale shipment.',
            [
                { description: 'Speak to the merchant about the missing ale' },
                { description: 'Find the stolen ale barrels' },
                { description: 'Return the ale to the tavern keeper' }
            ],
            [
                { type: 'experience', value: 50 },
                { type: 'item', id: 'ale_mug', quantity: 5 },
                { type: 'currency', value: 50 }
            ],
            'side'
        ));
        
        this.questLog.addQuest(new Quest(
            'side_thief_1',
            'The Magistrate\'s Gold',
            'Help the Masked Thief steal gold from Lord Harrington.',
            [
                { description: 'Sneak into Harrington\'s mansion' },
                { description: 'Locate the hidden vault' },
                { description: 'Steal the gold and escape' }
            ],
            [
                { type: 'experience', value: 150 },
                { type: 'currency', value: 300 }
            ],
            'side'
        ));
        
        this.questLog.addQuest(new Quest(
            'side_blacksmith_1',
            'Stolen Tools',
            'Recover the blacksmith\'s stolen tools from Harrington\'s men.',
            [
                { description: 'Track down Harrington\'s soldiers' },
                { description: 'Recover the stolen tools' },
                { description: 'Return the tools to the blacksmith' }
            ],
            [
                { type: 'experience', value: 100 },
                { type: 'item', id: 'fine_sword', quantity: 1 },
                { type: 'currency', value: 150 }
            ],
            'side'
        ));
        
        // Start the first main story quest automatically
        this.questLog.startQuest('main_story_1');
    }

    /**
     * Update player movement based on input
     * @param {boolean} up - Moving up
     * @param {boolean} down - Moving down
     * @param {boolean} left - Moving left
     * @param {boolean} right - Moving right
     */
    update(up, down, left, right) {
        // Reset velocity
        let velocityX = 0;
        let velocityY = 0;

        // Calculate horizontal movement
        if (left) {
            velocityX = -PLAYER_SPEED;
            this.facing = 'left';
        } else if (right) {
            velocityX = PLAYER_SPEED;
            this.facing = 'right';
        }

        // Calculate vertical movement
        if (up) {
            velocityY = -PLAYER_SPEED;
            this.facing = 'up';
        } else if (down) {
            velocityY = PLAYER_SPEED;
            this.facing = 'down';
        }

        // ============================================
        // 8-DIRECTION DIAGONAL NORMALIZATION
        // ============================================
        // When moving diagonally, the combined velocity would be ~1.41x faster
        // We normalize it so diagonal movement is the same speed
        if (velocityX !== 0 && velocityY !== 0) {
            const normalizer = Math.SQRT1_2; // ≈ 0.707
            velocityX *= normalizer;
            velocityY *= normalizer;
        }

        // Apply velocity
        this.sprite.body.setVelocity(velocityX, velocityY);

        // ============================================
        // 2.5D ANIMATIONS
        // ============================================
        if (velocityX !== 0 || velocityY !== 0) {
            this.sprite.play(`walk_${this.facing}`, true);
        } else {
            this.sprite.stop();
            this.sprite.setFrame(this.getFacingFrame());
        }
    }

    /**     * Map facing string to start frame index     */    getFacingFrame() {        const frames = { 'down': 0, 'left': 4, 'right': 8, 'up': 12 };        return frames[this.facing] || 0;    }

    /**
     * Stop all movement
     */
    stop() {
        this.sprite.body.setVelocity(0, 0);
    }
    
    /**
     * Add experience to the player
     * @param {number} amount - Amount of experience to add
     */
    addExperience(amount) {
        this.experience += amount;
        
        // Check if player levels up
        while (this.experience >= this.experienceToNextLevel) {
            this.levelUp();
        }
    }
    
    /**
     * Level up the player
     */
    levelUp() {
        // Subtract experience for next level
        this.experience -= this.experienceToNextLevel;
        
        // Increase level
        this.level++;
        
        // Calculate experience for next level (scaling)
        this.experienceToNextLevel = Math.floor(this.experienceToNextLevel * 1.5);
        
        // Increase stats
        this.stats.strength += 2;
        this.stats.dexterity += 2;
        this.stats.intelligence += 2;
        this.stats.maxHealth += 20;
        this.stats.health = this.stats.maxHealth;
        this.stats.maxMana += 10;
        this.stats.mana = this.stats.maxMana;
        
        // Show level up message in console (to be replaced with UI)
        console.log(`🎉 Level Up! You are now level ${this.level}!`);
    }
    
    /**
     * Get current position
     * @returns {{x: number, y: number}}
     */
    getPosition() {
        return {
            x: this.sprite.x,
            y: this.sprite.y
        };
    }
}
