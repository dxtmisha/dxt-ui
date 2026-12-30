// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, h, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { WindowInclude, type WindowProps, type WindowPropsInclude } from '../../Window'
import { Drawer, type DrawerConstructors } from '../Drawer'
import type { DrawerPosition } from '../basicTypes'
import type { DrawerProps } from '../props'

/**
 * Inspectable subclass of Drawer exposing internal lazy-instantiated instances and lifecycle triggers.
 *
 * Проверяемый подкласс Drawer, предоставляющий доступ к внутренним лениво созданным экземплярам и триггерам жизненного цикла.
 */
class InspectableDrawer extends Drawer {
  /**
   * Returns internal instances map for lazy-evaluation verification.
   *
   * Возвращает внутреннюю карту экземпляров для проверки ленивой инициализации.
   * @returns instantiated constructors map / карта созданных экземпляров конструкторов
   */
  get instantiatedItems(): Partial<Record<keyof DrawerConstructors, unknown>> {
    return this.instances
  }

  /**
   * Simulates component mount lifecycle.
   *
   * Симулирует жизненный цикл монтирования компонента.
   */
  triggerMounted(): void {
    this.isMounted.value = true
    this.scope?.run(() => {
      this.callLifecycle('onMounted')
      this.initConditions()
      this.onMounted?.()
    })
  }

  /**
   * Simulates component unmount lifecycle.
   *
   * Симулирует жизненный цикл размонтирования компонента.
   */
  triggerUnmounted(): void {
    this.isMounted.value = false
    this.callLifecycle('onUnmounted')
    this.onUnmounted?.()
  }
}

