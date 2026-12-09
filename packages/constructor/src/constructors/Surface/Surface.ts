import {
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { CellInclude, type CellSlotsInclude } from '../Cell'

import type { SurfaceProps } from './props'
import type {
  SurfaceComponents,
  SurfaceEmits,
  SurfaceSlots
} from './types'

/** Surface dependency constructors type / Тип конструкторов зависимостей Surface */
export type SurfaceConstructors = {
  /** Cell header constructor / Конструктор ячейки заголовка */
  cell: typeof CellInclude
}

/**
 * Base class for working with the Surface component.
 * Coordinates the panel container and optional Cell header.
 *
 * Базовый класс для работы с компонентом Surface.
 * Координирует контейнер панели и опциональный заголовок Cell.
 */
export class Surface extends DesignLogicAbstract<
  HTMLDivElement,
  SurfaceComponents,
  SurfaceEmits,
  SurfaceSlots,
  SurfaceProps,
  SurfaceConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<SurfaceConstructors> = {
    cell: {
      item: CellInclude,
      canCreate: () => CellInclude.is(this.props, this.getCellSlots()),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          class: this.naming.getSubClass('head')
        })
      ]
    }
  }

  /**
   * Root HTML tag name.
   *
   * Имя корневого HTML-тега.
   * @returns tag name / название тега
   */
  get tag(): string {
    return this.props.tag || 'div'
  }

  /**
   * Returns slots forwarded to Cell, excluding Surface's `default` content slot.
   *
   * Возвращает слоты, передаваемые в Cell, исключая основной слот содержимого `default` панели.
   * @returns cell slots object / объект слотов ячейки
   */
  protected getCellSlots(): CellSlotsInclude | undefined {
    if (!this.slots) {
      return undefined
    }

    return {
      label: this.slots.label,
      description: this.slots.description,
      caption: this.slots.caption,
      trailing: this.slots.trailing,
      body: this.slots.body
    }
  }
}
