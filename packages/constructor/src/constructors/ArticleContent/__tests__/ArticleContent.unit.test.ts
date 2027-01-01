// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ArticleContent } from '../ArticleContent'
import type { ArticleContentProps } from '../props'

const create = (props: ArticleContentProps, emits?: any) => new ArticleContent(
  props,
  ref(),
  new DesignName('d1.articleContent'),
  new DesignComponents(),
  undefined,
  emits
)

describe('ArticleContent (Unit)', () => {
  it('returns undefined without HTML', () => {
    expect(create({}).getHtml()).toBeUndefined()
  })

  it('removes handlers glued to a quoted attribute', () => {
    expect(create({ html: '<img src="x"onerror="a()">', sanitizeHtml: true }).getHtml()).toBe('<img src="x">')
  })

  it('prefers the own sanitizer', () => {
    expect(create({ html: '<p>a</p>', sanitizer: () => 'b' }).getHtml()).toBe('b')
  })
})
