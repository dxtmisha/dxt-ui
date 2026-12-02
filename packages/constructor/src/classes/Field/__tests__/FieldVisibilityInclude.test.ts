// @vitest-environment jsdom
import { describe, expect, expectTypeOf, it } from 'vitest'
import { computed, createSSRApp, defineComponent, effectScope, h, ref, watch, type Ref } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { FieldTypeInclude } from '../FieldTypeInclude'
import { FieldVisibilityInclude } from '../FieldVisibilityInclude'

describe('FieldVisibilityInclude', () => {
  describe('Initialization, types, and instance isolation', () => {
    it('should initialize with hidden visibility state (false) and preserve exact types', () => {
      const visibility = new FieldVisibilityInclude()

      expect(visibility.item.value).toBe(false)
      expectTypeOf(visibility.item).toEqualTypeOf<Ref<boolean>>()
      expectTypeOf(visibility.toggle()).toEqualTypeOf<FieldVisibilityInclude>()
    })

    it('should keep visibility state strictly isolated between multiple instances', () => {
      const first = new FieldVisibilityInclude()
      const second = new FieldVisibilityInclude()

      first.toggle()
      expect(first.item.value).toBe(true)
      expect(second.item.value).toBe(false)

      second.toggle()
      first.toggle()
      expect(first.item.value).toBe(false)
      expect(second.item.value).toBe(true)
    })
  })

  describe('toggle() behavior and chaining', () => {
    it('should toggle visibility state cleanly across repeated calls and return current instance', () => {
      const visibility = new FieldVisibilityInclude()

      expect(visibility.toggle()).toBe(visibility)
      expect(visibility.item.value).toBe(true)

      expect(visibility.toggle()).toBe(visibility)
      expect(visibility.item.value).toBe(false)

      // Odd number of chained toggles ends in true; even ends in false
      visibility.toggle().toggle().toggle()
      expect(visibility.item.value).toBe(true)

      visibility.toggle().toggle()
      expect(visibility.item.value).toBe(true)

      visibility.toggle()
      expect(visibility.item.value).toBe(false)
    })
  })

  describe('Reactivity and integration with FieldTypeInclude', () => {
    it('should trigger dependent computed properties and watchers inside effectScope', () => {
      const scope = effectScope()
      const visibility = new FieldVisibilityInclude()
      const observed: boolean[] = []

      const label = scope.run(() => {
        const computedLabel = computed(() => (visibility.item.value ? 'visible' : 'hidden'))

        watch(
          visibility.item,
          (value) => {
            observed.push(value)
          },
          { flush: 'sync' }
        )

        return computedLabel
      })!

      try {
        expect(label.value).toBe('hidden')

        visibility.toggle()
        expect(label.value).toBe('visible')

        visibility.toggle()
        expect(label.value).toBe('hidden')
        expect(observed).toEqual([true, false])
      } finally {
        scope.stop()
      }

      // Disposing scope stops watcher without breaking state updates
      visibility.toggle()
      expect(visibility.item.value).toBe(true)
      expect(observed).toEqual([true, false])
    })

    it('should dynamically switch FieldTypeInclude between password and text while keeping other types intact', () => {
      const visibility = new FieldVisibilityInclude()
      const passwordType = new FieldTypeInclude({ type: 'password' }, () => visibility)
      const emailType = new FieldTypeInclude({ type: 'email' }, () => visibility)

      expect(passwordType.item).toBe('password')
      expect(emailType.item).toBe('email')

      visibility.toggle()
      expect(passwordType.item).toBe('text')
      expect(emailType.item).toBe('email')

      visibility.toggle()
      expect(passwordType.item).toBe('password')
      expect(emailType.item).toBe('email')
    })
  })

  describe('SSR isomorphism and request isolation', () => {
    it('should render deterministically in SSR with isolated state per request', async () => {
      const renderRequest = async (shouldReveal: boolean) => {
        const app = createSSRApp(defineComponent({
          setup() {
            const visibility = new FieldVisibilityInclude()
            if (shouldReveal) {
              visibility.toggle()
            }
            const revealed = ref(visibility.item.value)

            return () => h('input', { type: revealed.value ? 'text' : 'password' })
          }
        }))

        return renderToString(app)
      }

      const [hiddenHtml, revealedHtml] = await Promise.all([
        renderRequest(false),
        renderRequest(true)
      ])

      expect(hiddenHtml).toBe('<input type="password">')
      expect(revealedHtml).toBe('<input type="text">')
    })
  })
})
