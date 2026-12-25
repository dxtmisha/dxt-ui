// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MotionFadeInclude } from '../MotionFadeInclude'

const make = (props = {}, selected?: () => string | undefined) => new MotionFadeInclude(
  props,
  new DesignName('d1.parent'),
  undefined,
  undefined,
  undefined,
  selected
)

describe('MotionFadeInclude', () => {
  it('passes the attributes of the parent property and its own subclass', () => {
    const include = make({ motionFadeAttrs: { 'data-test': 'value' } })

    expect(include.binds.value).toMatchObject({
      'data-test': 'value',
      'class': 'd1-parent__motionFade'
    })
  })

  it('renders nothing without the components of the parent', () => {
    const show = vi.fn(() => true)

    expect(make().render(undefined, undefined, show)).toEqual([])
    expect(show).not.toHaveBeenCalled()
  })

  it('gives the component the current slide of the parent over the attributes', () => {
    const slide = ref('full')
    const render = vi.fn(() => [])
    const include = new MotionFadeInclude(
      { motionFadeAttrs: { selected: 'other' } },
      new DesignName('d1.parent'),
      { render } as never,
      undefined,
      undefined,
      () => slide.value
    )

    include.render()
    slide.value = 'compact'
    include.render()

    expect(render.mock.calls.map(call => (call as unknown[])[1])).toEqual([
      expect.objectContaining({ selected: 'full' }),
      expect.objectContaining({ selected: 'compact' })
    ])
  })

  it('leaves the attributes as they are without a slide of the parent', () => {
    const render = vi.fn(() => [])

    new MotionFadeInclude(
      { motionFadeAttrs: { selected: 'other' } },
      new DesignName('d1.parent'),
      { render } as never
    ).render()

    expect((render.mock.calls[0] as unknown[])[1]).toMatchObject({ selected: 'other' })
  })
})
