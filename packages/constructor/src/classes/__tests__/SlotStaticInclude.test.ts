// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createCommentVNode, createTextVNode, Fragment, h } from 'vue'

import { SlotStaticInclude } from '../SlotStaticInclude'

describe('SlotStaticInclude', () => {
  it('ignores comments and empty lists', () => {
    expect(SlotStaticInclude.hasContent([])).toBe(false)
    expect(SlotStaticInclude.hasContent([[createCommentVNode('v-if')], null, ''])).toBe(false)
    expect(SlotStaticInclude.hasContent(h(Fragment, [createCommentVNode('v-if')]))).toBe(false)
  })

  it('finds text, numbers and elements', () => {
    expect(SlotStaticInclude.hasContent([0])).toBe(true)
    expect(SlotStaticInclude.hasContent([createCommentVNode('v-if'), createTextVNode('a')])).toBe(true)
    expect(SlotStaticInclude.hasContent(h(Fragment, [h('span')]))).toBe(true)
  })
})
