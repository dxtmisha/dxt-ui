// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ArticleMeta } from '../ArticleMeta'
import type { ArticleMetaProps } from '../props'

const create = (props: ArticleMetaProps, emits?: any) => new ArticleMeta(
  props,
  ref(),
  new DesignName('d1.articleMeta'),
  new DesignComponents(),
  undefined,
  emits
)

describe('ArticleMeta (Unit)', () => {
  it('reports whether the date is set', () => {
    expect(create({}).hasDate()).toBe(false)
    expect(create({ date: '2026-12-31' }).hasDate()).toBe(true)
  })

  it('rejects a dangerous author address', () => {
    expect(create({ authorHref: 'javascript:a()' }).getAuthorHref()).toBeUndefined()
    expect(create({ authorHref: '/anna' }).getAuthorHref()).toBe('/anna')
  })

  it('omits empty texts', () => {
    expect(create({}).getReadingTimeText()).toBeUndefined()
    expect(create({}).getViewsText()).toBeUndefined()
  })
})
