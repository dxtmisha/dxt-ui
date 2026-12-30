// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { MapControlGeolocationInclude } from '../MapControlGeolocationInclude'
import type { MapControlGeolocationPropsInclude } from '../basicTypes'

const MockGeolocationControl = defineComponent({
  name: 'MockGeolocationControl',
  setup() {
    return () => h('div', { class: 'mock-geolocation' })
  }
})

describe('MapControlGeolocationInclude', () => {
  it('returns false when mapControlGeolocation component is not registered', () => {
    const props = reactive<MapControlGeolocationPropsInclude>({})
    const include = new MapControlGeolocationInclude(
      props,
      new DesignName('d1.mapControls'),
      new DesignComponents({})
    )

    expect(include.is).toBe(false)
    expect(include.render()).toEqual([])
  })

  it('merges extra and mapControlGeolocationAttrs and renders when registered', () => {
    const props = reactive<MapControlGeolocationPropsInclude>({
      mapControlGeolocationAttrs: {
        resolvePlace: true,
        zoom: 16
      }
    })
    const include = new MapControlGeolocationInclude(
      props,
      new DesignName('d1.mapControls'),
      new DesignComponents({ mapControlGeolocation: MockGeolocationControl }),
      () => ({ disabled: false })
    )

    expect(include.is).toBe(true)
    expect(include.binds.value).toMatchObject({
      class: 'd1-mapControls__mapControlGeolocation',
      disabled: false,
      resolvePlace: true,
      zoom: 16
    })
    expect(include.render()).toHaveLength(1)
  })
})
