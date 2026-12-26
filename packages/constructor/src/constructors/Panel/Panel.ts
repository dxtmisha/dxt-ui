import {
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import type { PanelPropsBasic } from './props'
import type {
  PanelComponents,
  PanelEmits,
  PanelSlots
} from './types'

/** Panel dependency constructors type / Тип конструкторов зависимостей Panel */
export type PanelConstructors = {
  // No subordinate constructors / Нет дочерних конструкторов
}

/**
 * Base class for working with the Panel component.
 * Resolves the root tag of a padded container for arbitrary slot content.
 *
 * Базовый класс для работы с компонентом Panel.
 * Определяет корневой тег контейнера с отступами для произвольного содержимого слота.
 */
export class Panel extends DesignLogicAbstract<
  HTMLDivElement,
  PanelComponents,
  PanelEmits,
  PanelSlots,
  PanelPropsBasic,
  PanelConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<PanelConstructors> = {}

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
