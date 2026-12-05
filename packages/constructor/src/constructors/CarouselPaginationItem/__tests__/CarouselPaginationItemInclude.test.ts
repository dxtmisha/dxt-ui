// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { CarouselPaginationItemInclude } from '../CarouselPaginationItemInclude'
import type { CarouselPaginationItemData, CarouselPaginationItemPropsInclude } from '../basicTypes'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

const MockCarouselPaginationItem = defineComponent({
  name: 'MockCarouselPaginationItem',
  props: {
    value: [Number, String],
    selected: Boolean,
    scale: String,
    type: String,
    vertical: Boolean,
    readonly: Boolean,
    disabled: Boolean,
    textSlide: [String, Number],
    ariaLabel: String
  },
  emits: ['click', 'clickLite'],
  setup(props, { attrs, emit, slots }) {
    return () => h(
      'button',
      {
        'class': [
          attrs.class,
          props.type ? `d1-carouselPaginationItem--type--${props.type}` : undefined,
          props.vertical ? 'd1-carouselPaginationItem--vertical' : undefined,
          props.scale ? `d1-carouselPaginationItem--scale--${props.scale}` : undefined
        ],
        'style': attrs.style,
        'data-value': props.value,
        'data-selected': String(Boolean(props.selected)),
        'data-type': props.type ?? 'dot',
        'data-vertical': String(Boolean(props.vertical)),
        'data-scale': props.scale ?? 'md',
        'data-readonly': String(Boolean(props.readonly)),
        'data-disabled': String(Boolean(props.disabled)),
        'data-text-slide': props.textSlide ?? '',
        'onClick': (event: MouseEvent) => {
          if (!props.readonly && !props.disabled) {
            const payload = {
              type: 'click',
              value: props.value,
              detail: undefined
            }
            emit('click', event, payload)
            emit('clickLite', payload)
          }
        }
      },
      slots.default?.({
        value: props.value,
        selected: Boolean(props.selected)
      })
    )
  }
})

describe('CarouselPaginationItemInclude (isolated class)', () => {
  it('should return empty arrays when components are missing or list is empty', () => {
    const naming = new DesignName('d1.carouselPagination')
    const withoutComponents = new CarouselPaginationItemInclude({}, naming)

    expect(withoutComponents.renderItem({ value: 1, selected: true, scale: 'md' })).toEqual([])
    expect(withoutComponents.renderList([{ value: 1, selected: true, scale: 'md' }])).toEqual([])

    const components = new DesignComponents({ carouselPaginationItem: MockCarouselPaginationItem })
    const withComponents = new CarouselPaginationItemInclude({}, naming, components)

    expect(withComponents.renderList([])).toEqual([])
  })

  it('should render list of CarouselPaginationItem components with merged itemAttrs, extra binds, scale variants, slots, and click handler', async () => {
    const onItemClick = vi.fn()
    const isReadonly = reactive({ value: false })
    const state = reactive<CarouselPaginationItemPropsInclude>({
      itemAttrs: {
        class: 'custom-bullet',
        textSlide: 'Слайд [index]'
      }
    })
    const items = reactive<CarouselPaginationItemData[]>([
      { value: 1, selected: false, scale: 'xs' },
      { value: 2, selected: true, scale: 'md' },
      { value: 3, selected: false, scale: 'sm' }
    ])

    const naming = new DesignName('d1.carouselPagination')
    const components = new DesignComponents({ carouselPaginationItem: MockCarouselPaginationItem })

    const Host = defineComponent({
      setup() {
        const include = new CarouselPaginationItemInclude(
          state,
          naming,
          components,
          () => ({
            type: 'bullet',
            vertical: true,
            readonly: isReadonly.value || undefined,
            onClick: onItemClick
          })
        )
        return () => h(
          'div',
          include.renderList(items, {
            default: ({ value }) => [h('span', { class: 'slot-label' }, `S${value}`)]
          })
        )
      }
    })

    const container = document.createElement('div')
    const app = createApp(Host)
    app.mount(container)
    cleanups.push(() => app.unmount())

    const buttons = container.querySelectorAll<HTMLButtonElement>('.d1-carouselPagination__item')
    expect(buttons).toHaveLength(3)
    expect(buttons[0]?.classList.contains('custom-bullet')).toBe(true)
    expect(buttons[0]?.getAttribute('data-selected')).toBe('false')
    expect(buttons[0]?.classList.contains('d1-carouselPaginationItem--type--bullet')).toBe(true)
    expect(buttons[0]?.classList.contains('d1-carouselPaginationItem--vertical')).toBe(true)
    expect(buttons[0]?.classList.contains('d1-carouselPaginationItem--scale--xs')).toBe(true)
    expect(buttons[0]?.getAttribute('data-scale')).toBe('xs')
    expect(buttons[0]?.getAttribute('data-text-slide')).toBe('Слайд [index]')
    expect(buttons[0]?.querySelector('.slot-label')?.textContent).toBe('S1')

    expect(buttons[1]?.classList.contains('d1-carouselPaginationItem--scale--md')).toBe(true)
    expect(buttons[1]?.getAttribute('data-selected')).toBe('true')

    expect(buttons[2]?.classList.contains('d1-carouselPaginationItem--scale--sm')).toBe(true)

    buttons[2]?.click()
    expect(onItemClick).toHaveBeenCalledTimes(1)
    expect(onItemClick).toHaveBeenCalledWith(expect.any(MouseEvent), {
      type: 'click',
      value: 3,
      detail: undefined
    })

    isReadonly.value = true
    items[1]!.selected = false
    items[2]!.selected = true
    await nextTick()

    expect(buttons[1]?.getAttribute('data-selected')).toBe('false')
    expect(buttons[2]?.getAttribute('data-selected')).toBe('true')
    expect(buttons[2]?.getAttribute('data-readonly')).toBe('true')
  })

  it('should render single item via renderItem with numeric 0 value, attrs override, and non-destructive undefined merge', () => {
    const naming = new DesignName('d1.carouselPagination')
    const components = new DesignComponents({ carouselPaginationItem: MockCarouselPaginationItem })
    const readonlyItems = [
      { value: 0, selected: true, scale: 'md' as const }
    ] as const
    const snapshot = [...readonlyItems]

    const Host = defineComponent({
      setup() {
        const include = new CarouselPaginationItemInclude(
          {
            itemAttrs: {
              textSlide: 'Base [index]'
            }
          },
          naming,
          components
        )
        return () => h(
          'div',
          include.renderItem(
            readonlyItems[0],
            undefined,
            {
              class: 'override-item',
              textSlide: undefined
            }
          )
        )
      }
    })

    const container = document.createElement('div')
    const app = createApp(Host)
    app.mount(container)
    cleanups.push(() => app.unmount())

    const button = container.querySelector<HTMLButtonElement>('.d1-carouselPagination__item')!
    expect(button.classList.contains('override-item')).toBe(true)
    expect(button.getAttribute('data-value')).toBe('0')
    expect(button.getAttribute('data-selected')).toBe('true')
    expect(button.getAttribute('data-text-slide')).toBe('Base [index]')
    expect(readonlyItems).toEqual(snapshot)
  })
})
