// Run with: npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { rankRecipes } from './rankRecipes.js'

test('recipes that use more kitchen ingredients come first', () => {
  const result = rankRecipes({
    Chicken: [{ id: '1', name: 'Curry' }],
    Garlic: [
      { id: '1', name: 'Curry' },
      { id: '2', name: 'Garlic Bread' },
    ],
  })
  assert.deepEqual(result.map((r) => r.name), ['Curry', 'Garlic Bread'])
  assert.deepEqual(result[0].matched, ['Chicken', 'Garlic'])
})

test('each recipe appears only once', () => {
  const result = rankRecipes({
    Egg: [{ id: '5', name: 'Omelette' }],
    Milk: [{ id: '5', name: 'Omelette' }],
  })
  assert.equal(result.length, 1)
})

test('empty kitchen gives no recipes', () => {
  assert.deepEqual(rankRecipes({}), [])
})
