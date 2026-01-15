/**
 * ============================================\n * SAVE MANAGER - Game Progress Persistence\n * ============================================\n *\n * Handles saving and loading game progress to localStorage:\n * - Player stats and inventory\n * - Quest progress\n * - Map exploration\n * - Game settings\n */\n
export class SaveManager {
    /**
     * Save game progress to localStorage
     * @param {Player} player - Player object to save
     */
    static saveGame(player) {
        try {
            const saveData = {
                timestamp: Date.now(),
                version: '1.0.0',
                player: {
                    level: player.level,
                    experience: player.experience,
                    experienceToNextLevel: player.experienceToNextLevel,
                    stats: player.stats,
                    reputation: player.reputation,
                    inventory: {
                        maxSlots: player.inventory.maxSlots,
                        items: player.inventory.items.map(item => ({
                            id: item.id,
                            name: item.name,
                            description: item.description,
                            type: item.type,
                            value: item.value,
                            stackable: item.stackable,
                            quantity: item.quantity
                        }))
                    },
                    questLog: {
                        quests: player.questLog.quests.map(quest => ({
                            id: quest.id,
                            title: quest.title,
                            description: quest.description,
                            objectives: quest.objectives,
                            rewards: quest.rewards,
                            type: quest.type,
                            state: quest.state,
                            currentObjective: quest.currentObjective,
                            progress: quest.progress
                        }))
                    }
                }
            };
            
            localStorage.setItem('moorlands_save', JSON.stringify(saveData));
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
     * @returns {boolean} Whether load was successful
     */
    static loadGame(player) {
        try {
            const saveData = localStorage.getItem('moorlands_save');
            if (!saveData) {
                console.log('ℹ️  No save data found');
                return false;
            }
            
            const parsedData = JSON.parse(saveData);
            
            // Restore player stats
            player.level = parsedData.player.level;
            player.experience = parsedData.player.experience;
            player.experienceToNextLevel = parsedData.player.experienceToNextLevel;
            player.stats = parsedData.player.stats;
            player.reputation = parsedData.player.reputation;
            
            // Restore inventory
            player.inventory.maxSlots = parsedData.player.inventory.maxSlots;
            player.inventory.items = parsedData.player.inventory.items.map(itemData => {
                const item = new Item(
                    itemData.id,
                    itemData.name,
                    itemData.description,
                    itemData.type,
                    itemData.value,
                    itemData.stackable
                );
                item.quantity = itemData.quantity;
                return item;
            });
            
            // Restore quests
            player.questLog.quests = parsedData.player.questLog.quests.map(questData => {
                const quest = new Quest(
                    questData.id,
                    questData.title,
                    questData.description,
                    questData.objectives,
                    questData.rewards,
                    questData.type
                );
                quest.state = questData.state;
                quest.currentObjective = questData.currentObjective;
                quest.progress = questData.progress;
                return quest;
            });
            
            console.log('✅ Game loaded successfully');
            return true;
        } catch (error) {
            console.error('❌ Failed to load game:', error);
            return false;
        }
    }
    
    /**
     * Check if save data exists
     * @returns {boolean} Whether save data exists
     */
    static hasSaveData() {
        return localStorage.getItem('moorlands_save') !== null;
    }
    
    /**
     * Delete save data
     */
    static deleteSaveData() {
        localStorage.removeItem('moorlands_save');
        console.log('✅ Save data deleted');
    }
    
    /**
     * Get save data timestamp
     * @returns {number|null} Timestamp of save data or null if no save
     */
    static getSaveTimestamp() {
        const saveData = localStorage.getItem('moorlands_save');
        if (saveData) {
            return JSON.parse(saveData).timestamp;
        }
        return null;
    }
}