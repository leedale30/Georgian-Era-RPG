/**
 * ============================================\n * DAY/NIGHT CYCLE & WEATHER SYSTEM\n * ============================================\n *
 * Handles dynamic time and weather mechanics:
 * - Day/night transitions with visual effects
 * - Weather conditions (rain, fog, sunshine)
 * - Time-based lighting changes
 * - Time progression and events
 */\n
export class DayNightSystem {
    /**
     * Create a new day/night system
     * @param {Phaser.Scene} scene - Scene reference
     * @param {Object} options - System configuration
     */
    constructor(scene, options = {}) {
        this.scene = scene;
        
        // System configuration
        const defaults = {
            dayLength: 60000, // Day duration in milliseconds (60 seconds = fast day/night)
            transitionSpeed: 3000, // Transition duration in milliseconds
            weatherChangeChance: 0.01 // Chance per second for weather change
        };
        
        this.config = { ...defaults, ...options };
        
        // Time tracking
        this.timeOfDay = 0; // 0 = midnight, 0.25 = sunrise, 0.5 = noon, 0.75 = sunset, 1.0 = midnight
        this.isTransitioning = false;
        this.currentWeather = 'sunny';
        
        // Lighting effects
        this.ambientLight = null;
        this.weatherEffect = null;
        
        // Initialize system
        this.initialize();
    }
    
    /**
     * Initialize the day/night system
     */
    initialize() {
        console.log('🌅 Initializing day/night cycle...');
        
        // Create ambient light overlay
        this.createAmbientLight();
        
        // Create weather effect container
        this.weatherEffect = this.scene.add.container(0, 0);
        
        // Start time progression
        this.startTimeProgression();
        
        // Start weather changes
        this.startWeatherChanges();
    }
    
    /**
     * Create ambient light overlay for day/night transitions
     */
    createAmbientLight() {
        const width = this.scene.cameras.main.width;
        const height = this.scene.cameras.main.height;
        
        // Create ambient light overlay
        this.ambientLight = this.scene.add.rectangle(
            width / 2,
            height / 2,
            width,
            height,
            0x000000,
            0.3
        );
        
        this.ambientLight.setDepth(1000);
        this.updateLighting();
    }
    
    /**
     * Start time progression
     */
    startTimeProgression() {
        // Update time every frame
        this.scene.time.addEvent({
            delay: 100,
            callback: this.updateTime,
            callbackScope: this,
            loop: true
        });
    }
    
    /**
     * Update time progression
     */
    updateTime() {
        if (this.isTransitioning) return;
        
        // Calculate time progression based on day length
        const timeIncrement = (100 / this.config.dayLength) * 1000; // Time per 100ms
        this.timeOfDay += timeIncrement;
        
        // Wrap around midnight
        if (this.timeOfDay >= 1.0) {
            this.timeOfDay = 0;
        }
        
        // Update lighting and effects
        this.updateLighting();
    }
    
    /**
     * Update lighting based on time of day
     */
    updateLighting() {
        let alpha = 0.3; // Default darkness
        
        // Calculate darkness based on time of day
        if (this.timeOfDay > 0.2 && this.timeOfDay < 0.7) {
            // Daytime - less darkness
            alpha = Math.sin(this.timeOfDay * Math.PI * 2) * 0.2 + 0.1;
        } else {
            // Nighttime - more darkness
            alpha = Math.sin(this.timeOfDay * Math.PI * 2) * -0.2 + 0.5;
        }
        
        // Apply darkness with smooth transition
        this.ambientLight.setAlpha(alpha);
        
        // Update scene background color slightly based on time
        const bgColors = {
            sunrise: 0xffa500, // Orange
            noon: 0x87ceeb, // Sky blue
            sunset: 0xff4500, // Red-orange
            midnight: 0x191970 // Deep blue
        };
        
        // Determine current time segment
        let currentSegment = 'midnight';
        if (this.timeOfDay > 0.2 && this.timeOfDay < 0.4) {
            currentSegment = 'sunrise';
        } else if (this.timeOfDay >= 0.4 && this.timeOfDay < 0.6) {
            currentSegment = 'noon';
        } else if (this.timeOfDay >= 0.6 && this.timeOfDay < 0.8) {
            currentSegment = 'sunset';
        }
        
        // Set background color with smooth transition
        this.scene.tweens.add({
            targets: this.scene.cameras.main,
            backgroundColor: bgColors[currentSegment],
            duration: 1000,
            ease: 'Sine.easeInOut'
        });
        
        // Update any lanterns or lights in the scene
        this.updateLights();
    }
    
    /**
     * Update lanterns and other light sources
     */
    updateLights() {
        // Find all lanterns and lights in the scene
        this.scene.children.iterate(child => {
            if (child.data && child.data.lightSource) {
                // Adjust light intensity based on time of day
                const intensity = this.timeOfDay > 0.2 && this.timeOfDay < 0.7 ? 0.3 : 1.0;
                child.setAlpha(intensity);
            }
        });
    }
    
    /**
     * Start random weather changes
     */
    startWeatherChanges() {
        // Check for weather changes every second
        this.scene.time.addEvent({
            delay: 1000,
            callback: this.checkWeatherChange,
            callbackScope: this,
            loop: true
        });
    }
    
    /**
     * Check if weather should change
     */
    checkWeatherChange() {
        if (Math.random() < this.config.weatherChangeChance) {
            this.changeWeather();
        }
    }
    
