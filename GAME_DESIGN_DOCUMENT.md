# RPG Game Design Document

## Title Suggestions
1. **"Moorlands & Machinations"** - Evokes the misty moors setting and political intrigue
2. **"The Crown's Shadow"** - References royal authority and hidden dangers
3. **"Iron, Steam & Highwaymen"** - Highlights industrial themes and classic 18th-century elements

## Task 1: Narrative Design

### The Hook
Your character, a humble blacksmith's apprentice in the village of Bramblewood, returns home one evening to find your mentor murdered and the forge ransacked. Clutched in his hand is a half-burned letter bearing the seal of Lord Harrington, the corrupt Magistrate of Blackmoor County, and a cryptic reference to "the Engine" - a mysterious invention said to harness supernatural power.

### The Antagonist
**Lord Edmund Harrington** - A ruthless Magistrate with ties to both the aristocracy and a secretive occult society. He seeks to complete "The Engine" - a steam-powered device that would allow him to control the minds of the populace. His menacing presence casts a shadow over the entire county, and he'll stop at nothing to eliminate anyone who threatens his plans.

### Key Locations

1. **Bramblewood Village**
   - Vibe: Cozy, rustic village nestled at the edge of the moors
   - Pixel Art Style: Warm earth tones, thatched roofs, cobblestone streets, smoke rising from chimneys
   - Key Features: Blacksmith's forge, village tavern, small church, cottages with blooming gardens

2. **Blackmoor Moors**
   - Vibe: Haunting, atmospheric landscape shrouded in mist
   - Pixel Art Style: Cool blues and grays, gnarled trees, standing stones, boggy terrain, distant ruins
   - Key Features: Abandoned coaching inn, ancient stone circle, hidden cave system, haunted manor

3. **Ironspire City**
   - Vibe: Bustling industrial hub on the cusp of the steam age
   - Pixel Art Style: Dark grays and blacks, tall brick buildings, billowing smokestacks, crowded streets, river with barges
   - Key Features: Magistrate's mansion, industrial warehouses, market district, secret underground tunnels

### The Ending
After uncovering Lord Harrington's plans and gathering allies, you confront him in his hidden laboratory beneath Ironspire City. A climactic battle ensues, where you must disable The Engine before it reaches full power. In the end, you destroy the device, but Harrington escapes into the night, vowing revenge. The county is saved, but the threat of his return lingers, setting the stage for a potential sequel.

## Task 2: Mechanics & Game Loop

### Core Gameplay Loop
1. **Explore**: Traverse the three main locations, discovering secrets, collecting clues, and interacting with NPCs
2. **Gather**: Collect resources, items, and information to solve puzzles and advance quests
3. **Interact**: Engage in dialogue with NPCs, make choices that affect your reputation, and build alliances
4. **Quest**: Complete main story quests and side quests to progress the narrative
5. **Upgrade**: Improve your character's skills and equipment through crafting and trading

### Combat-Heavy vs Narrative-Heavy
The game leans towards **narrative-heavy** gameplay with emphasis on dialogue, exploration, and puzzle-solving. Combat is present but optional in many cases, allowing players to choose stealth or diplomacy over violence.

### Unique Mechanic: "Reputation System"
A dual reputation system that tracks your standing with two factions:
- **Aristocracy**: Gain favor by aiding wealthy merchants, completing tasks for nobles, and upholding the law
- **Commoners**: Gain favor by helping villagers, exposing corruption, and supporting the downtrodden

Your reputation affects:
- Dialogue options with NPCs
- Quest availability
- Prices at shops (lower for high reputation with relevant faction)
- Character interactions (some NPCs will only trust you if you have high reputation with their faction)
- Ending variations (different outcomes based on final reputation balance)

## Task 3: Asset List (Nanobanana Light)

| Asset Type | Description | Dimensions |
|------------|-------------|------------|
| Sprite | 16-bit pixel art sprite sheet of an 18th-century British blacksmith's apprentice, tricorn hat, leather apron, boots, walking animation, 4 directions, neutral background | 128x192px (4 frames per direction, 32x48px per frame) |
| Tile | 16-bit pixel art seamless tile texture, rustic cobblestone village street, worn edges, moss patches | 32x32px |
| Tile | 16-bit pixel art seamless tile texture, misty moorland grass, gnarled roots, low visibility | 32x32px |
| Tile | 16-bit pixel art seamless tile texture, industrial brick wall, soot stains, iron reinforcements | 32x32px |
| Sprite | 16-bit pixel art sprite of a corrupt Magistrate, powdered wig, velvet coat, stern expression, standing pose | 32x48px |
| Sprite | 16-bit pixel art sprite of a village tavern keeper, apron, friendly expression, holding tankard | 32x48px |
| UI | 16-bit pixel art dialogue box, parchment background, quill pen writing animation, "Press Space" prompt | 700x150px |
| Sprite | 16-bit pixel art sprite of a highwayman, mask, cloak, holding pistol, mounted on horse | 48x64px |
| Tile | 16-bit pixel art seamless tile texture, thatched roof, straw texture, wooden beams | 32x32px |
| Sprite | 16-bit pixel art sprite of a steam-powered mechanical device, brass fittings, rotating gears, steam vents | 64x64px |

## Task 4: Development Roadmap

### Milestone 1: Core Foundation (2-3 weeks)
- Set up Phaser 3 project structure
- Implement basic player movement and collision
- Create tilemap system for level design
- Develop sprite animation system
- Build basic UI framework

### Milestone 2: World Creation (3-4 weeks)
- Design and implement Bramblewood Village map
- Create Blackmoor Moors and Ironspire City maps
- Implement NPC dialogue system with basic branching
- Add environmental details and interactable objects
- Develop reputation system framework

### Milestone 3: Story & Quests (4-5 weeks)
- Write and implement main story quests
- Create side quests for each location
- Develop NPC character arcs
- Implement dialogue branching based on reputation
- Add quest tracking system

### Milestone 4: Polish & Mechanics (3-4 weeks)
- Implement crafting and trading systems
- Add optional combat mechanics
- Develop inventory management
- Add sound effects and background music
- Implement save/load functionality

### Milestone 5: Playable Demo & Finalization (2-3 weeks)
- Create polished demo covering first 25% of the game
- Conduct playtesting and iterate on feedback
- Optimize performance
- Add final visual and audio polish
- Prepare marketing materials and release build
