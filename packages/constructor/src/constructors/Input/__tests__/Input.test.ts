// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, provide, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { FieldDesign } from '../../Field/FieldDesign'
import { defaultsField, type FieldProps } from '../../Field/props'
import type { FieldClasses, FieldComponents, FieldExpose } from '../../Field/types'

import { MaskDesign } from '../../Mask/MaskDesign'
import { defaultsMask, type MaskProps } from '../../Mask/props'
import type { MaskClasses, MaskComponents, MaskExpose } from '../../Mask/types'

import { FORM_NAME_ELEMENT, type FormElementRegistration } from '../../Form/basicTypes'

import { InputDesign } from '../InputDesign'
import { defaultsInput, type InputProps } from '../props'
import type { InputClasses, InputComponents, InputEmits, InputExpose, InputSlots } from '../types'

const mountedCleanups: Array<() => void> = []

afterEach(() => {
  mountedCleanups.splice(0).reverse().forEach(unmount => unmount())
  vi.restoreAllMocks()
})

const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    icon: [String, Object],
    iconActive: [String, Object],
    active: Boolean,
    disabled: Boolean,
    ariaLabel: String
  },
  setup(componentProps, { attrs }) {
    return () => h('button', {
      'type': 'button',
      'disabled': componentProps.disabled,
      'class': 'mock-icon',
      ...attrs,
      'aria-label': componentProps.ariaLabel,
      'data-active': String(Boolean(componentProps.active))
    }, String(componentProps.active && componentProps.iconActive ? componentProps.iconActive : (componentProps.icon ?? '')))
  }
})

const MockFieldLabel = defineComponent({
  name: 'MockFieldLabel',
  props: {
    label: [String, Number],
    for: String
  },
  setup(componentProps) {
    return () => h('label', {
      class: 'mock-field-label',
      for: componentProps.for
    }, String(componentProps.label ?? ''))
  }
})

const MockFieldMessage = defineComponent({
  name: 'MockFieldMessage',
  props: {
    helperMessage: String,
    helperId: String,
    validationMessage: String,
    validationId: String
  },
  setup(componentProps) {
    return () => {
      if (!componentProps.helperMessage && !componentProps.validationMessage) {
        return null
      }

      return h('div', {
        class: 'mock-field-message',
        id: componentProps.validationMessage ? componentProps.validationId : componentProps.helperId
      }, componentProps.validationMessage || componentProps.helperMessage)
    }
  }
})

const MockProgress = defineComponent({
  name: 'MockProgress',
  props: {
    visible: Boolean
  },
  setup(componentProps) {
    return () => componentProps.visible
      ? h('span', { class: 'mock-progress' }, 'loading')
      : null
  }
})

const RealField = defineComponent({
  name: 'RealField',
  inheritAttrs: false,
  props: Object.keys(defaultsField).concat([
    'label',
    'prefix',
    'suffix',
    'caption',
    'helperMessage',
    'validationMessage',
    'required',
    'readonly',
    'disabled',
    'loading',
    'forceShowMessage',
    'cancel',
    'cancelShow',
    'counterShow',
    'counter',
    'maxlength',
    'icon',
    'iconTurn',
    'iconHide',
    'iconDir',
    'iconPalette',
    'iconTrailing',
    'iconTrailingTurnOnly',
    'iconTrailingDirOnly',
    'iconTrailingPalette',
    'iconAttrs',
    'align',
    'arrowCarousel',
    'arrowStepper',
    'arrowAlign',
    'disabledPrevious',
    'disabledNext',
    'isValue',
    'value',
    'isSkeleton',
    'fieldLabelAttrs',
    'fieldMessageAttrs',
    'fieldCounterAttrs',
    'id',
    'classic',
    'outlined',
    'filled',
    'tonal',
    'basic',
    'boxed',
    'counterTop',
    'iconArrowLeft',
    'iconArrowRight',
    'iconPlus',
    'iconMinus',
    'iconClose',
    'detail'
  ]),
  emits: ['click', 'clickLite', 'keydown'],
  setup(componentProps, { emit, expose }) {
    const classesToken = computed<ConstrClasses>(() => ({
      main: {
        'd1-field': true,
        'd1-field--isValue': Boolean((componentProps as Readonly<FieldProps>).isValue)
      }
    }))

    const design = new FieldDesign<
      FieldComponents,
      FieldExpose,
      FieldClasses,
      FieldProps
    >(
      'd1.field',
      componentProps as Readonly<FieldProps>,
      {
        emits: emit as (...args: unknown[]) => void,
        classes: classesToken,
        components: {
          icon: MockIcon,
          fieldLabel: MockFieldLabel,
          fieldMessage: MockFieldMessage,
          progress: MockProgress
        }
      }
    )

    expose(design.expose())
    return design.render()
  }
})

