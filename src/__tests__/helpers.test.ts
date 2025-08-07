import { describe, it, expect } from 'vitest'
import { getColor, getFontSize } from '../utils/helpers'

describe('helpers:getColor', () => {
  it('returns text-green-600 for sentiment > 60', () => {
    expect(getColor(61)).toBe('text-green-600')
    expect(getColor(100)).toBe('text-green-600')
    expect(getColor(75)).toBe('text-green-600')
  })

  it('returns text-red-600 for sentiment < 40', () => {
    expect(getColor(39)).toBe('text-red-600')
    expect(getColor(0)).toBe('text-red-600')
    expect(getColor(-10)).toBe('text-red-600')
  })

  it('returns text-gray-500 for 40 ≤ sentiment ≤ 60', () => {
    expect(getColor(40)).toBe('text-gray-500')
    expect(getColor(50)).toBe('text-gray-500')
    expect(getColor(60)).toBe('text-gray-500')
  })
})

describe('helpers:getFontSize', () => {
  it('returns text-4xl for popularity > 150', () => {
    expect(getFontSize(151)).toBe('text-4xl')
    expect(getFontSize(500)).toBe('text-4xl')
  })

  it('returns text-3xl for 100 < popularity ≤ 150', () => {
    expect(getFontSize(101)).toBe('text-3xl')
    expect(getFontSize(150)).toBe('text-3xl')
  })

  it('returns text-2xl for 80 < popularity ≤ 100', () => {
    expect(getFontSize(81)).toBe('text-2xl')
    expect(getFontSize(100)).toBe('text-2xl')
  })

  it('returns text-xl for 50 < popularity ≤ 80', () => {
    expect(getFontSize(51)).toBe('text-xl')
    expect(getFontSize(80)).toBe('text-xl')
  })

  it('returns text-base for 10 < popularity ≤ 50', () => {
    expect(getFontSize(11)).toBe('text-base')
    expect(getFontSize(50)).toBe('text-base')
  })

  it('returns text-xs for popularity ≤ 10', () => {
    expect(getFontSize(10)).toBe('text-xs')
    expect(getFontSize(0)).toBe('text-xs')
    expect(getFontSize(-1)).toBe('text-xs')
  })
})
