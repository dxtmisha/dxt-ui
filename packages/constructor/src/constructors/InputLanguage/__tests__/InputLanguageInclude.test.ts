// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { InputLanguageInclude } from '../InputLanguageInclude'
import type { InputLanguageComponentInclude, InputLanguagePropsInclude } from '../basicTypes'

const mountedContainers: HTMLElement[] = []

afterEach(() => {
  while (mountedContainers.length > 0) {
    mountedContainers.pop()?.remove()
  }
})

describe('InputLanguageInclude', () => {
  it('should merge inputLanguageAttrs, extra props, and proxy exposed methods', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    mountedContainers.push(container)

    const toggleSpy = vi.fn()
    const clearSpy = vi.fn()
    const focusSpy = vi.fn()
    let includeInstance!: InputLanguageInclude

    const MockInputLanguage = defineComponent({
      inheritAttrs: false,
      setup(_props, { attrs, expose }) {
        expose({
          getValue: () => 'vi',
          setValue: vi.fn(),
          clear: clearSpy,
          isChanged: () => false,
          checkValidity: () => true,
          getValidationMessage: () => '',
          toFocus: focusSpy,
          getOpen: () => true,
          toggle: toggleSpy
        })

        return () => h('div', {
          'class': attrs.class,
          'data-label': String(attrs.label ?? '')
        })
      }
    })

    const app = createApp(defineComponent({
      setup() {
        const props = reactive<InputLanguagePropsInclude>({
          inputLanguageAttrs: {
            label: 'Language'
          }
        })
        const naming = new DesignName('d1.parent')
        const components = new DesignComponents<InputLanguageComponentInclude, InputLanguagePropsInclude>(
          { inputLanguage: MockInputLanguage },
          props
        )

        includeInstance = new InputLanguageInclude(
          props,
          naming,
          components,
          () => ({ list: ['en', 'vi'] })
        )

        return () => h('div', includeInstance.render())
      }
    }))

    app.mount(container)

    const rendered = container.querySelector('.d1-parent__inputLanguage')
    expect(rendered).not.toBeNull()
    expect(rendered?.getAttribute('data-label')).toBe('Language')
    expect(includeInstance.is).toBe(true)
    expect(includeInstance.binds.value.list).toEqual(['en', 'vi'])

    const exposed = includeInstance.expose
    expect(exposed.getValue()).toBe('vi')
    expect(exposed.isChanged()).toBe(false)
    expect(exposed.checkValidity()).toBe(true)
    expect(exposed.getOpen()).toBe(true)
    expect(exposed.getInputLanguageElement()).toBeDefined()

    exposed.clear()
    exposed.toFocus()
    exposed.toggle()
    expect(clearSpy).toHaveBeenCalledTimes(1)
    expect(focusSpy).toHaveBeenCalledTimes(1)
    expect(toggleSpy).toHaveBeenCalledTimes(1)

    app.unmount()
  })
})
