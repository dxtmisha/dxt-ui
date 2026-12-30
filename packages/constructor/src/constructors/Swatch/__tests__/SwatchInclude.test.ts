// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { DesignComp, DesignName } from '@dxtmisha/functional'

import { SwatchInclude } from '../SwatchInclude'
import type { SwatchPropsInclude } from '../basicTypes'
import { TestSwatch } from './testComponents'

describe('SwatchInclude', () => {
  const cleanups: (() => void)[] = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('checks static visibility boundaries based on swatchAttrs presence', () => {
    expect(SwatchInclude.is(undefined)).toBe(false)
    expect(SwatchInclude.is({})).toBe(false)
    expect(SwatchInclude.is({ swatchAttrs: undefined })).toBe(false)
    expect(SwatchInclude.is({ swatchAttrs: {} })).toBe(true)
    expect(SwatchInclude.is({ swatchAttrs: { label: 'Color' } })).toBe(true)
  })

  it('computes instance is/binds and renders Swatch reactively with merged extra attributes', async () => {
    const state = reactive<SwatchPropsInclude>({
      swatchAttrs: {
        label: 'Color',
        value: 'green',
        items: [
          { value: 'green', label: 'Green', color: '#16a34a' },
          { value: 'blue', label: 'Blue', color: '#2563eb' }
        ]
      }
    })

    let includeInstance: SwatchInclude | undefined

    const Host = defineComponent({
      setup() {
        const naming = new DesignName('d1.card')
        const components = new DesignComp({ swatch: TestSwatch }, state)
        const include = new SwatchInclude(state, naming, components, { shape: 'circle' })
        includeInstance = include

        return () => h('div', include.render())
      }
    })

    const host = document.createElement('div')
    document.body.append(host)
    const app = createApp(Host)
    app.mount(host)
    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    expect(includeInstance?.is).toBe(true)
    expect(includeInstance?.binds.value).toMatchObject({
      class: 'd1-card__swatch',
      shape: 'circle',
      label: 'Color',
      value: 'green'
    })
    expect(host.querySelector('.d1-swatch.d1-card__swatch')).not.toBeNull()
    expect(host.querySelector('.d1-swatch--shape--circle')).not.toBeNull()
    expect(host.querySelector('.d1-swatch__selectedLabel')?.textContent).toBe('Green')

    // Updating swatchAttrs reactively updates the rendered Swatch
    state.swatchAttrs = {
      ...state.swatchAttrs,
      value: 'blue'
    }
    await nextTick()
    expect(host.querySelector('.d1-swatch__selectedLabel')?.textContent).toBe('Blue')

    // Clearing swatchAttrs unmounts the embedded Swatch
    state.swatchAttrs = undefined
    await nextTick()
    expect(includeInstance?.is).toBe(false)
    expect(host.querySelector('.d1-swatch')).toBeNull()
  })
})
