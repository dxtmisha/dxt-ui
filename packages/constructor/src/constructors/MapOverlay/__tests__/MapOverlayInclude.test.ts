// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import type { MapOverlayPropsInclude } from '../basicTypes'
import { MapOverlayInclude } from '../MapOverlayInclude'

const MockMapOverlay = defineComponent({
  name: 'MockMapOverlay',
  setup() {
    return () => h('div', { class: 'mock-map-overlay' })
  }
})

describe('MapOverlayInclude', () => {
  it('returns false and renders nothing when mapOverlay component is not registered', () => {
    const props = reactive<MapOverlayPropsInclude>({})
    const include = new MapOverlayInclude(
      props,
      new DesignName('d1.map'),
      new DesignComponents({})
    )

    expect(include.is).toBe(false)
    expect(include.render()).toEqual([])
  })

  it('merges extra and mapOverlayAttrs without binding ref and renders when registered', () => {
    const props = reactive<MapOverlayPropsInclude>({
      mapOverlayAttrs: {
        fillColor: '#60a5fa',
        fillOpacity: 0.25
      }
    })
    const include = new MapOverlayInclude(
      props,
      new DesignName('d1.map'),
      new DesignComponents({ mapOverlay: MockMapOverlay }),
      () => ({
        id: 'zone-1',
        type: 'circle',
        center: { latitude: 16.05, longitude: 108.2 },
        radius: 500
      })
    )

    expect(include.is).toBe(true)
    expect(include.binds.value).toMatchObject({
      class: 'd1-map__mapOverlay',
      id: 'zone-1',
      type: 'circle',
      radius: 500,
      fillColor: '#60a5fa',
      fillOpacity: 0.25
    })
    expect('ref' in include.binds.value).toBe(false)
    expect(include.render()).toHaveLength(1)
  })
})
