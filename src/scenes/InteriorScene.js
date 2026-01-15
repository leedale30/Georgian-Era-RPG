/**
 * ============================================
 * INTERIOR SCENE - Building Interior System
 * ============================================
 *
 * Handles interior scenes for buildings:
 * - Tavern interior
 * - Shop interior
 * - Residence interior
 * - Laboratory interior
 */

export class InteriorScene extends Phaser.Scene {
    /**
     * Create a new interior scene
     * @param {string} key - Scene key (tavern, shop, residence, laboratory)
     */
    constructor(key) {
        super({ key: key });
        this.buildingType = key;
        this.previousScene = null;
        this.playerX = 0;
        this.playerY = 0;
    }

    /**
     * Initialize scene with data from previous scene
     * @param {Object} data - Scene transition data
     */
    init(data) {
        this.previousScene = data.previousScene || 'GameScene';
        this.playerX = data.playerX || 100;
        this.playerY = data.playerY || 100;
    }

    create() {
        console.log(`🏠 Entering ${this.buildingType} interior...`);

        // Set background color
        this.cameras.main.setBackgroundColor('#1a1a2e');

        // Create interior based on building type
        this.createInterior();

        // Create player
        this.createPlayer();

        // Create interior NPCs
        this.createNPCs();

        // Create exit point
        this.createExit();

        // Setup input
        this.setupInput();

        // Create UI elements
        this.createUI();
    }

    /**
     * Create interior layout based on building type
     */
    createInterior() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Common floor for all interiors
        this.add.rectangle(width / 2, height / 2, width, height, 0x5a4a3a);

        // Create walls
        this.walls = this.physics.add.staticGroup();

        // Add walls around the perimeter
        this.createWalls();

