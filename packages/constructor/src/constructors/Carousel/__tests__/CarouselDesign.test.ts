// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, ref, unref } from 'vue'

import { CarouselDesign } from '../CarouselDesign'
import type { CarouselExpose } from '../types'

describe('CarouselDesign', () => {
  let app: ReturnType<typeof createApp> | undefined
  let host: HTMLDivElement | undefined

  afterEach(() => {
    app?.unmount()
    host?.remove()
    app = undefined
    host = undefined
  })

  it('binds elementHtml ref and exposes full imperative API', () => {
    host = document.createElement('div')
    document.body.appendChild(host)
    const exposed = ref<CarouselExpose>()

    const Root = defineComponent({
      setup() {
        const design = new CarouselDesign('test.carousel', {
          list: [{ value: 1 }, { value: 2 }]
        })
        exposed.value = design.expose() as CarouselExpose
        return design.render()
      }
    })

    app = createApp(Root)
    app.mount(host)

    expect(host.querySelector('.test-carousel__track')).toBeInstanceOf(HTMLDivElement)
    expect(unref(exposed.value?.elementHtml)).toBeInstanceOf(HTMLDivElement)
    expect(typeof exposed.value?.getSelected).toBe('function')
    expect(typeof exposed.value?.getCount).toBe('function')
    expect(typeof exposed.value?.getVisibleCount).toBe('function')
    expect(typeof exposed.value?.set).toBe('function')
    expect(typeof exposed.value?.next).toBe('function')
    expect(typeof exposed.value?.previous).toBe('function')
    expect(typeof exposed.value?.first).toBe('function')
    expect(typeof exposed.value?.last).toBe('function')
    expect(typeof exposed.value?.play).toBe('function')
    expect(typeof exposed.value?.pause).toBe('function')
    expect(typeof exposed.value?.toggleAutoplay).toBe('function')
    expect(typeof exposed.value?.isPlaying).toBe('function')
    expect(typeof exposed.value?.isStart).toBe('function')
    expect(typeof exposed.value?.isEnd).toBe('function')
    expect(typeof exposed.value?.update).toBe('function')
  })
})
