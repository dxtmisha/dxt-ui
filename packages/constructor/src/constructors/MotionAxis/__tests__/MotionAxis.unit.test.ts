// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, effectScope, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MotionAxis, type MotionAxisConstructors } from '../MotionAxis'
import type { MotionAxisProps } from '../props'

/**
 * Inspectable subclass of MotionAxis exposing internal lazy-instantiated instances.
 *
 * Проверяемый подкласс MotionAxis, предоставляющий доступ к внутренним лениво созданным экземплярам.
 */
class InspectableMotionAxis extends MotionAxis {
  /**
   * Returns internal instances map for lazy-evaluation verification.
   *
   * Возвращает внутреннюю карту экземпляров для проверки ленивой инициализации.
   * @returns instantiated constructors map / карта созданных экземпляров конструкторов
   */
  get instantiatedItems(): Partial<Record<keyof MotionAxisConstructors, unknown>> {
    return this.instances
  }

  /**
   * Exposes protected onMounted hook for isolated unit verification.
   *
   * Открывает защищённый хук onMounted для изолированной модульной проверки.
   */
  triggerMount(): void {
    this.onMounted?.()
  }

  /**
   * Exposes protected onUnmounted hook for isolated unit verification.
   *
   * Открывает защищённый хук onUnmounted для изолированной модульной проверки.
   */
  triggerUnmount(): void {
    this.onUnmounted?.()
  }
}

