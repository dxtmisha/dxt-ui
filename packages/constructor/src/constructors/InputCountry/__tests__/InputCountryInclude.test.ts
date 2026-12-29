// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { InputCountryInclude } from '../InputCountryInclude'
import type { InputCountryComponentInclude, InputCountryPropsInclude } from '../basicTypes'

const mountedContainers: HTMLElement[] = []

afterEach(() => {
  while (mountedContainers.length > 0) {
    mountedContainers.pop()?.remove()
  }
})

describe('InputCountryInclude', () => {
  it('should merge inputCountryAttrs, extra props, and proxy exposed methods', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    mountedContainers.push(container)

    const toggleSpy = vi.fn()
    const clearSpy = vi.fn()
    const focusSpy = vi.fn()
    let includeInstance!: InputCountryInclude

    const MockInputCountry = defineComponent({
      inheritAttrs: false,
      setup(_props, { attrs, expose }) {
        expose({
          getValue: () => 'VN',
          setValue: vi.fn(),
          clear: clearSpy,
          isChanged: () => true,
          checkValidity: () => true,
          getValidationMessage: () => '',
          toFocus: focusSpy,
          getOpen: () => false,
          toggle: toggleSpy
        })

        return () => h('div', {
          'class': attrs.class,
          'data-label': String(attrs.label ?? ''),
          'data-language': String(attrs.language ?? '')
        })
      }
    })

    const app = createApp(defineComponent({
      setup() {
        const props = reactive<InputCountryPropsInclude>({
          inputCountryAttrs: {
            label: 'Country',
            language: 'en'
          }
        })
        const naming = new DesignName('d1.parent')
        const components = new DesignComponents<InputCountryComponentInclude, InputCountryPropsInclude>(
          { inputCountry: MockInputCountry },
          props
        )

        includeInstance = new InputCountryInclude(
          props,
          naming,
          components,
          () => ({ list: ['VN', 'US'] })
        )

        return () => h('div', includeInstance.render())
      }
    }))

    app.mount(container)

    const rendered = container.querySelector('.d1-parent__inputCountry')
    expect(rendered).not.toBeNull()
    expect(rendered?.getAttribute('data-label')).toBe('Country')
    expect(rendered?.getAttribute('data-language')).toBe('en')
    expect(includeInstance.is).toBe(true)
    expect(includeInstance.binds.value.list).toEqual(['VN', 'US'])

    const exposed = includeInstance.expose
    expect(exposed.getValue()).toBe('VN')
    expect(exposed.isChanged()).toBe(true)
    expect(exposed.checkValidity()).toBe(true)
    expect(exposed.getOpen()).toBe(false)
    expect(exposed.getInputCountryElement()).toBeDefined()

    exposed.clear()
    exposed.toFocus()
    exposed.toggle()
    expect(clearSpy).toHaveBeenCalledTimes(1)
    expect(focusSpy).toHaveBeenCalledTimes(1)
    expect(toggleSpy).toHaveBeenCalledTimes(1)

    app.unmount()
  })
})
