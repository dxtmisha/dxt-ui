// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { MapControlZoomDesign } from '../MapControlZoomDesign'
import type { MapControlZoomProps } from '../props'
import type {
  MapControlZoomClasses,
  MapControlZoomComponents,
  MapControlZoomExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('MapControlZoom (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<MapControlZoomProps>({ zoom: 12, showLevel: true })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new MapControlZoomDesign<
          MapControlZoomComponents,
          MapControlZoomExpose,
          MapControlZoomClasses,
          MapControlZoomProps
        >('d1.mapControlZoom', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlZoom': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('role="group"')
    expect(html).toContain('12')
  })
})
