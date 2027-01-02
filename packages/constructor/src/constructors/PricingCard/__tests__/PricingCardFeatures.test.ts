import { describe, expect, it } from 'vitest'

import { PricingCardFeatures } from '../PricingCardFeatures'

describe('PricingCardFeatures', () => {
  it('brings features to one form and drops empty ones', () => {
    const features = new PricingCardFeatures({
      features: ['One', '', { label: 'Two', included: false }, { label: '' }]
    })

    expect(features.getList()).toEqual([
      { label: 'One', included: true, index: 0 },
      { label: 'Two', included: false, index: 1 }
    ])
  })

  it('returns an empty list without features', () => {
    expect(new PricingCardFeatures({}).getList()).toEqual([])
  })
})