        // Add building-specific furniture
        switch (this.buildingType) {
            case 'tavern':
                this.createTavernFurniture();
                break;
            case 'shop':
                this.createShopFurniture();
                break;
            case 'residence':
                this.createResidenceFurniture();
                break;
            case 'laboratory':
                this.createLaboratoryFurniture();
                break;
        }
    }

    /**
     * Create walls around the interior
     */
    createWalls() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        const wallThickness = 20;

        // Top wall
        const topWall = this.add.rectangle(width / 2, wallThickness / 2, width, wallThickness, 0x3a2a1a);
        this.physics.add.existing(topWall, true);
        this.walls.add(topWall);

        // Bottom wall
        const bottomWall = this.add.rectangle(width / 2, height - wallThickness / 2, width, wallThickness, 0x3a2a1a);
        this.physics.add.existing(bottomWall, true);
        this.walls.add(bottomWall);

        // Left wall
        const leftWall = this.add.rectangle(wallThickness / 2, height / 2, wallThickness, height, 0x3a2a1a);
        this.physics.add.existing(leftWall, true);
        this.walls.add(leftWall);

        // Right wall
        const rightWall = this.add.rectangle(width - wallThickness / 2, height / 2, wallThickness, height, 0x3a2a1a);
        this.physics.add.existing(rightWall, true);
        this.walls.add(rightWall);
    }

    /**
     * Create tavern-specific furniture
     */
    createTavernFurniture() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Bar counter
        this.add.rectangle(width * 0.75, height * 0.6, width * 0.4, 40, 0x4a3a2a);

        // Tables and chairs
        for (let i = 0; i < 4; i++) {
            const x = 100 + (i % 2) * 200;
            const y = 100 + Math.floor(i / 2) * 150;

            // Table
            this.add.rectangle(x, y, 80, 80, 0x4a3a2a);

            // Chairs
            for (let j = 0; j < 4; j++) {
                const chairX = x + Math.cos(j * Math.PI / 2) * 50;
                const chairY = y + Math.sin(j * Math.PI / 2) * 50;
                this.add.rectangle(chairX, chairY, 30, 30, 0x3a2a1a);
            }
        }

        // Tavern sign
        this.add.text(
            width / 2,
            height * 0.1,
            'THE CROWN TAVERN',
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '16px',
                color: '#f4e4bc'
            }
        ).setOrigin(0.5);
    }

    /**
     * Create shop-specific furniture
     */
    createShopFurniture() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Shop counter
        this.add.rectangle(width * 0.75, height * 0.5, width * 0.3, 40, 0x4a3a2a);

        // Display shelves
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 5; j++) {
                const x = 50 + j * 100;
                const y = 100 + i * 120;
                this.add.rectangle(x, y, 80, 20, 0x3a2a1a);
                this.add.rectangle(x, y, 70, 15, 0x4a3a2a).setScale(0.8);
            }
        }

        // Shop sign
        this.add.text(
            width / 2,
            height * 0.1,
            'FINE GOODS SHOP',
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '16px',
                color: '#f4e4bc'
            }
        ).setOrigin(0.5);
    }

    /**
     * Create residence-specific furniture
     */
    createResidenceFurniture() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Bed
        this.add.rectangle(width * 0.2, height * 0.5, 120, 200, 0x6a5a4a);

        // Desk
        this.add.rectangle(width * 0.6, height * 0.4, 100, 60, 0x4a3a2a);
        this.add.rectangle(width * 0.6, height * 0.6, 60, 120, 0x3a2a1a);

        // Bookshelf
        this.add.rectangle(width * 0.8, height * 0.5, 80, 200, 0x3a2a1a);
        for (let i = 0; i < 5; i++) {
            this.add.rectangle(width * 0.8, height * 0.3 + i * 40, 70, 30, 0x4a3a2a).setScale(0.8);
        }
    }

    /**
     * Create laboratory-specific furniture
     */
    createLaboratoryFurniture() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Laboratory table with equipment
        this.add.rectangle(width * 0.5, height * 0.5, 200, 100, 0x4a4a4a);

        // Flasks and beakers
        for (let i = 0; i < 6; i++) {
            const x = width * 0.4 + i * 50;
            const y = height * 0.5;
            this.add.circle(x, y, 15, 0x2a5a8a, 0.7);
        }

        // The Engine (centerpiece)
        this.engine = this.add.rectangle(width * 0.5, height * 0.3, 150, 150, 0x6a6a6a);
        this.add.circle(width * 0.5, height * 0.3, 50, 0xff4444, 0.5);

        // Animate engine glow
        this.tweens.add({
            targets: this.engine,
            alpha: 0.8,
            scale: 1.1,
            duration: 2000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    /**
     * Create player in interior scene
     */
    createPlayer() {
        // Create temporary player sprite (replace with actual player later)
        this.player = this.physics.add.sprite(this.playerX, this.playerY, 'player_sheet', 0);
        this.player.setScale(0.8);
        this.player.body.setSize(24, 16);
        this.player.body.setOffset(4, 32);

        // Add collision with walls
        this.physics.add.collider(this.player, this.walls);
    }

    /**
     * Create NPCs specific to this interior
     */
    createNPCs() {
        // Add interior-specific NPCs based on building type
        switch (this.buildingType) {
            case 'tavern':
                this.createTavernNPCs();
                break;
            case 'shop':
                this.createShopNPCs();
                break;
            case 'residence':
                this.createResidenceNPCs();
                break;
            case 'laboratory':
                this.createLaboratoryNPCs();
                break;
        }
    }

    /**
     * Create tavern-specific NPCs
     */
    createTavernNPCs() {
        // Barkeeper behind the bar
        const barkeeper = this.physics.add.sprite(500, 200, 'merchant_sheet', 0);
        barkeeper.setScale(0.8);
        barkeeper.body.setImmovable(true);

        // Patrons at tables
        const patron1 = this.physics.add.sprite(100, 100, 'redcoat_sheet', 0);
        patron1.setScale(0.8);
        patron1.body.setImmovable(true);

        const patron2 = this.physics.add.sprite(300, 250, 'redcoat_sheet', 0);
        patron2.setScale(0.8);
        patron2.body.setImmovable(true);
    }

    /**
     * Create shop-specific NPCs
     */
    createShopNPCs() {
        // Shopkeeper behind the counter
        const shopkeeper = this.physics.add.sprite(500, 250, 'merchant_sheet', 0);
        shopkeeper.setScale(0.8);
        shopkeeper.body.setImmovable(true);
    }

    /**
     * Create residence-specific NPCs
     */
    createResidenceNPCs() {
        // Residence owner
        const owner = this.physics.add.sprite(200, 300, 'villager_sheet', 0);
        owner.setScale(0.8);
        owner.body.setImmovable(true);
    }

    /**
     * Create laboratory-specific NPCs
     */
    createLaboratoryNPCs() {
        // Lord Harrington
        const harrington = this.physics.add.sprite(400, 200, 'scholar_sheet', 0);
        harrington.setScale(0.8);
        harrington.body.setImmovable(true);
    }

    /**
     * Create exit point to return to exterior
     */
    createExit() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Exit door
        this.exit = this.add.rectangle(width * 0.1, height * 0.5, 60, 120, 0x3a2a1a);
        this.physics.add.existing(this.exit, true);

        // Exit text
        this.add.text(
            width * 0.1,
            height * 0.4,
            'EXIT',
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '12px',
                color: '#f4e4bc'
            }
        ).setOrigin(0.5);

        // Add collision detection for exit
        this.physics.add.overlap(this.player, this.exit, this.onExit, null, this);
    }

    /**
     * Handle exit from interior scene
     */
    onExit() {
        console.log('🚪 Exiting interior scene...');
        this.scene.start(this.previousScene, {
            playerX: this.playerX,
            playerY: this.playerY
        });
    }

    /**
     * Setup input controls
     */
    setupInput() {
        // Arrow keys
        this.cursors = this.input.keyboard.createCursorKeys();

        // WASD keys
        this.wasd = {
            up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
            down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
            left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
            right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D)
        };

        // Space key
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    }

    /**
     * Create UI elements for interior scenes
     */
    createUI() {
        // Simple interior UI
        this.add.text(
            20,
            20,
            `${this.buildingType.toUpperCase()} INTERIOR`,
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '12px',
                color: '#f4e4bc'
            }
        );

        this.add.text(
            20,
            50,
            'Press SPACE to interact',
            {
                fontFamily: '"Press Start 2P", cursive',
                fontSize: '10px',
                color: '#a0906a'
            }
        );
    }

    /**
     * Update method for interior scene
     */
    update() {
        // Handle player movement
        this.handlePlayerMovement();
    }

    /**
     * Handle player movement
     */
    handlePlayerMovement() {
        const moveUp = this.cursors.up.isDown || this.wasd.up.isDown;
        const moveDown = this.cursors.down.isDown || this.wasd.down.isDown;
        const moveLeft = this.cursors.left.isDown || this.wasd.left.isDown;
        const moveRight = this.cursors.right.isDown || this.wasd.right.isDown;

        let velocityX = 0;
        let velocityY = 0;

        if (moveUp) velocityY = -150;
        if (moveDown) velocityY = 150;
        if (moveLeft) velocityX = -150;
        if (moveRight) velocityX = 150;

        // Normalize diagonal movement
        if (velocityX !== 0 && velocityY !== 0) {
            const normalizer = Math.SQRT1_2;
            velocityX *= normalizer;
            velocityY *= normalizer;
        }

        this.player.setVelocity(velocityX, velocityY);
    }
}