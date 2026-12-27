// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ClockDialInclude } from '../ClockDialInclude'

describe('ClockDialInclude', () => {
  const MockDial = defineComponent({
    inheritAttrs: false,
    setup: () => () => h('div')
  })

  it('should merge parent clockDialAttrs with the given bindings', () => {
    const include = new ClockDialInclude(
      { clockDialAttrs: { step: 5 } },
      new DesignName('d-time-picker'),
      new DesignComponents({ clockDial: MockDial })
    )

    const attrs = include.render(undefined, { type: 'minute' })[0]?.props as Record<string, unknown>

    expect(attrs.step).toBe(5)
    expect(attrs.type).toBe('minute')
  })

  it('should render nothing without a connected component', () => {
    const include = new ClockDialInclude({}, new DesignName('d-time-picker'), new DesignComponents({}))

    expect(include.render()).toEqual([])
  })
})
