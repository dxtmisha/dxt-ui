// @vitest-environment jsdom
import './testWarnings'
import { effectScope, nextTick, reactive } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { ResizeObserverInstance } from '../../../classes/ResizeObserverInstance'
import { SidebarAdaptive } from '../SidebarAdaptive'
import type { SidebarProps } from '../props'

/** Last created observer of the browser / Последний созданный наблюдатель браузера */
let notify: (target: Element) => void = () => {}
const observed = new Set<Element>()

const create = (values: SidebarProps) => {
  vi.stubGlobal('ResizeObserver', class {
    constructor(callback: ResizeObserverCallback) {
      notify = target => callback([{ target } as ResizeObserverEntry], this as unknown as ResizeObserver)
    }

    observe = (target: Element) => observed.add(target)
    unobserve = (target: Element) => observed.delete(target)
    disconnect = () => observed.clear()
  })
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    callback(0)
    return 1
  })

  const screen = { wide: false }
  vi.stubGlobal('getComputedStyle', () => ({ getPropertyValue: () => screen.wide ? ' 1 ' : '' }))

  const parent = document.createElement('div')
  const element = parent.appendChild(document.createElement('div'))
  const props = reactive<SidebarProps>(values)
  const scope = effectScope()
  const adaptive = new SidebarAdaptive(props, () => element)

  adaptive.setScope(scope)
  adaptive.onMounted()

  return { adaptive, props, screen, parent, scope }
}

describe('SidebarAdaptive', () => {
  afterEach(() => {
    ResizeObserverInstance.getInstance().disconnect()
    observed.clear()
    vi.unstubAllGlobals()
  })

  it('reads the screen again when the window changes', () => {
    const view = create({ adaptive: 'staticAlways' })
    expect(view.adaptive.isStatic()).toBe(false)

    view.screen.wide = true
    window.dispatchEvent(new Event('resize'))

    expect(view.adaptive.isStatic()).toBe(true)
    expect(observed.size).toBe(0)
    view.adaptive.onUnmounted()
    view.scope.stop()
  })

  it('reads the screen again when only the container changes', () => {
    const view = create({ container: true })
    expect(observed.has(view.parent)).toBe(true)

    view.screen.wide = true
    notify(view.parent)

    expect(view.adaptive.isStatic()).toBe(true)
    view.adaptive.onUnmounted()
    expect(observed.size).toBe(0)
    view.scope.stop()
  })

  it('starts and stops watching together with the properties', async () => {
    const view = create({})

    view.screen.wide = true
    window.dispatchEvent(new Event('resize'))
    expect(view.adaptive.isStatic()).toBe(false)

    view.props.container = true
    await nextTick()
    expect(view.adaptive.isStatic()).toBe(true)
    expect(observed.has(view.parent)).toBe(true)

    view.props.container = false
    await nextTick()
    expect(observed.size).toBe(0)
    view.adaptive.onUnmounted()
    view.scope.stop()
  })
})
