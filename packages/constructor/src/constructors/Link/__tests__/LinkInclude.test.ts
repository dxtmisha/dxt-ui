// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { LinkInclude } from '../LinkInclude'
import type { LinkPropsInclude } from '../basicTypes'

const mountedCleanups: Array<() => void> = []

afterEach(() => {
  mountedCleanups.splice(0).reverse().forEach(unmount => unmount())
  vi.useRealTimers()
})

describe('LinkInclude (isolated class)', () => {
  describe('Standard functional requirements (Happy path)', () => {
    it('should determine is based on label (including 0), icon, or iconTrailing in binds', () => {
      const props: LinkPropsInclude = reactive({})
      const naming = new DesignName('d1.card')
      const include = new LinkInclude(props, naming)

      expect(include.is).toBe(false)

      props.linkAttrs = { label: 'Read more' }
      expect(include.is).toBe(true)

      props.linkAttrs = { label: 0 }
      expect(include.is).toBe(true)

      props.linkAttrs = { icon: 'open_in_new' }
      expect(include.is).toBe(true)

      props.linkAttrs = { iconTrailing: 'arrow_forward' }
      expect(include.is).toBe(true)

      props.linkAttrs = { label: '' }
      expect(include.is).toBe(false)

      props.linkAttrs = { icon: '', iconTrailing: '' }
      expect(include.is).toBe(false)

      props.linkAttrs = {}
      expect(include.is).toBe(false)
    })

    it('should resolve binds forwarding linkAttrs and applying class name', () => {
      const props: LinkPropsInclude = reactive({
        linkAttrs: {
          label: 'Details',
          href: '/details',
          disabled: true
        }
      })
      const naming = new DesignName('d1.card')
      const include = new LinkInclude(props, naming)

      expect(include.binds.value).toEqual({
        class: 'd1-card__link',
        disabled: true,
        href: '/details',
        label: 'Details'
      })
    })

    it('should merge extra configurations passed to constructor', () => {
      const props: LinkPropsInclude = reactive({
        linkAttrs: { label: 'Learn more' }
      })
      const naming = new DesignName('d1.card')
      const include = new LinkInclude(props, naming, undefined, { selected: true })

      expect(include.binds.value).toEqual({
        class: 'd1-card__link',
        label: 'Learn more',
        selected: true
      })
    })
  })

  describe('Edge cases and reactivity', () => {
    it('should handle undefined and empty props gracefully', () => {
      const naming = new DesignName('d1.card')
      const include = new LinkInclude({}, naming)

      expect(include.is).toBe(false)
      expect(include.binds.value).toEqual({
        class: 'd1-card__link'
      })
    })

    it('should reactively update when rendered in a Vue component tree', async () => {
      const props: LinkPropsInclude = reactive({})
      const naming = new DesignName('d1.card')
      let includeInstance: LinkInclude | undefined

      const HostComponent = defineComponent({
        setup() {
          const localInstance = new LinkInclude(props, naming)
          includeInstance = localInstance
          return () => h('div', { class: 'host' }, localInstance.render())
        }
      })

      const container = document.createElement('div')
      const app = createApp(HostComponent)
      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      expect(includeInstance?.is).toBe(false)

      props.linkAttrs = { label: 'Go' }
      await nextTick()
      expect(includeInstance?.is).toBe(true)

      props.linkAttrs = undefined
      await nextTick()
      expect(includeInstance?.is).toBe(false)
    })
  })
})
