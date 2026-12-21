// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { createApp, defineComponent, effectScope, h, reactive, ref, type EffectScope } from 'vue'
import { DesignComponents, DesignName, writeClipboardData } from '@dxtmisha/functional'

import { Anchor, type AnchorConstructors } from '../Anchor'
import { AnchorTo } from '../AnchorTo'
import type { AnchorProps } from '../props'
import type { AnchorComponents, AnchorSlots } from '../types'

vi.mock('@dxtmisha/functional', async () => {
  const actual = await vi.importActual<typeof import('@dxtmisha/functional')>('@dxtmisha/functional')
  return {
    ...actual,
    writeClipboardData: vi.fn().mockResolvedValue(undefined)
  }
})

describe('Anchor (unit)', () => {
  let scope: EffectScope

  beforeEach(() => {
    vi.useFakeTimers()
    scope = effectScope()
    vi.clearAllMocks()
    vi.mocked(writeClipboardData).mockResolvedValue(undefined)
  })

  afterEach(() => {
    scope.stop()
    history.replaceState({}, '', '/')
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  function createAnchor(
    initialProps: Partial<AnchorProps> = {},
    slots?: AnchorSlots,
    componentMap: AnchorComponents = { icon: {}, tooltip: {} },
    constructors?: Partial<AnchorConstructors>
  ): { anchor: Anchor, props: AnchorProps } {
    const props = reactive<AnchorProps>({ ...initialProps })
    const element = ref<HTMLAnchorElement | undefined>()
    const naming = new DesignName('d1.anchor')
    const components = Object.keys(componentMap).length > 0
      ? new DesignComponents<AnchorComponents, AnchorProps>(componentMap)
      : undefined

    let anchor!: Anchor
    scope.run(() => {
      anchor = new Anchor(props, element, naming, components, slots, undefined, constructors)
    })

    return { anchor, props }
  }

  describe('Lazy instantiation and canCreate gating', () => {
    it('should keep all subordinate helpers lazily uninstantiated upon construction', () => {
      const { anchor } = createAnchor({ name: 'sec', label: 'Section' })

      expect(anchor.hasInstance('event')).toBe(false)
      expect(anchor.hasInstance('href')).toBe(false)
      expect(anchor.hasInstance('icon')).toBe(false)
      expect(anchor.hasInstance('label')).toBe(false)
      expect(anchor.hasInstance('text')).toBe(false)
      expect(anchor.hasInstance('to')).toBe(false)
      expect(anchor.hasInstance('tooltip')).toBe(false)
    })

    it('should respect tooltip canCreate when clicking in copy mode without tooltip component', async () => {
      const { anchor } = createAnchor(
        { name: 'copy-sec', label: 'Copy', isCopy: true },
        undefined,
        {}
      )

      const onClick = anchor.binds.onClick as (event: MouseEvent) => void
      onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)
      await Promise.resolve()

      expect(anchor.hasInstance('event')).toBe(true)
      expect(anchor.hasInstance('tooltip')).toBe(false)
      expect(anchor.i('event').isCopy()).toBe(true)
    })

    it('should not instantiate href via binds when name is absent', () => {
      const { anchor } = createAnchor({ isCopy: false })

      expect(anchor.binds.href).toBeUndefined()
      expect(anchor.hasInstance('href')).toBe(false)
    })
  })

  describe('State predicates, ARIA, and binds', () => {
    it('should evaluate isHref() and isHide() accurately including falsy numeric label 0', () => {
      const { anchor: empty } = createAnchor({})
      expect(empty.isHref()).toBe(false)

      const { anchor: noLabel } = createAnchor({ name: 'hidden-target' })
      expect(noLabel.isHref()).toBe(true)
      expect(noLabel.isHide()).toBe(true)
      expect(noLabel.hasInstance('label')).toBe(false)

      const { anchor: withLabel } = createAnchor({ name: 'visible', label: 'Heading' })
      expect(withLabel.isHide()).toBe(false)

      const { anchor: zeroLabel } = createAnchor({ name: 'zero', label: 0 })
      expect(zeroLabel.isHide()).toBe(false)

      const { anchor: copyWithLabel } = createAnchor({ name: 'copy', label: 'Copy', isCopy: true })
      expect(copyWithLabel.isHide()).toBe(false)
      expect(copyWithLabel.hasInstance('label')).toBe(false)

      const { anchor: explicitHide } = createAnchor({ name: 'force-hide', label: 'Text', hide: true })
      expect(explicitHide.isHide()).toBe(true)
      expect(explicitHide.hasInstance('label')).toBe(false)
    })

    it('should compute aria and binds for navigation mode vs copy mode without instantiating event', () => {
      const { anchor: nav } = createAnchor({ name: 'intro', label: 'Intro', isCopy: false })
      expect(nav.aria).toEqual({})
      expect(nav.binds.id).toBe('intro')
      expect(nav.binds.href).toBe('#intro')
      expect(nav.binds.tabindex).toBeUndefined()
      expect(nav.binds.onKeydown).toBeUndefined()
      expect(nav.hasInstance('event')).toBe(false)

      window.history.replaceState({}, '', '#intro')
      expect(nav.aria).toEqual({})
      window.history.replaceState({}, '', window.location.pathname)

      const { anchor: copy } = createAnchor({ name: 'intro', label: 'Intro', isCopy: true })
      expect(copy.aria).toEqual({ role: 'button' })
      expect(copy.binds.id).toBe('intro')
      expect(copy.binds.href).toBeUndefined()
      expect(copy.binds.tabindex).toBe(0)
      expect(typeof copy.binds.onKeydown).toBe('function')
      expect(copy.hasInstance('event')).toBe(false)
    })

    it('should include ref and aria-hidden in bindsHide', () => {
      const { anchor } = createAnchor({ name: 'silent', hide: true })
      const hideBinds = anchor.bindsHide

      expect(hideBinds.key).toBe('main-hide')
      expect(hideBinds.id).toBe('silent')
      expect(hideBinds['aria-hidden']).toBe('true')
      expect(hideBinds.ref).toBeDefined()
    })
  })

  describe('Dependency Injection and lifecycle cleanup', () => {
    it('should support overriding sub-constructors via constructors parameter', () => {
      const customGo = vi.fn()
      class CustomTo extends AnchorTo {
        override go(): void {
          customGo()
        }
      }

      const { anchor } = createAnchor(
        { name: 'di-target' },
        undefined,
        {},
        { to: CustomTo }
      )

      anchor.i('to').go()

      expect(customGo).toHaveBeenCalledTimes(1)
      expect(anchor.hasInstance('to')).toBe(true)
    })

    it('should avoid instantiating href on mount when location.hash is empty and cancel pending RAF on unmount', () => {
      const cancelSpy = vi.fn()
      vi.stubGlobal('requestAnimationFrame', vi.fn(() => 42))
      vi.stubGlobal('cancelAnimationFrame', cancelSpy)

      const container = document.createElement('div')
      document.body.appendChild(container)
      let instance!: Anchor

      const App = defineComponent({
        setup() {
          const props = reactive<AnchorProps>({ name: 'raf-target', label: 'RAF' })
          const element = ref<HTMLAnchorElement | undefined>()
          const naming = new DesignName('d1.anchor')
          instance = new Anchor(props, element, naming)
          return () => h('a', { ref: element })
        }
      })

      // Mount with empty hash: href stays lazy
      const appEmpty = createApp(App)
      appEmpty.mount(container)
      expect(instance.hasInstance('href')).toBe(false)
      appEmpty.unmount()

      // Mount with matching hash: schedules RAF and cancels on unmount
      history.replaceState({}, '', '#raf-target')
      const appMatch = createApp(App)
      appMatch.mount(container)
      expect(requestAnimationFrame).toHaveBeenCalledTimes(1)

      appMatch.unmount()
      expect(cancelSpy).toHaveBeenCalledWith(42)

      container.remove()
    })
  })
})
