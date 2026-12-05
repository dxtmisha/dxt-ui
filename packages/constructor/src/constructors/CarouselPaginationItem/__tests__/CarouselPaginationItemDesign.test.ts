// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h } from 'vue'
import type { ConstrClasses, ConstrStyles } from '@dxtmisha/functional'

import { CarouselPaginationItem } from '../CarouselPaginationItem'
import { CarouselPaginationItemDesign } from '../CarouselPaginationItemDesign'
import type { CarouselPaginationItemProps } from '../props'
import type {
  CarouselPaginationItemClasses,
  CarouselPaginationItemComponents,
  CarouselPaginationItemExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

describe('CarouselPaginationItemDesign (isolated design class)', () => {
  it('should accept custom ItemConstructor via DI, merge classes/styles/attrs, bind root ref, and expose item API', () => {
    const constructorSpy = vi.fn()

    class CustomCarouselPaginationItem extends CarouselPaginationItem {
      constructor(...args: ConstructorParameters<typeof CarouselPaginationItem>) {
        super(...args)
        constructorSpy()
      }
    }

    let exposed!: CarouselPaginationItemExpose & { elementHtml?: { value?: HTMLElement } }

    const Host = defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({
          main: {
            'd1-carouselPaginationItem': true,
            'd1-carouselPaginationItem--selected': true
          }
        }))
        const styles = computed<ConstrStyles>(() => ({
          opacity: '0.9'
        }))
        const design = new CarouselPaginationItemDesign<
          CarouselPaginationItemComponents,
          CarouselPaginationItemExpose,
          CarouselPaginationItemClasses,
          CarouselPaginationItemProps
        >(
          'd1.carouselPaginationItem',
          {
            value: 5,
            selected: true,
            detail: { key: 'slide-5' }
          },
          {
            classes,
            styles
          },
          CustomCarouselPaginationItem
        )
        exposed = design.expose() as CarouselPaginationItemExpose & { elementHtml?: { value?: HTMLElement } }
        return design.render()
      }
    })

    const container = document.createElement('div')
    const app = createApp({
      render: () => h(
        Host,
        { 'class': 'extra-class', 'style': { margin: '2px' }, 'data-testid': 'design-item' },
        { default: ({ value, selected }: { value?: unknown, selected: boolean }) => [h('strong', `${value}-${selected}`)] }
      )
    })
    app.mount(container)
    cleanups.push(() => app.unmount())

    const button = container.querySelector<HTMLButtonElement>('[data-testid="design-item"]')!
    expect(constructorSpy).toHaveBeenCalledTimes(1)
    expect(button.tagName).toBe('BUTTON')
    expect(button.type).toBe('button')
    expect(button.classList.contains('d1-carouselPaginationItem')).toBe(true)
    expect(button.classList.contains('d1-carouselPaginationItem--selected')).toBe(true)
    expect(button.classList.contains('extra-class')).toBe(true)
    expect(button.style.opacity).toBe('0.9')
    expect(button.style.margin).toBe('2px')
    expect(button.textContent).toBe('5-true')
    expect(exposed.elementHtml?.value).toBe(button)
    expect(exposed.isSelected()).toBe(true)
    expect(exposed.getValue?.()).toBe(5)
    expect(exposed.getDetail?.()).toEqual({ key: 'slide-5' })
  })

  it('should render cleanly with minimal options and no slots', () => {
    const Host = defineComponent({
      setup() {
        const design = new CarouselPaginationItemDesign<
          CarouselPaginationItemComponents,
          CarouselPaginationItemExpose,
          CarouselPaginationItemClasses,
          CarouselPaginationItemProps
        >(
          'd1.carouselPaginationItem',
          { value: 0 }
        )
        return design.render()
      }
    })

    const container = document.createElement('div')
    const app = createApp(Host)
    app.mount(container)
    cleanups.push(() => app.unmount())

    const button = container.querySelector<HTMLButtonElement>('button')!
    expect(button).toBeTruthy()
    expect(button.getAttribute('data-value')).toBe('0')
    expect(button.getAttribute('role')).toBe('tab')
    expect(button.textContent).toBe('')
  })
})
