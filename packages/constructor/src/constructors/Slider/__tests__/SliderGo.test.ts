// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { EnabledInclude } from '../../../classes/EnabledInclude'
import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { TextInclude } from '../../../classes/TextInclude'
import { SliderFocusType, type SliderValueType } from '../basicTypes'
import { SliderElement } from '../SliderElement'
import { SliderEmit } from '../SliderEmit'
import { SliderFocus } from '../SliderFocus'
import { SliderGo } from '../SliderGo'
import { SliderMarks } from '../SliderMarks'
import { SliderMarksData } from '../SliderMarksData'
import { SliderThumbMax } from '../SliderThumbMax'
import { SliderThumbMin } from '../SliderThumbMin'
import { SliderValue } from '../SliderValue'
import type { SliderProps } from '../props'

function createSliderGo(initialValue: SliderValueType, props: SliderProps = {}) {
  const fullProps: SliderProps = { min: 0, max: 100, step: 10, ...props }
  const naming = new DesignName('dxt.slider')

  const enabled = new EnabledInclude(fullProps)
  const focus = new SliderFocus()
  const marksData = new SliderMarksData(fullProps, naming)
  const marks = new SliderMarks(fullProps, () => marksData)
  const model = new ModelValueInclude<SliderValueType>('modelValue')
  model.value.value = initialValue
  const value = new SliderValue(fullProps, () => focus, () => marks, () => marksData, () => model)

  const minElement = new SliderThumbMin(fullProps, () => marks, () => marksData, () => value, () => new TextInclude(fullProps))
  const maxElement = new SliderThumbMax(fullProps, () => marks, () => marksData, () => value, () => new TextInclude(fullProps))
  const elementRef = ref<HTMLElement | undefined>(undefined)
  const sliderElement = new SliderElement(fullProps, elementRef, () => maxElement, () => minElement)

  const mockEmit = vi.fn()
  const emitsItem = new SliderEmit(
    fullProps,
    () => maxElement,
    () => minElement,
    () => model,
    () => value,
    mockEmit
  )

  const go = new SliderGo(
    () => emitsItem,
    () => enabled,
    () => focus,
    () => marks,
    () => sliderElement,
    () => value
  )

  return { go, focus, model, elementRef, mockEmit }
}

describe('SliderGo', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should increase value by step and emit input and change when increase is called', () => {
    const { go, model, mockEmit } = createSliderGo(50)

    go.increase()

    expect(model.get()).toBe(60)
    const detail = expect.objectContaining({ mark: 60, value: 60 })
    expect(mockEmit.mock.calls).toEqual([
      ['input', detail],
      ['inputLite', 60],
      ['change', detail],
      ['changeLite', 60]
    ])
  })

  it('should decrease value by step when decrease is called', () => {
    const { go, model, mockEmit } = createSliderGo(50)

    go.decrease()

    expect(model.get()).toBe(40)
    expect(mockEmit).toHaveBeenCalledWith('change', expect.objectContaining({ mark: 40, value: 40 }))
    expect(mockEmit).toHaveBeenCalledWith('changeLite', 40)
  })

  it('should update min handle when focus is set to min', () => {
    const { go, focus, model } = createSliderGo([20, 80], { multiple: true })

    focus.set(SliderFocusType.min)
    go.increase()

    expect(model.get()).toEqual([30, 80])
  })

  it.each(['disabled', 'readonly'] as const)('blocks keyboard and pointer updates while %s', (state) => {
    const { go, model, elementRef, mockEmit } = createSliderGo(50, { [state]: true })

    const divElement = document.createElement('div')
    const measureTrack = vi.spyOn(divElement, 'getBoundingClientRect').mockReturnValue(new DOMRect(100, 0, 200, 20))
    elementRef.value = divElement

    go.increase()
    go.decrease()
    go.updateFromCoordinate(200)

    expect(model.get()).toBe(50)
    expect(mockEmit).not.toHaveBeenCalled()
    expect(measureTrack).not.toHaveBeenCalled()
  })

  it('should update value from coordinate along slider container and ignore missing rect', () => {
    const { go, model, elementRef, mockEmit } = createSliderGo(0)

    go.updateFromCoordinate(200)
    expect(model.get()).toBe(0)
    expect(mockEmit).not.toHaveBeenCalled()

    const divElement = document.createElement('div')
    vi.spyOn(divElement, 'getBoundingClientRect').mockReturnValue(new DOMRect(100, 0, 200, 20))
    elementRef.value = divElement

    go.updateFromCoordinate(200)

    expect(model.get()).toBe(50)
    expect(mockEmit.mock.calls).toEqual([
      ['input', expect.objectContaining({ mark: 50, value: 50 })],
      ['inputLite', 50]
    ])
  })

  it('navigates between neighboring marks when snapping is enabled', () => {
    const { go, model } = createSliderGo(30, { marks: [0, 30, 70], magnet: true })

    go.increase()
    expect(model.get()).toBe(70)

    go.decrease()
    expect(model.get()).toBe(30)
    go.decrease()
    expect(model.get()).toBe(0)
  })

  it('limits the active range thumb to the minimum distance from the other thumb', () => {
    const range: SliderValueType = [20, 50]
    const { go, focus, model } = createSliderGo(range, { multiple: true, minimumDistance: 15 })
    focus.set(SliderFocusType.max)

    go.decrease()
    go.decrease()

    // A distance of 15 on a step of 10 keeps the thumbs 20 apart, so both rules hold
    // Расстояние 15 при шаге 10 держит ползунки в 20, поэтому соблюдаются оба правила
    expect(model.get()).toEqual([20, 40])
    expect(range).toEqual([20, 50])
  })

  it.each([
    { name: 'horizontal RTL', vertical: false, direction: 'rtl', coordinate: 150, expected: 75 },
    { name: 'vertical', vertical: true, direction: 'ltr', coordinate: 250, expected: 25 }
  ])('maps $name coordinates to track values', ({ vertical, direction, coordinate, expected }) => {
    const { go, model, elementRef } = createSliderGo(0, { vertical, step: 1 })
    const track = document.createElement('div')
    track.dir = direction
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue(new DOMRect(100, 100, 200, 200))
    elementRef.value = track

    go.updateFromCoordinate(coordinate)

    expect(model.get()).toBe(expected)
  })

  it('accepts a numeric client coordinate, including zero', () => {
    expectTypeOf<SliderGo['updateFromCoordinate']>().toEqualTypeOf<(coordinate: number) => void>()

    const { go, model, elementRef } = createSliderGo(50)
    const track = document.createElement('div')
    track.dir = 'ltr'
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 200, 20))
    elementRef.value = track

    go.updateFromCoordinate(0)

    expect(model.get()).toBe(0)
  })
})
