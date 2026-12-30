import {
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef,
  isFilled,
  isNull
} from '@dxtmisha/functional'
import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

import type { FormattedFileSizeProps } from './props'
import type { FormattedFileSizeComponents, FormattedFileSizeEmits, FormattedFileSizeSlots } from './types'

/** FormattedFileSize dependency constructors type / Тип конструкторов зависимостей FormattedFileSize */
export type FormattedFileSizeConstructors = {}

/**
 * Class for displaying a file size.
 *
 * Класс для отображения размера файла.
 */
export class FormattedFileSize extends DesignLogicAbstract<
  HTMLSpanElement,
  FormattedFileSizeComponents,
  FormattedFileSizeEmits,
  FormattedFileSizeSlots,
  FormattedFileSizeProps,
  FormattedFileSizeConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FormattedFileSizeConstructors> = {}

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

    const size = toNumberOrUndefined(value)

    if (size === undefined) {
      return this.props.valueInvalid ?? ''
    }

    if (!this.isMounted.value) {
      return raw
    }

    return this.getIntl().sizeFile(size, this.props.unit)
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
