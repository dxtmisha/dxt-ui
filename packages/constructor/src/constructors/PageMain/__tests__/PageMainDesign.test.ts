// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, reactive } from 'vue'
import type { ConstrClasses, ConstrStyles } from '@dxtmisha/functional'

import { PageMain } from '../PageMain'
import { PageMainDesign } from '../PageMainDesign'
import type { PageMainPropsBasic } from '../props'
import type { PageMainClasses, PageMainComponents, PageMainExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

describe('PageMainDesign (isolated class)', () => {
  it('should render root main element, bind ref to elementHtml, and project default slot children', () => {
    const props = reactive<PageMainPropsBasic>({ area: 'page' })
    let exposed: { elementHtml: { value?: HTMLElement } } | undefined

    const Inner = defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({
          main: { 'd1-pageMain': true }
        }))
        const styles = computed<ConstrStyles>(() => ({
          paddingInline: '24px'
        }))

        const design = new PageMainDesign<
          PageMainComponents,
          PageMainExpose,
          PageMainClasses,
          PageMainPropsBasic
        >(
          'd1.pageMain',
          props,
          { classes, styles }
        )

        exposed = design.expose() as { elementHtml: { value?: HTMLElement } }
        return design.render()
      }
    })

    const Wrapper = defineComponent({
      setup() {
        return () => h(Inner, { id: 'main-box', class: 'extra', style: { marginTop: '8px' } }, {
          default: () => [
            h('p', { class: 'slot-child' }, 'PageMain Slot Content')
          ]
        })
      }
    })

    const host = document.createElement('div')
    const app = createApp(Wrapper)
    app.mount(host)
    cleanups.push(() => app.unmount())

    const element = host.querySelector('#main-box') as HTMLElement | null

    expect(element).not.toBeNull()
    expect(element?.tagName).toBe('MAIN')
    expect(element?.classList.contains('d1-pageMain')).toBe(true)
    expect(element?.classList.contains('extra')).toBe(true)
    expect(element?.style.paddingInline).toBe('24px')
    expect(element?.style.marginTop).toBe('8px')
    expect(element?.querySelector('.slot-child')?.textContent).toBe('PageMain Slot Content')
    expect(exposed?.elementHtml.value).toBe(element)
  })

  it('should render an empty main element when no default slot is provided', () => {
    const Wrapper = defineComponent({
      setup() {
        const design = new PageMainDesign<
          PageMainComponents,
          PageMainExpose,
          PageMainClasses,
          PageMainPropsBasic
        >(
          'd1.pageMain',
          reactive<PageMainPropsBasic>({})
        )

        return design.render()
      }
    })

    const host = document.createElement('div')
    const app = createApp(Wrapper)
    app.mount(host)
    cleanups.push(() => app.unmount())

    expect(host.innerHTML).toBe('<main class=""></main>')
  })

  it('should support custom ItemConstructor dependency injection with expected arguments', () => {
    const constructorSpy = vi.fn()

    class CustomPageMain extends PageMain {
      constructor(...args: ConstructorParameters<typeof PageMain>) {
        super(...args)
        constructorSpy(...args)
      }
    }

    const props = reactive<PageMainPropsBasic>({ area: 'injected' })

    const Wrapper = defineComponent({
      setup() {
        const design = new PageMainDesign<
          PageMainComponents,
          PageMainExpose,
          PageMainClasses,
          PageMainPropsBasic
        >(
          'd1.pageMain',
          props,
          {},
          CustomPageMain
        )

        return design.render()
      }
    })

    const host = document.createElement('div')
    const app = createApp(Wrapper)
    app.mount(host)
    cleanups.push(() => app.unmount())

    expect(constructorSpy).toHaveBeenCalledTimes(1)
    const [passedProps, passedElement, passedNaming] = constructorSpy.mock.calls[0]
    expect(passedProps).toBe(props)
    expect(passedElement.value?.tagName).toBe('MAIN')
    expect(passedNaming.getName()).toBe('d1-pageMain')
  })
})
