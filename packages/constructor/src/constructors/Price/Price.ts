import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef,
  isFilled
} from '@dxtmisha/functional'
import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

import { TextInclude } from '../../classes/TextInclude'
import { FormattedNumberInclude } from '../FormattedNumber'
import { SkeletonInclude } from '../Skeleton'

import { PriceSchema } from './PriceSchema'

import type { PriceSlotData } from './basicTypes'
import type { PriceProps } from './props'
import type { PriceComponents, PriceEmits, PriceSlots } from './types'

/** Price dependency constructors type / Тип конструкторов зависимостей Price */
export type PriceConstructors = {
  /** Microdata constructor / Конструктор микроразметки */
  schema: typeof PriceSchema
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Text manager constructor / Конструктор менеджера текста */
  text: typeof TextInclude
  /** Current price constructor / Конструктор текущей цены */
  value: typeof FormattedNumberInclude
  /** Old price constructor / Конструктор старой цены */
  valueOld: typeof FormattedNumberInclude
}

/**
 * Price orchestrator: current price, old price and discount.
 *
 * Оркестратор Price: текущая цена, старая цена и скидка.
 */
export class Price extends DesignLogicAbstract<
  HTMLDivElement,
  PriceComponents,
  PriceEmits,
  PriceSlots,
  PriceProps,
  PriceConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<PriceConstructors> = {
    schema: {
      item: PriceSchema,
      canCreate: () => PriceSchema.is(this.props),
      parameters: () => [this.props]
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
    },
    value: {
      item: FormattedNumberInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getFormatting(this.props.value),
        'formattedNumber'
      ]
    },
    valueOld: {
      item: FormattedNumberInclude,
      parameters: () => [
        () => ({ formattedNumberAttrs: this.props.valueOldAttrs }),
        this.naming,
        this.components,
        () => this.getFormatting(this.props.valueOld),
        'formattedNumberOld'
      ]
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
      [this.naming.getStatusClass('discount')]: this.hasOld(),
      ...this.callInstance('skeleton', item => item.classes, {})
    }
  }

  /** Data passed to slots / Данные для слотов */
  get slotData(): PriceSlotData {
    return {
      value: this.props.value,
      valueOld: this.props.valueOld,
      currency: this.props.currency,
      discount: this.getDiscount()
    }
  }

  /**
   * Whether the old price is higher than the current one. A lower or equal price is not shown,
   * a struck through price reads as "it used to cost more".
   *
   * Выше ли старая цена, чем текущая. Меньшая или равная цена не показывается:
   * зачёркнутая цена читается как «раньше было дороже».
   */
  hasOld(): boolean {
    const value = toNumberOrUndefined(this.props.value)
    const valueOld = toNumberOrUndefined(this.props.valueOld)

    return value !== undefined
      && valueOld !== undefined
      && valueOld > value
  }

  /**
   * Discount in whole percent, calculated from the old and current price.
   *
   * Скидка в целых процентах, вычисленная по старой и текущей цене.
   * @returns percent or undefined when there is no discount / проценты или undefined, если скидки нет
   */
  getDiscount(): number | undefined {
    const value = toNumberOrUndefined(this.props.value)
    const valueOld = toNumberOrUndefined(this.props.valueOld)

    if (
      value === undefined
      || valueOld === undefined
      || value < 0
      || valueOld <= value
    ) {
      return undefined
    }

    const discount = Math.round((valueOld - value) / valueOld * 100)

    // 100% means free, so a price above zero is never rounded up to it
    return (value > 0 ? Math.min(discount, 99) : discount) || undefined
  }

  /**
   * Localized discount text, e.g. "-25%".
   *
   * Локализованный текст скидки, например "-25%".
   * @returns discount text or undefined / текст скидки или undefined
   */
  getDiscountText(): string | undefined {
    const discount = this.getDiscount()

    if (discount === undefined) {
      return undefined
    }

    return GeoIntl.getInstance(
      isFilled(this.props.language)
        ? this.props.language
        : GeoRef.getLocation().value
    ).percent(-discount / 100, { minimumFractionDigits: 0, maximumFractionDigits: 0 })
  }

  /**
   * Label of the old price for screen readers.
   *
   * Подпись старой цены для программ чтения с экрана.
   * @returns label / подпись
   */
  getOldLabel(): string | undefined {
    return this.i('text').priceOld
  }

  /**
   * Properties of an embedded formatted number.
   *
   * Свойства встроенного форматированного числа.
   * @param value number to format / число для форматирования
   * @returns properties / свойства
   */
  protected getFormatting(value: PriceProps['value']): Pick<PriceProps, 'value' | 'currency' | 'language'> {
    return {
      value,
      currency: this.props.currency,
      language: this.props.language
    }
  }
}
