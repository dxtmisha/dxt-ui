// @vitest-environment jsdom
import { createApp, defineComponent, h, nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ComponentStorage } from '@dxtmisha/functional'
import { GlobalServer, Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'

import { CmsIcon } from '../../../classes/CmsIcon'
import { CMS_THEME_DARK_CLASS, CMS_THEME_STORAGE_KEY, useCmsTheme } from '../../../composables/useCmsTheme'
import translateEn from '../../../media/translate/translate-en'

import { CmsGlobalKey } from '../../../types/cmsInitTypes'
import { CmsTheme } from '../../../types/cmsThemeTypes'
import CmsThemeSwitch from '../CmsThemeSwitch.vue'

const cleanups: Array<() => void> = []
let mediaQueryListeners: Array<(event: MediaQueryListEvent) => void> = []
let systemPrefersDark = false

function setupMatchMedia(matches: boolean): void {
  systemPrefersDark = matches
  mediaQueryListeners = []

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: systemPrefersDark,
      media: query,
      addEventListener: (_event: string, listener: (event: MediaQueryListEvent) => void) => {
        mediaQueryListeners.push(listener)
      },
      removeEventListener: (_event: string, listener: (event: MediaQueryListEvent) => void) => {
        mediaQueryListeners = mediaQueryListeners.filter(item => item !== listener)
      }
    }))
  })
}

function registerThemeSwitchStubs(): void {
  ComponentStorage.addList([
    {
      name: 'cell-compact',
      component: defineComponent({
        props: ['label'],
        setup(cellProps, { slots }) {
          return () => h('div', { class: 'test-cell' }, [
            h('span', { class: 'test-cell-label' }, cellProps.label),
            slots.trailing?.()
          ])
        }
      })
    },
    {
      name: 'segment-control-icon',
      component: defineComponent({
        props: ['selected', 'list'],
        emits: ['update:selected'],
        setup(segmentProps, { emit }) {
          return () => h(
            'div',
            { class: 'test-segment-control', role: 'tablist' },
            (segmentProps.list ?? []).map((item: { label: string, value: string, icon?: string, disabled?: boolean }) => h('button', {
              'type': 'button',
              'role': 'tab',
              'data-theme': item.value,
              'data-icon': item.icon,
              'aria-label': item.label,
              'aria-selected': String(segmentProps.selected === item.value),
              'disabled': item.disabled,
              'onClick': () => emit('update:selected', item.value)
            }, item.label))
          )
        }
      })
    }
  ])
}

function mountThemeSwitch(options?: {
  disabled?: boolean
  onChange?: (theme: CmsTheme) => void
}) {
  const host = document.createElement('div')
  document.body.appendChild(host)

  const app = createApp({
    render: () => h(CmsThemeSwitch, {
      disabled: options?.disabled,
      onChange: options?.onChange
    })
  })

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return { host }
}

