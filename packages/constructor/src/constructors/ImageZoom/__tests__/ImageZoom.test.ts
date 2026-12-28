// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'

import { ImageZoomDesign } from '../ImageZoomDesign'
import { defaultsImageZoom, type ImageZoomProps } from '../props'
import type { ImageZoomExpose } from '../types'

const MockButton = defineComponent({
  props: ['icon', 'disabled', 'hasLabelMinWidth'],
  setup: props => () => h('button', { 'type': 'button', 'data-icon': props.icon })
})

const MockImage = defineComponent({
  inheritAttrs: false,
  props: ['value', 'alt', 'tagImg', 'size', 'static'],
  setup: props => () => h('img', { src: (props.value as { value?: string })?.value ?? props.value as string })
})

describe('ImageZoom (integration)', () => {
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    app = undefined
    document.body.innerHTML = ''
  })

  /** Mounts the component with the parent loop of v-model:zoom */
  const mount = (initial: ImageZoomProps = {}) => {
    const host = document.body.appendChild(document.createElement('div'))
    const props = reactive<ImageZoomProps>({ ...defaultsImageZoom, image: { value: 'first.jpg' }, ...initial })
    const onZoom = vi.fn()
    let expose!: ImageZoomExpose

    const Root = defineComponent({
      setup() {
        const design = new ImageZoomDesign('test.imageZoom', props, {
          components: { button: MockButton, image: MockImage },
          emits: (name: string, value: unknown) => {
            if (name === 'zoom') onZoom(value)
            if (name === 'update:zoom') {
              props.zoom = value as number
              // A parent template recreates inline objects on every render
              props.image = { ...(props.image as { value: string }) }
            }
          }
        })
        expose = design.expose() as ImageZoomExpose
        return design.render()
      }
    })

    app = createApp(Root)
    app.mount(host)

    const find = <Element extends HTMLElement>(selector: string) => host.querySelector<Element>(selector)!

    return {
      host,
      props,
      onZoom,
      expose,
      root: host.firstElementChild as HTMLDivElement,
      viewport: find('.test-imageZoom__viewport'),
      zoomIn: find('.test-imageZoom__zoomIn'),
      zoomOut: find('.test-imageZoom__zoomOut'),
      reset: find('.test-imageZoom__zoomReset')
    }
  }

  it('hides the buttons while there is nothing to zoom', async () => {
    const { host, props } = mount({ image: undefined })

    expect(host.querySelector('.test-imageZoom__controls')).toBeNull()

    props.image = { value: 'first.jpg' }
    await nextTick()

    expect(host.querySelector('.test-imageZoom__controls')).not.toBeNull()
  })

  it('zooms with the buttons and keeps the zoom through the v-model loop', async () => {
    const { root, zoomIn, zoomOut, onZoom, expose } = mount()

    expect(zoomOut.getAttribute('aria-disabled')).toBe('true')

    zoomIn.click()
    await nextTick()
    await nextTick()
    zoomIn.click()
    await nextTick()

    expect(expose.getZoom()).toBe(2)
    expect(onZoom).toHaveBeenCalledTimes(2)
    expect(root.classList.contains('test-imageZoom--zoomed')).toBe(true)
    expect(root.getAttribute('style')).toContain('2')
    expect(zoomOut.hasAttribute('aria-disabled')).toBe(false)
  })

  it('zooms from the keyboard and returns with 0', async () => {
    const { viewport, expose } = mount()

    viewport.dispatchEvent(new KeyboardEvent('keydown', { key: '+', bubbles: true }))
    await nextTick()
    expect(expose.isZoomed()).toBe(true)

    viewport.dispatchEvent(new KeyboardEvent('keydown', { key: '0', bubbles: true }))
    await nextTick()
    expect(expose.isZoomed()).toBe(false)
  })

  it('resets when the parent shows another image', async () => {
    const { props, expose } = mount()

    expose.setZoom(3)
    await nextTick()
    props.image = { value: 'second.jpg' }
    await nextTick()
    await nextTick()

    expect(expose.getZoom()).toBe(1)
  })

  it('follows the limits of the exposed actions', async () => {
    const { expose, zoomIn } = mount({ maxZoom: 2 })

    expose.zoomIn()
    expose.zoomIn()
    expose.zoomIn()
    await nextTick()
    expect(expose.getZoom()).toBe(2)
    expect(zoomIn.getAttribute('aria-disabled')).toBe('true')

    expose.zoomOut()
    expose.reset()
    expect(expose.getZoom()).toBe(1)
  })
})
