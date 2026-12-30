// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { DesignComp, DesignName } from '@dxtmisha/functional'

import { ResultInclude } from '../ResultInclude'
import type { ResultPropsInclude } from '../basicTypes'
import { TestResult } from './testComponents'

describe('ResultInclude', () => {
  const cleanups: (() => void)[] = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('evaluates static is() boundaries for undefined, empty object, and resultAttrs', () => {
    expect(ResultInclude.is(undefined)).toBe(false)
    expect(ResultInclude.is({})).toBe(false)
    expect(ResultInclude.is({ resultAttrs: undefined })).toBe(false)
    expect(ResultInclude.is({ resultAttrs: {} })).toBe(true)
    expect(ResultInclude.is({ resultAttrs: { status: 'success', label: 'Saved' } })).toBe(true)
  })

  it('computes reactive is, binds with extra merging, BEM subclass, and skips element ref initialization', () => {
    const state = reactive<ResultPropsInclude>({
      resultAttrs: {
        status: 'error',
        label: 'Failed'
      }
    })

    const naming = new DesignName('d1.card')
    const components = new DesignComp({ result: TestResult }, state)
    const include = new ResultInclude(
      state,
      naming,
      components,
      () => ({
        status: 'info',
        compact: true,
        description: 'Fallback description'
      })
    )

    expect(include.is).toBe(true)
    expect(include.binds.value).toMatchObject({
      status: 'error',
      label: 'Failed',
      compact: true,
      description: 'Fallback description',
      class: 'd1-card__result'
    })
    expect(include.binds.value.ref).toBeUndefined()
    expect(include.getElement()).toBeUndefined()

    state.resultAttrs = undefined
    expect(include.is).toBe(false)
  })

  it('renders embedded Result reactively, updates on prop changes, and unmounts when resultAttrs is cleared', async () => {
    const state = reactive<ResultPropsInclude>({
      resultAttrs: {
        status: 'success',
        label: 'Order confirmed',
        description: 'Sent to your email'
      }
    })

    const Host = defineComponent({
      setup() {
        const naming = new DesignName('d1.section')
        const components = new DesignComp({ result: TestResult }, state)
        const include = new ResultInclude(state, naming, components, { bordered: true })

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

    const resultRoot = host.querySelector('.d1-result')
    expect(resultRoot).not.toBeNull()
    expect(resultRoot?.classList.contains('d1-section__result')).toBe(true)
    expect(resultRoot?.classList.contains('d1-result--status--success')).toBe(true)
    expect(resultRoot?.classList.contains('d1-result--bordered')).toBe(true)
    expect(host.querySelector('.d1-result__label')?.textContent).toBe('Order confirmed')

    state.resultAttrs = {
      status: 'error',
      label: 'Payment declined'
    }
    await nextTick()

    expect(host.querySelector('.d1-result')?.classList.contains('d1-result--status--error')).toBe(true)
    expect(host.querySelector('.d1-result')?.getAttribute('role')).toBe('alert')
    expect(host.querySelector('.d1-result__label')?.textContent).toBe('Payment declined')

    state.resultAttrs = undefined
    await nextTick()

    expect(host.querySelector('.d1-result')).toBeNull()
  })

  it('supports explicit isShow override when only extra is provided and returns empty array without components', () => {
    const state = reactive<ResultPropsInclude>({})
    const naming = new DesignName('d1.emptyState')
    const components = new DesignComp({ result: TestResult }, state)

    const includeWithComponents = new ResultInclude(
      state,
      naming,
      components,
      { status: 'empty', label: 'No items yet' }
    )

    expect(includeWithComponents.is).toBe(false)
    expect(includeWithComponents.render()).toEqual([])

    const forcedNodes = includeWithComponents.render(undefined, undefined, () => true)
    expect(forcedNodes).toHaveLength(1)

    const includeWithoutComponents = new ResultInclude(
      { resultAttrs: { label: 'Hidden' } },
      naming
    )
    expect(includeWithoutComponents.render()).toEqual([])
  })
})
