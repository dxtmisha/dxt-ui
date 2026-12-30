// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { DesignComp, DesignComponents, DesignName } from '@dxtmisha/functional'

import { TagInclude } from '../TagInclude'
import type { TagComponentInclude, TagPropsInclude } from '../basicTypes'
import { TestTag } from './testComponents'

describe('TagInclude', () => {
  const naming = new DesignName('d1.card')
  const cleanups: (() => void)[] = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  describe('Static is() and reactive getter is', () => {
    it('returns false for undefined, empty objects, and objects with only undefined values', () => {
      expect(TagInclude.is(undefined)).toBe(false)
      expect(TagInclude.is({})).toBe(false)
      expect(TagInclude.is({ tagAttrs: undefined })).toBe(false)
      expect(TagInclude.is({ tagAttrs: {} })).toBe(false)
      expect(TagInclude.is({ tagAttrs: { label: undefined } })).toBe(false)
    })

    it('returns true for filled tagAttrs including numeric 0 and boolean flags', () => {
      expect(TagInclude.is({ tagAttrs: { label: 'In stock' } })).toBe(true)
      expect(TagInclude.is({ tagAttrs: { label: 0 } })).toBe(true)
      expect(TagInclude.is({ tagAttrs: { dot: true } })).toBe(true)
      expect(TagInclude.is({ tagAttrs: { closable: true } })).toBe(true)
    })

    it('tracks reactive tagAttrs updates via getter is without being forced by extra', () => {
      const state = reactive<TagPropsInclude>({})
      const include = new TagInclude(state, naming, undefined, { dot: true })

      expect(include.is).toBe(false)

      state.tagAttrs = { label: 'Sale' }
      expect(include.is).toBe(true)

      state.tagAttrs = {}
      expect(include.is).toBe(false)

      state.tagAttrs = { label: 0 }
      expect(include.is).toBe(true)

      state.tagAttrs = undefined
      expect(include.is).toBe(false)
    })

    it('supports function getter props', () => {
      let currentProps: TagPropsInclude = {}
      const include = new TagInclude(() => currentProps, naming)

      expect(include.is).toBe(false)

      currentProps = { tagAttrs: { label: 'New' } }
      expect(include.is).toBe(true)
    })
  })

  describe('binds and element reference handling', () => {
    it('merges extra, tagAttrs, and BEM subclass without initializing element ref', () => {
      const components = new DesignComponents<TagComponentInclude, TagPropsInclude>({
        tag: TestTag
      })

      const include = new TagInclude(
        {
          tagAttrs: {
            label: 'Promo',
            closable: true,
            ariaLabel: undefined
          }
        },
        naming,
        components,
        {
          label: 'Default',
          dot: true
        }
      )

      expect(include.binds.value).toEqual({
        label: 'Promo',
        dot: true,
        closable: true,
        class: 'd1-card__tag'
      })
      expect('ref' in include.binds.value).toBe(false)
      expect('ariaLabel' in include.binds.value).toBe(false)
      expect(include.getElement()).toBeUndefined()
    })
  })

  describe('render()', () => {
    it('returns an empty array when components are missing or tagAttrs is empty', () => {
      const withoutComponents = new TagInclude({ tagAttrs: { label: 'New' } }, naming)
      expect(withoutComponents.render()).toEqual([])

      const components = new DesignComponents<TagComponentInclude, TagPropsInclude>({
        tag: TestTag
      })
      const emptyInclude = new TagInclude({ tagAttrs: {} }, naming, components)
      expect(emptyInclude.render()).toEqual([])
    })

    it('renders and updates embedded Tag reactively with merged extra, tagAttrs, attrs, and slots', async () => {
      const state = reactive<TagPropsInclude>({
        tagAttrs: {
          label: 'Organic',
          closable: true
        }
      })

      const Host = defineComponent({
        setup() {
          const components = new DesignComp({ tag: TestTag }, state)
          const include = new TagInclude(state, naming, components, { dot: true })

          return () => h('div', include.render(
            undefined,
            { 'data-testid': 'embedded-tag' } as Record<string, unknown>
          ))
        }
      })

      const host = document.createElement('div')
      document.body.append(host)
      const app = createApp(Host)
      app.mount(host)
      cleanups.push(() => {
        app.unmount()
        host.remove()
      })

      const tagElement = host.querySelector<HTMLElement>('[data-testid="embedded-tag"]')
      expect(tagElement).not.toBeNull()
      expect(tagElement?.classList.contains('d1-card__tag')).toBe(true)
      expect(tagElement?.classList.contains('d1-tag')).toBe(true)
      expect(tagElement?.classList.contains('d1-tag--dot')).toBe(true)
      expect(tagElement?.classList.contains('d1-tag--closable')).toBe(true)
      expect(tagElement?.querySelector('.d1-tag__label')?.textContent).toBe('Organic')
      expect(tagElement?.querySelector('button.d1-tag__close')).not.toBeNull()

      state.tagAttrs = { label: 'Updated' }
      await nextTick()
      expect(host.querySelector('.d1-tag__label')?.textContent).toBe('Updated')
      expect(host.querySelector('button.d1-tag__close')).toBeNull()

      state.tagAttrs = undefined
      await nextTick()
      expect(host.querySelector('.d1-tag')).toBeNull()
    })
  })
})
