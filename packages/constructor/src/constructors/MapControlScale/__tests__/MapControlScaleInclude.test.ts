// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import type { MapControlScalePropsInclude } from '../basicTypes'
import { MapControlScaleInclude } from '../MapControlScaleInclude'

const MockScaleControl = defineComponent({
  name: 'MockScaleControl',
  setup() {
    return () => h('div', { class: 'mock-scale' })
  }
})

describe('MapControlScaleInclude', () => {
  it('returns false and renders nothing when mapControlScale component is not registered', () => {
    const props = reactive<MapControlScalePropsInclude>({})
    const include = new MapControlScaleInclude(
      props,
      new DesignName('d1.map'),
      new DesignComponents({})
    )

    expect(include.is).toBe(false)
    expect(include.render()).toEqual([])
  })

  it('merges extra and mapControlScaleAttrs without binding ref and renders when registered', () => {
    const props = reactive<MapControlScalePropsInclude>({
      mapControlScaleAttrs: {
        unit: 'imperial',
        maxWidth: 140
      }
    })
    const include = new MapControlScaleInclude(
      props,
      new DesignName('d1.map'),
      new DesignComponents({ mapControlScale: MockScaleControl }),
      () => ({ latitude: 16.05, zoom: 13 })
    )

    expect(include.is).toBe(true)
    expect(include.binds.value).toMatchObject({
      class: 'd1-map__mapControlScale',
      latitude: 16.05,
      zoom: 13,
      unit: 'imperial',
      maxWidth: 140
    })
    expect('ref' in include.binds.value).toBe(false)
    expect(include.render()).toHaveLength(1)
  })
})
