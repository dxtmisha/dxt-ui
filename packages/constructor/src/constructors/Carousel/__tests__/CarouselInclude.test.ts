// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { CarouselInclude } from '../CarouselInclude'
import type { CarouselPropsInclude } from '../basicTypes'

describe('CarouselInclude', () => {
  it('checks static and instance is() truthiness', () => {
    expect(CarouselInclude.is({})).toBe(false)
    expect(CarouselInclude.is({ carouselAttrs: { loop: true } })).toBe(true)
    expect(CarouselInclude.is({}, { loop: true })).toBe(true)

    const empty = new CarouselInclude(reactive<CarouselPropsInclude>({}), new DesignName('test.host'))
    expect(empty.is).toBe(false)

    const active = new CarouselInclude(
      reactive<CarouselPropsInclude>({ carouselAttrs: { loop: true } }),
      new DesignName('test.host')
    )
    expect(active.is).toBe(true)
    expect(active.binds.value.loop).toBe(true)
  })
})
