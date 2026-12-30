// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent, effectScope, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import type { MapPropsInclude } from '../basicTypes'
import { MapInclude } from '../MapInclude'

describe('MapInclude', () => {
  it('reports registration state and merges mapAttrs with extra attributes when rendering', () => {
    const scope = effectScope()
    const props = reactive<MapPropsInclude>({
      mapAttrs: {
        zoom: 14,
        showScale: true
      }
    })
    const naming = new DesignName('d1.host')

    const MockMap = defineComponent({
      name: 'MockMap',
      props: ['zoom', 'showScale', 'disabled'],
      setup() {
        return () => h('div', { class: 'mock-map' })
      }
    })

    let unregistered!: MapInclude
    let registered!: MapInclude

    scope.run(() => {
      unregistered = new MapInclude(props, naming, new DesignComponents({}))
      registered = new MapInclude(
        props,
        naming,
        new DesignComponents({ map: MockMap }),
        () => ({ disabled: true })
      )
    })

    expect(unregistered.is).toBe(false)
    expect(unregistered.render()).toEqual([])

    expect(registered.is).toBe(true)
    const nodes = registered.render()
    expect(nodes).toHaveLength(1)
    expect(nodes[0]?.props).toMatchObject({
      zoom: 14,
      showScale: true,
      disabled: true,
      class: 'd1-host__map'
    })

    scope.stop()
  })
})
