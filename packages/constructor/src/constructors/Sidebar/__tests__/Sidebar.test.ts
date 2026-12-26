// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, ref, type App } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { SidebarDesign } from '../SidebarDesign'
import { defaultsSidebar, type SidebarProps } from '../props'
import type { SidebarSlotProps } from '../basicTypes'
import type { SidebarExpose } from '../types'

let app: App | undefined
let host: HTMLElement | undefined

const mount = (values: SidebarProps = {}) => {
  const props = reactive<SidebarProps>({ ...defaultsSidebar, ...values } as SidebarProps)
  const emit = vi.fn((name: string, value: boolean) => {
    // The parent feeds the model back, as v-model:open does
    if (name === 'update:open') {
      props.open = value
    }
  })
  let slot: SidebarSlotProps | undefined

  const Panel = defineComponent({
    setup(_, { expose }) {
      const design = new SidebarDesign(
        'd1.sidebar',
        props,
        {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-sidebar': true } })),
          emits: emit as never
        }
      )

      expose(design.expose())

      return design.render()
    }
  })

  const panel = ref<SidebarExpose>()

  host = document.body.appendChild(document.createElement('div'))
  app = createApp({
    render: () => h(Panel, { ref: panel }, {
      default: (slotProps: SidebarSlotProps) => {
        slot = slotProps
        return h('button', { class: 'test-item' }, 'Item')
      }
    })
  })
  app.mount(host)

  const query = <E extends HTMLElement = HTMLElement>(selector: string) => host?.querySelector(selector) as E

  return {
    props,
    emit,
    panel,
    root: () => query('.d1-sidebar'),
    aside: () => query('aside'),
    item: () => query('.test-item'),
    backdrop: () => query('.d1-sidebar__backdrop'),
    slot: () => slot as SidebarSlotProps
  }
}

const press = (element: Element, key: string) => element.dispatchEvent(
  new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
)

// Imitates the media query of the theme, which marks the root element on wide screens
const mockScreen = (wide: boolean) => {
  const screen = { wide }
  const original = window.getComputedStyle.bind(window)

  vi.stubGlobal('getComputedStyle', (element: Element) => {
    if (element.classList.contains('d1-sidebar')) {
      return { getPropertyValue: () => screen.wide ? '1' : '' }
    }

    return original(element)
  })

  return {
    resize: (value: boolean) => {
      screen.wide = value
      window.dispatchEvent(new Event('resize'))
    }
  }
}

describe('Sidebar', () => {
  afterEach(() => {
    app?.unmount()
    host?.remove()
    app = undefined
    host = undefined
    vi.unstubAllGlobals()
    Reflect.deleteProperty(Element.prototype, 'checkVisibility')
  })

  it('renders the closed panel with the slot and no dialog semantics', () => {
    const view = mount()

    expect(view.root().classList.contains('d1-sidebar--open')).toBe(false)
    expect(view.aside().textContent).toBe('Item')
    expect(view.root().getAttribute('role')).toBeNull()
    expect(view.slot().open).toBe(false)
  })

  it.each(['open', 'modelOpen'] as const)('is opened by the %s property', async (name) => {
    const view = mount()

    view.props[name] = true
    await nextTick()

    expect(view.root().classList.contains('d1-sidebar--open')).toBe(true)
    expect(view.root().getAttribute('role')).toBe('dialog')
    expect(view.root().getAttribute('aria-modal')).toBe('true')
    expect(view.root().getAttribute('aria-label')).toBe('Navigation')
  })

  it('requests opening and closing through the exposed methods and the slot', async () => {
    const view = mount()

    view.panel.value?.toOpen()
    await nextTick()
    expect(view.props.open).toBe(true)
    expect(view.panel.value?.getOpen()).toBe(true)

    view.panel.value?.toClose()
    await nextTick()
    expect(view.props.open).toBe(false)

    view.panel.value?.setOpen(true)
    await nextTick()
    expect(view.props.open).toBe(true)

    view.slot().close()
    await nextTick()
    expect(view.props.open).toBe(false)

    view.panel.value?.toggle()
    await nextTick()
    expect(view.props.open).toBe(true)
    expect(view.emit).toHaveBeenCalledWith('update:modelOpen', true)
  })

  it('is closed by the backdrop and by Escape', async () => {
    const view = mount({ open: true })
    await nextTick()

    view.backdrop().click()
    await nextTick()
    expect(view.props.open).toBe(false)

    view.props.open = true
    await nextTick()
    press(view.item(), 'Escape')
    await nextTick()
    expect(view.props.open).toBe(false)
  })

  it('keeps the focus on the root when the content has nothing to focus', async () => {
    // Without layout jsdom reports no visible elements, as for a panel with text only
    const view = mount()

    view.props.open = true
    await nextTick()
    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(document.activeElement).toBe(view.root())
    expect(view.root().getAttribute('tabindex')).toBe('-1')

    press(view.root(), 'Escape')
    await nextTick()
    expect(view.props.open).toBe(false)
    expect(view.root().hasAttribute('tabindex')).toBe(false)
  })

  it('moves the focus into the open panel and returns it after closing', async () => {
    // jsdom has no layout, so it cannot report the visibility of the elements
    Object.defineProperty(Element.prototype, 'checkVisibility', { configurable: true, value: () => true })
    const trigger = document.body.appendChild(document.createElement('button'))
    const view = mount()
    trigger.focus()

    view.props.open = true
    await nextTick()
    expect(document.activeElement).toBe(view.item())

    view.props.open = false
    await nextTick()
    await vi.waitFor(() => expect(document.activeElement).toBe(trigger))
    trigger.remove()
  })

  it('is neither a dialog nor closable on the adaptive wide screen', async () => {
    const screen = mockScreen(true)
    const view = mount({ adaptive: 'staticAlways', open: true })
    await nextTick()

    expect(view.root().getAttribute('role')).toBeNull()
    expect(view.slot().static).toBe(true)
    press(view.item(), 'Escape')
    expect(view.emit).not.toHaveBeenCalled()

    // The panel asks to be closed instead of covering the page unexpectedly
    screen.resize(false)
    await nextTick()
    await nextTick()
    expect(view.props.open).toBe(false)
    expect(view.slot().static).toBe(false)
  })

  it('takes the tag and the label of the panel', () => {
    const view = mount({ tag: 'section', ariaLabel: 'Menu' })

    expect(view.root().querySelector('section')?.getAttribute('aria-label')).toBe('Menu')
  })
})
