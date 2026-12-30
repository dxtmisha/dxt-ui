// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { MapControlSearchInclude } from '../MapControlSearchInclude'
import type { MapControlSearchPropsInclude } from '../basicTypes'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('MapControlSearchInclude', () => {
  it('reports is=false when mapControlSearch is not registered and renders empty array', () => {
    const props = reactive<MapControlSearchPropsInclude>({})
    const naming = new DesignName('d1.map')
    const components = new DesignComponents({})
    const include = new MapControlSearchInclude(props, naming, components)

    expect(include.is).toBe(false)
    expect(include.render()).toEqual([])
    expect(include.getElement()).toBeUndefined()
  })

  it('merges extra bindings, mapControlSearchAttrs, and BEM subclass without attaching element ref', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const receivedAttrs: Array<Record<string, unknown>> = []
    const MockSearch = defineComponent({
      inheritAttrs: false,
      setup(_props, { attrs }) {
        return () => {
          receivedAttrs.push({ ...attrs })
          return h('div', { 'class': attrs.class, 'data-testid': attrs['data-testid'] })
        }
      }
    })

    const props = reactive<MapControlSearchPropsInclude>({
      mapControlSearchAttrs: {
        'placeholder': 'Custom placeholder',
        'data-testid': 'embedded-search'
      }
    })
    const naming = new DesignName('d1.map')
    const components = new DesignComponents({ mapControlSearch: MockSearch })
    let includeInstance: MapControlSearchInclude | undefined

    const Host = defineComponent({
      setup() {
        includeInstance = new MapControlSearchInclude(
          props,
          naming,
          components,
          () => ({
            disabled: true,
            placeholder: 'Extra placeholder'
          })
        )

        return () => h('div', includeInstance?.render())
      }
    })

    const app = createApp(Host)
    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(includeInstance?.is).toBe(true)
    expect(includeInstance?.getElement()).toBeUndefined()
    expect(host.querySelector('[data-testid="embedded-search"]')).not.toBeNull()
    expect(receivedAttrs[0]).toMatchObject({
      disabled: true,
      placeholder: 'Custom placeholder',
      class: 'd1-map__mapControlSearch'
    })
  })
})
