/**
 * ============================================\n * COMBAT SYSTEM - Enemy Encounters & Battles\n * ============================================\n *
 * Handles combat mechanics:
 * - Enemy encounters
 * - Turn-based combat system
 * - Combat UI
 * - Damage calculation
 * - Enemy AI
 */\n
export class CombatSystem {
    /**
     * Create a new combat system
     * @param {Phaser.Scene} scene - Scene reference for combat
     */
    constructor(scene) {
        this.scene = scene;
        this.isInCombat = false;
        this.player = null;
        this.enemy = null;
        this.turn = 'player';
        this.combatUI = null;
        this.enemyTypes = this.initializeEnemyTypes();
    }
    
    /**
     * Initialize enemy type definitions
     * @returns {Object} Enemy type definitions
     */
    initializeEnemyTypes() {
        return {
            highwayman: {
                name: 'Highwayman',
                health: 50,
                attack: 15,
                defense: 5,
                speed: 10,
                spriteKey: 'highwayman',
                description: 'A ruthless robber who preys on travelers'
            },
            redcoat_soldier: {
                name: 'Redcoat Soldier',
                health: 75,
                attack: 20,
                defense: 10,
                speed: 8,
                spriteKey: 'redcoat',
                description: 'A trained British soldier'
            },
            bandit: {
                name: 'Bandit',
                health: 40,
                attack: 12,
                defense: 3,
                speed: 12,
                spriteKey: 'bandit',
                description: 'A common thief and troublemaker'
            },
            corrupted_scientist: {
                name: 'Corrupted Scientist',
                health: 60,
                attack: 18,
                defense: 7,
                speed: 7,
                spriteKey: 'scientist',
                description: 'A mad scientist corrupted by The Engine'
            }
        };
    }
    
    /**
     * Start a combat encounter
     * @param {Player} player - Player object
     * @param {string} enemyType - Type of enemy to encounter
     */
    startCombat(player, enemyType) {
        console.log('⚔️ Starting combat encounter...');
        
        this.isInCombat = true;
        this.player = player;
        
        // Create enemy based on type
        this.enemy = this.createEnemy(enemyType);
        
        // Create combat UI
        this.createCombatUI();
        
        // Start player turn
        this.turn = 'player';
        this.updateCombatUI();
        
        // Pause game world updates
        this.scene.physics.pause();
    }
    
    /**
     * Create an enemy based on type
     * @param {string} enemyType - Type of enemy
     * @returns {Object} Enemy object
     */
    createEnemy(enemyType) {
        const enemyData = this.enemyTypes[enemyType] || this.enemyTypes.highwayman;
        
        return {
            ...enemyData,
            currentHealth: enemyData.health
        };
    }
    
    /**
     * Create combat UI elements
     */
    createCombatUI() {
        const width = this.scene.cameras.main.width;
        const height = this.scene.cameras.main.height;
        
        // Combat background
        this.combatBg = this.scene.add.rectangle(
            width / 2,
            height / 2,
            width * 0.8,
            height * 0.8,
            0x1a1a2e,
            0.95
        );
        this.combatBg.setStrokeStyle(4, 0x8b7355);
        
        // Player info panel
        this.playerPanel = this.scene.add.rectangle(
            width * 0.3,
            height * 0.2,
            width * 0.3,
            height * 0.2,
            0x2a3a4a
        );
        this.playerPanel.setStrokeStyle(2, 0x8b7355);
        
        // Enemy info panel
        this.enemyPanel = this.scene.add.rectangle(
            width * 0.7,
            height * 0.2,
            width * 0.3,
            height * 0.2,
            0x4a2a2a
        );
        this.enemyPanel.setStrokeStyle(2, 0x8b3333);
        
        // Combat buttons
        this.createCombatButtons();
        
        // Combat log
        this.createCombatLog();
        
        // Update UI with initial values
        this.updateCombatUI();
    }
    
    /**
     * Create combat action buttons
     */
    createCombatButtons() {
        const width = this.scene.cameras.main.width;
        const height = this.scene.cameras.main.height;
        
        const buttonWidth = 120;
        const buttonHeight = 40;
        const buttonY = height * 0.8;
        
        // Attack button
        this.attackButton = this.createButton(
            width * 0.3,
            buttonY,
            buttonWidth,
            buttonHeight,
            'ATTACK',
            () => this.playerAttack()
        );
        
        // Defend button
        this.defendButton = this.createButton(
            width * 0.5,
            buttonY,
            buttonWidth,
            buttonHeight,
            'DEFEND',
            () => this.playerDefend()
        );
        
        // Run button
        this.runButton = this.createButton(
            width * 0.7,
            buttonY,
            buttonWidth,
            buttonHeight,
            'RUN',
            () => this.attemptRun()
        );
    }
    
