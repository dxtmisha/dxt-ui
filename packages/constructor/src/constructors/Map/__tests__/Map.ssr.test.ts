// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { MapDesign } from '../MapDesign'
import type { MapProps } from '../props'
import type {
  MapClasses,
  MapComponents,
  MapExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('Map (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const props = reactive<MapProps>({
      center: { latitude: 16.0544, longitude: 108.2022 },
      zoom: 12
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new MapDesign<
          MapComponents,
          MapExpose,
          MapClasses,
          MapProps
        >('d1.map', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-map': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('role="region"')
    expect(html).toContain('aria-label="Map"')
    expect(html).toContain('d1-map__canvas')
  })

  it('renders error, loading, empty, disabled, and clientOnly states safely on the server', async () => {
    const props = reactive<MapProps>({
      error: true,
      loading: true,
      disabled: true,
      clientOnly: true
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new MapDesign<
          MapComponents,
          MapExpose,
          MapClasses,
          MapProps
        >('d1.map', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-map': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('aria-disabled="true"')
    expect(html).toContain('tabindex="-1"')
    expect(html).toContain('role="alert"')
    expect(html).toContain('role="status"')
    expect(html).toContain('Failed to load map')
  })
})
