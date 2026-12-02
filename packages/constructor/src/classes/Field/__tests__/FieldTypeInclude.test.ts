// @vitest-environment node
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { computed, createSSRApp, defineComponent, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { FieldTypeInclude } from '../FieldTypeInclude'
import { FieldVisibilityInclude } from '../FieldVisibilityInclude'
import type { FieldAllProps, FieldType } from '../../../types/fieldTypes'

describe('FieldTypeInclude', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it.each<FieldType>([
      'text',
      'search',
      'number',
      'number-format',
      'currency',
      'email',
      'datetime',
      'date',
      'year-month',
      'time',
      'hour-minute',
      'tel',
      'url'
    ])('should resolve %s directly from props and preserve FieldType return type', (type) => {
      const typeInclude = new FieldTypeInclude({ type })

      expect(typeInclude.item).toBe(type)
      expectTypeOf(typeInclude.item).toEqualTypeOf<FieldType>()
    })

    it.each<FieldType>(['checkbox', 'radio'])('should normalize %s to text', (type) => {
      const typeInclude = new FieldTypeInclude({ type })

      expect(typeInclude.item).toBe('text')
    })

    it('should return password when visibility callback is omitted', () => {
      const typeInclude = new FieldTypeInclude({ type: 'password' })

      expect(typeInclude.item).toBe('password')
    })

    it('should switch password type to text when visibility is toggled on and back to password when off', () => {
      const visibility = new FieldVisibilityInclude()
      const visibilityGetter = vi.fn(() => visibility)
      const typeInclude = new FieldTypeInclude({ type: 'password' }, visibilityGetter)

      expect(typeInclude.item).toBe('password')

      visibility.toggle()
      expect(typeInclude.item).toBe('text')

      visibility.toggle()
      expect(typeInclude.item).toBe('password')
      expect(visibilityGetter).toHaveBeenCalledTimes(3)
    })

    it('should short-circuit visibility lookup for non-password types even when visibility is active', () => {
      const visibility = new FieldVisibilityInclude()
      visibility.toggle()
      const visibilityGetter = vi.fn(() => visibility)

      const typeInclude = new FieldTypeInclude({ type: 'email' }, visibilityGetter)

      expect(typeInclude.item).toBe('email')
      expect(visibilityGetter).not.toHaveBeenCalled()
    })
  })

  describe('Boundary values, empty/nullish inputs, and immutability', () => {
    it('should fallback to text when type is omitted, undefined, empty string, or null', () => {
      const omittedInclude = new FieldTypeInclude({})
      expect(omittedInclude.item).toBe('text')

      const undefinedInclude = new FieldTypeInclude({ type: undefined })
      expect(undefinedInclude.item).toBe('text')

      const emptyStringInclude = new FieldTypeInclude({ type: '' as FieldType })
      expect(emptyStringInclude.item).toBe('text')

      const nullInclude = new FieldTypeInclude({ type: null as unknown as FieldType })
      expect(nullInclude.item).toBe('text')
    })

    it('should handle visibility callback returning undefined safely without throwing', () => {
      const visibilityGetter = vi.fn<() => FieldVisibilityInclude | undefined>(() => undefined)
      const typeInclude = new FieldTypeInclude({ type: 'password' }, visibilityGetter)

      expect(() => typeInclude.item).not.toThrow()
      expect(typeInclude.item).toBe('password')
      expect(visibilityGetter).toHaveBeenCalledTimes(2)
    })

    it('should accept readonly frozen props without mutating caller objects and isolate instances', () => {
      const frozenProps = Object.freeze({ type: 'password' } as const)
      const visibilityFirst = new FieldVisibilityInclude()
      const visibilitySecond = new FieldVisibilityInclude()

      const firstInclude = new FieldTypeInclude(frozenProps, () => visibilityFirst)
      const secondInclude = new FieldTypeInclude(frozenProps, () => visibilitySecond)

      visibilityFirst.toggle()

      expect(firstInclude.item).toBe('text')
      expect(secondInclude.item).toBe('password')
      expect(frozenProps).toEqual({ type: 'password' })
    })
  })

  describe('Reactivity and SSR isomorphism', () => {
    it('should react dynamically to props.type and visibility state inside Vue computed', () => {
      const props = reactive<FieldAllProps>({ type: 'email' })
      const visibility = new FieldVisibilityInclude()
      const typeInclude = new FieldTypeInclude(props, () => visibility)
      const resolvedType = computed(() => typeInclude.item)

      expect(resolvedType.value).toBe('email')

      props.type = 'password'
      expect(resolvedType.value).toBe('password')

      visibility.toggle()
      expect(resolvedType.value).toBe('text')

      props.type = 'checkbox'
      expect(resolvedType.value).toBe('text')

      props.type = 'radio'
      expect(resolvedType.value).toBe('text')

      props.type = 'tel'
      expect(resolvedType.value).toBe('tel')

      props.type = undefined
      expect(resolvedType.value).toBe('text')
    })

    it('should render deterministically during SSR without browser DOM globals', async () => {
      const SsrFieldTypeComponent = defineComponent({
        setup() {
          const visibility = new FieldVisibilityInclude()
          const hiddenPassword = new FieldTypeInclude({ type: 'password' }, () => visibility)
          const visiblePassword = new FieldTypeInclude({ type: 'password' }, () => {
            const revealed = new FieldVisibilityInclude()
            revealed.toggle()
            return revealed
          })

          return () => h('div', [
            h('input', { type: hiddenPassword.item }),
            h('input', { type: visiblePassword.item })
          ])
        }
      })

      const html = await renderToString(createSSRApp(SsrFieldTypeComponent))
      expect(html).toBe('<div><input type="password"><input type="text"></div>')
    })
  })
})