const RealMask = defineComponent({
  name: 'RealMask',
  inheritAttrs: false,
  props: {
    name: String,
    value: [String, Number],
    valueDefault: [String, Number],
    currency: String,
    currencyHide: Boolean,
    fullOnly: Boolean,
    mask: [String, Array, Object],
    special: {
      type: [String, Array, Object],
      default: defaultsMask.special
    },
    match: {
      type: [String, RegExp],
      default: defaultsMask.match
    },
    groupSave: {
      type: Boolean,
      default: defaultsMask.groupSave
    },
    pattern: [String, RegExp, Function, Object],
    check: [String, RegExp, Function, Object],
    fraction: [Number, String, Boolean],
    type: {
      type: String,
      default: defaultsMask.type
    },
    view: {
      type: String,
      default: defaultsMask.view
    },
    inputAttrs: Object,
    language: String,
    visible: {
      type: Boolean,
      default: defaultsMask.visible
    },
    visiblePartly: Boolean,
    align: String,
    dir: String,
    modelValue: [String, Number]
  },
  emits: ['update:value', 'update:modelValue', 'input', 'inputLite', 'change', 'changeLite', 'focus', 'blur', 'keydown', 'keyup', 'beforeinput', 'paste', 'reset'],
  setup(componentProps, { emit, expose }) {
    const classesToken = computed<ConstrClasses>(() => ({
      main: {
        'd1-mask': true
      }
    }))

    const design = new MaskDesign<
      MaskComponents,
      MaskExpose,
      MaskClasses,
      MaskProps
    >(
      'd1.mask',
      componentProps as Readonly<MaskProps>,
      {
        emits: emit as (...args: unknown[]) => void,
        classes: classesToken
      }
    )

    expose(design.expose())
    return design.render()
  }
})

/**
 * Mounts full Input integration (InputDesign + Input + FieldDesign + MaskDesign) in jsdom.
 *
 * Монтирует полную интеграцию Input (InputDesign + Input + FieldDesign + MaskDesign) в jsdom.
 * @param initialProps initial input properties / начальные свойства ввода
 * @param slots slot implementations / реализации слотов
 * @param formContext optional parent form registration / необязательная регистрация в родительской форме
 * @returns container, reactive props, emitted events, exposed API, and unmount callback / контейнер, реактивные свойства, события, API и функция размонтирования
 */
async function mountInput(
  initialProps: InputProps = {},
  slots: InputSlots = {},
  formContext?: FormElementRegistration
) {
  const props = reactive<InputProps>({
    ...(defaultsInput as InputProps),
    ...initialProps
  })
  const emittedEvents: Array<{ type: string, args: unknown[] }> = []
  let exposed!: InputExpose

  const Inner = defineComponent({
    inheritAttrs: false,
    setup(_props, { expose }) {
      const classesToken = computed<ConstrClasses>(() => ({
        main: {
          'd1-input': true
        }
      }))

      const design = new InputDesign<
        InputComponents,
        InputExpose,
        InputClasses,
        InputProps
      >(
        'd1.input',
        props,
        {
          classes: classesToken,
          emits: (type: keyof InputEmits, ...args: unknown[]) => {
            emittedEvents.push({ type: String(type), args })
            if (type === 'update:modelValue') {
              props.modelValue = args[0] as string | number | undefined
            }
          },
          components: {
            field: RealField,
            mask: RealMask
          }
        }
      )

      exposed = design.expose()
      expose(exposed)
      return design.render()
    }
  })

  const Host = defineComponent({
    setup() {
      if (formContext) {
        provide(FORM_NAME_ELEMENT, formContext)
      }
      return () => h(Inner, {}, slots as Record<string, () => unknown>)
    }
  })

  const container = document.createElement('div')
  document.body.appendChild(container)
  const app = createApp(Host)
  app.mount(container)
  mountedCleanups.push(() => {
    app.unmount()
    container.remove()
  })
  await nextTick()

  return {
    container,
    props,
    emittedEvents,
    exposed
  }
}

