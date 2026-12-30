// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, effectScope, h, nextTick, reactive } from 'vue'
import { DesignComp, DesignName } from '@dxtmisha/functional'

import { DrawerInclude } from '../DrawerInclude'
import type { DrawerPropsInclude } from '../basicTypes'
import { TestDrawer } from './testComponents'

describe('DrawerInclude', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('evaluates static is() visibility boundaries accurately', () => {
    expect(DrawerInclude.is(undefined)).toBe(false)
    expect(DrawerInclude.is({})).toBe(false)
    expect(DrawerInclude.is({ drawerAttrs: undefined })).toBe(false)
    expect(DrawerInclude.is({ drawerAttrs: {} })).toBe(true)
    expect(DrawerInclude.is({ drawerAttrs: { position: 'left', open: true } })).toBe(true)
  })

  it('computes reactive is getter and merges extra props with drawerAttrs in binds', () => {
    const scope = effectScope()
    const state = reactive<DrawerPropsInclude>({})
    const naming = new DesignName('d1.page')

    const include = scope.run(() => new DrawerInclude(
      () => state,
      naming,
      undefined,
      () => ({ position: 'right', divider: true, barsLabel: 'Default Title' })
    ))!

    expect(include.is).toBe(false)
    expect(include.binds.value.class).toBe('d1-page__drawer')
    expect(include.binds.value.position).toBe('right')
    expect(include.binds.value.divider).toBe(true)
    expect(include.binds.value.barsLabel).toBe('Default Title')
    expect(include.binds.value.ref).toBeDefined()

    state.drawerAttrs = {
      position: 'left',
      divider: false,
      barsLabel: 'Override Title'
    }

    expect(include.is).toBe(true)
    expect(include.binds.value.position).toBe('left')
    expect(include.binds.value.divider).toBe(false)
    expect(include.binds.value.barsLabel).toBe('Override Title')

    // Without registered components, render() returns an empty array
    expect(include.render()).toEqual([])

    scope.stop()
  })

  it('handles expose proxy calls safely before mounting when element ref is unset', () => {
    const scope = effectScope()
    const naming = new DesignName('d1.page')
    const include = scope.run(() => new DrawerInclude(
      { drawerAttrs: {} },
      naming
    ))!

    const exposed = include.expose

    expect(include.getElement()).toBeUndefined()
    expect(exposed.getId()).toBeUndefined()
    expect(exposed.getOpen()).toBe(false)
    expect(exposed.getControl()).toBeUndefined()
    expect(exposed.getWindowElement()).toBeUndefined()
    expect(() => exposed.toOpen()).not.toThrow()
    expect(() => exposed.toClose()).not.toThrow()
    expect(() => exposed.toggle()).not.toThrow()
    expect(() => exposed.setOpen(true)).not.toThrow()

    scope.stop()
  })

  it('renders embedded Drawer reactively, forwards slots, and wires all exposeItems to the mounted ref', async () => {
    const state = reactive<DrawerPropsInclude>({
      drawerAttrs: {
        position: 'bottom',
        barsLabel: 'Included Drawer',
        divider: false
      }
    })
    let drawerInclude!: DrawerInclude

    const Host = defineComponent({
      setup() {
        const naming = new DesignName('d1.page')
        const components = new DesignComp({ drawer: TestDrawer }, state)

        drawerInclude = new DrawerInclude(
          state,
          naming,
          components,
          { position: 'right', divider: true }
        )

        return () => h('div', drawerInclude.render({
          default: () => h('p', { class: 'included-body' }, 'Embedded Content')
        }))
      }
    })

    const host = document.createElement('div')
    document.body.append(host)
    const app = createApp(Host)
    app.mount(host)
    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    await nextTick()

    const windowElement = host.querySelector<HTMLElement>('[data-window-mock]')
    expect(windowElement).not.toBeNull()
    expect(windowElement?.classList.contains('d1-page__drawer')).toBe(true)
    expect(windowElement?.classList.contains('d1-drawer--position--bottom')).toBe(true)
    expect(windowElement?.classList.contains('d1-drawer--divider')).toBe(false)
    expect(windowElement?.getAttribute('data-alignment')).toBe('bottomFull')
    expect(windowElement?.getAttribute('data-origin')).toBe('bottomToTop')
    expect(host.querySelector('.included-body')?.textContent).toBe('Embedded Content')

    // Verify mounted ref and all 8 exposeItems methods
    const mountedReference = drawerInclude.getElement()
    const exposed = drawerInclude.expose

    expect(mountedReference).toBeDefined()
    expect(exposed.getId()).toBe('drawer-window-1')
    expect(exposed.getOpen()).toBe(false)
    expect(exposed.getControl()).toBeDefined()
    expect(exposed.getWindowElement()).toBeDefined()

    await exposed.toOpen()
    await nextTick()
    expect(exposed.getOpen()).toBe(true)
    expect(windowElement?.getAttribute('data-open')).toBe('true')

    await exposed.toggle()
    await nextTick()
    expect(exposed.getOpen()).toBe(false)
    expect(windowElement?.getAttribute('data-open')).toBe('false')

    await exposed.setOpen(true)
    await nextTick()
    expect(exposed.getOpen()).toBe(true)

    await exposed.toClose()
    await nextTick()
    expect(exposed.getOpen()).toBe(false)

    // Removing drawerAttrs unmounts the embedded Drawer cleanly
    state.drawerAttrs = undefined
    await nextTick()
    expect(host.querySelector('[data-window-mock]')).toBeNull()
  })

  it('supports explicit isShow override to render without drawerAttrs', async () => {
    const state = reactive<DrawerPropsInclude>({})

    const Host = defineComponent({
      setup() {
        const naming = new DesignName('d1.page')
        const components = new DesignComp({ drawer: TestDrawer }, state)
        const include = new DrawerInclude(state, naming, components, { position: 'left' })

        return () => h('div', include.render(
          { default: () => h('span', { class: 'forced-body' }, 'Forced Render') },
          { divider: true },
          () => true
        ))
      }
    })

    const host = document.createElement('div')
    document.body.append(host)
    const app = createApp(Host)
    app.mount(host)
    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    await nextTick()

    const windowElement = host.querySelector<HTMLElement>('[data-window-mock]')
    expect(windowElement).not.toBeNull()
    expect(windowElement?.getAttribute('data-alignment')).toBe('leftFull')
    expect(host.querySelector('.forced-body')?.textContent).toBe('Forced Render')
  })
})
