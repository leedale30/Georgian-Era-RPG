/**
 * ============================================\n * AI ASSET MANAGER - AI-Generated Asset System\n * ============================================\n *
 * Handles AI-generated assets:
 * - Dynamic asset loading and processing
 * - Sprite optimization
 * - Asset caching
 * - Fallback system for missing assets
 */\n
export class AIAssetManager {
    /**
     * Create a new AI asset manager
     * @param {Phaser.Scene} scene - Scene reference for asset loading
     */
    constructor(scene) {
        this.scene = scene;
        this.processedAssets = new Map();
        this.assetQueue = [];
        this.isProcessing = false;
    }
    
    /**
     * Process an AI-generated sprite
     * @param {string} key - Asset key
     * @param {string} url - Asset URL or file path
     * @param {Object} options - Processing options
     */
    processSprite(key, url, options = {}) {
        const defaults = {
            frameWidth: 32,
            frameHeight: 48,
            removeBackground: true,
            scale: 1.0
        };
        
        const config = { ...defaults, ...options };
        
        // Add to processing queue
        this.assetQueue.push({ key, url, config, type: 'sprite' });
        
        // Start processing if not already running
        if (!this.isProcessing) {
            this.processNextAsset();
        }
    }
    
    /**
     * Process an AI-generated tile
     * @param {string} key - Asset key
     * @param {string} url - Asset URL or file path
     * @param {Object} options - Processing options
     */
    processTile(key, url, options = {}) {
        const defaults = {
            tileSize: 32,
            seamless: true,
            removeBackground: false
        };
        
        const config = { ...defaults, ...options };
        
        // Add to processing queue
        this.assetQueue.push({ key, url, config, type: 'tile' });
        
        // Start processing if not already running
        if (!this.isProcessing) {
            this.processNextAsset();
        }
    }
    
    /**
     * Process the next asset in the queue
     */
    processNextAsset() {
        if (this.assetQueue.length === 0) {
            this.isProcessing = false;
            return;
        }
        
        this.isProcessing = true;
        const asset = this.assetQueue.shift();
        
        console.log(`🎨 Processing ${asset.type} asset: ${asset.key}`);
        
        // Load the raw asset
        this.scene.load.image(`${asset.key}_raw`, asset.url);
        
        // Process after loading
        this.scene.load.once('complete', () => {
            this.processLoadedAsset(asset);
        });
        
        // Start loading
        this.scene.load.start();
    }
    
    /**
     * Process a loaded asset
     * @param {Object} asset - Asset data
     */
    processLoadedAsset(asset) {
        try {
            // Common processing steps
            const source = this.scene.textures.get(`${asset.key}_raw`).getSourceImage();
            
            // Create processed texture
            const canvas = this.scene.textures.createCanvas(asset.key, source.width, source.height);
            const ctx = canvas.getContext();
            
            // Draw source image
            ctx.drawImage(source, 0, 0);
            
            // Remove background if requested
            if (asset.config.removeBackground) {
                this.removeBackground(ctx, source.width, source.height);
            }
            
            // Additional processing based on asset type
            if (asset.type === 'sprite') {
                this.processSpriteSheet(canvas, asset.key, asset.config);
            } else if (asset.type === 'tile') {
                this.processTileTexture(canvas, asset.key, asset.config);
            }
            
            // Refresh canvas and cache processed asset
            canvas.refresh();
            this.processedAssets.set(asset.key, asset);
            
            console.log(`✅ Processed asset: ${asset.key}`);
        } catch (error) {
            console.error(`❌ Failed to process asset ${asset.key}:`, error);
            // Create fallback asset
            this.createFallbackAsset(asset);
        }
        
        // Process next asset
        this.processNextAsset();
    }
    
    /**
     * Remove white background from image
     * @param {CanvasRenderingContext2D} ctx - Canvas context
     * @param {number} width - Image width
     * @param {number} height - Image height
     */
    removeBackground(ctx, width, height) {
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        
        // Loop through pixels and make white transparent
        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            
            // If pixel is near white (AI generation often has off-whites)
            if (r > 240 && g > 240 && b > 240) {
                data[i + 3] = 0; // Set alpha to 0
            }
        }
        
