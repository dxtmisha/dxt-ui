// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, effectScope, h, nextTick, reactive } from 'vue'
import { DesignComp, DesignName } from '@dxtmisha/functional'

import { DescriptionsInclude } from '../DescriptionsInclude'
import type { DescriptionsPropsInclude } from '../basicTypes'
import { TestDescriptions } from './testComponents'

describe('DescriptionsInclude', () => {
  const cleanups: (() => void)[] = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('evaluates static is() across missing and provided descriptionsAttrs', () => {
    expect(DescriptionsInclude.is(undefined)).toBe(false)
    expect(DescriptionsInclude.is({})).toBe(false)
    expect(DescriptionsInclude.is({ descriptionsAttrs: undefined })).toBe(false)
    expect(DescriptionsInclude.is({ descriptionsAttrs: {} })).toBe(true)
    expect(DescriptionsInclude.is({
      descriptionsAttrs: {
        items: [{ label: 'SKU', value: 'APL-4092' }]
      }
    })).toBe(true)
  })

  it('merges extra and descriptionsAttrs into binds with BEM subclass and without element ref', () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const state = reactive<DescriptionsPropsInclude>({
      descriptionsAttrs: {
        columns: 2,
        dotted: true
      }
    })

    const include = scope.run(() => new DescriptionsInclude(
      state,
      new DesignName('d1.card'),
      undefined,
      { columns: 1, bordered: true }
    ))!

    expect(include.is).toBe(true)
    expect(include.binds.value).toEqual({
      columns: 2,
      bordered: true,
      dotted: true,
      class: 'd1-card__descriptions'
    })
    expect((include.binds.value as Record<string, unknown>).ref).toBeUndefined()
    expect(include.getElement()).toBeUndefined()
    expect(include.render()).toEqual([])

    state.descriptionsAttrs = undefined
    expect(include.is).toBe(false)
  })

  it('renders embedded Descriptions reactively and removes output when descriptionsAttrs is cleared', async () => {
    const state = reactive<DescriptionsPropsInclude>({
      descriptionsAttrs: {
        label: 'Specifications',
        items: [
          { label: 'SKU', value: 'APL-4092' },
          { label: 'Weight', value: '1.2 kg' }
        ]
      }
    })

    const Host = defineComponent({
      setup() {
        const naming = new DesignName('d1.card')
        const components = new DesignComp({ descriptions: TestDescriptions }, state)
        const include = new DescriptionsInclude(state, naming, components, { bordered: true })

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

    const root = host.querySelector('.d1-descriptions')
    expect(root).not.toBeNull()
    expect(root?.classList.contains('d1-card__descriptions')).toBe(true)
    expect(root?.classList.contains('d1-descriptions--bordered')).toBe(true)
    expect(host.querySelector('.d1-descriptions__label')?.textContent).toBe('Specifications')
    expect(host.querySelectorAll('dt')).toHaveLength(2)

    state.descriptionsAttrs = {
      label: 'Updated specs',
      items: [{ label: 'Origin', value: 'Vietnam' }]
    }
    await nextTick()
    expect(host.querySelector('.d1-descriptions__label')?.textContent).toBe('Updated specs')
    expect(host.querySelectorAll('dt')).toHaveLength(1)
    expect(host.querySelector('.d1-descriptions__value')?.textContent).toBe('Vietnam')

    state.descriptionsAttrs = undefined
    await nextTick()
    expect(host.querySelector('.d1-descriptions')).toBeNull()
  })
})
