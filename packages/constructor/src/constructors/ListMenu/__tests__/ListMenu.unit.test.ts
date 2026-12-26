// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { WindowInclude, type WindowEmitOptions, type WindowProps, type WindowPropsInclude } from '../../Window'
import { ListMenu, type ListMenuConstructors } from '../ListMenu'
import { ListMenuOpen } from '../ListMenuOpen'
import type { ListMenuProps } from '../props'

class InspectableListMenu extends ListMenu {
  get instantiatedItems(): Partial<Record<keyof ListMenuConstructors, unknown>> {
    return this.instances
  }
}

describe('ListMenu (Logic Orchestrator)', () => {
  const naming = new DesignName('d1.listMenu')

  describe('Lazy instantiation and Dependency Injection', () => {
    it('should not instantiate open or window helpers until accessed', () => {
      const scope = effectScope()
      const element = ref<HTMLDivElement>()
      const props = reactive<ListMenuProps>({})

      scope.run(() => {
        const menu = new InspectableListMenu(props, element, naming)

        expect(menu.hasInstance('open')).toBe(false)
        expect(menu.hasInstance('window')).toBe(false)
        expect(menu.instantiatedItems.open).toBeUndefined()
        expect(menu.instantiatedItems.window).toBeUndefined()

        expect(menu.i('open')).toBeInstanceOf(ListMenuOpen)
        expect(menu.i('open').is()).toBe(false)
        expect(menu.hasInstance('open')).toBe(true)
        expect(menu.hasInstance('window')).toBe(false)

        expect(menu.i('window')).toBeInstanceOf(WindowInclude)
        expect(menu.hasInstance('window')).toBe(true)
      })

      scope.stop()
    })

    it('should keep open lazy until binds/isOpen or onWindow is triggered when window is accessed', () => {
      const scope = effectScope()
      const element = ref<HTMLDivElement>()
      const props = reactive<ListMenuProps>({ axis: 'x' })

      scope.run(() => {
        const menu = new InspectableListMenu(props, element, naming)

        const windowInstance = menu.i('window')
        expect(menu.hasInstance('window')).toBe(true)
        expect(menu.hasInstance('open')).toBe(false)

        const windowBinds = windowInstance.binds.value
        expect(windowBinds.adaptive).toBe('menu')
        expect(windowBinds.axis).toBe('x')
        expect(windowBinds.role).toBe('menu')
        expect(windowBinds.ariaHaspopup).toBe('menu')
        expect(menu.hasInstance('open')).toBe(false)
      })

      scope.stop()
    })

    it('should support overriding ListMenuOpen and WindowInclude via constructors DI', () => {
      const scope = effectScope()
      const element = ref<HTMLDivElement>()
      const props = reactive<ListMenuProps>({})

      class CustomListMenuOpen extends ListMenuOpen<ListMenuProps> {
        override readonly is = (): boolean => true
      }

      class CustomWindowInclude<
        Props extends WindowPropsInclude = WindowPropsInclude,
        PropsExtra extends WindowProps = WindowProps
      > extends WindowInclude<Props, PropsExtra> {}

      scope.run(() => {
        const menu = new ListMenu(
          props,
          element,
          naming,
          undefined,
          undefined,
          undefined,
          {
            open: CustomListMenuOpen,
            window: CustomWindowInclude
          }
        )

        expect(menu.i('open')).toBeInstanceOf(CustomListMenuOpen)
        expect(menu.i('window')).toBeInstanceOf(CustomWindowInclude)
        expect(menu.i('open').is()).toBe(true)
        expect(menu.binds.open).toBe(true)
      })

      scope.stop()
    })
  })

  describe('Bindings, window configuration, and state transitions', () => {
    it('should compute default binds and reflect reactive props.open, props.axis, and window flags after mount', async () => {
      const scope = effectScope()
      const element = ref<HTMLDivElement>()
      const props = reactive<ListMenuProps>({
        open: false,
        axis: 'x',
        disabled: false,
        autoClose: true,
        disableFocusReturn: false
      })

      await scope.run(async () => {
        const menu = new ListMenu(props, element, naming)
        const openState = menu.i('open')
        openState.setScope(scope)
        openState.onMounted()

        expect(openState.is()).toBe(false)
        expect(menu.binds).toEqual({
          open: false,
          inert: false,
          autoTabIndex: false,
          closeOnEsc: true
        })

        expect(menu.i('window').binds.value).toMatchObject({
          adaptive: 'menu',
          axis: 'x',
          role: 'menu',
          ariaHaspopup: 'menu',
          disabled: false,
          autoClose: true,
          disableFocusReturn: false
        })

        props.open = true
        props.axis = 'y'
        props.disabled = true
        props.autoClose = false
        props.disableFocusReturn = true
        await nextTick()

        expect(openState.is()).toBe(true)
        expect(menu.binds.open).toBe(true)
        expect(menu.i('window').binds.value).toMatchObject({
          axis: 'y',
          disabled: true,
          autoClose: false,
          disableFocusReturn: true
        })

        props.open = false
        await nextTick()
        expect(openState.is()).toBe(false)
        expect(menu.binds.open).toBe(false)

        openState.stopAll()
      })

      scope.stop()
    })

    it('should update open state and forward window emit when window triggers onWindow, including closing after props.open: true', async () => {
      const scope = effectScope()
      const element = ref<HTMLDivElement>()
      const props = reactive<ListMenuProps>({ open: false })
      const emits = vi.fn()

      await scope.run(async () => {
        const menu = new ListMenu(
          props,
          element,
          naming,
          undefined,
          undefined,
          emits
        )

        const openState = menu.i('open')
        openState.setScope(scope)
        openState.onMounted()

        const windowBinds = menu.i('window').binds.value
        const onWindow = windowBinds.onWindow as ((options: WindowEmitOptions) => void) | Array<(options: WindowEmitOptions) => void>
        const triggerWindow = (open: boolean) => {
          const payload: WindowEmitOptions = {
            id: 'menu-1',
            element: document.createElement('div'),
            control: document.createElement('button'),
            open
          }

          if (Array.isArray(onWindow)) {
            onWindow.forEach(handler => handler(payload))
          } else {
            onWindow?.(payload)
          }
        }

        expect(openState.is()).toBe(false)

        triggerWindow(true)
        expect(openState.is()).toBe(true)
        expect(menu.binds.open).toBe(true)
        expect(emits).toHaveBeenCalledWith('window', expect.objectContaining({ id: 'menu-1', open: true }))

        // Regression: parent setting props.open true -> false after user opened must close menu
        props.open = true
        await nextTick()
        expect(menu.binds.open).toBe(true)

        props.open = false
        await nextTick()
        expect(openState.is()).toBe(false)
        expect(menu.binds.open).toBe(false)

        // Closing via window event while props.open is true must also reflect false
        props.open = true
        await nextTick()
        expect(menu.binds.open).toBe(true)

        triggerWindow(false)
        expect(openState.is()).toBe(false)
        expect(menu.binds.open).toBe(false)
        expect(emits).toHaveBeenCalledWith('window', expect.objectContaining({ id: 'menu-1', open: false }))

        openState.stopAll()
      })

      scope.stop()
    })

    it('should omit undefined axis from window extra binds so windowAttrs.axis applies cleanly', () => {
      const scope = effectScope()
      const element = ref<HTMLDivElement>()
      const props = reactive<ListMenuProps>({
        windowAttrs: {
          axis: 'x',
          open: true
        }
      })

      scope.run(() => {
        const menu = new ListMenu(props, element, naming)
        const windowBinds = menu.i('window').binds.value

        expect(windowBinds.axis).toBe('x')
        expect(windowBinds.open).toBe(true)
        expect(windowBinds.adaptive).toBe('menu')
        expect(windowBinds.role).toBe('menu')
        expect(windowBinds.ariaHaspopup).toBe('menu')
      })

      scope.stop()
    })
  })
})
