// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'
import type { ConstrClasses, ConstrStyles } from '@dxtmisha/functional'

import { ScrollSticky } from '../ScrollSticky'
import { ScrollStickyDesign } from '../ScrollStickyDesign'
import type { ScrollStickyBindItem } from '../basicTypes'
import { defaultsScrollSticky, type ScrollStickyProps, type ScrollStickyPropsBasic } from '../props'
import type { ScrollStickyClasses, ScrollStickyComponents, ScrollStickyExpose, ScrollStickySlots } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

/**
 * Mounts an integrated ScrollSticky component combining ScrollStickyDesign, ScrollSticky, and ScrollStickyScroll.
 *
 * Монтирует интегрированный компонент ScrollSticky, объединяющий ScrollStickyDesign, ScrollSticky и ScrollStickyScroll.
 * @param initialProps initial component properties / начальные свойства компонента
 * @param slots component slots / слоты компонента
 * @param extraAttrs fallthrough HTML attributes / пробрасываемые HTML-атрибуты
 * @returns mounted container, reactive state, logic instance, and unmount helper / контейнер, реактивное состояние, экземпляр логики и функция размонтирования
 */
function mountIntegratedScrollSticky(
  initialProps: ScrollStickyProps = { ...defaultsScrollSticky },
  slots?: ScrollStickySlots,
  extraAttrs: Record<string, unknown> = {}
) {
  const state = reactive<ScrollStickyProps>({ ...defaultsScrollSticky, ...initialProps })
  let logicInstance!: ScrollSticky

  /** Exposes ScrollSticky logic instance for lazy verification / Открывает экземпляр логики ScrollSticky для проверки ленивости */
  class InspectableScrollStickyDesign extends ScrollStickyDesign<
    ScrollStickyComponents,
    ScrollStickyExpose,
    ScrollStickyClasses,
    ScrollStickyPropsBasic
  > {
    getLogic(): ScrollSticky {
      return this.item
    }
  }

  const Host = defineComponent({
    inheritAttrs: false,
    setup() {
      const classes = computed<ConstrClasses>(() => ({ main: { 'd1-scrollSticky': true } }))
      const styles = computed<ConstrStyles>(() => ({ '--ss-token': '1' }))
      const design = new InspectableScrollStickyDesign(
        'd1.scrollSticky',
        state,
        { classes, styles }
      )
      logicInstance = design.getLogic()

      return design.render()
    }
  })

  const container = document.createElement('div')
  document.body.appendChild(container)
  const app = createApp({
    render: () => h(Host, extraAttrs, slots as Record<string, () => unknown>)
  })
  app.mount(container)

  let isUnmounted = false
  const unmount = (): void => {
    if (!isUnmounted) {
      isUnmounted = true
      app.unmount()
      container.remove()
    }
  }

  cleanups.push(unmount)

  return {
    container,
    state,
    getLogic: () => logicInstance,
    unmount
  }
}

