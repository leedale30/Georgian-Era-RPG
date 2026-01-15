/**
 * ============================================
 * TITLE SCENE - Game Title Screen
 * ============================================
 *
 * Main title screen for the game:
 * - Shows game title
 * - Start game button
 * - Load game button
 * - Instructions
 * - Credits
 */

import { SaveManager } from '../utils/SaveManager.js';

export class TitleScene extends Phaser.Scene {
    constructor() {
        super({ key: 'TitleScene' });
    }

    create() {
        const centerX = this.cameras.main.centerX;
        const centerY = this.cameras.main.centerY;

        // Background with subtle parallax effect
        this.cameras.main.setBackgroundColor('#1a1a2e');

        // Create a simple animated background
        this.createBackgroundEffects();

        // Game title with glowing effect
        const title = this.add.text(
            centerX,
            centerY - 120,
            'MOORLANDS & MACHINATIONS',
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '24px',
                color: '#f4e4bc',
                align: 'center',
                lineSpacing: 20
            }
        ).setOrigin(0.5);

        // Add glow effect to title
        this.addGlowEffect(title);

        // Subtitle
        const subtitle = this.add.text(
            centerX,
            centerY - 60,
            'A Georgian Era Adventure',
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '12px',
                color: '#a0906a',
                align: 'center'
            }
        ).setOrigin(0.5);

        // Start button
        const startButton = this.add.text(
            centerX,
            centerY + 10,
            'PRESS S TO START NEW GAME',
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '14px',
                color: '#ffd700',
                align: 'center'
            }
        ).setOrigin(0.5);

        // Add pulse animation to start button
        this.tweens.add({
            targets: startButton,
            scale: 1.05,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Load game button (only if save exists)
        let loadButton = null;
        if (SaveManager.hasSaveData()) {
            loadButton = this.add.text(
                centerX,
                centerY + 50,
                'PRESS L TO LOAD GAME',
                {
                    fontFamily: '"Press Start 2P", cursive',
                    fontSize: '14px',
                    color: '#4a9eff',
                    align: 'center'
                }
            ).setOrigin(0.5);

            // Add pulse animation to load button
            this.tweens.add({
                targets: loadButton,
                scale: 1.05,
                duration: 1000,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut',
                delay: 200
            });
        }

        // Instructions
        const instructions = this.add.text(
            centerX,
            centerY + 110,
            'WASD/ARROW KEYS TO MOVE\nI FOR INVENTORY  Q FOR QUESTS\nSPACE TO INTERACT  ESC TO PAUSE',
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '8px',
                color: '#f4e4bc',
                align: 'center',
                lineSpacing: 10
            }
        ).setOrigin(0.5);

        // Credits
        const credits = this.add.text(
            centerX,
            this.cameras.main.height - 30,
            '© 1750 RPG Adventures - Version 1.0',
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '8px',
                color: '#a0906a',
                align: 'center'
            }
        ).setOrigin(0.5);

        // Add keyboard listeners
        this.input.keyboard.on('keydown-S', () => {
            this.scene.start('BootScene');
        });

        if (loadButton) {
            this.input.keyboard.on('keydown-L', () => {
                this.scene.start('BootScene', { loadGame: true });
            });
        }

        console.log('📜 TitleScene loaded');
    }

    /**
     * Create animated background effects
     */
    createBackgroundEffects() {
        // Create subtle particle effects for atmosphere
        // Note: Particles require a valid texture key
        try {
            const particles = this.add.particles(0, 0, 'redcoat', {
                x: { min: 0, max: this.cameras.main.width },
                y: -20,
                lifespan: 3000,
                speed: { min: 50, max: 100 },
                scale: { start: 0.2, end: 0 },
                alpha: { start: 0.3, end: 0 },
                blendMode: 'ADD',
                frequency: 500,
                quantity: 1
            });
        } catch (e) {
            console.warn('Background particles unavailable');
        }
    }

    /**
     * Add glow effect to text
     * @param {Phaser.GameObjects.Text} text - Text object to add glow to
     */
    addGlowEffect(text) {
        // Create multiple text shadows for glow effect
        for (let i = 1; i <= 3; i++) {
            const glow = this.add.text(
                text.x,
                text.y,
                text.text,
                {
                    fontFamily: text.style.fontFamily,
                    fontSize: text.style.fontSize,
                    color: '#f4e4bc',
                    align: 'center',
                    lineSpacing: text.style.lineSpacing
                }
            ).setOrigin(0.5);

            glow.setAlpha(0.3 / i);
            glow.setPosition(
                text.x + Math.sin(i) * i * 2,
                text.y + Math.cos(i) * i * 2
            );
        }
    }
}