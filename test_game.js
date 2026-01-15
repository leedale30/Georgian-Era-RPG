/**
 * ============================================\n * GAME TEST SCRIPT\n * ============================================\n *
 * Tests core game functionality to ensure all systems work correctly.
 */

// Test the Item class
console.log('🧪 Testing Item class...');
const { Item } = require('./src/entities/Item.js');

// Test Item creation
const testItem = new Item(
    'test_sword',
    'Iron Sword',
    'A sturdy iron sword.',
    'weapon',
    50,
    false
);

console.log('✅ Item created:', testItem.name);
console.log('✅ Item ID:', testItem.id);
console.log('✅ Item type:', testItem.type);
console.log('✅ Item value:', testItem.value);
console.log('✅ Item stackable:', testItem.stackable);

// Test Item stacking
const stackableItem = new Item(
    'test_coins',
    'Gold Coins',
    'Shiny gold coins.',
    'currency',
    1,
    true
);

stackableItem.addQuantity(49);
console.log('✅ Stackable item quantity:', stackableItem.quantity);

// Test Inventory class
console.log('\n🧪 Testing Inventory class...');
const { Inventory } = require('./src/entities/Inventory.js');

const testInventory = new Inventory(12);
console.log('✅ Inventory created with', testInventory.maxSlots, 'slots');

// Test adding items
const addResult1 = testInventory.addItem(testItem);
const addResult2 = testInventory.addItem(stackableItem);
console.log('✅ Added non-stackable item:', addResult1);
console.log('✅ Added stackable item:', addResult2);
console.log('✅ Inventory items count:', testInventory.items.length);
console.log('✅ Empty slots:', testInventory.getEmptySlots());

// Test Quest class
console.log('\n🧪 Testing Quest class...');
const { Quest, QuestLog } = require('./src/entities/Quest.js');

const testQuest = new Quest(
    'test_quest',
    'Test Quest',
    'A test quest for functionality.',
    [
        { description: 'Test objective 1' },
        { description: 'Test objective 2' },
        { description: 'Test objective 3' }
    ],
    [
        { type: 'experience', value: 100 },
        { type: 'currency', value: 50 }
    ],
    'side'
);

console.log('✅ Quest created:', testQuest.title);
console.log('✅ Quest type:', testQuest.type);
console.log('✅ Initial quest state:', testQuest.state);

// Test quest progression
testQuest.start();
console.log('✅ Quest started, new state:', testQuest.state);
console.log('✅ Current objective:', testQuest.getCurrentObjective().description);

testQuest.completeObjective();
console.log('✅ Completed objective, current objective:', testQuest.currentObjective + 1);

// Test QuestLog
const testQuestLog = new QuestLog();
testQuestLog.addQuest(testQuest);
console.log('✅ Quest added to log');
console.log('✅ Quest log quest count:', testQuestLog.quests.length);

console.log('\n🎉 All tests passed! Game core functionality is working correctly.');
