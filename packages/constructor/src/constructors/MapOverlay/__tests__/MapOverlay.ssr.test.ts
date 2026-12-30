// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { MapOverlayDesign } from '../MapOverlayDesign'
import type { MapOverlayProps } from '../props'
import type {
  MapOverlayClasses,
  MapOverlayComponents,
  MapOverlayExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('MapOverlay (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<MapOverlayProps>({
      id: 'ssr-route',
      type: 'polyline',
      points: [
        { latitude: 16.05, longitude: 108.2 },
        { latitude: 16.06, longitude: 108.21 }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new MapOverlayDesign<
          MapOverlayComponents,
          MapOverlayExpose,
          MapOverlayClasses,
          MapOverlayProps
        >('d1.mapOverlay', props, {
          classes: computed<ConstrClasses>(() => ({ main: {} }))
        })

        return design.render()
      }
    })))

    expect(html).toBe('<!--[--><!--]-->')
  })
})
