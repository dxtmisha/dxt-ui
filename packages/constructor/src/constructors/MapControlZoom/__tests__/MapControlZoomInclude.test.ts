// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { MapControlZoomInclude } from '../MapControlZoomInclude'
import type { MapControlZoomPropsInclude } from '../basicTypes'

const MockZoomControl = defineComponent({
  name: 'MockZoomControl',
  setup() {
    return () => h('div', { class: 'mock-zoom' })
  }
})

describe('MapControlZoomInclude', () => {
  it('returns false when mapControlZoom component is not registered', () => {
    const props = reactive<MapControlZoomPropsInclude>({})
    const include = new MapControlZoomInclude(
      props,
      new DesignName('d1.mapControls'),
      new DesignComponents({})
    )

    expect(include.is).toBe(false)
    expect(include.render()).toEqual([])
  })

  it('merges extra and mapControlZoomAttrs and renders when registered', () => {
    const props = reactive<MapControlZoomPropsInclude>({
      mapControlZoomAttrs: {
        showLevel: true,
        step: 2
      }
    })
    const include = new MapControlZoomInclude(
      props,
      new DesignName('d1.mapControls'),
      new DesignComponents({ mapControlZoom: MockZoomControl }),
      () => ({ disabled: false, direction: 'horizontal' })
    )

    expect(include.is).toBe(true)
    expect(include.binds.value).toMatchObject({
      class: 'd1-mapControls__mapControlZoom',
      direction: 'horizontal',
      disabled: false,
      showLevel: true,
      step: 2
    })
    expect(include.render()).toHaveLength(1)
  })
})
