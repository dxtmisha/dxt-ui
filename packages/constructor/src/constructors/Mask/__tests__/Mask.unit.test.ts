// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { DesignName, ServerStorage } from '@dxtmisha/functional'

import { Mask, type MaskConstructors } from '../Mask'
import type { MaskElementInput } from '../basicTypes'
import type { MaskProps } from '../props'
import type { MaskEmits } from '../types'

/**
 * Inspectable subclass exposing DesignLogicAbstract protected members for unit testing.
 *
 * Подкласс для доступа к защищённым членам DesignLogicAbstract в модульных тестах.
 */
class InspectableMask extends Mask {
  /**
   * Returns currently instantiated sub-constructors.
   *
   * Возвращает созданные на текущий момент подконструкторы.
   * @returns map of instantiated sub-constructors / карта созданных подконструкторов
   */
  get instantiatedItems(): Partial<Record<keyof MaskConstructors, unknown>> {
    return this.instances
  }

  /**
   * Triggers mount lifecycle hooks for isolated unit testing.
   *
   * Вызывает обработчики жизненного цикла монтирования для модульного тестирования.
   */
  mount(): void {
    this.isMounted.value = true
    this.callLifecycle('onMounted')
    this.onMounted?.()
  }

  /**
   * Triggers unmount lifecycle hooks for isolated unit testing.
   *
   * Вызывает обработчики жизненного цикла размонтирования для модульного тестирования.
   */
  unmount(): void {
    this.callLifecycle('onUnmounted')
    this.onUnmounted?.()
  }
}

/**
 * Creates a Mask orchestrator instance inside an effectScope for isolated unit testing.
 *
 * Создаёт оркестратор Mask внутри effectScope для изолированного модульного тестирования.
 * @param properties component properties / свойства компонента
 * @param emits emit callback / функция генерации событий
 * @param constructors dependency overrides / переопределения зависимостей
 * @returns mask instance, reactive props, element ref, and cleanup callback / экземпляр Mask, реактивные свойства, ссылка на элемент и функция очистки
 */
function createMask(
  properties: MaskProps = {},
  emits?: (...args: unknown[]) => void,
  constructors?: Partial<MaskConstructors>
) {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)

  const scope = effectScope()
  const props = reactive<MaskProps>({ ...properties })
  const element = ref<MaskElementInput>()
  const naming = new DesignName('d1.mask')

  let instance!: InspectableMask

  scope.run(() => {
    instance = new InspectableMask(
      props,
      element,
      naming,
      undefined,
      undefined,
      emits as unknown as ((type: keyof MaskEmits, ...args: unknown[]) => void) | undefined,
      constructors
    )
  })

  return {
    instance,
    props,
    element,
    stop: () => {
      instance.unmount()
      scope.stop()
      ServerStorage.reset()
    }
  }
}