describe('Input (integration)', () => {
  describe('Basic input, v-model, and events', () => {
    it('should render native input inside Field, update v-model on input/change, and clear on cancel button', async () => {
      const { container, props, emittedEvents } = await mountInput({
        label: 'Full Name',
        placeholder: 'John Doe',
        cancel: 'auto',
        modelValue: 'Alice'
      })

      const input = container.querySelector('input') as HTMLInputElement
      expect(input).not.toBeNull()
      expect(input.value).toBe('Alice')
      expect(input.placeholder).toBe('John Doe')

      input.value = 'Bob'
      input.dispatchEvent(new Event('input', { bubbles: true }))
      await nextTick()

      expect(props.modelValue).toBe('Bob')
      expect(emittedEvents.some(event => event.type === 'input')).toBe(true)
      expect(emittedEvents.some(event => event.type === 'inputLite')).toBe(true)

      input.dispatchEvent(new Event('change', { bubbles: true }))
      await nextTick()
      expect(emittedEvents.some(event => event.type === 'change')).toBe(true)

      const cancelButton = container.querySelector('[data-event-type="cancel"]') as HTMLButtonElement
      expect(cancelButton).not.toBeNull()
      cancelButton.click()
      await nextTick()

      expect(props.modelValue).toBeUndefined()
      expect(input.value).toBe('')
    })

    it('should handle numeric 0 and negative values with stepper arrows', async () => {
      const { container, props } = await mountInput({
        type: 'number',
        arrow: 'auto',
        step: 2,
        max: 4,
        modelValue: 0
      })

      const field = container.querySelector('.d1-field') as HTMLElement
      const input = container.querySelector('input') as HTMLInputElement
      expect(input.value).toBe('0')
      expect(field.classList.contains('d1-field--isValue')).toBe(true)

      const nextButton = container.querySelector('[data-event-type="next"]') as HTMLButtonElement
      const previousButton = container.querySelector('[data-event-type="previous"]') as HTMLButtonElement
      expect(nextButton).not.toBeNull()
      expect(previousButton).not.toBeNull()

      nextButton.click()
      await nextTick()
      expect(props.modelValue).toBe('2')

      previousButton.click()
      await nextTick()
      expect(props.modelValue).toBe('0')

      previousButton.click()
      await nextTick()
      expect(props.modelValue).toBe('-2')
    })

    it('should not emit input/change when disabled or readonly', async () => {
      const { container, emittedEvents } = await mountInput({
        disabled: true,
        modelValue: 'locked'
      })

      const input = container.querySelector('input') as HTMLInputElement
      expect(input.disabled).toBe(true)

      input.value = 'hacked'
      input.dispatchEvent(new Event('input', { bubbles: true }))
      await nextTick()

      expect(emittedEvents.filter(event => event.type === 'input')).toEqual([])
    })
  })

  describe('Password visibility toggle', () => {
    it('should toggle input type between password and text and update ariaLabel', async () => {
      const { container } = await mountInput({
        type: 'password',
        iconVisibility: 'eye',
        iconVisibilityOff: 'eye-off',
        textShow: 'Show password',
        textHide: 'Hide password'
      })

      const input = container.querySelector('input') as HTMLInputElement
      expect(input.type).toBe('password')

      const trailingButton = container.querySelector('[data-event-type="icon-trailing"]') as HTMLButtonElement
      expect(trailingButton).not.toBeNull()
      expect(trailingButton.getAttribute('aria-label')).toBe('Show password')

      trailingButton.click()
      await nextTick()

      expect(input.type).toBe('text')
      expect(trailingButton.getAttribute('aria-label')).toBe('Hide password')

      trailingButton.click()
      await nextTick()
      expect(input.type).toBe('password')
      expect(trailingButton.getAttribute('aria-label')).toBe('Show password')
    })
  })

  describe('Validation, match, Mask, and Form integration', () => {
    it('should validate required/pattern/match constraints and update validationMessage after blur', async () => {
      const externalInput = document.createElement('input')
      externalInput.name = 'master-password'
      externalInput.value = 'secret123'
      document.body.appendChild(externalInput)
      mountedCleanups.push(() => externalInput.remove())

      const { container, exposed } = await mountInput({
        match: '[name="master-password"]',
        textEntriesMatch: 'Passwords do not match',
        modelValue: 'different'
      })

      expect(exposed.isChanged()).toBe(true)
      expect(exposed.checkValidity()).toBe(false)
      expect(exposed.getValidationMessage()).toBe('Passwords do not match')

      const input = container.querySelector('input') as HTMLInputElement
      input.dispatchEvent(new Event('blur'))
      await nextTick()

      expect(container.querySelector('.mock-field-message')?.textContent).toBe('Passwords do not match')

      exposed.setValue('secret123')
      await nextTick()
      expect(exposed.checkValidity()).toBe(true)
      expect(exposed.getValidationMessage()).toBe('')
    })

    it('should integrate with Mask when mask prop is specified and clear cleanly', async () => {
      const { container, exposed } = await mountInput({
        mask: '***-***',
        modelValue: '123456'
      })

      const maskRoot = container.querySelector('.d1-mask')
      expect(maskRoot).not.toBeNull()

      const input = container.querySelector('input') as HTMLInputElement
      expect(input.value).toBe('123-456')

      exposed.clear()
      await nextTick()
      expect(exposed.getValue()).toBeUndefined()
    })

    it('should handle number-format clear, typing without leading zeros, Delete key, partial echo preservation, and stepper sync', async () => {
      vi.useFakeTimers()

      try {
        const typeKey = async (input: HTMLInputElement, key: string): Promise<void> => {
          input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
          input.dispatchEvent(new InputEvent('beforeinput', { data: key, bubbles: true }))
          await nextTick()
          vi.runAllTimers()
          await nextTick()
        }

        const pressDeleteKey = async (input: HTMLInputElement, key: 'Backspace' | 'Delete'): Promise<void> => {
          input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
          input.dispatchEvent(new InputEvent('beforeinput', {
            inputType: key === 'Backspace' ? 'deleteContentBackward' : 'deleteContentForward',
            bubbles: true
          }))
          await nextTick()
          vi.runAllTimers()
          await nextTick()
        }

        const { container: ruContainer, props: ruProps } = await mountInput({
          type: 'number-format',
          language: 'ru-RU',
          fraction: '3',
          arrow: 'auto',
          modelValue: 987654.321
        })

        const ruInput = ruContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
        const ruPrevious = ruContainer.querySelector<HTMLButtonElement>('[data-event-type="previous"]')!
        const ruNext = ruContainer.querySelector<HTMLButtonElement>('[data-event-type="next"]')!

        expect(ruInput.value).toBe('987\u00A0654,321')
        ruInput.dispatchEvent(new FocusEvent('focus'))

        // Select all + Backspace clears without materializing '0'
        ruInput.setSelectionRange(0, ruInput.value.length)
        await pressDeleteKey(ruInput, 'Backspace')
        expect(ruInput.value).toBe('0,000')
        expect(ruInput.selectionStart).toBe(0)
        expect(ruProps.modelValue).toBeUndefined()
        expect(ruContainer.querySelector('.d1-mask')?.classList.contains('d1-mask--value')).toBe(false)

        // Typing digits right after clearing produces 123,000 (not 01,023)
        await typeKey(ruInput, '1')
        await typeKey(ruInput, '2')
        await typeKey(ruInput, '3')
        expect(ruInput.value).toBe('123,000')
        expect(ruProps.modelValue).toBe('123.0')

        // Transitioning with ',' enters the fraction group cleanly
        await typeKey(ruInput, ',')
        await typeKey(ruInput, '4')
        await typeKey(ruInput, '5')
        expect(ruInput.value).toBe('123,450')
        expect(ruProps.modelValue).toBe('123.45')

        // Select all + Delete clears cleanly
        ruInput.setSelectionRange(0, ruInput.value.length)
        await pressDeleteKey(ruInput, 'Delete')
        expect(ruInput.value).toBe('0,000')
        expect(ruProps.modelValue).toBeUndefined()

        // Steppers restore isFull=true and update v-model instead of staying empty
        ruPrevious.click()
        await nextTick()
        expect(ruInput.value).toBe('-1,000')
        expect(ruProps.modelValue).toBe('-1')

        ruPrevious.click()
        await nextTick()
        expect(ruInput.value).toBe('-2,000')
        expect(ruProps.modelValue).toBe('-2')

        ruNext.click()
        await nextTick()
        expect(ruInput.value).toBe('-1,000')
        expect(ruProps.modelValue).toBe('-1')

        ruNext.click()
        await nextTick()
        expect(ruInput.value).toBe('0,000')
        expect(ruProps.modelValue).toBe('0')

        // Delete at index 0 before '-' removes negative sign cleanly
        ruPrevious.click()
        await nextTick()
        expect(ruInput.value).toBe('-1,000')
        ruInput.setSelectionRange(0, 0)
        await pressDeleteKey(ruInput, 'Delete')
        expect(ruInput.value).toBe('1,000')
        expect(ruProps.modelValue).toBe('1.0')

        // Deleting integer digit when fraction is present preserves fraction despite echoed undefined modelValue
        const { container: enContainer, props: enProps } = await mountInput({
          type: 'number-format',
          language: 'en-US',
          fraction: 2,
          modelValue: 5.23
        })

        const enInput = enContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
        enInput.dispatchEvent(new FocusEvent('focus'))
        enInput.setSelectionRange(0, 0)
        await pressDeleteKey(enInput, 'Delete')
        expect(enInput.value).toBe('0.23')
        expect(enProps.modelValue).toBeUndefined()

        // Typing '9' restores integer part without having lost '.23'
        enInput.setSelectionRange(0, 0)
        await typeKey(enInput, '9')
        expect(enInput.value).toBe('9.23')
        expect(enProps.modelValue).toBe('9.23')

        // Dynamic Fraction clear + typing
        const { container: dynamicContainer } = await mountInput({
          type: 'number-format',
          language: 'en-US',
          fraction: true,
          value: '9876.5432'
        })

        const dynamicInput = dynamicContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
        dynamicInput.dispatchEvent(new FocusEvent('focus'))
        dynamicInput.setSelectionRange(0, dynamicInput.value.length)
        await pressDeleteKey(dynamicInput, 'Backspace')
        expect(dynamicInput.value).toBe('0.0')

        await typeKey(dynamicInput, '1')
        await typeKey(dynamicInput, '2')
        await typeKey(dynamicInput, '3')
        expect(dynamicInput.value).toBe('123.0')

        await typeKey(dynamicInput, '.')
        await typeKey(dynamicInput, '4')
        await typeKey(dynamicInput, '5')
        expect(dynamicInput.value).toBe('123.45')

        dynamicInput.setSelectionRange(0, dynamicInput.value.length)
        await pressDeleteKey(dynamicInput, 'Delete')
        expect(dynamicInput.value).toBe('0.0')
      } finally {
        vi.useRealTimers()
      }
    })

    it('should register and push updateData into parent Form context when name is provided', async () => {
      const registerSpy = vi.fn()
      const updateDataSpy = vi.fn()

      const { container } = await mountInput(
        { name: 'username', modelValue: 'neo' },
        {},
        {
          getValue: () => undefined,
          register: registerSpy,
          updateData: updateDataSpy
        }
      )

      expect(registerSpy).toHaveBeenCalledTimes(1)
      expect(registerSpy).toHaveBeenCalledWith(expect.objectContaining({
        name: 'username'
      }))

      const input = container.querySelector('input') as HTMLInputElement
      input.value = 'trinity'
      input.dispatchEvent(new Event('input', { bubbles: true }))
      await nextTick()

      expect(updateDataSpy).toHaveBeenCalled()
    })

    it('should ignore checkbox and radio types and render text input', async () => {
      const { container: checkboxContainer } = await mountInput({ type: 'checkbox' })
      expect((checkboxContainer.querySelector('input') as HTMLInputElement).type).toBe('text')

      const { container: radioContainer } = await mountInput({ type: 'radio' })
      expect((radioContainer.querySelector('input') as HTMLInputElement).type).toBe('text')
    })

    it('should emit focus and blur events on plain, masked, and readonly inputs and ignore disabled inputs', async () => {
      const { container, emittedEvents } = await mountInput({ modelValue: 'abc' })
      const input = container.querySelector('input') as HTMLInputElement

      input.dispatchEvent(new FocusEvent('focus'))
      input.dispatchEvent(new FocusEvent('blur'))
      await nextTick()

      expect(emittedEvents.some(item => item.type === 'focus')).toBe(true)
      expect(emittedEvents.some(item => item.type === 'blur')).toBe(true)

      const { container: maskContainer, emittedEvents: maskEmitted } = await mountInput({ mask: '***-***', modelValue: '123456' })
      const maskInput = maskContainer.querySelector('input') as HTMLInputElement

      maskInput.dispatchEvent(new FocusEvent('focus'))
      maskInput.dispatchEvent(new FocusEvent('blur'))
      await nextTick()

      expect(maskEmitted.some(item => item.type === 'focus')).toBe(true)
      expect(maskEmitted.some(item => item.type === 'blur')).toBe(true)

      const { container: readonlyContainer, emittedEvents: readonlyEmitted, exposed: readonlyExposed } = await mountInput({
        required: true,
        readonly: true
      })
      const readonlyInput = readonlyContainer.querySelector('input') as HTMLInputElement

      expect(readonlyExposed.isChanged()).toBe(false)
      readonlyInput.dispatchEvent(new FocusEvent('focus'))
      readonlyInput.dispatchEvent(new FocusEvent('blur'))
      await nextTick()

      expect(readonlyExposed.isChanged()).toBe(false)
      expect(readonlyEmitted.some(item => item.type === 'focus')).toBe(true)
      expect(readonlyEmitted.some(item => item.type === 'blur')).toBe(true)
      expect(readonlyContainer.querySelector('.mock-field-message')?.textContent ?? '').toBe('')

      const { container: disabledContainer, emittedEvents: disabledEmitted } = await mountInput({
        disabled: true
      })
      const disabledInput = disabledContainer.querySelector('input') as HTMLInputElement

      disabledInput.dispatchEvent(new FocusEvent('focus'))
      disabledInput.dispatchEvent(new FocusEvent('blur'))
      await nextTick()

      expect(disabledEmitted.some(item => item.type === 'focus')).toBe(false)
      expect(disabledEmitted.some(item => item.type === 'blur')).toBe(false)
    })

    it('should integrate object mask currency config without FieldTypeInclude override and forward form attribute to hidden mask input', async () => {
      const { container } = await mountInput({
        mask: {
          type: 'currency',
          currency: 'EUR',
          language: 'en-US'
        },
        name: 'price',
        form: 'checkout-form',
        modelValue: '150.50'
      })

      const visibleInput = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
      const hiddenInput = container.querySelector<HTMLInputElement>('input[type="hidden"]')!

      expect(visibleInput.value).toBe('€150.50')
      expect(hiddenInput.getAttribute('name')).toBe('price')
      expect(hiddenInput.getAttribute('form')).toBe('checkout-form')
      expect(visibleInput.getAttribute('form')).toBe('checkout-form')
    })

    it('should prevent partial or invalid mask inputs from leaking into v-model while preserving visible input and zero-decimal currency values', async () => {
      vi.useFakeTimers()

      try {
        // 1. Partial invalid group paste must not leak into v-model
        const { container: partialContainer, props: partialProps, exposed: partialExposed } = await mountInput({
          mask: {
            mask: 'AAA-***',
            special: {
              'A': { match: /[a-z]/, pattern: 'ok' },
              '*': { match: /[0-9]/ }
            }
          }
        })
        const partialInput = partialContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
        partialInput.dispatchEvent(new FocusEvent('focus'))
        partialInput.setSelectionRange(0, 0)

        for (const key of ['b', 'a', 'd']) {
          partialInput.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
          partialInput.dispatchEvent(new InputEvent('beforeinput', { data: key, bubbles: true }))
          await nextTick()
          vi.runAllTimers()
          await nextTick()
        }

        expect(partialInput.value).toBe('bad-')
        expect(partialExposed.checkValidity()).toBe(false)
        expect(partialExposed.getValue()).toBeUndefined()
        expect(partialProps.modelValue).toBeUndefined()

        // 2. Editing a valid date to an invalid rollover date ('02/30/2023') drops v-model to undefined without clearing input
        const { container: dateContainer, props: dateProps, exposed: dateExposed } = await mountInput({
          type: 'date',
          language: 'en-US',
          modelValue: '2023-02-28'
        })
        const dateInput = dateContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
        expect(dateInput.value).toBe('02/28/2023')
        expect(dateProps.modelValue).toBe('2023-02-28')

        dateInput.dispatchEvent(new FocusEvent('focus'))
        dateInput.setSelectionRange(3, 5)
        for (const key of ['3', '0']) {
          dateInput.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
          dateInput.dispatchEvent(new InputEvent('beforeinput', { data: key, bubbles: true }))
          await nextTick()
          vi.runAllTimers()
          await nextTick()
        }

        expect(dateInput.value).toBe('02/30/2023')
        expect(dateExposed.checkValidity()).toBe(false)
        expect(dateProps.modelValue).toBeUndefined()

        // Fixing back to valid date restores v-model cleanly
        dateInput.setSelectionRange(3, 5)
        for (const key of ['2', '7']) {
          dateInput.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
          dateInput.dispatchEvent(new InputEvent('beforeinput', { data: key, bubbles: true }))
          await nextTick()
          vi.runAllTimers()
          await nextTick()
        }

        expect(dateInput.value).toBe('02/27/2023')
        expect(dateExposed.checkValidity()).toBe(true)
        expect(dateProps.modelValue).toBe('2023-02-27')

        // 3. Global check mismatch after valid full input resets v-model to undefined without erasing user input
        const { container: checkContainer, props: checkProps, exposed: checkExposed } = await mountInput({
          mask: {
            mask: '***-***',
            check: '^[A-Z]{3}-[0-9]{3}$',
            special: {
              '*': { match: /[0-9A-Z]/ }
            }
          },
          modelValue: 'ABC-123'
        })
        const checkInput = checkContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
        expect(checkInput.value).toBe('ABC-123')
        expect(checkProps.modelValue).toBe('ABC-123')

        checkInput.dispatchEvent(new FocusEvent('focus'))
        checkInput.setSelectionRange(0, 1)
        checkInput.dispatchEvent(new KeyboardEvent('keydown', { key: '1', bubbles: true }))
        checkInput.dispatchEvent(new InputEvent('beforeinput', { data: '1', bubbles: true }))
        await nextTick()
        vi.runAllTimers()
        await nextTick()

        expect(checkInput.value).toBe('1BC-123')
        expect(checkExposed.checkValidity()).toBe(false)
        expect(checkProps.modelValue).toBeUndefined()

        // 4. Zero-decimal currency Input emits clean integer v-model without .0
        const { container: vndContainer, props: vndProps } = await mountInput({
          type: 'currency',
          currency: 'VND',
          language: 'vi-VN',
          modelValue: '150000'
        })
        const vndInput = vndContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
        vndInput.dispatchEvent(new FocusEvent('focus'))
        vndInput.setSelectionRange(7, 7)
        vndInput.dispatchEvent(new KeyboardEvent('keydown', { key: '5', bubbles: true }))
        vndInput.dispatchEvent(new InputEvent('beforeinput', { data: '5', bubbles: true }))
        await nextTick()
        vi.runAllTimers()
        await nextTick()

        expect(vndProps.modelValue).toBe('1500005')
      } finally {
        vi.useRealTimers()
      }
    })
  })

  describe('Slots projection', () => {
    it('should project leading and trailing slots into Field', async () => {
      const { container } = await mountInput(
        {},
        {
          leading: () => h('span', { class: 'slot-leading' }, 'L'),
          trailing: () => h('span', { class: 'slot-trailing' }, 'R')
        }
      )

      expect(container.querySelector('.slot-leading')?.textContent).toBe('L')
      expect(container.querySelector('.slot-trailing')?.textContent).toBe('R')
    })
  })
})
