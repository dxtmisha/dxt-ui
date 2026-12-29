// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { createApp, h } from 'vue'

import { TestRating } from '../../ProductCard/__tests__/testComponents'

const mount = (props: Record<string, unknown>, slots?: Record<string, any>) => {
  const element = document.createElement('div')
  createApp({ render: () => h(TestRating, props, slots) }).mount(element)

  return element
}

describe('Rating', () => {
  it('renders full, half and empty stars with an accessible label', () => {
    const element = mount({ value: 3.5, count: 12 })

    expect([...element.querySelectorAll('.d1-rating__item')].map(item => item.textContent))
      .toEqual(['star', 'star', 'star', 'star_half', 'star_outline'])
    expect(element.querySelector('.d1-rating__list')?.getAttribute('aria-label')).toBe('Rating 3.5 out of 5')
    expect(element.querySelector('.d1-rating__value')?.textContent).toBe('3.5')
    expect(element.querySelector('.d1-rating__count')?.textContent).toBe('12')
  })

  it('limits the value and supports a zero rating', () => {
    expect(mount({ value: 9 }).querySelector('.d1-rating__value')?.textContent).toBe('5')
    expect(mount({ value: 0 }).querySelector('.d1-rating__value')?.textContent).toBe('0')
  })

  it('shows one decimal place at most', () => {
    const element = mount({ value: 4.6666667 })

    expect(element.querySelector('.d1-rating__value')?.textContent).toBe('4.7')
    expect(element.querySelector('.d1-rating__list')?.getAttribute('aria-label')).toBe('Rating 4.7 out of 5')
  })

  it('passes star data to the item slot', () => {
    const element = mount({ value: 1, max: 2 }, { item: ({ state }: { state: string }) => state })

    expect([...element.querySelectorAll('.d1-rating__item')].map(item => item.textContent))
      .toEqual(['full', 'empty'])
  })

  it('emits AggregateRating with positive count and Rating without count only when schema is valid', () => {
    expect(mount({ value: 4.5, count: 12 }).querySelector('[itemprop], [itemscope]')).toBeNull()

    const aggregate = mount({ value: 4.5, count: 12, schema: true }).querySelector('.d1-rating')
    expect(aggregate?.getAttribute('itemscope')).toBe('')
    expect(aggregate?.getAttribute('itemtype')).toBe('https://schema.org/AggregateRating')
    expect(aggregate?.querySelector('meta[itemprop="ratingValue"]')?.getAttribute('content')).toBe('4.5')
    expect(aggregate?.querySelector('meta[itemprop="ratingCount"]')?.getAttribute('content')).toBe('12')
    expect(aggregate?.querySelector('meta[itemprop="bestRating"]')?.getAttribute('content')).toBe('5')

    const single = mount({ value: 0, schema: true }).querySelector('.d1-rating')
    expect(single?.getAttribute('itemtype')).toBe('https://schema.org/Rating')
    expect(single?.querySelector('meta[itemprop="ratingValue"]')?.getAttribute('content')).toBe('0')
    expect(single?.querySelector('meta[itemprop="ratingCount"]')).toBeNull()
    expect(single?.querySelector('meta[itemprop="bestRating"]')?.getAttribute('content')).toBe('5')

    const clamped = mount({ value: 9, max: 5, schema: true }).querySelector('.d1-rating')
    expect(clamped?.querySelector('meta[itemprop="ratingValue"]')?.getAttribute('content')).toBe('5')

    for (const props of [
      { value: 4, count: 0, schema: true },
      { value: 4, count: -1, schema: true },
      { schema: true },
      { value: 4, max: 0, schema: true },
      { value: 4, max: Number.NaN, schema: true },
      { value: 4, max: Number.POSITIVE_INFINITY, schema: true },
      { value: 4, count: 5, schema: true, isSkeleton: true }
    ]) {
      expect(mount(props).querySelector('[itemprop], [itemscope]')).toBeNull()
    }
  })
})