describe('Drawer (Unit)', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []
  const naming = new DesignName('d1.drawer')

  const createDrawer = (
    initialProps: DrawerProps = {},
    slots?: ConstructorParameters<typeof Drawer>[4],
    constructors?: Partial<DrawerConstructors>
  ) => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<DrawerProps>({ ...initialProps })
    const element = ref<HTMLElement>()
    const drawer = scope.run(
      () => new InspectableDrawer(
        props,
        element,
        naming,
        undefined,
        slots,
        undefined,
        constructors
      )
    )!

    return { scope, props, element, drawer }
  }

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
    vi.restoreAllMocks()
  })

  it('keeps all dependencies lazy upon construction and avoids instantiating Actions when no action items exist', () => {
    const { drawer } = createDrawer({ barsBackHide: true })

    expect(drawer.instantiatedItems.window).toBeUndefined()
    expect(drawer.instantiatedItems.bars).toBeUndefined()
    expect(drawer.instantiatedItems.actions).toBeUndefined()
    expect(drawer.instantiatedItems.model).toBeUndefined()

    // Evaluating canCreate-gated actions/bars must not allocate unused sub-classes
    expect(drawer.callInstanceArray('actions', item => item.render())).toEqual([])
    expect(drawer.callInstanceArray('bars', item => item.render())).toEqual([])
    expect(drawer.hasInstance('actions')).toBe(false)
    expect(drawer.hasInstance('bars')).toBe(false)
  })

  it.each<{
    label: string
    position: DrawerPosition | string | undefined
    expectedAlignment: WindowProps['alignment']
    expectedOrigin: WindowProps['origin']
  }>([
    { label: 'default undefined', position: undefined, expectedAlignment: 'rightFull', expectedOrigin: 'rightToLeft' },
    { label: 'right', position: 'right', expectedAlignment: 'rightFull', expectedOrigin: 'rightToLeft' },
    { label: 'left', position: 'left', expectedAlignment: 'leftFull', expectedOrigin: 'leftToRight' },
    { label: 'top', position: 'top', expectedAlignment: 'topFull', expectedOrigin: 'topToBottom' },
    { label: 'bottom', position: 'bottom', expectedAlignment: 'bottomFull', expectedOrigin: 'bottomToTop' },
    { label: 'unknown fallback string', position: 'diagonal', expectedAlignment: 'rightFull', expectedOrigin: 'rightToLeft' },
    { label: 'prototype key constructor', position: 'constructor', expectedAlignment: 'rightFull', expectedOrigin: 'rightToLeft' },
    { label: 'prototype key toString', position: 'toString', expectedAlignment: 'rightFull', expectedOrigin: 'rightToLeft' },
    { label: 'prototype key __proto__', position: '__proto__', expectedAlignment: 'rightFull', expectedOrigin: 'rightToLeft' },
    { label: 'prototype key hasOwnProperty', position: 'hasOwnProperty', expectedAlignment: 'rightFull', expectedOrigin: 'rightToLeft' }
  ])('maps position ($label) safely to Window alignment and origin', ({ position, expectedAlignment, expectedOrigin }) => {
    const { drawer } = createDrawer({
      position: position as DrawerPosition | undefined
    })

    const windowBinds = drawer.i('window').binds.value

    expect(windowBinds.class).toBe('d1-drawer__window')
    expect(windowBinds.alignment).toBe(expectedAlignment)
    expect(windowBinds.origin).toBe(expectedOrigin)
    expect(windowBinds.axis).toBeUndefined()
    expect(windowBinds.dense).toBe(true)
    expect(windowBinds.divider).toBe(false)
  })

  it('updates Window alignment and origin reactively when position prop changes', () => {
    const { props, drawer } = createDrawer({ position: 'right' })

    expect(drawer.i('window').binds.value.alignment).toBe('rightFull')
    expect(drawer.i('window').binds.value.origin).toBe('rightToLeft')

    props.position = 'left'
    expect(drawer.i('window').binds.value.alignment).toBe('leftFull')
    expect(drawer.i('window').binds.value.origin).toBe('leftToRight')

    props.position = 'top'
    expect(drawer.i('window').binds.value.alignment).toBe('topFull')
    expect(drawer.i('window').binds.value.origin).toBe('topToBottom')

    props.position = 'bottom'
    expect(drawer.i('window').binds.value.alignment).toBe('bottomFull')
    expect(drawer.i('window').binds.value.origin).toBe('bottomToTop')
  })

  it('keeps Window divider disabled regardless of Drawer divider prop while allowing explicit windowAttrs overrides', () => {
    const { props, drawer } = createDrawer({ divider: true })

    expect(drawer.i('window').binds.value.dense).toBe(true)
    expect(drawer.i('window').binds.value.divider).toBe(false)

    props.divider = false
    expect(drawer.i('window').binds.value.divider).toBe(false)

    props.windowAttrs = {
      divider: true,
      dense: false,
      axis: 'x',
      alignment: 'center',
      origin: 'center'
    }
    expect(drawer.i('window').binds.value.divider).toBe(true)
    expect(drawer.i('window').binds.value.dense).toBe(false)
    expect(drawer.i('window').binds.value.axis).toBe('x')
    expect(drawer.i('window').binds.value.alignment).toBe('center')
    expect(drawer.i('window').binds.value.origin).toBe('center')
  })

  it('forwards barsBackHide as closeButton without clobbering windowAttrs.closeButton when undefined', () => {
    const { props, drawer } = createDrawer({
      barsBackHide: true
    })

    expect(drawer.i('window').binds.value.closeButton).toBe(true)

    props.barsBackHide = false
    expect(drawer.i('window').binds.value.closeButton).toBe(false)

    const { drawer: fallbackDrawer } = createDrawer({
      windowAttrs: { closeButton: true }
    })
    expect(fallbackDrawer.i('window').binds.value.closeButton).toBe(true)
  })

  it('applies right alignment to ActionsInclude by default and respects actionsAttrs.align override', () => {
    const { props, drawer } = createDrawer({
      actionsList: [{ label: 'Confirm', value: 'confirm' }]
    })

    expect(drawer.i('actions').binds.value.align).toBe('right')

    props.actionsAttrs = { align: 'left' }
    expect(drawer.i('actions').binds.value.align).toBe('left')
  })

  it('computes ARIA ariaLabelledby, ariaDescribedby, and getTitleId() accurately across Bars and #title slot combinations', () => {
    const { drawer: emptyDrawer } = createDrawer({ barsBackHide: true })
    expect(emptyDrawer.i('window').binds.value.ariaLabelledby).toBeUndefined()
    expect(emptyDrawer.i('window').binds.value.ariaDescribedby).toBeUndefined()
    expect(emptyDrawer.getTitleId()).toBe(emptyDrawer.labelId)

    const { drawer: slotTitleDrawer } = createDrawer(
      { barsBackHide: true },
      { title: () => h('h3', 'Slot Heading') }
    )
    expect(slotTitleDrawer.i('window').binds.value.ariaLabelledby).toBe(slotTitleDrawer.labelId)
    expect(slotTitleDrawer.i('window').binds.value.ariaDescribedby).toBeUndefined()
    expect(slotTitleDrawer.getTitleId()).toBe(slotTitleDrawer.labelId)

    const { props: barsProps, drawer: barsDrawer } = createDrawer(
      {
        barsLabel: 'Drawer Heading',
        barsDescription: 'Drawer Details',
        barsBackHide: true
      },
      { title: () => h('h3', 'Secondary Slot Heading') }
    )
    expect(barsDrawer.i('window').binds.value.ariaLabelledby).toBe(barsDrawer.labelId)
    expect(barsDrawer.i('window').binds.value.ariaDescribedby).toBe(barsDrawer.descriptionId)
    expect(barsDrawer.getTitleId()).toBeUndefined()

    // Hiding Bars removes description ARIA reference and transfers labelId ownership back to #title
    barsProps.barsHide = true
    expect(barsDrawer.i('window').binds.value.ariaLabelledby).toBe(barsDrawer.labelId)
    expect(barsDrawer.i('window').binds.value.ariaDescribedby).toBeUndefined()
    expect(barsDrawer.getTitleId()).toBe(barsDrawer.labelId)
  })

  it('synchronizes open state across open and modelOpen props and stops watcher cleanly on unmount', async () => {
    const { props, drawer } = createDrawer({ open: false })
    drawer.triggerMounted()

    expect(drawer.open.value).toBe(false)

    props.open = true
    await nextTick()
    expect(drawer.open.value).toBe(true)

    props.open = false
    props.modelOpen = true
    await nextTick()
    expect(drawer.open.value).toBe(true)

    props.modelOpen = false
    await nextTick()
    expect(drawer.open.value).toBe(false)

    drawer.triggerUnmounted()

    // After unmount, open watcher must be disposed
    props.open = true
    await nextTick()
    expect(drawer.open.value).toBe(false)
  })

  it('supports overriding dependency constructors via Dependency Injection', () => {
    class CustomWindowInclude<
      Props extends WindowPropsInclude = WindowPropsInclude,
      PropsExtra extends WindowProps = WindowProps
    > extends WindowInclude<Props, PropsExtra> {}

    const { drawer } = createDrawer({}, undefined, {
      window: CustomWindowInclude
    })

    expect(drawer.i('window')).toBeInstanceOf(CustomWindowInclude)
  })
})
