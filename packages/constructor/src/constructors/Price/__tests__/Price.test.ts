// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { PriceDesign } from '../PriceDesign'
import { PriceInclude } from '../PriceInclude'
import { TestFormattedNumber, TestPrice } from '../../ProductCard/__tests__/testComponents'

const mount = (props: Record<string, unknown>, slots?: Record<string, any>) => {
  const element = document.createElement('div')
  createApp({ render: () => h(TestPrice, { ...props }, slots) }).mount(element)

  return element
}

describe('Price', () => {
  it('renders the current price, the old price and the discount', () => {
    const element = mount({ value: 75, valueOld: 100, currency: 'USD', language: 'en-US', prefix: 'from', suffix: '/ mo' })

    expect(element.querySelector('.d1-price__prefix')?.textContent).toBe('from')
    expect(element.querySelector('.d1-price__value')?.textContent).toBe('$75.00')
    expect(element.querySelector('.d1-price__old')?.textContent).toBe('Old price $100.00')
    expect(element.querySelector('.d1-price__discount')?.textContent).toBe('-25%')
    expect(element.querySelector('.d1-price__suffix')?.textContent).toBe('/ mo')
  })

  it('has no old price or discount without a reduction', async () => {
    const props = reactive<Record<string, unknown>>({ value: 100, language: 'en-US' })
    const element = mount(props)

    expect(element.querySelector('.d1-price__old')).toBeNull()
    expect(element.querySelector('.d1-price__discount')).toBeNull()

    const raised = mount({ value: 100, valueOld: 90, language: 'en-US' })
    await nextTick()

    expect(raised.querySelector('.d1-price__discount')).toBeNull()
  })

  it('shows a zero price', () => {
    expect(mount({ value: 0, language: 'en-US' }).querySelector('.d1-price__value')?.textContent).toBe('0')
  })

  it('announces no old price when an own slot has nothing to show', () => {
    const element = mount({ value: 75 }, { old: () => '' })

    expect(element.textContent).not.toContain('Old price')
  })

  it('is not embedded without a price, but a zero price counts', () => {
    expect(PriceInclude.is({ price: 0 })).toBe(true)
    expect(PriceInclude.is({ price: null as unknown as undefined })).toBe(false)
    expect(PriceInclude.is({ price: '' })).toBe(false)
  })

  it('lets slots replace parts', () => {
    const element = mount(
      { value: 50, valueOld: 100, language: 'en-US' },
      { value: ({ value }: { value: number }) => `custom ${value}`, discount: ({ discount }: { discount: number }) => `save ${discount}` }
    )

    expect(element.querySelector('.d1-price__value')?.textContent).toBe('custom 50')
    expect(element.querySelector('.d1-price__discount')?.textContent).toBe('save 50')
  })

  it('does not call a price free and ignores a negative price', () => {
    const almost = mount({ value: 1, valueOld: 1000, language: 'en-US' })
    const negative = mount({ value: -10, valueOld: 100, language: 'en-US' })

    expect(almost.querySelector('.d1-price__discount')?.textContent).toBe('-99%')
    expect(negative.querySelector('.d1-price__discount')).toBeNull()
  })

  it('shows the old price only when it is higher than the current one', () => {
    for (const valueOld of [500, 750, '', 'N/A']) {
      expect(mount({ value: 750, valueOld }).querySelector('.d1-price__old')).toBeNull()
    }

    expect(mount({ value: 750, valueOld: 751 }).querySelector('.d1-price__old')).not.toBeNull()
  })

  it('emits Offer microdata only when schema is enabled with valid non-negative price and currency', () => {
    expect(mount({ value: 75, currency: 'USD' }).querySelector('[itemprop], [itemscope]')).toBeNull()

    const offer = mount({ value: 0, currency: 'USD', schema: true }).querySelector('.d1-price')
    expect(offer?.getAttribute('itemscope')).toBe('')
    expect(offer?.getAttribute('itemtype')).toBe('https://schema.org/Offer')
    expect(offer?.querySelector('meta[itemprop="price"]')?.getAttribute('content')).toBe('0')
    expect(offer?.querySelector('meta[itemprop="priceCurrency"]')?.getAttribute('content')).toBe('USD')

    for (const props of [
      { value: 75, schema: true },
      { value: -10, currency: 'USD', schema: true },
      { currency: 'USD', schema: true },
      { value: 75, currency: 'USD', schema: true, isSkeleton: true }
    ]) {
      expect(mount(props).querySelector('[itemprop], [itemscope]')).toBeNull()
    }

    const Host = defineComponent({
      setup() {
        return new PriceDesign('d1.price', { value: 49, currency: 'EUR', schema: true }, {
          components: { formattedNumber: TestFormattedNumber }
        }).render()
      }
    })
    const element = document.createElement('div')
    createApp({
      render: () => h(Host, { itemprop: 'offers' })
    }).mount(element)

    const root = element.firstElementChild
    expect(root?.getAttribute('itemprop')).toBe('offers')
    expect(root?.getAttribute('itemtype')).toBe('https://schema.org/Offer')
  })
})
