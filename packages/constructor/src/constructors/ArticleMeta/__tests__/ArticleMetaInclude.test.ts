// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ArticleMetaInclude } from '../ArticleMetaInclude'
import type { ArticleMetaPropsInclude } from '../basicTypes'

describe('ArticleMetaInclude', () => {
  it('is needed only when there is something to show', () => {
    expect(ArticleMetaInclude.is()).toBe(false)
    expect(ArticleMetaInclude.is({})).toBe(false)
    expect(ArticleMetaInclude.is({ author: 'Anna' })).toBe(true)
    expect(ArticleMetaInclude.is({ views: 0 })).toBe(true)
    expect(ArticleMetaInclude.is({ articleMetaAttrs: { date: '2026-12-31' } })).toBe(true)
  })

  it('renders nothing without a connected component', () => {
    const include = new ArticleMetaInclude(
      reactive<ArticleMetaPropsInclude>({ author: 'Anna' }),
      new DesignName('d1.articleCard')
    )

    expect(include.render()).toEqual([])
  })
})
