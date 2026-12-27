// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ChartReferenceLineInclude } from '../ChartReferenceLineInclude'
import type { ChartReferenceLineComponentInclude, ChartReferenceLinePropsInclude } from '../basicTypes'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartReferenceLineInclude', () => {
  it('checks registration status and renders series item', () => {
    const props = reactive<ChartReferenceLinePropsInclude>({})
    const naming = new DesignName('d1.chart')
    const MockLine = defineComponent({
      props: ['name', 'label'],
      setup(lineProps) {
        return () => h('div', { 'class': 'mock-ref-line', 'data-name': lineProps.name }, lineProps.label)
      }
    })
    const components = new DesignComponents<ChartReferenceLineComponentInclude, ChartReferenceLinePropsInclude>({
      chartReferenceLine: MockLine
    })
    const include = new ChartReferenceLineInclude(props, naming, components)

    expect(include.is).toBe(true)

    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const app = createApp(defineComponent({
      setup() {
        return () => h('div', [
          include.renderItem({
            name: 'threshold',
            label: 'Limit',
            type: 'reference',
            resolvedType: 'reference',
            data: [],
            coordinates: []
          })
        ])
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())

    expect(host.querySelector('.mock-ref-line')?.getAttribute('data-name')).toBe('threshold')
    expect(host.querySelector('.mock-ref-line')?.textContent).toBe('Limit')
  })
})
