// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, nextTick, reactive } from 'vue'

import { GalleryThumbnailsDesign } from '../GalleryThumbnailsDesign'
import { defaultsGalleryThumbnails, type GalleryThumbnailsProps } from '../props'
import type { GalleryThumbnailsExpose } from '../types'
import { list, MockImage } from './mocks'

describe('GalleryThumbnails (integration)', () => {
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    app = undefined
    document.body.innerHTML = ''
    vi.useRealTimers()
  })

  /** Mounts the component with the parent loop of v-model:selected */
  const mount = () => {
    const host = document.body.appendChild(document.createElement('div'))
    const props = reactive<GalleryThumbnailsProps>({ ...defaultsGalleryThumbnails, list })
    const onChange = vi.fn()
    let expose!: GalleryThumbnailsExpose

    app = createApp(defineComponent({
      setup() {
        const design = new GalleryThumbnailsDesign('test.galleryThumbnails', props, {
          components: { image: MockImage },
          emits: (name: string, value: unknown) => {
            if (name === 'change') onChange(value)
            if (name === 'update:selected') props.selected = value as number
          }
        })
        expose = design.expose() as GalleryThumbnailsExpose
        return design.render()
      }
    }))
    app.mount(host)

    return {
      props,
      onChange,
      expose,
      strip: host.firstElementChild as HTMLDivElement,
      buttons: () => [...host.querySelectorAll('button')]
    }
  }

  it('selects by click and by arrow keys, moving the focus', async () => {
    vi.useFakeTimers()
    const { strip, buttons, onChange, expose } = mount()

    buttons()[1]!.click()
    await nextTick()
    expect(expose.getSelected()).toBe(2)
    expect(buttons()[1]!.getAttribute('aria-current')).toBe('true')

    strip.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    await nextTick()
    vi.runAllTimers()

    expect(expose.getSelected()).toBe(3)
    expect(document.activeElement).toBe(buttons()[2])
    expect(onChange.mock.calls).toEqual([[2], [3]])
  })

  it('follows the parent and the exposed method', async () => {
    const { props, expose, buttons } = mount()

    props.selected = 3
    await nextTick()
    expect(buttons()[2]!.tabIndex).toBe(0)

    expose.setSelected(1)
    await nextTick()
    expect(props.selected).toBe(1)
    expect(buttons()[0]!.getAttribute('aria-current')).toBe('true')
  })
})
