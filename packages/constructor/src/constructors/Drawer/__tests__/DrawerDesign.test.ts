// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'

import { Drawer } from '../Drawer'
import { DrawerDesign } from '../DrawerDesign'
import type { DrawerProps } from '../props'
import type {
  DrawerClasses,
  DrawerComponents,
  DrawerExpose
} from '../types'
import { MockActions, MockBars, MockWindow } from './testComponents'

describe('DrawerDesign (Unit)', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    cleanups.splice(0).reverse().forEach(cleanup => cleanup())
    vi.restoreAllMocks()
  })

  it('generates all BEM subclasses in initClasses and empty styles in initStyles', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    let classes!: Partial<DrawerClasses>
    let styles!: Record<string, unknown>

    const Component = defineComponent({
      setup() {
        const props = reactive<DrawerProps>({})
        const design = new DrawerDesign<
          DrawerComponents,
          DrawerExpose,
          DrawerClasses,
          DrawerProps
        >('d1.drawer', props)

        classes = (design as unknown as { initClasses: () => Partial<DrawerClasses> }).initClasses()
        styles = (design as unknown as { initStyles: () => Record<string, unknown> }).initStyles()
        return design.render()
      }
    })

    const app = createApp(Component)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(classes.main).toEqual({})
    expect(classes.title).toBe('d1-drawer__title')
    expect(classes.header).toBe('d1-drawer__header')
    expect(classes.body).toBe('d1-drawer__body')
    expect(classes.footer).toBe('d1-drawer__footer')
    expect(styles).toEqual({})
  })

  it('initializes all DrawerExpose methods and elementHtml via initExpose', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    let exposed!: DrawerExpose

    const Component = defineComponent({
      setup() {
        const props = reactive<DrawerProps>({})
        const design = new DrawerDesign<
          DrawerComponents,
          DrawerExpose,
          DrawerClasses,
          DrawerProps
        >('d1.drawer', props)

        exposed = design.expose()
        return design.render()
      }
    })

    const app = createApp(Component)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(exposed).toBeDefined()
    expect(exposed.elementHtml).toBeDefined()
    expect(typeof exposed.getId).toBe('function')
    expect(typeof exposed.getOpen).toBe('function')
    expect(typeof exposed.getControl).toBe('function')
    expect(typeof exposed.getWindowElement).toBe('function')
    expect(typeof exposed.setOpen).toBe('function')
    expect(typeof exposed.toOpen).toBe('function')
    expect(typeof exposed.toClose).toBe('function')
    expect(typeof exposed.toggle).toBe('function')
  })

  it('supports overriding ItemConstructor in DrawerDesign constructor', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    class CustomDrawer extends Drawer {}
    let itemInstance: unknown

    const Component = defineComponent({
      setup() {
        const props = reactive<DrawerProps>({})
        const design = new DrawerDesign<
          DrawerComponents,
          DrawerExpose,
          DrawerClasses,
          DrawerProps
        >('d1.drawer', props, undefined, CustomDrawer)

        itemInstance = (design as unknown as { item: Drawer }).item
        return design.render()
      }
    })

    const app = createApp(Component)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(itemInstance).toBeInstanceOf(CustomDrawer)
  })

  it('forwards control, title, header, default, and footer slots through initRender and sub-render helpers', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    const Component = defineComponent({
      inheritAttrs: false,
      setup() {
        const props = reactive<DrawerProps>({
          barsBackHide: true,
          position: 'left',
          actionsList: [{ label: 'Apply', value: 'apply' }]
        })
        const design = new DrawerDesign<
          DrawerComponents,
          DrawerExpose,
          DrawerClasses,
          DrawerProps
        >('d1.drawer', props, {
          components: {
            window: MockWindow,
            bars: MockBars,
            actions: MockActions
          }
        })

        return design.render()
      }
    })

    const Root = defineComponent({
      render() {
        return h(Component, { 'data-testid': 'design-drawer', 'class': 'custom-drawer' }, {
          control: () => h('button', { class: 'slot-control' }, 'Trigger'),
          title: () => h('h3', { class: 'slot-title' }, 'Title Content'),
          header: () => h('div', { class: 'slot-header' }, 'Header Content'),
          default: () => h('p', { class: 'slot-body' }, 'Body Content'),
          footer: () => h('div', { class: 'slot-footer' }, 'Footer Content')
        })
      }
    })

    const app = createApp(Root)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    const windowElement = container.querySelector<HTMLElement>('[data-window-mock]')
    expect(windowElement).not.toBeNull()
    expect(windowElement?.getAttribute('data-testid')).toBe('design-drawer')
    expect(windowElement?.classList.contains('custom-drawer')).toBe(true)
    expect(windowElement?.getAttribute('data-alignment')).toBe('leftFull')
    expect(windowElement?.getAttribute('data-origin')).toBe('leftToRight')

    // Title slot receives labelId because Bars label is not set
    const titleWrapper = container.querySelector<HTMLElement>('.d1-drawer__title')
    expect(titleWrapper).not.toBeNull()
    expect(titleWrapper?.getAttribute('id')).toBe(windowElement?.getAttribute('aria-labelledby'))

    expect(container.querySelector('.slot-control')?.textContent).toBe('Trigger')
    expect(container.querySelector('.d1-drawer__title .slot-title')?.textContent).toBe('Title Content')
    expect(container.querySelector('.d1-drawer__header .slot-header')?.textContent).toBe('Header Content')
    expect(container.querySelector('.d1-drawer__body .slot-body')?.textContent).toBe('Body Content')
    expect(container.querySelector('.d1-drawer__footer .slot-footer')?.textContent).toBe('Footer Content')
    expect(container.querySelector<HTMLElement>('[data-actions-mock]')?.getAttribute('data-align')).toBe('right')
  })

  it('omits empty slot wrappers and drops duplicate id on title wrapper when Bars owns labelId', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    const Component = defineComponent({
      inheritAttrs: false,
      setup() {
        const props = reactive<DrawerProps>({
          barsLabel: 'Bars Heading',
          barsBackHide: true
        })
        const design = new DrawerDesign<
          DrawerComponents,
          DrawerExpose,
          DrawerClasses,
          DrawerProps
        >('d1.drawer', props, {
          components: {
            window: MockWindow,
            bars: MockBars,
            actions: MockActions
          }
        })

        return design.render()
      }
    })

    const Root = defineComponent({
      render() {
        return h(Component, null, {
          title: () => h('span', 'Subtitle')
        })
      }
    })

    const app = createApp(Root)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    const windowElement = container.querySelector<HTMLElement>('[data-window-mock]')
    const labelledBy = windowElement?.getAttribute('aria-labelledby')
    expect(labelledBy).toBeTruthy()
    expect(container.querySelector(`[data-bars-mock] h2#${labelledBy}`)?.textContent).toBe('Bars Heading')
    expect(container.querySelector('.d1-drawer__title')?.getAttribute('id')).toBeNull()
    expect(container.querySelector('.d1-drawer__header')).toBeNull()
    expect(container.querySelector('.d1-drawer__body')).toBeNull()
    expect(container.querySelector('.d1-drawer__footer')).toBeNull()
  })
})
