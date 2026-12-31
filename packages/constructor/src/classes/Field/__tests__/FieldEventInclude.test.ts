// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, nextTick, reactive, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import type { ConstrEmit } from '@dxtmisha/functional'

import type { FieldChangeInclude } from '../FieldChangeInclude'
import type { FieldFormInclude } from '../FieldFormInclude'
import type { FieldValidationInclude } from '../FieldValidationInclude'
import type { FieldValueInclude } from '../FieldValueInclude'
import { FieldEventInclude } from '../FieldEventInclude'

import type {
  FieldAllProps,
  FieldBasicEmits,
  FieldValidationItem
} from '../../../types/fieldTypes'

describe('FieldEventInclude', () => {
  let changeToSpy: ReturnType<typeof vi.fn<() => FieldChangeInclude>>
  let changeIsSpy: ReturnType<typeof vi.fn<() => boolean>>
  let mockChange: FieldChangeInclude

  let itemRef: ReturnType<typeof ref<unknown>>
  let itemByFullRef: ReturnType<typeof ref<unknown>>
  let setByEventSpy: ReturnType<typeof vi.fn<(eventValue: unknown) => FieldValueInclude>>
  let setByCheckedSpy: ReturnType<typeof vi.fn<(event: Event) => FieldValueInclude>>
  let setByRadioSpy: ReturnType<typeof vi.fn<(event: Event) => FieldValueInclude>>
  let clearSpy: ReturnType<typeof vi.fn<() => FieldValueInclude>>
  let setSpy: ReturnType<typeof vi.fn<(value: unknown) => FieldValueInclude>>
  let mockValue: FieldValueInclude

  let validationItemRef: ReturnType<typeof ref<FieldValidationItem>>
  let validationSetSpy: ReturnType<typeof vi.fn<(validation: Record<string, unknown> | FieldValidationItem) => FieldValidationInclude>>
  let mockValidation: FieldValidationInclude

  let formUpdateDataSpy: ReturnType<typeof vi.fn<(data?: FieldValidationItem, event?: InputEvent) => void>>
  let mockForm: FieldFormInclude

  let emitsCalls: Array<{ event: string, args: unknown[] }>
  let emitsSpy: ConstrEmit<FieldBasicEmits>

  const createInstance = (
    props: Readonly<FieldAllProps> = {},
    options?: {
      validation?: () => FieldValidationInclude | undefined
      emits?: ConstrEmit<FieldBasicEmits>
      form?: () => FieldFormInclude | undefined
    }
  ): FieldEventInclude => {
    const validationGetter = options && 'validation' in options
      ? options.validation
      : () => mockValidation
    const emitsHandler = options && 'emits' in options
      ? options.emits
      : emitsSpy
    const formGetter = options && 'form' in options
      ? options.form
      : () => mockForm

    return new FieldEventInclude(
      props,
      () => mockChange,
      () => mockValue,
      validationGetter,
      emitsHandler,
      formGetter
    )
  }

  beforeEach(() => {
    changeToSpy = vi.fn<() => FieldChangeInclude>()
    changeIsSpy = vi.fn<() => boolean>(() => true)
    mockChange = {
      to: changeToSpy,
      is: changeIsSpy
    } as unknown as FieldChangeInclude

    itemRef = ref<unknown>('raw-value')
    itemByFullRef = ref<unknown>('full-value')
    setByEventSpy = vi.fn<(eventValue: unknown) => FieldValueInclude>()
    setByCheckedSpy = vi.fn<(event: Event) => FieldValueInclude>()
    setByRadioSpy = vi.fn<(event: Event) => FieldValueInclude>()
    clearSpy = vi.fn<() => FieldValueInclude>()
    setSpy = vi.fn<(value: unknown) => FieldValueInclude>()
    mockValue = {
      item: itemRef,
      itemByFull: itemByFullRef,
      setByEvent: setByEventSpy,
      setByChecked: setByCheckedSpy,
      setByRadio: setByRadioSpy,
      clear: clearSpy,
      set: setSpy
    } as unknown as FieldValueInclude

    validationItemRef = ref<FieldValidationItem>({
      group: 'check',
      status: true,
      validationMessage: '',
      value: 'validated-value'
    })
    validationSetSpy = vi.fn<(validation: Record<string, unknown> | FieldValidationItem) => FieldValidationInclude>()
    mockValidation = {
      item: validationItemRef,
      set: validationSetSpy
    } as unknown as FieldValidationInclude

    formUpdateDataSpy = vi.fn<(data?: FieldValidationItem, event?: InputEvent) => void>()
    mockForm = {
      updateData: formUpdateDataSpy
    } as unknown as FieldFormInclude

    emitsCalls = []
    emitsSpy = ((event: string, ...args: unknown[]) => {
      emitsCalls.push({ event, args })
    }) as unknown as ConstrEmit<FieldBasicEmits>
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should preserve public method signatures and return types', () => {
      const eventInclude = createInstance()

      expectTypeOf(eventInclude.isEnabled()).toEqualTypeOf<boolean>()
      expectTypeOf(eventInclude.on(new Event('input'))).toEqualTypeOf<FieldEventInclude>()
      expectTypeOf(eventInclude.onAndChange(new Event('input'))).toEqualTypeOf<FieldEventInclude>()
      expectTypeOf(eventInclude.onInput).parameter(0).toEqualTypeOf<InputEvent | Event>()
      expectTypeOf(eventInclude.onValue).parameter(0).toEqualTypeOf<unknown>()
    })

    it('should report enabled state based on disabled and readonly flags', () => {
      const props = reactive<FieldAllProps>({})
      const eventInclude = createInstance(props)

      expect(eventInclude.isEnabled()).toBe(true)

      props.readonly = true
      expect(eventInclude.isEnabled()).toBe(false)

      props.readonly = false
      props.disabled = true
      expect(eventInclude.isEnabled()).toBe(false)

      props.disabled = false
      expect(eventInclude.isEnabled()).toBe(true)
    })

    it('should emit focus and blur events according to disabled and readonly rules', () => {
      const focusEvent = new FocusEvent('focus')
      const blurEvent = new FocusEvent('blur')

      const active = createInstance()
      active.onFocus(focusEvent)
      active.onBlur(blurEvent)

      expect(changeToSpy).toHaveBeenCalledTimes(1)
      expect(emitsCalls).toEqual([
        { event: 'focus', args: [focusEvent] },
        { event: 'blur', args: [blurEvent] }
      ])

      emitsCalls.length = 0
      changeToSpy.mockClear()

      const readonlyInstance = createInstance({ readonly: true })
      readonlyInstance.onFocus(focusEvent)
      readonlyInstance.onBlur(blurEvent)

      expect(changeToSpy).not.toHaveBeenCalled()
      expect(emitsCalls).toEqual([
        { event: 'focus', args: [focusEvent] },
        { event: 'blur', args: [blurEvent] }
      ])

      emitsCalls.length = 0
      changeToSpy.mockClear()

      const disabledInstance = createInstance({ disabled: true })
      disabledInstance.onFocus(focusEvent)
      disabledInstance.onBlur(blurEvent)

      expect(changeToSpy).not.toHaveBeenCalled()
      expect(emitsCalls).toEqual([])

      // Omitted optional FocusEvent argument
      const omittedEventInstance = createInstance()
      omittedEventInstance.onFocus()
      omittedEventInstance.onBlur()

      expect(changeToSpy).toHaveBeenCalledTimes(1)
      expect(emitsCalls).toEqual([
        { event: 'focus', args: [undefined] },
        { event: 'blur', args: [undefined] }
      ])
    })

    it('should handle onInput with native Event, InputEvent, and custom data payload', () => {
      const eventInclude = createInstance({ detail: { source: 'form' } })
      const inputEvent = new InputEvent('input')

      eventInclude.onInput(inputEvent)

      expect(validationSetSpy).toHaveBeenCalledWith(inputEvent)
      expect(setByEventSpy).toHaveBeenCalledWith(inputEvent)

      const expectedPayload: FieldValidationItem = {
        group: 'check',
        status: true,
        validationMessage: '',
        value: 'full-value',
        valueInput: 'raw-value',
        detail: { source: 'form' }
      }

      expect(emitsCalls).toEqual([
        { event: 'update:value', args: ['full-value'] },
        { event: 'update:modelValue', args: ['full-value'] },
        { event: 'input', args: [inputEvent, expectedPayload] },
        { event: 'inputLite', args: [expectedPayload] }
      ])

      validationSetSpy.mockClear()
      setByEventSpy.mockClear()
      emitsCalls.length = 0

      // When field is not yet marked changed, native input without custom data skips eager validation.set
      changeIsSpy.mockReturnValue(false)
      const plainEvent = new Event('input')
      eventInclude.onInput(plainEvent)

      expect(validationSetSpy).not.toHaveBeenCalled()
      expect(setByEventSpy).toHaveBeenCalledWith(plainEvent)

      // Custom data payload still triggers validation.set even before first blur
      const customData = { value: 'typed', isFull: true }
      eventInclude.onInput(plainEvent, customData)

      expect(validationSetSpy).toHaveBeenCalledWith(customData)
      expect(setByEventSpy).toHaveBeenCalledWith(customData)
    })

    it('should handle onChange with and without event argument', () => {
      const eventInclude = createInstance()
      const changeEvent = new Event('change')

      eventInclude.onChange(changeEvent)

      expect(validationSetSpy).toHaveBeenCalledWith(changeEvent)
      expect(changeToSpy).toHaveBeenCalledTimes(1)
      expect(emitsCalls.map(entry => entry.event)).toEqual(['change', 'changeLite'])
      expect(emitsCalls[0]?.args[0]).toBe(changeEvent)

      validationSetSpy.mockClear()
      changeToSpy.mockClear()
      emitsCalls.length = 0

      eventInclude.onChange()

      expect(validationSetSpy).not.toHaveBeenCalled()
      expect(changeToSpy).toHaveBeenCalledTimes(1)
      expect(emitsCalls.map(entry => entry.event)).toEqual(['change', 'changeLite'])
    })

    it('preserves the original keyboard event when clearing the field', () => {
      const eventInclude = createInstance()
      const event = new KeyboardEvent('keydown', { key: 'Enter' })

      eventInclude.onClear(event)

      expect(clearSpy).toHaveBeenCalledTimes(1)
      expect(emitsCalls.find(entry => entry.event === 'input')?.args[0]).toBe(event)
      expect(emitsCalls.find(entry => entry.event === 'change')?.args[0]).toBe(event)
    })

    it('should handle onSelect, onChecked, onRadio, and onClear by delegating to FieldValueInclude and emitting input + change', () => {
      const eventInclude = createInstance()

      const selectEvent = new Event('input')
      const selectData = { value: 'option-a' }
      eventInclude.onSelect(selectEvent, selectData)
      expect(setByEventSpy).toHaveBeenCalledWith(selectData)
      expect(emitsCalls.map(entry => entry.event)).toEqual([
        'update:value',
        'update:modelValue',
        'input',
        'inputLite',
        'change',
        'changeLite'
      ])

      setByEventSpy.mockClear()
      emitsCalls.length = 0
      eventInclude.onSelect(selectEvent)
      expect(setByEventSpy).toHaveBeenCalledWith(selectEvent)

      emitsCalls.length = 0
      const checkboxEvent = new Event('change')
      eventInclude.onChecked(checkboxEvent)
      expect(setByCheckedSpy).toHaveBeenCalledWith(checkboxEvent)
      expect(emitsCalls.map(entry => entry.event)).toContain('input')
      expect(emitsCalls.map(entry => entry.event)).toContain('change')

      emitsCalls.length = 0
      const radioEvent = new Event('change')
      eventInclude.onRadio(radioEvent)
      expect(setByRadioSpy).toHaveBeenCalledWith(radioEvent)
      expect(emitsCalls.map(entry => entry.event)).toContain('input')
      expect(emitsCalls.map(entry => entry.event)).toContain('change')

      emitsCalls.length = 0
      const clearEvent = new MouseEvent('click')
      eventInclude.onClear(clearEvent)
      expect(clearSpy).toHaveBeenCalledTimes(1)
      expect(emitsCalls.map(entry => entry.event)).toEqual([
        'update:value',
        'update:modelValue',
        'input',
        'inputLite',
        'change',
        'changeLite'
      ])
    })

    it('should update form data only when props.name is defined and form exists', () => {
      const named = createInstance({ name: 'email' })
      const inputEvent = new InputEvent('input')

      named.on(inputEvent)

      expect(formUpdateDataSpy).toHaveBeenCalledTimes(1)
      expect(formUpdateDataSpy).toHaveBeenCalledWith(
        expect.objectContaining({ value: 'full-value', valueInput: 'raw-value' }),
        inputEvent
      )

      formUpdateDataSpy.mockClear()

      const unnamed = createInstance({})
      unnamed.on(inputEvent)
      expect(formUpdateDataSpy).not.toHaveBeenCalled()
    })

    it('should preserve non-string, falsy, and multilingual values in model and event payloads', () => {
      const eventInclude = createInstance({ name: 'field', detail: { locale: 'vi' } })

      for (const sample of [0, false, '', 'tiếng Việt 🚀', 'Привет', ['a', 'b']]) {
        emitsCalls.length = 0
        formUpdateDataSpy.mockClear()

        itemByFullRef.value = sample
        itemRef.value = sample

        eventInclude.on(new Event('input'))

        expect(emitsCalls[0]).toEqual({ event: 'update:value', args: [sample] })
        expect(emitsCalls[1]).toEqual({ event: 'update:modelValue', args: [sample] })
        expect((emitsCalls[3]?.args[0] as FieldValidationItem).value).toEqual(sample)
        expect((emitsCalls[3]?.args[0] as FieldValidationItem).valueInput).toEqual(sample)
        expect(formUpdateDataSpy).toHaveBeenCalledWith(
          expect.objectContaining({ value: sample, valueInput: sample }),
          expect.any(Event)
        )
      }
    })
  })

  describe('Boundary values, falsy traps, and disabled/readonly guards', () => {
    it('should accept falsy values (0, empty string, false, null) in onValue and skip set only for undefined', () => {
      const eventInclude = createInstance()

      for (const value of [0, '', false, null]) {
        setSpy.mockClear()
        eventInclude.onValue(value)
        expect(setSpy).toHaveBeenCalledWith(value)
      }

      setSpy.mockClear()
      emitsCalls.length = 0
      eventInclude.onValue(undefined)
      expect(setSpy).not.toHaveBeenCalled()
      expect(emitsCalls.map(entry => entry.event)).toEqual([
        'update:value',
        'update:modelValue',
        'input',
        'inputLite',
        'change',
        'changeLite'
      ])
    })

    it('should ignore mutating handlers when disabled or readonly is true', () => {
      for (const props of [{ disabled: true }, { readonly: true }] as const) {
        const eventInclude = createInstance(props)
        const event = new InputEvent('input')

        eventInclude.onInput(event, { value: 'blocked' })
        eventInclude.onChange(event)
        eventInclude.onSelect(event, { value: 'blocked' })
        eventInclude.onChecked(event)
        eventInclude.onRadio(event)
        eventInclude.onClear(new MouseEvent('click'))
        eventInclude.onValue('blocked')
        expect(eventInclude.onAndChange(event)).toBe(eventInclude)

        expect(validationSetSpy).not.toHaveBeenCalled()
        expect(setByEventSpy).not.toHaveBeenCalled()
        expect(setByCheckedSpy).not.toHaveBeenCalled()
        expect(setByRadioSpy).not.toHaveBeenCalled()
        expect(clearSpy).not.toHaveBeenCalled()
        expect(setSpy).not.toHaveBeenCalled()
        expect(changeToSpy).not.toHaveBeenCalled()
        expect(emitsCalls).toEqual([])
      }
    })

    it('should handle omitted or undefined-returning validation, form, and emits safely', () => {
      const noDeps = createInstance(
        { name: 'fieldName' },
        {
          validation: undefined,
          emits: undefined,
          form: undefined
        }
      )

      expect(() => {
        noDeps.onInput(new InputEvent('input'))
        noDeps.onChange(new Event('change'))
        noDeps.onFocus(new FocusEvent('focus'))
        noDeps.onBlur(new FocusEvent('blur'))
      }).not.toThrow()

      const undefinedGetters = createInstance(
        { name: 'fieldName' },
        {
          validation: () => undefined,
          form: () => undefined
        }
      )

      undefinedGetters.onInput(new InputEvent('input'))
      undefinedGetters.onChange(new Event('change'))

      const inputLite = emitsCalls.find(entry => entry.event === 'inputLite')?.args[0] as FieldValidationItem
      expect(inputLite).toEqual({
        group: 'check',
        value: 'full-value',
        valueInput: 'raw-value',
        detail: undefined
      })
    })

    it('should omit validation payload for non-input/non-change event types in on()', () => {
      const eventInclude = createInstance()
      const customEvent = new FocusEvent('focus')

      eventInclude.on(customEvent, 'focus')

      const emittedData = emitsCalls[0]?.args[1] as FieldValidationItem
      expect(emittedData).toEqual({
        value: 'full-value',
        valueInput: 'raw-value',
        detail: undefined
      })
      expect(emitsCalls.map(entry => entry.event)).toEqual(['focus', 'focusLite'])
    })
  })

  describe('Lifecycle, watcher deduplication, and SSR safety', () => {
    it('should watch itemByFull after onMounted, deduplicate repeated mounts, and clean up on onUnmounted', async () => {
      const eventInclude = createInstance()

      eventInclude.onMounted()
      eventInclude.onMounted()

      itemByFullRef.value = 'updated-1'
      await nextTick()

      expect(emitsCalls).toEqual([
        { event: 'update:value', args: ['updated-1'] },
        { event: 'update:modelValue', args: ['updated-1'] }
      ])

      emitsCalls.length = 0
      eventInclude.stopWatch()

      itemByFullRef.value = 'updated-2'
      await nextTick()

      expect(emitsCalls).toEqual([])
    })

    it('should emit falsy values from itemByFull watcher and stop cleanly via stopAll()', async () => {
      const eventInclude = createInstance()
      eventInclude.onMounted()

      for (const sample of [0, false, '', undefined]) {
        emitsCalls.length = 0
        itemByFullRef.value = sample
        await nextTick()

        expect(emitsCalls).toEqual([
          { event: 'update:value', args: [sample] },
          { event: 'update:modelValue', args: [sample] }
        ])
      }

      emitsCalls.length = 0
      eventInclude.stopAll()

      itemByFullRef.value = 'after-stop-all'
      await nextTick()

      expect(emitsCalls).toEqual([])
    })

    it('should isolate state and emitted events across independent instances', () => {
      const secondEmitsCalls: Array<{ event: string, args: unknown[] }> = []
      const secondEmits = ((event: string, ...args: unknown[]) => {
        secondEmitsCalls.push({ event, args })
      }) as unknown as ConstrEmit<FieldBasicEmits>

      const first = createInstance({ disabled: true })
      const second = createInstance({ disabled: false }, { emits: secondEmits })

      expect(first.isEnabled()).toBe(false)
      expect(second.isEnabled()).toBe(true)

      first.onInput(new InputEvent('input'))
      second.onInput(new InputEvent('input'))

      expect(emitsCalls).toEqual([])
      expect(secondEmitsCalls.map(entry => entry.event)).toEqual([
        'update:value',
        'update:modelValue',
        'input',
        'inputLite'
      ])
    })

    it('should render safely during SSR without throwing or leaking watchers', async () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const TestComponent = defineComponent({
        setup() {
          const eventInclude = createInstance({ name: 'ssrField' })
          return () => h('div', String(eventInclude.isEnabled()))
        }
      })

      const html = await renderToString(createSSRApp(TestComponent))
      expect(html).toBe('<div>true</div>')
      expect(warnSpy).not.toHaveBeenCalled()
    })
  })
})

describe('FieldEventInclude.getConstrItem', () => {
  it('should pass emits and form through and resolve getters lazily', () => {
    const props = {}
    const get = vi.fn()
    const emits = vi.fn()
    const form = vi.fn()
    const description = FieldEventInclude.getConstrItem(props, get, emits, form)

    expect(description.item).toBe(FieldEventInclude)

    const [first, change, value, validation, emitsParameter, formParameter] = description.parameters()

    expect(first).toBe(props)
    expect(emitsParameter).toBe(emits)
    expect(formParameter).toBe(form)
    expect(get).not.toHaveBeenCalled()

    change()
    value()
    validation?.()
    expect(get.mock.calls).toEqual([['change'], ['value'], ['validation']])
  })
})
