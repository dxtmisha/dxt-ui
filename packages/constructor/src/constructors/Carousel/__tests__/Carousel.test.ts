// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'

import { CarouselDesign } from '../CarouselDesign'
import type { CarouselProps } from '../props'
import type { CarouselExpose } from '../types'

const MockButton = defineComponent({
  name: 'MockButton',
  inheritAttrs: false,
  props: ['icon', 'disabled', 'iconDir', 'hasLabelMinWidth', 'title'],
  emits: ['click'],
  setup(props, { attrs, emit }) {
    return () => h('button', {
      ...attrs,
      'type': 'button',
      'disabled': props.disabled,
      'data-icon': props.icon,
      'onClick': (event: MouseEvent) => emit('click', event)
    })
  }
})

const MockCarouselItem = defineComponent({
  name: 'MockCarouselItem',
  inheritAttrs: false,
  props: ['slide', 'total', 'selected', 'value', 'snap', 'hideUnselected', 'image', 'imageAttrs'],
  setup(props, { attrs, slots }) {
    return () => h('div', {
      ...attrs,
      'data-slide': props.slide,
      'data-selected': String(Boolean(props.selected)),
      'data-image': props.image ?? ''
    }, slots.default
      ? slots.default({
          selected: Boolean(props.selected),
          slide: props.slide
        })
      : `default-${String(props.value ?? props.slide)}`)
  }
})

const MockPagination = defineComponent({
  name: 'MockCarouselPagination',
  inheritAttrs: false,
  props: ['count', 'selected', 'vertical'],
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

describe('Carousel (integration)', () => {
  let app: ReturnType<typeof createApp> | undefined
  let host: HTMLDivElement | undefined

  afterEach(() => {
    app?.unmount()
    host?.remove()
    app = undefined
    host = undefined
    vi.restoreAllMocks()
  })

  const mountCarousel = (initialProps: Partial<CarouselProps> = {}, slots: Record<string, unknown> = {}) => {
    host = document.createElement('div')
    document.body.appendChild(host)
    const props = reactive<CarouselProps>({
      list: [{ value: 'one' }, { value: 'two' }, { value: 'three' }],
      ...initialProps
    })
    const exposedRef = ref<CarouselExpose>()
    const onChange = vi.fn()
    const onUpdateSelected = vi.fn()

    const Root = defineComponent({
      setup() {
        const design = new CarouselDesign(
          'test.carousel',
          props,
          {
            components: {
              button: MockButton,
              carouselItem: MockCarouselItem,
              carouselPagination: MockPagination
            },
            emits: (eventName: string, ...args: unknown[]) => {
              if (eventName === 'change') onChange(...args)
              if (eventName === 'update:selected') onUpdateSelected(...args)
            }
          }
        )
        exposedRef.value = design.expose() as CarouselExpose
        return design.render()
      }
    })

    app = createApp({
      render: () => h(Root, null, slots as Record<string, () => unknown>)
    })
    app.mount(host)

    return { host, props, exposedRef, onChange, onUpdateSelected }
  }

  it('renders list items, controls, and pagination and advances on arrow and pagination clicks', async () => {
    const { host: root, onChange, onUpdateSelected } = mountCarousel()
    await nextTick()

    expect(root.querySelectorAll('[data-slide]')).toHaveLength(3)
    expect(root.querySelector('[data-pagination]')?.getAttribute('data-count')).toBe('3')
    expect(root.querySelector('[data-pagination]')?.getAttribute('data-selected')).toBe('1')

    const nextButton = root.querySelector<HTMLButtonElement>('.test-carousel__next')
    const previousButton = root.querySelector<HTMLButtonElement>('.test-carousel__previous')
    expect(previousButton?.disabled).toBe(true)
    expect(nextButton?.disabled).toBe(false)

    nextButton?.click()
    await nextTick()

    expect(root.querySelector('[data-pagination]')?.getAttribute('data-selected')).toBe('2')
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onUpdateSelected).toHaveBeenCalledWith(2)

    const page3 = root.querySelector<HTMLButtonElement>('[data-page="3"]')
    page3?.click()
    await nextTick()

    expect(root.querySelector('[data-pagination]')?.getAttribute('data-selected')).toBe('3')
  })

  it('renders slotted default slides and respects expose navigation methods', async () => {
    const { host: root, exposedRef } = mountCarousel(
      { list: undefined, loop: true },
      {
        default: () => [
          h('div', { class: 'custom-slide' }, 'Slide A'),
          h('div', { class: 'custom-slide' }, 'Slide B')
        ]
      }
    )
    await nextTick()

    expect(root.querySelectorAll('.custom-slide')).toHaveLength(2)
    expect(exposedRef.value?.getCount()).toBe(2)

    exposedRef.value?.next()
    await nextTick()
    expect(exposedRef.value?.getSelected()).toBe(2)

    exposedRef.value?.next()
    await nextTick()
    expect(exposedRef.value?.getSelected()).toBe(1)
  })

  it('supports named item.index slots and #item fallback without duplicating image prop on CarouselItem', async () => {
    const { host: root } = mountCarousel(
      {
        list: [
          { value: 'hero', index: 'hero', image: '/hero.jpg', imageAttrs: { alt: 'Hero' } },
          { value: 'promo', image: '/promo.jpg' },
          { value: 'forbidden', index: '__proto__', image: '/proto.jpg' }
        ]
      },
      {
        hero: ({ item, index }: { item: { value: string, image?: string }, index: number }) => h(
          'span',
          { 'data-named': 'hero' },
          `hero:${item.value}:${item.image}:${String(index)}`
        ),
        item: ({ item, index }: { item: { value: string, image?: string }, index: number }) => h(
          'span',
          { 'data-fallback': 'item' },
          `item:${item.value}:${item.image}:${String(index)}`
        )
      }
    )
    await nextTick()

    const slides = root.querySelectorAll('[data-slide]')
    expect(slides).toHaveLength(3)
    expect(slides[0]?.textContent).toBe('hero:hero:/hero.jpg:0')
    expect(slides[0]?.getAttribute('data-image')).toBe('')
    expect(slides[0]?.getAttribute('index')).toBeNull()
    expect(slides[1]?.textContent).toBe('item:promo:/promo.jpg:1')
    expect(slides[1]?.getAttribute('data-image')).toBe('')
    expect(slides[2]?.textContent).toBe('item:forbidden:/proto.jpg:2')
    expect(slides[2]?.getAttribute('data-image')).toBe('')
  })
})
