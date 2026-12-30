import {
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef,
  isFilled,
  isNull
} from '@dxtmisha/functional'
import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

import type { FormattedPluralProps } from './props'
import type { FormattedPluralComponents, FormattedPluralEmits, FormattedPluralSlots } from './types'

/** FormattedPlural dependency constructors type / Тип конструкторов зависимостей FormattedPlural */
export type FormattedPluralConstructors = {}

/**
 * Class for displaying a number with a word in the matching plural form.
 *
 * Класс для отображения числа со словом в нужной форме множественного числа.
 */
export class FormattedPlural extends DesignLogicAbstract<
  HTMLSpanElement,
  FormattedPluralComponents,
  FormattedPluralEmits,
  FormattedPluralSlots,
  FormattedPluralProps,
  FormattedPluralConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FormattedPluralConstructors> = {}

  /**
   * Returns the formatted string. An empty or invalid value is replaced with `valueInvalid`
   * while formatting is enabled. On the server and until mounted on the client, the value is
   * returned as it is, so that the server and client markup match.
   *
   * Возвращает отформатированную строку. Пустое или неверное значение заменяется на `valueInvalid`,
   * пока форматирование включено. На сервере и до монтирования на клиенте значение возвращается
   * как есть, чтобы разметка сервера и клиента совпадала.
   * @returns formatted value / отформатированное значение
   */
  get item(): string {
    const value = this.props.value
    const raw = isNull(value) ? '' : value.toString()

    if (this.props.formatting === false) {
      return raw
    }

    if (isNull(value) || toNumberOrUndefined(value) === undefined) {
      return this.props.valueInvalid ?? ''
    }

    if (!this.isMounted.value) {
      return raw
    }

    return this.getIntl().plural(value, this.props.words ?? '')
  }

  /**
   * Returns the GeoIntl instance for the configured language or reactive global locale.
   *
   * Возвращает экземпляр GeoIntl для указанного языка или реактивной глобальной локали.
   * @returns GeoIntl formatter instance / экземпляр форматировщика GeoIntl
   */
  protected getIntl(): GeoIntl {
    return GeoIntl.getInstance(
      isFilled(this.props.language)
        ? this.props.language
        : GeoRef.getLocation().value
    )
  }
}
