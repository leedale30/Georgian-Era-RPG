/**
 * ============================================\n * AUDIO MANAGER - Sound & Music Controller\n * ============================================\n *\n * Handles all audio operations in the game:\n * - Background music playback\n * - Sound effects management\n * - Volume control\n */

export class AudioManager {
    constructor(scene) {
        this.scene = scene;
        this.sounds = {};
        this.music = null;
        
        // Volume settings (0-1)
        this.musicVolume = 0.5;
        this.sfxVolume = 0.7;
        
        // Initialize with default audio assets
        this.initializeAudio();
    }
    
    /**
     * Initialize and preload audio assets
     */
    initializeAudio() {
        // Preload audio assets here when available
        // For now, we'll use a lightweight approach that can handle missing files
    }
    
    /**
     * Play background music
     * @param {string} key - Music file key
     * @param {boolean} loop - Whether to loop the music
     */
    playMusic(key, loop = true) {
        // Check if music is already playing
        if (this.music && this.music.isPlaying) {
            this.music.stop();
        }
        
        try {
            this.music = this.scene.sound.add(key, {
                volume: this.musicVolume,
                loop: loop
            });
            this.music.play();
        } catch (error) {
            console.warn(`⚠️ Music file not found: ${key}`);
        }
    }
    
    /**
     * Play a sound effect
     * @param {string} key - Sound effect file key
     */
    playSFX(key) {
        try {
            if (!this.sounds[key]) {
                this.sounds[key] = this.scene.sound.add(key, {
                    volume: this.sfxVolume
                });
            }
            
            this.sounds[key].play();
        } catch (error) {
            console.warn(`⚠️ SFX file not found: ${key}`);
        }
    }
    
    /**
     * Stop all audio
     */
    stopAll() {
        if (this.music) {
            this.music.stop();
        }
        
        Object.values(this.sounds).forEach(sound => {
            if (sound.isPlaying) {
                sound.stop();
            }
        });
    }
    
    /**
     * Set music volume
     * @param {number} volume - Volume level (0-1)
     */
    setMusicVolume(volume) {
        this.musicVolume = Phaser.Math.Clamp(volume, 0, 1);
        if (this.music) {
            this.music.volume = this.musicVolume;
        }
    }
    
    /**
     * Set sound effects volume
     * @param {number} volume - Volume level (0-1)
     */
    setSFXVolume(volume) {
        this.sfxVolume = Phaser.Math.Clamp(volume, 0, 1);
        Object.values(this.sounds).forEach(sound => {
            sound.volume = this.sfxVolume;
        });
    }
    
    /**
     * Mute/unmute all audio
     * @param {boolean} muted - Whether to mute audio
     */
    setMuted(muted) {
        this.scene.sound.mute = muted;
    }
}