// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { createApp, h, nextTick, reactive } from 'vue'

import { TestProductCard } from './testComponents'

const mount = (props: Record<string, unknown>, slots?: Record<string, any>) => {
  const element = document.createElement('div')
  createApp({ render: () => h(TestProductCard, { ...props }, slots) }).mount(element)

  return element
}

const text = (element: Element, name: string) => element.querySelector(`.d1-productCard__${name}`)?.textContent

describe('ProductCard', () => {
  it('composes media, title link, rating, price and buttons', () => {
    const element = mount({
      brand: 'Acme',
      label: 'Chair',
      href: '/chair',
      description: 'Oak',
      stock: 'In stock',
      image: 'chair.png',
      badges: ['New'],
      price: 75,
      priceOld: 100,
      rating: 4,
      ratingCount: 7,
      actionsList: [{ label: 'Buy' }]
    })
    const root = element.querySelector('article')

    expect(root?.getAttribute('aria-labelledby')).toBe(element.querySelector('h3')?.id)
    expect(element.querySelector('h3 a')?.getAttribute('href')).toBe('/chair')
    expect(text(element, 'brand')).toBe('Acme')
    expect(text(element, 'description')).toBe('Oak')
    expect(text(element, 'stock')).toBe('In stock')
    expect(element.querySelector('.d1-productCard__media img')).not.toBeNull()
    expect(element.querySelector('.d1-price__discount')?.textContent).toContain('25')
    expect(element.querySelectorAll('.d1-rating__item')).toHaveLength(5)
    expect(element.querySelector('.d1-productCard__actions button')?.textContent).toBe('Buy')
  })

  it('tells screen readers that the product is unavailable without a visible text', () => {
    expect(text(mount({ label: 'Chair' }), 'status')).toBeUndefined()
    expect(text(mount({ label: 'Chair', unavailable: true }), 'status')).toBe('Unavailable')
    expect(text(mount({ label: 'Chair', unavailable: true, stock: 'Sold out' }), 'status')).toBeUndefined()
  })

  it('adds schema.org microdata only when requested', () => {
    const props = { label: 'Chair', brand: 'Acme', price: 75, currency: 'USD', rating: 4, ratingCount: 7, href: '/chair', image: 'chair.png' }

    expect(mount(props).querySelector('[itemprop], [itemscope]')).toBeNull()

    const element = mount({ ...props, schema: true })
    const content = (name: string) => element.querySelector(`[itemprop="${name}"]`)?.getAttribute('content')

    expect(element.querySelector('article')?.getAttribute('itemtype')).toBe('https://schema.org/Product')
    expect(element.querySelector('h3')?.getAttribute('itemprop')).toBe('name')
    expect(element.querySelector('[itemprop="url"]')?.getAttribute('href')).toBe('/chair')
    expect(element.querySelector('[itemprop="image"]')?.getAttribute('href')).toBe('chair.png')
    expect(content('price')).toBe('75')
    expect(content('priceCurrency')).toBe('USD')
    expect(element.querySelector('[itemprop="availability"]')?.getAttribute('href')).toBe('https://schema.org/InStock')
    expect(content('ratingValue')).toBe('4')
    expect(content('ratingCount')).toBe('7')
  })

  it('leaves out an offer without currency and a rating without reviews', () => {
    const element = mount({ label: 'Chair', price: 75, rating: 4, schema: true })

    expect(element.querySelector('[itemprop="offers"]')).toBeNull()
    expect(element.querySelector('[itemprop="aggregateRating"]')).toBeNull()
  })

  it('shows own buttons in the bottom corner of the media', () => {
    const element = mount({ label: 'Chair' }, { mediaBottomActions: () => h('button', 'Cart') })

    expect(element.querySelector('.d1-cardMedia__bottomActions button')?.textContent).toBe('Cart')
  })

  it('makes the buttons of an unavailable product inert', () => {
    const element = mount({
      label: 'Chair',
      image: 'chair.png',
      unavailable: true,
      actionsList: [{ label: 'Buy' }],
      mediaActionsList: [{ label: 'Like' }]
    }, { mediaBottomActions: () => h('button', 'Cart') })

    for (const part of ['cardMedia__actions', 'cardMedia__bottomActions', 'productCard__actions']) {
      expect(element.querySelector(`.d1-${part}`)?.closest('[inert]')).not.toBeNull()
    }

    expect(mount({ actionsList: [{ label: 'Buy' }] }).querySelector('[inert]')).toBeNull()
  })

  it('omits empty sections', () => {
    const element = mount({ label: 'Chair' })

    for (const name of ['media', 'brand', 'rating', 'price', 'stock', 'actions', 'footer']) {
      expect(element.querySelector(`.d1-productCard__${name}`)).toBeNull()
    }

    expect(element.querySelector('h3 a')).toBeNull()
  })

  it('does not repeat the class of an embedded component on a wrapper', () => {
    const element = mount({
      price: 75,
      rating: 4,
      actionsList: [{ label: 'Buy' }],
      mediaActionsList: [{ label: 'Like' }]
    })

    for (const name of ['productCard__price', 'productCard__rating', 'productCard__actions', 'cardMedia__actions']) {
      expect(element.querySelectorAll(`.d1-${name}`)).toHaveLength(1)
    }
  })

  it('separates clicks over the media from footer clicks', () => {
    const onActions = vi.fn()
    const onMediaActions = vi.fn()
    const element = mount({
      mediaActionsList: [{ label: 'Like' }],
      actionsList: [{ label: 'Buy' }],
      onActions,
      onMediaActions
    })

    element.querySelector<HTMLButtonElement>('.d1-productCard__media button')?.click()
    expect(onMediaActions).toHaveBeenCalledOnce()
    expect(onActions).not.toHaveBeenCalled()

    element.querySelector<HTMLButtonElement>('.d1-productCard__actions button')?.click()
    expect(onActions).toHaveBeenCalledOnce()
  })

  it('exposes slots for every section and for parts of embedded components', () => {
    const slot = (name: string) => () => `slot-${name}`
    const element = mount(
      { price: 75, priceOld: 100, rating: 4 },
      Object.fromEntries([
        'overlay',
        'header',
        'brand',
        'title',
        'stock',
        'footer',
        'actions',
        'default',
        'priceValue',
        'priceDiscount',
        'ratingValue'
      ].map(name => [name, slot(name)]))
    )

    for (const name of ['header', 'brand', 'title', 'stock', 'footer', 'actions']) {
      expect(text(element, name)).toBe(`slot-${name}`)
    }

    expect(element.querySelector('.d1-cardMedia__overlay')?.textContent).toBe('slot-overlay')
    expect(element.querySelector('.d1-price__value')?.textContent).toBe('slot-priceValue')
    expect(element.querySelector('.d1-price__discount')?.textContent).toBe('slot-priceDiscount')
    expect(element.querySelector('.d1-rating__value')?.textContent).toBe('slot-ratingValue')
    expect(element.textContent).toContain('slot-default')
  })

  it('reacts to property changes', async () => {
    const state = reactive<Record<string, unknown>>({ label: 'Chair', price: 75 })
    const element = document.createElement('div')
    createApp({ render: () => h(TestProductCard, { ...state }) }).mount(element)

    state.label = 'Table'
    state.price = 80
    await nextTick()

    expect(text(element, 'title')).toBe('Table')
    expect(element.querySelector('.d1-price__value')?.textContent).toContain('80')
  })

  it('marks its own text parts and embedded components as skeleton', () => {
    const element = mount({ label: 'Chair', brand: 'Acme', price: 75, isSkeleton: true })
    const skeleton = (selector: string) => element.querySelector(selector)?.className

    for (const selector of ['.d1-productCard__title', '.d1-productCard__brand', '.d1-price']) {
      expect(skeleton(selector)).toContain('skeleton')
    }
  })

  it('marks the buttons as skeleton even with shared button attributes', () => {
    const element = mount({
      label: 'Chair',
      isSkeleton: true,
      actionsList: [{ label: 'Buy' }],
      actionsAttrs: { buttonAttrs: { primary: true } }
    })

    expect(element.querySelector('.d1-productCard__actions button')?.getAttribute('data-skeleton')).toBe('true')
  })

  it('hides the brand, the rating and the availability text, also in the microdata', () => {
    const element = mount({ label: 'Chair', brand: 'Acme', rating: 4, ratingCount: 7, stock: 'In stock', brandHide: true, ratingHide: true, stockHide: true, schema: true })

    expect(text(element, 'brand')).toBeUndefined()
    expect(text(element, 'stock')).toBeUndefined()
    expect(element.querySelector('.d1-rating')).toBeNull()
    expect(element.querySelector('[itemprop="brand"], [itemprop="aggregateRating"]')).toBeNull()
  })

  it('takes microdata from the embedded attributes and the first slide', () => {
    const element = mount({
      label: 'Chair',
      schema: true,
      ratingAttrs: { value: 3, count: 2 },
      priceAttrs: { value: 10, currency: 'EUR' },
      carouselAttrs: { list: [{ value: '1', image: 'slide.png' }] }
    })
    const content = (name: string) => element.querySelector(`[itemprop="${name}"]`)?.getAttribute('content')

    expect(content('ratingValue')).toBe('3')
    expect(content('ratingCount')).toBe('2')
    expect(content('price')).toBe('10')
    expect(content('priceCurrency')).toBe('EUR')
    expect(element.querySelector('[itemprop="image"]')?.getAttribute('href')).toBe('slide.png')
  })

  it('does not wrap a slot that renders nothing', () => {
    const element = mount({ label: 'Chair' }, { header: () => [], footer: () => [null], title: () => '' })

    expect(element.querySelector('.d1-productCard__header, .d1-productCard__footer, h3')).toBeNull()
  })

  it('stacks the bottom buttons above the overlay only when both are present', () => {
    const slot = () => 'x'

    expect(mount({ label: 'Chair' }, { overlay: slot }).querySelector('.d1-cardMedia__bottom')).toBeNull()

    const element = mount({ label: 'Chair' }, { overlay: slot, mediaBottomActions: slot })
    const names = [...element.querySelector('.d1-cardMedia__bottom')!.children].map(node => node.className)

    expect(names).toEqual(['d1-cardMedia__bottomActions', 'd1-cardMedia__overlay'])
  })
})
