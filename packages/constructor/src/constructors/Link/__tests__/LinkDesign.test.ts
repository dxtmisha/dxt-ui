// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive, type Ref } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { LinkDesign } from '../LinkDesign'
import type { LinkPropsBasic } from '../props'
import type { LinkClasses, LinkComponents, LinkExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(unmount => unmount())
})

describe('LinkDesign', () => {
  it('should render an anchor element, bind ref to elementHtml, and expose event getters', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    let elementHtmlRef!: Ref<HTMLElement | undefined>
    let exposedResult!: LinkExpose

    const Component = defineComponent({
      setup() {
        const props: LinkPropsBasic = reactive({
          label: 'Home',
          value: 'home-value',
          detail: { id: 42 },
          href: '/home'
        })

        const classesToken = computed<ConstrClasses>(() => ({
          main: {
            'd1-link': true
          }
        }))

        const design = new LinkDesign<
          LinkComponents,
          LinkExpose,
          LinkClasses,
          LinkPropsBasic
        >('d1.link', props, {
          classes: classesToken
        })

        exposedResult = design.expose()
        elementHtmlRef = (exposedResult as LinkExpose & { elementHtml: Ref<HTMLElement | undefined> }).elementHtml

        return design.render()
      }
    })

    const app = createApp(Component)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    const rootElement = container.querySelector('.d1-link')
    expect(rootElement).not.toBeNull()
    expect(rootElement?.tagName.toLowerCase()).toBe('a')
    expect(rootElement?.getAttribute('href')).toBe('/home')
    expect(rootElement?.getAttribute('data-value')).toBe('home-value')
    expect(elementHtmlRef.value).toBe(rootElement)

    expect(exposedResult.getValue?.()).toBe('home-value')
    expect(exposedResult.getDetail?.()).toEqual({ id: 42 })
  })

  it('should merge external attrs with internal classes and bindings', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    const Component = defineComponent({
      inheritAttrs: false,
      setup() {
        const props: LinkPropsBasic = reactive({
          label: 'External',
          href: 'https://example.com'
        })
        const design = new LinkDesign('d1.link', props)
        return design.render()
      }
    })

    const app = createApp(Component, {
      'class': 'custom-class',
      'data-testid': 'link-test',
      'target': '_blank',
      'rel': 'noopener noreferrer'
    })
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    const anchor = container.querySelector('a')
    expect(anchor?.classList.contains('custom-class')).toBe(true)
    expect(anchor?.classList.contains('d1-a--static')).toBe(true)
    expect(anchor?.getAttribute('data-testid')).toBe('link-test')
    expect(anchor?.getAttribute('target')).toBe('_blank')
    expect(anchor?.getAttribute('rel')).toBe('noopener noreferrer')
  })

  it('should return main class in initClasses', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    let designClasses!: Partial<LinkClasses>

    const Component = defineComponent({
      setup() {
        const props: LinkPropsBasic = reactive({})
        const design = new LinkDesign<
          LinkComponents,
          LinkExpose,
          LinkClasses,
          LinkPropsBasic
        >('d1.link', props)

        designClasses = (design as unknown as { initClasses(): Partial<LinkClasses> }).initClasses()
        return design.render()
      }
    })

    const app = createApp(Component)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(designClasses.main).toEqual({
      'd1-link--icon': false,
      'd1-a--static': true
    })
  })
})
