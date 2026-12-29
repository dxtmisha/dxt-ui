import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef
} from '@dxtmisha/functional'
import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'
import { SkeletonInclude } from '../Skeleton'

import { RatingSchema } from './RatingSchema'

import type { AriaList } from '../../types/ariaTypes'
import type { RatingSlotData, RatingStar, RatingStarState } from './basicTypes'
import type { RatingProps } from './props'
import type { RatingComponents, RatingEmits, RatingSlots } from './types'

/** Rating dependency constructors type / Тип конструкторов зависимостей Rating */
export type RatingConstructors = {
  /** Microdata constructor / Конструктор микроразметки */
  schema: typeof RatingSchema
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
    schema: {
      item: RatingSchema,
      canCreate: () => RatingSchema.is(this.props),
      parameters: () => [
        this.props,
        () => this.getMax(),
        () => this.getValue()
      ]
    },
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
      ?.replace('[value]', this.formatNumber(this.getValue()))
      .replace('[max]', this.formatNumber(this.getMax()))

    return {
      ...AriaStaticInclude.role('img'),
      ...AriaStaticInclude.label(label)
    }
  }

  /** Bindings of the root element / Привязки корневого элемента */
  get binds(): ConstrBind {
    return {
      ...this.callInstance('schema', item => item.binds, {})
    }
  }

  /** State classes of the root element / Классы состояний корневого элемента */
  get classes(): ConstrClassObject {
    return {
      ...this.callInstance('skeleton', item => item.classes, {})
    }
  }

  /** Skeleton classes of the star list / Классы скелетона списка звёзд */
  get listClasses(): ConstrClassObject {
    // Icons are hidden by the skeleton, the row of stars needs its own placeholder
    return this.callInstance(
      'skeleton',
      item => ({ [item.classesSkeleton.classBackground]: Boolean(this.props.isSkeleton) }),
      {}
    ) ?? {}
  }

  /** Data passed to slots / Данные для слотов */
  get slotData(): RatingSlotData {
    return {
      value: this.getValue(),
      max: this.getMax(),
      count: this.props.count
    }
  }

  /**
   * Number of reviews, localized when it is a number.
   *
   * Количество отзывов, локализованное, если это число.
   * @returns text or undefined / текст или undefined
   */
  getCountText(): string | undefined {
    const count = this.props.count

    return typeof count === 'number' ? this.formatNumber(count) : count
  }

  /**
   * Icon of a star by its state.
   *
   * Иконка звезды по её состоянию.
   * @param state fill state / состояние заполнения
   * @returns icon value / значение иконки
   */
  getIcon(state: RatingStarState): RatingProps['iconStar'] {
    switch (state) {
      case 'full':
        return this.props.iconStar
      case 'half':
        return this.props.iconStarHalf
      default:
        return this.props.iconStarEmpty
    }
  }

  /** Number of stars / Количество звёзд */
  getMax(): number {
    const raw = this.props.max ?? 5

    return Number.isFinite(raw) ? Math.max(0, Math.floor(raw)) : 0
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

  /** Value limited to the range from 0 to max / Значение в пределах от 0 до max */
  getValue(): number {
    return Math.min(
      this.getMax(),
      Math.max(0, toNumberOrUndefined(this.props.value) ?? 0)
    )
  }

  /**
   * Localized rating value.
   *
   * Локализованное значение рейтинга.
   * @returns text / текст
   */
  getValueText(): string {
    return this.formatNumber(this.getValue())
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

  /**
   * Formats a number in the current locale with at most one decimal place.
   *
   * Форматирует число в текущей локали, не более одного знака после запятой.
   * @param value number / число
   * @returns text / текст
   */
  protected formatNumber(value: number): string {
    return GeoIntl.getInstance(GeoRef.getLocation().value).number(value, { maximumFractionDigits: 1 })
  }
}
