// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, type Ref } from 'vue'

import { WindowDesign } from '../WindowDesign'
import { defaultsWindow, type WindowProps, type WindowPropsBasic } from '../props'
import type {
  WindowClasses,
  WindowComponents,
  WindowExpose,
  WindowSlots
} from '../types'
import type { WindowControlItem, WindowEmitOptions } from '../basicTypes'

const cleanups: Array<() => void> = []

beforeEach(() => {
  vi.useFakeTimers({
    toFake: [
      'setTimeout',
      'clearTimeout',
      'setInterval',
      'clearInterval',
      'requestAnimationFrame',
      'cancelAnimationFrame'
    ]
  })
})

afterEach(() => {
  cleanups.splice(0).reverse().forEach(unmount => unmount())
  vi.restoreAllMocks()
  vi.useRealTimers()
  document.body.innerHTML = ''
})

/**
 * Mounts the full WindowDesign component (design layer, orchestrator, and helpers) into jsdom.
 *
 * Монтирует полный компонент WindowDesign (слой дизайна, оркестратор и помощники) в jsdom.
 * @param initialProps initial component properties / начальные свойства компонента
 * @returns props, emits spy, and expose API / свойства, шпион событий и expose API
 */
function mountWindow(initialProps: WindowProps = {}) {
  const container = document.createElement('div')
  document.body.appendChild(container)

  const emits = vi.fn()
  const props = reactive<WindowPropsBasic>({
    ...defaultsWindow,
    ...initialProps
  } as WindowPropsBasic)

  let exposed!: WindowExpose & { elementHtml: Ref<HTMLDivElement | undefined> }

  const slots: WindowSlots = {
    control: (control: WindowControlItem) => h('button', {
      ...control.binds,
      'type': 'button',
      'data-test': 'control'
    }, 'Open'),
    title: () => h('h2', { 'data-test': 'title' }, 'Title'),
    default: () => h('button', { 'type': 'button', 'data-test': 'content' }, 'Content'),
    footer: () => h('div', { 'data-test': 'footer' }, 'Footer')
  }

  const Component = defineComponent({
    inheritAttrs: false,
    setup() {
      const design = new WindowDesign<
        WindowComponents,
        WindowExpose,
        WindowClasses,
        WindowPropsBasic
      >('d1.window', props, {
        emits: emits as never,
        classes: computed(() => ({ main: { 'd1-window': true } }))
      })

      exposed = design.expose() as WindowExpose & { elementHtml: Ref<HTMLDivElement | undefined> }
      return design.render()
    }
  })

  const Root = defineComponent({
    setup() {
      return () => h(
        Component,
        { 'data-attr': 'external' },
        slots as Record<string, unknown>
      )
    }
  })

  const app = createApp(Root)
  app.mount(container)

  cleanups.push(() => {
    app.unmount()
    container.remove()
  })

  return {
    container,
    emits,
    props,
    get exposed() {
      return exposed
    }
  }
}

/**
 * Flushes pending animation frames, timers, and promises of the opening/closing sequence.
 *
 * Сбрасывает ожидающие кадры анимации, таймеры и промисы последовательности открытия/закрытия.
 * @param duration time to advance in milliseconds / время продвижения в миллисекундах
 */
async function flush(duration: number = 200): Promise<void> {
  await vi.advanceTimersByTimeAsync(duration)
  await nextTick()
}

/**
 * Returns the control button rendered by the control slot.
 *
 * Возвращает кнопку управления, отрисованную слотом control.
 * @returns control button element / элемент кнопки управления
 */
function getControl(): HTMLButtonElement {
  return document.querySelector<HTMLButtonElement>('[data-test="control"]')!
}

/**
 * Returns the main window element.
 *
 * Возвращает главный элемент окна.
 * @returns main window element or null / главный элемент окна или null
 */
function getMain(): HTMLDivElement | null {
  return document.querySelector<HTMLDivElement>('[data-window]')
}

/**
 * Returns emitted window event payloads.
 *
 * Возвращает данные вызванных событий window.
 * @param emits emits spy / шпион событий
 * @returns list of window event options / список опций событий window
 */
function getWindowEvents(emits: ReturnType<typeof vi.fn>): WindowEmitOptions[] {
  return emits.mock.calls
    .filter(([name]) => name === 'window')
    .map(([, options]) => options as WindowEmitOptions)
}

/**
 * Completes the closing transition by dispatching transitionend on the main element.
 *
 * Завершает переход закрытия, отправляя transitionend на главный элемент.
 */
