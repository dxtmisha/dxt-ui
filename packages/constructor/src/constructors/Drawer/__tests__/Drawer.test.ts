// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, h, nextTick, reactive, ref } from 'vue'

import type { WindowControlItem } from '../../Window'
import type { DrawerPosition } from '../basicTypes'
import type { DrawerProps } from '../props'
import type { DrawerExpose } from '../types'
import { TestDrawer } from './testComponents'

describe('Drawer (Component Integration)', () => {
  const cleanups: Array<() => void> = []

  const mountComponent = (render: () => ReturnType<typeof h>) => {
    const host = document.createElement('div')
    document.body.append(host)
    const app = createApp({ render })
    app.mount(host)

    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    return host
  }

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    vi.restoreAllMocks()
  })

  it('renders full drawer hierarchy with default right position, divider class, Bars, Actions, slots, ARIA linkage, and merged attrs', async () => {
    const host = mountComponent(() => h(
      TestDrawer,
      {
        'class': 'external-drawer',
        'data-testid': 'full-drawer',
        'style': { zIndex: '120' },
        'open': true,
        'barsLabel': 'Cart summary',
        'barsDescription': '2 items selected',
        'actionsList': [{ label: 'Checkout', value: 'checkout' }],
        'actionsSecondary': [{ label: 'Clear', value: 'clear' }]
      },
      {
        control: ({ binds }: WindowControlItem) => h('button', { ...binds, class: 'trigger-button' }, 'Open Drawer'),
        title: () => h('span', { class: 'custom-title' }, 'Extra Title'),
        header: () => h('div', { class: 'custom-header' }, 'Header Banner'),
        default: () => h('p', { class: 'custom-body' }, 'Body Content'),
        footer: () => h('div', { class: 'custom-footer' }, 'Footer Note')
      }
    ))

    await nextTick()

    const windowElement = host.querySelector<HTMLElement>('[data-window-mock]')
    expect(windowElement).not.toBeNull()
    expect(windowElement?.classList.contains('d1-drawer')).toBe(true)
    expect(windowElement?.classList.contains('d1-drawer--position--right')).toBe(true)
    expect(windowElement?.classList.contains('d1-drawer--divider')).toBe(true)
    expect(windowElement?.classList.contains('external-drawer')).toBe(true)
    expect(windowElement?.getAttribute('data-testid')).toBe('full-drawer')
    expect(windowElement?.style.zIndex).toBe('120')

    // Default Window mappings
    expect(windowElement?.getAttribute('data-open')).toBe('true')
    expect(windowElement?.getAttribute('data-dense')).toBe('true')
    expect(windowElement?.getAttribute('data-divider')).toBe('false')
    expect(windowElement?.getAttribute('data-alignment')).toBe('rightFull')
    expect(windowElement?.getAttribute('data-origin')).toBe('rightToLeft')
    expect(windowElement?.getAttribute('data-close-button')).toBe('true')

    // ARIA labelledby and describedby point to real rendered Bars elements
    const labelledBy = windowElement?.getAttribute('aria-labelledby')
    const describedBy = windowElement?.getAttribute('aria-describedby')
    expect(labelledBy).toBeTruthy()
    expect(describedBy).toBeTruthy()
    expect(host.querySelector(`#${labelledBy}`)?.textContent).toBe('Cart summary')
    expect(host.querySelector(`#${describedBy}`)?.textContent).toBe('2 items selected')
    // #title slot wrapper omits duplicate id when Bars owns labelId
    expect(host.querySelector('.d1-drawer__title')?.getAttribute('id')).toBeNull()

    // All slots and subcomponents rendered with Drawer classes
    expect(host.querySelector('.trigger-button')?.textContent).toBe('Open Drawer')
    expect(host.querySelector('.d1-drawer__bars')).not.toBeNull()
    expect(host.querySelector('.d1-drawer__title .custom-title')?.textContent).toBe('Extra Title')
    expect(host.querySelector('.d1-drawer__header .custom-header')?.textContent).toBe('Header Banner')
    expect(host.querySelector('.d1-drawer__body .custom-body')?.textContent).toBe('Body Content')
    expect(host.querySelector('.d1-drawer__footer .custom-footer')?.textContent).toBe('Footer Note')
    expect(host.querySelector<HTMLElement>('[data-actions-mock]')?.getAttribute('data-align')).toBe('right')
    expect(host.querySelector('.actions-primary-button')?.textContent).toBe('Checkout')
    expect(host.querySelector('.actions-secondary-button')?.textContent).toBe('Clear')
  })

  it('switches position variants reactively across right, left, top, and bottom', async () => {
    const position = ref<DrawerPosition>('right')

    const host = mountComponent(() => h(
      TestDrawer,
      { position: position.value },
      { default: () => h('p', 'Directional content') }
    ))

    const windowElement = host.querySelector<HTMLElement>('[data-window-mock]')!
    const expectedPositions: Array<{
      value: DrawerPosition
      alignment: string
      origin: string
    }> = [
      { value: 'right', alignment: 'rightFull', origin: 'rightToLeft' },
      { value: 'left', alignment: 'leftFull', origin: 'leftToRight' },
      { value: 'top', alignment: 'topFull', origin: 'topToBottom' },
      { value: 'bottom', alignment: 'bottomFull', origin: 'bottomToTop' }
    ]

    for (const item of expectedPositions) {
      position.value = item.value
      await nextTick()

      expect(windowElement.classList.contains(`d1-drawer--position--${item.value}`)).toBe(true)
      expect(windowElement.getAttribute('data-alignment')).toBe(item.alignment)
      expect(windowElement.getAttribute('data-origin')).toBe(item.origin)
    }
  })

  it('toggles divider class reactively while keeping Window divider false unless overridden via windowAttrs', async () => {
    const state = reactive<DrawerProps>({
      divider: true
    })

    const host = mountComponent(() => h(
      TestDrawer,
      {
        divider: state.divider,
        windowAttrs: state.windowAttrs
      },
      { default: () => h('p', 'Divider test') }
    ))

    const windowElement = host.querySelector<HTMLElement>('[data-window-mock]')!
    expect(windowElement.classList.contains('d1-drawer--divider')).toBe(true)
    expect(windowElement.getAttribute('data-divider')).toBe('false')

    state.divider = false
    await nextTick()
    expect(windowElement.classList.contains('d1-drawer--divider')).toBe(false)
    expect(windowElement.getAttribute('data-divider')).toBe('false')

    state.windowAttrs = { divider: true }
    await nextTick()
    expect(windowElement.getAttribute('data-divider')).toBe('true')
  })

  it('supports trigger click, expose methods, and controlled two-way v-model:open / v-model:modelOpen without duplicate emits', async () => {
    const drawerReference = ref<DrawerExpose>()
    const openState = ref(false)
    const modelOpenState = ref(false)
    const updateOpenCalls: boolean[] = []
    const updateModelOpenCalls: boolean[] = []
    const windowEvents: unknown[] = []

    const host = mountComponent(() => h(
      TestDrawer,
      {
        'ref': drawerReference,
        'open': openState.value,
        'modelOpen': modelOpenState.value,
        'onUpdate:open': (next: boolean) => {
          updateOpenCalls.push(next)
          openState.value = next
        },
        'onUpdate:modelOpen': (next: boolean) => {
          updateModelOpenCalls.push(next)
          modelOpenState.value = next
        },
        'onWindow': (payload: unknown) => {
          windowEvents.push(payload)
        }
      },
      {
        control: ({ binds }: WindowControlItem) => h('button', { ...binds, class: 'drawer-trigger' }, 'Toggle'),
        default: () => h('p', 'Controlled Drawer')
      }
    ))

    await nextTick()

    const windowElement = host.querySelector<HTMLElement>('[data-window-mock]')!
    const triggerButton = host.querySelector<HTMLButtonElement>('.drawer-trigger')!

    expect(drawerReference.value?.getId()).toBe('drawer-window-1')
    expect(drawerReference.value?.getOpen()).toBe(false)
    expect(drawerReference.value?.getControl()).toBeDefined()
    expect(drawerReference.value?.getWindowElement()).toBeDefined()

    // Click control trigger -> opens once
    triggerButton.click()
    await nextTick()
    expect(openState.value).toBe(true)
    expect(modelOpenState.value).toBe(true)
    expect(drawerReference.value?.getOpen()).toBe(true)
    expect(windowElement.getAttribute('data-open')).toBe('true')
    expect(updateOpenCalls).toEqual([true])
    expect(updateModelOpenCalls).toEqual([true])

    // Close via expose.toClose() -> closes once
    await drawerReference.value?.toClose()
    await nextTick()
    expect(openState.value).toBe(false)
    expect(modelOpenState.value).toBe(false)
    expect(drawerReference.value?.getOpen()).toBe(false)
    expect(windowElement.getAttribute('data-open')).toBe('false')
    expect(updateOpenCalls).toEqual([true, false])
    expect(updateModelOpenCalls).toEqual([true, false])

    // Toggle via expose.toggle() -> opens
    await drawerReference.value?.toggle()
    await nextTick()
    expect(openState.value).toBe(true)
    expect(windowElement.getAttribute('data-open')).toBe('true')

    // Programmatic setOpen(false) -> closes
    await drawerReference.value?.setOpen(false)
    await nextTick()
    expect(openState.value).toBe(false)
    expect(windowElement.getAttribute('data-open')).toBe('false')

    // Programmatic toOpen() -> opens
    await drawerReference.value?.toOpen()
    await nextTick()
    expect(openState.value).toBe(true)
    expect(windowEvents.length).toBe(5)
  })

  it('emits bars, barsLite, barsBack, barsTo, actions, actionsLite, and actionsTo events on user interactions', async () => {
    const onBars = vi.fn()
    const onBarsLite = vi.fn()
    const onBarsBack = vi.fn()
    const onBarsTo = vi.fn()
    const onActions = vi.fn()
    const onActionsLite = vi.fn()
    const onActionsTo = vi.fn()

    const host = mountComponent(() => h(TestDrawer, {
      barsLabel: 'Navigation',
      barsList: [{ label: 'Help', value: 'help', to: '/help' }],
      actionsList: [{ label: 'Save', value: 'save', to: '/saved' }],
      onBars,
      onBarsLite,
      onBarsBack,
      onBarsTo,
      onActions,
      onActionsLite,
      onActionsTo
    }))

    await nextTick()

    host.querySelector<HTMLButtonElement>('.bars-back-button')?.click()
    expect(onBars).toHaveBeenCalledTimes(1)
    expect(onBarsLite).toHaveBeenCalledTimes(1)
    expect(onBarsBack).toHaveBeenCalledTimes(1)

    host.querySelector<HTMLButtonElement>('.bars-item-button')?.click()
    expect(onBars).toHaveBeenCalledTimes(2)
    expect(onBarsTo).toHaveBeenCalledTimes(1)

    host.querySelector<HTMLButtonElement>('.actions-primary-button')?.click()
    expect(onActions).toHaveBeenCalledTimes(1)
    expect(onActionsLite).toHaveBeenCalledTimes(1)
    expect(onActionsTo).toHaveBeenCalledTimes(1)
  })

  it('mounts Bars and Actions lazily on reactive prop updates including numeric 0 values and respects hide flags', async () => {
    const state = reactive<DrawerProps>({
      barsBackHide: true
    })

    const host = mountComponent(() => h(
      TestDrawer,
      {
        barsBackHide: state.barsBackHide,
        barsLabel: state.barsLabel,
        barsHide: state.barsHide,
        actionsList: state.actionsList,
        actionsHide: state.actionsHide
      },
      { default: () => h('p', 'Lazy Drawer') }
    ))

    await nextTick()
    expect(host.querySelector('[data-bars-mock]')).toBeNull()
    expect(host.querySelector('[data-actions-mock]')).toBeNull()

    state.barsLabel = 0
    state.actionsList = [{ label: 0, value: 0 }]
    await nextTick()

    expect(host.querySelector('[data-bars-mock] h2')?.textContent).toBe('0')
    expect(host.querySelector('.actions-primary-button')?.textContent).toBe('0')

    state.barsHide = true
    state.actionsHide = true
    await nextTick()

    expect(host.querySelector('[data-bars-mock]')).toBeNull()
    expect(host.querySelector('[data-actions-mock]')).toBeNull()
  })

  it('links #title slot wrapper id to aria-labelledby when Bars is absent and forwards Window flags', async () => {
    const host = mountComponent(() => h(
      TestDrawer,
      {
        open: true,
        disabled: true,
        autoClose: true,
        disableFocusReturn: true
      },
      {
        title: () => h('h3', 'Slot Only Heading'),
        default: () => h('p', 'Slot Only Body')
      }
    ))

    await nextTick()

    const windowElement = host.querySelector<HTMLElement>('[data-window-mock]')!
    const labelledBy = windowElement.getAttribute('aria-labelledby')
    expect(labelledBy).toBeTruthy()
    expect(host.querySelector(`#${labelledBy}`)?.textContent).toBe('Slot Only Heading')
    expect(windowElement.getAttribute('aria-describedby')).toBeNull()
    expect(windowElement.getAttribute('data-disabled')).toBe('true')
    expect(windowElement.getAttribute('data-auto-close')).toBe('true')
    expect(windowElement.getAttribute('data-disable-focus-return')).toBe('true')
  })

  it('forwards barsAttrs, actionsAttrs, and parent-driven open/modelOpen prop updates reactively', async () => {
    const state = reactive<DrawerProps>({
      open: false,
      barsLabel: 'Selection Mode',
      barsAttrs: { action: true },
      actionsList: [{ label: 'Delete', value: 'delete' }],
      actionsAttrs: { align: 'left' }
    })

    const host = mountComponent(() => h(
      TestDrawer,
      {
        open: state.open,
        modelOpen: state.modelOpen,
        barsLabel: state.barsLabel,
        barsAttrs: state.barsAttrs,
        actionsList: state.actionsList,
        actionsAttrs: state.actionsAttrs
      },
      { default: () => h('p', 'Action Mode Body') }
    ))

    await nextTick()

    const windowElement = host.querySelector<HTMLElement>('[data-window-mock]')!
    const barsElement = host.querySelector<HTMLElement>('[data-bars-mock]')!
    const actionsElement = host.querySelector<HTMLElement>('[data-actions-mock]')!

    expect(windowElement.getAttribute('data-open')).toBe('false')
    expect(barsElement.classList.contains('d1-drawer__bars')).toBe(true)
    expect(barsElement.getAttribute('data-action')).toBe('true')
    expect(actionsElement.getAttribute('data-align')).toBe('left')

    state.open = true
    await nextTick()
    expect(windowElement.getAttribute('data-open')).toBe('true')

    state.open = false
    state.modelOpen = true
    await nextTick()
    expect(windowElement.getAttribute('data-open')).toBe('true')

    state.modelOpen = false
    await nextTick()
    expect(windowElement.getAttribute('data-open')).toBe('false')
  })
})
