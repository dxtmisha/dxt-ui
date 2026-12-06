// ai-none

import { isFunction, type ConstrEmit } from '@dxtmisha/functional'

import type { CropAreaPosition } from './CropAreaPosition'
import type { CropAreaDirection, CropAreaEventParameters } from './basicTypes'
import type { CropAreaEmits } from './types'

/**
 * Class managing event emissions for CropArea.
 * Lazily resolves the active coordinator snapshot from CropAreaPosition and dispatches typed resize payloads when an emits handler is provided.
 *
 * Класс, управляющий испусканием событий для CropArea.
 * Лениво получает текущие координаты из CropAreaPosition и отправляет типизированные параметры события resize при наличии обработчика emits.
 */
export class CropAreaEmit {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param position getter returning position coordinator manager / функция, возвращающая менеджер координат позиции
   * @param emits event emitter function / функция испускания событий
   */
  constructor(
    protected readonly position: () => CropAreaPosition,
    protected readonly emits?: ConstrEmit<CropAreaEmits>
  ) {
  }

  /**
   * Emits the resize event with current parameters.
   *
   * Испускает событие изменения размера с текущими параметрами.
   * @param direction interaction direction / направление взаимодействия
   * @param value updated single coordinate value / обновленное значение отдельной координаты
   */
  resize(
    direction: CropAreaDirection,
    value = 0
  ): void {
    if (isFunction(this.emits)) {
      const parameters: CropAreaEventParameters = {
        direction,
        value,
        coordinator: this.position().get()
      }

      this.emits('resize', parameters)
    }
  }
}
