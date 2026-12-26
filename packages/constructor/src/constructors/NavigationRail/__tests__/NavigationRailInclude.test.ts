// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, type App } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { NavigationRailInclude } from '../NavigationRailInclude'
import type { NavigationRailPropsInclude } from '../basicTypes'

const applications: App[] = []

afterEach(() => {
  applications.splice(0).forEach(application => application.unmount())
  document.body.replaceChildren()
  vi.restoreAllMocks()
})

const make = (
  props: NavigationRailPropsInclude = {},
  components?: DesignComponents<{ navigationRail?: object }, NavigationRailPropsInclude>,
  extra?: Record<string, unknown>
) => new NavigationRailInclude(props, new DesignName('d1.parent'), components, extra)

describe('NavigationRailInclude', () => {
  it('passes the attributes of the parent property and its own subclass', () => {
    const include = make({ navigationRailAttrs: { 'data-test': 'value' } })

    expect(include.is).toBe(true)
    expect(include.binds.value).toMatchObject({
      'data-test': 'value',
      'class': 'd1-parent__navigationRail'
    })
  })

  it('merges extra attributes, handles falsy values, and updates reactively', async () => {
    const props = reactive<NavigationRailPropsInclude>({
      navigationRailAttrs: {
        tabindex: 0,
        disabled: false,
        keyLabel: ''
      }
    })
    const MockRail = defineComponent({
      name: 'MockRail',
      props: ['tabindex', 'disabled', 'keyLabel', 'divider'],
      setup(mockProps, { attrs }) {
        return () => h('div', {
          ...attrs,
          'data-tabindex': String(mockProps.tabindex),
          'data-disabled': String(mockProps.disabled),
          'data-key-label': String(mockProps.keyLabel),
          'data-divider': String(mockProps.divider)
        })
      }
    })
    const components = new DesignComponents({ navigationRail: MockRail }, props)

    const application = createApp(defineComponent({
      setup() {
        const include = make(props, components, { divider: true })
        return () => h('div', include.render())
      }
    }))
    const host = document.createElement('div')
    document.body.appendChild(host)
    applications.push(application)
    application.mount(host)

    const rendered = host.querySelector('.d1-parent__navigationRail')
    expect(rendered?.getAttribute('data-tabindex')).toBe('0')
    expect(rendered?.getAttribute('data-disabled')).toBe('false')
    expect(rendered?.getAttribute('data-key-label')).toBe('')
    expect(rendered?.getAttribute('data-divider')).toBe('true')

    props.navigationRailAttrs = { tabindex: -1, disabled: true, keyLabel: 'name' }
    await nextTick()

    expect(rendered?.getAttribute('data-tabindex')).toBe('-1')
    expect(rendered?.getAttribute('data-disabled')).toBe('true')
    expect(rendered?.getAttribute('data-key-label')).toBe('name')
  })

  it('renders nothing without the components of the parent', () => {
    const show = vi.fn(() => true)

    expect(make().render(undefined, undefined, show)).toEqual([])
    expect(show).not.toHaveBeenCalled()
  })
})
