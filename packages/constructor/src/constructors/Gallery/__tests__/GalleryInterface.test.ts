// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, ref, type EffectScope } from 'vue'
import { GalleryInterface } from '../GalleryInterface'

import type { GalleryProps } from '../props'

describe('GalleryInterface', () => {
  let scope: EffectScope

  beforeEach(() => {
    vi.useFakeTimers()
    scope = effectScope()
  })

  afterEach(() => {
    scope.stop()
    vi.useRealTimers()
  })

  function make(props: GalleryProps = {}) {
    const open = ref(true)
    const state = new GalleryInterface(props, () => open.value)

    scope.run(() => state.onMounted())

    return { open, state, binds: () => state.getBinds() as Record<string, any> }
  }

  it('hides after the default time without actions', () => {
    const { state, binds } = make()

    vi.advanceTimersByTime(2999)
    expect(state.hidden.value).toBe(false)
    vi.advanceTimersByTime(1)
    expect(state.hidden.value).toBe(true)
    expect(binds()['data-gallery-hidden']).toBe('')
  })

  it.each([0, '0'])('never hides with hideDelay %s', (hideDelay) => {
    const { state } = make({ hideDelay })

    vi.advanceTimersByTime(60000)
    expect(state.hidden.value).toBe(false)
  })

  it('comes back after a movement and waits again', () => {
    const { state, binds } = make({ hideDelay: 100 })

    vi.advanceTimersByTime(100)
    binds().onPointermove({ buttons: 0, pointerType: 'mouse', target: document.body })
    expect(state.hidden.value).toBe(false)
    vi.advanceTimersByTime(100)
    expect(state.hidden.value).toBe(true)
  })

  it('stays while the pointer is held down', () => {
    const { state, binds } = make({ hideDelay: 100 })

    binds().onPointerdown()
    vi.advanceTimersByTime(1000)
    expect(state.hidden.value).toBe(false)
    binds().onPointerup()
    vi.advanceTimersByTime(100)
    expect(state.hidden.value).toBe(true)
  })

  it('stays while the user moves over the buttons with Tab', () => {
    const { state, binds } = make({ hideDelay: 100 })
    const body = document.createElement('div')

    body.innerHTML = '<div data-gallery-interface="top"><button></button></div>'
    document.body.append(body)
    binds().onVnodeMounted({ el: body })
    body.querySelector('button')?.focus()

    vi.advanceTimersByTime(100)
    expect(state.hidden.value).toBe(true)

    binds().onKeydownCapture({ key: 'Tab' })
    vi.advanceTimersByTime(1000)
    expect(state.hidden.value).toBe(false)
    body.remove()
  })

  it('stays hidden by the button until a click or Tab', () => {
    const { state, binds } = make()

    state.hide()
    binds().onPointermove({ buttons: 0, pointerType: 'mouse', target: document.body })
    binds().onKeydownCapture({ key: 'ArrowRight' })
    expect(state.hidden.value).toBe(true)
    binds().onKeydownCapture({ key: 'Tab' })
    expect(state.hidden.value).toBe(false)
    state.hide()
    binds().onPointerdown()
    expect(state.hidden.value).toBe(false)
  })

  it('is shown again after the viewer is closed', async () => {
    const { open, state } = make()

    state.hide()
    open.value = false
    await nextTick()
    expect(state.hidden.value).toBe(false)
  })

  it('follows the keys and the wheel before a child can stop them', () => {
    const binds = make().binds()

    expect(binds.onKeydownCapture).toBeTypeOf('function')
    expect(binds.onWheelPassiveCapture).toBeTypeOf('function')
    expect(binds.onKeydown).toBeUndefined()
  })
})
