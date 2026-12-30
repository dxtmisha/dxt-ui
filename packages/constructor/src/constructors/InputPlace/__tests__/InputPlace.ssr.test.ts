// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { InputPlaceDesign } from '../InputPlaceDesign'
import type { InputPlaceProps } from '../props'
import type {
  InputPlaceClasses,
  InputPlaceComponents,
  InputPlaceExpose
} from '../types'

const MockFieldSsr = defineComponent({
  setup(_, { slots }) {
    return () => h('div', { class: 'ssr-field' }, slots.default?.({ id: 'ssr-place', binds: {} }))
  }
})

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('InputPlace (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const props = reactive<InputPlaceProps>({
      placeType: 'city',
      country: 'Vietnam',
      modelValue: 'Da Nang'
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new InputPlaceDesign<
          InputPlaceComponents,
          InputPlaceExpose,
          InputPlaceClasses,
          InputPlaceProps
        >('d1.inputPlace', props, {
          components: { field: MockFieldSsr },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-inputPlace': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('role="combobox"')
    expect(html).toContain('value="Da Nang"')
  })
})
