/**
 * ============================================\n * MAP MANAGER - Location & Area Management\n * ============================================\n *
 * Handles map functionality:\n * - Multiple map areas/locations\n * - Map transitions\n * - Area-specific properties\n * - Location discovery\n */\n\nexport class MapManager {
    /**
     * Create a new map manager
     * @param {Phaser.Scene} scene - The scene this map belongs to
     */
    constructor(scene) {
        this.scene = scene;
        this.currentArea = 'village';
        this.discoveredAreas = ['village'];
        this.areas = this.defineAreas();
    }
    
    /**
     * Define all map areas
     * @returns {Object} Object containing all area definitions
     */
    defineAreas() {
        return {
            village: {
                name: 'Bramblewood Village',
                description: 'A small village nestled at the edge of the moors.',
                music: 'village_theme',
                tileset: 'village_tiles',
                encounters: ['villager', 'redcoat'],
                exits: {
                    north: 'moorlands',
                    east: 'forest',
                    west: 'farmlands'
                }
            },
            moorlands: {
                name: 'Blackmoor Moors',
                description: 'A misty, haunting landscape with ancient standing stones.',
                music: 'moorlands_theme',
                tileset: 'moor_tiles',
                encounters: ['wolf', 'highwayman'],
                exits: {
                    south: 'village'
                }
            },
            forest: {
                name: 'Whispering Woods',
                description: 'A dense forest with mysterious sounds and hidden paths.',
                music: 'forest_theme',
                tileset: 'forest_tiles',
                encounters: ['wolf', 'bandit'],
                exits: {
                    west: 'village',
                    north: 'moorlands'
                }
            },
            farmlands: {
                name: 'Greenfield Farmlands',
                description: 'Rolling hills with crops and farmsteads.',
                music: 'farm_theme',
                tileset: 'farm_tiles',
                encounters: ['farmer', 'dog'],
                exits: {
                    east: 'village'
                }
            },
            mansion: {
                name: 'Harrington Mansion',
                description: 'The imposing residence of Lord Harrington.',
                music: 'mansion_theme',
                tileset: 'mansion_tiles',
                encounters: ['redcoat', 'servant'],
                exits: {
                    south: 'village'
                }
            },
            caves: {
                name: 'Ancient Caves',
                description: 'Dark, twisting caves beneath the moors.',
                music: 'cave_theme',
                tileset: 'cave_tiles',
                encounters: ['bat', 'goblin'],
                exits: {
                    north: 'moorlands'
                }
            }
        };
    }
    
    /**
     * Get current area information
     * @returns {Object} Current area definition
     */
    getCurrentArea() {
        return this.areas[this.currentArea];
    }
    
    /**
     * Get area by name
     * @param {string} areaName - Area name
     * @returns {Object|null} Area definition or null if not found
     */
    getArea(areaName) {
        return this.areas[areaName] || null;
    }
    
    /**
     * Change to a different area
     * @param {string} areaName - Name of area to change to
     * @param {number} spawnX - X spawn position in new area
     * @param {number} spawnY - Y spawn position in new area
     */
    changeArea(areaName, spawnX, spawnY) {
        if (this.areas[areaName]) {
            this.currentArea = areaName;
            
            // Mark area as discovered
            if (!this.discoveredAreas.includes(areaName)) {
                this.discoveredAreas.push(areaName);
            }
            
            console.log(`🌍 Entering ${this.areas[areaName].name}`);
            
            // Return spawn coordinates for player
            return { x: spawnX, y: spawnY };
        }
        
        return null;
    }
    
    /**
     * Check if an area has been discovered
     * @param {string} areaName - Area name to check
     * @returns {boolean} Whether area has been discovered
     */
    isAreaDiscovered(areaName) {
        return this.discoveredAreas.includes(areaName);
    }
    
    /**
     * Get all discovered areas
     * @returns {Array} Array of discovered area names
     */
    getDiscoveredAreas() {
        return this.discoveredAreas;
    }
    
    /**
     * Check if player is near a map exit
     * @param {number} playerX - Player X position
     * @param {number} playerY - Player Y position
     * @param {number} mapWidth - Map width in pixels
     * @param {number} mapHeight - Map height in pixels
     * @returns {string|null} Exit direction or null if not near exit
     */
    checkForExits(playerX, playerY, mapWidth, mapHeight) {
        const area = this.getCurrentArea();
        const exitThreshold = 50; // Distance from edge to trigger exit
        
        // Check all four directions
        if (playerY < exitThreshold && area.exits.north) {
            return { direction: 'north', area: area.exits.north };
        }
        
        if (playerY > mapHeight - exitThreshold && area.exits.south) {
            return { direction: 'south', area: area.exits.south };
        }
        
        if (playerX < exitThreshold && area.exits.west) {
            return { direction: 'west', area: area.exits.west };
        }
        
        if (playerX > mapWidth - exitThreshold && area.exits.east) {
            return { direction: 'east', area: area.exits.east };
        }
        
        return null;
    }
}