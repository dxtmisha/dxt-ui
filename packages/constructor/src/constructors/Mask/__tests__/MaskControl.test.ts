// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { computed, reactive, ref, type ComputedRef } from 'vue'
import { MaskControl } from '../MaskControl'
import type { MaskData } from '../MaskData'
import type { MaskEmit } from '../MaskEmit'
import type { MaskRight } from '../MaskRight'
import type { MaskScroll } from '../MaskScroll'
import type { MaskValue } from '../MaskValue'
import type { MaskValueBasic } from '../MaskValueBasic'
import type { MaskView } from '../MaskView'
import type { MaskProps } from '../props'

const createMaskControl = (initialProps: Partial<MaskProps> = {}) => {
  const props = reactive<MaskProps>({ ...initialProps })
  const element = ref<HTMLInputElement | undefined>(undefined)

  const dataReset = vi.fn()
  const dataSyncSelection = vi.fn()
  const emitGo = vi.fn()
  const emitSet = vi.fn(() => ({ go: emitGo }))
  const emitConsumeIncomplete = vi.fn(() => false)
  const emitResetIncomplete = vi.fn()
  const scrollSync = vi.fn()

  const isRight = ref(false)
  const valueItem = ref('12')
  const valueBasicItem = ref('+1 12')
  const viewInput = ref('+1 12')
  const viewItems = ref([{ value: '+' }, { value: '1' }, { value: ' ' }, { value: '1' }, { value: '2' }, { value: '_' }])

  const control = new MaskControl(
    props,
    element,
    () => ({ reset: dataReset, syncSelection: dataSyncSelection }) as unknown as MaskData,
    () => ({
      set: emitSet,
      consumeIncomplete: emitConsumeIncomplete,
      resetIncomplete: emitResetIncomplete
    }) as unknown as MaskEmit,
    () => ({ isRight: () => isRight.value }) as unknown as MaskRight,
    () => ({ sync: scrollSync }) as unknown as MaskScroll,
    () => ({ item: computed(() => valueItem.value) }) as unknown as MaskValue,
    () => ({ item: computed(() => valueBasicItem.value) }) as unknown as MaskValueBasic,
    () => ({
      input: computed(() => viewInput.value),
      item: computed(() => viewItems.value)
    }) as unknown as MaskView
  )

  return {
    control,
    props,
    element,
    dataReset,
    dataSyncSelection,
    emitSet,
    emitGo,
    emitConsumeIncomplete,
    emitResetIncomplete,
    scrollSync,
    isRight,
    valueItem,
    valueBasicItem,
    viewInput
  }
}