describe('Mask (unit)', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    cleanups.splice(0).reverse().forEach(stop => stop())
    vi.restoreAllMocks()
  })

  describe('Lazy instantiation and Dependency Injection', () => {
    it('should keep all 25 subordinate dependencies lazy when props.value is omitted', () => {
      const { instance, stop } = createMask({ mask: '+1 ***' })
      cleanups.push(stop)

      expect(instance.hasInstance('buffer')).toBe(false)
      expect(instance.hasInstance('character')).toBe(false)
      expect(instance.hasInstance('characterLength')).toBe(false)
      expect(instance.hasInstance('control')).toBe(false)
      expect(instance.hasInstance('data')).toBe(false)
      expect(instance.hasInstance('date')).toBe(false)
      expect(instance.hasInstance('emit')).toBe(false)
      expect(instance.hasInstance('event')).toBe(false)
      expect(instance.hasInstance('focus')).toBe(false)
      expect(instance.hasInstance('format')).toBe(false)
      expect(instance.hasInstance('item')).toBe(false)
      expect(instance.hasInstance('match')).toBe(false)
      expect(instance.hasInstance('pattern')).toBe(false)
      expect(instance.hasInstance('right')).toBe(false)
      expect(instance.hasInstance('rubber')).toBe(false)
      expect(instance.hasInstance('rubberItem')).toBe(false)
      expect(instance.hasInstance('rubberTransition')).toBe(false)
      expect(instance.hasInstance('scroll')).toBe(false)
      expect(instance.hasInstance('selection')).toBe(false)
      expect(instance.hasInstance('special')).toBe(false)
      expect(instance.hasInstance('type')).toBe(false)
      expect(instance.hasInstance('validation')).toBe(false)
      expect(instance.hasInstance('value')).toBe(false)
      expect(instance.hasInstance('valueBasic')).toBe(false)
      expect(instance.hasInstance('view')).toBe(false)
    })

    it('should initialize value during setup including falsy numeric zero (0)', () => {
      const { instance, stop } = createMask({
        type: 'number',
        value: 0
      })
      cleanups.push(stop)

      expect(instance.hasInstance('data')).toBe(true)
      expect(instance.i('value').item.value).toBe('0')
      expect(instance.i('control').basic.value).toBe('0')
    })

    it('should support constructor overrides via constructors parameter', () => {
      const customEvent = {
        onFocus: vi.fn(),
        onBlur: vi.fn(),
        onKeydown: vi.fn(),
        onKeyup: vi.fn(),
        onBeforeinput: vi.fn(),
        onInput: vi.fn(),
        onCompositionstart: vi.fn(),
        onCompositionend: vi.fn(),
        onChange: vi.fn(),
        onCut: vi.fn(),
        onPaste: vi.fn(),
        onClick: vi.fn(),
        onAnimationstart: vi.fn()
      }
      const MockEventConstructor = vi.fn(function () {
        return customEvent
      }) as unknown as MaskConstructors['event']

      const { instance, stop } = createMask(
        { mask: '***' },
        undefined,
        { event: MockEventConstructor }
      )
      cleanups.push(stop)

      const binds = instance.binds
      expect(MockEventConstructor).toHaveBeenCalledTimes(1)
      expect(binds.onFocus).toBe(customEvent.onFocus)
    })
  })

  describe('Computed API, binds merging, and classes', () => {
    it('should merge external inputAttrs with internal handlers without overwriting external listeners or classes', () => {
      const externalFocus = vi.fn()
      const { instance, stop } = createMask({
        mask: '***',
        inputAttrs: {
          class: 'external-input',
          inputMode: 'numeric',
          onFocus: externalFocus
        }
      })
      cleanups.push(stop)

      const binds = instance.binds
      expect(binds.type).toBe('text')
      expect(binds.placeholder).toBe('')
      expect(binds.spellcheck).toBe(false)
      expect(binds.inputMode).toBe('numeric')
      expect(binds.class).toBe('external-input')
      expect(Array.isArray(binds.onFocus)).toBe(true)

      const handlers = binds.onFocus as Array<(event: FocusEvent) => void>
      handlers.forEach(handler => handler(new FocusEvent('focus')))
      expect(externalFocus).toHaveBeenCalledTimes(1)
    })

    it('should never pass name from inputAttrs to the visible input', () => {
      const inputAttrs = { name: 'phone', inputMode: 'tel' }
      const { instance: withoutPropName, stop: stopWithout } = createMask({
        mask: '***',
        inputAttrs
      })
      const { instance: withPropName, stop: stopWith } = createMask({
        mask: '***',
        name: 'phone',
        inputAttrs
      })
      cleanups.push(stopWithout, stopWith)

      expect(withoutPropName.binds).not.toHaveProperty('name')
      expect(withPropName.binds).not.toHaveProperty('name')
      expect(inputAttrs.name).toBe('phone')
    })

    it('should compute basic string for standard and right-aligned masks', () => {
      const { instance, props, stop } = createMask({
        mask: '+1 ***',
        value: '23'
      })
      cleanups.push(stop)

      expect(instance.i('control').basic.value).toBe('+1 23')

      props.align = 'right'
      expect(instance.i('control').basic.value).toBe('+1 23_')
    })

    it('should compute --value, --end, and --ltr status classes', () => {
      const { instance, props, stop } = createMask({
        mask: '***',
        value: '12'
      })
      cleanups.push(stop)

      expect(instance.classes).toEqual({
        'd1-mask--value': true,
        'd1-mask--end': false,
        'd1-mask--ltr': false,
        'd1-mask--outlineNone': true
      })

      props.outlineNone = false
      expect(instance.classes['d1-mask--outlineNone']).toBe(false)

      props.outlineNone = true
      expect(instance.classes['d1-mask--outlineNone']).toBe(true)

      props.dir = 'rtl'
      expect(instance.classes).toEqual({
        'd1-mask--value': true,
        'd1-mask--end': true,
        'd1-mask--ltr': false,
        'd1-mask--outlineNone': true
      })

      props.dir = undefined
      props.type = 'number-format'
      expect(instance.classes).toEqual({
        'd1-mask--value': true,
        'd1-mask--end': true,
        'd1-mask--ltr': true,
        'd1-mask--outlineNone': true
      })

      props.type = 'currency'
      expect(instance.classes['d1-mask--ltr']).toBe(true)

      props.type = 'number'
      expect(instance.classes['d1-mask--ltr']).toBe(true)

      props.type = 'date'
      expect(instance.classes['d1-mask--ltr']).toBe(true)

      props.type = 'time'
      expect(instance.classes['d1-mask--ltr']).toBe(true)

      props.dir = 'rtl'
      expect(instance.classes['d1-mask--ltr']).toBe(false)
    })
  })

  describe('Reset, set, clear, and lifecycle watchers', () => {
    it('should reset value, emit reset Event, and update to numeric valueDefault: 0 when current value differs', () => {
      const emits = vi.fn()
      const { instance, stop } = createMask({
        type: 'number',
        valueDefault: 0,
        value: '42'
      }, emits)
      cleanups.push(stop)

      expect(instance.i('control').reset(0)).toBe(true)
      expect(instance.i('value').item.value).toBe('0')
      expect(emits).toHaveBeenCalledWith('reset', expect.any(Event))

      emits.mockClear()
      expect(instance.i('control').reset(0)).toBe(false)
      expect(emits).not.toHaveBeenCalled()

      expect(instance.i('control').set('99')).toBe(true)
      expect(instance.i('value').item.value).toBe('99')
      expect(emits).toHaveBeenCalledWith('reset', expect.any(Event))
    })

    it('should clear value to valueDefault, focus input element, and cancel pending frame on unmount', () => {
      const emits = vi.fn()
      const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 777)
      const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

      const { instance, element, stop } = createMask({
        mask: '***',
        value: '123',
        valueDefault: '9'
      }, emits)
      cleanups.push(stop)

      const input = document.createElement('input')
      input.focus = vi.fn()
      element.value = input

      expect(instance.i('control').clear()).toBe(true)
      expect(input.value).toBe('9')
      expect(rafSpy).toHaveBeenCalledTimes(1)

      instance.unmount()
      expect(cancelSpy).toHaveBeenCalledWith(777)
    })

    it('should update value reactively when props.value changes after mount and stop watchers on unmount', async () => {
      const { instance, props, stop } = createMask({
        mask: '***',
        value: '1'
      })
      cleanups.push(stop)

      instance.mount()
      instance.mount()

      props.value = '45'
      await nextTick()
      expect(instance.i('value').item.value).toBe('45')

      instance.unmount()

      props.value = '89'
      await nextTick()
      expect(instance.i('value').item.value).toBe('45')
    })

    it('should ignore locale changes on text masks so partial fullOnly input is preserved without reset emit', async () => {
      const emits = vi.fn()
      const { instance, props, stop } = createMask({
        type: 'text',
        mask: '****',
        fullOnly: true,
        language: 'en-US'
      }, emits)
      cleanups.push(stop)

      instance.mount()
      instance.i('control').set('12')
      expect(instance.i('control').basic.value).toBe('12')
      expect(instance.i('value').item.value).toBe('')
      emits.mockClear()

      props.language = 'ru-RU'
      await nextTick()

      expect(instance.i('control').basic.value).toBe('12')
      expect(emits).not.toHaveBeenCalled()
    })

    it('should cancel pending MaskData animation frame on unmount', () => {
      const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 888)
      const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

      const { instance, element, stop } = createMask({
        mask: '***',
        value: '12'
      })
      cleanups.push(stop)

      element.value = document.createElement('input')
      instance.i('focus').in()
      instance.i('data').goSelection(false)

      expect(rafSpy).toHaveBeenCalledTimes(1)

      instance.unmount()
      expect(cancelSpy).toHaveBeenCalledWith(888)
    })

    it('should delegate horizontal scroll synchronization to MaskScroll and clean up on unmount', () => {
      const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 999)
      const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

      const { instance, element, stop } = createMask({
        mask: '***-***-***',
        value: '123456789'
      })
      cleanups.push(stop)

      const input = document.createElement('input')
      const view = document.createElement('span')
      const scroll = instance.i('scroll')
      element.value = input
      scroll.elementView.value = view

      Object.defineProperty(input, 'scrollLeft', {
        value: 42,
        writable: true,
        configurable: true
      })

      scroll.onScroll()
      expect(view.scrollLeft).toBe(42)

      input.scrollLeft = 64
      scroll.sync(true)
      expect(rafSpy).toHaveBeenCalledTimes(1)
      expect(view.scrollLeft).toBe(64)

      instance.unmount()
      expect(cancelSpy).toHaveBeenCalledWith(999)
    })
  })
})
