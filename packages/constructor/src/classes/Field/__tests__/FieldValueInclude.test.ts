// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, effectScope, h, nextTick, reactive, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'

import type { FieldElementInclude } from '../FieldElementInclude'
import { FieldValueInclude } from '../FieldValueInclude'

describe('FieldValueInclude', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Initialization, type inference, and reactive prop tracking', () => {
    it('should preserve generic getter and expose types', () => {
      const valueInclude = new FieldValueInclude<string>({ modelValue: 'hello' })

      expectTypeOf(valueInclude.get()).toEqualTypeOf<string | undefined>()
      expectTypeOf(valueInclude.itemByFull.value).toEqualTypeOf<string | undefined>()
      expectTypeOf(valueInclude.getToArray()).toEqualTypeOf<string[]>()
      expectTypeOf(valueInclude.string).toEqualTypeOf<string>()
      expectTypeOf(valueInclude.number).toEqualTypeOf<number>()
      expectTypeOf(valueInclude.boolean).toEqualTypeOf<boolean>()
      expectTypeOf(valueInclude.length).toEqualTypeOf<number>()
    })

    it.each(['value', 'modelValue'] as const)('should track %s added, updated, and cleared to empty string or undefined', async (property) => {
      const props = reactive<{ value?: string, modelValue?: string }>({})
      const value = new FieldValueInclude<string>(props)
      value.onMounted()

      expect(value.get()).toBeUndefined()

      props[property] = 'first'
      await nextTick()
      expect(value.get()).toBe('first')

      props[property] = 'second'
      await nextTick()
      expect(value.get()).toBe('second')

      // Clearing prop to empty string resets item to original fallback (undefined)
      props[property] = ''
      await nextTick()
      expect(value.get()).toBeUndefined()
      expect(value.string).toBe('')
      expect(value.boolean).toBe(false)

      // Clearing prop to undefined resets item to undefined
      props[property] = 'third'
      await nextTick()
      expect(value.get()).toBe('third')

      props[property] = undefined
      await nextTick()
      expect(value.get()).toBeUndefined()

      // When isFull is false (partial mask input), external undefined echo does not wipe internal value
      value.set('49')
      value.setFull(false)
      props[property] = 'temp'
      await nextTick()
      value.set('49')
      value.setFull(false)
      props[property] = undefined
      await nextTick()
      expect(value.get()).toBe('49')

      value.stopWatch()
    })

    it('should deduplicate repeated onMounted() calls and stop watching on onUnmounted()', async () => {
      const props = reactive<{ modelValue?: string }>({ modelValue: 'init' })
      const value = new FieldValueInclude<string>(props)

      value.onMounted()
      value.onMounted()

      props.modelValue = 'mounted-update'
      await nextTick()
      expect(value.get()).toBe('mounted-update')

      value.stopWatch()

      props.modelValue = 'after-unmount'
      await nextTick()
      expect(value.get()).toBe('mounted-update')
    })

    it('should preserve numeric 0 and boolean false in value and modelValue', async () => {
      const scope = effectScope()
      const numericProps = reactive<{ modelValue?: number }>({ modelValue: 0 })
      const booleanProps = reactive<{ modelValue?: boolean }>({ modelValue: false })

      const numericValue = scope.run(() => {
        const instance = new FieldValueInclude<number>(numericProps)
        instance.onMounted()
        return instance
      })!
      const booleanValue = scope.run(() => {
        const instance = new FieldValueInclude<boolean>(booleanProps)
        instance.onMounted()
        return instance
      })!

      try {
        expect(numericValue.get()).toBe(0)
        numericProps.modelValue = 5
        await nextTick()
        expect(numericValue.get()).toBe(5)
        numericProps.modelValue = 0
        await nextTick()
        expect(numericValue.get()).toBe(0)

        expect(booleanValue.get()).toBe(false)
        booleanProps.modelValue = true
        await nextTick()
        expect(booleanValue.get()).toBe(true)
        booleanProps.modelValue = false
        await nextTick()
        expect(booleanValue.get()).toBe(false)
      } finally {
        numericValue.stopWatch()
        booleanValue.stopWatch()
        scope.stop()
      }
    })

    it('should initialize from original ref and convert to string, number, boolean, length, and array', () => {
      const fromOriginal = new FieldValueInclude({}, undefined, ref('fallback-val'))
      expect(fromOriginal.get()).toBe('fallback-val')

      const filled = new FieldValueInclude({ value: '123', modelValue: undefined })
      expect(filled.get()).toBe('123')
      expect(filled.string).toBe('123')
      expect(filled.number).toBe(123)
      expect(filled.boolean).toBe(true)
      expect(filled.length).toBe(3)
      expect(filled.getToArray()).toEqual(['123'])

      const empty = new FieldValueInclude({})
      expect(empty.boolean).toBe(false)
      expect(empty.number).toBe(0)
      expect(empty.string).toBe('')
      expect(empty.length).toBe(0)
    })
  })

  describe('itemByFull, is(), isValue(), and isZeroTrue', () => {
    it('should return undefined from itemByFull when isFull is false', () => {
      const valueInclude = new FieldValueInclude({ value: '123' })
      expect(valueInclude.itemByFull.value).toBe('123')

      valueInclude.setFull(false)
      expect(valueInclude.itemByFull.value).toBeUndefined()
    })

    it('should resolve valueVariant in itemByFull when isValueVariant is true', () => {
      const valueInclude = new FieldValueInclude<boolean>(
        { value: true, valueVariant: 'option-a' },
        undefined,
        undefined,
        false,
        true
      )

      expect(valueInclude.itemByFull.value).toBe('option-a')

      valueInclude.set(false)
      expect(valueInclude.itemByFull.value).toBeUndefined()
    })

    it('should evaluate is() and isValue() with placeholder and hasEdit', () => {
      const valueInclude = new FieldValueInclude({ placeholder: 'Type here...' })

      expect(valueInclude.is()).toBe(true)
      expect(valueInclude.isValue()).toBe(false)

      valueInclude.setHasEdit(true)
      expect(valueInclude.isValue()).toBe(true)
    })

    it('should treat 0 and "0" according to isZeroTrue flag', () => {
      const defaultZero = new FieldValueInclude<number | string>({ modelValue: 0 })
      expect(defaultZero.boolean).toBe(false)
      expect(defaultZero.is()).toBe(false)
      expect(defaultZero.isValue()).toBe(false)

      const defaultStringZero = new FieldValueInclude<number | string>({ modelValue: '0' })
      expect(defaultStringZero.boolean).toBe(false)
      expect(defaultStringZero.is()).toBe(false)

      const zeroTrueFlag = ref(true)
      const numericZero = new FieldValueInclude<number | string | boolean>(
        { modelValue: 0 },
        undefined,
        undefined,
        true,
        false,
        zeroTrueFlag
      )
      expect(numericZero.boolean).toBe(true)
      expect(numericZero.is()).toBe(true)
      expect(numericZero.isValue()).toBe(true)
      expect(numericZero.number).toBe(0)

      numericZero.set('0')
      expect(numericZero.boolean).toBe(true)

      numericZero.set('')
      expect(numericZero.boolean).toBe(false)

      const booleanFalse = new FieldValueInclude<boolean>({ modelValue: false }, undefined, undefined, false, false, true)
      expect(booleanFalse.boolean).toBe(false)

      numericZero.set(0)
      zeroTrueFlag.value = false
      expect(numericZero.boolean).toBe(false)
    })
  })

  describe('Setting values, trailing whitespace, multiple toggle, and clearing', () => {
    it('should preserve trailing/leading whitespace updates and distinguish 0 vs false and 1 vs true', () => {
      const textValue = new FieldValueInclude<string>({ value: 'Hello' })
      textValue.set('Hello ')
      expect(textValue.get()).toBe('Hello ')

      textValue.set(' Hello ')
      expect(textValue.get()).toBe(' Hello ')

      const mixedValue = new FieldValueInclude<number | boolean>({ value: false })
      mixedValue.set(0)
      expect(mixedValue.get()).toBe(0)

      mixedValue.set(false)
      expect(mixedValue.get()).toBe(false)

      mixedValue.set(true)
      expect(mixedValue.get()).toBe(true)

      mixedValue.set(1)
      expect(mixedValue.get()).toBe(1)
    })

    it('should toggle items on and off in multiple mode including deselecting the last remaining item', () => {
      const multiValue = new FieldValueInclude<string[]>({ multiple: true })

      multiValue.set('en')
      expect(multiValue.get()).toEqual(['en'])

      multiValue.set('ru')
      expect(multiValue.get()).toEqual(['en', 'ru'])

      multiValue.set('ru')
      expect(multiValue.get()).toEqual(['en'])

      // Deselecting the last remaining item ['en'] -> []
      multiValue.set('en')
      expect(multiValue.get()).toEqual([])
    })

    it('should clear value, reset flags, and forward clear/setValue to element safely', () => {
      const clearSpy = vi.fn()
      const setValueSpy = vi.fn()
      const elementMock = {
        clear: clearSpy,
        getElement: () => ref({ setValue: setValueSpy })
      } as unknown as FieldElementInclude

      const valueInclude = new FieldValueInclude({ value: 'init' }, () => elementMock)
      valueInclude.set('new-val')
      expect(setValueSpy).toHaveBeenCalledWith('new-val')

      valueInclude.setHasEdit(true)
      valueInclude.setFull(false)
      valueInclude.clear()

      expect(valueInclude.get()).toBeUndefined()
      expect(valueInclude.is()).toBe(false)
      expect(valueInclude.isFull.value).toBe(true)
      expect(clearSpy).toHaveBeenCalledTimes(1)

      // Tolerates undefined-returning element getter and non-function setValue
      const safeElement = new FieldValueInclude({ value: 'a' }, () => undefined)
      expect(() => {
        safeElement.set('b')
        safeElement.clear()
      }).not.toThrow()
    })

    it('should handle setByEvent, setByTarget, setByChecked, setByRadio, setValueByRadio, and null targets safely', () => {
      const valueInclude = new FieldValueInclude({ value: 'orig', valueVariant: 'v1' })

      const targetInput = document.createElement('input')
      targetInput.type = 'text'
      targetInput.value = 'event-input'

      valueInclude.setByEvent({ target: targetInput, hasEdit: true, isFull: false })
      expect(valueInclude.get()).toBe('event-input')
      expect(valueInclude.isValue()).toBe(true)
      expect(valueInclude.isFull.value).toBe(false)

      // Undefined hasEdit/isFull keys do not overwrite existing boolean flags
      valueInclude.setByEvent({ value: 'from-object', hasEdit: undefined, isFull: undefined })
      expect(valueInclude.get()).toBe('from-object')
      expect(valueInclude.isFull.value).toBe(false)

      valueInclude.setByEvent('from-primitive')
      expect(valueInclude.get()).toBe('from-primitive')

      const checkboxInput = document.createElement('input')
      checkboxInput.type = 'checkbox'
      checkboxInput.checked = true
      valueInclude.setByTarget(checkboxInput)
      expect(valueInclude.get()).toBe(true)

      valueInclude.setByChecked({ target: { checked: false } } as unknown as Event)
      expect(valueInclude.get()).toBe(false)

      valueInclude.setByRadio({ target: { checked: true, value: 'radio-1' } } as unknown as Event)
      expect(valueInclude.get()).toBe('radio-1')

      valueInclude.setByRadio({ target: { checked: false, value: 'radio-1' } } as unknown as Event)
      expect(valueInclude.get()).toBe('')

      valueInclude.setValueByRadio('v1')
      expect(valueInclude.get()).toBe(true)

      valueInclude.setToOriginal()
      expect(valueInclude.get()).toBe('orig')

      // Null targets do not throw
      expect(() => {
        valueInclude.setByTarget(null)
        valueInclude.setByChecked(new Event('change'))
        valueInclude.setByRadio(new Event('change'))
      }).not.toThrow()
    })
  })

  describe('Expose API & SSR isomorphism', () => {
    it('should expose value, getValue, setValue, and clear with dynamic isMultiple and isValueVariant', () => {
      const isMultiple = ref(false)
      const props = reactive<{ value?: unknown, multiple?: boolean, valueVariant?: string }>({
        value: true,
        multiple: true,
        valueVariant: 'option-a'
      })
      const valueInclude = new FieldValueInclude(
        props,
        undefined,
        undefined,
        isMultiple,
        () => props.valueVariant !== undefined
      )
      const exposed = valueInclude.expose()

      expect(exposed.getValue()).toBe('option-a')

      props.valueVariant = undefined
      expect(exposed.getValue()).toBe(true)

      props.valueVariant = 'option-b'
      exposed.setValue('option-b')
      expect(valueInclude.get()).toBe(true)
      expect(exposed.getValue()).toBe('option-b')

      exposed.setValue('other')
      expect(valueInclude.get()).toBe(false)
      expect(exposed.getValue()).toBeUndefined()

      props.valueVariant = undefined
      valueInclude.set('a')
      expect(valueInclude.get()).toBe('a')

      isMultiple.value = true
      valueInclude.set('b')
      expect(valueInclude.get()).toEqual(['a', 'b'])

      exposed.clear()
      expect(valueInclude.get()).toBeUndefined()
    })

    it('should render deterministically during SSR without leaking watchers', async () => {
      const TestComponent = defineComponent({
        setup() {
          const valueInclude = new FieldValueInclude<string>({ modelValue: 'ssr-text' })
          return () => h('div', `${valueInclude.string}:${valueInclude.length}`)
        }
      })

      const html = await renderToString(createSSRApp(TestComponent))
      expect(html).toBe('<div>ssr-text:8</div>')
    })
  })
})
