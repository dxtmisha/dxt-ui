// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'

import { mount, TestComment, unmountAll } from '../../../classes/__tests__/communicationTestComponents'

afterEach(unmountAll)

describe('Comment', () => {
  it('renders author, time, rating and content', () => {
    const host = mount(() => h(TestComment, { authorName: 'Anna', time: 'today', rating: 4, content: 'Great' }))

    expect(host.querySelector('article')).not.toBeNull()
    expect(host.querySelector('.d1-comment__author')?.textContent).toBe('Anna')
    expect(host.querySelector('time')?.textContent).toBe('today')
    expect(host.querySelector('[data-stub="rating"]')?.getAttribute('data-value')).toBe('4')
    expect(host.querySelector('.d1-comment__content')?.textContent).toBe('Great')
    expect(host.querySelector('.d1-comment__actions')).toBeNull()
  })

  it('emits every action with the identifier', () => {
    const onLike = vi.fn()
    const onReply = vi.fn()
    const onEdit = vi.fn()
    const onRemove = vi.fn()
    const host = mount(() => h(TestComment, {
      id: 7,
      likes: 2,
      liked: false,
      likeable: true,
      replyable: true,
      editable: true,
      removable: true,
      onLike,
      onReply,
      onEdit,
      onRemove
    }))
    const buttons = host.querySelectorAll<HTMLButtonElement>('[data-stub="button"]')

    buttons.forEach(button => button.click())

    expect(buttons[0]?.getAttribute('aria-label')).toBe('Like: 2')
    expect(buttons[0]?.getAttribute('aria-pressed')).toBe('false')
    expect(onLike).toHaveBeenCalledWith(true, 7)
    expect(onReply).toHaveBeenCalledWith(7)
    expect(onEdit).toHaveBeenCalledWith(7)
    expect(onRemove).toHaveBeenCalledWith(7)
  })

  it('renders content and replies slots', () => {
    const host = mount(() => h(TestComment, { content: 'x' }, {
      default: () => h('i', 'rich'),
      replies: () => h('p', 'answer')
    }))

    expect(host.querySelector('.d1-comment__content i')?.textContent).toBe('rich')
    expect(host.querySelector('.d1-comment__replies p')?.textContent).toBe('answer')
  })
})
