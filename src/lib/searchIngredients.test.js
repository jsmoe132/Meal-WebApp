import { test } from 'node:test'
import assert from 'node:assert/strict'
import { searchIngredients } from './searchIngredients.js'

const names = ['Tomatoes', 'Tomato Puree', 'Chicken', 'Cherry Tomatoes']

test('partial, case-insensitive matches', () => {
  assert.deepEqual(searchIngredients(names, 'TOM'), ['Tomatoes', 'Tomato Puree', 'Cherry Tomatoes'])
})

test('empty search shows nothing', () => {
  assert.deepEqual(searchIngredients(names, '   '), [])
})

test('respects the limit', () => {
  assert.equal(searchIngredients(names, 'to', 2).length, 2)
})
