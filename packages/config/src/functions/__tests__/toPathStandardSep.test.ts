import { describe, expect, expectTypeOf, it } from 'vitest'
import { toPathStandardSep } from '../toPathStandardSep'
import requirePath from 'node:path'

describe('toPathStandardSep', () => {
  it('converts forward slashes to OS-specific path separators', () => {
    const result = toPathStandardSep('packages/config/src')
    expect(result).toBe(['packages', 'config', 'src'].join(requirePath.sep))
    expectTypeOf(result).toEqualTypeOf<string>()
  })

  it('handles strings without slashes and empty strings', () => {
    expect(toPathStandardSep('single-segment')).toBe('single-segment')
    expect(toPathStandardSep('')).toBe('')
  })
})
