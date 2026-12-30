// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { InputPlaceInclude } from '../InputPlaceInclude'
import type { InputPlacePropsInclude } from '../basicTypes'

const MockInputPlace = defineComponent({
  name: 'MockInputPlace',
  setup() {
    return () => h('div', { class: 'mock-input-place' })
  }
})

describe('InputPlaceInclude', () => {
  it('reports registration state and merges inputPlaceAttrs with extra bindings', () => {
    const props = reactive<InputPlacePropsInclude>({
      inputPlaceAttrs: {
        country: 'Vietnam',
        placeType: 'city'
      }
    })
    const naming = new DesignName('d1.mapControlSearch')

    const unregistered = new InputPlaceInclude(props, naming)
    expect(unregistered.is).toBe(false)
    expect(unregistered.render()).toEqual([])

    const components = new DesignComponents({ inputPlace: MockInputPlace }, props)
    const registered = new InputPlaceInclude(
      props,
      naming,
      components,
      () => ({ type: 'search' })
    )

    expect(registered.is).toBe(true)
    expect(registered.binds.value).toMatchObject({
      type: 'search',
      country: 'Vietnam',
      placeType: 'city',
      class: 'd1-mapControlSearch__inputPlace'
    })
    expect(registered.render()).toHaveLength(1)
  })
})
