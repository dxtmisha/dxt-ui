import {
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef,
  isFilled
} from '@dxtmisha/functional'

import type { FormattedNameProps } from './props'
import type { FormattedNameComponents, FormattedNameEmits, FormattedNameSlots } from './types'

/** FormattedName dependency constructors type / Тип конструкторов зависимостей FormattedName */
export type FormattedNameConstructors = {}

/**
 * Class for displaying a full name in the order accepted in the country.
 *
 * Класс для отображения полного имени в порядке, принятом в стране.
 */
export class FormattedName extends DesignLogicAbstract<
  HTMLSpanElement,
  FormattedNameComponents,
  FormattedNameEmits,
  FormattedNameSlots,
  FormattedNameProps,
  FormattedNameConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FormattedNameConstructors> = {}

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
    const { first, last, surname } = this.props
    const raw = [first, surname, last].filter(part => isFilled(part)).join(' ')

    if (this.props.formatting === false) {
      return raw
    }

    if (!raw.trim()) {
      return this.props.valueInvalid ?? ''
    }

    if (!this.isMounted.value) {
      return raw
    }

    // A missing part leaves an extra space
    return this.getIntl()
      .fullName(last?.trim() ?? '', first?.trim() ?? '', surname?.trim(), this.props.short)
      .replace(/\s+/g, ' ')
      .trim()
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