describe('CmsThemeSwitch', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
    document.documentElement.classList.remove(CMS_THEME_DARK_CLASS)
    setupMatchMedia(false)
    Translate.addSyncByLocation({
      [TRANSLATE_GLOBAL_PREFIX]: translateEn
    })
    registerThemeSwitchStubs()
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    const cmsTheme = useCmsTheme()
    cmsTheme.setTheme(CmsTheme.auto)
    cmsTheme.destroyExecute?.()
    localStorage.clear()
    document.documentElement.classList.remove(CMS_THEME_DARK_CLASS)
    vi.restoreAllMocks()
  })

  it('renders localized Auto, Light, and Dark options and toggles d1-dark on documentElement', async () => {
    const onChange = vi.fn()
    const { host } = mountThemeSwitch({ onChange })

    const cellLabel = host.querySelector('.test-cell-label')
    expect(cellLabel?.textContent).toBe(translateEn['cms-theme-aria'])

    const segmentControl = host.querySelector('.cms-theme-switch__control')
    expect(segmentControl?.getAttribute('aria-label')).toBe(translateEn['cms-theme-aria'])

    const autoButton = host.querySelector<HTMLButtonElement>('button[data-theme="auto"]')!
    const lightButton = host.querySelector<HTMLButtonElement>('button[data-theme="light"]')!
    const darkButton = host.querySelector<HTMLButtonElement>('button[data-theme="dark"]')!

    expect(autoButton.getAttribute('data-icon')).toBe('brightness_auto')
    expect(lightButton.getAttribute('data-icon')).toBe('light_mode')
    expect(darkButton.getAttribute('data-icon')).toBe('dark_mode')

    expect(autoButton.textContent).toBe(translateEn['cms-theme-auto'])
    expect(lightButton.textContent).toBe(translateEn['cms-theme-light'])
    expect(darkButton.textContent).toBe(translateEn['cms-theme-dark'])
    expect(autoButton.getAttribute('aria-selected')).toBe('true')
    expect(document.documentElement.classList.contains(CMS_THEME_DARK_CLASS)).toBe(false)

    darkButton.click()
    await nextTick()

    expect(darkButton.getAttribute('aria-selected')).toBe('true')
    expect(document.documentElement.classList.contains(CMS_THEME_DARK_CLASS)).toBe(true)
    expect(onChange).toHaveBeenCalledWith(CmsTheme.dark)

    lightButton.click()
    await nextTick()

    expect(lightButton.getAttribute('aria-selected')).toBe('true')
    expect(document.documentElement.classList.contains(CMS_THEME_DARK_CLASS)).toBe(false)
    expect(onChange).toHaveBeenCalledWith(CmsTheme.light)
  })

  it('follows OS prefers-color-scheme changes while in auto mode', async () => {
    setupMatchMedia(true)
    const { host } = mountThemeSwitch()
    await nextTick()

    expect(document.documentElement.classList.contains(CMS_THEME_DARK_CLASS)).toBe(true)

    for (const listener of mediaQueryListeners) {
      listener({ matches: false } as MediaQueryListEvent)
    }
    await nextTick()

    expect(document.documentElement.classList.contains(CMS_THEME_DARK_CLASS)).toBe(false)
    expect(host.querySelector('button[data-theme="auto"]')?.getAttribute('aria-selected')).toBe('true')
  })

  it('blocks theme switching when disabled is true', async () => {
    const onChange = vi.fn()
    const { host } = mountThemeSwitch({ disabled: true, onChange })

    const darkButton = host.querySelector<HTMLButtonElement>('button[data-theme="dark"]')!
    expect(darkButton.disabled).toBe(true)

    darkButton.click()
    await nextTick()

    expect(onChange).not.toHaveBeenCalled()
    expect(document.documentElement.classList.contains(CMS_THEME_DARK_CLASS)).toBe(false)
  })

  it('persists selected theme in localStorage and hides switch when disabled in GlobalServer', async () => {
    const { host } = mountThemeSwitch()

    const darkButton = host.querySelector<HTMLButtonElement>('button[data-theme="dark"]')!
    darkButton.click()
    await nextTick()

    expect(localStorage.getItem(`__ui-data-storage__${CMS_THEME_STORAGE_KEY}`) ?? JSON.stringify(Object.values(localStorage))).toContain('dark')

    useCmsTheme().destroyExecute?.()
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.themeSwitch) {
        return false
      }

      return defaultValue as never
    })

    const { host: hiddenHost } = mountThemeSwitch()
    await nextTick()

    expect(hiddenHost.querySelector('.cms-theme-switch')).toBeNull()
  })

  it('resolves dark class from GlobalServer design prefix and explicit themeDarkClass override', async () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.design) {
        return 'm3'
      }

      return defaultValue as never
    })

    const { host: designHost } = mountThemeSwitch()
    designHost.querySelector<HTMLButtonElement>('button[data-theme="dark"]')!.click()
    await nextTick()

    expect(useCmsTheme().themeDarkClass).toBe('m3-dark')
    expect(document.documentElement.classList.contains('m3-dark')).toBe(true)

    useCmsTheme().setTheme(CmsTheme.auto)
    useCmsTheme().destroyExecute?.()
    document.documentElement.classList.remove('m3-dark')

    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.design) {
        return 'm3'
      }
      if (name === CmsGlobalKey.themeDarkClass) {
        return 'app-dark-mode'
      }

      return defaultValue as never
    })

    const { host: explicitHost } = mountThemeSwitch()
    explicitHost.querySelector<HTMLButtonElement>('button[data-theme="dark"]')!.click()
    await nextTick()

    expect(useCmsTheme().themeDarkClass).toBe('app-dark-mode')
    expect(document.documentElement.classList.contains('app-dark-mode')).toBe(true)
    document.documentElement.classList.remove('app-dark-mode')
  })

  it('uses custom icon overrides registered via CmsIcon', () => {
    CmsIcon.setList({
      'theme-auto': '@custom-auto',
      'theme-light': '@custom-light',
      'theme-dark': '@custom-dark'
    })

    const { host } = mountThemeSwitch()

    expect(host.querySelector<HTMLButtonElement>('button[data-theme="auto"]')?.getAttribute('data-icon')).toBe('@custom-auto')
    expect(host.querySelector<HTMLButtonElement>('button[data-theme="light"]')?.getAttribute('data-icon')).toBe('@custom-light')
    expect(host.querySelector<HTMLButtonElement>('button[data-theme="dark"]')?.getAttribute('data-icon')).toBe('@custom-dark')

    CmsIcon.reset()
  })
})
