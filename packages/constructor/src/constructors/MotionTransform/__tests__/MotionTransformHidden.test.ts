// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'

import { MotionTransformHidden } from '../MotionTransformHidden'

class InspectableMotionTransformHidden extends MotionTransformHidden {
  triggerMounted(): void {
    this.onMounted()
  }

  triggerUnmounted(): void {
    this.onUnmounted()
  }
}

describe('MotionTransformHidden', () => {
  const create = (main: HTMLElement) => {
    const teleport = ref(false)
    const scope = effectScope()
    const hidden = scope.run(() => new InspectableMotionTransformHidden(
      () => ({ getElement: () => main }) as never,
      () => ({ teleport }) as never
    ))!

    hidden.triggerMounted()
    return { teleport, hidden, scope }
  }

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('should make the page inert while fullscreen and keep later popups available', async () => {
    document.body.innerHTML = '<div id="app"></div><div id="main"></div>'
    const app = document.getElementById('app')!
    const main = document.getElementById('main')!
    const { teleport, hidden, scope } = create(main)

    teleport.value = true
    await nextTick()

    expect(app.hasAttribute('inert')).toBe(true)
    expect(main.hasAttribute('inert')).toBe(false)

    const popup = document.body.appendChild(document.createElement('div'))
    expect(popup.hasAttribute('inert')).toBe(false)

    teleport.value = false
    await nextTick()
    expect(app.hasAttribute('inert')).toBe(false)

    hidden.triggerUnmounted()
    scope.stop()
  })

  it('should restore nested windows one by one and keep a foreign inert', async () => {
    document.body.innerHTML = '<div id="app"></div><div id="other" inert></div><div id="outer"></div>'
    const app = document.getElementById('app')!
    const other = document.getElementById('other')!
    const outer = create(document.getElementById('outer')!)

    outer.teleport.value = true
    await nextTick()
    // A nested window is moved to the body only when it opens
    const element = document.body.appendChild(document.createElement('div'))
    const inner = create(element)
    inner.teleport.value = true
    await nextTick()

    inner.teleport.value = false
    await nextTick()
    expect(app.hasAttribute('inert')).toBe(true)
    expect(document.getElementById('outer')!.hasAttribute('inert')).toBe(false)

    outer.hidden.triggerUnmounted()
    expect(app.hasAttribute('inert')).toBe(false)
    expect(other.hasAttribute('inert')).toBe(true)

    inner.scope.stop()
    outer.scope.stop()
  })
})
