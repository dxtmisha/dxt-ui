// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { DesignComp, DesignName } from '@dxtmisha/functional'

import { SelectionCardInclude } from '../SelectionCardInclude'
import type { SelectionCardPropsInclude } from '../basicTypes'
import { TestSelectionCard } from './testComponents'

describe('SelectionCardInclude', () => {
  const cleanups: (() => void)[] = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('evaluates static is() boundaries correctly', () => {
    expect(SelectionCardInclude.is(undefined)).toBe(false)
    expect(SelectionCardInclude.is({})).toBe(false)
    expect(SelectionCardInclude.is({ selectionCardAttrs: undefined })).toBe(false)
    expect(SelectionCardInclude.is({ selectionCardAttrs: {} })).toBe(true)
    expect(SelectionCardInclude.is({ selectionCardAttrs: { label: 'Courier' } })).toBe(true)
  })

  it('computes reactive is, merges extra and selectionCardAttrs in binds, and omits element ref', () => {
    const props = reactive<SelectionCardPropsInclude>({
      selectionCardAttrs: {
        label: 'Express',
        meta: '$9.90'
      }
    })
    const naming = new DesignName('d1.checkout')
    const include = new SelectionCardInclude(props, naming, undefined, {
      block: true,
      meta: '$0'
    })

    expect(include.is).toBe(true)
    expect(include.getElement()).toBeUndefined()
    expect(include.binds.value).toEqual({
      block: true,
      label: 'Express',
      meta: '$9.90',
      class: 'd1-checkout__selectionCard'
    })
    expect('ref' in include.binds.value).toBe(false)

    props.selectionCardAttrs = undefined
    expect(include.is).toBe(false)
  })

  it('renders embedded SelectionCard reactively and unmounts when selectionCardAttrs is cleared', async () => {
    const state = reactive<SelectionCardPropsInclude>({
      selectionCardAttrs: {
        label: 'Store pickup',
        meta: 'Free',
        value: true
      }
    })

    const Host = defineComponent({
      setup() {
        const naming = new DesignName('d1.checkout')
        const components = new DesignComp({ selectionCard: TestSelectionCard }, state)
        const include = new SelectionCardInclude(state, naming, components, { compact: true })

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

    const card = host.querySelector('.d1-checkout__selectionCard')
    expect(card).not.toBeNull()
    expect(card?.classList.contains('d1-selectionCard--compact')).toBe(true)
    expect(card?.classList.contains('d1-selectionCard--selected')).toBe(true)
    expect(host.querySelector('.d1-selectionCard__label')?.textContent).toBe('Store pickup')
    expect(host.querySelector('.d1-selectionCard__meta')?.textContent).toBe('Free')

    state.selectionCardAttrs = {
      label: 'Courier delivery',
      meta: '$4.90',
      value: false
    }
    await nextTick()
    expect(host.querySelector('.d1-selectionCard__label')?.textContent).toBe('Courier delivery')
    expect(host.querySelector('.d1-selectionCard')?.classList.contains('d1-selectionCard--selected')).toBe(false)

    state.selectionCardAttrs = undefined
    await nextTick()
    expect(host.querySelector('.d1-selectionCard')).toBeNull()
  })
})
