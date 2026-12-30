// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { TextInclude } from '../../../classes/TextInclude'
import { MapControlSearchDesign } from '../MapControlSearchDesign'
import type { MapControlSearchProps } from '../props'
import type {
  MapControlSearchClasses,
  MapControlSearchComponents,
  MapControlSearchExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('MapControlSearch (SSR)', () => {
  it('renders cleanly in Node without browser globals and executes imperative focus/blur safely', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const props = reactive<MapControlSearchProps>({
      placeholder: 'Search place',
      disabled: true
    })
    let exposed: MapControlSearchExpose | undefined

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new MapControlSearchDesign<
          MapControlSearchComponents,
          MapControlSearchExpose,
          MapControlSearchClasses,
          MapControlSearchProps
        >('d1.mapControlSearch', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlSearch': true } }))
        })

        exposed = design.expose()
        return design.render()
      }
    })))

    expect(html).toContain('role="search"')
    expect(html).toContain('aria-label="Search place"')
    expect(html).toContain('aria-disabled="true"')
    expect(html).toContain('type="search"')
    expect(() => exposed?.focus()).not.toThrow()
    expect(() => exposed?.blur()).not.toThrow()
    await expect(exposed?.search('Da Nang')).resolves.toEqual([])
  })

  it('isolates localized placeholder text across independent SSR requests', async () => {
    const requestA: Record<string, unknown> = {}
    const requestB: Record<string, unknown> = {}
    let activeRequest = requestA

    ServerStorage.reset()
    ServerStorage.init(() => activeRequest)
    TextInclude.initText({ mapSearch: 'Поиск на карте' })

    const htmlA = await renderToString(createSSRApp(defineComponent({
      setup() {
        const props = reactive<MapControlSearchProps>({})
        const design = new MapControlSearchDesign<
          MapControlSearchComponents,
          MapControlSearchExpose,
          MapControlSearchClasses,
          MapControlSearchProps
        >('d1.mapControlSearch', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlSearch': true } }))
        })

        return design.render()
      }
    })))

    activeRequest = requestB

    const htmlB = await renderToString(createSSRApp(defineComponent({
      setup() {
        const props = reactive<MapControlSearchProps>({})
        const design = new MapControlSearchDesign<
          MapControlSearchComponents,
          MapControlSearchExpose,
          MapControlSearchClasses,
          MapControlSearchProps
        >('d1.mapControlSearch', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlSearch': true } }))
        })

        return design.render()
      }
    })))

    expect(htmlA).toContain('Поиск на карте')
    expect(htmlB).toContain('Search on map')
    expect(htmlB).not.toContain('Поиск на карте')
  })
})