async function finishClosing(mainElement: HTMLDivElement | null = getMain()): Promise<void> {
  await flush(32)
  mainElement?.dispatchEvent(new Event('transitionend'))
  await flush(200)
}

describe('Window (integration)', () => {
  it.each([true, false])('ignores a late hook approval after open returns to %s', async (initialOpen) => {
    let approve!: (allowed: boolean) => void
    const decision = new Promise<boolean>((resolve) => {
      approve = resolve
    })
    const before = vi.fn(() => decision)
    const { props, exposed, emits } = mountWindow({ open: initialOpen })
    await flush()
    emits.mockClear()

    if (initialOpen) {
      props.beforeClosing = before
    } else {
      props.beforeOpening = before
    }

    props.open = !initialOpen
    await nextTick()
    expect(before).toHaveBeenCalledOnce()
    props.open = initialOpen
    await nextTick()
    approve(true)
    await finishClosing()

    expect(exposed.getOpen()).toBe(initialOpen)
    expect(getWindowEvents(emits)).toEqual([])
    expect(emits).not.toHaveBeenCalledWith('update:open', !initialOpen)
  })

  describe('Closed state and control slot', () => {
    it('should render only the control with ARIA attributes while the window is closed', async () => {
      mountWindow()
      await flush()

      const control = getControl()

      expect(control).not.toBeNull()
      expect(control.getAttribute('aria-haspopup')).toBe('dialog')
      expect(control.getAttribute('aria-expanded')).toBe('false')
      expect(control.getAttribute('aria-controls')).toBeNull()
      expect(control.id).toContain('control')
      expect(getMain()).toBeNull()
    })
  })

  describe('Opening, rendering, and slots', () => {
    it('should open on control click and teleport the window with modal ARIA, classes, and slots', async () => {
      const { emits } = mountWindow({ ariaLabelledby: 'title-id' })
      await flush()

      getControl().click()
      await flush()

      const main = getMain()!
      const control = getControl()

      expect(main).not.toBeNull()
      expect(main.parentElement?.getAttribute('data-window-teleport')).toBe(main.dataset.window)
      expect(main.getAttribute('role')).toBe('dialog')
      expect(main.getAttribute('aria-modal')).toBe('true')
      expect(main.getAttribute('aria-labelledby')).toBe('title-id')
      expect(main.classList.contains(main.dataset.window!)).toBe(true)

      const body = main.querySelector('.d1-window__body')!

      expect(body).not.toBeNull()
      expect(body.getAttribute('data-attr')).toBe('external')
      expect(body.querySelector('.d1-window__body__group [data-test="title"]')).not.toBeNull()
      expect(body.querySelector('[data-window-body="1"] [data-test="content"]')).not.toBeNull()
      expect(body.querySelector('[data-test="footer"]')).not.toBeNull()

      expect(control.getAttribute('aria-expanded')).toBe('true')
      expect(control.getAttribute('aria-controls')).toBe(main.dataset.window)

      const openEvents = getWindowEvents(emits)

      expect(openEvents.at(-1)?.open).toBe(true)
      expect(openEvents.at(-1)?.id).toBe(main.dataset.window)
      expect(emits).toHaveBeenCalledWith('update:open', true)
    })

    it('should render in place without teleport in embedded mode', async () => {
      const { container } = mountWindow({ embedded: true, open: true })
      await flush()

      const main = getMain()!

      expect(main).not.toBeNull()
      expect(container.contains(main)).toBe(true)
      expect(document.querySelector('[data-window-teleport]')).toBeNull()
      expect(main.classList.contains('d1-window--embedded')).toBe(true)
    })

    it('should render the close button only when closeButton is enabled', async () => {
      mountWindow({ open: true, embedded: true })
      await flush()

      expect(getMain()?.querySelector('.d1-window__close')).toBeNull()
    })
  })

  describe('Closing and focus return', () => {
    it('should close via expose API, emit closed state, and return focus to the control by default', async () => {
      const { emits, exposed } = mountWindow()
      await flush()

      const control = getControl()

      control.focus()
      control.click()
      await flush()

      expect(exposed.getOpen()).toBe(true)

      document.querySelector<HTMLButtonElement>('[data-test="content"]')!.focus()
      expect(document.activeElement).not.toBe(control)

      await exposed.toClose()
      await finishClosing()

      expect(exposed.getOpen()).toBe(false)
      expect(getMain()).toBeNull()
      expect(getWindowEvents(emits).at(-1)?.open).toBe(false)
      expect(document.activeElement).toBe(control)
    })

    it('should not return focus to the control when disableFocusReturn is enabled', async () => {
      const { exposed } = mountWindow({ disableFocusReturn: true })
      await flush()

      const control = getControl()

      control.focus()
      control.click()
      await flush()

      expect(exposed.getOpen()).toBe(true)

      document.querySelector<HTMLButtonElement>('[data-test="content"]')!.focus()
      expect(document.activeElement).not.toBe(control)

      await exposed.toClose()
      await finishClosing()

      expect(exposed.getOpen()).toBe(false)
      expect(document.activeElement).not.toBe(control)
    })
  })

  describe('Keyboard interactions', () => {
    it('should close the open window on Escape and ignore Escape for persistent windows', async () => {
      const { exposed, props } = mountWindow()
      await flush()

      getControl().click()
      await flush()

      expect(exposed.getOpen()).toBe(true)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }))
      await finishClosing()

      expect(exposed.getOpen()).toBe(false)

      props.persistent = true
      await exposed.toOpen()
      await flush()

      expect(exposed.getOpen()).toBe(true)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }))
      await flush()

      expect(exposed.getOpen()).toBe(true)
    })

    it('should lazily trigger persistent animation on backdrop click and clear it on animationend', async () => {
      const { exposed } = mountWindow({ persistent: true })
      await flush()

      getControl().click()
      await flush()

      const main = getMain()!
      expect(exposed.getOpen()).toBe(true)

      main.click()
      await nextTick()

      expect(exposed.getOpen()).toBe(true)
      expect(main.classList.contains('d1-window--persistent')).toBe(true)

      main.dispatchEvent(new Event('animationend'))
      await nextTick()
      await flush()

      expect(main.classList.contains('d1-window--persistent')).toBe(false)
      expect(exposed.getOpen()).toBe(true)
    })

    it('should keep persistent menu open on outside document clicks and close via trigger click', async () => {
      const { exposed } = mountWindow({ persistent: true, adaptive: 'menu' })
      await flush()

      getControl().click()
      await flush()
      expect(exposed.getOpen()).toBe(true)

      document.body.click()
      await nextTick()
      await flush()

      expect(exposed.getOpen()).toBe(true)

      getControl().click()
      await finishClosing()

      expect(exposed.getOpen()).toBe(false)
    })

    it('should return focus to the external trigger button when opened via props.open and closed via Escape', async () => {
      const triggerButton = document.createElement('button')
      triggerButton.setAttribute('data-testid', 'external-trigger')
      document.body.appendChild(triggerButton)
      triggerButton.focus()

      const { exposed, props } = mountWindow({ open: false })
      await flush()

      props.open = true
      await nextTick()
      await flush()

      expect(exposed.getOpen()).toBe(true)

      document.querySelector<HTMLButtonElement>('[data-test="content"]')!.focus()
      expect(document.activeElement).not.toBe(triggerButton)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }))
      await finishClosing()

      expect(exposed.getOpen()).toBe(false)
      expect(document.activeElement).toBe(triggerButton)

      triggerButton.remove()
    })

    it('should ignore Enter on the control while IME composition is active', async () => {
      const { exposed } = mountWindow()
      await flush()

      getControl().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', isComposing: true, bubbles: true }))
      await flush()

      expect(exposed.getOpen()).toBe(false)
    })

    it('should prevent Escape from closing parent window while a closeOnEsc:false or persistent child is open', async () => {
      const parentWindow = mountWindow({ closeOnEsc: true })
      const childWindow = mountWindow({ closeOnEsc: false })
      await flush()

      await parentWindow.exposed.toOpen()
      await flush()
      await childWindow.exposed.toOpen()
      await flush()

      expect(parentWindow.exposed.getOpen()).toBe(true)
      expect(childWindow.exposed.getOpen()).toBe(true)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }))
      await flush()

      expect(childWindow.exposed.getOpen()).toBe(true)
      expect(parentWindow.exposed.getOpen()).toBe(true)

      await childWindow.exposed.toClose()
      await finishClosing(childWindow.exposed.elementHtml.value ?? null)
      expect(childWindow.exposed.getOpen()).toBe(false)

      // Also verify persistent child blocks parent Escape until closed
      const persistentChild = mountWindow({ persistent: true })
      await flush()
      await persistentChild.exposed.toOpen()
      await flush()
      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }))
      await flush()
      expect(persistentChild.exposed.getOpen()).toBe(true)
      expect(parentWindow.exposed.getOpen()).toBe(true)

      await persistentChild.exposed.toClose()
      await finishClosing(persistentChild.exposed.elementHtml.value ?? null)
      expect(persistentChild.exposed.getOpen()).toBe(false)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }))
      await finishClosing(parentWindow.exposed.elementHtml.value ?? null)

      expect(parentWindow.exposed.getOpen()).toBe(false)
    })

    it('should never close embedded showcase window on control re-click, backdrop click, close button, or Escape', async () => {
      const { exposed } = mountWindow({ embedded: true, closeButton: true })
      await flush()

      getControl().click()
      await flush()
      expect(exposed.getOpen()).toBe(true)

      // Control re-click
      getControl().click()
      await flush()
      expect(exposed.getOpen()).toBe(true)

      // Close button / backdrop click
      getMain()!.querySelector<HTMLElement>('.d1-window__close')?.click()
      await flush()
      getMain()!.click()
      await flush()
      expect(exposed.getOpen()).toBe(true)

      // Escape key
      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }))
      await flush()
      expect(exposed.getOpen()).toBe(true)
    })

    it('should keep menu -> modal -> modal parents open on L3 scrim click while collapsing menu -> menu -> menu leaf clicks', async () => {
      const createNestedApp = (middleProps: WindowPropsBasic, leafProps: WindowPropsBasic, isMiddleMenu: boolean) => {
        const container = document.createElement('div')
        document.body.appendChild(container)

        let exposedLevel1!: WindowExpose & { elementHtml: Ref<HTMLDivElement | undefined> }
        let exposedLevel2!: WindowExpose & { elementHtml: Ref<HTMLDivElement | undefined> }
        let exposedLevel3!: WindowExpose & { elementHtml: Ref<HTMLDivElement | undefined> }

        const Level3 = defineComponent({
          inheritAttrs: false,
          setup() {
            const design = new WindowDesign<
              WindowComponents,
              WindowExpose,
              WindowClasses,
              WindowPropsBasic
            >(
              'd1.window',
              reactive<WindowPropsBasic>({ ...defaultsWindow, ...leafProps } as WindowPropsBasic),
              { classes: computed(() => ({ main: { 'd1-window': true } })) }
            )
            exposedLevel3 = design.expose() as typeof exposedLevel3
            return design.render()
          }
        })

        const Level2 = defineComponent({
          inheritAttrs: false,
          setup() {
            const design = new WindowDesign<
              WindowComponents,
              WindowExpose,
              WindowClasses,
              WindowPropsBasic
            >(
              'd1.window',
              reactive<WindowPropsBasic>({ ...defaultsWindow, ...middleProps } as WindowPropsBasic),
              { classes: computed(() => ({ main: { 'd1-window': true } })) }
            )
            exposedLevel2 = design.expose() as typeof exposedLevel2
            return design.render()
          }
        })

        const Level1 = defineComponent({
          inheritAttrs: false,
          setup() {
            const design = new WindowDesign<
              WindowComponents,
              WindowExpose,
              WindowClasses,
              WindowPropsBasic
            >(
              'd1.window',
              reactive<WindowPropsBasic>({ ...defaultsWindow } as WindowPropsBasic),
              { classes: computed(() => ({ main: { 'd1-window': true } })) }
            )
            exposedLevel1 = design.expose() as typeof exposedLevel1
            return design.render()
          }
        })

        const Root = defineComponent({
          setup() {
            return () => h(Level1, {}, {
              control: (control: WindowControlItem) => h('button', { ...control.binds, 'data-test': 'ctrl-l1' }, 'L1'),
              default: () => h(Level2, {}, {
                control: (control: WindowControlItem) => h('button', { ...control.binds, 'data-test': 'ctrl-l2' }, 'L2'),
                default: () => h(Level3, {}, {
                  control: (control: WindowControlItem) => h('button', { ...control.binds, 'data-test': 'ctrl-l3' }, 'L3'),
                  default: () => h('button', { 'data-test': 'leaf-l3' }, 'Leaf')
                })
              })
            })
          }
        })

        const originalGetComputedStyle = window.getComputedStyle
        vi.spyOn(window, 'getComputedStyle').mockImplementation((targetElement: Element, pseudoElement?: string | null) => {
          const baseStyle = originalGetComputedStyle.call(window, targetElement, pseudoElement)
          const dataWindow = (targetElement as HTMLElement).dataset?.window
          let bodyType = ''
          if (dataWindow === exposedLevel1?.elementHtml.value?.dataset.window || dataWindow === exposedLevel3?.elementHtml.value?.dataset.window) {
            bodyType = '--MENU--'
          } else if (dataWindow === exposedLevel2?.elementHtml.value?.dataset.window) {
            bodyType = isMiddleMenu ? '--MENU--' : '--MODAL--'
          }
          if (!bodyType) {
            return baseStyle
          }
          return new Proxy(baseStyle, {
            get(target, prop) {
              if (prop === 'getPropertyValue') {
                return (name: string) => (name === '--sys-type-body' ? bodyType : baseStyle.getPropertyValue(name))
              }
              const value = Reflect.get(target, prop)
              return typeof value === 'function' ? value.bind(target) : value
            }
          })
        })

        const app = createApp(Root)
        app.mount(container)
        cleanups.push(() => {
          app.unmount()
          container.remove()
        })

        return {
          container,
          get exposedLevel1() {
            return exposedLevel1
          },
          get exposedLevel2() {
            return exposedLevel2
          },
          get exposedLevel3() {
            return exposedLevel3
          }
        }
      }

      // Case 1: Menu -> Modal -> Modal -> click L3 scrim keeps L1 & L2 open
      const modalChain = createNestedApp({}, {}, false)
      await flush()

      modalChain.container.querySelector<HTMLElement>('[data-test="ctrl-l1"]')!.click()
      await flush()
      modalChain.exposedLevel1.elementHtml.value!.querySelector<HTMLElement>('[data-test="ctrl-l2"]')!.click()
      await flush()
      modalChain.exposedLevel2.elementHtml.value!.querySelector<HTMLElement>('[data-test="ctrl-l3"]')!.click()
      await flush()

      expect(modalChain.exposedLevel1.getOpen()).toBe(true)
      expect(modalChain.exposedLevel2.getOpen()).toBe(true)
      expect(modalChain.exposedLevel3.getOpen()).toBe(true)

      modalChain.exposedLevel3.elementHtml.value!.click()
      await finishClosing(modalChain.exposedLevel3.elementHtml.value ?? null)

      expect(modalChain.exposedLevel3.getOpen()).toBe(false)
      expect(modalChain.exposedLevel2.getOpen()).toBe(true)
      expect(modalChain.exposedLevel1.getOpen()).toBe(true)

      // Case 2: Menu -> Menu -> Menu -> click autoClose leaf collapses entire menu chain
      vi.restoreAllMocks()
      const menuChain = createNestedApp({}, { autoClose: true }, true)
      await flush()

      menuChain.container.querySelector<HTMLElement>('[data-test="ctrl-l1"]')!.click()
      await flush()
      menuChain.exposedLevel1.elementHtml.value!.querySelector<HTMLElement>('[data-test="ctrl-l2"]')!.click()
      await flush()
      menuChain.exposedLevel2.elementHtml.value!.querySelector<HTMLElement>('[data-test="ctrl-l3"]')!.click()
      await flush()

      menuChain.exposedLevel3.elementHtml.value!.querySelector<HTMLElement>('[data-test="leaf-l3"]')!.click()
      await flush(32)
      menuChain.exposedLevel3.elementHtml.value?.dispatchEvent(new Event('transitionend'))
      await flush(100)
      menuChain.exposedLevel2.elementHtml.value?.dispatchEvent(new Event('transitionend'))
      menuChain.exposedLevel1.elementHtml.value?.dispatchEvent(new Event('transitionend'))
      await flush(250)

      expect(menuChain.exposedLevel3.getOpen()).toBe(false)
      expect(menuChain.exposedLevel2.getOpen()).toBe(false)
      expect(menuChain.exposedLevel1.getOpen()).toBe(false)
    })
  })

  describe('Lifecycle cleanup', () => {
    it('should cancel the opening sequence on unmount and leave no self-rescheduling timers', async () => {
      const cancelSpy = vi.spyOn(globalThis, 'cancelAnimationFrame')
      const { emits } = mountWindow()
      await flush()

      getControl().click()
      await flush(8)

      const callsBeforeUnmount = emits.mock.calls.length

      cleanups.splice(0).reverse().forEach(unmount => unmount())

      expect(cancelSpy).toHaveBeenCalled()

      await flush(1000)

      expect(vi.getTimerCount()).toBe(0)
      expect(emits.mock.calls.length).toBe(callsBeforeUnmount)
    })
  })
})
