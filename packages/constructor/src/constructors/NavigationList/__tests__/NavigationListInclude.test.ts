// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, type App } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { NavigationListInclude } from '../NavigationListInclude'
import type { NavigationListExpose } from '../types'

const applications: App[] = []

afterEach(() => {
  applications.splice(0).forEach(application => application.unmount())
  document.body.replaceChildren()
  vi.restoreAllMocks()
})

const make = (props = {}) => new NavigationListInclude(props, new DesignName('d1.parent'))

describe('NavigationListInclude', () => {
  it('passes the attributes of the parent property and its own subclass', () => {
    const include = make({ navigationListAttrs: { 'data-test': 'value' } })

    expect(include.binds.value).toMatchObject({
      'data-test': 'value',
      'class': 'd1-parent__navigationList'
    })
  })

  it('renders nothing without the components of the parent', () => {
    const show = vi.fn(() => true)

    expect(make().render(undefined, undefined, show)).toEqual([])
    expect(show).not.toHaveBeenCalled()
  })

  it('returns safe default expose values before the child component mounts', () => {
    const include = make()
    const exposed = include.expose

    expect(exposed.isSelected()).toBe(false)
    expect(exposed.getSelectedList()).toBeUndefined()
    expect(exposed.getSelectedNames()).toBeUndefined()
    expect(exposed.getSelectedValues()).toBeUndefined()
  })

  it('merges extra, attrs, and exposes child NavigationList API methods after mount', async () => {
    const MockNavigationList = defineComponent({
      name: 'MockNavigationList',
      props: ['extraProp'],
      setup(mockProps, { attrs, expose }) {
        expose({
          isSelected: () => true,
          getSelectedList: () => [{ index: 'home', label: 'Home', type: 'item', value: 'home' }],
          getSelectedNames: () => ['Home'],
          getSelectedValues: () => ['home']
        })
        return () => h('div', { ...attrs, 'data-extra': String(mockProps.extraProp ?? '') })
      }
    })

    const props = reactive<{ navigationListAttrs?: Record<string, unknown> }>({
      navigationListAttrs: { 'data-test': 'initial' }
    })
    const extra = reactive<{ extraProp?: string }>({ extraProp: 'one' })

    const naming = new DesignName('d1.parent')
    const components = new DesignComponents({ navigationList: MockNavigationList }, props)
    const include = new NavigationListInclude(
      props as { navigationListAttrs: Record<string, unknown> },
      naming,
      components,
      () => extra as Record<string, unknown>,
      'nav-main'
    )
    const exposed: NavigationListExpose = include.expose

    const host = document.createElement('div')
    document.body.appendChild(host)
    const app = createApp(defineComponent({
      setup() {
        return () => h('section', include.render())
      }
    }))
    applications.push(app)
    app.mount(host)
    await nextTick()

    const rendered = host.querySelector('.d1-parent__navigationList') as HTMLElement
    expect(rendered).not.toBeNull()
    expect(rendered.getAttribute('data-test')).toBe('initial')
    expect(rendered.getAttribute('data-extra')).toBe('one')

    expect(exposed.isSelected()).toBe(true)
    expect(exposed.getSelectedList()).toEqual([{ index: 'home', label: 'Home', type: 'item', value: 'home' }])
    expect(exposed.getSelectedNames()).toEqual(['Home'])
    expect(exposed.getSelectedValues()).toEqual(['home'])

    props.navigationListAttrs = { 'data-test': 'updated' }
    extra.extraProp = 'two'
    await nextTick()

    expect(rendered.getAttribute('data-test')).toBe('updated')
    expect(rendered.getAttribute('data-extra')).toBe('two')
  })
})
