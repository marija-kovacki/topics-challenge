/**
 * Vitest setup file to configure the testing environment.
 * - Extends Vitest's expect with jest-dom matchers
 * - Sets up the DOM environment
 */

import { expect, afterEach } from 'vitest'
import * as matchers from '@testing-library/jest-dom/matchers'
import { cleanup } from '@testing-library/react'

// Mock ResizeObserver for libraries that rely on it (e.g., react-tooltip)
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = ResizeObserverMock
}

// Extend Vitest's expect with jest-dom matchers
expect.extend(matchers)

// Clean up the DOM after each test to avoid cross-test contamination
afterEach(() => {
  cleanup()
})
