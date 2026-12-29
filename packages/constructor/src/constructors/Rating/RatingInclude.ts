import { getObjectNoUndefined, isFilledOrNumber } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { RatingPropsInclude } from './basicTypes'
import type { RatingProps } from './props'
import type { RatingExpose, RatingSlots } from './types'

/**
 * Embeds the Rating component into other components.
 *
 * Подключает компонент Rating внутри других компонентов.
 */
export class RatingInclude extends ComponentIncludeAbstract<
  RatingPropsInclude,
  RatingProps,
  RatingExpose,
  RatingSlots
> {
  /**
   * Checks whether a rating is specified. Zero is a valid rating.
   *
   * Проверяет, задан ли рейтинг. Ноль — допустимый рейтинг.
   * @param props input properties / входные свойства
   * @returns true if the rating should be shown / true, если рейтинг нужно показать
   */
  static is(props?: RatingPropsInclude): boolean {
    return isFilledOrNumber(props?.rating)
      || isFilledOrNumber(props?.ratingAttrs?.value)
  }

  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'rating'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'ratingAttrs'
  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false

  /** Whether the rating should be displayed / Нужно ли отображать рейтинг */
  override get is(): boolean {
    return RatingInclude.is(this.getProps())
  }

  /** Properties built from the parent / Свойства, собранные из родителя */
  protected override getExtra(): Partial<RatingProps> {
    const props = this.getProps()

    return {
      ...super.getExtra(),
      ...getObjectNoUndefined({
        value: props.rating,
        count: props.ratingCount
      })
    }
  }
}
