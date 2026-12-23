// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ref, nextTick } from 'vue'
import { WindowEsc } from '../WindowEsc'

describe('WindowEsc', () => {
  let openRef: any

  beforeEach(() => {
    openRef = ref(false)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should start listening when open state changes to true and active is true', async () => {
    const esc = new WindowEsc(openRef, undefined, true)
    esc.onMounted()

    // Watch triggers on value change
    openRef.value = true
    await nextTick()

    // Keydown event on body
    const escapeEvent = new KeyboardEvent('keydown', { key: 'Escape' })
    document.body.dispatchEvent(escapeEvent)

    // Since on callback is not set, it sets open to false
    expect(openRef.value).toBe(false)
  })

  it('should call custom callback when Escape is pressed if callback is provided', async () => {
    const customCallback = vi.fn()
    const esc = new WindowEsc(openRef, customCallback, true)
    esc.onMounted()

    openRef.value = true
    await nextTick()

    const escapeEvent = new KeyboardEvent('keydown', { key: 'Escape' })
    document.body.dispatchEvent(escapeEvent)

    expect(customCallback).toHaveBeenCalled()
    // open state should remain true since custom callback took over
    expect(openRef.value).toBe(true)
  })

  it('should stop listening when open state changes to false', async () => {
    const customCallback = vi.fn()
    const esc = new WindowEsc(openRef, customCallback, true)
    esc.onMounted()

    // Open first
    openRef.value = true
    await nextTick()

    // Close
    openRef.value = false
    await nextTick()

    // Escape event shouldn't trigger callback since it is stopped
    const escapeEvent = new KeyboardEvent('keydown', { key: 'Escape' })
    document.body.dispatchEvent(escapeEvent)

    expect(customCallback).not.toHaveBeenCalled()
  })

  it('should not listen or toggle state if active option resolves to false', async () => {
    const customCallback = vi.fn()
    const esc = new WindowEsc(openRef, customCallback, () => false)
    esc.onMounted()

    openRef.value = true
    await nextTick()

    const escapeEvent = new KeyboardEvent('keydown', { key: 'Escape' })
    document.body.dispatchEvent(escapeEvent)

    expect(customCallback).not.toHaveBeenCalled()
  })

  it('should ignore Escape during IME composition and close only the top-most nested window', async () => {
    const outerOpen = ref(false)
    const innerOpen = ref(false)
    const outerCallback = vi.fn(() => {
      outerOpen.value = false
    })
    const innerCallback = vi.fn(() => {
      innerOpen.value = false
    })

    const outerEsc = new WindowEsc(outerOpen, outerCallback, true)
    const innerEsc = new WindowEsc(innerOpen, innerCallback, true)
    outerEsc.onMounted()
    innerEsc.onMounted()

    outerOpen.value = true
    await nextTick()
    innerOpen.value = true
    await nextTick()

    // IME composition active -> neither should close
    const composingEscape = new KeyboardEvent('keydown', { key: 'Escape', isComposing: true })
    document.body.dispatchEvent(composingEscape)
    expect(innerCallback).not.toHaveBeenCalled()
    expect(outerCallback).not.toHaveBeenCalled()

    // First real Escape closes only inner window
    const escape1 = new KeyboardEvent('keydown', { key: 'Escape' })
    document.body.dispatchEvent(escape1)
    await nextTick()
    expect(innerCallback).toHaveBeenCalledTimes(1)
    expect(outerCallback).not.toHaveBeenCalled()

    // Second Escape closes outer window
    const escape2 = new KeyboardEvent('keydown', { key: 'Escape' })
    document.body.dispatchEvent(escape2)
    await nextTick()
    expect(outerCallback).toHaveBeenCalledTimes(1)

    outerEsc.onUnmounted()
    innerEsc.onUnmounted()
  })

  it('should keep listener active and preserve LIFO stack when closing callback does not close the window', async () => {
    const outerOpen = ref(false)
    const innerOpen = ref(false)
    let allowInnerClose = false

    const outerCallback = vi.fn(() => {
      outerOpen.value = false
    })
    const innerCallback = vi.fn(() => {
      if (allowInnerClose) {
        innerOpen.value = false
      }
    })

    const outerEsc = new WindowEsc(outerOpen, outerCallback, true)
    const innerEsc = new WindowEsc(innerOpen, innerCallback, true)
    outerEsc.onMounted()
    innerEsc.onMounted()

    outerOpen.value = true
    await nextTick()
    innerOpen.value = true
    await nextTick()

    // Rejected close keeps inner at the top of activeEscStack
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(innerCallback).toHaveBeenCalledTimes(1)
    expect(outerCallback).not.toHaveBeenCalled()

    // Next Escape still targets inner (does not leak to outer) and closes it once allowed
    allowInnerClose = true
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(innerCallback).toHaveBeenCalledTimes(2)
    expect(innerOpen.value).toBe(false)
    expect(outerCallback).not.toHaveBeenCalled()

    // Following Escape now closes outer
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(outerCallback).toHaveBeenCalledTimes(1)

    outerEsc.onUnmounted()
    innerEsc.onUnmounted()
  })

  it('should stop keydown listener and clear active stack when closing after active becomes false and on unmount', async () => {
    const outerCallback = vi.fn()
    const innerCallback = vi.fn()
    const outerOpen = ref(true)
    const innerOpen = ref(true)
    const innerActive = ref(true)

    const outerEsc = new WindowEsc(outerOpen, outerCallback, true)
    const innerEsc = new WindowEsc(innerOpen, innerCallback, () => innerActive.value)
    outerEsc.onMounted()
    innerEsc.onMounted()

    // Active turns false while inner is still open, then inner closes
    innerActive.value = false
    innerOpen.value = false
    await nextTick()

    // Outer window must now receive Escape (inner was removed from activeEscStack)
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(innerCallback).not.toHaveBeenCalled()
    expect(outerCallback).toHaveBeenCalledTimes(1)

    // Unmount stops watchers and EventItem via stopAll()
    outerEsc.onUnmounted()
    innerEsc.onUnmounted()
    outerCallback.mockClear()

    outerOpen.value = false
    await nextTick()
    outerOpen.value = true
    await nextTick()

    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(outerCallback).not.toHaveBeenCalled()
  })

  it('should leave Escape to later listeners while active is false', async () => {
    const esc = new WindowEsc(openRef, undefined, () => false)
    esc.onMounted()

    openRef.value = true
    await nextTick()

    const listener = vi.fn()
    document.body.addEventListener('keydown', listener)

    const escapeEvent = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true })
    document.body.dispatchEvent(escapeEvent)

    expect(listener).toHaveBeenCalledTimes(1)
    expect(escapeEvent.defaultPrevented).toBe(false)
    expect(openRef.value).toBe(true)

    document.body.removeEventListener('keydown', listener)
    esc.onUnmounted()
  })

  it('should block outer window Escape while nested inner window has active = false until inner closes', async () => {
    const outerOpen = ref(false)
    const innerOpen = ref(false)
    const innerActive = ref(false)
    const outerCallback = vi.fn(() => {
      outerOpen.value = false
    })
    const innerCallback = vi.fn(() => {
      innerOpen.value = false
    })

    const outerEsc = new WindowEsc(outerOpen, outerCallback, true)
    const innerEsc = new WindowEsc(innerOpen, innerCallback, () => innerActive.value)
    outerEsc.onMounted()
    innerEsc.onMounted()

    outerOpen.value = true
    await nextTick()
    innerOpen.value = true
    await nextTick()

    // Protected inner layer (active = false) ignores Escape and keeps outer open
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(innerCallback).not.toHaveBeenCalled()
    expect(outerCallback).not.toHaveBeenCalled()

    // Enabling active dynamically while open lets Escape close inner
    innerActive.value = true
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(innerCallback).toHaveBeenCalledTimes(1)
    expect(outerCallback).not.toHaveBeenCalled()

    // Next Escape now closes outer window
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(outerCallback).toHaveBeenCalledTimes(1)

    outerEsc.onUnmounted()
    innerEsc.onUnmounted()
  })

  it('should allow sibling document.body keydown listeners to handle Escape when active is false', async () => {
    const windowEscCallback = vi.fn()
    const siblingListener = vi.fn()
    const esc = new WindowEsc(openRef, windowEscCallback, () => false)
    esc.onMounted()

    openRef.value = true
    await nextTick()
    document.body.addEventListener('keydown', siblingListener)

    const escapeEvent = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true })
    document.body.dispatchEvent(escapeEvent)

    expect(windowEscCallback).not.toHaveBeenCalled()
    expect(siblingListener).toHaveBeenCalledTimes(1)
    expect(escapeEvent.defaultPrevented).toBe(false)

    document.body.removeEventListener('keydown', siblingListener)
    esc.onUnmounted()
  })

  it('should disable WindowEsc.is in embedded, persistent, and closeOnEsc:false modes', () => {
    expect(WindowEsc.is({})).toBe(true)
    expect(WindowEsc.is({ closeOnEsc: true })).toBe(true)
    expect(WindowEsc.is({ closeOnEsc: false })).toBe(false)
    expect(WindowEsc.is({ persistent: true })).toBe(false)
    expect(WindowEsc.is({ embedded: true })).toBe(false)
    expect(WindowEsc.is({ embedded: true, closeOnEsc: true })).toBe(false)
  })
})
