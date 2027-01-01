// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { Quote } from '../Quote'
import type { QuoteProps } from '../props'

const create = (props: QuoteProps, emits?: any) => new Quote(
  props,
  ref(),
  new DesignName('d1.quote'),
  new DesignComponents(),
  undefined,
  emits
)

describe('Quote (Unit)', () => {
  it('keeps only a safe quoted address', () => {
    expect(create({ cite: 'javascript:a()' }).getCite()).toBeUndefined()
    expect(create({ cite: '/source' }).getCite()).toBe('/source')
  })
})
