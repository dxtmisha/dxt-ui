// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { MapControlGeolocationDesign } from '../MapControlGeolocationDesign'
import type { MapControlGeolocationProps } from '../props'
import type {
  MapControlGeolocationClasses,
  MapControlGeolocationComponents,
  MapControlGeolocationExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('MapControlGeolocation (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<MapControlGeolocationProps>({})

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new MapControlGeolocationDesign<
          MapControlGeolocationComponents,
          MapControlGeolocationExpose,
          MapControlGeolocationClasses,
          MapControlGeolocationProps
        >('d1.mapControlGeolocation', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlGeolocation': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('aria-label="My location"')
  })
})