describe('ScrollSticky (integrated component)', () => {
  describe('Standard functional requirements (Bidirectional sync & resize)', () => {
    it('synchronizes scrollWidth, bidirectional scrollLeft across rAF frames, and reactive visible toggles', async () => {
      const frameQueue: FrameRequestCallback[] = []
      vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
        frameQueue.push(callback)
        return frameQueue.length
      })

      const flushFrame = (): void => {
        const pending = frameQueue.splice(0)
        pending.forEach(callback => callback(16))
      }

      const contentWidth = ref(1200)
      const { container, state } = mountIntegratedScrollSticky(
        { visible: true },
        {
          default: ({ onResize }) => [
            h('div', {
              class: 'wide-child',
              style: { width: `${contentWidth.value}px` },
              onClick: onResize
            }, 'Wide Content')
          ]
        },
        {
          'class': 'custom-root-class',
          'data-testid': 'integrated-scroll-sticky'
        }
      )

      await nextTick()

      const rootElement = container.querySelector('[data-testid="integrated-scroll-sticky"]') as HTMLDivElement
      const contextElement = container.querySelector('.d1-scrollSticky__context') as HTMLDivElement
      const scrollElement = container.querySelector('.d1-scrollSticky__scroll') as HTMLDivElement
      let currentScrollWidth = 1200

      Object.defineProperty(contextElement, 'scrollWidth', {
        get: () => currentScrollWidth,
        configurable: true
      })

      expect(rootElement.classList.contains('d1-scrollSticky')).toBe(true)
      expect(rootElement.classList.contains('custom-root-class')).toBe(true)

      ;(container.querySelector('.wide-child') as HTMLElement).click()
      expect(scrollElement.style.getPropertyValue('--d1-scrollSticky-sys-width')).toBe('1200px')

      // Bidirectional scroll sync: context -> sticky scrollbar
      contextElement.scrollLeft = 90
      contextElement.dispatchEvent(new Event('scroll'))
      flushFrame()
      expect(scrollElement.scrollLeft).toBe(90)

      // Bidirectional scroll sync: sticky scrollbar -> context
      scrollElement.scrollLeft = 140
      scrollElement.dispatchEvent(new Event('scroll'))
      flushFrame()
      expect(contextElement.scrollLeft).toBe(140)

      // Hide scrollbar
      state.visible = false
      await nextTick()
      expect(container.querySelector('.d1-scrollSticky__scroll')).toBeNull()

      // Re-show scrollbar with updated width
      currentScrollWidth = 1600
      state.visible = true
      await nextTick()
      const restoredScrollElement = container.querySelector('.d1-scrollSticky__scroll') as HTMLDivElement
      expect(restoredScrollElement).not.toBeNull()
      expect(restoredScrollElement.style.getPropertyValue('--d1-scrollSticky-sys-width')).toBe('1600px')
      expect(restoredScrollElement.scrollLeft).toBe(140)
    })

    it('recalculates scrollWidth automatically on slot content DOM updates via onUpdated', async () => {
      const contentWidth = ref(800)
      const { container } = mountIntegratedScrollSticky(
        { visible: true },
        {
          default: () => [
            h('div', { class: 'dynamic-wide', style: { width: `${contentWidth.value}px` } }, 'Dynamic')
          ]
        }
      )

      const contextElement = container.querySelector('.d1-scrollSticky__context') as HTMLDivElement
      const scrollElement = container.querySelector('.d1-scrollSticky__scroll') as HTMLDivElement
      Object.defineProperty(contextElement, 'scrollWidth', {
        get: () => contentWidth.value,
        configurable: true
      })

      contentWidth.value = 1800
      await nextTick()
      await nextTick()

      expect(scrollElement.style.getPropertyValue('--d1-scrollSticky-sys-width')).toBe('1800px')
    })
  })

  describe('Lazy dependency instantiation and custom slots', () => {
    it('defers ScrollStickyScroll instantiation when initially visible=false and activates once toggled true', async () => {
      const { container, state, getLogic } = mountIntegratedScrollSticky(
        { visible: false },
        {
          default: ({ onResize }) => [
            h('button', { type: 'button', class: 'resize-trigger', onClick: onResize }, 'Resize')
          ]
        }
      )

      expect(container.querySelector('.d1-scrollSticky__scroll')).toBeNull()
      expect(getLogic().hasInstance('scroll')).toBe(false)
      expect(getLogic().hasInstance('width')).toBe(false)

      ;(container.querySelector('.resize-trigger') as HTMLButtonElement).click()
      expect(getLogic().hasInstance('scroll')).toBe(false)

      state.visible = true
      await nextTick()
      expect(container.querySelector('.d1-scrollSticky__scroll')).not.toBeNull()
      expect(getLogic().hasInstance('scroll')).toBe(true)
    })

    it('synchronizes scroll positions when custom #context and #scroll replacement slots are used', async () => {
      const frameQueue: FrameRequestCallback[] = []
      vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
        frameQueue.push(callback)
        return frameQueue.length
      })

      const flushFrame = (): void => {
        const pending = frameQueue.splice(0)
        pending.forEach(callback => callback(16))
      }

      const { container } = mountIntegratedScrollSticky(
        { visible: true },
        {
          context: (slotProps: ScrollStickyBindItem) => [
            h('section', { ...slotProps.bindsContext, 'data-custom': 'context' }, 'Custom Context')
          ],
          scroll: (slotProps: ScrollStickyBindItem) => [
            h('aside', { ...slotProps.bindsScroll, 'data-custom': 'scroll' }, 'Custom Scroll')
          ]
        }
      )

      const customContext = container.querySelector('section[data-custom="context"]') as HTMLElement
      const customScroll = container.querySelector('aside[data-custom="scroll"]') as HTMLElement
      Object.defineProperty(customContext, 'scrollWidth', { value: 1500, configurable: true })

      customContext.scrollLeft = 220
      customContext.dispatchEvent(new Event('scroll'))
      flushFrame()

      expect(customScroll.scrollLeft).toBe(220)
      expect(customScroll.style.getPropertyValue('--d1-scrollSticky-sys-width')).toBe('1500px')
    })
  })

  describe('Lifecycle and resource cleanup', () => {
    it('detaches all event listeners cleanly on unmount without memory leaks', () => {
      const { container, unmount } = mountIntegratedScrollSticky({ visible: true })

      const contextElement = container.querySelector('.d1-scrollSticky__context') as HTMLDivElement
      const scrollElement = container.querySelector('.d1-scrollSticky__scroll') as HTMLDivElement
      const removeContextSpy = vi.spyOn(contextElement, 'removeEventListener')
      const removeScrollSpy = vi.spyOn(scrollElement, 'removeEventListener')

      unmount()

      expect(removeContextSpy).toHaveBeenCalled()
      expect(removeScrollSpy).toHaveBeenCalled()
    })
  })
})
