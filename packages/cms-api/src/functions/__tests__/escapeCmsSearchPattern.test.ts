import { describe, expect, it } from 'vitest'
import { escapeCmsSearchPattern } from '../escapeCmsSearchPattern'

describe('escapeCmsSearchPattern', () => {
  it('escapes backslashes, percent signs, and underscores in SQL LIKE patterns in a single pass', () => {
    expect(escapeCmsSearchPattern('100%_test\\')).toBe('100\\%\\_test\\\\')
    expect(escapeCmsSearchPattern('%%%___\\\\\\')).toBe('\\%\\%\\%\\_\\_\\_\\\\\\\\\\\\')
    expect(escapeCmsSearchPattern('Привет / Tiếng Việt / 🚀 50%_off')).toBe('Привет / Tiếng Việt / 🚀 50\\%\\_off')
    expect(escapeCmsSearchPattern('plain-text')).toBe('plain-text')
    expect(escapeCmsSearchPattern('')).toBe('')
  })
})
