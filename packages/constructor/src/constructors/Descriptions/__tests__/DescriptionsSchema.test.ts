// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'

import { DescriptionsSchema } from '../DescriptionsSchema'
import type { DescriptionsItem } from '../basicTypes'
import type { DescriptionsProps } from '../props'

describe('DescriptionsSchema', () => {
  it('enables schema.org/PropertyValue microdata only when schema is true and isSkeleton is false', () => {
    expect(DescriptionsSchema.is({})).toBe(false)
    expect(DescriptionsSchema.is({ schema: false })).toBe(false)
    expect(DescriptionsSchema.is({ schema: true })).toBe(true)
    expect(DescriptionsSchema.is({ schema: true, isSkeleton: true })).toBe(false)

    const enabled = new DescriptionsSchema({ schema: true })
    const disabled = new DescriptionsSchema({ schema: false })
    const skeleton = new DescriptionsSchema({ schema: true, isSkeleton: true })

    expect(enabled.is()).toBe(true)
    expect(disabled.is()).toBe(false)
    expect(skeleton.is()).toBe(false)
  })

  it('filters empty, hidden, and incomplete items while keeping numeric zero values', () => {
    const schema = new DescriptionsSchema({ schema: true })

    expect(schema.isItem({ label: 'Material', value: 'Oak' })).toBe(true)
    expect(schema.isItem({ label: 'Stock', value: 0 })).toBe(true)

    expect(schema.isItem({ label: 'Missing value' })).toBe(false)
    expect(schema.isItem({ label: 'Empty value', value: '' })).toBe(false)
    expect(schema.isItem({ label: '', value: 'Oak' })).toBe(false)
    expect(schema.isItem({ label: '   ', value: 'Oak' })).toBe(false)
    expect(schema.isItem({ label: 'Hidden', value: 'Secret', hide: true })).toBe(false)
  })

  it('generates PropertyValue microdata bindings and colon meta VNodes accurately', () => {
    const item: DescriptionsItem = { label: 'Material', value: 'Oak' }
    const emptyItem: DescriptionsItem = { label: 'Empty' }

    const standard = new DescriptionsSchema({ schema: true, colon: false })
    expect(standard.getItemBinds(item)).toEqual({
      itemprop: 'additionalProperty',
      itemscope: '',
      itemtype: 'https://schema.org/PropertyValue'
    })
    expect(standard.getTermBinds(item)).toEqual({ itemprop: 'name' })
    expect(standard.getValueBinds(item)).toEqual({ itemprop: 'value' })
    expect(standard.renderItemMeta(item)).toEqual([])

    expect(standard.getItemBinds(emptyItem)).toEqual({})
    expect(standard.getTermBinds(emptyItem)).toEqual({})
    expect(standard.getValueBinds(emptyItem)).toEqual({})
    expect(standard.renderItemMeta(emptyItem)).toEqual([])

    const withColon = new DescriptionsSchema({ schema: true, colon: true })
    expect(withColon.getTermBinds(item)).toEqual({})
    const metaNodes = withColon.renderItemMeta(item)
    expect(metaNodes).toHaveLength(1)
    expect(metaNodes[0]?.type).toBe('meta')
    expect(metaNodes[0]?.props).toMatchObject({
      itemprop: 'name',
      content: 'Material'
    })
  })

  it('respects custom item, itemLabel, and itemValue slots', () => {
    const props: DescriptionsProps = { schema: true, colon: true }

    const withItemSlot = new DescriptionsSchema(props, {
      item: () => 'custom'
    })
    expect(withItemSlot.isItem({ label: 'Weight', value: '5 kg' })).toBe(false)
    expect(withItemSlot.getItemBinds({ label: 'Weight', value: '5 kg' })).toEqual({})

    const withLabelAndValueSlots = new DescriptionsSchema(props, {
      itemLabel: () => 'Weight',
      itemValue: () => '5 kg'
    })
    const bareItem: DescriptionsItem = { label: '' }
    expect(withLabelAndValueSlots.isItem(bareItem)).toBe(true)
    expect(withLabelAndValueSlots.getTermBinds(bareItem)).toEqual({ itemprop: 'name' })
    expect(withLabelAndValueSlots.renderItemMeta(bareItem)).toEqual([])
    expect(withLabelAndValueSlots.getValueBinds(bareItem)).toEqual({ itemprop: 'value' })
  })

  it('returns empty bindings when schema is disabled', () => {
    const disabled = new DescriptionsSchema({ schema: false, colon: true })
    const item: DescriptionsItem = { label: 'Material', value: 'Oak' }

    expect(disabled.getItemBinds(item)).toEqual({})
    expect(disabled.getTermBinds(item)).toEqual({})
    expect(disabled.getValueBinds(item)).toEqual({})
    expect(disabled.renderItemMeta(item)).toEqual([])
  })
})
