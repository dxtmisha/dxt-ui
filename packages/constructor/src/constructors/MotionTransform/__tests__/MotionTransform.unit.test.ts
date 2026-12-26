// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MotionTransform, type MotionTransformConstructors } from '../MotionTransform'
import type { MotionTransformProps } from '../props'

/**
 * Inspectable subclass exposing instances map and condition lifecycle triggers for test verification.
 *
 * Подкласс для проверки карты экземпляров зависимостей и вызовов условий.
 */
class InspectableMotionTransform extends MotionTransform {
  /**
   * Returns currently instantiated sub-constructors.
   *
   * Возвращает созданные на текущий момент подконструкторы.
   * @returns map of instantiated sub-constructors / карта созданных подконструкторов
   */
  get instantiatedItems(): Partial<Record<keyof MotionTransformConstructors, unknown>> {
    return this.instances
  }

  /**
   * Returns the go sub-constructor.
   *
   * Возвращает подконструктор переходов.
   */
  get goItem() {
    return this.i('go')
  }

  /**
   * Returns the state sub-constructor.
   *
   * Возвращает подконструктор состояния.
   */
  get stateItem() {
    return this.i('state')
  }

  /**
   * Simulates component mount lifecycle.
   *
   * Симулирует жизненный цикл монтирования компонента.
   */
  triggerMounted(): void {
    this.isMounted.value = true
    this.callLifecycle('onMounted')
    this.initConditions()
    this.onMounted?.()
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

describe('MotionTransform (Unit)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should initialize and provide bindsHead, bindsBody, and slotData', () => {
    const scope = effectScope()
    const element = ref(document.createElement('div'))
    const naming = new DesignName('test-motion')

    const transform = scope.run(() => new InspectableMotionTransform(
      {
        clickOpen: true,
        ariaLabelledby: 'title-id',
        ariaDescribedby: 'desc-id'
      },
      element,
      naming
    ))!

    expect(transform.bindsHead).toBeDefined()
    expect(transform.bindsHead.key).toBe('head')
    expect(transform.bindsHead.tabindex).toBe(0)
    expect(transform.bindsHead.role).toBe('button')
    expect(typeof transform.bindsHead.onClick).toBe('function')
    expect(typeof transform.bindsHead.onKeydown).toBe('function')
    expect(transform.bindsHead['aria-labelledby']).toBe('title-id')
    expect(transform.bindsHead['aria-describedby']).toBe('desc-id')

    expect(transform.bindsBody).toBeDefined()
    expect(transform.bindsBody.key).toBe('body')
    expect(transform.bindsBody.role).toBe('region')
    expect(transform.bindsBody['aria-labelledby']).toBe('title-id')
    expect(transform.bindsBody['aria-describedby']).toBe('desc-id')

    expect(transform.instantiatedItems.model).toBeDefined()
    expect(transform.instantiatedItems.esc).toBeDefined()

    const slotData = transform.slotData
    expect(slotData).toBeDefined()
    expect(slotData.isOpen).toBe(false)
    expect(slotData.isShow).toBe(false)
    expect(slotData.idControl).toBeDefined()
    expect(slotData.idBody).toBeDefined()
    expect(slotData.binds).toBeDefined()

    scope.stop()
  })

  it('should omit interactive bindsHead attributes when clickOpen is false', () => {
    const scope = effectScope()
    const element = ref(document.createElement('div'))
    const naming = new DesignName('test-motion')

    const transform = scope.run(() => new InspectableMotionTransform(
      { clickOpen: false },
      element,
      naming
    ))!

    expect(transform.bindsHead.key).toBe('head')
    expect(typeof transform.bindsHead.onClick).toBe('function')
    expect(transform.bindsHead.tabindex).toBeUndefined()
    expect(transform.bindsHead.role).toBeUndefined()
    expect(transform.bindsHead.onKeydown).toBeUndefined()
    expect(transform.bindsHead['aria-labelledby']).toBeUndefined()

    scope.stop()
  })

  it('should track isMounted state through lifecycle triggers', () => {
    const scope = effectScope()
    const element = ref(document.createElement('div'))
    const naming = new DesignName('test-motion')

    const transform = scope.run(() => new InspectableMotionTransform(
      { clickOpen: true },
      element,
      naming
    ))!

    expect(transform.isMounted.value).toBe(false)
    transform.triggerMounted()
    expect(transform.isMounted.value).toBe(true)
    transform.triggerUnmounted()
    expect(transform.isMounted.value).toBe(false)

    scope.stop()
  })

  it('should close by Escape while open with clickOpen', async () => {
    const scope = effectScope()
    const props = reactive<MotionTransformProps>({ clickOpen: true })
    const element = ref(document.createElement('div'))
    const naming = new DesignName('test-motion')

    const transform = scope.run(() => new InspectableMotionTransform(
      props,
      element,
      naming
    ))!
    const close = vi.spyOn(transform.goItem, 'close').mockResolvedValue()
    const press = () => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))

    transform.triggerMounted()
    press()
    expect(close).not.toHaveBeenCalled()

    transform.stateItem.open.value = true
    await nextTick()
    press()
    expect(close).toHaveBeenCalledTimes(1)

    transform.triggerUnmounted()
    scope.stop()
  })

  it('should close by Escape without clickOpen only in the fullscreen mode', async () => {
    const scope = effectScope()
    const element = ref(document.createElement('div'))
    const naming = new DesignName('test-motion')

    const transform = scope.run(() => new InspectableMotionTransform(
      { clickOpen: false },
      element,
      naming
    ))!
    const close = vi.spyOn(transform.goItem, 'close').mockResolvedValue()
    const press = () => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))

    transform.triggerMounted()
    transform.stateItem.open.value = true
    await nextTick()
    press()
    expect(close).not.toHaveBeenCalled()

    transform.stateItem.teleport.value = true
    await nextTick()
    press()
    expect(close).toHaveBeenCalledTimes(1)

    transform.triggerUnmounted()
    scope.stop()
  })

  it('should expose a fullscreen window as a modal dialog', () => {
    const scope = effectScope()
    const element = ref(document.createElement('div'))
    const naming = new DesignName('test-motion')

    const transform = scope.run(() => new InspectableMotionTransform(
      { clickOpen: true, ariaLabelledby: 'title-id' },
      element,
      naming
    ))!

    expect(transform.bindsMain).toEqual({})

    transform.stateItem.teleport.value = true
    expect(transform.bindsMain).toMatchObject({
      'role': 'dialog',
      'aria-modal': 'true',
      'aria-labelledby': 'title-id'
    })

    scope.stop()
  })

  it('should support dependency injection overrides', () => {
    const scope = effectScope()
    const element = ref(document.createElement('div'))
    const naming = new DesignName('test-motion')

    class MockGo {
      open = vi.fn()
      close = vi.fn()
      toggle = vi.fn()
      to = vi.fn()
    }

    const transform = scope.run(() => new InspectableMotionTransform(
      { clickOpen: true },
      element,
      naming,
      undefined,
      undefined,
      undefined,
      {
        go: MockGo as never
      }
    ))!

    expect(transform.i('go')).toBeInstanceOf(MockGo)

    scope.stop()
  })

  it('should instantiate model eagerly and emit v-model:open updates when state changes', async () => {
    const scope = effectScope()
    const element = ref(document.createElement('div'))
    const naming = new DesignName('test-motion')
    const emits = vi.fn()

    const transform = scope.run(() => new InspectableMotionTransform(
      { clickOpen: true },
      element,
      naming,
      undefined,
      undefined,
      emits
    ))!

    expect(transform.instantiatedItems.model).toBeDefined()

    transform.i('state').open.value = true
    await nextTick()

    expect(emits).toHaveBeenCalledWith('update:open', true)
    expect(emits).toHaveBeenCalledWith('update:modelOpen', true)

    scope.stop()
  })

  it('should reuse element.classes in slotData and update bindsHead aria-expanded reactively', () => {
    const scope = effectScope()
    const element = ref(document.createElement('div'))
    const naming = new DesignName('test-motion')

    const transform = scope.run(() => new InspectableMotionTransform(
      { clickOpen: true },
      element,
      naming
    ))!

    expect(transform.slotData.classes).toBe(transform.i('element').classes)
    expect(transform.bindsHead['aria-expanded']).toBe('false')
    expect(transform.bindsBody['aria-labelledby']).toBeUndefined()
    expect(transform.bindsBody['aria-describedby']).toBeUndefined()

    transform.i('state').open.value = true
    expect(transform.bindsHead['aria-expanded']).toBe('true')
    expect(transform.slotData.isOpen).toBe(true)

    scope.stop()
  })

  it('should support custom roleHead and roleBody while preserving defaults', () => {
    const scope = effectScope()
    const element = ref(document.createElement('div'))
    const naming = new DesignName('test-motion')

    const optionTransform = scope.run(() => new InspectableMotionTransform(
      {
        clickOpen: true,
        roleHead: 'option',
        roleBody: 'none',
        ariaLabelledby: 'title-id'
      },
      element,
      naming
    ))!

    expect(optionTransform.bindsHead.role).toBe('option')
    expect(optionTransform.bindsHead['aria-expanded']).toBeUndefined()
    expect(optionTransform.bindsBody).toEqual({
      key: 'body',
      id: optionTransform.i('element').idBody,
      role: 'none'
    })

    const menuItemTransform = scope.run(() => new InspectableMotionTransform(
      {
        clickOpen: true,
        roleHead: 'menuitem',
        roleBody: 'presentation'
      },
      element,
      naming
    ))!

    expect(menuItemTransform.bindsHead.role).toBe('menuitem')
    expect(menuItemTransform.bindsHead['aria-expanded']).toBe('false')
    expect(menuItemTransform.bindsBody.role).toBe('presentation')
    expect(menuItemTransform.bindsBody['aria-modal']).toBeUndefined()

    scope.stop()
  })

  it('should omit dangling aria-controls while collapsed without inDom and ignore Escape for planeAlways inline sections', async () => {
    const scope = effectScope()
    const element = ref(document.createElement('div'))
    const naming = new DesignName('test-motion')

    const transform = scope.run(() => new InspectableMotionTransform(
      {
        clickOpen: true,
        adaptive: 'planeAlways',
        open: false,
        inDom: false
      },
      element,
      naming
    ))!

    expect(transform.slotData.binds['aria-controls']).toBeUndefined()

    transform.i('state').open.value = true
    await nextTick()
    expect(transform.slotData.binds['aria-controls']).toBe(transform.i('element').idBody)

    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(transform.i('state').open.value).toBe(true)

    scope.stop()
  })
})
