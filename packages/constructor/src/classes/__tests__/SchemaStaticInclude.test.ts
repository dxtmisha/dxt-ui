import { describe, expect, it } from 'vitest'

import { SchemaStaticInclude } from '../SchemaStaticInclude'

describe('SchemaStaticInclude', () => {
  it('starts an item and marks properties', () => {
    expect(SchemaStaticInclude.scope('Product')).toEqual({ itemscope: '', itemtype: 'https://schema.org/Product' })
    expect(SchemaStaticInclude.property('name')).toEqual({ itemprop: 'name' })
    expect(SchemaStaticInclude.item('itemListElement', 'ListItem')).toEqual({
      itemprop: 'itemListElement',
      itemscope: '',
      itemtype: 'https://schema.org/ListItem'
    })
  })

  it('returns meta and link attributes only with a value', () => {
    expect(SchemaStaticInclude.meta('price', 0)).toEqual({ itemprop: 'price', content: '0' })
    expect(SchemaStaticInclude.meta('price', '')).toEqual({})
    expect(SchemaStaticInclude.link('url', '/chair')).toEqual({ itemprop: 'url', href: '/chair' })
    expect(SchemaStaticInclude.link('url')).toEqual({})
  })

  it('renders meta and link nodes with prefixed keys only when filled', () => {
    const metaNodes = SchemaStaticInclude.renderMeta('price', 0)
    expect(metaNodes).toHaveLength(1)
    expect(metaNodes[0]?.type).toBe('meta')
    expect(metaNodes[0]?.key).toBe('schema-price')
    expect(metaNodes[0]?.props).toEqual({ key: 'schema-price', itemprop: 'price', content: '0' })
    expect(SchemaStaticInclude.renderMeta('price', '')).toEqual([])
    expect(SchemaStaticInclude.renderMeta('price')).toEqual([])

    const linkNodes = SchemaStaticInclude.renderLink('item', '/catalog')
    expect(linkNodes).toHaveLength(1)
    expect(linkNodes[0]?.type).toBe('link')
    expect(linkNodes[0]?.key).toBe('schema-item')
    expect(linkNodes[0]?.props).toEqual({ key: 'schema-item', itemprop: 'item', href: '/catalog' })
    expect(SchemaStaticInclude.renderLink('item', '')).toEqual([])
    expect(SchemaStaticInclude.renderLink('item')).toEqual([])
  })
})
