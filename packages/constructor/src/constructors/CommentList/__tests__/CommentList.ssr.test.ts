// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { createTestComponent, stubs, TestComment } from '../../../classes/__tests__/communicationTestComponents'
import { CommentListDesign } from '../CommentListDesign'
import { defaultsCommentList } from '../props'

const TestCommentList = createTestComponent(
  'commentList',
  CommentListDesign,
  defaultsCommentList,
  ['list', 'maxDepth'],
  [],
  { ...stubs, comment: TestComment }
)

describe('CommentList (SSR)', () => {
  it('renders on the server without browser APIs', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestCommentList, { list: [{ id: 1, content: 'first', replies: [{ id: 2, content: 'second' }] }] })
    }))

    expect(html).toContain('first')
    expect(html).toContain('second')
  })
})