describe('MotionAxis (unit)', () => {
  const naming = new DesignName('d1.motion-axis')
  const cleanups: Array<() => void> = []

  afterEach(() => {
    cleanups.splice(0).reverse().forEach(stop => stop())
    vi.restoreAllMocks()
  })

  it('should instantiate zero subordinate dependencies on static construction, classes, isInDom, and mount', () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const element = ref<HTMLDivElement>()
    const props = reactive<MotionAxisProps>({
      axis: 'x',
      direction: 'auto',
      selected: 'slide-1',
      animationHeight: true
    })
    const emits = vi.fn()

    scope.run(() => {
      const axis = new InspectableMotionAxis(
        props,
        element,
        naming,
        undefined,
        { 'slide-1': () => null, 'slide-2': () => null },
        emits
      )

      // Reading classes, slide predicates, and running onMounted must allocate zero helpers
      expect(axis.classes).toEqual({
        'd1-motionAxis--axis--x': true,
        'd1-motionAxis--direction--auto': true,
        'd1-motionAxis--start': false,
        'd1-motionAxis--move': false
      })
      expect(axis.isInDom('slide-1')).toBe(true)
      expect(axis.isInDom('slide-2')).toBe(false)
      expect(axis.isSlideActive('slide-1')).toBe(true)
      expect(axis.isSlidePreparation('slide-1')).toBe(false)
      expect(axis.isSlidePrevious('slide-1')).toBe(false)

      axis.triggerMount()

      expect(axis.hasInstance('element')).toBe(false)
      expect(axis.hasInstance('go')).toBe(false)
      expect(axis.hasInstance('model')).toBe(false)
      expect(axis.hasInstance('previous')).toBe(false)
      expect(axis.hasInstance('selected')).toBe(false)
      expect(axis.hasInstance('slides')).toBe(false)
      expect(axis.hasInstance('status')).toBe(false)
      expect(axis.hasInstance('styles')).toBe(false)
    })
  })

  it('should reactively recompute classes when go or element are instantiated lazily after initial read', () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const element = ref<HTMLDivElement>()
    const props = reactive<MotionAxisProps>({
      axis: 'y',
      direction: 'next',
      animationHeight: true
    })

    scope.run(() => {
      const axis = new InspectableMotionAxis(props, element, naming)
      const computedClasses = computed(() => axis.classes)

      expect(computedClasses.value).toEqual({
        'd1-motionAxis--axis--y': true,
        'd1-motionAxis--direction--next': true,
        'd1-motionAxis--start': false,
        'd1-motionAxis--move': false
      })
      expect(axis.hasInstance('go')).toBe(false)
      expect(axis.hasInstance('element')).toBe(false)

      // Lazily instantiate go and mutate its axis/direction -> computed classes must update
      axis.i('go').setAxis('z')
      axis.i('go').setDirection('back')
      expect(computedClasses.value['d1-motionAxis--axis--z']).toBe(true)
      expect(computedClasses.value['d1-motionAxis--direction--back']).toBe(true)

      // Lazily instantiate element and toggle start/move -> computed classes must update
      axis.i('element').toStart()
      axis.i('element').toMove()
      expect(axis.hasInstance('element')).toBe(true)
      expect(computedClasses.value['d1-motionAxis--start']).toBe(true)
      expect(computedClasses.value['d1-motionAxis--move']).toBe(true)

      props.animationHeight = false
      expect(computedClasses.value['d1-motionAxis--start']).toBe(false)
      expect(computedClasses.value['d1-motionAxis--move']).toBe(false)
    })
  })

  it('should evaluate isInDom and isInDomSlide accurately with modelSelected and inDomSlide', () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const element = ref<HTMLDivElement>()
    const props = reactive<MotionAxisProps>({
      modelSelected: 'slide-1',
      inDom: false,
      inDomSlide: ['slide-3']
    })

    scope.run(() => {
      const axis = new InspectableMotionAxis(props, element, naming)

      expect(axis.isInDomSlide('slide-3')).toBe(true)
      expect(axis.isInDomSlide('slide-2')).toBe(false)

      expect(axis.isInDom('slide-3')).toBe(true)
      expect(axis.isInDom('slide-1')).toBe(true)
      expect(axis.isInDom('slide-2')).toBe(false)
      expect(axis.hasInstance('previous')).toBe(false)
      expect(axis.hasInstance('status')).toBe(false)

      props.inDom = true
      expect(axis.isInDom('slide-2')).toBe(true)
    })
  })

  it('should lazily emit update:selected and update:modelSelected on selected and modelSelected changes, and skip ModelInclude without emits', async () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const element = ref<HTMLDivElement>()
    const props = reactive<MotionAxisProps>({
      selected: 'slide-1',
      direction: 'auto'
    })
    const emits = vi.fn()

    await scope.run(async () => {
      const axis = new InspectableMotionAxis(
        props,
        element,
        naming,
        undefined,
        { 'slide-1': () => null, 'slide-2': () => null, 'slide-3': () => null },
        emits
      )

      axis.triggerMount()
      expect(axis.hasInstance('model')).toBe(false)
      expect(axis.hasInstance('selected')).toBe(false)

      props.selected = 'slide-2'
      await nextTick()

      expect(axis.hasInstance('model')).toBe(true)
      expect(axis.i('selected').is('slide-2')).toBe(true)
      expect(emits).toHaveBeenCalledWith('update:selected', 'slide-2')
      expect(emits).toHaveBeenCalledWith('update:modelSelected', 'slide-2')

      // Updating modelSelected reactively triggers transition as well
      props.modelSelected = 'slide-3'
      await nextTick()

      expect(axis.i('selected').is('slide-3')).toBe(true)
      expect(emits).toHaveBeenCalledWith('update:selected', 'slide-3')
      expect(emits).toHaveBeenCalledWith('update:modelSelected', 'slide-3')

      // Without emits, ModelInclude must never be instantiated even after selection changes
      const noEmitsProps = reactive<MotionAxisProps>({
        selected: 'slide-1',
        direction: 'next'
      })
      let axisWithoutEmits!: InspectableMotionAxis

      scope.run(() => {
        axisWithoutEmits = new InspectableMotionAxis(
          noEmitsProps,
          ref<HTMLDivElement>(),
          naming,
          undefined,
          { 'slide-1': () => null, 'slide-2': () => null }
        )

        axisWithoutEmits.triggerMount()
      })

      noEmitsProps.selected = 'slide-2'
      await nextTick()

      expect(axisWithoutEmits.i('selected').is('slide-2')).toBe(true)
      expect(axisWithoutEmits.hasInstance('model')).toBe(false)
    })
  })

  it('should support constructor DI overrides lazily on demand', () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const customGo = {
      axis: ref('z' as const),
      direction: ref('back' as const),
      to: vi.fn()
    }
    const CustomGoConstructor = vi.fn(function () {
      return customGo
    }) as unknown as MotionAxisConstructors['go']

    scope.run(() => {
      const axis = new InspectableMotionAxis(
        { axis: 'x', direction: 'auto' },
        ref<HTMLDivElement>(),
        naming,
        undefined,
        undefined,
        undefined,
        { go: CustomGoConstructor }
      )

      // Before go is accessed, CustomGoConstructor is not called and classes resolve from props
      expect(axis.classes['d1-motionAxis--axis--x']).toBe(true)
      expect(CustomGoConstructor).not.toHaveBeenCalled()

      // On first access to go, DI override is instantiated and drives classes
      axis.i('go').to('slide-2')
      expect(CustomGoConstructor).toHaveBeenCalledTimes(1)
      expect(customGo.to).toHaveBeenCalledWith('slide-2')
      expect(axis.classes['d1-motionAxis--axis--z']).toBe(true)
      expect(axis.classes['d1-motionAxis--direction--back']).toBe(true)
    })
  })

  it('should not activate empty axis/direction classes when undefined and stop watcher cleanly on unmount', async () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const element = ref<HTMLDivElement>()
    const props = reactive<MotionAxisProps>({})
    const emits = vi.fn()

    await scope.run(async () => {
      const axis = new InspectableMotionAxis(
        props,
        element,
        naming,
        undefined,
        { 'slide-1': () => null, 'slide-2': () => null },
        emits
      )

      expect(axis.classes['d1-motionAxis--axis--']).toBe(false)
      expect(axis.classes['d1-motionAxis--direction--']).toBe(false)

      axis.triggerMount()
      axis.triggerMount()

      props.selected = 'slide-1'
      await nextTick()

      expect(emits.mock.calls.filter(call => call[0] === 'update:selected')).toHaveLength(1)

      axis.triggerUnmount()
      props.selected = 'slide-2'
      await nextTick()

      expect(emits.mock.calls.filter(call => call[0] === 'update:selected')).toHaveLength(1)
    })
  })
})
