// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, type App } from 'vue'
import { HorizontalScroll } from '../HorizontalScroll'
import { HorizontalScrollDesign } from '../HorizontalScrollDesign'
import type { HorizontalScrollControlItem } from '../basicTypes'
import type { HorizontalScrollProps } from '../props'
import type {
  HorizontalScrollClasses,
  HorizontalScrollComponents,
  HorizontalScrollExpose
} from '../types'

const createTestComponent = (
  ItemConstructor: typeof HorizontalScroll = HorizontalScroll,
  onExpose?: (exposed: ReturnType<HorizontalScrollDesign<
    HorizontalScrollComponents,
    HorizontalScrollExpose,
    HorizontalScrollClasses,
    HorizontalScrollProps
  >['expose']>) => void
) => defineComponent({
  name: 'DHorizontalScrollDesignTest',
  inheritAttrs: false,
  props: {
    bleed: { type: Boolean, default: undefined },
    align: { type: String, default: undefined },
    tag: { type: String, default: undefined }
  },
  setup(props, { emit, expose }) {
    const design = new HorizontalScrollDesign<
      HorizontalScrollComponents,
      HorizontalScrollExpose,
      HorizontalScrollClasses,
      HorizontalScrollProps
    >(
      'd1.horizontalScroll',
      props as Readonly<HorizontalScrollProps>,
      {
        emits: emit,
        classes: computed(() => ({ main: { 'd1-horizontalScroll': true } })),
        styles: computed(() => ({ gap: '8px' }))
      },
      ItemConstructor
    )

    const exposed = design.expose()
    onExpose?.(exposed)
    expose(exposed)
    return design.render()
  }
})

describe('HorizontalScrollDesign', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  const mountComponent = (
    component: ReturnType<typeof createTestComponent>,
    propsAndAttrs: Record<string, unknown> = {},
    slots?: Record<string, (slotProps: HorizontalScrollControlItem) => unknown>
  ) => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const app = createApp({
      render: () => h(component, propsAndAttrs, slots)
    })
    app.mount(container)
    mountedApps.push({ app, container })

    return {
      container,
      element: container.firstElementChild as HTMLElement
    }
  }

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
    vi.restoreAllMocks()
  })

  it('should render with default div tag, merged attrs/classes/styles, and slotData', () => {
    const slotSpy = vi.fn((slotProps: HorizontalScrollControlItem) => [
      h('span', slotProps.binds, 'Item 1'),
      h('span', { class: [slotProps.classItem, slotProps.classItemSelected] }, 'Item 2')
    ])

    const Component = createTestComponent()
    const { element } = mountComponent(
      Component,
      {
        'id': 'scroll-region',
        'class': 'custom-scroll',
        'style': 'padding: 4px;',
        'data-testid': 'horizontal-scroll'
      },
      { default: slotSpy }
    )

    expect(element.tagName).toBe('DIV')
    expect(element.id).toBe('scroll-region')
    expect(element.classList.contains('d1-horizontalScroll')).toBe(true)
    expect(element.classList.contains('custom-scroll')).toBe(true)
    expect(element.getAttribute('style')).toContain('gap: 8px')
    expect(element.getAttribute('style')).toContain('padding: 4px')
    expect(element.getAttribute('data-testid')).toBe('horizontal-scroll')
    expect(slotSpy).toHaveBeenCalledWith({
      classItem: 'd1-horizontalScroll__item',
      classItemSelected: 'd1-horizontalScroll__item--selected',
      binds: { class: 'd1-horizontalScroll__item' }
    })
  })

  it('should expose HorizontalScrollExpose API and elementHtml', () => {
    let capturedExpose: ReturnType<HorizontalScrollDesign<
      HorizontalScrollComponents,
      HorizontalScrollExpose,
      HorizontalScrollClasses,
      HorizontalScrollProps
    >['expose']> | undefined

    const Component = createTestComponent(HorizontalScroll, (exposed) => {
      capturedExpose = exposed
    })

    const { element } = mountComponent(Component, { tag: 'nav' })

    expect(element.tagName).toBe('NAV')
    expect(capturedExpose).toBeDefined()
    expect(capturedExpose?.getElement()).toBe(element)
    expect(capturedExpose?.elementHtml?.value).toBe(element)
    expect(capturedExpose?.toSelected).toBeTypeOf('function')
  })

  it('should compose external onWheel with internal scroll wheel binding via mergeProps', () => {
    const externalOnWheel = vi.fn()
    const Component = createTestComponent()
    const { element } = mountComponent(Component, { onWheel: externalOnWheel })

    Object.defineProperty(element, 'scrollWidth', { value: 400, configurable: true })
    Object.defineProperty(element, 'clientWidth', { value: 200, configurable: true })
    element.scrollLeft = 0

    element.dispatchEvent(new WheelEvent('wheel', { deltaY: 40, cancelable: true }))

    expect(externalOnWheel).toHaveBeenCalledTimes(1)
    expect(element.scrollLeft).toBe(40)
  })

  it('should support injecting a custom HorizontalScroll ItemConstructor subclass', () => {
    class CustomHorizontalScroll extends HorizontalScroll {
      override get tag(): string {
        return 'section'
      }
    }

    const Component = createTestComponent(CustomHorizontalScroll)
    const { element } = mountComponent(Component)

    expect(element.tagName).toBe('SECTION')
  })
})
