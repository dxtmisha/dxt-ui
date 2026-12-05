// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { type Component, computed, createApp, defineComponent, h, nextTick, reactive } from 'vue'
import type { ConstrClasses, ConstrEmit } from '@dxtmisha/functional'

import type { CarouselPaginationItemType } from '../basicTypes'
import { CarouselPaginationItemDesign } from '../CarouselPaginationItemDesign'
import {
  defaultsCarouselPaginationItem,
  type CarouselPaginationItemProps
} from '../props'
import type {
  CarouselPaginationItemClasses,
  CarouselPaginationItemComponents,
  CarouselPaginationItemEmits,
  CarouselPaginationItemExpose,
  CarouselPaginationItemSlots
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

describe('CarouselPaginationItem (integrated component)', () => {
  const mountItem = (
    initialProps: Partial<CarouselPaginationItemProps> = {},
    options: {
      attrs?: Record<string, unknown>
      slots?: CarouselPaginationItemSlots
    } = {}
  ) => {
    const emits = vi.fn()
    const state = reactive<CarouselPaginationItemProps>({
      ...defaultsCarouselPaginationItem,
      value: 1,
      selected: false,
      ...initialProps
    })

    let exposed!: CarouselPaginationItemExpose & { elementHtml?: { value?: HTMLElement } }

    const Host = defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({
          main: {
            'd1-carouselPaginationItem': true,
            [`d1-carouselPaginationItem--type--${state.type}`]: Boolean(state.type),
            'd1-carouselPaginationItem--vertical': Boolean(state.vertical),
            'd1-carouselPaginationItem--selected': Boolean(state.selected),
            [`d1-carouselPaginationItem--scale--${state.scale}`]: Boolean(state.scale)
          }
        }))
        const design = new CarouselPaginationItemDesign<
          CarouselPaginationItemComponents,
          CarouselPaginationItemExpose,
          CarouselPaginationItemClasses,
          CarouselPaginationItemProps
        >(
          'd1.carouselPaginationItem',
          state,
          {
            emits: emits as unknown as ConstrEmit<CarouselPaginationItemEmits>,
            classes
          }
        )
        exposed = design.expose() as CarouselPaginationItemExpose & { elementHtml?: { value?: HTMLElement } }
        return design.render()
      }
    })

    const container = document.createElement('div')
    const app = createApp({
      render: () => h(Host as Component, options.attrs, options.slots ? { ...options.slots } : undefined)
    })
    app.mount(container)
    cleanups.push(() => app.unmount())

    return { container, state, emits, exposed }
  }

  it('should render button with ARIA, reactive selected/scale classes, expose API, and click emits', async () => {
    const { container, state, emits, exposed } = mountItem(
      { value: 2, selected: false, scale: 'xs' },
      { attrs: { 'class': 'd1-carouselPagination__item', 'data-testid': 'bullet' } }
    )

    const button = container.querySelector<HTMLButtonElement>('[data-testid="bullet"]')!
    expect(button.tagName).toBe('BUTTON')
    expect(button.type).toBe('button')
    expect(button.classList.contains('d1-carouselPaginationItem')).toBe(true)
    expect(button.classList.contains('d1-carouselPagination__item')).toBe(true)
    expect(button.classList.contains('d1-carouselPaginationItem--scale--xs')).toBe(true)
    expect(button.style.transform).toBe('')
    expect(button.getAttribute('role')).toBe('tab')
    expect(button.getAttribute('data-value')).toBe('2')
    expect(button.getAttribute('aria-selected')).toBe('false')
    expect(button.getAttribute('aria-label')).toBe('Slide 2')
    expect(button.getAttribute('tabindex')).toBe('-1')
    expect(exposed.elementHtml?.value).toBe(button)
    expect(exposed.isSelected()).toBe(false)
    expect(exposed.getValue?.()).toBe(2)

    button.click()
    expect(emits).toHaveBeenCalledWith('click', expect.any(MouseEvent), {
      type: 'click',
      value: 2,
      detail: undefined
    })
    expect(emits).toHaveBeenCalledWith('clickLite', {
      type: 'click',
      value: 2,
      detail: undefined
    })

    state.selected = true
    state.scale = 'md'
    await nextTick()

    expect(button.classList.contains('d1-carouselPaginationItem--selected')).toBe(true)
    expect(button.classList.contains('d1-carouselPaginationItem--scale--md')).toBe(true)
    expect(button.classList.contains('d1-carouselPaginationItem--scale--xs')).toBe(false)
    expect(button.getAttribute('aria-selected')).toBe('true')
    expect(button.getAttribute('tabindex')).toBe('0')
    expect(exposed.isSelected()).toBe(true)
  })

  it('should support default slot projection, custom ariaLabel, readonly, and disabled states', async () => {
    const { container, state, emits } = mountItem(
      { value: 3, selected: true, readonly: true },
      {
        slots: {
          default: ({ value, selected }) => [
            h('em', `${value}:${selected}`)
          ]
        }
      }
    )

    const item = container.querySelector<HTMLButtonElement>('.d1-carouselPaginationItem')!
    expect(item.tagName).toBe('BUTTON')
    expect(item.type).toBe('button')
    expect(item.disabled).toBe(false)
    expect(item.getAttribute('tabindex')).toBe('-1')
    expect(item.textContent).toBe('3:true')

    item.click()
    expect(emits).not.toHaveBeenCalled()

    state.readonly = false
    state.disabled = true
    state.ariaLabel = 'Custom target'
    await nextTick()
    expect(item.disabled).toBe(true)
    expect(item.getAttribute('aria-disabled')).toBe('true')
    expect(item.getAttribute('aria-label')).toBe('Custom target')

    item.click()
    expect(emits).not.toHaveBeenCalled()
  })

  it.each(['bullet', 'dot', 'line'] as const)('should support type="%s" and reactive vertical orientation without breaking ARIA or clicks', async (type) => {
    expectTypeOf<CarouselPaginationItemType>().toEqualTypeOf<'bullet' | 'dot' | 'line'>()
    expect(defaultsCarouselPaginationItem.type).toBe('dot')

    const { container, state, emits } = mountItem(
      { value: 4, type, selected: true, vertical: false },
      { attrs: { 'data-testid': 'typed-item' } }
    )

    const button = container.querySelector<HTMLButtonElement>('[data-testid="typed-item"]')!
    expect(button.classList.contains(`d1-carouselPaginationItem--type--${type}`)).toBe(true)
    expect(button.classList.contains('d1-carouselPaginationItem--vertical')).toBe(false)
    expect(button.getAttribute('role')).toBe('tab')
    expect(button.getAttribute('aria-selected')).toBe('true')

    state.vertical = true
    await nextTick()
    expect(button.classList.contains('d1-carouselPaginationItem--vertical')).toBe(true)

    button.click()
    expect(emits).toHaveBeenCalledWith('clickLite', {
      type: 'click',
      value: 4,
      detail: undefined
    })
  })
})
