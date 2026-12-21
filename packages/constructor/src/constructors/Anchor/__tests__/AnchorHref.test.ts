// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest'
import { reactive } from 'vue'
import * as functional from '@dxtmisha/functional'
import { AnchorHref } from '../AnchorHref'
import type { AnchorProps } from '../props'

describe('AnchorHref', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements', () => {
    it('should detect anchor name via static is()', () => {
      expect(AnchorHref.is({ name: 'section-1' })).toBe(true)
      expect(AnchorHref.is({ name: '' })).toBe(false)
      expect(AnchorHref.is({})).toBe(false)
      expect(AnchorHref.is(undefined)).toBe(false)
    })

    it('should return formatted hash href when name is present and undefined otherwise', () => {
      const anchor = new AnchorHref({ name: 'my-anchor' })
      expect(anchor.href).toBe('#my-anchor')
      expect(anchor.get()).toBe('#my-anchor')
      expect(anchor.is()).toBe(true)

      const anchorEmpty = new AnchorHref({})
      expect(anchorEmpty.href).toBeUndefined()
      expect(anchorEmpty.get()).toBeUndefined()
      expect(anchorEmpty.is()).toBe(false)
    })

    it('should return full link in DOM runtime including search query and empty string when name is absent', () => {
      const originalHref = window.location.href
      window.history.replaceState({}, '', '/docs?tab=2')

      const anchor = new AnchorHref({ name: 'target' })
      expect(anchor.getLink()).toBe(`${window.location.origin}/docs?tab=2#target`)

      window.history.replaceState({}, '', originalHref)

      const anchorEmpty = new AnchorHref({})
      expect(anchorEmpty.getLink()).toBe('')
    })

    it('should react to dynamic changes in reactive props.name', () => {
      const props = reactive<AnchorProps>({})
      const anchor = new AnchorHref(props)

      expect(anchor.is()).toBe(false)
      expect(anchor.get()).toBeUndefined()
      expect(anchor.getLink()).toBe('')

      props.name = 'chapter-1'
      expect(anchor.is()).toBe(true)
      expect(anchor.get()).toBe('#chapter-1')
      expect(anchor.getLink()).toBe(`${window.location.origin}${window.location.pathname}#chapter-1`)

      props.name = ''
      expect(anchor.is()).toBe(false)
      expect(anchor.get()).toBeUndefined()
      expect(anchor.getLink()).toBe('')
    })
  })

  describe('Multilingual, Unicode, and SSR fallback', () => {
    it('should preserve Cyrillic, Vietnamese, and Unicode anchor names', () => {
      const cyrillic = new AnchorHref({ name: 'раздел-1' })
      expect(cyrillic.get()).toBe('#раздел-1')
      expect(cyrillic.getLink()).toBe(`${window.location.origin}${window.location.pathname}#раздел-1`)

      const vietnamese = new AnchorHref({ name: 'tiếng-việt' })
      expect(vietnamese.get()).toBe('#tiếng-việt')
    })

    it('should return relative hash href when not in DOM runtime (SSR fallback)', () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      const anchor = new AnchorHref({ name: 'ssr-section' })

      expect(anchor.getLink()).toBe('#ssr-section')
    })
  })
})
