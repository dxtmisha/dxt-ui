// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, ref, type App, type Slots } from 'vue'

import { InputCodeDesign } from '../InputCodeDesign'
import type { InputCodeProps } from '../props'
import type { InputCodeClasses, InputCodeComponents, InputCodeExpose } from '../types'
import { InputCodeItemDesign } from '../../InputCodeItem/InputCodeItemDesign'
import type { InputCodeItemProps } from '../../InputCodeItem/props'
import type {
  InputCodeItemClasses,
  InputCodeItemComponents,
  InputCodeItemExpose
} from '../../InputCodeItem/types'

const InputCodeItemWrapper = defineComponent({
  inheritAttrs: false,
  props: {
    disabled: { type: Boolean, default: false },
    success: { type: Boolean, default: false },
    error: { type: Boolean, default: false },
    hide: { type: Boolean, default: false },
    isSkeleton: { type: Boolean, default: false },
    move: { type: Boolean, default: true },
    name: { type: String, default: undefined },
    index: { type: [Number, String], default: 0 },
    value: { type: [String, Number], default: '' },
    autocomplete: { type: String, default: 'one-time-code' },
    match: { type: [RegExp, String], default: '[0-9]' },
    inputMode: { type: String, default: 'numeric' },
    placeholder: { type: String, default: undefined },
    tabindex: { type: [Number, String], default: undefined },
    textSymbol: { type: String, default: undefined }
  },
  emits: ['focus', 'input', 'paste', 'backspace'],
  setup(props, { attrs, emit, expose }) {
    const design = new InputCodeItemDesign<
      InputCodeItemComponents,
      InputCodeItemExpose,
      InputCodeItemClasses,
      InputCodeItemProps
    >(
      'd1.inputCodeItem',
      props as Readonly<InputCodeItemProps>,
      {
        emits: emit as never,
        classes: computed(() => ({
          main: { 'd1-inputCodeItem': true },
          input: 'd1-inputCodeItem__input',
          sub: 'd1-inputCodeItem__sub'
        })),
        attrs
      } as never
    )

    expose(design.expose())
    return design.render()
  }
})

const FieldLabelStub = defineComponent({
  props: {
    label: { type: [String, Number], default: undefined },
    labelId: { type: String, default: undefined },
    loading: { type: Boolean, default: false }
  },
  setup(props, { slots }) {
    return () => h(
      'label',
      { 'class': 'd1-fieldLabel', 'data-loading': String(Boolean(props.loading)) },
      [
        (props.label !== undefined && props.label !== '') || slots.label
          ? h('span', { id: props.labelId, class: 'd1-fieldLabel__label' }, slots.label ? slots.label() : String(props.label))
          : null
      ]
    )
  }
})

const FieldMessageStub = defineComponent({
  props: {
    helperMessage: { type: String, default: undefined },
    warningMessage: { type: String, default: undefined },
    validationMessage: { type: String, default: undefined },
    helperId: { type: String, default: undefined },
    warningId: { type: String, default: undefined },
    validationId: { type: String, default: undefined }
  },
  setup(props) {
    return () => h(
      'div',
      {
        class: 'd1-fieldMessage',
        id: props.validationId || props.helperId || props.warningId
      },
      props.validationMessage || props.warningMessage || props.helperMessage
    )
  }
})

