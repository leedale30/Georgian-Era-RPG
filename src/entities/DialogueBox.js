/**
 * ============================================
 * DIALOGUE BOX CLASS - Typewriter Text System
 * ============================================
 * 
 * Handles:
 * - DOM-based dialogue overlay
 * - Typewriter text effect
 * - Multi-line dialogue progression
 * - Speaker name display
 * 
 * Uses the DOM for easier CSS styling and pixel-art fonts
 */

import { TYPEWRITER_SPEED } from '../constants.js';

export class DialogueBox {
    /**
     * Create a new DialogueBox
     * @param {AudioManager} audioManager - Audio manager instance for sound effects
     */
    constructor(audioManager = null) {
        // Get DOM elements
        this.container = document.getElementById('dialogue-box');
        this.speakerElement = document.getElementById('speaker-name');
        this.textElement = document.getElementById('dialogue-text');
        this.promptElement = document.getElementById('dialogue-prompt');
        
        // Create character portrait element if it doesn't exist
        this.createPortraitElement();
        
        // State
        this.active = false;
        this.currentLines = [];
        this.currentLineIndex = 0;
        this.currentCharIndex = 0;
        this.isTyping = false;
        this.typewriterInterval = null;

        // Current speaker name
        this.speakerName = '';
        
        // Audio manager for sound effects
        this.audioManager = audioManager;
        
        // TTS support
        this.ttsSupported = 'speechSynthesis' in window;
        this.currentUtterance = null;
    }
    
    /**
     * Create the character portrait element
     */
    createPortraitElement() {
        // Check if portrait element already exists
        if (!document.getElementById('character-portrait')) {
            const portraitContainer = document.createElement('div');
            portraitContainer.id = 'character-portrait-container';
            portraitContainer.style.cssText = `
                position: absolute;
                bottom: 120px;
                left: 50%;
                transform: translateX(-50%);
                width: 128px;
                height: 128px;
                z-index: 1001;
            `;
            
            const portrait = document.createElement('div');
            portrait.id = 'character-portrait';
            portrait.style.cssText = `
                width: 128px;
                height: 128px;
                background: radial-gradient(circle, #3a3a4a 0%, #1a1a2e 100%);
                border: 4px solid #8b7355;
                border-radius: 50%;
                box-shadow: 
                    0 0 0 2px #5a4a3a,
                    inset 0 0 20px rgba(0,0,0,0.5),
                    0 10px 30px rgba(0,0,0,0.7);
                opacity: 0;
                transform: scale(0.5);
                transition: all 0.3s ease-out;
                background-size: cover;
                background-position: center;
            `;
            
            portraitContainer.appendChild(portrait);
            this.container.parentElement.appendChild(portraitContainer);
            
            this.portraitElement = portrait;
        } else {
            this.portraitElement = document.getElementById('character-portrait');
        }
    }
    
    /**
     * Show the dialogue box and start displaying text
     * @param {string} speaker - Name of the speaking character
     * @param {string[]} lines - Array of dialogue lines
     */
    show(speaker, lines) {
        this.active = true;
        this.speakerName = speaker;
        this.currentLines = lines;
        this.currentLineIndex = 0;

        // Update speaker name
        this.speakerElement.textContent = speaker;
        
        // Show character portrait with animation
        this.showPortrait(speaker);

        // Show the dialogue box with fade-in animation
        this.container.style.display = 'block';
        this.container.style.opacity = '0';
        this.container.style.transition = 'opacity 0.3s ease-out';
        setTimeout(() => {
            this.container.style.opacity = '1';
        }, 10);

        // Hide prompt while typing
        this.promptElement.style.visibility = 'hidden';
        
        // Play dialogue start sound
        if (this.audioManager) {
            this.audioManager.playSFX('dialogue_start');
        }

        // Start typing the first line
        this.typeLine(this.currentLines[0]);
    }
    
    /**
     * Show character portrait with animation
     * @param {string} speaker - Speaker name to determine which portrait to show
     */
    showPortrait(speaker) {
        // Set portrait image based on speaker
        const portraitImages = {
            'Redcoat Soldier': 'https://via.placeholder.com/128?text=Redcoat',
            'Street Merchant': 'https://via.placeholder.com/128?text=Merchant',
            'Tavern Keeper': 'https://via.placeholder.com/128?text=Tavern+Keeper',
            'Blacksmith': 'https://via.placeholder.com/128?text=Blacksmith',
            'Village Elder': 'https://via.placeholder.com/128?text=Elder',
            'Masked Thief': 'https://via.placeholder.com/128?text=Thief',
            'Wise Scholar': 'https://via.placeholder.com/128?text=Scholar'
        };
        
        const portraitUrl = portraitImages[speaker] || 'https://via.placeholder.com/128?text=NPC';
        this.portraitElement.style.backgroundImage = `url('${portraitUrl}')`;
        
        // Animate portrait entrance with bounce effect
        this.portraitElement.style.opacity = '0';
        this.portraitElement.style.transform = 'scale(0.5)';
        setTimeout(() => {
            this.portraitElement.style.transition = 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            this.portraitElement.style.opacity = '1';
            this.portraitElement.style.transform = 'scale(1)';
        }, 100);
    }
    
