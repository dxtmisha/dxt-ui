import type { VNode } from 'vue'
import { isFilledOrNumber } from '@dxtmisha/functional'
import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

import { SchemaStaticInclude } from '../../classes/SchemaStaticInclude'

import type { SchemaList, SchemaType } from '../../types/schemaTypes'
import type { RatingProps } from './props'

/**
 * Schema.org microdata for a standalone Rating component (`AggregateRating` or `Rating`).
 *
 * Микроразметка schema.org для самостоятельного компонента Rating (`AggregateRating` или `Rating`).
 */
export class RatingSchema {
  /**
   * Checks whether `AggregateRating` or `Rating` microdata should be emitted.
   *
   * Проверяет, нужно ли выводить микроразметку `AggregateRating` или `Rating`.
   * @param props component properties / свойства компонента
   * @returns true when enabled with valid value, positive max, and valid count when provided / true, если включена с корректным значением, положительным max и валидным count (если передан)
   */
  static is(props: Readonly<RatingProps>): boolean {
    if (
      !props.schema
      || props.isSkeleton
      || toNumberOrUndefined(props.value) === undefined
    ) {
      return false
    }

    const max = Math.max(0, Math.floor(props.max ?? 5))

    if (!Number.isFinite(max) || max <= 0) {
      return false
    }

    if (isFilledOrNumber(props.count)) {
      const count = toNumberOrUndefined(props.count)

      return count !== undefined && count > 0
    }

    return true
  }

  /**
   * Constructor for RatingSchema.
   *
   * Конструктор для RatingSchema.
   * @param props component properties / свойства компонента
   * @param getMax getter returning the maximum rating value / геттер максимального значения рейтинга
   * @param getValue getter returning the clamped rating value / геттер ограниченного значения рейтинга
   */
  constructor(
    protected readonly props: Readonly<RatingProps>,
    protected readonly getMax: () => number,
    protected readonly getValue: () => number
  ) {
  }

  /**
   * Microdata attributes for the root rating element.
   *
   * Атрибуты микроразметки для корневого элемента рейтинга.
   * @returns microdata attributes / атрибуты микроразметки
   */
  get binds(): SchemaList {
    return this.is() ? SchemaStaticInclude.scope(this.getType()) : {}
  }

  /**
   * Whether the microdata is enabled. Placeholder data of the skeleton is not marked up.
   *
   * Выводится ли микроразметка. Временные данные скелетона не размечаются.
   * @returns true when enabled / true, если включена
   */
  is(): boolean {
    return RatingSchema.is(this.props)
  }

  /**
   * Renders hidden meta tags for `ratingValue`, optional `ratingCount`, and `bestRating`.
   *
   * Отрисовывает скрытые мета-теги для `ratingValue`, необязательного `ratingCount` и `bestRating`.
   * @returns array of microdata VNodes / массив VNode микроразметки
   */
  render(): VNode[] {
    if (!this.is()) {
      return []
    }

    return [
      ...SchemaStaticInclude.renderMeta('ratingValue', this.getValue()),
      ...SchemaStaticInclude.renderMeta('ratingCount', this.getCount()),
      ...SchemaStaticInclude.renderMeta('bestRating', this.getMax())
    ]
  }

  /**
   * Positive numeric review count when available.
   *
   * Положительное числовое количество отзывов при наличии.
   * @returns review count or undefined / количество отзывов или undefined
   */
  protected getCount(): number | undefined {
    const count = toNumberOrUndefined(this.props.count)

    return count !== undefined && count > 0 ? count : undefined
  }

  /**
   * Resolves schema.org item type (`AggregateRating` with positive count, otherwise `Rating`).
   *
   * Определяет тип объекта schema.org (`AggregateRating` при положительном count, иначе `Rating`).
   * @returns schema.org type / тип schema.org
   */
  protected getType(): SchemaType {
    return this.getCount() !== undefined ? 'AggregateRating' : 'Rating'
  }
}
