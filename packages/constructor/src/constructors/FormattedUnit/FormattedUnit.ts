import {
  type ConstrItems,
  DesignLogicAbstract,
  GeoRef,
  GeoUnit,
  isFilled,
  isNull
} from '@dxtmisha/functional'
import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

import type { FormattedUnitProps } from './props'
import type { FormattedUnitComponents, FormattedUnitEmits, FormattedUnitSlots } from './types'

/** FormattedUnit dependency constructors type / Тип конструкторов зависимостей FormattedUnit */
export type FormattedUnitConstructors = {}

/**
 * Class for managing unit formatting and automatic conversions.
 * Formats measurement values with locale-based unit conversion via `GeoUnit` and reactive `GeoRef`.
 *
 * Класс для управления логикой форматирования единиц измерения и автоматической конвертации.
 * Форматирует значения величин с региональной конвертацией единиц измерения через `GeoUnit` и реактивный `GeoRef`.
 */
export class FormattedUnit extends DesignLogicAbstract<
  HTMLSpanElement,
  FormattedUnitComponents,
  FormattedUnitEmits,
  FormattedUnitSlots,
  FormattedUnitProps,
  FormattedUnitConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FormattedUnitConstructors> = {}

  /**
   * Returns the formatted string value according to locale and unit conversion settings.
   * A value that is not a number is replaced with `valueInvalid` while formatting is enabled.
   *
   * Возвращает отформатированное строковое значение с учётом настроек локали и конвертации единиц измерения.
   * Значение, не являющееся числом, заменяется на `valueInvalid`, пока форматирование включено.
   * @returns formatted value / отформатированное значение
   */
  get item(): string {
    const value = this.props.value

    if (this.props.formatting === false) {
      return isNull(value) ? '' : value.toString()
    }

    if (isNull(value) || toNumberOrUndefined(value) === undefined) {
      return this.props.valueInvalid ?? ''
    }

    const unitKey = this.props.unit

    if (isFilled(unitKey)) {
      return this.getUnit().format(value, unitKey)
    }

    return value.toString()
  }

  /**
   * Returns the GeoUnit instance for the configured language or reactive global locale.
   *
   * Возвращает экземпляр GeoUnit для указанного языка или реактивной глобальной локали.
   * @returns GeoUnit formatter instance / экземпляр форматировщика GeoUnit
   */
  protected getUnit(): GeoUnit {
    return GeoUnit.getInstance(
      isFilled(this.props.language)
        ? this.props.language
        : GeoRef.getLocation().value
    )
  }
}