    /**
     * Create a combat button
     * @param {number} x - Button X position
     * @param {number} y - Button Y position
     * @param {number} width - Button width
     * @param {number} height - Button height
     * @param {string} text - Button text
     * @param {Function} callback - Button click callback
     * @returns {Phaser.GameObjects.Rectangle} Created button
     */
    createButton(x, y, width, height, text, callback) {
        // Button background
        const button = this.scene.add.rectangle(x, y, width, height, 0x4a3a2a);
        button.setStrokeStyle(2, 0x8b7355);
        button.setInteractive();
        
        // Button text
        this.scene.add.text(
            x,
            y,
            text,
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '12px',
                color: '#f4e4bc'
            }
        ).setOrigin(0.5);
        
        // Button hover effect
        button.on('pointerover', () => {
            button.fillColor = 0x5a4a3a;
        });
        
        button.on('pointerout', () => {
            button.fillColor = 0x4a3a2a;
        });
        
        // Button click handler
        button.on('pointerdown', () => {
            callback();
        });
        
        return button;
    }
    
    /**
     * Create combat log for displaying battle events
     */
    createCombatLog() {
        const width = this.scene.cameras.main.width;
        const height = this.scene.cameras.main.height;
        
        // Log background
        this.logBg = this.scene.add.rectangle(
            width / 2,
            height * 0.6,
            width * 0.7,
            height * 0.2,
            0x0a0a1a
        );
        this.logBg.setStrokeStyle(2, 0x3a3a4a);
        
        // Log text
        this.logText = this.scene.add.text(
            width * 0.15,
            height * 0.5,
            '⚔️ COMBAT STARTED!\nYour turn!',
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '10px',
                color: '#f4e4bc',
                wordWrap: { width: width * 0.65, useAdvancedWrap: true }
            }
        );
    }
    
    /**
     * Update combat UI with current values
     */
    updateCombatUI() {
        const width = this.scene.cameras.main.width;
        const height = this.scene.cameras.main.height;
        
        // Clear existing text
        this.scene.children.iterate(child => {
            if (child.type === 'Text' && child.data && child.data.combatText) {
                child.destroy();
            }
        });
        
        // Player info
        this.scene.add.text(
            width * 0.15,
            height * 0.15,
            `PLAYER\nHealth: ${this.player.health || 100}/100\nAttack: ${this.player.attack || 25}\nDefense: ${this.player.defense || 15}`,
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '10px',
                color: '#f4e4bc'
            }
        ).setData('combatText', true);
        
        // Enemy info
        this.scene.add.text(
            width * 0.55,
            height * 0.15,
            `${this.enemy.name}\nHealth: ${this.enemy.currentHealth}/${this.enemy.health}\nAttack: ${this.enemy.attack}\nDefense: ${this.enemy.defense}`,
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '10px',
                color: '#f4e4bc'
            }
        ).setData('combatText', true);
        
        // Turn indicator
        this.scene.add.text(
            width / 2,
            height * 0.35,
            `${this.turn.toUpperCase()}'S TURN`,
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '16px',
                color: this.turn === 'player' ? '#4a7a4a' : '#7a4a4a'
            }
        ).setOrigin(0.5).setData('combatText', true);
    }
    
    /**
     * Handle player attack action
     */
    playerAttack() {
        if (this.turn !== 'player') return;
        
        // Calculate damage
        const damage = Math.max(1, this.player.attack - this.enemy.defense);
        this.enemy.currentHealth = Math.max(0, this.enemy.currentHealth - damage);
        
        // Update combat log
        this.updateCombatLog(`You attack for ${damage} damage!`);
        
        // Check if enemy is defeated
        if (this.enemy.currentHealth <= 0) {
            this.endCombat('victory');
            return;
        }
        
        // Switch to enemy turn
        this.turn = 'enemy';
        this.updateCombatUI();
        
        // Enemy turn after delay
        this.scene.time.delayedCall(1000, this.enemyTurn, [], this);
    }
    
    /**
     * Handle player defend action
     */
    playerDefend() {
        if (this.turn !== 'player') return;
        
        // Increase defense temporarily
        this.player.tempDefense = 10;
        
        // Update combat log
        this.updateCombatLog('You take a defensive stance!');
        
        // Switch to enemy turn
        this.turn = 'enemy';
        this.updateCombatUI();
        
        // Enemy turn after delay
        this.scene.time.delayedCall(1000, this.enemyTurn, [], this);
    }
    
    /**
     * Handle enemy turn
     */
    enemyTurn() {
        if (this.turn !== 'enemy') return;
        
        // Enemy AI decision
        const action = this.enemyAI();
        
        if (action === 'attack') {
            // Calculate damage
            let damage = Math.max(1, this.enemy.attack - (this.player.defense + (this.player.tempDefense || 0)));
            
            // Clear temporary defense
            this.player.tempDefense = 0;
            
            // Apply damage to player
            this.player.health = Math.max(0, (this.player.health || 100) - damage);
            
            // Update combat log
            this.updateCombatLog(`${this.enemy.name} attacks for ${damage} damage!`);
            
            // Check if player is defeated
            if (this.player.health <= 0) {
                this.endCombat('defeat');
                return;
            }
        }
        
        // Switch back to player turn
        this.turn = 'player';
        this.updateCombatUI();
    }
    
    /**
     * Enemy AI decision making
     * @returns {string} Action to take (attack, defend, etc.)
     */
    enemyAI() {
        // Simple AI: always attack
        return 'attack';
    }
    
    /**
     * Attempt to run from combat
     */
    attemptRun() {
        if (this.turn !== 'player') return;
        
        // 50% chance to successfully run
        if (Phaser.Math.Between(0, 1) === 0) {
            this.updateCombatLog('You successfully escaped!');
            this.endCombat('escape');
        } else {
            this.updateCombatLog('Escape failed!');
            // Enemy gets free attack
            this.turn = 'enemy';
            this.updateCombatUI();
            this.scene.time.delayedCall(1000, this.enemyTurn, [], this);
        }
    }
    
    /**
     * Update combat log with new message
     * @param {string} message - Message to add to log
     */
    updateCombatLog(message) {
        // Update log text
        this.logText.setText(`${this.logText.text}\n${message}`);
        
        // Scroll log if too long
        if (this.logText.text.split('\n').length > 5) {
            const lines = this.logText.text.split('\n');
            this.logText.setText(lines.slice(1).join('\n'));
        }
    }
    
    /**
     * End combat encounter
     * @param {string} result - Combat result (victory, defeat, escape)
     */
    endCombat(result) {
        console.log(`🏆 Combat ended: ${result}`);
        
        // Update combat log with result
        let resultMessage = '';
        switch (result) {
            case 'victory':
                resultMessage = '🎉 VICTORY! You defeated the enemy!';
                // Grant rewards
                this.grantRewards();
                break;
            case 'defeat':
                resultMessage = '💀 DEFEAT! You were defeated...';
                // Handle player defeat
                this.handleDefeat();
                break;
            case 'escape':
                resultMessage = '🏃 ESCAPE! You fled from battle!';
                break;
        }
        
        this.updateCombatLog(resultMessage);
        
        // Return to game after delay
        this.scene.time.delayedCall(2000, () => {
            this.cleanupCombat();
        }, [], this);
    }
    
    /**
     * Grant rewards for victory
     */
    grantRewards() {
        // Gain experience
        const exp = Phaser.Math.Between(20, 50);
        this.updateCombatLog(`🎓 Gained ${exp} experience!`);
        
        // Gain gold
        const gold = Phaser.Math.Between(10, 30);
        this.updateCombatLog(`💰 Found ${gold} gold coins!`);
        
        // Add to player inventory
        if (this.player.inventory) {
            const coinItem = { id: 'coins', name: 'Gold Coins', quantity: gold };
            this.player.inventory.addItem(coinItem);
        }
    }
    
    /**
     * Handle player defeat
     */
    handleDefeat() {
        // Simple defeat handling - respawn at safe location
        this.updateCombatLog('💫 You respawn at the village...');
        
        // Restore some health
        this.player.health = 50;
    }
    
    /**
     * Cleanup combat UI and return to normal gameplay
     */
    cleanupCombat() {
        // Remove all combat UI elements
        this.scene.children.iterate(child => {
            if (child.combatElement || child.data && child.data.combatText) {
                child.destroy();
            }
        });
        
        // Remove combat UI references
        this.combatBg = null;
        this.playerPanel = null;
        this.enemyPanel = null;
        this.attackButton = null;
        this.defendButton = null;
        this.runButton = null;
        this.logBg = null;
        this.logText = null;
        
        // Reset combat state
        this.isInCombat = false;
        this.player = null;
        this.enemy = null;
        this.turn = 'player';
        
        // Resume game physics
        this.scene.physics.resume();
        
        console.log('🔚 Combat ended');
    }
    
    /**
     * Check if player is in combat
     * @returns {boolean} Whether player is in combat
     */
    isCombatActive() {
        return this.isInCombat;
    }
    
    /**
     * Trigger random enemy encounter based on area
     * @param {Player} player - Player object
     * @param {string} area - Current area type
     */
    checkRandomEncounter(player, area) {
        // 10% chance of encounter in dangerous areas
        if (Phaser.Math.Between(0, 99) < 10) {
            // Select appropriate enemy for area
            let enemyType = 'highwayman';
            switch (area) {
                case 'moors':
                    enemyType = Phaser.Math.RND.pick(['highwayman', 'bandit']);
                    break;
                case 'forest':
                    enemyType = Phaser.Math.RND.pick(['bandit', 'highwayman']);
                    break;
                case 'ruins':
                    enemyType = Phaser.Math.RND.pick(['corrupted_scientist', 'redcoat_soldier']);
                    break;
            }
            
            // Start combat
            this.startCombat(player, enemyType);
        }
    }
}