// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { GeoRef, ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { MapControlScaleDesign } from '../MapControlScaleDesign'
import type { MapControlScaleProps } from '../props'
import type {
  MapControlScaleClasses,
  MapControlScaleComponents,
  MapControlScaleExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
  GeoRef.set('en-US')
})

afterEach(() => {
  ServerStorage.reset()
})

describe('MapControlScale (SSR)', () => {
  it('renders cleanly in Node without browser globals with ARIA live region attributes', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const props = reactive<MapControlScaleProps>({ latitude: 16.05, zoom: 12 })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new MapControlScaleDesign<
          MapControlScaleComponents,
          MapControlScaleExpose,
          MapControlScaleClasses,
          MapControlScaleProps
        >('d1.mapControlScale', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlScale': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('role="status"')
    expect(html).toContain('aria-live="polite"')
    expect(html).toContain('aria-atomic="true"')
    expect(html).toContain('--d1-mapControlScale-sys-scale-width')
  })

  it('handles extreme poles and non-finite coordinates cleanly during SSR', async () => {
    const props = reactive<MapControlScaleProps>({
      latitude: 90,
      zoom: Number.NaN,
      maxWidth: -10,
      unit: 'imperial'
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new MapControlScaleDesign<
          MapControlScaleComponents,
          MapControlScaleExpose,
          MapControlScaleClasses,
          MapControlScaleProps
        >('d1.mapControlScale', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlScale': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('role="status"')
    expect(html).not.toContain('NaN')
    expect(html).not.toContain('Infinity')
  })
})
