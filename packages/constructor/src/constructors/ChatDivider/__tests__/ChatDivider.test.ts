// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick, reactive } from 'vue'

import { createTestComponent, mount, unmountAll } from '../../../classes/__tests__/communicationTestComponents'
import { ChatDividerDesign } from '../ChatDividerDesign'
import { defaultsChatDivider } from '../props'

const TestChatDivider = createTestComponent('chatDivider', ChatDividerDesign, defaultsChatDivider, ['label', 'type'], [])

afterEach(unmountAll)

describe('ChatDivider', () => {
  it('renders a date divider as a separator with its label', () => {
    const host = mount(() => h(TestChatDivider, { label: 'Today' }))
    const root = host.querySelector('[role="separator"]')

    expect(root?.getAttribute('aria-label')).toBe('Today')
    expect(root?.querySelector('.d1-chatDivider__label')?.textContent).toBe('Today')
  })

  it('has a default label for unread messages and none for an empty date', async () => {
    const props = reactive({ type: 'date' })
    const host = mount(() => h(TestChatDivider, { ...props }))

    expect(host.querySelector('.d1-chatDivider__label')).toBeNull()

    props.type = 'unread'
    await nextTick()

    expect(host.querySelector('.d1-chatDivider__label')?.textContent).toBe('New messages')
  })

  it('renders the slot instead of the label', () => {
    const host = mount(() => h(TestChatDivider, { label: 'Today' }, { default: () => h('b', 'custom') }))

    expect(host.querySelector('.d1-chatDivider__label b')?.textContent).toBe('custom')
  })

  it('keeps slot content readable: no separator role without a label', () => {
    const host = mount(() => h(TestChatDivider, {}, { default: () => h('b', 'custom') }))

    expect(host.querySelector('[role="separator"]')).toBeNull()
    expect(host.textContent).toBe('custom')
  })
})
