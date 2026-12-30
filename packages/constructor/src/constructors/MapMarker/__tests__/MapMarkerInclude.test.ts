// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import type { MapMarkerPropsInclude } from '../basicTypes'
import { MapMarkerInclude } from '../MapMarkerInclude'

const MockMapMarker = defineComponent({
  name: 'MockMapMarker',
  setup() {
    return () => h('div', { class: 'mock-map-marker' })
  }
})

describe('MapMarkerInclude', () => {
  it('returns false and renders nothing when mapMarker component is not registered', () => {
    const props = reactive<MapMarkerPropsInclude>({})
    const include = new MapMarkerInclude(
      props,
      new DesignName('d1.map'),
      new DesignComponents({})
    )

    expect(include.is).toBe(false)
    expect(include.render()).toEqual([])
  })

  it('merges extra and mapMarkerAttrs without binding ref and renders when registered', () => {
    const props = reactive<MapMarkerPropsInclude>({
      mapMarkerAttrs: {
        title: 'Storefront',
        draggable: true
      }
    })
    const include = new MapMarkerInclude(
      props,
      new DesignName('d1.map'),
      new DesignComponents({ mapMarker: MockMapMarker }),
      () => ({
        id: 'store-1',
        coordinates: { latitude: 16.05, longitude: 108.2 }
      })
    )

    expect(include.is).toBe(true)
    expect(include.binds.value).toMatchObject({
      class: 'd1-map__mapMarker',
      id: 'store-1',
      title: 'Storefront',
      draggable: true
    })
    expect('ref' in include.binds.value).toBe(false)
    expect(include.render()).toHaveLength(1)
  })
})
