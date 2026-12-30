// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { MapControlsDesign } from '../MapControlsDesign'
import type { MapControlsProps } from '../props'
import type {
  MapControlsClasses,
  MapControlsComponents,
  MapControlsExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('MapControls (SSR)', () => {
  it('renders cleanly in Node without browser globals and without leaking invalid button attributes', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const props = reactive<MapControlsProps>({
      direction: 'horizontal',
      showFitMarkers: true,
      showFullscreen: true,
      iconFitMarkers: 'fit_screen',
      iconFullscreen: 'fullscreen'
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new MapControlsDesign<
          MapControlsComponents,
          MapControlsExpose,
          MapControlsClasses,
          MapControlsProps
        >('d1.mapControls', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControls': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('role="toolbar"')
    expect(html).toContain('aria-orientation="horizontal"')
    expect(html).toContain('aria-pressed="false"')
    expect(html).not.toContain(' icon=')
    expect(html).not.toContain(' selected=')
  })

  it('renders custom default slot and disabled state cleanly in SSR', async () => {
    const props = reactive<MapControlsProps>({
      disabled: true
    })

    const ControlsComponent = defineComponent({
      setup() {
        const design = new MapControlsDesign<
          MapControlsComponents,
          MapControlsExpose,
          MapControlsClasses,
          MapControlsProps
        >('d1.mapControls', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControls': true } }))
        })

        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        return () => h(ControlsComponent, null, {
          default: (slotProps: { disabled: boolean, isFullscreen: boolean }) => [
            h('span', { 'data-disabled': String(slotProps.disabled) }, 'Custom control')
          ]
        })
      }
    })))

    expect(html).toContain('aria-disabled="true"')
    expect(html).toContain('data-disabled="true"')
    expect(html).toContain('Custom control')
  })
})
