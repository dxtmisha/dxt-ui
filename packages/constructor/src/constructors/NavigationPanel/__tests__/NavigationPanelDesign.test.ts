// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, type App } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { NavigationPanelDesign } from '../NavigationPanelDesign'
import { defaultsNavigationPanel, type NavigationPanelProps } from '../props'
import type { NavigationPanelExpose } from '../types'
import { components } from './mocks'

let app: App | undefined

describe('NavigationPanelDesign', () => {
  afterEach(() => {
    app?.unmount()
    app = undefined
    document.body.replaceChildren()
  })

  it('binds the root element, exposes the actions and names the subclasses', () => {
    let exposed: NavigationPanelExpose | undefined
    let classes: Record<string, unknown> | undefined

    class Inspectable extends NavigationPanelDesign<never, NavigationPanelExpose, never, NavigationPanelProps> {
      read() {
        return this.initClasses() as Record<string, unknown>
      }
    }

    app = createApp(defineComponent({
      setup() {
        const design = new Inspectable(
          'd1.navigationPanel',
          { ...defaultsNavigationPanel, listTop: [{ value: 'a', label: 'A' }] },
          {
            classes: computed<ConstrClasses>(() => ({ main: { 'd1-navigationPanel': true } })),
            components: components as never
          }
        )

        exposed = design.expose()
        classes = design.read()

        return design.render()
      }
    }))
    app.mount(document.body.appendChild(document.createElement('div')))

    expect(exposed?.elementHtml?.value?.tagName).toBe('NAV')
    expect(exposed?.toggle).toBeTypeOf('function')
    expect(classes).toMatchObject({
      menu: 'd1-navigationPanel__menu',
      menuBody: 'd1-navigationPanel__menuBody',
      motionAxis: 'd1-navigationPanel__motionAxis'
    })
  })
})
