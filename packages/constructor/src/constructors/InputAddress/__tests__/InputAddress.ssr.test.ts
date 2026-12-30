// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { InputAddressDesign } from '../InputAddressDesign'
import type { InputAddressProps } from '../props'
import type {
  InputAddressClasses,
  InputAddressComponents,
  InputAddressExpose
} from '../types'

const MockFieldSsr = defineComponent({
  setup(_, { slots }) {
    return () => h('div', { class: 'ssr-field' }, [
      slots.default?.({ id: 'ssr-address', binds: {} }),
      slots.trailing?.({ id: 'ssr-address', binds: {} })
    ])
  }
})

const MockButtonSsr = defineComponent({
  props: {
    type: String,
    disabled: Boolean
  },
  setup(props, { attrs }) {
    return () => h('button', {
      type: props.type ?? 'button',
      disabled: props.disabled,
      ...attrs
    }, 'Locate')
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

describe('InputAddress (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const props = reactive<InputAddressProps>({
      placeType: 'address',
      autocomplete: 'street-address',
      city: 'Da Nang',
      modelValue: '42 Bach Dang'
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new InputAddressDesign<
          InputAddressComponents,
          InputAddressExpose,
          InputAddressClasses,
          InputAddressProps
        >('d1.inputAddress', props, {
          components: { field: MockFieldSsr },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-inputAddress': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('role="combobox"')
    expect(html).toContain('autocomplete="street-address"')
    expect(html).toContain('value="42 Bach Dang"')
  })

  it('renders deterministic geolocation button markup during SSR when showGeolocation is enabled', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const props = reactive<InputAddressProps>({
      placeType: 'address',
      showGeolocation: true,
      textMapGeolocation: 'Use current address'
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new InputAddressDesign<
          InputAddressComponents,
          InputAddressExpose,
          InputAddressClasses,
          InputAddressProps
        >('d1.inputAddress', props, {
          components: { field: MockFieldSsr, button: MockButtonSsr },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-inputAddress': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-inputAddress__geolocation')
    expect(html).toContain('aria-label="Use current address"')
    expect(html).toContain('type="button"')
  })
})
