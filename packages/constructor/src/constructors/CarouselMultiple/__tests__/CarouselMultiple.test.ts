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
  props: ['slide', 'total', 'selected', 'value'],
  setup(props, { attrs }) {
    return () => h('div', { ...attrs, 'data-slide': props.slide })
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

  it('toggles --peek class when item count crosses columns threshold and navigates by page', async () => {
    host = document.createElement('div')
    document.body.appendChild(host)

    const props = reactive<CarouselMultipleProps>({
      columns: 4,
      peek: true,
      step: 'page',
      list: Array.from({ length: 4 }, (_item, index) => ({ value: index + 1 }))
    })
    const exposed = ref<CarouselMultipleExpose>()

    const Root = defineComponent({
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

    app = createApp(Root)
    app.mount(host)
    await nextTick()

    const rootElement = unref(exposed.value?.elementHtml)
    expect(rootElement?.classList.contains('test-carouselMultiple--peek')).toBe(false)

    props.list = Array.from({ length: 10 }, (_item, index) => ({ value: index + 1 }))
    await nextTick()

    expect(rootElement?.classList.contains('test-carouselMultiple--peek')).toBe(true)
    expect(host.querySelector('[data-pagination]')?.getAttribute('data-count')).toBe('3')

    host.querySelector<HTMLButtonElement>('.test-carouselMultiple__next')?.click()
    await nextTick()
    expect(exposed.value?.getSelected()).toBe(5)

    host.querySelector<HTMLButtonElement>('[data-page="3"]')?.click()
    await nextTick()
    expect(exposed.value?.getSelected()).toBe(7)
  })
})