describe('MaskControl', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('should compute basic string from view.input or view.item when right-aligned', () => {
    const { control, isRight } = createMaskControl()

    expect(control.basic.value).toBe('+1 12')

    isRight.value = true
    expect(control.basic.value).toBe('+1 12_')
  })

  it('should handle reset and set according to valueDefault, float guard, and current value', () => {
    const { control, dataReset, emitSet, emitGo, valueItem, valueBasicItem } = createMaskControl({ valueDefault: 0 })

    // Updating from '12' to valueDefault (0) must succeed and emit a real Event('reset')
    expect(control.reset(0)).toBe(true)
    expect(dataReset).toHaveBeenCalledWith('0')
    expect(emitSet).toHaveBeenCalledWith('reset', expect.any(Event))
    expect(emitGo).toHaveBeenCalledTimes(1)

    // Already equal to '0': must be a no-op
    dataReset.mockClear()
    emitSet.mockClear()
    emitGo.mockClear()
    valueItem.value = '0'
    expect(control.reset(0)).toBe(false)
    expect(dataReset).not.toHaveBeenCalled()

    valueItem.value = '12'
    expect(control.reset('12')).toBe(false)
    expect(dataReset).not.toHaveBeenCalled()

    expect(control.set('99')).toBe(true)
    expect(dataReset).toHaveBeenCalledWith('99')
    expect(emitSet).toHaveBeenCalledWith('reset', expect.any(Event))
    expect(emitGo).toHaveBeenCalledTimes(1)

    dataReset.mockClear()
    emitSet.mockClear()
    emitGo.mockClear()

    expect(control.set(0)).toBe(true)
    expect(dataReset).toHaveBeenCalledWith('0')
    expect(emitSet).toHaveBeenCalledWith('reset', expect.any(Event))
    expect(emitGo).toHaveBeenCalledTimes(1)

    dataReset.mockClear()
    valueItem.value = '1-00'
    valueBasicItem.value = '1-'
    expect(control.reset('1-00')).toBe(false)
    expect(dataReset).not.toHaveBeenCalled()

    expect(control.reset('1-00', true)).toBe(true)
    expect(dataReset).toHaveBeenCalledWith('1-00')

    dataReset.mockClear()
    valueItem.value = ''
    valueBasicItem.value = '12'
    expect(control.reset('')).toBe(true)
    expect(dataReset).toHaveBeenCalledWith('')
  })

  it('should allow reset() with empty or undefined value when valueDefault is unset', () => {
    const { control, dataReset } = createMaskControl()

    expect(control.reset()).toBe(true)
    expect(dataReset).toHaveBeenCalledWith('')
  })

  it('should skip echoed empty reset once after an incomplete emit while still allowing force or non-empty resets', () => {
    const { control, dataReset, emitConsumeIncomplete, emitResetIncomplete } = createMaskControl()
    emitConsumeIncomplete.mockReturnValueOnce(true)

    expect(control.reset(undefined, false)).toBe(false)
    expect(emitConsumeIncomplete).toHaveBeenCalledWith(true)
    expect(dataReset).not.toHaveBeenCalled()

    emitConsumeIncomplete.mockClear()
    expect(control.reset('', false)).toBe(true)
    expect(emitConsumeIncomplete).toHaveBeenCalledWith(false)
    expect(dataReset).toHaveBeenCalledWith('')
    expect(emitResetIncomplete).toHaveBeenCalled()

    dataReset.mockClear()
    emitConsumeIncomplete.mockReturnValueOnce(true)
    expect(control.reset('', true)).toBe(true)
    expect(dataReset).toHaveBeenCalledWith('')
  })

  it('should clear to valueDefault, focus input and sync scroll in animation frame, and cancel on unmount', () => {
    let frameCallback: FrameRequestCallback | undefined
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      frameCallback = callback
      return 321
    })
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

    const { control, element, dataReset, dataSyncSelection, emitSet, emitGo, scrollSync } = createMaskControl({
      valueDefault: '9'
    })

    const input = document.createElement('input')
    input.focus = vi.fn()
    element.value = input

    expect(control.clear()).toBe(true)
    expect(dataReset).toHaveBeenCalledWith('9')
    expect(emitSet).toHaveBeenCalledWith('reset', expect.any(Object))
    expect(emitGo).toHaveBeenCalledTimes(1)
    expect(input.value).toBe('+1 12')
    expect(rafSpy).toHaveBeenCalledTimes(1)

    control.onUnmounted()
    expect(cancelSpy).toHaveBeenCalledWith(321)

    expect(control.clear()).toBe(true)
    frameCallback?.(0)
    expect(input.focus).toHaveBeenCalledTimes(1)
    expect(dataSyncSelection).toHaveBeenCalledWith(true)
    expect(scrollSync).toHaveBeenCalledTimes(1)

    // Tolerates element becoming undefined before scheduled frame executes
    control.clear()
    element.value = undefined
    expect(() => frameCallback?.(16)).not.toThrow()
  })

  it('should cancel pending animation frame on consecutive clear() calls and work safely in SSR', () => {
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 654)
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

    const { control, element, dataReset } = createMaskControl({ valueDefault: 0 })

    expect(control.clear()).toBe(true)
    expect(dataReset).toHaveBeenCalledWith('0')
    expect(rafSpy).not.toHaveBeenCalled()

    const input = document.createElement('input')
    input.focus = vi.fn()
    element.value = input

    control.clear()
    control.clear()
    expect(cancelSpy).toHaveBeenCalledWith(654)

    vi.stubGlobal('requestAnimationFrame', undefined)
    expect(control.clear()).toBe(true)
    expect(cancelSpy).toHaveBeenCalledTimes(2)

    control.onUnmounted()
  })

  it('should keep state isolated across separate instances', () => {
    const first = createMaskControl({ valueDefault: '1' })
    const second = createMaskControl({ valueDefault: '2' })

    first.isRight.value = true

    expect(first.control.basic.value).toBe('+1 12_')
    expect(second.control.basic.value).toBe('+1 12')
  })

  it('should match public TypeScript property and method signatures', () => {
    const { control } = createMaskControl()

    expectTypeOf(control.basic).toEqualTypeOf<ComputedRef<string>>()
    expectTypeOf(control.set).returns.toEqualTypeOf<boolean>()
    expectTypeOf(control.reset).returns.toEqualTypeOf<boolean>()
    expectTypeOf(control.clear).returns.toEqualTypeOf<boolean>()
  })
})
