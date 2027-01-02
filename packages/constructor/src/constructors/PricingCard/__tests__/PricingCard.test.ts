// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { type App, createApp, h, nextTick, reactive } from 'vue'

import { TestPricingCard } from './testComponents'

let app: App | undefined

const mount = (props: Record<string, unknown>, slots?: Record<string, any>) => {
  const element = document.createElement('div')
  app = createApp({ render: () => h(TestPricingCard, { ...props }, slots) })
  app.mount(element)

  return element
}

const find = (element: Element, name: string) => element.querySelector(`.d1-pricingCard__${name}`)

describe('PricingCard', () => {
  afterEach(() => {
    app?.unmount()
    app = undefined
    vi.restoreAllMocks()
  })

  it('renders the plan name, the badge, the price with its period and the buttons', () => {
    const onActions = vi.fn()
    const element = mount({
      label: 'Pro',
      badge: 'Popular',
      description: 'For teams',
      price: 12,
      currency: 'USD',
      period: '/ month',
      actionsList: [{ label: 'Choose' }],
      onActions
    })

    expect(find(element, 'label')?.tagName).toBe('H3')
    expect(element.querySelector('article')?.getAttribute('aria-labelledby')).toBe(find(element, 'label')?.id)
    // The badge follows the name in the reading order
    expect([...find(element, 'header')!.children].map(node => node.textContent)).toEqual(['Pro', 'Popular'])
    expect(element.querySelector('.d1-price__suffix')?.textContent).toBe('/ month')
    element.querySelector('button')?.click()
    expect(onActions).toHaveBeenCalledOnce()
  })

  it('names a missing feature by text and not only by its icon', () => {
    const element = mount({ features: ['1 project', { label: 'Support', included: false }] })
    const items = [...element.querySelectorAll('li')]

    expect(element.querySelector('ul')?.getAttribute('role')).toBe('list')
    expect(items.map(item => item.querySelector('i')?.textContent)).toEqual(['check', 'close'])
    expect(items[0]?.querySelector('.d1-pricingCard__status')).toBeNull()
    expect(items[1]?.querySelector('.d1-pricingCard__status')?.textContent).toBe('Not included: ')
    expect(items[1]?.className).toContain('item--excluded')
  })

  it('omits empty parts', () => {
    const element = mount({ features: [] })

    for (const name of ['header', 'description', 'price', 'features', 'extra', 'actions']) {
      expect(find(element, name)).toBeNull()
    }
  })

  it('fills the parts from slots', () => {
    const element = mount({ features: ['One'] }, {
      feature: ({ label }: { label: string }) => `${label}!`,
      price: () => 'Free',
      default: () => 'note',
      actions: () => 'button'
    })

    expect(find(element, 'text')?.textContent).toBe('One!')
    expect(find(element, 'price')?.textContent).toBe('Free')
    expect(find(element, 'extra')?.textContent).toBe('note')
    expect(find(element, 'actions')?.textContent).toBe('button')
  })

  it('reacts to property changes and marks its texts as skeleton', async () => {
    const state = reactive<Record<string, unknown>>({ label: 'Pro', features: ['One'], isSkeleton: true })
    const element = document.createElement('div')
    app = createApp({ render: () => h(TestPricingCard, { ...state }) })
    app.mount(element)

    expect(find(element, 'text')?.className).toContain('skeleton')

    state.features = ['One', 'Two']
    await nextTick()
    expect(element.querySelectorAll('li')).toHaveLength(2)
  })
})
