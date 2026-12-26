// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, type App } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { NavigationPanelDesign } from '../NavigationPanelDesign'
import { defaultsNavigationPanel, type NavigationPanelProps } from '../props'
import type { NavigationPanelSlotProps } from '../basicTypes'
import { components } from './mocks'

let app: App | undefined
let host: HTMLElement | undefined

const mount = (
  values: NavigationPanelProps = {},
  overrides: Partial<typeof components> = {},
  onSlot?: (props: NavigationPanelSlotProps) => void
) => {
  const props = reactive<NavigationPanelProps>({
    ...defaultsNavigationPanel,
    listTop: [{ value: 'users', label: 'User list' }],
    listBottom: [{ value: 'help', label: 'Help', labelShort: 'Info' }],
    ...values
  }) as NavigationPanelProps
  const emit = vi.fn()

  const Panel = defineComponent({
    setup() {
      const design = new NavigationPanelDesign(
        'd1.navigationPanel',
        props,
        {
          classes: computed<ConstrClasses>(() => ({
            main: {
              'd1-navigationPanel': true,
              'd1-navigationPanel--compact': Boolean(props.compact)
            }
          })),
          emits: emit as never,
          components: { ...components, ...overrides }
        }
      )

      return design.render()
    }
  })

  host = document.body.appendChild(document.createElement('div'))
  app = createApp({
    render: () => h(Panel, null, {
      header: (slot: NavigationPanelSlotProps) => {
        onSlot?.(slot)
        return h('button', { class: 'test-toggle', onClick: slot.toggle }, 'toggle')
      },
      settings: (slot: NavigationPanelSlotProps) => h('button', { class: 'test-close', onClick: slot.closeMenu }, 'Settings menu')
    })
  })
  app.mount(host)

  return { props, emit, host }
}

// The previous content leaves the DOM only when its fade out is over
const left = (element: Element) => {
  // jsdom does not run CSS animations, so the end of the MotionFade one is reported by hand
  element.querySelector('.d1-motionFade__slide--active')?.dispatchEvent(new Event('animationend'))

  return vi.waitFor(() => {
    expect(element.querySelector('[class*="-leave-active"], .d1-motionFade__slide--previous')).toBeNull()
  })
}

const text = (element: Element) => Array.from(element.querySelectorAll('.mock-item')).map(item => item.textContent)

