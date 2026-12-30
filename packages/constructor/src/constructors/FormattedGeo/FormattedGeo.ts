import {
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef,
  isFilled
} from '@dxtmisha/functional'

import type { FormattedGeoProps } from './props'
import type { FormattedGeoComponents, FormattedGeoEmits, FormattedGeoSlots } from './types'

/** Country code, or a locale with a region: "VN", "419", "vi-VN", "zh-Hant-TW" / Код страны или локаль с регионом */
const COUNTRY_CODE = /^(?:[a-z]{2,3}(?:[-_][a-z]{4})?[-_])?([a-z]{2}|\d{3})$/i
/** Language code with an optional script and region: "vi", "zh-Hant", "en-US" / Код языка с необязательными письменностью и регионом */
const LANGUAGE_CODE = /^([a-z]{2,3})(?:[-_]([a-z]{4}))?(?:[-_](?:[a-z]{2}|\d{3}))?$/i

/** Currency code: "USD" / Код валюты */
const CURRENCY_CODE = /^[a-z]{3}$/i

/** FormattedGeo dependency constructors type / Тип конструкторов зависимостей FormattedGeo */
export type FormattedGeoConstructors = {}

/**
 * Class for displaying the name of a country, a language or a currency by its code.
 * Names are taken from `GeoIntl` in the language set by the props or the reactive `GeoRef`.
 *
 * Класс для отображения названия страны, языка или валюты по коду.
 * Названия берутся из `GeoIntl` на языке из свойств или из реактивного `GeoRef`.
 */
export class FormattedGeo extends DesignLogicAbstract<
  HTMLSpanElement,
  FormattedGeoComponents,
  FormattedGeoEmits,
  FormattedGeoSlots,
  FormattedGeoProps,
  FormattedGeoConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FormattedGeoConstructors> = {}

  /**
   * Returns the name of the country, the language or the currency. A code that has no name is replaced
   * with `valueInvalid` while formatting is enabled. On the server and until mounted on the client,
   * the value is returned as it is, so that the server and client markup match.
   *
   * Возвращает название страны, языка или валюты. Код, для которого нет названия, заменяется
   * на `valueInvalid`, пока форматирование включено. На сервере и до монтирования на клиенте значение
   * возвращается как есть, чтобы разметка сервера и клиента совпадала.
   * @returns name / название
   */
  get item(): string {
    const value = this.props.value

    if (this.props.formatting === false) {
      return value ?? ''
    }

    const code = this.getCode()

    if (code) {
      // The names of the server and of the browser may differ
      if (!this.isMounted.value) {
        return value ?? ''
      }

      const type = this.getDisplayType()
      // With `fallback: 'none'` an unknown code comes back unchanged
      const name = this.getIntl().display(code, { type, fallback: 'none' })

      if (name !== code) {
        return name
      }
    }

    return this.props.valueInvalid ?? ''
  }

  /**
   * Type of the `Intl.DisplayNames` that matches the selected type.
   *
   * Тип `Intl.DisplayNames`, соответствующий выбранному типу.
   * @returns type of display names / тип отображаемых названий
   */
  protected getDisplayType(): Intl.DisplayNamesType {
    switch (this.props.type) {
      case 'currency':
        return 'currency'
      case 'language':
        return 'language'
      default:
        return 'region'
    }
  }

  /**
   * Extracts the part of the value that the selected type needs: the region of a locale
   * for a country, the language and its script for a language, the code itself for a currency.
   *
   * Извлекает из значения нужную выбранному типу часть: регион локали для страны,
   * язык и письменность для языка, сам код для валюты.
   * @returns code or undefined when the value is not a code / код или undefined, если значение не является кодом
   */
  protected getCode(): string | undefined {
    const value = this.props.value?.trim()

    if (!value) {
      return undefined
    }

    if (this.props.type === 'language') {
      const [, language, script] = LANGUAGE_CODE.exec(value) ?? []

      return script ? `${language}-${script}` : language
    }

    if (this.props.type === 'currency') {
      return CURRENCY_CODE.exec(value)?.[0].toUpperCase()
    }

    return COUNTRY_CODE.exec(value)?.[1]?.toUpperCase()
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
