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
})
