// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { MapMarkerDesign } from '../MapMarkerDesign'
import type { MapMarkerProps } from '../props'
import type {
  MapMarkerClasses,
  MapMarkerComponents,
  MapMarkerExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('MapMarker (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<MapMarkerProps>({
      id: 'ssr-marker',
      coordinates: { latitude: 16.05, longitude: 108.2 }
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new MapMarkerDesign<
          MapMarkerComponents,
          MapMarkerExpose,
          MapMarkerClasses,
          MapMarkerProps
        >('d1.mapMarker', props, {
          classes: computed<ConstrClasses>(() => ({ main: {} }))
        })

        return design.render()
      }
    })))

    expect(html).toBe('<!--[--><!--]-->')
  })
})
