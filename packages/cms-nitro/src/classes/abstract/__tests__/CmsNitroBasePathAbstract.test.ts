import { describe, expect, expectTypeOf, it } from 'vitest'

import { CmsNitroBasePathAbstract } from '../CmsNitroBasePathAbstract'

class TestCmsNitroBasePath extends CmsNitroBasePathAbstract {}

describe('CmsNitroBasePathAbstract', () => {
  describe('Standard functional requirements', () => {
    it('resolves default, custom, and root paths cleanly', () => {
      const defaultInstance = new TestCmsNitroBasePath()
      expect(defaultInstance.getBasePath()).toBe('/api/cms')
      expect(defaultInstance.getDisplayBasePath()).toBe('/api/cms')
      expectTypeOf(defaultInstance.getBasePath()).toEqualTypeOf<string>()
      expectTypeOf(defaultInstance.getDisplayBasePath()).toEqualTypeOf<string>()

      const customInstance = new TestCmsNitroBasePath({ basePath: 'custom/cms/' })
      expect(customInstance.getBasePath()).toBe('/custom/cms')
      expect(customInstance.getDisplayBasePath()).toBe('/custom/cms')

      const rootInstance = new TestCmsNitroBasePath({ basePath: '/' })
      expect(rootInstance.getBasePath()).toBe('')
      expect(rootInstance.getDisplayBasePath()).toBe('/')
    })
  })

  describe('Nullish, whitespace, isolation, and immutability boundaries', () => {
    it.each([
      { input: undefined, expectedBasePath: '/api/cms', expectedDisplay: '/api/cms' },
      { input: null, expectedBasePath: '/api/cms', expectedDisplay: '/api/cms' },
      { input: '', expectedBasePath: '/api/cms', expectedDisplay: '/api/cms' },
      { input: '   \t\n  ', expectedBasePath: '/api/cms', expectedDisplay: '/api/cms' },
      { input: '///', expectedBasePath: '', expectedDisplay: '/' },
      { input: '///v1//cms///', expectedBasePath: '/v1/cms', expectedDisplay: '/v1/cms' }
    ])('resolves $input -> basePath="$expectedBasePath", display="$expectedDisplay"', ({ input, expectedBasePath, expectedDisplay }) => {
      const instance = new TestCmsNitroBasePath({ basePath: input })

      expect(instance.getBasePath()).toBe(expectedBasePath)
      expect(instance.getDisplayBasePath()).toBe(expectedDisplay)
    })

    it('isolates state between instances and does not mutate caller options', () => {
      const options = { basePath: '  /isolated/  ' }
      const snapshot = { ...options }

      const first = new TestCmsNitroBasePath(options)
      const second = new TestCmsNitroBasePath({ basePath: '/' })

      expect(options).toEqual(snapshot)
      expect(first.getBasePath()).toBe('/isolated')
      expect(first.getDisplayBasePath()).toBe('/isolated')
      expect(second.getBasePath()).toBe('')
      expect(second.getDisplayBasePath()).toBe('/')
    })
  })
})