    /**
     * Change weather randomly
     */
    changeWeather() {
        const weathers = ['sunny', 'cloudy', 'rainy', 'foggy'];
        const currentIndex = weathers.indexOf(this.currentWeather);
        
        // Remove current weather from possible choices
        const possibleWeathers = weathers.filter(w => w !== this.currentWeather);
        
        // Select new weather
        const newWeather = possibleWeathers[Phaser.Math.Between(0, possibleWeathers.length - 1)];
        
        this.setWeather(newWeather);
    }
    
    /**
     * Set specific weather condition
     * @param {string} weather - Weather type to set
     */
    setWeather(weather) {
        console.log(`🌦️ Changing weather to: ${weather}`);
        
        // Clear existing weather effects
        this.clearWeatherEffects();
        
        // Update current weather
        this.currentWeather = weather;
        
        // Create new weather effects
        switch (weather) {
            case 'rainy':
                this.createRainEffect();
                break;
            case 'foggy':
                this.createFogEffect();
                break;
            case 'cloudy':
                this.createCloudEffect();
                break;
            default: // sunny
                this.createSunEffect();
                break;
        }
    }
    
    /**
     * Create rain weather effect
     */
    createRainEffect() {
        const width = this.scene.cameras.main.width;
        const height = this.scene.cameras.main.height;
        
        // Create rain particles
        const rainParticles = this.scene.add.particles('rain').createEmitter({
            x: { min: 0, max: width },
            y: -50,
            lifespan: { min: 1500, max: 2000 },
            speedY: { min: 500, max: 800 },
            speedX: { min: -50, max: 50 },
            angle: { min: 200, max: 220 },
            scale: { min: 0.1, max: 0.3 },
            alpha: { min: 0.3, max: 0.7 },
            frequency: 20,
            blendMode: 'ADD'
        });
        
        this.weatherEffect.add(rainParticles);
        
        // Add rain sound if available
        if (this.scene.sound) {
            // Play rain sound here if audio system is available
        }
    }
    
    /**
     * Create fog weather effect
     */
    createFogEffect() {
        const width = this.scene.cameras.main.width;
        const height = this.scene.cameras.main.height;
        
        // Create multiple fog layers for depth
        for (let i = 0; i < 3; i++) {
            const fog = this.scene.add.rectangle(
                width / 2,
                height / 2,
                width,
                height,
                0x808080,
                0.2 + i * 0.1
            );
            
            // Add subtle horizontal movement
            this.scene.tweens.add({
                targets: fog,
                x: { from: -50, to: 50 },
                duration: 10000 + i * 5000,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
            
            this.weatherEffect.add(fog);
        }
    }
    
    /**
     * Create cloudy weather effect
     */
    createCloudEffect() {
        const width = this.scene.cameras.main.width;
        const height = this.scene.cameras.main.height;
        
        // Create floating clouds
        for (let i = 0; i < 5; i++) {
            const cloud = this.scene.add.circle(
                Math.random() * width,
                Math.random() * height * 0.3,
                50 + Math.random() * 50,
                0xffffff,
                0.5
            );
            
            // Animate clouds
            this.scene.tweens.add({
                targets: cloud,
                x: cloud.x + (Math.random() * 200 - 100),
                duration: 20000 + Math.random() * 10000,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
            
            this.weatherEffect.add(cloud);
        }
    }
    
    /**
     * Create sunny weather effect
     */
    createSunEffect() {
        // Sunny weather - minimal effects
        const width = this.scene.cameras.main.width;
        
        // Create subtle sun glow effect
        const sunGlow = this.scene.add.circle(
            width * 0.2,
            50,
            80,
            0xffff00,
            0.2
        );
        
        // Animate sun glow
        this.scene.tweens.add({
            targets: sunGlow,
            alpha: 0.1,
            scale: 1.2,
            duration: 3000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
        
        this.weatherEffect.add(sunGlow);
    }
    
    /**
     * Clear all existing weather effects
     */
    clearWeatherEffects() {
        this.weatherEffect.removeAll(true);
    }
    
    /**
     * Get current time of day as string
     * @returns {string} Time of day description
     */
    getTimeOfDayString() {
        if (this.timeOfDay > 0.15 && this.timeOfDay < 0.35) return 'sunrise';
        if (this.timeOfDay >= 0.35 && this.timeOfDay < 0.65) return 'day';
        if (this.timeOfDay >= 0.65 && this.timeOfDay < 0.85) return 'sunset';
        return 'night';
    }
    
    /**
     * Get current weather as string
     * @returns {string} Current weather description
     */
    getWeatherString() {
        return this.currentWeather;
    }
    
    /**
     * Update the system (called from scene update loop)
     */
    update() {
        // Additional per-frame updates can go here
    }
    
    /**
     * Cleanup the day/night system
     */
    destroy() {
        console.log('🌙 Destroying day/night system...');
        
        // Clear weather effects
        this.clearWeatherEffects();
        
        // Destroy ambient light
        if (this.ambientLight) {
            this.ambientLight.destroy();
        }
        
        // Destroy weather container
        if (this.weatherEffect) {
            this.weatherEffect.destroy();
        }
    }
    
    /**
     * Add a light source to be affected by day/night cycle
     * @param {Phaser.GameObjects.GameObject} lightObject - Light object to add
     */
    addLightSource(lightObject) {
        lightObject.setData('lightSource', true);
        this.updateLights(); // Update immediately
    }
}