// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick, reactive } from 'vue'

import './testWarnings'
import { TestSocialItem } from './socialTestComponents'
import type { SocialItemProps } from '../props'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).forEach(cleanup => cleanup())
})

function mount(props: SocialItemProps): HTMLElement {
  const root = document.createElement('div')
  const app = createApp({ render: () => h(TestSocialItem, { ...props } as Record<string, unknown>, { default: () => 'extra' }) })

  app.mount(root)
  cleanups.push(() => app.unmount())

  return root
}

describe('SocialItem (integration)', () => {
  it('renders a link with a hidden icon, reacts to props and shows the slot', async () => {
    const props = reactive<SocialItemProps>({ type: 'github', value: 'dxtmisha', icon: 'code' })
    const root = mount(props)
    const link = root.querySelector('a')

    expect(link?.getAttribute('href')).toBe('https://github.com/dxtmisha')
    expect(link?.hasAttribute('aria-label')).toBe(false)
    expect(link?.querySelector('.d1-socialItem__name')?.textContent).toBe('GitHub')
    expect(link?.classList.contains('d1-socialItem')).toBe(true)
    expect(link?.querySelector('i')?.getAttribute('aria-hidden')).toBe('true')
    expect(link?.textContent).toContain('extra')
    expect(root.querySelector('.d1-socialItem__label')).toBeNull()

    props.label = 'Code'
    await nextTick()

    expect(root.querySelector('.d1-socialItem__label')?.textContent).toBe('Code')
    expect(root.querySelector('.d1-socialItem__name')).toBeNull()
  })
})
