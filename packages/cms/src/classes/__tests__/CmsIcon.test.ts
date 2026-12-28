// @vitest-environment node
import { afterEach, beforeEach, describe, expect, expectTypeOf, it } from 'vitest'

import { CmsIcon } from '../CmsIcon'
import { cmsIconList } from '../../media/icons/cmsIconList'

import type { CmsIconList } from '../../types/cmsIconTypes'

describe('CmsIcon', () => {
  beforeEach(() => {
    CmsIcon.reset()
  })

  afterEach(() => {
    CmsIcon.reset()
  })

  it('returns default icon values from cmsIconList and falls back to unknown or Object.prototype names', () => {
    const autoIcon = CmsIcon.get('theme-auto')

    expectTypeOf(autoIcon).toEqualTypeOf<string>()
    expect(autoIcon).toBe('brightness_auto')
    expect(CmsIcon.get('theme-light')).toBe('light_mode')
    expect(CmsIcon.get('theme-dark')).toBe('dark_mode')
    expect(CmsIcon.get('unknown-icon')).toBe('unknown-icon')
    expect(CmsIcon.get('toString')).toBe('toString')
    expect(CmsIcon.get('valueOf')).toBe('valueOf')
    expect(CmsIcon.get('')).toBe('')
  })

  it('returns an immutable shallow copy from getList()', () => {
    const snapshot = CmsIcon.getList()

    expectTypeOf(snapshot).toEqualTypeOf<Readonly<CmsIconList>>()
    expect(snapshot).toEqual(cmsIconList)
    expect(snapshot).not.toBe(cmsIconList)

    ;(snapshot as CmsIconList)['theme-light'] = 'mutated'
    expect(CmsIcon.get('theme-light')).toBe('light_mode')
  })

  it('supports overriding single and multiple icons with method chaining and empty string values', () => {
    const chained = CmsIcon
      .set('theme-light', '@custom-sun')
      .setList({
        'theme-dark': '@custom-moon',
        'custom-badge': 'verified',
        'hidden-icon': ''
      })
      .setList({})

    expect(chained).toBe(CmsIcon)
    expect(CmsIcon.get('theme-light')).toBe('@custom-sun')
    expect(CmsIcon.get('theme-dark')).toBe('@custom-moon')
    expect(CmsIcon.get('custom-badge')).toBe('verified')
    expect(CmsIcon.get('hidden-icon')).toBe('')

    const resetResult = CmsIcon.reset()
    expect(resetResult).toBe(CmsIcon)
    expect(CmsIcon.get('theme-light')).toBe('light_mode')
    expect(CmsIcon.get('theme-dark')).toBe('dark_mode')
    expect(CmsIcon.get('custom-badge')).toBe('custom-badge')
  })

  it('ignores prototype pollution keys in set and setList', () => {
    CmsIcon.set('__proto__', 'polluted')
    CmsIcon.setList(JSON.parse('{"__proto__":"polluted","constructor":"bad","prototype":"bad"}'))

    expect(CmsIcon.get('__proto__')).toBe('__proto__')
    expect(CmsIcon.get('constructor')).toBe('constructor')
    expect(CmsIcon.get('prototype')).toBe('prototype')
  })
})
