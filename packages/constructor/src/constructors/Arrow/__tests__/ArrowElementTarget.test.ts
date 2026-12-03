// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, reactive, type ShallowRef } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ArrowElementTarget } from '../ArrowElementTarget'
import type { ArrowProps } from '../props'

describe('ArrowElementTarget', () => {
  let targetElement: HTMLElement

  beforeEach(() => {
    targetElement = document.createElement('div')
    targetElement.id = 'target-id'
    document.body.appendChild(targetElement)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    targetElement.remove()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements and types', () => {
    it('starts uninitialized before update() and isolates state across instances', () => {
      const first = new ArrowElementTarget({ position: 'auto', elementTarget: '#target-id' })
      const second = new ArrowElementTarget({ position: 'auto', elementTarget: '#target-id' })

      expect(first.is()).toBe(false)
      expect(first.element.value).toBeUndefined()
      expect(first.getRect()).toBeUndefined()

      first.update()
      expect(first.is()).toBe(true)
      expect(first.element.value).toBe(targetElement)
      expect(second.is()).toBe(false)
      expect(second.element.value).toBeUndefined()

      expectTypeOf(first.element).toEqualTypeOf<ShallowRef<HTMLElement | undefined>>()
      expectTypeOf(first.is()).toEqualTypeOf<boolean>()
      expectTypeOf(first.getRect()).toEqualTypeOf<DOMRect | undefined>()
      expectTypeOf(ArrowElementTarget.is).toEqualTypeOf<(props?: Readonly<ArrowProps>) => boolean>()
      expectTypeOf(ArrowElementTarget.isAuto).toEqualTypeOf<(props?: Readonly<ArrowProps>) => boolean>()
    })

    it('should initialize and return element from DOM selector when position is auto', () => {
      const target = new ArrowElementTarget({ position: 'auto', elementTarget: '#target-id' })
      target.update()

      expect(target.is()).toBe(true)
      expect(target.element.value).toBe(targetElement)
    })

    it('should return element object directly when passed directly and position is auto', () => {
      const target = new ArrowElementTarget({ position: 'auto', elementTarget: targetElement })
      target.update()

      expect(target.is()).toBe(true)
      expect(target.element.value).toBe(targetElement)
    })

    it('should return bounding rect correctly', () => {
      const target = new ArrowElementTarget({ position: 'auto', elementTarget: targetElement })
      target.update()

      const mockRect = { top: 100, bottom: 150, left: 100, right: 200 } as DOMRect
      targetElement.getBoundingClientRect = () => mockRect

      expect(target.getRect()).toBe(mockRect)
    })
  })

  describe('Reactive transitions, union variants, and boundary inputs', () => {
    it.each([
      ['auto', true],
      ['top', false],
      ['bottom', false],
      ['left', false],
      ['right', false],
      [undefined, false]
    ] as const)('evaluates isAuto() for position %s as %s', (position, expected) => {
      expect(ArrowElementTarget.isAuto({ position })).toBe(expected)
    })

    it('evaluates static is() across empty, whitespace, undefined, selector, and HTMLElement inputs', () => {
      expect(ArrowElementTarget.is(undefined)).toBe(false)
      expect(ArrowElementTarget.is({})).toBe(false)
      expect(ArrowElementTarget.is({ position: 'auto', elementTarget: '' })).toBe(false)
      expect(ArrowElementTarget.is({ position: 'auto', elementTarget: '   \t\n' })).toBe(false)
      expect(ArrowElementTarget.is({ position: 'auto', elementTarget: undefined })).toBe(false)
      expect(ArrowElementTarget.is({ position: 'top', elementTarget: targetElement })).toBe(false)
      expect(ArrowElementTarget.is({ position: 'auto', elementTarget: targetElement })).toBe(true)
      expect(ArrowElementTarget.is({ position: 'auto', elementTarget: '#target-id' })).toBe(true)
      expect(ArrowElementTarget.isAuto(undefined)).toBe(false)
    })

    it('returns undefined when position is non-auto or selector is missing', () => {
      const targetStatic = new ArrowElementTarget({ position: 'top', elementTarget: targetElement })
      targetStatic.update()

      expect(targetStatic.is()).toBe(false)
      expect(targetStatic.element.value).toBeUndefined()

      const targetMissing = new ArrowElementTarget({ position: 'auto', elementTarget: '#missing-id' })
      targetMissing.update()

      expect(targetMissing.is()).toBe(false)
      expect(targetMissing.element.value).toBeUndefined()
      expect(targetMissing.getRect()).toBeUndefined()
    })

    it('tracks reactive switches between auto, static, selector, empty, and direct element targets', () => {
      const secondElement = document.createElement('div')
      secondElement.id = 'second-target-id'
      document.body.appendChild(secondElement)

      try {
        const props = reactive<ArrowProps>({ position: 'auto', elementTarget: '#target-id' })
        const target = new ArrowElementTarget(props)

        target.update()
        expect(target.element.value).toBe(targetElement)

        props.elementTarget = '#second-target-id'
        target.update()
        expect(target.element.value).toBe(secondElement)

        props.elementTarget = ''
        target.update()
        expect(target.is()).toBe(false)
        expect(target.element.value).toBeUndefined()

        props.elementTarget = targetElement
        target.update()
        expect(target.element.value).toBe(targetElement)

        props.position = 'bottom'
        target.update()
        expect(target.is()).toBe(false)
        expect(target.element.value).toBeUndefined()
      } finally {
        secondElement.remove()
      }
    })
  })

  describe('SSR isomorphism', () => {
    it('skips DOM queries for string selectors during SSR without crashing', async () => {
      vi.stubGlobal('window', undefined)
      vi.stubGlobal('document', undefined)

      const app = createSSRApp(defineComponent({
        setup() {
          const target = new ArrowElementTarget({ position: 'auto', elementTarget: '#target-id' })
          target.update()

          return () => h('div', {
            'data-has-target': String(target.is())
          })
        }
      }))

      const html = await renderToString(app)
      expect(html).toBe('<div data-has-target="false"></div>')
    })
  })
})
