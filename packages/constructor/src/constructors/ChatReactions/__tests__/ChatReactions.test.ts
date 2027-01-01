// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'

import { createTestComponent, mount, unmountAll } from '../../../classes/__tests__/communicationTestComponents'
import { ChatReactionsDesign } from '../ChatReactionsDesign'
import { defaultsChatReactions } from '../props'

const TestChatReactions = createTestComponent('chatReactions', ChatReactionsDesign, defaultsChatReactions, ['list', 'addable', 'disabled'], ['select', 'add'])

afterEach(unmountAll)

describe('ChatReactions', () => {
  const list = [
    { value: '👍', count: 3, selected: true },
    { value: '🔥', count: 1 },
    { value: '😢', count: 0 }
  ]

  it('renders reactions with counters and hides zero ones', () => {
    const host = mount(() => h(TestChatReactions, { list }))
    const chips = host.querySelectorAll('[data-stub="chip"]')

    expect(Array.from(chips).map(chip => chip.textContent)).toEqual(['👍 3', '🔥 1'])
    expect(chips[0]?.getAttribute('aria-pressed')).toBe('true')
    expect(chips[1]?.getAttribute('aria-pressed')).toBe('false')
  })

  it('emits the requested state on select and add', () => {
    const onSelect = vi.fn()
    const onAdd = vi.fn()
    const host = mount(() => h(TestChatReactions, { list, addable: true, onSelect, onAdd }))
    const chips = host.querySelectorAll<HTMLButtonElement>('[data-stub="chip"]')
    const add = host.querySelector<HTMLButtonElement>('[data-stub="button"]')

    chips[0]?.click()
    chips[1]?.click()
    add?.click()

    expect(onSelect.mock.calls).toEqual([['👍', false], ['🔥', true]])
    expect(onAdd).toHaveBeenCalledTimes(1)
    expect(add?.getAttribute('aria-label')).toBe('Add reaction')
  })

  it('does not emit while disabled', () => {
    const onSelect = vi.fn()
    const host = mount(() => h(TestChatReactions, { list, disabled: true, onSelect }))

    host.querySelector('[data-stub="chip"]')?.dispatchEvent(new MouseEvent('click'))

    expect(onSelect).not.toHaveBeenCalled()
  })
})
