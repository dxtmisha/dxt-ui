import {
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'
import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'
import { SkeletonInclude } from '../Skeleton'

import type { AriaList } from '../../types/ariaTypes'
import type { RatingSlotData, RatingStar, RatingStarState } from './basicTypes'
import type { RatingProps } from './props'
import type { RatingComponents, RatingEmits, RatingSlots } from './types'

/** Rating dependency constructors type / Тип конструкторов зависимостей Rating */
export type RatingConstructors = {
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Text manager constructor / Конструктор менеджера текста */
  text: typeof TextInclude
}

/**
 * Rating orchestrator: star list, value and number of reviews.
 *
 * Оркестратор Rating: список звёзд, значение и количество отзывов.
 */
export class Rating extends DesignLogicAbstract<
  HTMLDivElement,
  RatingComponents,
  RatingEmits,
  RatingSlots,
  RatingProps,
  RatingConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<RatingConstructors> = {
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classText']
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /** ARIA attributes of the star list / ARIA-атрибуты списка звёзд */
  get aria(): AriaList {
    const label = this.i('text').rating
      ?.replace('[value]', String(this.getValue()))
      .replace('[max]', String(this.getMax()))

    return {
      role: 'img',
      ...AriaStaticInclude.label(label)
    }
  }

  /** State classes of the root element / Классы состояний корневого элемента */
  get classes(): ConstrClassObject {
    return {
      ...this.callInstance('skeleton', item => item.classes, {})
    }
  }

  /** Data passed to slots / Данные для слотов */
  get slotData(): RatingSlotData {
    return {
      value: this.getValue(),
      max: this.getMax(),
      count: this.props.count
    }
  }

  /** Number of stars / Количество звёзд */
  getMax(): number {
    return Math.max(0, Math.floor(this.props.max ?? 5))
  }

  /** Value limited to the range from 0 to max / Значение в пределах от 0 до max */
  getValue(): number {
    return Math.min(
      this.getMax(),
      Math.max(0, toNumberOrUndefined(this.props.value) ?? 0)
    )
  }

  /**
   * Stars with their fill state.
   *
   * Звёзды с состоянием заполнения.
   * @returns list of stars / список звёзд
   */
  getStars(): RatingStar[] {
    const value = this.getValue()

    return Array.from({ length: this.getMax() }, (_, index) => {
      const fill = Math.min(1, Math.max(0, value - index))

      return {
        index,
        state: this.getState(fill),
        fill
      }
    })
  }

  /**
   * Icon of a star by its state.
   *
   * Иконка звезды по её состоянию.
   * @param state fill state / состояние заполнения
   * @returns icon value / значение иконки
   */
  getIcon(state: RatingStarState) {
    switch (state) {
      case 'full':
        return this.props.iconStar
      case 'half':
        return this.props.iconStarHalf
      default:
        return this.props.iconStarEmpty
    }
  }

  /**
   * Fill state rounded to a half.
   *
   * Состояние заполнения с округлением до половины.
   * @param fill fill from 0 to 1 / заполнение от 0 до 1
   * @returns fill state / состояние заполнения
   */
  protected getState(fill: number): RatingStarState {
    if (fill >= 0.75) {
      return 'full'
    }

    return fill >= 0.25 ? 'half' : 'empty'
  }
}
