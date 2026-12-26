// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h, reactive } from 'vue'
import { createApp } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { CarouselItemInclude } from '../CarouselItemInclude'
import type { CarouselItemListItem, CarouselItemPropsInclude } from '../basicTypes'

describe('CarouselItemInclude', () => {
  const createComponents = (renderSpy: (payload: Record<string, unknown>) => void) => {
    const MockItem = defineComponent({
      name: 'MockCarouselItem',
      inheritAttrs: false,
      props: ['slide', 'total', 'selected', 'image', 'value'],
      setup(props, { attrs, slots }) {
        return () => {
          renderSpy({ ...props, ...attrs })
          return h('div', { 'data-slide': props.slide, 'class': attrs.class }, slots.default?.({
            selected: Boolean(props.selected),
            slide: props.slide
          }))
        }
      }
    })

    return new DesignComponents({ carouselItem: MockItem })
  }

  it('returns empty arrays when components registry is missing or list is empty', () => {
    const include = new CarouselItemInclude(
      reactive<CarouselItemPropsInclude>({}),
      new DesignName('test.carousel')
    )

    expect(include.renderItem({ value: 'a' }, 0, 1, true)).toEqual([])
    expect(include.renderList([], 1)).toEqual([])
  })

  it('renders a single item merging shared attrs, item props, and fallback slide/total/selected', () => {
    const renderSpy = vi.fn()
    const props = reactive<CarouselItemPropsInclude>({
      carouselItemAttrs: { snap: 'center', class: 'shared-class' }
    })
    const include = new CarouselItemInclude(
      props,
      new DesignName('test.carousel'),
      createComponents(renderSpy)
    )

    const nodes = include.renderItem(
      { key: 'custom', value: 'slide-1', image: '/pic.jpg' },
      0,
      3,
      true,
      undefined,
      { hideUnselected: true }
    )

    expect(nodes).toHaveLength(1)
    expect(nodes[0]?.key).toBe('.carouselItem-custom')

    const container = document.createElement('div')
    const app = createApp({ render: () => h('div', nodes) })
    app.mount(container)

    expect(renderSpy).toHaveBeenCalledTimes(1)
    const call = renderSpy.mock.calls[0]?.[0] as Record<string, unknown>
    expect(call.slide).toBe(1)
    expect(call.total).toBe(3)
    expect(call.selected).toBe(true)
    expect(call.image).toBe('/pic.jpg')
    expect(call.value).toBe('slide-1')
    expect(call.class).toContain('test-carousel__item')
    expect(call.class).toContain('shared-class')

    app.unmount()
  })

  it('renders list items preserving explicit item slide/total/selected overrides', () => {
    const renderSpy = vi.fn()
    const include = new CarouselItemInclude(
      reactive<CarouselItemPropsInclude>({}),
      new DesignName('test.carousel'),
      createComponents(renderSpy)
    )

    const list: CarouselItemListItem[] = [
      { value: 'one' },
      { value: 'two', slide: 'B', total: 10, selected: false }
    ]

    const nodes = include.renderList(list, 2)
    expect(nodes).toHaveLength(2)

    const container = document.createElement('div')
    const app = createApp({ render: () => h('div', nodes) })
    app.mount(container)

    expect(renderSpy).toHaveBeenCalledTimes(2)
    const first = renderSpy.mock.calls[0]?.[0] as Record<string, unknown>
    const second = renderSpy.mock.calls[1]?.[0] as Record<string, unknown>

    expect(first.slide).toBe(1)
    expect(first.total).toBe(2)
    expect(first.selected).toBe(false)

    expect(second.slide).toBe('B')
    expect(second.total).toBe(10)
    expect(second.selected).toBe(false)

    app.unmount()
  })
})
