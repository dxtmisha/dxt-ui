// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { createApp, defineComponent, h } from 'vue'

import './testWarnings'
import { getAreaValue } from '../../../functions/getAreaValue'
import { TestFooter } from './footerTestComponent'

describe('Footer (integration)', () => {
  it('renders the slot inside <footer> and provides the area to children', () => {
    const Area = defineComponent({
      setup: () => {
        const area = getAreaValue()
        return () => h('span', area)
      }
    })
    const root = document.createElement('div')
    const app = createApp({ render: () => h(TestFooter, null, { default: () => h(Area) }) })

    app.mount(root)
    expect(root.querySelector('footer.d1-footer > span')?.textContent).toBe('footer')
    app.unmount()
  })
})
