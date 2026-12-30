// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { DesignComp, DesignName } from '@dxtmisha/functional'

import { StepsInclude } from '../StepsInclude'
import type { StepsPropsInclude } from '../basicTypes'
import { TestSteps } from './testComponents'

describe('StepsInclude', () => {
  const cleanups: (() => void)[] = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('checks static is() visibility boundaries for stepsAttrs', () => {
    expect(StepsInclude.is(undefined)).toBe(false)
    expect(StepsInclude.is({})).toBe(false)
    expect(StepsInclude.is({ stepsAttrs: undefined })).toBe(false)
    expect(StepsInclude.is({ stepsAttrs: {} })).toBe(true)
    expect(StepsInclude.is({ stepsAttrs: { items: [{ label: 'One' }] } })).toBe(true)
  })

  it('computes reactive is and binds merging extra, stepsAttrs, and BEM subclass without element ref', () => {
    const state = reactive<StepsPropsInclude>({
      stepsAttrs: {
        value: 1,
        dot: true,
        items: [{ label: 'A' }, { label: 'B' }]
      }
    })
    const naming = new DesignName('d1.wizard')
    const include = new StepsInclude(state, naming, undefined, {
      value: 0,
      clickable: true
    })

    expect(include.is).toBe(true)
    expect(include.getElement()).toBeUndefined()
    expect(include.binds.value).toMatchObject({
      value: 1,
      dot: true,
      clickable: true,
      class: 'd1-wizard__steps'
    })
    expect('ref' in include.binds.value).toBe(false)
    expect(include.render()).toEqual([])

    state.stepsAttrs = undefined
    expect(include.is).toBe(false)
  })

  it('renders embedded Steps reactively and unmounts cleanly when stepsAttrs is cleared', async () => {
    const state = reactive<StepsPropsInclude>({
      stepsAttrs: {
        value: 0,
        items: [
          { label: 'Cart' },
          { label: 'Payment' }
        ]
      }
    })

    const Host = defineComponent({
      setup() {
        const naming = new DesignName('d1.checkout')
        const components = new DesignComp({ steps: TestSteps }, state)
        const include = new StepsInclude(state, naming, components, {
          clickable: true
        })

        return () => h('div', include.render())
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

    const nav = host.querySelector('nav.d1-steps.d1-checkout__steps')
    expect(nav).not.toBeNull()
    expect(nav?.classList.contains('d1-steps--clickable')).toBe(true)
    expect(host.querySelectorAll('.d1-steps__item')).toHaveLength(2)
    expect(host.querySelector('[aria-current="step"]')?.textContent).toContain('Cart')

    state.stepsAttrs = {
      value: 1,
      dot: true,
      items: [
        { label: 'Cart' },
        { label: 'Payment' }
      ]
    }
    await nextTick()

    expect(host.querySelector('.d1-steps--dot')).not.toBeNull()
    expect(host.querySelector('[aria-current="step"]')?.textContent).toContain('Payment')

    state.stepsAttrs = undefined
    await nextTick()
    expect(host.querySelector('.d1-steps')).toBeNull()
  })
})