describe('InputCode (Integration)', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
    vi.restoreAllMocks()
  })

  const mountInputCode = (
    props: InputCodeProps = {},
    attrs: Record<string, unknown> = {},
    slots?: Slots | Record<string, () => unknown>
  ) => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const exposedRef = ref<InputCodeExpose | undefined>()
    const emitted: Record<string, unknown[][]> = {}
    const recordEmit = (name: string, ...args: unknown[]) => {
      if (!emitted[name]) {
        emitted[name] = []
      }
      emitted[name].push(args)
    }

    const Component = defineComponent({
      inheritAttrs: false,
      props: {
        length: { type: Number, default: 4 },
        value: { type: String, default: undefined },
        modelValue: { type: String, default: undefined },
        label: { type: [String, Number], default: undefined },
        labelId: { type: String, default: undefined },
        helperMessage: { type: String, default: undefined },
        warningMessage: { type: String, default: undefined },
        validationMessage: { type: String, default: undefined },
        validation: { type: Boolean, default: false },
        success: { type: Boolean, default: false },
        loading: { type: Boolean, default: false },
        disabled: { type: Boolean, default: false },
        hide: { type: Boolean, default: false },
        isSkeleton: { type: Boolean, default: false },
        match: { type: [RegExp, String], default: '[0-9]' },
        name: { type: String, default: undefined }
      },
      emits: ['update:value', 'update:modelValue', 'input'],
      setup(componentProps, { emit, expose }) {
        const design = new InputCodeDesign<
          InputCodeComponents,
          InputCodeExpose,
          InputCodeClasses,
          InputCodeProps
        >(
          'd1.inputCode',
          componentProps as Readonly<InputCodeProps>,
          {
            emits: (name, value) => {
              recordEmit(name, value)
              emit(name, value)
            },
            classes: computed(() => ({
              main: {
                'd1-inputCode': true,
                'd1-inputCode--validation': Boolean(componentProps.validation)
              },
              context: 'd1-inputCode__context'
            })),
            components: {
              inputCodeItem: InputCodeItemWrapper as never,
              fieldLabel: FieldLabelStub as never,
              fieldMessage: FieldMessageStub as never
            }
          }
        )

        expose(design.expose())
        return design.render()
      }
    })

    const app = createApp({
      render: () => h(Component as never, { ...props, ...attrs, ref: exposedRef }, slots as never)
    })

    app.mount(container)
    mountedApps.push({ app, container })

    return {
      container,
      rootElement: container.firstElementChild as HTMLElement,
      exposed: exposedRef,
      emitted
    }
  }

  it('should render group container with default 4 items, matching aria-labelledby and aria-describedby, without stealing focus on mount', async () => {
    const { rootElement } = mountInputCode(
      {
        label: 'PIN code',
        helperMessage: 'Enter 4 digits',
        validationMessage: 'Wrong PIN'
      },
      {
        id: 'custom-code',
        class: 'extra-code-class'
      }
    )

    await nextTick()

    expect(document.activeElement).toBe(document.body)
    expect(rootElement.getAttribute('role')).toBe('group')
    expect(rootElement.getAttribute('id')).toBe('custom-code')
    expect(rootElement.classList.contains('d1-inputCode')).toBe(true)
    expect(rootElement.classList.contains('extra-code-class')).toBe(true)

    const labelSpan = rootElement.querySelector('.d1-fieldLabel__label')
    const labelledby = rootElement.getAttribute('aria-labelledby')
    expect(labelledby).toBeTruthy()
    expect(labelSpan?.getAttribute('id')).toBe(labelledby)
    expect(labelSpan?.textContent).toBe('PIN code')

    expect(rootElement.getAttribute('aria-describedby')).toBeTruthy()
    expect(rootElement.querySelector('.d1-fieldMessage')?.textContent).toBe('Wrong PIN')

    const inputs = rootElement.querySelectorAll('.d1-inputCodeItem input')
    expect(inputs.length).toBe(4)
    expect(inputs[0]?.getAttribute('aria-invalid')).toBe('true')
  })

  it('keeps Backspace on the previous digit after each v-model round trip without duplicate model emissions', async () => {
    const model = ref('4291')
    const { rootElement, exposed, emitted } = mountInputCode({}, {
      get 'modelValue'() {
        return model.value
      },
      'onUpdate:modelValue': (value: string) => {
        model.value = value
      }
    })
    await nextTick()

    const inputs = Array.from(rootElement.querySelectorAll<HTMLInputElement>('.d1-inputCodeItem input'))
    expect(document.activeElement).toBe(document.body)

    exposed.value?.toFocus()
    expect(document.activeElement).toBe(inputs[3])

    for (const code of ['429', '42']) {
      document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', {
        key: 'Backspace',
        bubbles: true,
        cancelable: true
      }))
      await nextTick()
      expect(model.value).toBe(code)
      expect(inputs.map(input => input.value).join('')).toBe(code)
      expect(document.activeElement).toBe(inputs[code.length - 1])
    }

    expect(emitted['update:modelValue']).toEqual([['429'], ['42']])
    expect(emitted['update:value']).toEqual([['429'], ['42']])
    expect(emitted.input).toEqual([['429'], ['42']])

    // External model update does not fire reverse emissions or steal focus
    model.value = '7788'
    await nextTick()
    expect(inputs.map(input => input.value).join('')).toBe('7788')
    expect(emitted['update:modelValue']).toEqual([['429'], ['42']])
  })

  it('removes only the targeted digit and emits one input and one model update per deletion without a truncated prefix', async () => {
    const { rootElement, exposed, emitted } = mountInputCode({ value: '1023' })
    await nextTick()
    const inputs = Array.from(rootElement.querySelectorAll<HTMLInputElement>('.d1-inputCodeItem input'))
    const press = (input: HTMLInputElement) => input.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'Backspace',
      bubbles: true,
      cancelable: true
    }))

    inputs[1]!.focus()
    inputs[1]!.select()
    expect(press(inputs[1]!)).toBe(false)
    await nextTick()
    expect(inputs.map(input => input.value)).toEqual(['1', '2', '3', ''])
    expect(document.activeElement).toBe(inputs[0])
    expect(exposed.value?.getValue()).toBe('123')
    expect(emitted['update:modelValue']).toEqual([['123']])
    expect(emitted.input).toEqual([['123']])

    inputs[3]!.focus()
    expect(press(inputs[3]!)).toBe(false)
    expect(document.activeElement).toBe(inputs[2])
    expect(inputs.map(input => input.value)).toEqual(['1', '2', '3', ''])
    expect(press(inputs[2]!)).toBe(false)
    expect(press(inputs[1]!)).toBe(false)
    await nextTick()
    expect(inputs.map(input => input.value)).toEqual(['1', '', '', ''])
    expect(emitted.input).toEqual([['123'], ['12'], ['1']])
    expect(emitted['update:modelValue']).toEqual([['123'], ['12'], ['1']])
    expect(exposed.value?.getValue()).toBe('1')
  })

  it('should support custom length, typing across cells, and synchronized exposed set/reset/focus methods', async () => {
    const { rootElement, exposed, emitted } = mountInputCode({
      length: 6,
      value: '12'
    })

    await nextTick()

    const inputs = rootElement.querySelectorAll<HTMLInputElement>('.d1-inputCodeItem input')
    expect(inputs.length).toBe(6)
    expect(inputs[0]?.value).toBe('1')
    expect(inputs[1]?.value).toBe('2')
    expect(exposed.value?.getValue()).toBe('12')

    exposed.value?.set('987654')
    await nextTick()
    expect(Array.from(inputs).map(input => input.value)).toEqual(['9', '8', '7', '6', '5', '4'])
    expect(exposed.value?.getValue()).toBe('987654')
    expect(emitted['update:modelValue']?.at(-1)).toEqual(['987654'])
    expect(emitted.input?.at(-1)).toEqual(['987654'])

    exposed.value?.reset()
    await nextTick()
    expect(exposed.value?.getValue()).toBe('')
    expect(Array.from(inputs).map(input => input.value)).toEqual(['', '', '', '', '', ''])

    inputs[0]!.value = '4'
    inputs[0]!.dispatchEvent(new Event('input'))
    await nextTick()
    expect(exposed.value?.getValue()).toBe('4')
    expect(emitted['update:modelValue']?.at(-1)).toEqual(['4'])
    expect(emitted.input?.at(-1)).toEqual(['4'])

    exposed.value?.reset()
    await nextTick()
    expect(exposed.value?.getValue()).toBe('')

    const firstFocusSpy = vi.spyOn(inputs[0]!, 'focus')
    exposed.value?.toFocus()
    expect(firstFocusSpy).toHaveBeenCalledTimes(1)
  })

  it('should re-synchronize cells and tabindex when length changes dynamically and support #label slot', async () => {
    const length = ref(4)
    const { rootElement } = mountInputCode(
      { value: '123456' },
      {
        get length() {
          return length.value
        }
      },
      {
        label: () => h('em', 'Slotted OTP Label')
      }
    )

    await nextTick()

    const labelledby = rootElement.getAttribute('aria-labelledby')
    expect(labelledby).toBeTruthy()
    expect(rootElement.querySelector(`#${labelledby}`)?.textContent).toBe('Slotted OTP Label')

    let inputs = Array.from(rootElement.querySelectorAll<HTMLInputElement>('.d1-inputCodeItem input'))
    expect(inputs.map(input => input.value)).toEqual(['1', '2', '3', '4'])

    length.value = 6
    await nextTick()
    await nextTick()

    inputs = Array.from(rootElement.querySelectorAll<HTMLInputElement>('.d1-inputCodeItem input'))
    expect(inputs.map(input => input.value)).toEqual(['1', '2', '3', '4', '5', '6'])
    expect(document.activeElement).toBe(document.body)
  })

  it('should submit a single aggregated code entry via native FormData without per-cell fields', async () => {
    const disabled = ref(false)
    const { container, rootElement, exposed } = mountInputCode(
      { name: 'otp', value: '4821' },
      {
        get disabled() {
          return disabled.value
        }
      }
    )

    await nextTick()

    const form = document.createElement('form')
    form.appendChild(rootElement)
    container.appendChild(form)

    const cellInputs = Array.from(rootElement.querySelectorAll<HTMLInputElement>('.d1-inputCodeItem input'))
    expect(cellInputs.every(input => !input.hasAttribute('name'))).toBe(true)

    const hiddenInput = rootElement.querySelector<HTMLInputElement>('input[type="hidden"]')
    expect(hiddenInput?.name).toBe('otp')
    expect(hiddenInput?.value).toBe('4821')
    expect(Array.from(new FormData(form).entries())).toEqual([['otp', '4821']])

    exposed.value?.set('9012')
    await nextTick()
    expect(Array.from(new FormData(form).entries())).toEqual([['otp', '9012']])

    exposed.value?.reset()
    await nextTick()
    expect(Array.from(new FormData(form).entries())).toEqual([['otp', '']])

    disabled.value = true
    await nextTick()
    expect(Array.from(new FormData(form).entries())).toEqual([])
  })
})
