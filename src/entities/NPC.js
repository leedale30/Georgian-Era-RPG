/**
 * ============================================
 * NPC CLASS - Non-Player Characters
 * ============================================
 * 
 * Handles:
 * - Static NPC placement
 * - Proximity detection for interaction
 * - Dialogue data storage
 * 
 * SPRITE SPECIFICATIONS (for Nanobanana):
 * - Size: 32x48 pixels
 * - Can be static or animated (idle animation)
 */

import { NPC_INTERACTION_RADIUS, CHAR_WIDTH, CHAR_HEIGHT } from '../constants.js';

export class NPC {
    /**
     * Create a new NPC
     * @param {Phaser.Scene} scene - The scene this NPC belongs to
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} spriteKey - Texture key ('redcoat', 'merchant', etc.)
     * @param {object} dialogueData - Dialogue configuration object
     */
    constructor(scene, x, y, spriteKey, dialogueData) {
        this.scene = scene;
        this.dialogueData = dialogueData;

        // Create physics sprite
        this.sprite = scene.physics.add.sprite(x, y, spriteKey);

        // Scale NPC to match player
        this.sprite.setScale(0.8);

        // Make NPC immovable (won't be pushed by player)
        this.sprite.body.setImmovable(true);

        // ============================================        // 2.5D FEET-ONLY COLLISION        // ============================================        this.sprite.body.setSize(24, 16);        this.sprite.body.setOffset(4, 32);

        // Interaction indicator (visual cue when player is nearby)
        this.indicator = null;
        this.createIndicator();
    }

    /**
     * Create a floating indicator above NPC
     * Shows when player is in interaction range
     */
    createIndicator() {
        // Simple text indicator
        this.indicator = this.scene.add.text(
            this.sprite.x,
            this.sprite.y - 35,
            '❖',
            {
                fontSize: '16px',
                color: '#ffd700'
            }
        ).setOrigin(0.5);

        this.indicator.setDepth(15);
        this.indicator.setVisible(false);

        // Add floating animation
        this.scene.tweens.add({
            targets: this.indicator,
            y: this.sprite.y - 40,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    /**
     * Check if player is within interaction range
     * @param {Phaser.Physics.Arcade.Sprite} playerSprite
     * @returns {boolean}
     */
    isPlayerInRange(playerSprite) {
        const distance = Phaser.Math.Distance.Between(
            this.sprite.x,
            this.sprite.y,
            playerSprite.x,
            playerSprite.y
        );

        const inRange = distance <= NPC_INTERACTION_RADIUS;

        // Show/hide indicator based on proximity
        this.indicator.setVisible(inRange);

        return inRange;
    }

    /**
     * Get dialogue data for this NPC
     * Returns a random line from the dialogue pool
     * @returns {{speaker: string, lines: string[]}}
     */
    getDialogue() {
        return this.dialogueData;
    }

    /**
     * Update NPC (called each frame if needed)
     * Currently NPCs are static, but this hook
     * allows for patrol or idle animations later
     */
    update() {
        // ============================================
        // FUTURE: PATROL BEHAVIOR
        // ============================================
        // Add walking patrol patterns here

        // ============================================
        // FUTURE: IDLE ANIMATION
        // ============================================
        // this.sprite.play('idle', true);
    }
}
