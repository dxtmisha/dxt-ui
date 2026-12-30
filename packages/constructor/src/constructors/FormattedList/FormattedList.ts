import {
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef,
  isFilled
} from '@dxtmisha/functional'

import type { FormattedListProps } from './props'
import type { FormattedListComponents, FormattedListEmits, FormattedListSlots } from './types'

/** FormattedList dependency constructors type / Тип конструкторов зависимостей FormattedList */
export type FormattedListConstructors = {}

/**
 * Class for displaying a list of items by the rules of the language.
 *
 * Класс для отображения перечня по правилам языка.
 */
export class FormattedList extends DesignLogicAbstract<
  HTMLSpanElement,
  FormattedListComponents,
  FormattedListEmits,
  FormattedListSlots,
  FormattedListProps,
  FormattedListConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FormattedListConstructors> = {}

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
    const items = this.props.value?.filter(item => isFilled(item)) ?? []
    const raw = items.join(', ')

    if (this.props.formatting === false) {
      return raw
    }

    if (!items.length) {
      return this.props.valueInvalid ?? ''
    }

    if (!this.isMounted.value) {
      return raw
    }

    const { type, format } = this.props

    return this.getIntl().list(items, { type, style: format })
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
