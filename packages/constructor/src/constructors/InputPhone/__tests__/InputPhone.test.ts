// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, provide, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ButtonDesign } from '../../Button/ButtonDesign'
import { defaultsButton, type ButtonProps } from '../../Button/props'
import type { ButtonClasses, ButtonComponents, ButtonExpose } from '../../Button/types'

import { FieldDesign } from '../../Field/FieldDesign'
import { defaultsField, type FieldProps } from '../../Field/props'
import type { FieldClasses, FieldComponents, FieldExpose } from '../../Field/types'

import { FORM_NAME_ELEMENT, type FormElementRegistration } from '../../Form/basicTypes'

import { InputPhoneDialCodeDesign } from '../../InputPhoneDialCode/InputPhoneDialCodeDesign'
import { defaultsInputPhoneDialCode, type InputPhoneDialCodeProps } from '../../InputPhoneDialCode/props'
import type {
  InputPhoneDialCodeClasses,
  InputPhoneDialCodeComponents,
  InputPhoneDialCodeExpose
} from '../../InputPhoneDialCode/types'

import { MaskDesign } from '../../Mask/MaskDesign'
import { defaultsMask, type MaskProps } from '../../Mask/props'
import type { MaskClasses, MaskComponents, MaskExpose } from '../../Mask/types'

import { defaultsMenuCountry } from '../../MenuCountry/props'

import { InputPhoneDesign } from '../InputPhoneDesign'
import { defaultsInputPhone, type InputPhoneProps } from '../props'
import type {
  InputPhoneClasses,
  InputPhoneComponents,
  InputPhoneEmits,
  InputPhoneExpose,
  InputPhoneSlots
} from '../types'

const mountedCleanups: Array<() => void> = []

