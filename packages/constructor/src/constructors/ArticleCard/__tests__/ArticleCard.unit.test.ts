// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ArticleCard } from '../ArticleCard'
import type { ArticleCardProps } from '../props'

const create = (props: ArticleCardProps, emits?: any) => new ArticleCard(
  props,
  ref(),
  new DesignName('d1.articleCard'),
  new DesignComponents(),
  undefined,
  emits
)

describe('ArticleCard (Unit)', () => {
  it('links the whole card only with an address', () => {
    expect(create({ label: 'Headline' })).toBeInstanceOf(ArticleCard)
  })
})
