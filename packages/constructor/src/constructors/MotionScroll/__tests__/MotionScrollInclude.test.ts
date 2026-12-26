// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { MotionScrollInclude } from '../MotionScrollInclude'
import type { MotionScrollPropsInclude } from '../basicTypes'

describe('MotionScrollInclude', () => {
  it('should forward scroll events and merge extra attributes', () => {
    const emits = vi.fn()
    const extraPageChange = vi.fn()
    const capturedProps: Record<string, unknown>[] = []
    const MockMotionScroll = defineComponent({
      inheritAttrs: false,
      setup(_props, { attrs }) {
        capturedProps.push({ ...attrs })
        return () => h('div', { class: 'mock-scroll' })
      }
    })

    const components = new DesignComponents({ motionScroll: MockMotionScroll })
    const naming = new DesignName('d-calendar-multiple')
    const props: MotionScrollPropsInclude = {
      motionScrollAttrs: { minPage: -5, maxPage: 5 }
    }

    const include = new MotionScrollInclude(
      props,
      naming,
      components,
      () => ({ step: 2, onPageChange: extraPageChange }),
      undefined,
      emits
    )

    const nodes = include.render()
    expect(nodes).toHaveLength(1)
    expect(include.expose.getMotionScrollElement).toBeTypeOf('function')
    expect(include.expose.getPage()).toBe(0)

    const renderedProps = nodes[0]?.props as Record<string, unknown>
    expect(renderedProps.minPage).toBe(-5)
    expect(renderedProps.maxPage).toBe(5)
    expect(renderedProps.step).toBe(2)

    const eventPayload = { page: 1, previousPage: 0, direction: 'next' as const }
    const pageChangeHandler = renderedProps.onPageChange
    if (Array.isArray(pageChangeHandler)) {
      for (const handler of pageChangeHandler) {
        ;(handler as (event: typeof eventPayload) => void)(eventPayload)
      }
    } else {
      ;(pageChangeHandler as (event: typeof eventPayload) => void)(eventPayload)
    }
    ;(renderedProps.onReachTop as (event: typeof eventPayload) => void)(eventPayload)
    ;(renderedProps.onReachBottom as (event: typeof eventPayload) => void)(eventPayload)

    expect(extraPageChange).toHaveBeenCalledWith(eventPayload)
    expect(emits).toHaveBeenCalledWith('pageChange', eventPayload)
    expect(emits).toHaveBeenCalledWith('reachTop', eventPayload)
    expect(emits).toHaveBeenCalledWith('reachBottom', eventPayload)
  })
})
