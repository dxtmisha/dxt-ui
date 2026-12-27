// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref, unref } from 'vue'

import { CarouselMultipleDesign } from '../CarouselMultipleDesign'
import type { CarouselMultipleProps } from '../props'
import type { CarouselMultipleExpose } from '../types'

const MockButton = defineComponent({
  name: 'MockButton',
  inheritAttrs: false,
  props: ['icon', 'disabled'],
  emits: ['click'],
  setup(props, { attrs, emit }) {
    return () => h('button', {
      ...attrs,
      type: 'button',
      disabled: props.disabled,
      onClick: (event: MouseEvent) => emit('click', event)
    })
  }
})

const MockCarouselItem = defineComponent({
  name: 'MockCarouselItem',
  inheritAttrs: false,
  props: ['slide', 'total', 'selected', 'value', 'image'],
  setup(props, { attrs, slots }) {
    return () => h(
      'div',
      { ...attrs, 'data-slide': props.slide, 'data-image': props.image ?? '' },
      slots.default
        ? slots.default({ selected: Boolean(props.selected), slide: props.slide })
        : `default-${String(props.value ?? props.slide)}`
    )
  }
})

const MockPagination = defineComponent({
  name: 'MockCarouselPagination',
  inheritAttrs: false,
  props: ['count', 'selected'],
  emits: ['update:selected'],
  setup(props, { attrs, emit }) {
    return () => h('div', {
      ...attrs,
      'data-pagination': 'true',
      'data-count': props.count,
      'data-selected': props.selected
    }, Array.from({ length: Number(props.count || 0) }, (_item, index) => h('button', {
      'type': 'button',
      'data-page': index + 1,
      'onClick': () => emit('update:selected', index + 1)
    }, String(index + 1))))
  }
})

describe('CarouselMultiple (integration)', () => {
  let app: ReturnType<typeof createApp> | undefined
  let host: HTMLDivElement | undefined

  afterEach(() => {
    app?.unmount()
    host?.remove()
    app = undefined
    host = undefined
  })

  function mountCarouselMultiple(
    props: CarouselMultipleProps,
    slots?: Record<string, (slotProps: Record<string, unknown>) => unknown>
  ) {
    host = document.createElement('div')
    document.body.appendChild(host)
    const exposed = ref<CarouselMultipleExpose>()

    const CarouselHost = defineComponent({
      setup() {
        const design = new CarouselMultipleDesign(
          'test.carouselMultiple',
          props,
          {
            components: {
              button: MockButton,
              carouselItem: MockCarouselItem,
              carouselPagination: MockPagination
            }
          }
        )
        exposed.value = design.expose() as CarouselMultipleExpose
        return design.render()
      }
    })

    const Root = defineComponent({
      setup() {
        return () => h(CarouselHost, null, slots as never)
      }
    })

    app = createApp(Root)
    app.mount(host)
    return { host, exposed }
  }

  it('toggles --peek class when item count crosses columns threshold and navigates by page', async () => {
    const props = reactive<CarouselMultipleProps>({
      columns: 4,
      peek: true,
      step: 'page',
      list: Array.from({ length: 4 }, (_item, index) => ({ value: index + 1 }))
    })
    const { host: rootHost, exposed } = mountCarouselMultiple(props)
    await nextTick()

    const rootElement = unref(exposed.value?.elementHtml)
    expect(rootElement?.classList.contains('test-carouselMultiple--peek')).toBe(false)

    props.list = Array.from({ length: 10 }, (_item, index) => ({ value: index + 1 }))
    await nextTick()

    expect(rootElement?.classList.contains('test-carouselMultiple--peek')).toBe(true)
    expect(rootHost.querySelector('[data-pagination]')?.getAttribute('data-count')).toBe('3')

    rootHost.querySelector<HTMLButtonElement>('.test-carouselMultiple__next')?.click()
    await nextTick()
    expect(exposed.value?.getSelected()).toBe(5)

    rootHost.querySelector<HTMLButtonElement>('[data-page="3"]')?.click()
    await nextTick()
    expect(exposed.value?.getSelected()).toBe(7)
  })

  it('supports overlap step, numeric auto-cap, and reactive columns clamping', async () => {
    const props = reactive<CarouselMultipleProps>({
      columns: 4,
      step: 'overlap',
      list: Array.from({ length: 10 }, (_item, index) => ({ value: index + 1 }))
    })
    const { exposed } = mountCarouselMultiple(props)
    await nextTick()

    expect(exposed.value?.getVisibleCount()).toBe(4)
    exposed.value?.next()
    await nextTick()
    expect(exposed.value?.getSelected()).toBe(4)

    exposed.value?.next()
    await nextTick()
    expect(exposed.value?.getSelected()).toBe(7)

    // Reactive columns increase clamps selected down to new maxIndex (10 - 6 + 1 = 5)
    props.columns = 6
    await nextTick()
    expect(exposed.value?.getSelected()).toBe(5)

    // Numeric step > visible auto-caps to visible (6)
    props.columns = 3
    props.step = 10
    exposed.value?.first()
    await nextTick()
    exposed.value?.next()
    await nextTick()
    expect(exposed.value?.getSelected()).toBe(4)
  })

  it('supports loop wrapping, gap/peek CSS vars, and expose methods', async () => {
    const props = reactive<CarouselMultipleProps>({
      columns: 3,
      gap: 20,
      peek: 36,
      loop: true,
      list: Array.from({ length: 6 }, (_item, index) => ({ value: index + 1 }))
    })
    const { exposed } = mountCarouselMultiple(props)
    await nextTick()

    const rootElement = unref(exposed.value?.elementHtml)
    expect(rootElement?.style.getPropertyValue('--test-carouselMultiple-sys-columns')).toBe('3')
    expect(rootElement?.style.getPropertyValue('--test-carouselMultiple-sys-gap')).toBe('20px')
    expect(rootElement?.style.getPropertyValue('--test-carouselMultiple-sys-peek')).toBe('36px')

    exposed.value?.previous()
    await nextTick()
    expect(exposed.value?.getSelected()).toBe(4)

    exposed.value?.next()
    await nextTick()
    expect(exposed.value?.getSelected()).toBe(1)

    exposed.value?.last()
    await nextTick()
    expect(exposed.value?.getSelected()).toBe(4)
  })

  it('renders named slot by item.index and falls back to item slot or default CarouselItem', async () => {
    const props = reactive<CarouselMultipleProps>({
      columns: 3,
      list: [
        { value: 'first', index: 'promo', image: '/promo.jpg' },
        { value: 'second', image: '/second.jpg' },
        { value: 'third', index: 'missing' },
        { value: 'fourth', index: 'constructor' }
      ]
    })
    const { host: rootHost } = mountCarouselMultiple(props, {
      promo: ({ item, index }) => h('span', { 'data-slot': 'promo' }, `promo:${(item as { value: string, image?: string }).value}:${(item as { image?: string }).image}:${String(index)}`)
    })
    await nextTick()

    const slides = rootHost.querySelectorAll('[data-slide]')
    expect(slides.length).toBe(4)
    expect(slides[0]?.textContent).toBe('promo:first:/promo.jpg:0')
    expect(slides[0]?.getAttribute('data-image')).toBe('')
    expect(slides[0]?.getAttribute('index')).toBeNull()
    expect(slides[1]?.textContent).toBe('default-second')
    expect(slides[1]?.getAttribute('data-image')).toBe('/second.jpg')
    expect(slides[2]?.textContent).toBe('default-third')
    expect(slides[3]?.textContent).toBe('default-fourth')
  })
})
