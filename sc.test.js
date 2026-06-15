import { expect, it } from 'vitest'
import { add } from './sc.js'
import { add2 } from './sc.js'

//1
it('returns 0 for empty string', () => {
  expect(add("")).toBe(0)
})

//2
it('returns 2 for 2', () => {
  expect(add2(2)).toBe(2)
})

it('returns 10 for 10', () => {
  expect(add2(10)).toBe(10)
})

//3
