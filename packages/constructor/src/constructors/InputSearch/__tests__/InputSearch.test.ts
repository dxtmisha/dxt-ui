// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, ref, type App } from 'vue'

import { InputSearchDesign } from '../InputSearchDesign'
import type { InputSearchProps } from '../props'
import type { InputSearchClasses, InputSearchComponents, InputSearchExpose } from '../types'

const FieldInteractiveStub = defineComponent({
  props: {
    loading: { type: Boolean, default: false },
    cancelShow: { type: Boolean, default: true },
    value: { type: [String, Number], default: '' }
  },
  emits: ['click'],
  setup(props, { emit, slots }) {
    return () => h(
      'div',
      {
        'class': 'd1-field',
        'data-loading': String(props.loading),
        'data-scoreboard': true
      },
      [
        h(
          'div',
          { 'data-element': 'scoreboard' },
          [
            slots.default ? slots.default({ className: 'd1-field__input', binds: { 'data-input': true } }) : null,
            h('button', {
              type: 'button',
              class: 'test-cancel',
              onClick: (event: MouseEvent) => emit('click', event, { type: 'cancel' })
            }, 'Clear')
          ]
        )
      ]
    )
  }
})

describe('InputSearch (Integration)', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  const mountInputSearch = (props: InputSearchProps = {}) => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const exposedRef = ref<InputSearchExpose | undefined>()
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
        value: { type: String, default: '' },
        modelValue: { type: String, default: undefined },
        type: { type: String, default: 'search' },
        delay: { type: Number, default: 320 },
        minQuery: { type: Number, default: 2 },
        disabled: { type: Boolean, default: false },
        readonly: { type: Boolean, default: false }
      },
      emits: ['update:value', 'update:modelValue', 'input', 'inputLite', 'change', 'changeLite', 'focus', 'blur'],
      setup(componentProps, { expose }) {
        const design = new InputSearchDesign<
          InputSearchComponents,
          InputSearchExpose,
          InputSearchClasses,
          InputSearchProps
        >(
          'd1.inputSearch',
          componentProps as Readonly<InputSearchProps>,
          {
            emits: recordEmit as never,
            classes: computed(() => ({
              main: { 'd1-inputSearch': true }
            })),
            components: {
              field: FieldInteractiveStub as never
            }
          }
        )

        expose(design.expose())
        return design.render()
      }
    })

    const app = createApp({
      render: () => h(Component as never, { ...props, ref: exposedRef })
    })
    app.mount(container)
    mountedApps.push({ app, container })

    return {
      app,
      container,
      exposed: exposedRef,
      emitted
    }
  }

  it('debounces typing, ignores minQuery violations, and stops pending timer on cancel', async () => {
    const { container, exposed, emitted } = mountInputSearch({
      delay: 300,
      minQuery: 2,
      value: 'start'
    })
    await nextTick()

    const field = container.querySelector('.d1-field')!
    const input = container.querySelector<HTMLInputElement>('input')!

    input.value = 'a'
    input.dispatchEvent(new InputEvent('input'))
    await nextTick()
    expect(field.getAttribute('data-loading')).toBe('false')
    vi.advanceTimersByTime(300)
    expect(emitted.input).toBeUndefined()

    input.value = 'vue'
    input.dispatchEvent(new InputEvent('input'))
    await nextTick()
    expect(field.getAttribute('data-loading')).toBe('true')
    expect(input.value).toBe('vue')
    expect(emitted.input).toBeUndefined()

    vi.advanceTimersByTime(300)
    await nextTick()
    expect(field.getAttribute('data-loading')).toBe('false')
    expect(exposed.value?.getValue()).toBe('vue')
    expect(emitted['update:modelValue']?.at(-1)).toEqual(['vue'])

    input.value = 'updated'
    input.dispatchEvent(new InputEvent('input'))
    await nextTick()
    expect(field.getAttribute('data-loading')).toBe('true')

    container.querySelector<HTMLButtonElement>('.test-cancel')?.click()
    await nextTick()
    expect(field.getAttribute('data-loading')).toBe('false')
    expect(exposed.value?.getValue()).toBeUndefined()

    vi.advanceTimersByTime(300)
    await nextTick()
    expect(exposed.value?.getValue()).toBeUndefined()
  })

  it('flushes pending debounce immediately on Enter and ignores IME composition Enter', async () => {
    const { container, exposed, emitted } = mountInputSearch({
      delay: 500,
      minQuery: 2
    })
    await nextTick()

    const field = container.querySelector('.d1-field')!
    const input = container.querySelector<HTMLInputElement>('input')!

    input.value = 'tiếng Việt'
    input.dispatchEvent(new InputEvent('input'))
    await nextTick()
    expect(field.getAttribute('data-loading')).toBe('true')
    expect(emitted.input).toBeUndefined()

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true }))
    await nextTick()
    expect(field.getAttribute('data-loading')).toBe('true')
    expect(emitted.input).toBeUndefined()

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: false }))
    await nextTick()
    expect(field.getAttribute('data-loading')).toBe('false')
    expect(exposed.value?.getValue()).toBe('tiếng Việt')
    expect(emitted['update:modelValue']?.at(-1)).toEqual(['tiếng Việt'])
  })

  it('flushes pending debounce on change event and emits change/changeLite', async () => {
    const { container, exposed, emitted } = mountInputSearch({
      delay: 400,
      minQuery: 2
    })
    await nextTick()

    const field = container.querySelector('.d1-field')!
    const input = container.querySelector<HTMLInputElement>('input')!

    input.value = 'commit'
    input.dispatchEvent(new InputEvent('input'))
    await nextTick()
    expect(field.getAttribute('data-loading')).toBe('true')

    input.dispatchEvent(new Event('change'))
    await nextTick()
    expect(field.getAttribute('data-loading')).toBe('false')
    expect(exposed.value?.getValue()).toBe('commit')
    expect(emitted.change).toHaveLength(1)
    expect(emitted.changeLite).toHaveLength(1)
  })

  it('blocks input debouncing and emissions when disabled or readonly', async () => {
    const disabledMount = mountInputSearch({
      delay: 300,
      minQuery: 2,
      disabled: true
    })
    await nextTick()

    const disabledInput = disabledMount.container.querySelector<HTMLInputElement>('input')!
    disabledInput.value = 'blocked'
    disabledInput.dispatchEvent(new InputEvent('input'))
    await nextTick()
    expect(disabledMount.container.querySelector('.d1-field')?.getAttribute('data-loading')).toBe('false')
    vi.advanceTimersByTime(300)
    expect(disabledMount.emitted.input).toBeUndefined()

    const readonlyMount = mountInputSearch({
      delay: 300,
      minQuery: 2,
      readonly: true
    })
    await nextTick()

    const readonlyInput = readonlyMount.container.querySelector<HTMLInputElement>('input')!
    readonlyInput.value = 'readonly'
    readonlyInput.dispatchEvent(new InputEvent('input'))
    await nextTick()
    expect(readonlyMount.container.querySelector('.d1-field')?.getAttribute('data-loading')).toBe('false')
    vi.advanceTimersByTime(300)
    expect(readonlyMount.emitted.input).toBeUndefined()
  })

  it('prevents delayed emissions after unmount during active debounce', async () => {
    const { app, container, emitted } = mountInputSearch({
      delay: 400,
      minQuery: 2
    })
    await nextTick()

    const input = container.querySelector<HTMLInputElement>('input')!
    input.value = 'unmounting'
    input.dispatchEvent(new InputEvent('input'))
    await nextTick()

    app.unmount()
    vi.advanceTimersByTime(400)
    expect(emitted.input).toBeUndefined()
    expect(emitted['update:modelValue']).toBeUndefined()
  })

  it('preserves typed input on Backspace below minQuery and cancels pending debounce on external model updates', async () => {
    const externalModel = ref('')
    const container = document.createElement('div')
    document.body.appendChild(container)
    const emitted: string[] = []

    const Component = defineComponent({
      setup() {
        const props = {
          get modelValue() {
            return externalModel.value
          },
          delay: 500,
          minQuery: 3
        } as Readonly<InputSearchProps>

        const design = new InputSearchDesign<
          InputSearchComponents,
          InputSearchExpose,
          InputSearchClasses,
          InputSearchProps
        >(
          'd1.inputSearch',
          props,
          {
            emits: ((name: string, payload: unknown) => {
              if (name === 'update:modelValue') {
                externalModel.value = String(payload ?? '')
                emitted.push(externalModel.value)
              }
            }) as never,
            classes: computed(() => ({ main: { 'd1-inputSearch': true } })),
            components: { field: FieldInteractiveStub as never }
          }
        )

        return design.render()
      }
    })

    const app = createApp({ render: () => h(Component) })
    app.mount(container)
    mountedApps.push({ app, container })
    await nextTick()

    const input = container.querySelector<HTMLInputElement>('input')!

    input.value = 'abc'
    input.dispatchEvent(new InputEvent('input'))
    await nextTick()

    // Backspace below minQuery=3 must keep 'ab' in the input
    input.value = 'ab'
    input.dispatchEvent(new InputEvent('input'))
    await nextTick()
    expect(input.value).toBe('ab')
    expect(emitted).toEqual([])

    // External update while pending debounce cancels stale timer
    input.value = 'xyz'
    input.dispatchEvent(new InputEvent('input'))
    await nextTick()
    externalModel.value = 'from-parent'
    await nextTick()
    vi.advanceTimersByTime(600)
    await nextTick()
    expect(input.value).toBe('from-parent')
    expect(externalModel.value).toBe('from-parent')
  })
})
