// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { MapControlMapTypeDesign } from '../MapControlMapTypeDesign'
import type { MapControlMapTypeProps } from '../props'
import type {
  MapControlMapTypeClasses,
  MapControlMapTypeComponents,
  MapControlMapTypeExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('MapControlMapType (SSR)', () => {
  it('renders cleanly in Node without browser globals in buttons mode', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const props = reactive<MapControlMapTypeProps>({ mode: 'buttons', mapType: 'hybrid' })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new MapControlMapTypeDesign<
          MapControlMapTypeComponents,
          MapControlMapTypeExpose,
          MapControlMapTypeClasses,
          MapControlMapTypeProps
        >('d1.mapControlMapType', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlMapType': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('role="group"')
    expect(html).toContain('aria-pressed="true"')
    expect(html).toContain('Hybrid')
    expect(html).not.toContain(' selected=')
  })

  it('renders cleanly in Node in menu mode with registered menu component', async () => {
    const MockMenu = defineComponent({
      setup(_menuProps, { slots }) {
        return () => h('div', { class: 'ssr-menu' }, slots.control?.({
          binds: { 'aria-haspopup': 'menu', 'aria-expanded': 'false' }
        }))
      }
    })
    const props = reactive<MapControlMapTypeProps>({ mode: 'menu', mapType: 'satellite' })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new MapControlMapTypeDesign<
          MapControlMapTypeComponents,
          MapControlMapTypeExpose,
          MapControlMapTypeClasses,
          MapControlMapTypeProps
        >('d1.mapControlMapType', props, {
          components: { menu: MockMenu },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlMapType': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('role="group"')
    expect(html).toContain('ssr-menu')
    expect(html).toContain('aria-haspopup="menu"')
    expect(html).not.toContain(' icon=')
  })
})
