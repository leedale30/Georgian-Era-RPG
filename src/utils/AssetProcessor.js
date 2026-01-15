/**
 * ============================================
 * ASSET PROCESSOR UTILITY
 * ============================================
 * 
 * Handles cleaning up AI-generated assets:
 * 1. Removing white backgrounds
 * 2. Slicing sprite sheets
 */

export const AssetProcessor = {
    /**
     * Remove white background from an image and create a transparent texture
     * @param {Phaser.Scene} scene - Current scene
     * @param {string} sourceKey - Loaded raw image key
     * @param {string} targetKey - New texture key
     */
    removeWhiteBackground(scene, sourceKey, targetKey) {
        const source = scene.textures.get(sourceKey).getSourceImage();
        const canvas = scene.textures.createCanvas(targetKey, source.width, source.height);
        const ctx = canvas.getContext();

        ctx.drawImage(source, 0, 0);

        const imageData = ctx.getImageData(0, 0, source.width, source.height);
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
        canvas.refresh();

        console.log(`✨ Processed ${sourceKey} -> ${targetKey} (Background removed)`);
    }
};
