/**
 * ============================================\n * ITEM DATABASE - Game Item Definitions\n * ============================================\n *
 * Central database for all game items:\n * - Weapons and armor\n * - Consumables and potions\n * - Quest items and collectibles\n * - Crafting materials\n */\n\nimport { Item } from './Item.js';\n\nexport class ItemDatabase {
    constructor() {
        this.items = new Map();
        this.initializeItems();
    }
    
    /**
     * Initialize all game items
     */
    initializeItems() {
        // Weapons & Tools
        this.addItem(new Item(
            'rusty_sword',
            'Rusty Sword',
            'An old sword with rust along the blade, but still functional.',
            'weapon',
            50,
            false
        ));
        
        this.addItem(new Item(
            'fine_sword',
            'Fine Sword',
            'A well-crafted sword with a sharp blade and ornate hilt.',
            'weapon',
            200,
            false
        ));
        
        this.addItem(new Item(
            'blacksmith_hammer',
            'Blacksmith Hammer',
            'A heavy hammer used for forging metal.',
            'tool',
            75,
            false
        ));
        
        // Consumables
        this.addItem(new Item(
            'health_potion',
            'Health Potion',
            'A red potion that restores health when consumed.',
            'consumable',
            30,
            true
        ));
        
        this.addItem(new Item(
            'ale_mug',
            'Mug of Ale',
            'A frothy mug of ale that provides temporary courage.',
            'consumable',
            5,
            true
        ));
        
        this.addItem(new Item(
            'bread',
            'Loaf of Bread',
            'A simple loaf of bread that restores some health.',
            'consumable',
            2,
            true
        ));
        
        // Quest Items
        this.addItem(new Item(
            'half_burned_letter',
            'Half-Burned Letter',
            'A charred letter with incomplete writing about "The Engine".',
            'quest',
            0,
            false
        ));
        
        this.addItem(new Item(
            'old_map',
            'Old Map',
            'A tattered map showing hidden locations in the moors.',
            'quest',
            0,
            false
        ));
        
        this.addItem(new Item(
            'ancient_key',
            'Ancient Key',
            'A rusted key with strange symbols, said to open ancient doors.',
            'quest',
            0,
            false
        ));
        
        this.addItem(new Item(
            'philosophers_tome',
            'Philosopher\'s Tome',
            'An ancient book filled with alchemical knowledge.',
            'quest',
            0,
            false
        ));
        
        this.addItem(new Item(
            'magistrate_badge',
            'Magistrate\'s Badge',
            'The official badge of the Magistrate, granting authority.',
            'quest',
            0,
            false
        ));
        
        // Materials
        this.addItem(new Item(
            'iron_ingot',
            'Iron Ingot',
            'A bar of smelted iron, useful for crafting.',
            'material',
            15,
            true
        ));
        
        this.addItem(new Item(
            'copper_ingot',
            'Copper Ingot',
            'A bar of smelted copper, useful for crafting.',
            'material',
            10,
            true
        ));
        
        this.addItem(new Item(
            'wood_plank',
            'Wood Plank',
            'A sturdy plank of wood, useful for building.',
            'material',
            5,
            true
        ));
        
        this.addItem(new Item(
            'cloth_bolt',
            'Bolt of Cloth',
            'A bolt of fine cloth, useful for clothing and bandages.',
            'material',
            20,
            true
        ));
        
        // Miscellaneous
        this.addItem(new Item(
            'pocket_watch',
            'Pocket Watch',
            'A fine brass pocket watch that keeps excellent time.',
            'misc',
            25,
            false
        ));
        
        this.addItem(new Item(
            'gold_ring',
            'Gold Ring',
            'A simple gold ring with no markings.',
            'misc',
            100,
            false
        ));
        
        this.addItem(new Item(
            'lantern',
            'Lantern',
            'A brass lantern that provides light in dark areas.',
            'tool',
            40,
            false
        ));
        
        this.addItem(new Item(
            'lockpick',
            'Lockpick',
            'A small tool used for picking locks.',
            'tool',
            25,
            true
        ));
        
        this.addItem(new Item(
            'coins',
            'Gold Coins',
            'Shiny gold coins from the Royal Mint.',
            'currency',
            1,
            true
        ));
    }
    
    /**
     * Add an item to the database
     * @param {Item} item - Item to add
     */
    addItem(item) {
        this.items.set(item.id, item);
    }
    
    /**
     * Get an item by ID
     * @param {string} id - Item ID
     * @returns {Item|null} Found item or null
     */
    getItem(id) {
        return this.items.get(id) || null;
    }
    
    /**
     * Get all items of a specific type
     * @param {string} type - Item type
     * @returns {Array} Array of items
     */
    getItemsByType(type) {
        return Array.from(this.items.values()).filter(item => item.type === type);
    }
    
    /**
     * Get a random item
     * @returns {Item} Random item
     */
    getRandomItem() {
        const itemsArray = Array.from(this.items.values());
        return itemsArray[Phaser.Math.Between(0, itemsArray.length - 1)];
    }
    
    /**
     * Get an item copy (for adding to inventory)
     * @param {string} id - Item ID
     * @returns {Item|null} Item copy or null
     */
    getItemCopy(id) {
        const item = this.getItem(id);
        return item ? item.clone() : null;
    }
    
    /**
     * Get all items
     * @returns {Array} Array of all items
     */
    getAllItems() {
        return Array.from(this.items.values());
    }
}