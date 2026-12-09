// @vitest-environment node
import { describe, it, expect, afterEach, vi } from 'vitest'
import { createSSRApp, defineComponent, h, ref } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { DesignName } from '@dxtmisha/functional'

import { MotionFlip } from '../MotionFlip'
import { MotionFlipDesign } from '../MotionFlipDesign'
import type { MotionFlipPropsBasic } from '../props'
import type {
  MotionFlipClasses,
  MotionFlipComponents,
  MotionFlipExpose
} from '../types'

const createSsrComponent = () => defineComponent({
  name: 'D1MotionFlip',
  inheritAttrs: false,
  props: {
    auto: {
      type: Boolean,
      default: true
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  setup(props, context) {
    const design = new MotionFlipDesign<
      MotionFlipComponents,
      MotionFlipExpose,
      MotionFlipClasses,
      MotionFlipPropsBasic
    >(
      'd1.motion-flip',
      props,
      {
        classes: ref({ main: 'd1-motionFlip' })
      }
    )

    context.expose(design.expose())
    return design.render()
  }
})

describe('MotionFlip (SSR)', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('should render valid deterministic HTML in Node runtime without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const FlipComponent = createSsrComponent()
    const createAppTree = () => createSSRApp({
      render: () => h(
        FlipComponent,
        {
          'auto': true,
          'class': 'ssr-flip',
          'data-ssr': 'true'
        },
        {
          default: () => [
            h('div', { key: '1' }, 'First'),
            h('div', { key: '2' }, 'Second')
          ]
        }
      )
    })

    const htmlFirst = await renderToString(createAppTree())
    const htmlSecond = await renderToString(createAppTree())

    expect(htmlFirst).toBe(htmlSecond)
    expect(htmlFirst).toContain('<div')
    expect(htmlFirst).toContain('class="d1-motionFlip ssr-flip"')
    expect(htmlFirst).toContain('data-ssr="true"')
    expect(htmlFirst).toContain('<div>First</div>')
    expect(htmlFirst).toContain('<div>Second</div>')
  })

  it('should produce deterministic HTML across concurrent SSR renders without state leakage', async () => {
    const FlipComponent = createSsrComponent()

    const renderRequest = async (label: string, disabled: boolean) => {
      const app = createSSRApp({
        render: () => h(
          FlipComponent,
          { auto: !disabled, disabled },
          { default: () => h('span', label) }
        )
      })
      return renderToString(app)
    }

    const [htmlA, htmlB] = await Promise.all([
      renderRequest('Alpha · Привет · Tiếng Việt 🚀', false),
      renderRequest('Beta · こんにちは', true)
    ])

    expect(htmlA).toContain('<span>Alpha · Привет · Tiếng Việt 🚀</span>')
    expect(htmlA).not.toContain('Beta')
    expect(htmlB).toContain('<span>Beta · こんにちは</span>')
    expect(htmlB).not.toContain('Alpha')
  })

  it('should keep action and observer lazy during SSR and execute update/stop safely without DOM', async () => {
    let logicInstance: MotionFlip | undefined

    const SsrLogicComponent = defineComponent({
      setup() {
        const elementRef = ref<HTMLElement | undefined>()
        logicInstance = new MotionFlip(
          { auto: true, disabled: false },
          elementRef,
          new DesignName('d1.motion-flip')
        )

        return () => h('div', 'SSR MotionFlip')
      }
    })

    const html = await renderToString(createSSRApp(SsrLogicComponent))

    expect(html).toContain('<div>SSR MotionFlip</div>')
    expect(logicInstance?.hasInstance('action')).toBe(false)
    expect(logicInstance?.hasInstance('observer')).toBe(false)
    expect(logicInstance?.isActive()).toBe(false)

    const callback = vi.fn()
    await logicInstance?.update(callback)
    expect(callback).toHaveBeenCalledTimes(1)
    expect(logicInstance?.hasInstance('action')).toBe(false)
    expect(() => logicInstance?.stop()).not.toThrow()
  })
})
