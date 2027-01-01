// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick, reactive } from 'vue'

import { createTestComponent, mount, stubs, TestComment, unmountAll } from '../../../classes/__tests__/communicationTestComponents'
import { CommentListDesign } from '../CommentListDesign'
import { defaultsCommentList } from '../props'

const TestCommentList = createTestComponent(
  'commentList',
  CommentListDesign,
  defaultsCommentList,
  ['list', 'maxDepth'],
  ['like', 'reply', 'edit', 'remove'],
  { ...stubs, comment: TestComment }
)

afterEach(unmountAll)

describe('CommentList', () => {
  const list = [
    {
      id: 1,
      content: 'first',
      replyable: true,
      replies: [
        { id: 2, content: 'second', replyable: true, replies: [{ id: 3, content: 'third' }] }
      ]
    }
  ]

  it('nests replies up to maxDepth and flattens deeper ones', async () => {
    const props = reactive({ maxDepth: 2 })
    const host = mount(() => h(TestCommentList, { list, ...props }))
    const nested = () => host.querySelectorAll('ul ul ul .d1-comment__content').length

    expect(nested()).toBe(1)

    props.maxDepth = 1
    await nextTick()

    expect(nested()).toBe(0)
    expect(Array.from(host.querySelectorAll('ul ul .d1-comment__content')).map(node => node.textContent))
      .toEqual(['second', 'third'])
  })

  it('forwards actions of a nested comment with its data', () => {
    const onReply = vi.fn()
    const host = mount(() => h(TestCommentList, { list, onReply }))
    const buttons = host.querySelectorAll<HTMLButtonElement>('[data-stub="button"]')

    buttons[1]?.click()

    expect(onReply).toHaveBeenCalledWith(2, list[0]?.replies[0])
  })

  it('renders the empty state', () => {
    const host = mount(() => h(TestCommentList, { list: [] }))

    expect(host.querySelector('.d1-commentList__empty')?.textContent).toBe('No comments yet')
  })

  it('moves the focus to the neighbouring comment when the parent removes the focused one', async () => {
    const props = reactive({
      list: [
        { id: 1, content: 'first', removable: true },
        { id: 2, content: 'second', removable: true }
      ]
    })
    const onRemove = vi.fn((id: string | number) => {
      props.list = props.list.filter(item => item.id !== id)
    })
    const host = mount(() => h(TestCommentList, { ...props, onRemove }))
    const press = async () => {
      const button = host.querySelector<HTMLButtonElement>('li button')

      button?.focus()
      button?.click()
      await nextTick()
      await nextTick()
    }

    await press()
    expect(document.activeElement?.closest('li')?.textContent).toContain('second')

    await press()
    expect(document.activeElement).toBe(host.querySelector('.d1-commentList__empty'))
  })
})
