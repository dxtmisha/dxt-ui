// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, ref, type App } from 'vue'

import { InputCode } from '../InputCode'
import { InputCodeDesign } from '../InputCodeDesign'
import { defaultsInputCode, type InputCodeProps } from '../props'
import type {
  InputCodeClasses,
  InputCodeComponents,
  InputCodeExpose
} from '../types'

const MockFieldLabel = defineComponent({
  name: 'MockFieldLabel',
  props: {
    label: [String, Number],
    labelId: String,
    loading: Boolean
  },
  setup(props, { slots }) {
    return () => h(
      'label',
      {
        'class': 'mock-field-label',
        'data-loading': String(Boolean(props.loading))
      },
      [
        h('span', { id: props.labelId, class: 'mock-label-text' }, slots.label ? slots.label() : props.label)
      ]
    )
  }
})

const MockFieldMessage = defineComponent({
  name: 'MockFieldMessage',
  props: {
    helperMessage: String,
    validationMessage: String,
    helperId: String,
    validationId: String
  },
  setup(props) {
    return () => h(
      'div',
      {
        class: 'mock-field-message',
        id: props.validationId || props.helperId
      },
      props.validationMessage || props.helperMessage
    )
  }
})

const MockInputCodeItem = defineComponent({
  name: 'MockInputCodeItem',
  props: {
    index: [Number, String],
    move: Boolean,
    success: Boolean,
    error: Boolean
  },
  setup(props, { expose }) {
    const cellValue = ref('')
    expose({
      index: props.index,
      getValue: () => cellValue.value,
      set: (value: string) => {
        cellValue.value = value
      },
      setTabindex: () => undefined,
      reset: () => {
        cellValue.value = ''
      },
      focusInput: () => undefined
    })

    return () => h('div', {
      'class': 'mock-code-item',
      'data-index': String(props.index),
      'data-move': String(Boolean(props.move)),
      'data-success': String(Boolean(props.success)),
      'data-error': String(Boolean(props.error))
    })
  }
})

