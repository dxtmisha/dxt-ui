// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { CarouselMultipleInclude } from '../CarouselMultipleInclude'
import type { CarouselMultiplePropsInclude } from '../basicTypes'

describe('CarouselMultipleInclude', () => {
  it('checks static and instance is() truthiness and binds', () => {
    expect(CarouselMultipleInclude.is()).toBe(false)
    expect(CarouselMultipleInclude.is({})).toBe(false)
    expect(CarouselMultipleInclude.is({ carouselMultipleAttrs: { columns: 3 } })).toBe(true)
    expect(CarouselMultipleInclude.is({}, { columns: 2 })).toBe(true)

    const empty = new CarouselMultipleInclude(
      reactive<CarouselMultiplePropsInclude>({}),
      new DesignName('test.host')
    )
    expect(empty.is).toBe(false)

    const active = new CarouselMultipleInclude(
      reactive<CarouselMultiplePropsInclude>({ carouselMultipleAttrs: { columns: 4, peek: true } }),
      new DesignName('test.host')
    )
    expect(active.is).toBe(true)
    expect(active.binds.value.columns).toBe(4)
    expect(active.binds.value.peek).toBe(true)
  })
})
