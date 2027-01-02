import { isArray, isFilled, isString } from '@dxtmisha/functional'

import type { PricingCardFeatureItem } from './basicTypes'
import type { PricingCardProps } from './props'

/**
 * Prepares the list of plan features.
 *
 * Подготавливает список возможностей тарифа.
 */
export class PricingCardFeatures {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<PricingCardProps>
  ) {
  }

  /**
   * Returns features in one form, without empty ones.
   *
   * Возвращает возможности в едином виде, без пустых.
   * @returns list of features / список возможностей
   */
  getList(): PricingCardFeatureItem[] {
    const features = this.props.features

    if (!isArray(features)) {
      return []
    }

    return features
      .map(feature => isString(feature) ? { label: feature } : feature)
      .filter(feature => isFilled(feature?.label))
      .map((feature, index) => ({
        label: feature.label,
        included: feature.included !== false,
        index
      }))
  }
}
