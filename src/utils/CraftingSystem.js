/**
 * ============================================\n * CRAFTING SYSTEM - Item Creation and Enhancement\n * ============================================\n *
 * Handles crafting mechanics:\n * - Crafting recipes and ingredients\n * - Crafting interface\n * - Item enhancement\n * - Crafting skill progression
 */\n
export class CraftingSystem {
    /**
     * Create a new crafting system
     * @param {Player} player - Player object with inventory
     */
    constructor(player) {
        this.player = player;
        this.recipes = new Map();
        this.craftingSkill = 1; // Starting crafting skill level
        
        // Initialize crafting recipes
        this.initializeRecipes();
    }
    
    /**
     * Initialize all crafting recipes
     */
    initializeRecipes() {
        console.log('🔨 Initializing crafting recipes...');
        
        // Weapons and tools
        this.addRecipe('simple_sword', {
            name: 'Simple Sword',
            description: 'A basic iron sword',
            type: 'weapon',
            requiredItems: [
                { id: 'iron_ingot', quantity: 2 },
                { id: 'wood_plank', quantity: 1 }
            ],
            skillLevel: 1,
            result: { id: 'simple_sword', quantity: 1 }
        });
        
        this.addRecipe('wooden_shield', {
            name: 'Wooden Shield',
            description: 'A simple wooden shield for defense',
            type: 'armor',
            requiredItems: [
                { id: 'wood_plank', quantity: 3 },
                { id: 'cloth_bolt', quantity: 1 }
            ],
            skillLevel: 1,
            result: { id: 'wooden_shield', quantity: 1 }
        });
        
        // Consumables
        this.addRecipe('health_potion', {
            name: 'Health Potion',
            description: 'A red potion that restores health',
            type: 'consumable',
            requiredItems: [
                { id: 'herb', quantity: 2 },
                { id: 'water_flask', quantity: 1 }
            ],
            skillLevel: 2,
            result: { id: 'health_potion', quantity: 1 }
        });
        
        // Materials processing
        this.addRecipe('iron_ingot', {
            name: 'Iron Ingot',
            description: 'Smelt iron ore into an ingot',
            type: 'material',
            requiredItems: [
                { id: 'iron_ore', quantity: 3 }
            ],
            skillLevel: 1,
            result: { id: 'iron_ingot', quantity: 1 }
        });
        
        // Advanced items
        this.addRecipe('fine_sword', {
            name: 'Fine Sword',
            description: 'A well-crafted sword with improved stats',
            type: 'weapon',
            requiredItems: [
                { id: 'simple_sword', quantity: 1 },
                { id: 'iron_ingot', quantity: 3 },
                { id: 'cloth_bolt', quantity: 1 }
            ],
            skillLevel: 3,
            result: { id: 'fine_sword', quantity: 1 }
        });
        
        this.addRecipe('leather_armor', {
            name: 'Leather Armor',
            description: 'Sturdy leather armor',
            type: 'armor',
            requiredItems: [
                { id: 'leather', quantity: 5 },
                { id: 'iron_ingot', quantity: 2 }
            ],
            skillLevel: 2,
            result: { id: 'leather_armor', quantity: 1 }
        });
    }
    
    /**
     * Add a crafting recipe
     * @param {string} id - Recipe identifier
     * @param {Object} recipe - Recipe details
     */
    addRecipe(id, recipe) {
        this.recipes.set(id, recipe);
    }
    
    /**
     * Get a recipe by ID
     * @param {string} id - Recipe identifier
     * @returns {Object|null} Recipe details or null if not found
     */
    getRecipe(id) {
        return this.recipes.get(id) || null;
    }
    
    /**
     * Get all available recipes for the player's skill level
     * @returns {Array} Array of available recipes
     */
    getAvailableRecipes() {
        return Array.from(this.recipes.values())
            .filter(recipe => recipe.skillLevel <= this.craftingSkill);
    }
    
