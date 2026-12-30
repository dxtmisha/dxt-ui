// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import type { MapControlMapTypePropsInclude } from '../basicTypes'
import { MapControlMapTypeInclude } from '../MapControlMapTypeInclude'

const MockMapTypeControl = defineComponent({
  name: 'MockMapTypeControl',
  setup() {
    return () => h('div', { class: 'mock-map-type' })
  }
})

describe('MapControlMapTypeInclude', () => {
  it('returns false and renders nothing when mapControlMapType component is not registered', () => {
    const props = reactive<MapControlMapTypePropsInclude>({})
    const include = new MapControlMapTypeInclude(
      props,
      new DesignName('d1.mapControls'),
      new DesignComponents({})
    )

    expect(include.is).toBe(false)
    expect(include.render()).toEqual([])
  })

  it('merges extra and mapControlMapTypeAttrs without binding ref and renders when registered', () => {
    const props = reactive<MapControlMapTypePropsInclude>({
      mapControlMapTypeAttrs: {
        mode: 'buttons',
        types: ['roadmap', 'satellite']
      }
    })
    const include = new MapControlMapTypeInclude(
      props,
      new DesignName('d1.mapControls'),
      new DesignComponents({ mapControlMapType: MockMapTypeControl }),
      () => ({ disabled: false, direction: 'vertical' })
    )

    expect(include.is).toBe(true)
    expect(include.binds.value).toMatchObject({
      class: 'd1-mapControls__mapControlMapType',
      disabled: false,
      direction: 'vertical',
      mode: 'buttons',
      types: ['roadmap', 'satellite']
    })
    expect('ref' in include.binds.value).toBe(false)
    expect(include.render()).toHaveLength(1)
  })
})
