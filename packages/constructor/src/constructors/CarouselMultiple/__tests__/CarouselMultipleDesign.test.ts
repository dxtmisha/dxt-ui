// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, ref, unref } from 'vue'

import { CarouselMultipleDesign } from '../CarouselMultipleDesign'
import type { CarouselMultipleExpose } from '../types'

describe('CarouselMultipleDesign', () => {
  let app: ReturnType<typeof createApp> | undefined
  let host: HTMLDivElement | undefined

  afterEach(() => {
    app?.unmount()
    host?.remove()
    app = undefined
    host = undefined
  })

  it('binds elementHtml ref and emits columns style variable', () => {
    host = document.createElement('div')
    document.body.appendChild(host)
    const exposed = ref<CarouselMultipleExpose>()

    const Root = defineComponent({
      setup() {
        const design = new CarouselMultipleDesign('test.carouselMultiple', {
          columns: 3,
          peek: 24,
          list: [{ value: 1 }, { value: 2 }, { value: 3 }, { value: 4 }]
        })
        exposed.value = design.expose() as CarouselMultipleExpose
        return design.render()
      }
    })

    app = createApp(Root)
    app.mount(host)

    const rootElement = unref(exposed.value?.elementHtml)
    expect(rootElement).toBeInstanceOf(HTMLDivElement)
    expect(rootElement?.style.getPropertyValue('--test-carouselMultiple-sys-columns')).toBe('3')
    expect(rootElement?.style.getPropertyValue('--test-carouselMultiple-sys-peek')).toBe('24px')
  })
})
