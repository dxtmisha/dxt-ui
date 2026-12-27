// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import { GalleryOpen } from '../GalleryOpen'
import type { GallerySelected } from '../GallerySelected'
import type { GalleryZoom } from '../GalleryZoom'
import type { GalleryProps } from '../props'
import type { GalleryEmits } from '../types'

describe('GalleryOpen', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).forEach(scope => scope.stop())
  })

  const createOpen = (custom: GalleryProps = {}) => {
    const props = reactive<GalleryProps>({ ...custom })
    const set = vi.fn()
    const reset = vi.fn()
    const emits = vi.fn()
    const scope = effectScope()
    let open!: GalleryOpen

    scopes.push(scope)
    scope.run(() => {
      open = new GalleryOpen(
        props,
        () => ({ set } as unknown as GallerySelected),
        () => ({ reset } as unknown as GalleryZoom),
        emits as unknown as ConstrEmit<GalleryEmits>
      )
    })

    return { open, props, set, reset, emits }
  }

  it.each([
    ['open', { open: true }],
    ['modelOpen', { modelOpen: true }]
  ])('takes the initial state from %s', (_name, props) => {
    expect(createOpen(props).open.item.value).toBe(true)
  })

  it('opens at the requested image and closes', () => {
    const { open, set } = createOpen()

    open.open(3)
    expect(set).toHaveBeenCalledExactlyOnceWith(3)
    expect(open.item.value).toBe(true)

    open.close()
    expect(open.item.value).toBe(false)

    open.open()
    expect(set).toHaveBeenCalledTimes(1)
  })

  it('accepts closing by the window and resets the zoom', () => {
    const { open, reset, emits } = createOpen({ open: true })

    open.onWindow({ open: false } as never)

    expect(open.item.value).toBe(false)
    expect(reset).toHaveBeenCalledTimes(1)
    expect(emits).toHaveBeenCalledExactlyOnceWith('window', { open: false })
  })

  it('follows the parent', async () => {
    const { open, props } = createOpen()

    open.onMounted()
    props.open = true
    await nextTick()
    expect(open.item.value).toBe(true)

    props.open = false
    await nextTick()
    expect(open.item.value).toBe(false)
  })

  const createWindow = () => {
    const element = document.body.appendChild(document.createElement('div'))
    element.innerHTML = '<div tabindex="-1" id="window-body"><div data-gallery-body>'
      + '<button id="zoom">Zoom</button><button id="close" data-gallery-close>Close</button></div></div>'

    return element
  }
  const nextFrames = async () => {
    for (let frame = 0; frame < 3; frame++) {
      await new Promise(resolve => requestAnimationFrame(resolve))
    }
  }

  it('focuses the close button when the window left the focus outside the viewer', async () => {
    const { open } = createOpen()
    const element = createWindow()

    open.onWindow({ open: true, element } as never)
    element.querySelector<HTMLElement>('#window-body')?.focus()
    await nextFrames()

    expect(document.activeElement?.id).toBe('close')
    element.remove()
  })

  it('keeps the focus the window has already placed inside the viewer', async () => {
    const { open } = createOpen()
    const element = createWindow()

    open.onWindow({ open: true, element } as never)
    element.querySelector<HTMLElement>('#zoom')?.focus()
    await nextFrames()

    expect(document.activeElement?.id).toBe('zoom')
    element.remove()
  })

  it('does not move the focus when the window closes right after opening', async () => {
    const { open } = createOpen()
    const element = createWindow()

    open.onWindow({ open: true, element } as never)
    open.onWindow({ open: false, element } as never)
    await nextFrames()

    expect(document.activeElement).toBe(document.body)
    element.remove()
  })
})
