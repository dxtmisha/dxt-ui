// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, ref, type App } from 'vue'

import { InputCodeItem } from '../InputCodeItem'
import { InputCodeItemDesign } from '../InputCodeItemDesign'
import { defaultsInputCodeItem, type InputCodeItemProps } from '../props'
import type { InputCodeItemClasses, InputCodeItemComponents, InputCodeItemExpose } from '../types'

describe('InputCodeItemDesign', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
    vi.restoreAllMocks()
  })

  const mountDesign = (
    initialProps: InputCodeItemProps = {},
    attrs: Record<string, unknown> = {},
    options?: {
      ItemConstructor?: typeof InputCodeItem
      customStyles?: Record<string, string>
    }
  ) => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const reactiveProps = reactive<InputCodeItemProps>({
      ...defaultsInputCodeItem,
      ...initialProps
    })
    const emitted: Record<string, unknown[][]> = {}
    const recordEmit = (name: string, ...args: unknown[]) => {
      if (!emitted[name]) {
        emitted[name] = []
      }
      emitted[name].push(args)
    }

    let designInstance!: InputCodeItemDesign<
      InputCodeItemComponents,
      InputCodeItemExpose,
      InputCodeItemClasses,
      InputCodeItemProps
    >
    const exposedRef = ref<InputCodeItemExpose | undefined>()

    const Host = defineComponent({
      inheritAttrs: false,
      setup(_, { expose }) {
        designInstance = new InputCodeItemDesign<
          InputCodeItemComponents,
          InputCodeItemExpose,
          InputCodeItemClasses,
          InputCodeItemProps
        >(
          'd1.inputCodeItem',
          reactiveProps,
          {
            emits: recordEmit as never,
            classes: computed(() => ({
              main: {
                'd1-inputCodeItem': true,
                'd1-inputCodeItem--hide': Boolean(reactiveProps.hide),
                'd1-inputCodeItem--error': Boolean(reactiveProps.error)
              }
            })),
            styles: options?.customStyles
              ? computed(() => options.customStyles!)
              : undefined
          },
          options?.ItemConstructor
        )

        expose(designInstance.expose())
        return designInstance.render()
      }
    })

    const app = createApp({
      render: () => h(Host, { ...attrs, ref: exposedRef })
    })

    app.mount(container)
    mountedApps.push({ app, container })

    return {
      container,
      rootElement: container.firstElementChild as HTMLDivElement,
      reactiveProps,
      exposed: exposedRef,
      design: designInstance,
      emitted
    }
  }

  describe('Standard functional requirements (Root, Input, Sub, Expose, and Classes)', () => {
    it('should render root container, bind attrs/classes/styles, and render configured input element', () => {
      const { rootElement } = mountDesign(
        {
          index: 2,
          name: 'verify-code',
          autocomplete: 'one-time-code',
          inputMode: 'numeric',
          placeholder: '_',
          tabindex: 0,
          textSymbol: 'Symbol [index]'
        },
        {
          'id': 'code-cell-2',
          'class': 'custom-host-class',
          'data-testid': 'cell-2'
        },
        {
          customStyles: { '--d1-inputCodeItem-height': '48px' }
        }
      )

      expect(rootElement.tagName).toBe('DIV')
      expect(rootElement.id).toBe('code-cell-2')
      expect(rootElement.getAttribute('data-testid')).toBe('cell-2')
      expect(rootElement.classList.contains('d1-inputCodeItem')).toBe(true)
      expect(rootElement.classList.contains('custom-host-class')).toBe(true)
      expect(rootElement.style.getPropertyValue('--d1-inputCodeItem-height')).toBe('48px')

      const input = rootElement.querySelector('input') as HTMLInputElement
      expect(input).not.toBeNull()
      expect(input.className).toBe('d1-inputCodeItem__input')
      expect(input.name).toBe('verify-code__2')
      expect(input.autocomplete).toBe('one-time-code')
      expect(input.inputMode).toBe('numeric')
      expect(input.getAttribute('maxlength')).toBeNull()
      expect(input.placeholder).toBe('_')
      expect(input.getAttribute('data-code')).toBe('2')
      expect(input.getAttribute('tabindex')).toBe('0')
      expect(input.getAttribute('aria-label')).toBe('Symbol 3')
      expect(input.getAttribute('aria-disabled')).toBeNull()
      expect(input.getAttribute('aria-invalid')).toBeNull()
      expect(rootElement.querySelector('.d1-inputCodeItem__sub')).toBeNull()
    })

    it('should render and reactively toggle sub mask element when hide prop changes', async () => {
      const { rootElement, reactiveProps } = mountDesign({ hide: false })

      expect(rootElement.querySelector('.d1-inputCodeItem__sub')).toBeNull()

      reactiveProps.hide = true
      await nextTick()

      const sub = rootElement.querySelector('.d1-inputCodeItem__sub')
      expect(sub).not.toBeNull()
      expect(sub?.tagName).toBe('SPAN')

      reactiveProps.hide = false
      await nextTick()

      expect(rootElement.querySelector('.d1-inputCodeItem__sub')).toBeNull()
    })

    it('should apply skeleton class when isSkeleton is enabled and delegate expose API to DOM', async () => {
      const { rootElement, exposed, reactiveProps } = mountDesign({
        index: 1,
        isSkeleton: true
      })

      expect(rootElement.classList.contains('d1-skeleton__background')).toBe(true)

      const input = rootElement.querySelector('input') as HTMLInputElement
      const focusSpy = vi.spyOn(input, 'focus')

      expect(exposed.value?.index).toBe(1)
      exposed.value?.set('0')
      expect(exposed.value?.getValue()).toBe('0')
      expect(input.value).toBe('0')

      exposed.value?.setTabindex(-1)
      await nextTick()
      expect(input.getAttribute('tabindex')).toBe('-1')

      exposed.value?.toFocus()
      expect(focusSpy).toHaveBeenCalledTimes(1)

      exposed.value?.reset()
      expect(exposed.value?.getValue()).toBe('')
      expect(input.value).toBe('')

      reactiveProps.isSkeleton = false
      await nextTick()
      expect(rootElement.classList.contains('d1-skeleton__background')).toBe(false)
    })
  })

  describe('Boundary values, numeric 0 index, and reactive prop transitions', () => {
    it('should handle index 0, non-numeric string index, and omitted index cleanly', async () => {
      const { rootElement, reactiveProps } = mountDesign({
        index: 0,
        name: 'pin',
        textSymbol: 'Digit [index]'
      })

      const input = rootElement.querySelector('input') as HTMLInputElement
      expect(input.name).toBe('pin__0')
      expect(input.getAttribute('data-code')).toBe('0')
      expect(input.getAttribute('aria-label')).toBe('Digit 1')

      reactiveProps.index = 'alpha'
      await nextTick()
      expect(input.name).toBe('pin__alpha')
      expect(input.getAttribute('aria-label')).toBe('Digit alpha')

      reactiveProps.index = undefined
      await nextTick()
      expect(input.name).toBe('pin')
      expect(input.getAttribute('aria-label')).toBeNull()
    })

    it('should suppress placeholder while disabled and reflect disabled/error ARIA states reactively', async () => {
      const { rootElement, reactiveProps } = mountDesign({
        placeholder: '*',
        disabled: true,
        error: true
      })

      const input = rootElement.querySelector('input') as HTMLInputElement
      expect(input.disabled).toBe(true)
      expect(input.getAttribute('placeholder')).toBeNull()
      expect(input.getAttribute('aria-disabled')).toBe('true')
      expect(input.getAttribute('aria-invalid')).toBe('true')

      reactiveProps.disabled = false
      reactiveProps.error = false
      await nextTick()

      expect(input.disabled).toBe(false)
      expect(input.getAttribute('placeholder')).toBe('*')
      expect(input.getAttribute('aria-disabled')).toBeNull()
      expect(input.getAttribute('aria-invalid')).toBeNull()
    })

    it('should preserve a space placeholder when hide is enabled with disabled or empty placeholder', async () => {
      const { rootElement, reactiveProps } = mountDesign({
        placeholder: '*',
        hide: true,
        disabled: true
      })

      const input = rootElement.querySelector('input') as HTMLInputElement
      expect(input.getAttribute('placeholder')).toBe(' ')

      reactiveProps.disabled = false
      reactiveProps.placeholder = ''
      await nextTick()
      expect(input.getAttribute('placeholder')).toBe(' ')

      reactiveProps.placeholder = '*'
      await nextTick()
      expect(input.getAttribute('placeholder')).toBe('*')
    })
  })

  describe('Dependency Injection (Custom ItemConstructor) and event emissions', () => {
    it('keeps the same input while its match, input mode and focus payload change', async () => {
      const { rootElement, emitted, reactiveProps, exposed } = mountDesign({ index: 0 })
      const input = rootElement.querySelector('input')!
      input.focus()
      input.value = 'A'
      input.dispatchEvent(new InputEvent('input'))
      expect(input.value).toBe('')
      expect(emitted.input).toBeUndefined()
      input.blur()
      reactiveProps.match = /^[A-Z]$/
      reactiveProps.inputMode = 'text'
      reactiveProps.index = 'letter'
      await nextTick()
      expect(rootElement.querySelector('input')).toBe(input)
      expect(input.inputMode).toBe('text')
      input.focus()
      input.value = 'A'
      input.dispatchEvent(new InputEvent('input'))
      expect(emitted.focus).toEqual([[0], ['letter']])
      expect(emitted.input).toEqual([['letter', 'A']])
      expect(exposed.value?.getValue()).toBe('A')
    })

    it('should support custom ItemConstructor injection and emit input/paste/backspace events', async () => {
      class CustomInputCodeItem extends InputCodeItem {
        override getName(): string | undefined {
          return 'custom-injected-name'
        }
      }

      const { rootElement, emitted } = mountDesign(
        {
          index: 0,
          match: /[0-9]/
        },
        {},
        {
          ItemConstructor: CustomInputCodeItem
        }
      )

      const input = rootElement.querySelector('input') as HTMLInputElement
      expect(input.name).toBe('custom-injected-name')

      input.value = '4'
      input.dispatchEvent(new InputEvent('input', { bubbles: true }))
      await nextTick()
      expect(emitted.input).toEqual([[0, '4']])

      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
      await nextTick()
      expect(emitted.backspace).toEqual([[0]])

      input.value = '9876'
      input.dispatchEvent(new InputEvent('input', { bubbles: true }))
      await nextTick()
      expect(emitted.paste).toEqual([[0, '9876']])
    })
  })
})
