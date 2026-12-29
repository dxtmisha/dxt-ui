import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { CmsIcon } from '../../../classes/CmsIcon'
import { initCmsIcons } from '../initCmsIcons'

describe('initCmsIcons', () => {
  beforeEach(() => {
    CmsIcon.reset()
  })

  afterEach(() => {
    CmsIcon.reset()
  })

  it('keeps default icons when called without arguments', () => {
    initCmsIcons()

    expect(CmsIcon.get('theme-auto')).toBe('brightness_auto')
    expect(CmsIcon.get('theme-light')).toBe('light_mode')
    expect(CmsIcon.get('theme-dark')).toBe('dark_mode')
  })

  it('applies custom icon overrides to CmsIcon', () => {
    initCmsIcons({
      'theme-light': 'wb_sunny',
      'theme-dark': '@custom-moon'
    })

    expect(CmsIcon.get('theme-auto')).toBe('brightness_auto')
    expect(CmsIcon.get('theme-light')).toBe('wb_sunny')
    expect(CmsIcon.get('theme-dark')).toBe('@custom-moon')
  })
})
