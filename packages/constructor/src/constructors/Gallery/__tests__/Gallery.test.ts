// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'

import { GalleryDesign } from '../GalleryDesign'
import { defaultsGallery, type GalleryProps } from '../props'
import type { GalleryExpose } from '../types'
import { components, list } from './mocks'

describe('Gallery (integration)', () => {
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    app = undefined
    document.body.innerHTML = ''
  })

  const flush = async () => {
    for (let step = 0; step < 4; step++) {
      await nextTick()
    }
  }

  /** Mounts the gallery with the parent loops of v-model:open and v-model:selected */
  const mount = async () => {
    const host = document.body.appendChild(document.createElement('div'))
    const props = reactive<GalleryProps>({ ...defaultsGallery, list })
    const events = vi.fn()
    let expose!: GalleryExpose

    const Root = defineComponent({
      setup(_props, { slots: _slots }) {
        const design = new GalleryDesign('test.gallery', props, {
          components,
          emits: (name: string, ...values: unknown[]) => {
            events(name, ...values)

            if (name === 'update:open') props.open = values[0] as boolean
            if (name === 'update:selected') props.selected = values[0] as number
          }
        })
        expose = design.expose() as GalleryExpose
        return design.render()
      }
    })

    app = createApp({
      render: () => h(Root, null, {
        control: ({ openAt }: { openAt: (index: number) => void }) => h('a', { onClick: () => openAt(2) }, 'Show')
      })
    })
    app.mount(host)
    await flush()

    const find = <Element extends HTMLElement>(selector: string) => host.querySelector<Element>(selector)!
    const click = async (selector: string) => {
      find(selector).click()
      await flush()
    }
    const press = async (selector: string, key: string) => {
      find(selector).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
      await flush()
    }

    return {
      props,
      events,
      expose,
      find,
      click,
      press,
      counter: () => host.querySelector('.test-gallery__counter')?.textContent,
      dialog: () => host.querySelector('[role="dialog"]'),
      zoomed: () => host.querySelectorAll('.test-imageZoom--zoomed').length
    }
  }

  it('shows the download button only for an image with a file', async () => {
    const { click, find, props, expose } = await mount()
    props.list = [{ image: 'first.png', download: '/first.png' }, { image: 'second.png' }]

    await click('a')
    expect(find('.test-gallery__download')).toBeNull()

    expose.setSelected(1)
    await flush()
    expect(find('.test-gallery__download')).not.toBeNull()
  })

  it('shows a file as an icon with a download button and without zoom', async () => {
    const { click, find, props, press, expose, events } = await mount()
    props.list = [{ image: 'first.png' }, { image: '/report.pdf?version=2' }]

    await click('a')
    expect(find('.test-gallery__file i')).not.toBeNull()
    expect(find('.test-gallery__file').getAttribute('aria-label')).toBe('report.pdf')
    expect(find('.test-gallery__download')).not.toBeNull()

    await press('.test-gallery__body', '+')
    expose.zoomIn()
    expect(events).not.toHaveBeenCalledWith('zoom', expect.anything())
  })

  it('opens from the control slot at the requested image and closes by the button', async () => {
    const { click, dialog, counter, props } = await mount()

    await click('a')
    expect(dialog()).not.toBeNull()
    expect(counter()).toBe('2 / 4')
    expect(props.open).toBe(true)

    await click('.test-gallery__close')
    expect(dialog()).toBeNull()
    expect(props.open).toBe(false)
  })

  it('can be opened again after closing with Escape', async () => {
    const { click, press, dialog, expose } = await mount()

    await click('a')
    await press('.test-gallery__body', 'Escape')
    expect(dialog()).toBeNull()
    expect(expose.getOpen()).toBe(false)

    await click('a')
    expect(dialog()).not.toBeNull()
  })

  it('switches images by keyboard, thumbnails, and carousel arrows', async () => {
    const { expose, press, click, counter, events } = await mount()

    expose.toOpen()
    await flush()

    await press('.test-gallery__body', 'ArrowRight')
    expect(counter()).toBe('2 / 4')

    await click('.test-galleryThumbnails__item[data-index="4"]')
    expect(counter()).toBe('4 / 4')

    await click('.test-carousel__previous')
    expect(counter()).toBe('3 / 4')

    expect(events.mock.calls.filter(([name]) => name === 'change').map(([, index]) => index)).toEqual([2, 4, 3])
  })

  it('zooms the selected image from the toolbar and resets on the next image', async () => {
    const { expose, click, press, zoomed, find } = await mount()

    expose.toOpen()
    await flush()

    await click('.test-gallery__zoomIn')
    expect(zoomed()).toBe(1)
    expect(find('.test-gallery__zoomOut').hasAttribute('aria-disabled')).toBe(false)

    await press('.test-gallery__body', 'ArrowRight')
    expect(zoomed()).toBe(0)
    expect(find('.test-gallery__zoomOut').getAttribute('aria-disabled')).toBe('true')
  })

  it('moves a zoomed image with the arrows instead of switching', async () => {
    const { expose, press, counter } = await mount()

    expose.toOpen()
    await flush()

    await press('.test-imageZoom__viewport', '+')
    await press('.test-imageZoom__viewport', 'ArrowRight')

    expect(counter()).toBe('1 / 4')
  })

  it('exposes navigation and zoom actions', async () => {
    const { expose, events } = await mount()

    expose.toOpen(3)
    expose.next()
    expose.previous()
    expose.previous()
    expose.setSelected(1)
    expose.zoomIn()
    expose.zoomOut()
    expose.zoomIn()
    expose.resetZoom()
    await flush()

    expect(expose.getSelected()).toBe(1)
    expect(events.mock.calls.filter(([name]) => name === 'zoom').map(([, zoom]) => zoom)).toEqual([1.5, 1, 1.5, 1])

    expose.toClose()
    await flush()
    expect(expose.getOpen()).toBe(false)
  })
})
