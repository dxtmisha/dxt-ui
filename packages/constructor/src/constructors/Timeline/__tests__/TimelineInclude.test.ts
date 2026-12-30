// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, effectScope, h, nextTick, reactive } from 'vue'
import { DesignComp, DesignName } from '@dxtmisha/functional'

import { TimelineInclude } from '../TimelineInclude'
import type { TimelinePropsInclude } from '../basicTypes'
import { TestTimeline } from './testComponents'

describe('TimelineInclude', () => {
  const cleanups: (() => void)[] = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('evaluates static is() across undefined, empty, and defined timelineAttrs boundaries', () => {
    expect(TimelineInclude.is(undefined)).toBe(false)
    expect(TimelineInclude.is({})).toBe(false)
    expect(TimelineInclude.is({ timelineAttrs: undefined })).toBe(false)
    expect(TimelineInclude.is({ timelineAttrs: {} })).toBe(true)
    expect(TimelineInclude.is({
      timelineAttrs: {
        items: [{ label: 'Order created' }]
      }
    })).toBe(true)
  })

  it('computes reactive is and binds merging extra, timelineAttrs, and BEM subclass without element ref', () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const state = reactive<TimelinePropsInclude>({
      timelineAttrs: {
        compact: true,
        items: [{ label: 'Step 1' }]
      }
    })
    const naming = new DesignName('d1.orderCard')
    const include = scope.run(() => new TimelineInclude(
      state,
      naming,
      undefined,
      { reverse: true, align: 'end' }
    ))!

    expect(include.is).toBe(true)
    expect(include.getElement()).toBeUndefined()
    expect(include.binds.value).toMatchObject({
      reverse: true,
      align: 'end',
      compact: true,
      class: 'd1-orderCard__timeline'
    })
    expect((include.binds.value as Record<string, unknown>).ref).toBeUndefined()

    state.timelineAttrs = undefined
    expect(include.is).toBe(false)
  })

  it('renders embedded Timeline reactively inside a host component and supports slots and teardown', async () => {
    const state = reactive<TimelinePropsInclude>({
      timelineAttrs: {
        compact: true,
        items: [
          { label: 'Ordered', status: 'success' },
          { label: 'Shipped', status: 'active' }
        ]
      }
    })

    const Host = defineComponent({
      setup() {
        const naming = new DesignName('d1.orderCard')
        const components = new DesignComp({ timeline: TestTimeline }, state)
        const include = new TimelineInclude(state, naming, components, {
          pending: 'Delivering...'
        })

        return () => h('div', include.render({
          pending: () => h('span', { class: 'custom-embedded-pending' }, 'Courier en route')
        }))
      }
    })

    const host = document.createElement('div')
    document.body.append(host)
    const app = createApp(Host)
    app.mount(host)
    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    const listElement = host.querySelector('ol.d1-timeline')
    expect(listElement).not.toBeNull()
    expect(listElement?.classList.contains('d1-orderCard__timeline')).toBe(true)
    expect(listElement?.classList.contains('d1-timeline--compact')).toBe(true)
    expect(host.querySelectorAll('li')).toHaveLength(3)
    expect(host.querySelector('.custom-embedded-pending')?.textContent).toBe('Courier en route')

    state.timelineAttrs = {
      reverse: true,
      items: [
        { label: 'First' },
        { label: 'Second' }
      ]
    }
    await nextTick()

    const updatedItems = host.querySelectorAll('li')
    expect(updatedItems).toHaveLength(3)
    expect(updatedItems[0]?.classList.contains('d1-timeline__pending')).toBe(true)
    expect(updatedItems[1]?.textContent).toContain('Second')
    expect(updatedItems[2]?.textContent).toContain('First')

    state.timelineAttrs = undefined
    await nextTick()
    expect(host.querySelector('ol.d1-timeline')).toBeNull()
  })

  it('returns empty array from render() when components registry is absent', () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const include = scope.run(() => new TimelineInclude(
      { timelineAttrs: { items: [{ label: 'Only' }] } },
      new DesignName('d1.card')
    ))!

    expect(include.render()).toEqual([])
  })
})
