// @vitest-environment node
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { type ConstrEmit, DesignName } from '@dxtmisha/functional'

import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { TextInclude } from '../../../classes/TextInclude'

import { SliderEmit } from '../SliderEmit'
import { SliderFocus } from '../SliderFocus'
import { SliderMarks } from '../SliderMarks'
import { SliderMarksData } from '../SliderMarksData'
import { SliderThumbMax } from '../SliderThumbMax'
import { SliderThumbMin } from '../SliderThumbMin'
import { SliderValue } from '../SliderValue'

import type { SliderValueType } from '../basicTypes'
import type { SliderProps } from '../props'
import type { SliderEmits } from '../types'

function createSliderEmit(
  initialValue: SliderValueType | undefined,
  props: SliderProps = {},
  emits?: ConstrEmit<SliderEmits>
) {
  const naming = new DesignName('dxt.slider')
  const focus = new SliderFocus()
  const marksData = new SliderMarksData(props, naming)
  const marks = new SliderMarks(props, () => marksData)
  const model = new ModelValueInclude<SliderValueType>('modelValue')
  model.value.value = initialValue

  const sliderValue = new SliderValue(props, () => focus, () => marks, () => marksData, () => model)
  const minimumThumb = new SliderThumbMin(props, () => marks, () => marksData, () => sliderValue, () => new TextInclude(props))
  const maximumThumb = new SliderThumbMax(props, () => marks, () => marksData, () => sliderValue, () => new TextInclude(props))

  const sliderEmit = new SliderEmit(
    props,
    () => maximumThumb,
    () => minimumThumb,
    () => model,
    () => sliderValue,
    emits
  )

  return { sliderEmit, sliderValue }
}

describe('SliderEmit', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it.each([
    ['input', 'inputLite'],
    ['change', 'changeLite']
  ] as const)('emits %s before %s for a single thumb at zero', (event, lightweightEvent) => {
    const emits = vi.fn()
    const { sliderEmit } = createSliderEmit(0, {}, emits)

    sliderEmit.emit(event)

    expect(emits.mock.calls).toEqual([
      [event, { mark: 0, item: { mark: 0, value: 0, label: '0' }, value: 0 }],
      [lightweightEvent, 0]
    ])
  })

  it.each([
    ['input', 'inputLite'],
    ['change', 'changeLite']
  ] as const)('emits %s and %s with distinct mark positions and values', (event, lightweightEvent) => {
    const emits = vi.fn()
    const minimumMark = { mark: 10, value: false, label: 'Tắt' }
    const maximumMark = { mark: 80, value: 'cao', label: 'Cao' }
    const range: SliderValueType = [10, 80]
    const { sliderEmit } = createSliderEmit(range, {
      min: 0,
      max: 100,
      multiple: true,
      marks: [minimumMark, maximumMark]
    }, emits)

    sliderEmit.emit(event)

    expect(emits.mock.calls).toEqual([
      [event, {
        mark: [10, 80],
        item: [expect.objectContaining(minimumMark), expect.objectContaining(maximumMark)],
        value: [false, 'cao']
      }],
      [lightweightEvent, [10, 80]]
    ])
    expect(range).toEqual([10, 80])
  })

  it('emits neither event when the model value is undefined', () => {
    const emits = vi.fn()
    const { sliderEmit } = createSliderEmit(undefined, {}, emits)

    sliderEmit.emit('input')
    sliderEmit.emit('change')

    expect(emits).not.toHaveBeenCalled()
  })

  it('supports using the dispatcher without an emitter', () => {
    const { sliderEmit } = createSliderEmit(25)

    expect(() => sliderEmit.emit('change')).not.toThrow()
  })

  it('reads the latest model value independently for each instance', () => {
    const firstEmits = vi.fn()
    const secondEmits = vi.fn()
    const first = createSliderEmit(10, {}, firstEmits)
    const second = createSliderEmit(40, {}, secondEmits)

    first.sliderValue.set(25)
    first.sliderEmit.emit('input')
    second.sliderEmit.emit('input')

    expect(firstEmits).toHaveBeenNthCalledWith(2, 'inputLite', 25)
    expect(secondEmits).toHaveBeenNthCalledWith(2, 'inputLite', 40)
  })

  it('exposes a typed dispatcher for input and change', () => {
    expectTypeOf<SliderEmit['emit']>().toEqualTypeOf<(event: 'input' | 'change') => void>()
  })
})
