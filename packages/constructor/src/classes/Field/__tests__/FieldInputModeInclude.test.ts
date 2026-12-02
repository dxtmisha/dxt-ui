// @vitest-environment jsdom
import { describe, expect, expectTypeOf, it } from 'vitest'
import { createSSRApp, defineComponent, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { FieldInputModeInclude } from '../FieldInputModeInclude'
import type { FieldAllProps, FieldType } from '../../../types/fieldTypes'

describe('FieldInputModeInclude', () => {
  describe('Standard functional requirements (Happy path & Exhaustive FieldType mapping)', () => {
    it('should preserve constructor and getter types', () => {
      const inputMode = new FieldInputModeInclude({ type: 'email' })

      expectTypeOf(inputMode.item).toEqualTypeOf<string | undefined>()
      expectTypeOf(inputMode.autocomplete).toEqualTypeOf<string | undefined>()
    })

    it.each<[FieldType, string | undefined, string | undefined]>([
      ['text', undefined, undefined],
      ['search', 'search', 'off'],
      ['number', 'numeric', undefined],
      ['number-format', 'decimal', 'off'],
      ['currency', 'decimal', 'off'],
      ['email', 'email', 'email'],
      ['password', undefined, 'new-password'],
      ['datetime', 'numeric', 'off'],
      ['date', 'numeric', 'off'],
      ['year-month', 'numeric', 'off'],
      ['time', 'numeric', 'off'],
      ['hour-minute', 'numeric', 'off'],
      ['tel', 'tel', 'tel'],
      ['url', 'url', 'url'],
      ['checkbox', undefined, undefined],
      ['radio', undefined, undefined]
    ])('should resolve defaults for type="%s" -> inputMode=%s, autocomplete=%s', (type, expectedInputMode, expectedAutocomplete) => {
      const instance = new FieldInputModeInclude({ type })

      expect(instance.item).toBe(expectedInputMode)
      expect(instance.autocomplete).toBe(expectedAutocomplete)
    })

    it('should prioritize explicit inputMode and autocomplete props over type defaults', () => {
      const instance = new FieldInputModeInclude({
        type: 'number',
        inputMode: 'decimal',
        autocomplete: 'postal-code'
      })

      expect(instance.item).toBe('decimal')
      expect(instance.autocomplete).toBe('postal-code')

      const noneInstance = new FieldInputModeInclude({
        type: 'email',
        inputMode: 'none',
        autocomplete: 'username'
      })

      expect(noneInstance.item).toBe('none')
      expect(noneInstance.autocomplete).toBe('username')
    })

    it('should reflect reactive prop changes dynamically', () => {
      const props = reactive<FieldAllProps>({ type: 'text' })
      const instance = new FieldInputModeInclude(props)

      expect(instance.item).toBeUndefined()
      expect(instance.autocomplete).toBeUndefined()

      props.type = 'password'
      expect(instance.item).toBeUndefined()
      expect(instance.autocomplete).toBe('new-password')

      props.autocomplete = 'current-password'
      expect(instance.autocomplete).toBe('current-password')

      props.inputMode = 'numeric'
      expect(instance.item).toBe('numeric')
    })
  })

  describe('Boundary values and empty inputs', () => {
    it('should handle empty props and fall back to type defaults on empty override strings', () => {
      const emptyInstance = new FieldInputModeInclude({})
      expect(emptyInstance.item).toBeUndefined()
      expect(emptyInstance.autocomplete).toBeUndefined()

      const emptyOverride = new FieldInputModeInclude({
        type: 'email',
        inputMode: '',
        autocomplete: ''
      })
      expect(emptyOverride.item).toBe('email')
      expect(emptyOverride.autocomplete).toBe('email')
    })

    it('should respect explicit overrides even when type is omitted', () => {
      const instance = new FieldInputModeInclude({
        inputMode: 'search',
        autocomplete: 'off'
      })

      expect(instance.item).toBe('search')
      expect(instance.autocomplete).toBe('off')
    })
  })

  describe('SSR isomorphism', () => {
    it('should resolve inputMode and autocomplete deterministically during SSR', async () => {
      const TestComponent = defineComponent({
        setup() {
          const instance = new FieldInputModeInclude({ type: 'tel' })
          return () => h('input', {
            inputmode: instance.item,
            autocomplete: instance.autocomplete
          })
        }
      })

      const html = await renderToString(createSSRApp(TestComponent))
      expect(html).toBe('<input inputmode="tel" autocomplete="tel">')
    })
  })
})
