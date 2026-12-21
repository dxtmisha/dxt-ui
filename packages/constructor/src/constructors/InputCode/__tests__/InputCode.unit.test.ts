// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest'
import { createApp, defineComponent, effectScope, h, nextTick, reactive, ref, type App } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { InputCode } from '../InputCode'
import type { InputCodeProps } from '../props'

describe('InputCode (Unit)', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
    vi.restoreAllMocks()
  })

  it('should lazily skip fieldLabel and fieldMessage when props and slots are absent', () => {
    const elementRef = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const props = reactive<InputCodeProps>({
      length: 4,
      helperMessage: '   ',
      fieldMessageAttrs: {}
    })

    const scope = effectScope()
    let instance!: InputCode

    scope.run(() => {
      instance = new InputCode(props, elementRef, new DesignName('d1.inputCode'))
    })

    expect(instance.hasInstance('fieldLabel')).toBe(false)
    expect(instance.hasInstance('fieldMessage')).toBe(false)
    expect(instance.aria).toEqual({
      role: 'group'
    })
    expect(instance.isValidation()).toBe(false)
    expect(instance.hasInstance('fieldLabel')).toBe(false)
    expect(instance.hasInstance('fieldMessage')).toBe(false)

    scope.stop()
  })

  it('should expose matching aria-labelledby and aria-describedby and omit dangling labelledby when label clears or only loading is set', () => {
    const elementRef = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const props = reactive<InputCodeProps>({
      label: 'SMS Code',
      labelId: 'sms-code-label',
      helperMessage: 'Enter 4 digits',
      validationMessage: 'Invalid code',
      loading: true
    })

    const scope = effectScope()
    let instance!: InputCode

    scope.run(() => {
      instance = new InputCode(props, elementRef, new DesignName('d1.inputCode'))
    })

    const aria = instance.aria
    expect(instance.hasInstance('fieldLabel')).toBe(true)
    expect(instance.hasInstance('fieldMessage')).toBe(true)
    expect(aria.role).toBe('group')
    expect(aria['aria-labelledby']).toBe('sms-code-label')
    expect(aria['aria-describedby']).toBeTruthy()
    expect(instance.isValidation()).toBe(true)

    // Clearing label while loading remains true must not keep a dangling aria-labelledby
    props.label = ''
    expect(instance.aria['aria-labelledby']).toBeUndefined()

    scope.stop()
  })

  it('should support #label slot for fieldLabel creation and aria-labelledby', () => {
    const props = reactive<InputCodeProps>({
      labelId: 'slotted-code-label'
    })

    const scope = effectScope()
    let instance!: InputCode

    scope.run(() => {
      instance = new InputCode(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.inputCode'),
        undefined,
        { label: () => 'Slotted OTP' }
      )
    })

    expect(instance.aria['aria-labelledby']).toBe('slotted-code-label')
    expect(instance.hasInstance('fieldLabel')).toBe(true)

    scope.stop()
  })

  it('should evaluate isValidation from explicit validation prop without creating fieldMessage', () => {
    const props = reactive<InputCodeProps>({
      validation: true
    })

    const scope = effectScope()
    let instance!: InputCode

    scope.run(() => {
      instance = new InputCode(props, ref<HTMLDivElement | undefined>(), new DesignName('d1.inputCode'))
    })

    expect(instance.isValidation()).toBe(true)
    expect(instance.hasInstance('fieldMessage')).toBe(false)

    scope.stop()
  })

  it('should respect value over modelValue on update, emit once per input without watcher duplicates, and sync expose.set', async () => {
    const updateSpy = vi.fn()
    const resetValueSpy = vi.fn()
    const focusSpy = vi.fn()
    let currentValue = ''
    let capturedOnInput: ((value: string) => void) | undefined

    class StubInputCodeItemInclude {
      update = (value: string, isFocus?: boolean) => {
        currentValue = value
        updateSpy(value, isFocus)
      }

      onInput = () => {
        capturedOnInput?.(currentValue)
      }

      resetValue = resetValueSpy
      focus = focusSpy

      constructor(
        _props: unknown,
        _naming: unknown,
        _components: unknown,
        onInput?: (value: string) => void
      ) {
        capturedOnInput = onInput
      }
    }

    const emitSpy = vi.fn()
    const props = reactive<InputCodeProps>({
      value: '1234',
      modelValue: '9999'
    })

    const scope = effectScope()
    let instance!: InputCode

    scope.run(() => {
      instance = new InputCode(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.inputCode'),
        undefined,
        undefined,
        emitSpy as never,
        {
          inputCodeItem: StubInputCodeItemInclude as never
        }
      )
    })

    instance.update()
    expect(instance.value.value).toBe('1234')
    expect(updateSpy).toHaveBeenCalledWith('1234', false)

    props.value = undefined
    instance.update()
    expect(instance.value.value).toBe('9999')
    expect(updateSpy).toHaveBeenLastCalledWith('9999', false)

    props.modelValue = undefined
    instance.update()
    expect(instance.value.value).toBe('')

    // First input
    capturedOnInput?.('5678')
    await nextTick()
    expect(instance.expose.getValue()).toBe('5678')
    expect(emitSpy.mock.calls).toEqual([
      ['update:value', '5678'],
      ['update:modelValue', '5678'],
      ['input', '5678']
    ])

    // Second input must not duplicate model emissions via a watcher
    emitSpy.mockClear()
    capturedOnInput?.('5679')
    await nextTick()
    expect(emitSpy.mock.calls).toEqual([
      ['update:value', '5679'],
      ['update:modelValue', '5679'],
      ['input', '5679']
    ])

    // Duplicate value is ignored
    emitSpy.mockClear()
    capturedOnInput?.('5679')
    await nextTick()
    expect(emitSpy).not.toHaveBeenCalled()

    // External prop update must not trigger reverse model emissions
    emitSpy.mockClear()
    props.modelValue = '1111'
    instance.update()
    await nextTick()
    expect(instance.value.value).toBe('1111')
    expect(emitSpy).not.toHaveBeenCalled()

    // expose.set updates items without stealing focus and syncs value + emits
    emitSpy.mockClear()
    instance.expose.set(2468)
    await nextTick()
    expect(updateSpy).toHaveBeenLastCalledWith('2468', false)
    expect(instance.expose.getValue()).toBe('2468')
    expect(emitSpy.mock.calls).toEqual([
      ['update:value', '2468'],
      ['update:modelValue', '2468'],
      ['input', '2468']
    ])

    instance.expose.reset()
    expect(resetValueSpy).toHaveBeenCalledTimes(1)

    instance.expose.toFocus()
    expect(focusSpy).toHaveBeenCalledTimes(1)

    scope.stop()
  })

  it('should sync on mount without stealing focus, watch modelValue and length updates, and stop watchers on unmount', async () => {
    const modelValue = ref('12')
    const length = ref(4)
    let capturedInstance!: InputCode
    const updateCalls: Array<[string, boolean | undefined]> = []

    class SpyInputCodeItemInclude {
      update = (value: string, isFocus?: boolean) => {
        updateCalls.push([value, isFocus])
      }
    }

    const Host = defineComponent({
      props: {
        modelValue: { type: String, default: '' },
        length: { type: Number, default: 4 }
      },
      setup(props) {
        const element = ref<HTMLDivElement | undefined>()
        capturedInstance = new InputCode(
          props as InputCodeProps,
          element,
          new DesignName('d1.inputCode'),
          undefined,
          undefined,
          undefined,
          {
            inputCodeItem: SpyInputCodeItemInclude as never
          }
        )

        return () => h('div', { ref: element })
      }
    })

    const container = document.createElement('div')
    document.body.appendChild(container)
    const app = createApp({
      render: () => h(Host as never, { modelValue: modelValue.value, length: length.value })
    })

    app.mount(container)
    mountedApps.push({ app, container })
    await nextTick()

    expect(capturedInstance.value.value).toBe('12')
    expect(updateCalls).toEqual([['12', false]])

    modelValue.value = '34'
    await nextTick()
    expect(capturedInstance.value.value).toBe('34')
    expect(updateCalls).toEqual([['12', false], ['34', false]])

    length.value = 6
    await nextTick()
    expect(updateCalls).toEqual([['12', false], ['34', false], ['34', false]])

    app.unmount()
    modelValue.value = '56'
    length.value = 8
    await nextTick()
    expect(capturedInstance.value.value).toBe('34')
    expect(updateCalls).toHaveLength(3)
  })
})
