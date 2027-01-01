// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, ref } from 'vue'
import type { ConstrClasses, ConstrStyles } from '@dxtmisha/functional'

import { getAreaValue } from '../../../functions/getAreaValue'
import { PageMainDesign } from '../PageMainDesign'
import { defaultsPageMain, type PageMainProps } from '../props'
import type { PageMainClasses, PageMainComponents, PageMainExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

const TestPageMain = defineComponent({
  name: 'TestPageMain',
  props: {
    area: {
      type: String,
      default: defaultsPageMain.area
    },
    tag: {
      type: String,
      default: defaultsPageMain.tag
    }
  },
  setup(props, { expose }) {
    const classesToken = computed<ConstrClasses>(() => ({
      main: {
        'd1-pageMain': true
      }
    }))
    const stylesToken = computed<ConstrStyles>(() => ({
      '--d1-pageMain-paddingX': '24px',
      '--d1-pageMain-paddingY': '16px'
    }))

    const design = new PageMainDesign<
      PageMainComponents,
      PageMainExpose,
      PageMainClasses,
      PageMainProps
    >(
      'd1.pageMain',
      props,
      {
        classes: classesToken,
        styles: stylesToken
      }
    )

    expose(design.expose())

    return design.render()
  }
})

describe('PageMain (integration)', () => {
  it('should render root main element with token classes, styles, default slot, and default page area context', () => {
    const exposedInstance = ref<{ elementHtml?: HTMLElement } | null>(null)

    const ChildConsumer = defineComponent({
      setup() {
        return () => h('span', { class: 'area-readout' }, getAreaValue() ?? 'none')
      }
    })

    const Host = defineComponent({
      setup() {
        return () => h(
          TestPageMain,
          {
            ref: (instance) => {
              exposedInstance.value = instance as { elementHtml?: HTMLElement } | null
            }
          },
          {
            default: () => [
              h('p', { class: 'content' }, 'Hello PageMain'),
              h(ChildConsumer)
            ]
          }
        )
      }
    })

    const root = document.createElement('div')
    const app = createApp(Host)
    app.mount(root)
    cleanups.push(() => app.unmount())

    const pageMainElement = root.querySelector('.d1-pageMain') as HTMLElement | null

    expect(pageMainElement).not.toBeNull()
    expect(pageMainElement?.tagName).toBe('MAIN')
    expect(pageMainElement?.style.getPropertyValue('--d1-pageMain-paddingX')).toBe('24px')
    expect(pageMainElement?.style.getPropertyValue('--d1-pageMain-paddingY')).toBe('16px')
    expect(root.querySelector('.content')?.textContent).toBe('Hello PageMain')
    expect(root.querySelector('.area-readout')?.textContent).toBe('page')
    expect(exposedInstance.value?.elementHtml).toBe(pageMainElement)
  })

  it('should reactively update root tag and injected area value', async () => {
    const areaProp = ref<string | undefined>('page')
    const tagProp = ref<string>('main')

    const AreaReader = defineComponent({
      setup() {
        return () => h('span', { class: 'area-value' }, getAreaValue() ?? 'none')
      }
    })

    const Host = defineComponent({
      setup() {
        return () => h(
          TestPageMain,
          {
            area: areaProp.value,
            tag: tagProp.value
          },
          {
            default: () => h(AreaReader)
          }
        )
      }
    })

    const root = document.createElement('div')
    const app = createApp(Host)
    app.mount(root)
    cleanups.push(() => app.unmount())

    expect(root.querySelector('.d1-pageMain')?.tagName).toBe('MAIN')
    expect(root.querySelector('.area-value')?.textContent).toBe('page')

    tagProp.value = 'section'
    areaProp.value = 'content'
    await nextTick()

    expect(root.querySelector('.d1-pageMain')?.tagName).toBe('SECTION')
    expect(root.querySelector('.area-value')?.textContent).toBe('content')
  })

  it('should merge external attrs, classes, styles, and event listeners on the root element', () => {
    const onClick = vi.fn()

    const Host = defineComponent({
      setup() {
        return () => h(
          TestPageMain,
          {
            'id': 'app-main',
            'data-testid': 'main-layout',
            'aria-label': 'Main content',
            'class': 'custom-class',
            'style': { minHeight: '100dvh' },
            onClick
          },
          {
            default: () => h('span', 'Body')
          }
        )
      }
    })

    const root = document.createElement('div')
    const app = createApp(Host)
    app.mount(root)
    cleanups.push(() => app.unmount())

    const pageMainElement = root.querySelector('#app-main') as HTMLElement

    expect(pageMainElement).not.toBeNull()
    expect(pageMainElement.tagName).toBe('MAIN')
    expect(pageMainElement.getAttribute('data-testid')).toBe('main-layout')
    expect(pageMainElement.getAttribute('aria-label')).toBe('Main content')
    expect(pageMainElement.classList.contains('d1-pageMain')).toBe(true)
    expect(pageMainElement.classList.contains('custom-class')).toBe(true)
    expect(pageMainElement.style.minHeight).toBe('100dvh')
    expect(pageMainElement.style.getPropertyValue('--d1-pageMain-paddingX')).toBe('24px')

    pageMainElement.click()
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('should render empty main element safely when no default slot is provided', () => {
    const Host = defineComponent({
      setup() {
        return () => h(TestPageMain)
      }
    })

    const root = document.createElement('div')
    const app = createApp(Host)
    app.mount(root)
    cleanups.push(() => app.unmount())

    const pageMainElement = root.querySelector('.d1-pageMain')
    expect(pageMainElement).not.toBeNull()
    expect(pageMainElement?.tagName).toBe('MAIN')
    expect(pageMainElement?.innerHTML).toBe('')
  })
})