afterEach(() => {
  mountedCleanups.splice(0).reverse().forEach(unmount => unmount())
  document.body.innerHTML = ''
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
    return () => h('span', {
      ...attrs,
      'class': ['mock-icon', attrs.class],
      'data-icon': String(componentProps.icon ?? '')
    })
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
    warningMessage: String,
    warningId: String,
    validationMessage: String,
    validationId: String
  },
  setup(componentProps) {
    return () => {
      if (!componentProps.helperMessage && !componentProps.warningMessage && !componentProps.validationMessage) {
        return null
      }

      return h('div', {
        class: 'mock-field-message',
        id: componentProps.validationMessage
          ? componentProps.validationId
          : componentProps.warningMessage
            ? componentProps.warningId
            : componentProps.helperId
      }, componentProps.validationMessage || componentProps.warningMessage || componentProps.helperMessage)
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
    'warning',
    'warningMessage',
    'warningId',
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
  props: Object.keys(defaultsMask).concat([
    'name',
    'value',
    'valueDefault',
    'currency',
    'currencyHide',
    'fullOnly',
    'mask',
    'special',
    'match',
    'groupSave',
    'pattern',
    'check',
    'fraction',
    'type',
    'view',
    'inputAttrs',
    'language',
    'visible',
    'visiblePartly',
    'align',
    'dir',
    'modelValue'
  ]),
  emits: ['update:value', 'update:modelValue', 'input', 'inputLite', 'change', 'changeLite', 'focus', 'blur', 'reset', 'paste'],
  setup(componentProps, { emit, expose }) {
    const maskProps = componentProps as Readonly<MaskProps>
    const classesToken = computed<ConstrClasses>(() => ({
      main: {
        'd1-mask': true,
        [`d1-mask--dir--${maskProps.dir}`]: Boolean(maskProps.dir)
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

const RealButton = defineComponent({
  name: 'RealButton',
  inheritAttrs: false,
  props: Object.keys(defaultsButton).concat([
    'label',
    'icon',
    'iconTrailing',
    'iconTurn',
    'disabled',
    'readonly'
  ]),
  emits: ['click', 'clickLite'],
  setup(componentProps, { emit, expose }) {
    const classesToken = computed<ConstrClasses>(() => ({
      main: {
        'd1-button': true
      }
    }))

    const design = new ButtonDesign<
      ButtonComponents,
      ButtonExpose,
      ButtonClasses,
      ButtonProps
    >(
      'd1.button',
      componentProps as Readonly<ButtonProps>,
      {
        emits: emit as (...args: unknown[]) => void,
        classes: classesToken,
        components: {
          icon: MockIcon
        }
      }
    )

    expose(design.expose())
    return design.render()
  }
})

const MockMenuCountry = defineComponent({
  name: 'MockMenuCountry',
  props: {
    selected: [String, Array, Object],
    disabled: Boolean,
    highlightLengthStart: {
      type: Number,
      default: defaultsMenuCountry.highlightLengthStart
    },
    showSearch: {
      type: Boolean,
      default: defaultsMenuCountry.showSearch
    },
    filterMode: {
      type: Boolean,
      default: defaultsMenuCountry.filterMode
    }
  },
  emits: ['update:value', 'update:selected', 'click', 'window'],
  setup(componentProps, { emit, expose }) {
    const selectedList = computed(() => [
      {
        value: String(componentProps.selected ?? 'US'),
        label: String(componentProps.selected ?? 'US'),
        caption: componentProps.selected === 'RU' ? '+7' : componentProps.selected === 'DE' ? '+49' : '+1',
        icon: `flag-${String(componentProps.selected ?? 'US').toLowerCase()}`
      }
    ])

    expose({
      getOpen: () => false,
      getSelectedList: () => selectedList.value,
      toggle: vi.fn()
    })

    return () => h('div', {
      'class': 'mock-menu-country',
      'data-selected': String(componentProps.selected ?? ''),
      'data-disabled': String(Boolean(componentProps.disabled)),
      'data-search-props': JSON.stringify({
        highlightLengthStart: componentProps.highlightLengthStart,
        showSearch: componentProps.showSearch,
        filterMode: componentProps.filterMode
      })
    }, [
      h('button', {
        type: 'button',
        class: 'mock-select-de',
        onClick: (event: MouseEvent) => {
          emit('click', event, { type: 'click', value: 'DE', detail: undefined })
          emit('update:value', 'DE')
          emit('window', { id: 'win-1', element: document.createElement('div'), control: event.currentTarget, open: false })
        }
      }, 'DE')
    ])
  }
})

const RealInputPhoneDialCode = defineComponent({
  name: 'RealInputPhoneDialCode',
  inheritAttrs: false,
  props: {
    value: String,
    selected: {
      type: [String, Number, Boolean, Array],
      default: defaultsInputPhoneDialCode.selected
    },
    modelSelected: {
      type: [String, Number, Boolean, Array],
      default: defaultsInputPhoneDialCode.modelSelected
    },
    labelType: String,
    iconArrowDown: [String, Object],
    disabled: Boolean,
    readonly: Boolean,
    countryList: Array,
    highlightLengthStart: {
      type: Number,
      default: defaultsInputPhoneDialCode.highlightLengthStart
    },
    showSearch: {
      type: Boolean,
      default: defaultsInputPhoneDialCode.showSearch
    },
    filterMode: {
      type: Boolean,
      default: defaultsInputPhoneDialCode.filterMode
    },
    menuCountryAttrs: Object
  },
  emits: ['update:selected', 'update:modelSelected', 'update:value', 'click', 'clickLite', 'window'],
  setup(componentProps, { emit, expose }) {
    const classesToken = computed<ConstrClasses>(() => ({
      main: {
        'd1-inputPhoneDialCode': true
      }
    }))

    const design = new InputPhoneDialCodeDesign<
      InputPhoneDialCodeComponents,
      InputPhoneDialCodeExpose,
      InputPhoneDialCodeClasses,
      InputPhoneDialCodeProps
    >(
      'd1.inputPhoneDialCode',
      componentProps as Readonly<InputPhoneDialCodeProps>,
      {
        emits: emit as (...args: unknown[]) => void,
        classes: classesToken,
        components: {
          button: RealButton,
          menuCountry: MockMenuCountry
        }
      }
    )

    expose(design.expose())
    return design.render()
  }
})

/**
 * Mounts full InputPhone integration (InputPhoneDesign + InputPhone + FieldDesign + MaskDesign + InputPhoneDialCodeDesign) in jsdom.
 *
 * Монтирует полную интеграцию InputPhone (InputPhoneDesign + InputPhone + FieldDesign + MaskDesign + InputPhoneDialCodeDesign) в jsdom.
 */
async function mountInputPhone(
  initialProps: InputPhoneProps = {},
  slots: InputPhoneSlots = {},
  formContext?: FormElementRegistration
) {
  const props = reactive<InputPhoneProps>({
    ...(defaultsInputPhone as InputPhoneProps),
    ...initialProps
  })
  const emittedEvents: Array<{ type: string, args: unknown[] }> = []
  let exposed!: InputPhoneExpose

  const Inner = defineComponent({
    inheritAttrs: false,
    setup(_props, { expose }) {
      const classesToken = computed<ConstrClasses>(() => ({
        main: {
          'd1-inputPhone': true
        }
      }))

      const design = new InputPhoneDesign<
        InputPhoneComponents,
        InputPhoneExpose,
        InputPhoneClasses,
        InputPhoneProps
      >(
        'd1.inputPhone',
        props,
        {
          classes: classesToken,
          emits: (type: keyof InputPhoneEmits, ...args: unknown[]) => {
            emittedEvents.push({ type: String(type), args })
            if (type === 'update:modelValue') {
              props.modelValue = args[0] as string | undefined
            } else if (type === 'update:modelE164') {
              props.modelE164 = args[0] as string | undefined
            } else if (type === 'update:modelDigits') {
              props.modelDigits = args[0] as string | undefined
            }
          },
          components: {
            field: RealField,
            inputPhoneDialCode: RealInputPhoneDialCode,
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
    exposed,
    emittedEvents
  }
}

describe('InputPhone (Integration)', () => {
  it('should render full InputPhone DOM with Field, DialCode, Mask, and initialize default country prefix', async () => {
    const { container, exposed } = await mountInputPhone({
      label: 'Phone',
      countryDefault: 'US',
      helperMessage: 'Enter US phone'
    })

    expect(container.querySelector('.d1-inputPhone')).not.toBeNull()
    expect(container.querySelector('.d1-field__body__title__label__text')?.textContent).toBe('Phone')
    expect(container.querySelector('.mock-field-message')?.textContent).toBe('Enter US phone')
    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('US')
    expect(container.querySelector('.d1-mask')).not.toBeNull()
    expect(exposed.value.value).toBe('1')
    expect(exposed.getValue()).toBeUndefined()
  })

  it('should dynamically detect country from phone value and switch mask', async () => {
    const { container, exposed } = await mountInputPhone({
      countryDefault: 'US',
      modelValue: '79001234567'
    })

    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
    expect(exposed.getValue()).toBe('79001234567')

    exposed.setValue('4930123456')
    await nextTick()
    await nextTick()
    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('DE')
  })

  it('should render readonly DialCode flag when countryBlock is true and preserve country mask', async () => {
    const { container, exposed } = await mountInputPhone({
      countryDefault: 'DE',
      countryBlock: true,
      value: '30123456'
    })

    const dialCode = container.querySelector('.d1-inputPhoneDialCode')
    expect(dialCode).not.toBeNull()
    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('DE')
    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-disabled')).toBe('true')
    expect(container.querySelector('.d1-mask')).not.toBeNull()
    expect(exposed.getValue()).toBe('30123456')
  })

  it('should update value when user selects a country in DialCode and refocus input on window close', async () => {
    const { container, exposed, emittedEvents } = await mountInputPhone({
      countryDefault: 'US',
      modelValue: '1'
    })

    const selectDeButton = container.querySelector('.mock-select-de') as HTMLButtonElement
    expect(selectDeButton).not.toBeNull()
    selectDeButton.click()
    await nextTick()
    await nextTick()

    expect(exposed.value.value).toBe('49')
    expect(exposed.getValue()).toBeUndefined()
    expect(emittedEvents.some(event => event.type === 'update:modelValue' && event.args[0] === undefined)).toBe(true)
    const input = container.querySelector('.d1-mask input') as HTMLInputElement
    expect(document.activeElement).toBe(input)
  })

  it('should handle validation, clear, slots projection, and Form registration', async () => {
    const register = vi.fn()
    const updateData = vi.fn()
    const getValue = vi.fn()

    const { container, exposed } = await mountInputPhone(
      {
        name: 'contactPhone',
        countryDefault: 'RU',
        required: true,
        validationMessage: 'Phone is required',
        inputAttrs: {
          'data-custom-input': 'yes'
        }
      },
      {
        prefix: () => h('span', { class: 'slot-prefix' }, 'Tel:'),
        suffix: () => h('span', { class: 'slot-suffix' }, 'EXT')
      },
      {
        register,
        updateData,
        getValue
      }
    )

    expect(register).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-custom-input="yes"]')).not.toBeNull()
    expect(container.querySelector('.slot-prefix')?.textContent).toBe('Tel:')
    expect(container.querySelector('.slot-suffix')?.textContent).toBe('EXT')
    expect(exposed.checkValidity()).toBe(false)
    expect(exposed.getValidationMessage()).toBe('Phone is required')

    exposed.clear()
    await nextTick()
    expect(exposed.getValue()).toBeUndefined()
    expect(exposed.getDetail().isFull).toBe(false)
  })

  it('should render plain disabled/readonly input without Mask and keep accessible attributes', async () => {
    const { container } = await mountInputPhone({
      label: 'Locked phone',
      name: 'lockedPhone',
      value: '79001234567',
      disabled: true
    })

    expect(container.querySelector('.d1-mask')).toBeNull()
    const input = container.querySelector('input[data-input]') as HTMLInputElement
    expect(input).not.toBeNull()
    expect(input.disabled).toBe(true)
    expect(input.name).toBe('lockedPhone')
    expect(input.getAttribute('dir')).toBe('ltr')
    expect(input.getAttribute('inputmode')).toBe('tel')
    expect(input.value).toBe('+7-900-123-45-67')
  })

  it('should fail required validation on untouched bare prefix and pass after entering subscriber digits', async () => {
    const { container, exposed } = await mountInputPhone({
      countryDefault: 'RU',
      required: true,
      validationCode: {
        valueMissing: 'Phone is required'
      }
    })

    expect(exposed.value.value).toBe('7')
    expect(exposed.getValue()).toBeUndefined()
    expect(exposed.isChanged()).toBe(false)
    expect(exposed.checkValidity()).toBe(false)
    expect(exposed.getValidationMessage()).toBe('')

    const input = container.querySelector('.d1-mask input') as HTMLInputElement
    expect(input).not.toBeNull()
    input.dispatchEvent(new FocusEvent('blur'))
    await nextTick()
    expect(exposed.isChanged()).toBe(true)
    expect(exposed.getValidationMessage()).toBe('Phone is required')

    exposed.setValue('79001234567')
    await nextTick()
    expect(exposed.checkValidity()).toBe(true)
    expect(exposed.getValidationMessage()).toBe('')

    exposed.setValue('7')
    await nextTick()
    expect(exposed.checkValidity()).toBe(false)
    expect(exposed.getValidationMessage()).toBe('Phone is required')
  })

  it('should fail validation on partial phone input and show error after blur', async () => {
    const { container, exposed } = await mountInputPhone({
      countryDefault: 'RU',
      required: true,
      textInvalidPhone: 'Enter full phone number',
      validationCode: {
        valueMissing: 'Phone is required'
      }
    })

    const input = container.querySelector('.d1-mask input') as HTMLInputElement
    input.value = '+7-900-12'
    input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertReplacementText', data: '+7-900-12' }))
    await nextTick()

    expect(exposed.checkValidity()).toBe(false)

    input.dispatchEvent(new FocusEvent('blur'))
    await nextTick()

    expect(exposed.getValidationMessage()).toBe('Enter full phone number')
    expect(container.querySelector('.d1-field')?.classList.contains('d1-field--validation')).toBe(true)

    input.value = '+7-900-123-45-67'
    input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertReplacementText', data: '+7-900-123-45-67' }))
    await nextTick()

    expect(exposed.checkValidity()).toBe(true)
    expect(exposed.getValidationMessage()).toBe('')
    expect(container.querySelector('.d1-field')?.classList.contains('d1-field--validation')).toBe(false)
  })

  describe('Paste handling', () => {
    const dispatchPaste = (
      input: HTMLInputElement,
      text: string,
      selectionStart: number,
      selectionEnd: number = selectionStart
    ): ClipboardEvent => {
      input.focus()
      input.setSelectionRange(selectionStart, selectionEnd)

      const pasteEvent = new Event('paste', {
        bubbles: true,
        cancelable: true
      }) as ClipboardEvent

      Object.defineProperty(pasteEvent, 'clipboardData', {
        value: {
          getData: (type: string) => (type === 'text' ? text : '')
        }
      })

      input.dispatchEvent(pasteEvent)
      return pasteEvent
    }

    it('should detect full phone format when pasting without selection without dropping digits or duplicating prefix', async () => {
      const { container, exposed, emittedEvents } = await mountInputPhone({
        countryDefault: 'GB',
        value: ''
      })

      const input = container.querySelector('.d1-mask input') as HTMLInputElement
      expect(input).not.toBeNull()
      expect(input.value).toBe('+44-')

      const pasteEvent = dispatchPaste(input, '+7 (900) 123-45-67', input.value.length)
      await nextTick()
      await nextTick()

      expect(pasteEvent.defaultPrevented).toBe(true)
      expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
      expect(input.value).toBe('+7-900-123-45-67')
      expect(exposed.getValue()).toBe('+7-900-123-45-67')
      expect(emittedEvents.some(event => event.type === 'update:modelValue' && event.args[0] === '+7-900-123-45-67')).toBe(true)

      dispatchPaste(input, '+49 30 12345678', input.value.length)
      await nextTick()
      await nextTick()

      expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('DE')
      expect(input.value).toBe('+49-301-234-5678')
      expect(exposed.getValue()).toBe('+49-301-234-5678')
    })

    it('should use normal Mask paste behavior when there is a text selection', async () => {
      const { container } = await mountInputPhone({
        countryDefault: 'RU',
        value: '+7-900-123-45-67'
      })

      const input = container.querySelector('.d1-mask input') as HTMLInputElement
      expect(input.value).toBe('+7-900-123-45-67')

      dispatchPaste(input, '911', 3, 6)
      await nextTick()
      await nextTick()

      expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
      expect(input.value).toBe('+7-911-123-45-67')
    })

    it('should update modelValue when pasting full phone without selection into component bound with empty modelValue', async () => {
      const { container, exposed, emittedEvents } = await mountInputPhone({
        countryDefault: 'GB',
        modelValue: ''
      })

      const input = container.querySelector('.d1-mask input') as HTMLInputElement
      expect(input).not.toBeNull()

      const pasteEvent = dispatchPaste(input, '+7 (900) 123-45-67', input.value.length)
      await nextTick()
      await nextTick()

      expect(pasteEvent.defaultPrevented).toBe(true)
      expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
      expect(input.value).toBe('+7-900-123-45-67')
      expect(exposed.getValue()).toBe('+7-900-123-45-67')
      expect(emittedEvents.some(event => event.type === 'update:modelValue' && event.args[0] === '+7-900-123-45-67')).toBe(true)
    })

    it('should not duplicate country prefix when pasting full number after existing same-country prefix', async () => {
      const { container, exposed } = await mountInputPhone({
        countryDefault: 'RU',
        value: ''
      })

      const input = container.querySelector('.d1-mask input') as HTMLInputElement
      expect(input.value).toBe('+7-')

      dispatchPaste(input, '+7 (900) 123-45-67', input.value.length)
      await nextTick()
      await nextTick()

      expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
      expect(input.value).toBe('+7-900-123-45-67')
      expect(exposed.getValue()).toBe('+7-900-123-45-67')
    })

    it('should handle non-full trunk and local numbers pasted after prefix via Mask', async () => {
      const { container } = await mountInputPhone({
        countryDefault: 'RU',
        value: ''
      })

      const input = container.querySelector('.d1-mask input') as HTMLInputElement
      expect(input.value).toBe('+7-')

      dispatchPaste(input, '8 (900) 123-45-67', input.value.length)
      await nextTick()
      await nextTick()
      expect(input.value).toBe('+7-900-123-45-67')

      dispatchPaste(input, '9112223344', 3, input.value.length)
      await nextTick()
      await nextTick()
      expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
      expect(input.value).toBe('+7-911-222-33-44')
    })

    it('should respect countryBlock while still preventing same-country prefix duplication', async () => {
      const { container, exposed } = await mountInputPhone({
        countryDefault: 'RU',
        countryBlock: true,
        modelValue: ''
      })

      const input = container.querySelector('.d1-mask input') as HTMLInputElement
      expect(input.value).toBe('+7-')

      dispatchPaste(input, '+7 (900) 123-45-67', input.value.length)
      await nextTick()
      await nextTick()
      expect(input.value).toBe('+7-900-123-45-67')
      expect(exposed.getValue()).toBe('+7-900-123-45-67')

      dispatchPaste(input, '+84 91 234 5678', input.value.length)
      await nextTick()
      await nextTick()
      expect(input.value.startsWith('+7-')).toBe(true)
    })

    it('should update country and mask when selecting a filled +84 phone completely and pasting a full Russian number', async () => {
      const { container, exposed } = await mountInputPhone({
        countryDefault: 'VN',
        modelValue: '84912345678'
      })

      const input = container.querySelector('.d1-mask input') as HTMLInputElement
      expect(input.value).toBe('+84-91-2345-678')
      expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('VN')

      const pasteEvent = dispatchPaste(input, '+7 (900) 123-45-67', 0, input.value.length)
      await nextTick()
      await nextTick()

      expect(pasteEvent.defaultPrevented).toBe(true)
      expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
      expect(input.value).toBe('+7-900-123-45-67')
      expect(exposed.getValue()).toBe('+7-900-123-45-67')
    })

    it('should replace leading +8 with +7 when Russia is selected and pasting a full 8... number', async () => {
      const { container, exposed } = await mountInputPhone({
        countryDefault: 'RU',
        modelValue: '79001234567'
      })

      const input = container.querySelector('.d1-mask input') as HTMLInputElement
      expect(input.value).toBe('+7-900-123-45-67')

      const pasteEvent = dispatchPaste(input, '+89023343333', 0, input.value.length)
      await nextTick()
      await nextTick()

      expect(pasteEvent.defaultPrevented).toBe(true)
      expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
      expect(input.value).toBe('+7-902-334-33-33')
      expect(exposed.getValue()).toBe('+7-902-334-33-33')
    })
  })

  it('should lock dial code selector for countryReadonly and single-country lists while keeping input editable', async () => {
    const { container: roContainer } = await mountInputPhone({
      countryDefault: 'RU',
      countryReadonly: true,
      modelValue: '79001234567',
      inputPhoneDialCodeAttrs: {
        iconArrowDown: 'expand_more'
      }
    })

    const roInput = roContainer.querySelector('.d1-mask input') as HTMLInputElement
    expect(roContainer.querySelector('.d1-inputPhoneDialCode')).not.toBeNull()
    expect(roContainer.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
    expect(roContainer.querySelector('.mock-menu-country')?.getAttribute('data-disabled')).toBe('true')
    expect(roInput.readOnly).toBe(false)

    const { container: singleContainer } = await mountInputPhone({
      countryDefault: 'RU',
      modelValue: '79001234567',
      inputPhoneDialCodeAttrs: {
        iconArrowDown: 'expand_more',
        menuCountryAttrs: {
          list: ['RU']
        }
      }
    })

    expect(singleContainer.querySelector('.d1-inputPhoneDialCode')).not.toBeNull()
    expect(singleContainer.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
    expect(singleContainer.querySelector('.mock-menu-country')?.getAttribute('data-disabled')).toBe('true')
  })

  it('should display warning state and message without failing form validity', async () => {
    const { container, exposed } = await mountInputPhone({
      countryDefault: 'RU',
      modelValue: '79001234567',
      warning: true,
      warningMessage: 'Phone from legacy profile needs confirmation'
    })

    const fieldRoot = container.querySelector('.d1-field')
    const messageElement = container.querySelector('.mock-field-message')
    expect(fieldRoot?.classList.contains('d1-field--warning')).toBe(true)
    expect(fieldRoot?.classList.contains('d1-field--validation')).toBe(false)
    expect(messageElement?.textContent).toBe('Phone from legacy profile needs confirmation')
    expect(exposed.checkValidity()).toBe(true)
  })

  it('should emit focus and blur events with FocusEvent in interactive and readonly modes', async () => {
    const { container, emittedEvents } = await mountInputPhone({
      countryDefault: 'XK',
      modelValue: '38344123456'
    })

    const input = container.querySelector('.d1-mask input') as HTMLInputElement
    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('XK')
    expect(input.value).toBe('+383-44-123-456')

    input.dispatchEvent(new FocusEvent('focus'))
    input.dispatchEvent(new FocusEvent('blur'))
    await nextTick()

    const focusEvents = emittedEvents.filter(event => event.type === 'focus')
    const blurEvents = emittedEvents.filter(event => event.type === 'blur')
    expect(focusEvents).toHaveLength(1)
    expect(focusEvents[0]?.args[0]).toBeInstanceOf(FocusEvent)
    expect(blurEvents).toHaveLength(1)
    expect(blurEvents[0]?.args[0]).toBeInstanceOf(FocusEvent)

    const { container: readonlyContainer, emittedEvents: readonlyEmitted } = await mountInputPhone({
      countryDefault: 'RU',
      readonly: true,
      modelValue: '79001234567'
    })

    const readonlyInput = readonlyContainer.querySelector('input') as HTMLInputElement
    readonlyInput.dispatchEvent(new FocusEvent('focus'))
    readonlyInput.dispatchEvent(new FocusEvent('blur'))
    await nextTick()

    expect(readonlyEmitted.some(event => event.type === 'focus' && event.args[0] instanceof FocusEvent)).toBe(true)
    expect(readonlyEmitted.some(event => event.type === 'blur' && event.args[0] instanceof FocusEvent)).toBe(true)
  })

  it('should support two-way v-model:country and update:country / update:modelCountry emits', async () => {
    const { container, props, emittedEvents, exposed } = await mountInputPhone({
      country: 'DE'
    })

    const input = container.querySelector('.d1-mask input') as HTMLInputElement
    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('DE')
    expect(input.value).toBe('+49-')

    // Typing a Russian phone emits update:country and update:modelCountry with 'RU'
    input.value = '+79001234567'
    input.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    await nextTick()

    expect(emittedEvents.some(event => event.type === 'update:country' && event.args[0] === 'RU')).toBe(true)
    expect(emittedEvents.some(event => event.type === 'update:modelCountry' && event.args[0] === 'RU')).toBe(true)
    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')

    // Updating country prop externally switches dial code and phone prefix
    props.country = 'VN'
    await nextTick()
    await nextTick()

    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('VN')
    expect(input.value).toBe('+84-')
    expect(exposed.getValue()).toBeUndefined()

    // Selecting country in DialCode emits update:country with 'DE'
    const selectDeButton = container.querySelector('.mock-select-de') as HTMLButtonElement
    selectDeButton.click()
    await nextTick()
    await nextTick()

    expect(emittedEvents.some(event => event.type === 'update:country' && event.args[0] === 'DE')).toBe(true)
    expect(emittedEvents.some(event => event.type === 'update:modelCountry' && event.args[0] === 'DE')).toBe(true)
    expect(input.value).toBe('+49-')
  })

  it('should enforce top-level countryList across menu, country detection, paste, and validation', async () => {
    const { container, exposed } = await mountInputPhone({
      countryList: ['RU', 'BY'],
      countryDefault: 'US',
      textInvalidPhone: 'Country not allowed'
    })

    const input = container.querySelector('.d1-mask input') as HTMLInputElement
    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
    expect(input.value).toBe('+7-')
    expect(exposed.getValue()).toBeUndefined()

    // Typing a disallowed German number keeps RU flag and fails validation
    exposed.setValue('+49-301-234-5678')
    await nextTick()
    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
    expect(exposed.checkValidity()).toBe(false)

    // Typing an allowed Belarusian number switches to BY and passes validation
    exposed.setValue('+375-29-123-45-67')
    await nextTick()
    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('BY')
    expect(exposed.getValue()).toBe('+375-29-123-45-67')
    expect(exposed.checkValidity()).toBe(true)

    // Single-country countryList locks dialCode selector while keeping flag visible
    const { container: singleContainer } = await mountInputPhone({
      countryList: ['RU']
    })
    expect(singleContainer.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('RU')
    expect(singleContainer.querySelector('.mock-menu-country')?.getAttribute('data-disabled')).toBe('true')
  })

  it('should forward showSearch=true, filterMode=false, and highlightLengthStart=1 through InputPhoneDialCode to MenuCountry by default and allow overrides', async () => {
    const { container, props } = await mountInputPhone({
      countryDefault: 'RU',
      inputPhoneDialCodeAttrs: {
        menuCountryAttrs: {
          list: ['RU', 'BY']
        }
      }
    })

    const getSearchProps = () => JSON.parse(
      container.querySelector('.mock-menu-country')?.getAttribute('data-search-props') || '{}'
    )

    expect(getSearchProps()).toEqual({
      highlightLengthStart: 1,
      showSearch: true,
      filterMode: false
    })

    props.inputPhoneDialCodeAttrs = {
      showSearch: false,
      filterMode: true,
      highlightLengthStart: 2,
      menuCountryAttrs: {
        list: ['RU', 'BY']
      }
    }
    await nextTick()
    expect(getSearchProps()).toEqual({
      highlightLengthStart: 2,
      showSearch: false,
      filterMode: true
    })
  })

  it('should deduplicate country prefix on autofill insertReplacementText in full InputPhone+Mask integration', async () => {
    const { container, exposed } = await mountInputPhone({
      countryDefault: 'RU'
    })

    const input = container.querySelector('.d1-mask input') as HTMLInputElement
    expect(input.getAttribute('autocomplete')).toBe('tel')
    expect(input.value).toBe('+7-')

    input.value = '+7-79001234567'
    input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertReplacementText', data: null }))
    await nextTick()
    await nextTick()

    expect(input.value).toBe('+7-900-123-45-67')
    expect(exposed.getValue()).toBe('+7-900-123-45-67')
    expect(exposed.checkValidity()).toBe(true)
  })

  it('should support country-specific phoneMatch validation and expose phone context in detail and getDetail()', async () => {
    const { container, exposed, emittedEvents } = await mountInputPhone({
      countryDefault: 'LV',
      phoneMatch: {
        LV: ({ phone }) => Boolean(phone?.startsWith('2')) || 'Latvian mobile must start with 2',
        RO: /^7/
      }
    })

    const input = container.querySelector('.d1-mask input') as HTMLInputElement

    const bareDetail = exposed.getDetail()
    expect(bareDetail.item?.value).toBe('LV')
    expect(bareDetail.item?.info?.phone).toBe(371)
    expect(bareDetail.phone).toBe('')
    expect(bareDetail.full).toBe('371')
    expect(bareDetail.isFull).toBe(false)

    // Invalid Latvian landline (+371-61-234-567) via input fails country-specific phoneMatch and emits detail
    input.value = '+371-61-234-567'
    input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertReplacementText', data: null }))
    await nextTick()
    await nextTick()
    const failedDetail = exposed.getDetail()
    expect(failedDetail.item?.value).toBe('LV')
    expect(failedDetail.phone).toBe('61234567')
    expect(failedDetail.full).toBe('37161234567')
    expect(failedDetail.format).toBe('+371-61-234-567')
    expect(failedDetail.isFull).toBe(true)
    expect(exposed.checkValidity()).toBe(false)
    expect(exposed.getValidationMessage()).toBe('Latvian mobile must start with 2')

    const failedInputLite = emittedEvents
      .filter(entry => entry.type === 'inputLite')
      .at(-1)?.args[0] as { detail?: Record<string, unknown>, status?: boolean, validationMessage?: string } | undefined

    expect(failedInputLite?.status).toBe(false)
    expect(failedInputLite?.validationMessage).toBe('Latvian mobile must start with 2')
    expect(failedInputLite?.detail).toMatchObject({
      phone: '61234567',
      full: '37161234567',
      format: '+371-61-234-567',
      isFull: true
    })

    // Valid Latvian mobile (+371-21-234-567) passes validation and emits detail in inputLite
    input.value = '+371-21-234-567'
    input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertReplacementText', data: null }))
    await nextTick()
    await nextTick()
    expect(exposed.checkValidity()).toBe(true)
    expect(exposed.getValidationMessage()).toBe('')
    const validDetail = exposed.getDetail()
    expect(validDetail.item?.value).toBe('LV')
    expect(validDetail.phone).toBe('21234567')
    expect(validDetail.full).toBe('37121234567')
    expect(validDetail.format).toBe('+371-21-234-567')
    expect(validDetail.isFull).toBe(true)

    const lastInputLite = emittedEvents
      .filter(entry => entry.type === 'inputLite')
      .at(-1)?.args[0] as { detail?: Record<string, unknown>, status?: boolean } | undefined

    expect(lastInputLite?.status).toBe(true)
    expect(lastInputLite?.detail).toMatchObject({
      phone: '21234567',
      full: '37121234567',
      format: '+371-21-234-567',
      isFull: true
    })
  })

  it('should support formatOutput (mask | e164 | digits) and dedicated v-model:e164 / v-model:digits', async () => {
    const { container, props, exposed, emittedEvents } = await mountInputPhone({
      countryDefault: 'RU',
      formatOutput: 'e164'
    })

    const input = container.querySelector('.d1-mask input') as HTMLInputElement
    expect(exposed.getValue()).toBeUndefined()

    // Autofill/input emits E.164 in v-model and getValue() while keeping masked DOM input
    input.value = '+7-900-123-45-67'
    input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertReplacementText', data: null }))
    await nextTick()
    await nextTick()

    expect(input.value).toBe('+7-900-123-45-67')
    expect(exposed.getValue()).toBe('+79001234567')
    expect(props.modelValue).toBe('+79001234567')
    expect(props.modelE164).toBe('+79001234567')
    expect(props.modelDigits).toBe('79001234567')
    expect(emittedEvents.some(event => event.type === 'update:e164' && event.args[0] === '+79001234567')).toBe(true)
    expect(emittedEvents.some(event => event.type === 'update:digits' && event.args[0] === '79001234567')).toBe(true)

    // Switch formatOutput dynamically to 'digits' and 'mask'
    props.formatOutput = 'digits'
    await nextTick()
    expect(exposed.getValue()).toBe('79001234567')
    expect(props.modelValue).toBe('79001234567')

    props.formatOutput = 'mask'
    await nextTick()
    expect(exposed.getValue()).toBe('+7-900-123-45-67')
    expect(props.modelValue).toBe('+7-900-123-45-67')

    // Two-way update via modelE164 updates DOM, country, and digits model
    props.modelE164 = '+4930123456'
    await nextTick()
    await nextTick()
    expect(container.querySelector('.mock-menu-country')?.getAttribute('data-selected')).toBe('DE')
    expect(props.modelDigits).toBe('4930123456')

    // Clear resets model outputs to undefined
    exposed.clear()
    await nextTick()
    expect(exposed.getValue()).toBeUndefined()
    expect(exposed.getDetail().isFull).toBe(false)
    expect(props.modelE164).toBeUndefined()
    expect(props.modelDigits).toBeUndefined()
  })

  it('should preserve dial code digits rejected by the previous country within-mask when switching to Jamaica (+1-876) or Ukraine (+380)', async () => {
    const { container, props, exposed } = await mountInputPhone({
      country: 'RU'
    })

    const input = container.querySelector('.d1-mask input') as HTMLInputElement
    expect(input.value).toBe('+7-')

    // Switching from RU (within: '8', mask ~ rejects '8') to JM (+1-876) must preserve '8'
    props.country = 'JM'
    await nextTick()
    await nextTick()
    expect(input.value).toBe('+1-876-')

    // Switching from DE (within: '0', mask = rejects '0') to UA (+380) must preserve '0'
    props.country = 'DE'
    await nextTick()
    await nextTick()
    expect(input.value).toBe('+49-')

    props.country = 'UA'
    await nextTick()
    await nextTick()
    expect(input.value).toBe('+380-')

    // Imperative setValue back to the country's default prefix must also reset the mask
    exposed.setValue('79001234567')
    await nextTick()
    await nextTick()
    expect(input.value).toBe('+7-900-123-45-67')

    exposed.setValue('7')
    await nextTick()
    expect(input.value).toBe('+7-')
  })

  it('should keep optional InputPhone valid without error when switching to an alternative dial subcode (DO +1-829)', async () => {
    const { container, props, exposed } = await mountInputPhone({
      countryDefault: 'VN',
      value: '84912345678'
    })

    const input = container.querySelector('.d1-mask input') as HTMLInputElement
    expect(input.value).toBe('+84-91-2345-678')

    // Switch to Dominican Republic alternative subcode +1-829 (bare prefix)
    props.country = 'DO'
    await nextTick()
    exposed.setValue('1829')
    await nextTick()
    await nextTick()

    expect(container.querySelector('.d1-mask')?.getAttribute('dir')).toBeNull()
    expect(container.querySelector('.d1-mask')?.classList.contains('d1-mask--dir--ltr')).toBe(true)
    expect(input.value).toBe('+1-829-')
    expect(exposed.getValue()).toBeUndefined()
    expect(exposed.checkValidity()).toBe(true)
    expect(exposed.getValidationMessage()).toBe('')
    expect(container.querySelector('.d1-field')?.classList.contains('d1-field--validation')).toBe(false)
  })

  it('should restore default dial prefix and clear isFull when modelValue resets to empty string', async () => {
    const { container, props, exposed } = await mountInputPhone({
      countryDefault: 'US',
      modelValue: '+1-202-555-0147'
    })

    const input = container.querySelector('.d1-mask input') as HTMLInputElement
    expect(input.value).toBe('+1-202-555-0147')
    expect(exposed.getDetail().isFull).toBe(true)

    props.modelValue = ''
    await nextTick()
    expect(input.value).toBe('+1-')
    expect(exposed.getDetail().isFull).toBe(false)

    await nextTick()
    expect(input.value).toBe('+1-')
    expect(exposed.getDetail().isFull).toBe(false)
    expect(exposed.getValue()).toBeUndefined()
  })
})
