// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { createApp, h, nextTick, shallowRef } from 'vue'

import './testWarnings'
import { TestSocialList } from './socialListTestComponent'
import type { SocialListProps } from '../props'

describe('SocialList (integration)', () => {
  it('renders links followed by the slot and follows list updates', async () => {
    const list = shallowRef<SocialListProps['list']>()
    const root = document.createElement('div')
    const app = createApp({
      setup: () => () => h(
        TestSocialList,
        { list: list.value, ariaLabel: 'Follow us' },
        { default: () => h('span', { class: 'extra' }) }
      )
    })

    app.mount(root)
    const group = root.firstElementChild

    expect(group?.getAttribute('role')).toBe('group')
    expect(group?.getAttribute('aria-label')).toBe('Follow us')
    expect(root.querySelectorAll('a')).toHaveLength(0)

    list.value = [{ type: 'github', value: 'dxtmisha' }, { type: 'gitlab', value: 'dxtmisha' }]
    await nextTick()

    expect(root.querySelectorAll('a.d1-socialList__item')).toHaveLength(2)
    expect(root.firstElementChild?.lastElementChild?.className).toBe('extra')
    app.unmount()
  })
})