        ctx.putImageData(imageData, 0, 0);
    }
    
    /**
     * Process sprite sheet from canvas
     * @param {Phaser.Textures.CanvasTexture} canvas - Source canvas
     * @param {string} key - Asset key
     * @param {Object} config - Sprite sheet configuration
     */
    processSpriteSheet(canvas, key, config) {
        const { frameWidth, frameHeight } = config;
        
        // Create sprite sheet from processed canvas
        this.scene.textures.addSpriteSheet(
            `${key}_sheet`,
            canvas.getSourceImage(),
            {
                frameWidth: frameWidth,
                frameHeight: frameHeight
            }
        );
    }
    
    /**
     * Process tile texture for seamless tiling
     * @param {Phaser.Textures.CanvasTexture} canvas - Source canvas
     * @param {string} key - Asset key
     * @param {Object} config - Tile configuration
     */
    processTileTexture(canvas, key, config) {
        // For seamless tiles, we could add edge processing here
        // This is a placeholder for more advanced tile processing
        console.log(`🔲 Processed tile texture: ${key}`);
    }
    
    /**
     * Create a fallback asset if AI asset processing fails
     * @param {Object} asset - Asset data
     */
    createFallbackAsset(asset) {
        console.log(`⚠️ Creating fallback asset for: ${asset.key}`);
        
        if (asset.type === 'sprite') {
            // Create a simple colored rectangle as fallback sprite
            const canvas = this.scene.textures.createCanvas(asset.key, asset.config.frameWidth, asset.config.frameHeight);
            const ctx = canvas.getContext();
            
            // Draw colored rectangle
            ctx.fillStyle = '#8b4513';
            ctx.fillRect(0, 0, asset.config.frameWidth, asset.config.frameHeight);
            
            // Add simple face features
            ctx.fillStyle = '#000';
            ctx.fillRect(8, 12, 4, 4);
            ctx.fillRect(20, 12, 4, 4);
            ctx.fillRect(12, 20, 8, 4);
            
            canvas.refresh();
        } else if (asset.type === 'tile') {
            // Create a simple colored tile as fallback
            const canvas = this.scene.textures.createCanvas(asset.key, asset.config.tileSize, asset.config.tileSize);
            const ctx = canvas.getContext();
            
            // Draw colored tile
            ctx.fillStyle = '#4a4a5a';
            ctx.fillRect(0, 0, asset.config.tileSize, asset.config.tileSize);
            
            // Add simple pattern
            ctx.fillStyle = '#3a3a4a';
            for (let x = 0; x < asset.config.tileSize; x += 8) {
                for (let y = 0; y < asset.config.tileSize; y += 8) {
                    ctx.fillRect(x, y, 4, 4);
                }
            }
            
            canvas.refresh();
        }
        
        this.processedAssets.set(asset.key, asset);
    }
    
    /**
     * Get a processed asset by key
     * @param {string} key - Asset key
     * @returns {Object|null} Processed asset or null if not found
     */
    getProcessedAsset(key) {
        return this.processedAssets.get(key) || null;
    }
    
    /**
     * Check if an asset has been processed
     * @param {string} key - Asset key
     * @returns {boolean} Whether asset has been processed
     */
    hasProcessedAsset(key) {
        return this.processedAssets.has(key);
    }
    
    /**
     * Clear all processed assets
     */
    clearAssets() {
        this.processedAssets.clear();
        this.assetQueue = [];
        this.isProcessing = false;
    }
    
    /**
     * Generate prompts for AI asset generation
     * @param {string} assetType - Type of asset to generate
     * @param {Object} attributes - Asset attributes
     * @returns {string} Generated prompt for AI asset generation
     */
    generateAIPrompt(assetType, attributes = {}) {
        const promptTemplates = {
            sprite: "16-bit pixel art sprite of a {character_type} in 18th-century British attire, {details}, {pose}, 4 directions, neutral background, {dimensions} pixels per frame",
            tile: "16-bit pixel art seamless tile texture of {tile_type}, {details}, Georgian era, {dimensions} pixels, seamless pattern"
        };
        
        const defaults = {
            character_type: "gentleman",
            details: "tricorn hat, frock coat, boots",
            pose: "standing pose",
            tile_type: "cobblestone street",
            dimensions: "32x32"
        };
        
        const config = { ...defaults, ...attributes };
        
        let prompt = promptTemplates[assetType] || promptTemplates.sprite;
        
        // Replace placeholders in prompt
        for (const [key, value] of Object.entries(config)) {
            prompt = prompt.replace(`{${key}}`, value);
        }
        
        return prompt;
    }
}