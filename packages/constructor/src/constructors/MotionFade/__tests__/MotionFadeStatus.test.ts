// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ModelInclude } from '../../../classes/ModelInclude'
import { TabIndexInclude } from '../../../classes/TabIndexInclude'
import { MotionFadeFocus } from '../MotionFadeFocus'
import { MotionFadeSlides } from '../MotionFadeSlides'
import { MotionFadeStatus } from '../MotionFadeStatus'
import type { MotionFadeProps } from '../props'

describe('MotionFadeStatus', () => {
  const create = (props: MotionFadeProps) => {
    const emits = vi.fn()
    const model = new ModelInclude<string | undefined>('selected', emits)
    const slides = new MotionFadeSlides({
      first: () => 'First',
      second: () => 'Second',
      third: () => 'Third'
    })

    const focus = new MotionFadeFocus(ref<HTMLDivElement>(), new DesignName('d1.motion-fade'), () => new TabIndexInclude(() => undefined))

    return { emits, status: new MotionFadeStatus(props, () => focus, () => model, () => undefined, () => slides, emits) }
  }

  it('should prefer modelSelected over selected', () => {
    const { status } = create({ selected: 'first', modelSelected: 'second' })

    expect(status.active.value).toBe('second')
  })

  it('should ignore an empty and an already active selection', () => {
    const { status, emits } = create({ selected: 'first' })

    status.set(undefined)
    status.set('first')

    expect(status.active.value).toBe('first')
    expect(status.move.value).toBe(false)
    expect(emits).not.toHaveBeenCalled()
  })

  it('should keep the outgoing slide while it is still fading out', () => {
    const { status } = create({ selected: 'first' })

    status.set('second')
    status.set('third')

    // The second slide has not been visible yet / Второй слайд ещё не был виден
    expect(status.previous.value).toBe('first')
    expect(status.active.value).toBe('third')
  })

  it('should fade out the incoming slide once it has started to appear', () => {
    const { status } = create({ selected: 'first' })

    status.set('second')
    status.fade()
    status.set('third')

    expect(status.previous.value).toBe('second')
    expect(status.active.value).toBe('third')
  })

  it('should cancel the transition when the outgoing slide is selected back', () => {
    const { status, emits } = create({ selected: 'first' })

    status.set('second')
    status.set('first')

    expect(status.active.value).toBe('first')
    expect(status.previous.value).toBeUndefined()
    expect(status.move.value).toBe(false)
    expect(emits.mock.calls.filter(([event]) => event === 'start' || event === 'end')).toEqual([
      ['start', 'second'],
      ['start', 'first'],
      ['end', 'first']
    ])
  })

  it('should emit end only once', () => {
    const { status, emits } = create({ selected: 'first' })

    status.set('second')
    status.end()
    status.end()

    expect(status.previous.value).toBeUndefined()
    expect(emits.mock.calls.filter(([event]) => event === 'end')).toEqual([['end', 'second']])
  })

  it('should finish at once when neither slide exists', () => {
    const { status, emits } = create({ selected: 'missing' })

    status.set('')

    expect(status.move.value).toBe(false)
    expect(emits.mock.calls.filter(([event]) => event === 'start' || event === 'end')).toEqual([
      ['start', ''],
      ['end', '']
    ])
  })

  it('should follow the props only while mounted', async () => {
    const props = reactive<MotionFadeProps>({ selected: 'first' })
    const { status } = create(props)

    props.selected = 'second'
    status.onMounted()
    expect(status.active.value).toBe('second')

    props.selected = 'third'
    await nextTick()
    expect(status.active.value).toBe('third')

    status.stopAll()
    props.selected = 'first'
    await nextTick()
    expect(status.active.value).toBe('third')
  })
})