    /**
     * Hide character portrait with animation
     */
    hidePortrait() {
        this.portraitElement.style.transition = 'all 0.3s ease-in';
        this.portraitElement.style.opacity = '0';
        this.portraitElement.style.transform = 'scale(0.5)';
    }
    
    /**
     * Type out a line of text with typewriter effect
     * @param {string} text - The text to type
     */
    typeLine(text) {
        this.isTyping = true;
        this.currentCharIndex = 0;
        this.textElement.textContent = '';

        // Clear any existing interval
        if (this.typewriterInterval) {
            clearInterval(this.typewriterInterval);
        }
        
        // Clear any ongoing TTS
        if (this.currentUtterance) {
            window.speechSynthesis.cancel();
        }
        
        // Create TTS utterance
        if (this.ttsSupported) {
            this.currentUtterance = new SpeechSynthesisUtterance(text);
            this.currentUtterance.lang = 'en-GB';
            this.currentUtterance.rate = 0.8;
        }

        // Type one character at a time
        this.typewriterInterval = setInterval(() => {
            if (this.currentCharIndex < text.length) {
                // Add next character
                this.textElement.textContent += text[this.currentCharIndex];
                this.currentCharIndex++;
                
                // Play typing sound every 3 characters
                if (this.audioManager && this.currentCharIndex % 3 === 0) {
                    this.audioManager.playSFX('typing');
                }
            } else {
                // Done typing this line
                clearInterval(this.typewriterInterval);
                this.typewriterInterval = null;
                this.isTyping = false;
                
                // Start TTS when typing is complete
                if (this.ttsSupported) {
                    window.speechSynthesis.speak(this.currentUtterance);
                }
                
                // Show the "continue" prompt with fade-in
                this.promptElement.style.visibility = 'visible';
                this.promptElement.style.opacity = '0';
                this.promptElement.style.transition = 'opacity 0.5s ease-out';
                setTimeout(() => {
                    this.promptElement.style.opacity = '1';
                }, 10);
                
                // Play dialogue end sound
                if (this.audioManager) {
                    this.audioManager.playSFX('dialogue_end');
                }
            }
        }, TYPEWRITER_SPEED);
    }
    
    /**
     * Skip to end of current line or advance to next
     * Called when player presses Space during dialogue
     */
    advance() {
        // Play advance sound
        if (this.audioManager) {
            this.audioManager.playSFX('dialogue_advance');
        }
        
        if (this.isTyping) {
            // Skip to end of current line
            clearInterval(this.typewriterInterval);
            this.typewriterInterval = null;
            this.textElement.textContent = this.currentLines[this.currentLineIndex];
            this.isTyping = false;
            
            // Show prompt immediately
            this.promptElement.style.visibility = 'visible';
            this.promptElement.style.opacity = '1';
            
            // Speak full line immediately
            if (this.ttsSupported) {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(this.currentLines[this.currentLineIndex]);
                utterance.lang = 'en-GB';
                utterance.rate = 0.8;
                window.speechSynthesis.speak(utterance);
            }
        } else {
            // Move to next line
            this.currentLineIndex++;

            if (this.currentLineIndex < this.currentLines.length) {
                // Type the next line
                this.promptElement.style.visibility = 'hidden';
                this.typeLine(this.currentLines[this.currentLineIndex]);
            } else {
                // All lines finished - hide dialogue
                this.hide();
            }
        }
    }
    
    /**
     * Hide the dialogue box
     */
    hide() {
        // Play dialogue close sound
        if (this.audioManager) {
            this.audioManager.playSFX('dialogue_close');
        }
        
        // Hide portrait with animation
        this.hidePortrait();
        
        // Fade out dialogue box
        this.container.style.transition = 'opacity 0.3s ease-in';
        this.container.style.opacity = '0';
        
        setTimeout(() => {
            this.active = false;
            this.container.style.display = 'none';
            this.container.style.opacity = '1'; // Reset for next time
        }, 300);

        // Clean up
        if (this.typewriterInterval) {
            clearInterval(this.typewriterInterval);
            this.typewriterInterval = null;
        }
        
        // Cancel any ongoing TTS
        if (this.ttsSupported) {
            window.speechSynthesis.cancel();
        }

        this.currentLines = [];
        this.currentLineIndex = 0;
        this.isTyping = false;
    }
    
    /**
     * Check if dialogue is currently active
     * @returns {boolean}
     */
    isActive() {
        return this.active;
    }
}
