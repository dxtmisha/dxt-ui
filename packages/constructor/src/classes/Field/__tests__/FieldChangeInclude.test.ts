// @vitest-environment node
import { describe, expect, expectTypeOf, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h, type Ref } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { FieldChangeInclude } from '../FieldChangeInclude'

describe('FieldChangeInclude', () => {
  describe('Standard functional requirements (Happy path & Initial state)', () => {
    it('should initialize item.value as true for pre-filled value or modelValue (including 0, "0", true, and non-empty collections)', () => {
      expect(new FieldChangeInclude({ value: 'hello' }).is()).toBe(true)
      expect(new FieldChangeInclude({ modelValue: 'world' }).is()).toBe(true)
      expect(new FieldChangeInclude({ value: 0 }).is()).toBe(true)
      expect(new FieldChangeInclude({ modelValue: 0 }).is()).toBe(true)
      expect(new FieldChangeInclude({ modelValue: '0' }).is()).toBe(true)
      expect(new FieldChangeInclude({ modelValue: -5.5 }).is()).toBe(true)
      expect(new FieldChangeInclude({ modelValue: true }).is()).toBe(true)
      expect(new FieldChangeInclude({ modelValue: ['option-1'] }).is()).toBe(true)
      expect(new FieldChangeInclude({ modelValue: { id: 1 } }).is()).toBe(true)

      const change = new FieldChangeInclude({ modelValue: 'hello' })
      expectTypeOf(change.item).toEqualTypeOf<Ref<boolean>>()
      expectTypeOf(change.is()).toEqualTypeOf<boolean>()
    })

    it('should allow toggling change state via set() and force-marking idempotently via to()', () => {
      const change = new FieldChangeInclude({})
      const isChanged = computed(() => change.is())

      expect(isChanged.value).toBe(false)

      change.set(true)
      expect(isChanged.value).toBe(true)

      change.set(false)
      expect(isChanged.value).toBe(false)

      change.to()
      expect(isChanged.value).toBe(true)

      change.to()
      expect(isChanged.value).toBe(true)
    })
  })

  describe('Boundary values, empty collections, nullish/NaN inputs, and immutability', () => {
    it('should initialize item.value as false when props are omitted or initial values are empty, whitespace, false, [], {}, or NaN', () => {
      expect(new FieldChangeInclude().is()).toBe(false)
      expect(new FieldChangeInclude({}).is()).toBe(false)
      expect(new FieldChangeInclude({ value: undefined, modelValue: undefined }).is()).toBe(false)
      expect(new FieldChangeInclude({ value: null, modelValue: null }).is()).toBe(false)
      expect(new FieldChangeInclude({ value: '', modelValue: '' }).is()).toBe(false)
      expect(new FieldChangeInclude({ modelValue: '   \t\n  ' }).is()).toBe(false)
      expect(new FieldChangeInclude({ modelValue: false }).is()).toBe(false)
      expect(new FieldChangeInclude({ modelValue: [] }).is()).toBe(false)
      expect(new FieldChangeInclude({ value: [] }).is()).toBe(false)
      expect(new FieldChangeInclude({ modelValue: {} }).is()).toBe(false)
      expect(new FieldChangeInclude({ modelValue: Number.NaN }).is()).toBe(false)
    })

    it('should accept readonly frozen props without mutation and isolate instances', () => {
      const frozenProps = Object.freeze({ modelValue: [] } as const)
      const firstChange = new FieldChangeInclude(frozenProps)
      const secondChange = new FieldChangeInclude(frozenProps)

      firstChange.to()

      expect(firstChange.is()).toBe(true)
      expect(secondChange.is()).toBe(false)
      expect(frozenProps).toEqual({ modelValue: [] })
    })
  })

  describe('SSR isomorphism', () => {
    it('should render deterministically during SSR without browser DOM globals', async () => {
      const SsrFieldChangeComponent = defineComponent({
        setup() {
          const pristine = new FieldChangeInclude({ modelValue: [] })
          const prefilled = new FieldChangeInclude({ modelValue: 0 })

          return () => h('div', {
            'data-pristine': String(pristine.is()),
            'data-prefilled': String(prefilled.is())
          })
        }
      })

      const html = await renderToString(createSSRApp(SsrFieldChangeComponent))
      expect(html).toBe('<div data-pristine="false" data-prefilled="true"></div>')
    })
  })
})
