/**
 * ============================================\n * SAVE SYSTEM - Game Progress Management\n * ============================================\n *
 * Handles saving and loading game progress:\n * - Player position and inventory\n * - Quest completion status\n * - NPC interactions\n * - Game settings\n */\n
export class SaveSystem {
    /**
     * Create a new save system
     * @param {string} saveKey - Key for localStorage
     */
    constructor(saveKey = 'georgian_rpg_save') {
        this.saveKey = saveKey;
        this.autoSaveInterval = null;
    }
    
    /**
     * Save game progress to localStorage
     * @param {Player} player - Player object to save
     * @param {Object} gameState - Additional game state to save
     */
    saveGame(player, gameState = {}) {
        const saveData = {
            version: '1.0.0',
            timestamp: new Date().toISOString(),
            player: {
                x: player.sprite.x,
                y: player.sprite.y,
                facing: player.facing,
                inventory: player.inventory.items.map(item => ({
                    id: item.id,
                    name: item.name,
                    description: item.description,
                    type: item.type,
                    value: item.value,
                    stackable: item.stackable,
                    quantity: item.quantity
                }))
            },
            quests: player.questLog.quests.map(quest => ({
                id: quest.id,
                title: quest.title,
                state: quest.state,
                currentObjective: quest.currentObjective,
                progress: quest.progress
            })),
            gameState: gameState
        };
        
        try {
            localStorage.setItem(this.saveKey, JSON.stringify(saveData));
            console.log('✅ Game saved successfully');
            return true;
        } catch (error) {
            console.error('❌ Failed to save game:', error);
            return false;
        }
    }
    
    /**
     * Load game progress from localStorage
     * @param {Player} player - Player object to load into
     * @returns {Object|null} Loaded game data or null if no save exists
     */
    loadGame(player) {
        try {
            const saveData = localStorage.getItem(this.saveKey);
            if (!saveData) {
                return null;
            }
            
            const data = JSON.parse(saveData);
            
            // Restore player position and facing
            player.sprite.x = data.player.x;
            player.sprite.y = data.player.y;
            player.facing = data.player.facing;
            
            // Restore inventory
            player.inventory.items = [];
            for (const itemData of data.player.inventory) {
                const item = new Item(
                    itemData.id,
                    itemData.name,
                    itemData.description,
                    itemData.type,
                    itemData.value,
                    itemData.stackable
                );
                item.quantity = itemData.quantity;
                player.inventory.items.push(item);
            }
            
            // Restore quest states
            for (const questData of data.quests) {
                const quest = player.questLog.getQuest(questData.id);
                if (quest) {
                    quest.state = questData.state;
                    quest.currentObjective = questData.currentObjective;
                    quest.progress = questData.progress;
                }
            }
            
            console.log('✅ Game loaded successfully');
            return data;
        } catch (error) {
            console.error('❌ Failed to load game:', error);
            return null;
        }
    }
    
    /**
     * Check if a save file exists
     * @returns {boolean} Whether a save file exists
     */
    hasSave() {
        return localStorage.getItem(this.saveKey) !== null;
    }
    
    /**
     * Delete save file
     * @returns {boolean} Whether save was deleted successfully
     */
    deleteSave() {
        try {
            localStorage.removeItem(this.saveKey);
            console.log('✅ Save deleted successfully');
            return true;
        } catch (error) {
            console.error('❌ Failed to delete save:', error);
            return false;
        }
    }
    
    /**
     * Start auto-save at regular intervals
     * @param {number} intervalMs - Interval in milliseconds
     */
    startAutoSave(intervalMs = 60000) { // Default: 1 minute
        this.stopAutoSave(); // Clear any existing interval
        this.autoSaveInterval = setInterval(() => {
            // Auto-save will be triggered by game events
            console.log('⏰ Auto-save interval triggered');
        }, intervalMs);
    }
    
    /**
     * Stop auto-save
     */
    stopAutoSave() {
        if (this.autoSaveInterval) {
            clearInterval(this.autoSaveInterval);
            this.autoSaveInterval = null;
        }
    }
}