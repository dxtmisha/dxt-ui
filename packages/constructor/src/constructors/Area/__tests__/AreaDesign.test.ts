// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'

import { Area } from '../Area'
import { AreaDesign } from '../AreaDesign'
import type { AreaPropsBasic } from '../props'
import type { AreaClasses, AreaComponents, AreaExpose } from '../types'

const cleanups: Array<() => void> = []
let warnings: unknown[][] = []
let errors: unknown[][] = []

beforeEach(() => {
  warnings = []
  errors = []
  vi.spyOn(console, 'warn').mockImplementation((...values: unknown[]) => {
    warnings.push(values)
  })
  vi.spyOn(console, 'error').mockImplementation((...values: unknown[]) => {
    errors.push(values)
  })
})

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  try {
    expect(warnings, 'Unexpected Vue warnings').toEqual([])
    expect(errors, 'Unexpected Vue errors').toEqual([])
  } finally {
    vi.restoreAllMocks()
  }
})

describe('AreaDesign (isolated class)', () => {
  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should render matched named slot, react to areaDefault changes, and expose elementHtml', async () => {
      const props = reactive<AreaPropsBasic>({ areaDefault: 'header' })

      const Inner = defineComponent({
        setup() {
          const design = new AreaDesign<AreaComponents, AreaExpose, AreaClasses, AreaPropsBasic>(
            'd1.area',
            props
          )

          expect(design.expose()).toHaveProperty('elementHtml')
          return design.render()
        }
      })

      const Wrapper = defineComponent({
        setup() {
          return () => h(Inner, null, {
            header: () => [h('section', { class: 'slot-header' }, 'Header Slot')],
            footer: () => [h('footer', { class: 'slot-footer' }, 'Footer Slot')],
            default: () => [h('div', { class: 'slot-default' }, 'Default Slot')]
          })
        }
      })

      const host = document.createElement('div')
      const app = createApp(Wrapper)
      app.mount(host)
      cleanups.push(() => app.unmount())

      expect(host.querySelector('.slot-header')?.textContent).toBe('Header Slot')
      expect(host.querySelector('.slot-default')).toBeNull()

      props.areaDefault = 'footer'
      await nextTick()
      expect(host.querySelector('.slot-footer')?.textContent).toBe('Footer Slot')

      props.areaDefault = 'unknown'
      await nextTick()
      expect(host.querySelector('.slot-default')?.textContent).toBe('Default Slot')
    })

    it('should project multi-node fragment slots directly without wrapping elements', () => {
      const props = reactive<AreaPropsBasic>({ areaDefault: 'multi' })

      const Inner = defineComponent({
        setup() {
          const design = new AreaDesign<AreaComponents, AreaExpose, AreaClasses, AreaPropsBasic>(
            'd1.area',
            props
          )

          return design.render()
        }
      })

      const Wrapper = defineComponent({
        setup() {
          return () => h(Inner, null, {
            multi: () => [
              h('span', { class: 'node-a' }, 'A'),
              h('span', { class: 'node-b' }, 'B')
            ]
          })
        }
      })

      const host = document.createElement('div')
      const app = createApp(Wrapper)
      app.mount(host)
      cleanups.push(() => app.unmount())

      expect(host.children).toHaveLength(2)
      expect(host.querySelector('.node-a')?.textContent).toBe('A')
      expect(host.querySelector('.node-b')?.textContent).toBe('B')
    })
  })

  describe('Security boundaries and dependency injection', () => {
    it.each([
      'toString',
      'constructor',
      '__proto__',
      'valueOf'
    ])('should ignore Object.prototype key %s and fall back to default slot', (prototypeKey) => {
      const props = reactive<AreaPropsBasic>({ areaDefault: prototypeKey })

      const Inner = defineComponent({
        setup() {
          const design = new AreaDesign<AreaComponents, AreaExpose, AreaClasses, AreaPropsBasic>(
            'd1.area',
            props
          )

          return design.render()
        }
      })

      const Wrapper = defineComponent({
        setup() {
          return () => h(Inner, null, {
            default: () => [h('span', { class: 'safe-default' }, 'Safe Default')]
          })
        }
      })

      const host = document.createElement('div')
      const app = createApp(Wrapper)
      app.mount(host)
      cleanups.push(() => app.unmount())

      expect(host.querySelector('.safe-default')?.textContent).toBe('Safe Default')
    })

    it('should support custom ItemConstructor dependency injection and render nothing when no slots match', () => {
      const customSpy = vi.fn()

      class CustomArea extends Area {
        override get area(): string | undefined {
          customSpy()
          return 'missing'
        }
      }

      const Wrapper = defineComponent({
        setup() {
          const design = new AreaDesign<AreaComponents, AreaExpose, AreaClasses, AreaPropsBasic>(
            'd1.area',
            reactive<AreaPropsBasic>({}),
            {},
            CustomArea
          )

          return design.render()
        }
      })

      const host = document.createElement('div')
      const app = createApp(Wrapper)
      app.mount(host)
      cleanups.push(() => app.unmount())

      expect(customSpy).toHaveBeenCalled()
      expect(host.innerHTML).toBe('<!---->')
    })
  })
})