describe('InputCodeDesign (isolated class)', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
    vi.restoreAllMocks()
  })

  it('should render root container with merged attrs, ARIA bindings, default length items, label, and message', async () => {
    const props = reactive<InputCodeProps>({
      label: 'Verification Code',
      labelId: 'design-code-label',
      helperMessage: '4 digits',
      success: true,
      validation: true
    })

    let designInstance!: InputCodeDesign<
      InputCodeComponents,
      InputCodeExpose,
      InputCodeClasses,
      InputCodeProps
    >

    const Host = defineComponent({
      inheritAttrs: false,
      setup() {
        designInstance = new InputCodeDesign(
          'd1.inputCode',
          props,
          {
            classes: computed(() => ({
              main: { 'd1-inputCode': true },
              context: 'd1-inputCode__context'
            })),
            components: {
              fieldLabel: MockFieldLabel as never,
              fieldMessage: MockFieldMessage as never,
              inputCodeItem: MockInputCodeItem as never
            }
          }
        )

        return designInstance.render()
      }
    })

    const container = document.createElement('div')
    const app = createApp({
      render: () => h(Host, { 'id': 'design-root', 'class': 'extra-root', 'data-role': 'otp' })
    })
    app.mount(container)
    mountedApps.push({ app, container })
    await nextTick()

    const root = container.firstElementChild as HTMLElement
    expect(root.tagName).toBe('DIV')
    expect(root.id).toBe('design-root')
    expect(root.classList.contains('d1-inputCode')).toBe(true)
    expect(root.classList.contains('extra-root')).toBe(true)
    expect(root.getAttribute('role')).toBe('group')
    expect(root.getAttribute('aria-labelledby')).toBe('design-code-label')
    expect(root.getAttribute('aria-describedby')).toBeTruthy()
    expect(designInstance.expose().elementHtml?.value).toBe(root)

    expect(typeof designInstance.renderContext).toBe('function')
    expect(typeof designInstance.renderInput).toBe('function')
    expect(typeof designInstance.renderItems).toBe('function')
    expect(root.querySelector('input[type="hidden"]')).toBeNull()

    const context = root.querySelector('.d1-inputCode__context')
    expect(context).not.toBeNull()

    const items = root.querySelectorAll('.mock-code-item')
    expect(items).toHaveLength(defaultsInputCode.length)
    expect(items[0]?.getAttribute('data-move')).toBe('true')
    expect(items[0]?.getAttribute('data-success')).toBe('true')
    expect(items[0]?.getAttribute('data-error')).toBe('true')
  })

  it('should forward #label slot and render FieldLabel when only loading is true without dangling aria-labelledby', async () => {
    const props = reactive<InputCodeProps>({
      length: 0,
      loading: true
    })

    const Host = defineComponent({
      setup() {
        const design = new InputCodeDesign<
          InputCodeComponents,
          InputCodeExpose,
          InputCodeClasses,
          InputCodeProps
        >(
          'd1.inputCode',
          props,
          {
            classes: computed(() => ({
              main: { 'd1-inputCode': true },
              context: 'd1-inputCode__context'
            })),
            components: {
              fieldLabel: MockFieldLabel as never,
              inputCodeItem: MockInputCodeItem as never
            }
          }
        )

        return design.render()
      }
    })

    // Loading without label or slot
    const containerLoading = document.createElement('div')
    const appLoading = createApp({ render: () => h(Host) })
    appLoading.mount(containerLoading)
    mountedApps.push({ app: appLoading, container: containerLoading })
    await nextTick()

    const loadingRoot = containerLoading.firstElementChild as HTMLElement
    expect(loadingRoot.getAttribute('aria-labelledby')).toBeNull()
    expect(loadingRoot.querySelector('.mock-field-label')?.getAttribute('data-loading')).toBe('true')
    expect(loadingRoot.querySelectorAll('.mock-code-item')).toHaveLength(0)

    // With #label slot only
    const containerSlot = document.createElement('div')
    const appSlot = createApp({
      render: () => h(Host, null, {
        label: () => h('strong', 'Custom Slot Label')
      })
    })
    appSlot.mount(containerSlot)
    mountedApps.push({ app: appSlot, container: containerSlot })
    await nextTick()

    const slotRoot = containerSlot.firstElementChild as HTMLElement
    const labelledby = slotRoot.getAttribute('aria-labelledby')
    expect(labelledby).toBeTruthy()
    expect(slotRoot.querySelector(`#${labelledby}`)?.textContent).toBe('Custom Slot Label')
  })

  it('should support dependency injection of a custom ItemConstructor', async () => {
    const spyConstructor = vi.fn()

    class CustomInputCode extends InputCode {
      constructor(...args: ConstructorParameters<typeof InputCode>) {
        super(...args)
        spyConstructor()
      }
    }

    let design!: InputCodeDesign<
      InputCodeComponents,
      InputCodeExpose,
      InputCodeClasses,
      InputCodeProps
    >

    const Host = defineComponent({
      setup() {
        design = new InputCodeDesign('d1.inputCode', {}, undefined, CustomInputCode)
        return design.render()
      }
    })

    const container = document.createElement('div')
    const app = createApp(Host)
    app.mount(container)
    mountedApps.push({ app, container })
    await nextTick()

    expect(spyConstructor).toHaveBeenCalledTimes(1)
    expect(typeof design.expose().getValue).toBe('function')
    expect(typeof design.expose().set).toBe('function')
    expect(typeof design.expose().reset).toBe('function')
    expect(typeof design.expose().focus).toBe('function')
  })

  it('should render hidden input with name, value, and disabled state when name prop is filled', async () => {
    const props = reactive<InputCodeProps>({
      name: 'otp-code',
      value: '5678',
      disabled: false
    })

    const Host = defineComponent({
      setup() {
        const design = new InputCodeDesign<
          InputCodeComponents,
          InputCodeExpose,
          InputCodeClasses,
          InputCodeProps
        >(
          'd1.inputCode',
          props,
          {
            classes: computed(() => ({
              main: { 'd1-inputCode': true },
              context: 'd1-inputCode__context'
            })),
            components: {
              inputCodeItem: MockInputCodeItem as never
            }
          }
        )

        return design.render()
      }
    })

    const container = document.createElement('div')
    const app = createApp(Host)
    app.mount(container)
    mountedApps.push({ app, container })
    await nextTick()

    const hiddenInput = container.querySelector<HTMLInputElement>('input[type="hidden"]')
    expect(hiddenInput).not.toBeNull()
    expect(hiddenInput?.name).toBe('otp-code')
    expect(hiddenInput?.value).toBe('5678')
    expect(hiddenInput?.disabled).toBe(false)

    props.disabled = true
    await nextTick()
    expect(hiddenInput?.disabled).toBe(true)

    props.name = ''
    await nextTick()
    expect(container.querySelector('input[type="hidden"]')).toBeNull()
  })
})