    /**
     * Check if player can craft a specific recipe
     * @param {string} recipeId - Recipe identifier
     * @returns {Object} Result object with canCraft flag and missing items
     */
    canCraft(recipeId) {
        const recipe = this.getRecipe(recipeId);
        if (!recipe) {
            return { canCraft: false, missingItems: [], reason: 'Recipe not found' };
        }
        
        if (recipe.skillLevel > this.craftingSkill) {
            return { canCraft: false, missingItems: [], reason: 'Insufficient crafting skill' };
        }
        
        // Check required items
        const missingItems = [];
        
        for (const reqItem of recipe.requiredItems) {
            const playerItem = this.player.inventory.items.find(item => item.id === reqItem.id);
            if (!playerItem || playerItem.quantity < reqItem.quantity) {
                const missingQuantity = playerItem ? reqItem.quantity - playerItem.quantity : reqItem.quantity;
                missingItems.push({ ...reqItem, missingQuantity });
            }
        }
        
        return {
            canCraft: missingItems.length === 0,
            missingItems: missingItems,
            reason: missingItems.length > 0 ? 'Missing ingredients' : 'Ready to craft'
        };
    }
    
    /**
     * Craft an item from a recipe
     * @param {string} recipeId - Recipe identifier
     * @returns {Object} Crafting result
     */
    craftItem(recipeId) {
        const check = this.canCraft(recipeId);
        
        if (!check.canCraft) {
            return {
                success: false,
                message: `Cannot craft: ${check.reason}`,
                result: null
            };
        }
        
        const recipe = this.getRecipe(recipeId);
        
        // Consume required items
        for (const reqItem of recipe.requiredItems) {
            const itemIndex = this.player.inventory.items.findIndex(item => item.id === reqItem.id);
            if (itemIndex !== -1) {
                const item = this.player.inventory.items[itemIndex];
                if (item.quantity > reqItem.quantity) {
                    item.quantity -= reqItem.quantity;
                } else {
                    this.player.inventory.items.splice(itemIndex, 1);
                }
            }
        }
        
        // Create crafted item
        const craftedItem = {
            id: recipe.result.id,
            name: recipe.name,
            description: recipe.description,
            type: recipe.type,
            quantity: recipe.result.quantity
        };
        
        // Add to player inventory
        this.player.inventory.addItem(craftedItem);
        
        // Gain crafting experience
        this.gainCraftingExp(recipe.skillLevel * 10);
        
        return {
            success: true,
            message: `Successfully crafted ${recipe.name}!`,
            result: craftedItem
        };
    }
    
    /**
     * Gain crafting experience
     * @param {number} exp - Experience points to gain
     */
    gainCraftingExp(exp) {
        // Simple crafting skill progression
        const oldLevel = this.craftingSkill;
        this.craftingSkill += Math.floor(exp / 100);
        
        if (this.craftingSkill > oldLevel) {
            console.log(`📈 Crafting skill increased to level ${this.craftingSkill}!`);
        }
    }
    
    /**
     * Get current crafting skill level
     * @returns {number} Crafting skill level
     */
    getCraftingSkill() {
        return this.craftingSkill;
    }
    
    /**
     * Get crafting skill description
     * @returns {string} Skill level description
     */
    getCraftingSkillDescription() {
        const descriptions = [
            'Novice',
            'Apprentice',
            'Journeyman',
            'Craftsman',
            'Master Craftsman',
            'Grand Master'
        ];
        
        return descriptions[Math.min(this.craftingSkill - 1, descriptions.length - 1)];
    }
    
    /**
     * Get all recipes of a specific type
     * @param {string} type - Recipe type (weapon, armor, consumable, material)
     * @returns {Array} Array of recipes
     */
    getRecipesByType(type) {
        return Array.from(this.recipes.values()).filter(recipe => recipe.type === type);
    }
    
    /**
     * Add a new recipe to the crafting system
     * @param {string} id - Recipe identifier
     * @param {Object} recipe - Recipe details
     */
    addCustomRecipe(id, recipe) {
        this.recipes.set(id, recipe);
    }
    
    /**
     * Remove a recipe from the crafting system
     * @param {string} id - Recipe identifier
     */
    removeRecipe(id) {
        this.recipes.delete(id);
    }
    
    /**
     * List all available recipes for the player
     * @returns {Array} Array of available recipes
     */
    listAvailableRecipes() {
        const availableRecipes = this.getAvailableRecipes();
        const result = [];
        
        for (const recipe of availableRecipes) {
            const check = this.canCraft(recipe.id);
            result.push({
                recipe: recipe,
                canCraft: check.canCraft,
                missingItems: check.missingItems
            });
        }
        
        return result;
    }
}