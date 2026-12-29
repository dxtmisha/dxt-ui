import { describe, expect, it } from 'vitest'

import { SchemaStaticInclude } from '../SchemaStaticInclude'

describe('SchemaStaticInclude', () => {
  it('starts an item and marks properties', () => {
    expect(SchemaStaticInclude.scope('Product')).toEqual({ itemscope: '', itemtype: 'https://schema.org/Product' })
    expect(SchemaStaticInclude.property('name')).toEqual({ itemprop: 'name' })
  })

  it('returns meta and link attributes only with a value', () => {
    expect(SchemaStaticInclude.meta('price', 0)).toEqual({ itemprop: 'price', content: '0' })
    expect(SchemaStaticInclude.meta('price', '')).toEqual({})
    expect(SchemaStaticInclude.link('url', '/chair')).toEqual({ itemprop: 'url', href: '/chair' })
    expect(SchemaStaticInclude.link('url')).toEqual({})
  })
})
