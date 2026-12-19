// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { computed, createApp, createSSRApp, defineComponent, h, nextTick, reactive, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { type ConstrClasses, type ConstrExpose, type ConstrStyles, ServerStorage } from '@dxtmisha/functional'

import { SelectableArea } from '../SelectableArea'
import { SelectableAreaItem } from '../SelectableAreaItem'
import { SelectableAreaDesign } from '../SelectableAreaDesign'
import type { SelectableAreaControl } from '../basicTypes'
import type { SelectableAreaPropsBasic } from '../props'
import type {
  SelectableAreaClasses,
  SelectableAreaComponents,
  SelectableAreaExpose
} from '../types'

describe('SelectableAreaDesign', () => {
  const mountedApps: Array<{ unmount: () => void, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()!
      entry.unmount()
      entry.container.remove()
    }

    ServerStorage.reset()
    vi.restoreAllMocks()
  })

  it('should expose public renderSquare with square class and aria-hidden="true"', () => {
    const props = reactive<SelectableAreaPropsBasic>({})
    const classes = computed<ConstrClasses>(() => ({
      main: { 'd1-selectableArea': true }
    }))

    let designInstance: SelectableAreaDesign<
      SelectableAreaComponents,
      SelectableAreaExpose,
      SelectableAreaClasses,
      SelectableAreaPropsBasic
    > | undefined

    const TestComponent = defineComponent({
      inheritAttrs: false,
      setup() {
        designInstance = new SelectableAreaDesign(
          'd1.selectableArea',
          props,
          { classes }
        )

        return designInstance.render()
      }
    })

    const container = document.createElement('div')
    document.body.appendChild(container)
    const app = createApp(TestComponent)
    app.mount(container)
    mountedApps.push({ unmount: () => app.unmount(), container })

    const squareVNode = designInstance!.renderSquare()
    expect(squareVNode.type).toBe('div')
    expect(squareVNode.props?.class).toBe('d1-selectableArea__square')
    expect(squareVNode.props?.['aria-hidden']).toBe('true')
    expect(container.querySelector('.d1-selectableArea__square')?.getAttribute('aria-hidden')).toBe('true')
  })

  it('should support custom ItemConstructor injection, reactive tag fallback, and typed expose API', async () => {
    const resetSpy = vi.fn()
    const setSelectedSpy = vi.fn()

    class CustomSelectableAreaItem extends SelectableAreaItem {
      override readonly reset = resetSpy
    }

    /** Custom SelectableArea logic subclass for DI verification / Пользовательский подкласс SelectableArea для проверки DI */
    class CustomSelectableArea extends SelectableArea {
      override readonly setSelected = setSelectedSpy

      constructor(...parameters: ConstructorParameters<typeof SelectableArea>) {
        super(
          parameters[0],
          parameters[1],
          parameters[2],
          parameters[3],
          parameters[4],
          parameters[5],
          { item: CustomSelectableAreaItem }
        )
      }
    }

    const props = reactive<SelectableAreaPropsBasic>({ tag: 'article' })
    let exposed!: ConstrExpose<HTMLDivElement, SelectableAreaExpose>

    const TestComponent = defineComponent({
      inheritAttrs: false,
      setup(_props, { expose }) {
        const design = new SelectableAreaDesign<
          SelectableAreaComponents,
          SelectableAreaExpose,
          SelectableAreaClasses,
          SelectableAreaPropsBasic
        >(
          'd1.selectableArea',
          props,
          undefined,
          CustomSelectableArea
        )

        exposed = design.expose()
        expectTypeOf(exposed).toEqualTypeOf<ConstrExpose<HTMLDivElement, SelectableAreaExpose>>()
        expose(exposed)
        return design.render()
      }
    })

    const container = document.createElement('div')
    document.body.appendChild(container)
    const app = createApp(TestComponent)
    app.mount(container)

    expect(container.firstElementChild?.tagName).toBe('ARTICLE')
    expect(exposed.elementHtml?.value).toBe(container.firstElementChild)

    props.tag = '   '
    await nextTick()
    expect(container.firstElementChild?.tagName).toBe('DIV')

    exposed.setSelected(['x'])
    expect(setSelectedSpy).toHaveBeenCalledWith(['x'])

    exposed.reset()
    expect(resetSpy).toHaveBeenCalledTimes(1)

    app.unmount()
    container.remove()
    expect(exposed.elementHtml?.value).toBeNull()
  })

  it('should merge external attrs, classes, styles, and mousedown handlers via mergeProps without overwriting', async () => {
    const externalMousedown = vi.fn()
    const props = reactive<SelectableAreaPropsBasic>({})
    const styles = ref<ConstrStyles>({ '--d1-selectableArea-color': 'blue' })
    const classes = computed<ConstrClasses>(() => ({
      main: { 'd1-selectableArea': true }
    }))

    const InnerComponent = defineComponent({
      inheritAttrs: false,
      setup() {
        const design = new SelectableAreaDesign<
          SelectableAreaComponents,
          SelectableAreaExpose,
          SelectableAreaClasses,
          SelectableAreaPropsBasic
        >(
          'd1.selectableArea',
          props,
          { classes, styles }
        )

        return design.render()
      }
    })

    const RootComponent = defineComponent({
      setup() {
        return () => h(
          InnerComponent,
          {
            'data-testid': 'design-root',
            'class': 'custom-user-class',
            'style': { padding: '8px' },
            'onMousedown': externalMousedown
          },
          {
            default: (control: SelectableAreaControl) => h(
              'div',
              {
                'class': [control.className, control.classClick],
                'data-value': 'one',
                'onClick': control.onClick
              },
              'One'
            )
          }
        )
      }
    })

    const container = document.createElement('div')
    document.body.appendChild(container)
    const app = createApp(RootComponent)
    app.mount(container)
    mountedApps.push({ unmount: () => app.unmount(), container })

    const rootElement = container.querySelector<HTMLElement>('[data-testid="design-root"]')!
    expect(rootElement.classList.contains('d1-selectableArea')).toBe(true)
    expect(rootElement.classList.contains('custom-user-class')).toBe(true)
    expect(rootElement.style.padding).toBe('8px')
    expect(rootElement.style.getPropertyValue('--d1-selectableArea-color')).toBe('blue')

    // External mousedown AND internal square drag listener both fire
    rootElement.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0, clientX: 10, clientY: 10 }))
    expect(externalMousedown).toHaveBeenCalledTimes(1)
    expect(rootElement.querySelector('.d1-selectableArea__square')?.classList.contains('d1-selectableArea__square--show')).toBe(true)

    window.dispatchEvent(new MouseEvent('mouseup', { buttons: 0 }))

    // Slot click handler selects item
    const itemElement = rootElement.querySelector<HTMLElement>('[data-value="one"]')!
    itemElement.click()
    await nextTick()
    expect(itemElement.classList.contains('d1-selectableArea__item--selected')).toBe(true)
  })

  it('should hydrate server-rendered markup cleanly without DOM mismatch', async () => {
    const createRoot = () => {
      const Inner = defineComponent({
        inheritAttrs: false,
        setup() {
          const design = new SelectableAreaDesign<
            SelectableAreaComponents,
            SelectableAreaExpose,
            SelectableAreaClasses,
            SelectableAreaPropsBasic
          >(
            'd1.selectableArea',
            { tag: 'section' },
            { classes: computed<ConstrClasses>(() => ({ main: { 'd1-selectableArea': true } })) }
          )

          return design.render()
        }
      })

      return defineComponent({
        setup: () => () => h(
          Inner,
          { 'data-testid': 'hydrate-area' },
          {
            default: (control: SelectableAreaControl) => h(
              'div',
              { 'class': control.className, 'data-value': 'item-1' },
              'Item 1'
            )
          }
        )
      })
    }

    ServerStorage.reset()
    const ssrStorage: Record<string, unknown> = {}
    ServerStorage.init(() => ssrStorage)
    const html = await renderToString(createSSRApp(createRoot()))

    ServerStorage.reset()
    const clientStorage: Record<string, unknown> = {}
    ServerStorage.init(() => clientStorage)
    const host = document.createElement('div')
    host.innerHTML = html
    document.body.appendChild(host)
    const existingRoot = host.firstElementChild
    const app = createSSRApp(createRoot())

    try {
      app.mount(host)
      await nextTick()

      expect(host.firstElementChild).toBe(existingRoot)
      expect(host.firstElementChild?.tagName).toBe('SECTION')
      expect(host.querySelector('.d1-selectableArea__square')?.getAttribute('aria-hidden')).toBe('true')
    } finally {
      app.unmount()
      host.remove()
    }
  })

  it('should isolate rendered elements, classes, and exposed refs across multiple instances', () => {
    let firstExposed!: ConstrExpose<HTMLDivElement, SelectableAreaExpose>
    let secondExposed!: ConstrExpose<HTMLDivElement, SelectableAreaExpose>

    const First = defineComponent({
      inheritAttrs: false,
      setup() {
        const design = new SelectableAreaDesign<
          SelectableAreaComponents,
          SelectableAreaExpose,
          SelectableAreaClasses,
          SelectableAreaPropsBasic
        >(
          'd1.selectableArea',
          { tag: 'section' },
          { classes: computed<ConstrClasses>(() => ({ main: { 'd1-selectableArea': true } })) }
        )
        firstExposed = design.expose()
        return design.render()
      }
    })

    const Second = defineComponent({
      inheritAttrs: false,
      setup() {
        const design = new SelectableAreaDesign<
          SelectableAreaComponents,
          SelectableAreaExpose,
          SelectableAreaClasses,
          SelectableAreaPropsBasic
        >(
          'd2.selectableArea',
          { tag: 'nav' },
          { classes: computed<ConstrClasses>(() => ({ main: { 'd2-selectableArea': true } })) }
        )
        secondExposed = design.expose()
        return design.render()
      }
    })

    const container = document.createElement('div')
    document.body.appendChild(container)
    const app = createApp(defineComponent({
      setup: () => () => h('div', [h(First), h(Second)])
    }))
    app.mount(container)
    mountedApps.push({ unmount: () => app.unmount(), container })

    expect(firstExposed.elementHtml?.value?.tagName).toBe('SECTION')
    expect(secondExposed.elementHtml?.value?.tagName).toBe('NAV')
    expect(firstExposed.elementHtml?.value?.querySelector('.d1-selectableArea__square')).not.toBeNull()
    expect(secondExposed.elementHtml?.value?.querySelector('.d2-selectableArea__square')).not.toBeNull()
    expect(firstExposed.elementHtml?.value).not.toBe(secondExposed.elementHtml?.value)
  })
})