describe('NavigationPanel', () => {
  afterEach(() => {
    app?.unmount()
    host?.remove()
    app = undefined
    host = undefined
    vi.unstubAllGlobals()
  })

  // Imitates the media query of the theme, which marks the root element on narrow screens
  const mockScreen = () => {
    const screen = { narrow: true }
    const original = window.getComputedStyle.bind(window)

    vi.stubGlobal('getComputedStyle', (element: Element) => {
      if (element.tagName === 'NAV') {
        return { getPropertyValue: () => screen.narrow ? '1' : '' }
      }

      return original(element)
    })

    return {
      resize: (narrow: boolean) => {
        screen.narrow = narrow
        window.dispatchEvent(new Event('resize'))
      }
    }
  }

  it('is compact at once on the adaptive screen and keeps the choice of the user', async () => {
    const screen = mockScreen()
    const { host, emit } = mount({ adaptive: 'compactAlways' })
    const root = () => host.querySelector('nav') as HTMLElement

    await nextTick()

    expect(host.querySelectorAll('.d1-navigationRail')).toHaveLength(2)
    expect(root().className).toContain('--instant')
    // The full view is not faded out: the views are drawn anew, so nothing has to be animated
    expect(host.querySelector('.d1-navigationList')).toBeNull()
    await vi.waitFor(() => expect(root().className).not.toContain('--instant'))

    host.querySelector<HTMLButtonElement>('.test-toggle')?.click()
    await nextTick()
    await left(host)

    expect(emit).toHaveBeenCalledWith('update:compact', false)
    expect(host.querySelectorAll('.d1-navigationList')).toHaveLength(2)

    screen.resize(false)
    await nextTick()

    screen.resize(true)
    await nextTick()
    await left(host)

    expect(host.querySelectorAll('.d1-navigationRail')).toHaveLength(2)

    screen.resize(false)
    await nextTick()
    await left(host)

    expect(host.querySelectorAll('.d1-navigationList')).toHaveLength(2)
  })

  it('follows the compact property changed by the parent on the adaptive screen', async () => {
    mockScreen()
    const { host, props } = mount({ adaptive: 'compactAlways', compact: true })

    props.compact = false
    await nextTick()
    await left(host)

    expect(host.querySelectorAll('.d1-navigationList')).toHaveLength(2)
  })

  it('takes the own lists of the compact view when they are set', async () => {
    const { host, props } = mount({
      listTopCompact: [{ value: 'home', label: 'Home page' }]
    })

    expect(text(host)).toEqual(['User list', 'Help'])

    props.compact = true
    await nextTick()
    await left(host)

    expect(text(host)).toEqual(['HP', 'Info'])

    props.listTopCompact = []
    await nextTick()

    expect(text(host)).toEqual(['Info'])
  })

  it('renders the full view with the top and bottom lists and full labels', () => {
    const { host } = mount()
    const root = host.querySelector('nav')

    expect(root?.getAttribute('aria-label')).toBe('Navigation')
    expect(host.querySelectorAll('.d1-navigationList')).toHaveLength(2)
    expect(host.querySelector('.d1-navigationPanel__bottom')?.textContent).toBe('Help')
    expect(host.querySelector('.d1-navigationRail')).toBeNull()
    expect(text(host)).toEqual(['User list', 'Help'])
    expect(host.querySelector('[data-short]')).toBeNull()
  })

  it('switches to the compact view with short labels and keeps full ones accessible', async () => {
    const { host, props } = mount()

    props.compact = true
    await nextTick()
    await left(host)

    expect(host.querySelectorAll('.d1-navigationRail')).toHaveLength(2)
    expect(host.querySelector('.d1-navigationList')).toBeNull()
    expect(text(host)).toEqual(['UL', 'Info'])
    expect(host.querySelector('.mock-item')?.getAttribute('aria-label')).toBe('UL, User list')
  })

  it('shows the additional menu through MotionAxis in the full view', async () => {
    const { host, props } = mount()

    props.menu = 'settings'
    await nextTick()
    await nextTick()

    expect(host.querySelector('.d1-motionAxis')?.textContent).toContain('Settings menu')
    expect(host.querySelector('.d1-navigationPanel__menu')?.textContent).toBe('')
    expect(host.querySelector('.d1-navigationPanel__menu--open')).toBeNull()
  })

  it('shows the additional menu beside the lists in the compact view', async () => {
    const { host, props } = mount({ compact: true })

    props.menu = 'settings'
    await nextTick()
    await nextTick()

    expect(host.querySelector('.d1-navigationPanel__menu--open')?.textContent).toBe('Settings menu')
    expect(host.querySelectorAll('.d1-navigationRail')).toHaveLength(2)

    props.menu = undefined
    await nextTick()
    await left(host)

    expect(host.querySelector('.d1-navigationPanel__menu')?.textContent).toBe('')
  })

  it('keeps the previous lists and menu in place while they fade out', async () => {
    const { host, props } = mount()
    const header = host.querySelector('.test-toggle')

    props.compact = true
    await nextTick()

    expect(host.querySelector('.d1-motionFade__slide--previous[inert] .d1-navigationList')).not.toBeNull()
    expect(host.querySelector('.d1-motionFade__slide--active .d1-navigationPanel__list--compact .d1-navigationRail')).not.toBeNull()
    expect(host.querySelector('.test-toggle')).toBe(header)

    await left(host)

    expect(host.querySelectorAll('.d1-navigationPanel__list')).toHaveLength(1)

    props.menu = 'settings'
    await nextTick()
    await left(host)

    props.menu = undefined
    await nextTick()

    expect(host.querySelector('.d1-navigationPanel__menuBody-leave-active')?.textContent).toBe('Settings menu')

    await left(host)

    expect(host.querySelector('.d1-navigationPanel__menu')?.textContent).toBe('')
  })

  it('ignores a menu without a slot and reserved slot names', async () => {
    const { host, props } = mount({ compact: true, menu: 'unknown' })

    expect(host.querySelector('.d1-navigationPanel__menu--open')).toBeNull()

    props.menu = 'header'
    await nextTick()

    expect(host.querySelector('.d1-navigationPanel__menu--open')).toBeNull()
  })

  it('returns the focus to the list after the additional menu of the full view is closed', async () => {
    const { props, host } = mount()

    host.querySelector<HTMLElement>('.d1-navigationPanel__top')!.focus()
    props.menu = 'settings'
    await nextTick()
    await left(host)
    host.querySelector<HTMLElement>('.test-close')!.focus()
    props.menu = undefined

    await vi.waitFor(() => {
      expect(document.activeElement?.classList.contains('d1-navigationPanel__top')).toBe(true)
    })
  })

  it('emits the requests of the slots and the item clicks', () => {
    const { host, emit } = mount({ compact: true, menu: 'settings' })

    host.querySelector<HTMLButtonElement>('.test-toggle')?.click()
    host.querySelector<HTMLButtonElement>('.test-close')?.click()
    host.querySelector<HTMLAnchorElement>('.mock-item')?.click()

    expect(emit).toHaveBeenCalledWith('update:compact', false)
    expect(emit).toHaveBeenCalledWith('update:menu', undefined)
    expect(emit).toHaveBeenCalledWith('click', expect.any(MouseEvent), { value: 'users' })
    expect(emit).toHaveBeenCalledWith('clickLite', { value: 'users' })
  })

  it('takes the view and the menu from the model properties', async () => {
    const { host, props } = mount()

    props.modelCompact = true
    props.modelMenu = 'settings'
    await nextTick()
    await left(host)

    expect(host.querySelector('nav')?.className).toContain('--compact')
    expect(host.querySelectorAll('.d1-navigationRail')).toHaveLength(2)
    expect(host.querySelector('.d1-navigationPanel__menu--open')?.textContent).toBe('Settings menu')
  })

  it('emits the requests to open a menu and to set the view', () => {
    let slot: NavigationPanelSlotProps | undefined
    const { emit } = mount({}, {}, props => (slot = props))

    slot?.openMenu('settings')
    slot?.setCompact(true)

    expect(emit).toHaveBeenCalledWith('update:menu', 'settings')
    expect(emit).toHaveBeenCalledWith('update:modelMenu', 'settings')
    expect(emit).toHaveBeenCalledWith('update:compact', true)
    expect(emit).toHaveBeenCalledWith('update:modelCompact', true)
  })

  it('switches the views through MotionFade, but not the additional menu', async () => {
    const { host, props } = mount()
    const fade = () => host.querySelector('.d1-navigationPanel__motionFade')

    expect(fade()?.querySelectorAll('.d1-motionFade__slide')).toHaveLength(1)

    props.menu = 'settings'
    await nextTick()

    expect(fade()?.querySelector('.d1-motionFade__slide--previous')).toBeNull()

    props.compact = true
    await nextTick()

    expect(fade()?.classList.contains('d1-motionFade--move')).toBe(true)
    expect(fade()?.querySelector('.d1-motionFade__slide--previous')?.getAttribute('data-key')).toBe('full')
    expect(fade()?.querySelector('.d1-motionFade__slide--active')?.getAttribute('data-key')).toBe('compact')
  })
})
