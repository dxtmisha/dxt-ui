// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { computed, createApp, createSSRApp, defineComponent, h, nextTick, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import type { ConstrClasses, ConstrExpose, ConstrStyles } from '@dxtmisha/functional'

import { ScrollSticky } from '../ScrollSticky'
import { ScrollStickyDesign } from '../ScrollStickyDesign'
import type { ScrollStickyBindItem } from '../basicTypes'
import { defaultsScrollSticky, type ScrollStickyProps, type ScrollStickyPropsBasic } from '../props'
import type {
  ScrollStickyClasses,
  ScrollStickyComponents,
  ScrollStickyExpose,
  ScrollStickySlots
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

/**
 * Mounts a ScrollStickyDesign host component for isolated testing and registers automatic cleanup.
 *
 * Монтирует хост-компонент ScrollStickyDesign для изолированного тестирования и регистрирует автоматическую очистку.
 * @param initialProps initial component properties / начальные свойства компонента
 * @param slots optional component slots / необязательные слоты компонента
 * @param extraAttrs optional fallthrough attributes / необязательные дополнительные атрибуты
 * @param ItemConstructor optional ScrollSticky constructor override / необязательное переопределение конструктора ScrollSticky
 * @param name optional design component name / необязательное имя компонента дизайна
 * @returns mounted container, reactive state, and exposed API getter / контейнер, реактивное состояние и геттер открытого API
 */
function mountScrollStickyDesign(
  initialProps: ScrollStickyProps = { ...defaultsScrollSticky },
  slots?: ScrollStickySlots,
  extraAttrs: Record<string, unknown> = {},
  ItemConstructor: typeof ScrollSticky = ScrollSticky,
  name: string = 'd1.scrollSticky'
) {
  const state = reactive<ScrollStickyProps>({ ...defaultsScrollSticky, ...initialProps })
  let exposed!: ConstrExpose<HTMLDivElement, ScrollStickyExpose>

  const Host = defineComponent({
    inheritAttrs: false,
    setup() {
      const classes = computed<ConstrClasses>(() => ({ main: { [name.replace('.', '-')]: true } }))
      const styles = computed<ConstrStyles>(() => ({ '--ss-z': '64' }))

      const design = new ScrollStickyDesign<
        ScrollStickyComponents,
        ScrollStickyExpose,
        ScrollStickyClasses,
        ScrollStickyPropsBasic
      >(name, state, { classes, styles }, ItemConstructor)

      exposed = design.expose()
      expectTypeOf(exposed).toEqualTypeOf<ConstrExpose<HTMLDivElement, ScrollStickyExpose>>()
      return design.render()
    }
  })

  const container = document.createElement('div')
  document.body.appendChild(container)
  const app = createApp({
    render: () => h(Host, extraAttrs, slots as Record<string, () => unknown>)
  })
  app.mount(container)
  cleanups.push(() => {
    app.unmount()
    container.remove()
  })

  return {
    container,
    state,
    getExposed: () => exposed
  }
}

describe('ScrollStickyDesign (isolated class)', () => {
  it('renders context and scroll elements, binds elementHtml to context, and toggles scroll on visible', async () => {
    const { container, state, getExposed } = mountScrollStickyDesign(
      { visible: true },
      {
        default: ({ onResize }) => [
          h('button', { type: 'button', class: 'resize-button', onClick: onResize }, 'Resize')
        ]
      },
      {
        'class': 'external-sticky',
        'style': { maxWidth: '500px' },
        'data-testid': 'scroll-sticky-root'
      }
    )

    const root = container.querySelector('[data-testid="scroll-sticky-root"]') as HTMLElement
    const contextElement = root.querySelector('.d1-scrollSticky__context') as HTMLElement
    const scrollElement = root.querySelector('.d1-scrollSticky__scroll') as HTMLElement

    expect(root.classList.contains('d1-scrollSticky')).toBe(true)
    expect(root.classList.contains('external-sticky')).toBe(true)
    expect(root.style.getPropertyValue('--ss-z')).toBe('64')
    expect(root.style.maxWidth).toBe('500px')
    expect(contextElement).not.toBeNull()
    expect(contextElement.getAttribute('tabindex')).toBe('0')
    expect(scrollElement).not.toBeNull()
    expect(getExposed().elementHtml?.value).toBe(contextElement)

    state.visible = false
    await nextTick()
    expect(root.querySelector('.d1-scrollSticky__scroll')).toBeNull()

    state.visible = true
    await nextTick()
    expect(root.querySelector('.d1-scrollSticky__scroll')).not.toBeNull()
  })

  it('delegates default slot onResize callback to the injected ItemConstructor instance', () => {
    const resizeSpy = vi.fn()

    /** Custom ScrollSticky logic subclass capturing onResize / Подкласс ScrollSticky для отслеживания onResize */
    class CustomScrollSticky extends ScrollSticky {
      override readonly onResize = resizeSpy
    }

    const { container } = mountScrollStickyDesign(
      { visible: true },
      {
        default: ({ onResize }) => [
          h('button', { type: 'button', class: 'trigger-resize', onClick: onResize }, 'Resize')
        ]
      },
      {},
      CustomScrollSticky
    )

    const button = container.querySelector<HTMLButtonElement>('.trigger-resize')
    button?.click()

    expect(resizeSpy).toHaveBeenCalledOnce()
  })

  it('supports custom #context and #scroll replacement slots with full bind contracts and respects visible=false', async () => {
    let contextPayload: ScrollStickyBindItem | undefined
    let scrollPayload: ScrollStickyBindItem | undefined
    const scrollSlotSpy = vi.fn((slotProps: ScrollStickyBindItem) => {
      scrollPayload = slotProps
      return [h('aside', { ...slotProps.bindsScroll, 'data-custom-scroll': 'yes' }, 'Custom Scroll')]
    })

    const { container, state, getExposed } = mountScrollStickyDesign(
      { visible: true },
      {
        context: (slotProps) => {
          contextPayload = slotProps
          return [h('section', { ...slotProps.bindsContext, 'data-custom-context': 'yes' }, 'Custom Context')]
        },
        scroll: scrollSlotSpy
      }
    )

    const customContext = container.querySelector('section[data-custom-context="yes"]')
    const customScroll = container.querySelector('aside[data-custom-scroll="yes"]')

    expect(customContext?.classList.contains('d1-scrollSticky__context')).toBe(true)
    expect(customContext?.getAttribute('tabindex')).toBe('0')
    expect(customScroll?.classList.contains('d1-scrollSticky__scroll')).toBe(true)
    expect(getExposed().elementHtml?.value).toBe(customContext)

    expect(contextPayload?.class).toBe('d1-scrollSticky__context')
    expect(contextPayload?.tabindex).toBe(0)
    expect(contextPayload?.binds).toEqual(contextPayload?.bindsContext)
    expect(contextPayload?.bindsScroll.class).toBe('d1-scrollSticky__scroll')

    expect(scrollPayload?.class).toBe('d1-scrollSticky__scroll')
    expect(scrollPayload?.binds).toEqual(scrollPayload?.bindsScroll)
    expect(scrollPayload?.bindsContext.class).toBe('d1-scrollSticky__context')

    scrollSlotSpy.mockClear()
    state.visible = false
    await nextTick()

    expect(container.querySelector('aside[data-custom-scroll="yes"]')).toBeNull()
    expect(scrollSlotSpy).not.toHaveBeenCalled()
  })

  it('hydrates server-rendered markup cleanly without DOM mismatch', async () => {
    const createRootComponent = () => defineComponent({
      inheritAttrs: false,
      setup() {
        const classes = computed<ConstrClasses>(() => ({ main: { 'd1-scrollSticky': true } }))
        const design = new ScrollStickyDesign<
          ScrollStickyComponents,
          ScrollStickyExpose,
          ScrollStickyClasses,
          ScrollStickyPropsBasic
        >('d1.scrollSticky', { visible: true }, { classes })

        return design.render()
      }
    })

    const Root = defineComponent({
      setup: () => () => h(createRootComponent(), { 'data-testid': 'hydrate-sticky' }, {
        default: () => [h('div', { class: 'content' }, 'SSR Content')]
      })
    })

    const html = await renderToString(createSSRApp(Root))
    const host = document.createElement('div')
    host.innerHTML = html
    document.body.appendChild(host)
    const existingRoot = host.firstElementChild
    const app = createSSRApp(Root)

    try {
      app.mount(host)
      await nextTick()

      expect(host.firstElementChild).toBe(existingRoot)
      expect(host.querySelector('.d1-scrollSticky__context .content')?.textContent).toBe('SSR Content')
      expect(host.querySelector('.d1-scrollSticky__scroll')).not.toBeNull()
    } finally {
      app.unmount()
      host.remove()
    }
  })

  it('isolates namespaces, visibility, and exposed refs across multiple instances', () => {
    const first = mountScrollStickyDesign({ visible: true }, undefined, {}, ScrollSticky, 'd1.scrollSticky')
    const second = mountScrollStickyDesign({ visible: false }, undefined, {}, ScrollSticky, 'd2.scrollSticky')

    expect(first.container.querySelector('.d1-scrollSticky__context')).not.toBeNull()
    expect(first.container.querySelector('.d1-scrollSticky__scroll')).not.toBeNull()
    expect(second.container.querySelector('.d2-scrollSticky__context')).not.toBeNull()
    expect(second.container.querySelector('.d2-scrollSticky__scroll')).toBeNull()
    expect(first.getExposed().elementHtml?.value).not.toBe(second.getExposed().elementHtml?.value)
  })
})
