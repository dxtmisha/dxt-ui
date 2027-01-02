import {
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import type { PlatePropsBasic } from './props'
import type {
  PlateComponents,
  PlateEmits,
  PlateSlots
} from './types'

/** Plate dependency constructors type / Тип конструкторов зависимостей Plate */
export type PlateConstructors = {
  // No subordinate constructors / Нет дочерних конструкторов
}

/**
 * Base class for working with the Plate component.
 * Resolves the root tag of a backing plate for content placed over images.
 *
 * Базовый класс для работы с компонентом Plate.
 * Определяет корневой тег подложки для содержимого, размещаемого поверх изображений.
 */
export class Plate extends DesignLogicAbstract<
  HTMLDivElement,
  PlateComponents,
  PlateEmits,
  PlateSlots,
  PlatePropsBasic,
  PlateConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<PlateConstructors> = {}

  /**
   * Returns the root tag name.
   *
   * Возвращает название корневого тега.
   * @returns tag name / название тега
   */
  get tag(): string {
    return this.props.tag?.trim() || 'div'
  }
}
