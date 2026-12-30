// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { MapControlsInclude } from '../MapControlsInclude'
import type { MapControlsPropsInclude } from '../basicTypes'

const MockMapControls = defineComponent({
  name: 'MockMapControls',
  setup() {
    return () => h('div', { class: 'mock-map-controls' })
  }
})

describe('MapControlsInclude', () => {
  it('returns false and empty VNode array when mapControls component is not registered', () => {
    const props = reactive<MapControlsPropsInclude>({})
    const include = new MapControlsInclude(
      props,
      new DesignName('d1.map'),
      new DesignComponents({})
    )

    expect(include.is).toBe(false)
    expect(include.render()).toEqual([])
  })

  it('merges extra and mapControlsAttrs with BEM subclass and renders when registered', () => {
    const props = reactive<MapControlsPropsInclude>({
      mapControlsAttrs: {
        position: 'bottomEnd',
        showFullscreen: true
      }
    })
    const include = new MapControlsInclude(
      props,
      new DesignName('d1.map'),
      new DesignComponents({ mapControls: MockMapControls }),
      () => ({
        position: 'topEnd',
        direction: 'vertical',
        disabled: false
      })
    )

    expect(include.is).toBe(true)
    expect(include.binds.value).toMatchObject({
      class: 'd1-map__mapControls',
      position: 'bottomEnd',
      direction: 'vertical',
      disabled: false,
      showFullscreen: true
    })
    expect(include.render()).toHaveLength(1)
  })
})
