// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { reactive } from 'vue'
import { type DesignComponents, DesignName } from '@dxtmisha/functional'

import { ClockInputInclude } from '../ClockInputInclude'
import type { ClockInputPropsInclude } from '../basicTypes'

describe('ClockInputInclude', () => {
  const naming = new DesignName('d.timePicker')

  it('should set the subclass, the element ref and merge attributes with extra', () => {
    const props = reactive<ClockInputPropsInclude>({ clockInputAttrs: { textHour: 'Час' } })
    const include = new ClockInputInclude(props, naming, undefined, () => ({ value: '10:00' }))

    expect(include.is).toBe(true)
    expect(include.binds.value).toMatchObject({
      class: 'd-timePicker__clockInput',
      textHour: 'Час',
      value: '10:00'
    })
    expect(include.binds.value.ref).toBeDefined()
  })

  it('should render through the connected component', () => {
    const render = vi.fn().mockReturnValue([])
    const components = { render } as unknown as DesignComponents<Record<string, object>, ClockInputPropsInclude>

    new ClockInputInclude({}, naming, components).render()

    expect(render).toHaveBeenCalledWith(
      'clockInput',
      expect.objectContaining({ class: 'd-timePicker__clockInput' }),
      undefined,
      undefined
    )
  })
})
