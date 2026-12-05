// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { type Component, computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { type ConstrClasses, ServerStorage } from '@dxtmisha/functional'

import { TextInclude } from '../../../classes/TextInclude'
import { CarouselPaginationItemDesign } from '../CarouselPaginationItemDesign'
import {
  defaultsCarouselPaginationItem,
  type CarouselPaginationItemProps
} from '../props'
import type {
  CarouselPaginationItemClasses,
  CarouselPaginationItemComponents,
  CarouselPaginationItemExpose,
  CarouselPaginationItemSlots
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

function createSsrApp(
  props: Partial<CarouselPaginationItemProps>,
  slots?: CarouselPaginationItemSlots
) {
  const SsrCarouselPaginationItem = defineComponent({
    setup() {
      const mergedProps: CarouselPaginationItemProps = {
        ...defaultsCarouselPaginationItem,
        ...props
      }
      const classes = computed<ConstrClasses>(() => ({
        main: {
          'd1-carouselPaginationItem': true,
          [`d1-carouselPaginationItem--type--${mergedProps.type}`]: Boolean(mergedProps.type),
          'd1-carouselPaginationItem--vertical': Boolean(mergedProps.vertical),
          'd1-carouselPaginationItem--selected': Boolean(mergedProps.selected),
          [`d1-carouselPaginationItem--scale--${mergedProps.scale}`]: Boolean(mergedProps.scale)
        }
      }))
      const design = new CarouselPaginationItemDesign<
        CarouselPaginationItemComponents,
        CarouselPaginationItemExpose,
        CarouselPaginationItemClasses,
        CarouselPaginationItemProps
      >(
        'd1.carouselPaginationItem',
        mergedProps,
        { classes }
      )
      return design.render()
    }
  })

  return createSSRApp({
    render: () => h(SsrCarouselPaginationItem as Component, null, slots ? { ...slots } : undefined)
  })
}

describe('CarouselPaginationItem (SSR)', () => {
  it('should render semantic button with ARIA, type, vertical, scale modifier classes, and default slot in Node SSR', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderToString(createSsrApp(
      {
        value: 3,
        type: 'bullet',
        vertical: true,
        selected: true,
        scale: 'xs'
      },
      {
        default: ({ value }) => [h('span', `Slide #${value}`)]
      }
    ))

    expect(html).toContain('<button')
    expect(html).toContain('type="button"')
    expect(html).toContain('role="tab"')
    expect(html).toContain('data-value="3"')
    expect(html).toContain('aria-selected="true"')
    expect(html).toContain('aria-label="Slide 3"')
    expect(html).toContain('tabindex="0"')
    expect(html).toContain('d1-carouselPaginationItem--type--bullet')
    expect(html).toContain('d1-carouselPaginationItem--vertical')
    expect(html).toContain('d1-carouselPaginationItem--scale--xs')
    expect(html).not.toContain('transform:scale')
    expect(html).toContain('d1-carouselPaginationItem--selected')
    expect(html).toContain('Slide #3')
  })

  it('should isolate TextInclude localization across separate SSR request contexts', async () => {
    const requestA: Record<string, unknown> = {}
    const requestB: Record<string, unknown> = {}

    ServerStorage.reset()
    ServerStorage.init(() => requestA)
    TextInclude.initText({ slide: 'Слайд [index]' })
    const htmlA = await renderToString(createSsrApp({ value: 2 }))

    ServerStorage.reset()
    ServerStorage.init(() => requestB)
    const htmlB = await renderToString(createSsrApp({ value: 2 }))

    expect(htmlA).toContain('aria-label="Слайд 2"')
    expect(htmlB).toContain('aria-label="Slide 2"')
  })
})
