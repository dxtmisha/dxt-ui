// ai-none

import { ref } from 'vue'

import type { ModelInclude } from '../../classes/ModelInclude'
import type { MotionAxisSelectedValue } from './basicTypes'
import type { MotionAxisProps } from './props'

/**
 * Class for managing and tracking the selected (active) slide identifier.
 * It encapsulates the reactive selected slide state and provides helper methods.
 *
 * Класс для управления и отслеживания идентификатора выбранного (активного) слайда.
 * Инкапсулирует реактивное состояние выбранного слайда и предоставляет вспомогательные методы.
 */
export class MotionAxisSelected {
  /**
   * Constructor for initializing selection managers.
   *
   * Конструктор для инициализации менеджеров выбора.
   * @param props input data / входные данные
   * @param model optional lazy getter for model synchronization helper / необязательный ленивый геттер помощника синхронизации модели
   */
  constructor(
    protected readonly props: Readonly<MotionAxisProps>,
    protected readonly model?: () => ModelInclude<MotionAxisSelectedValue> | undefined
  ) {
    this.item.value = props.modelSelected ?? props.selected
  }

  /** Reactive reference to currently selected slide ID / Реактивная ссылка на ID текущего выбранного слайда */
  readonly item = ref<MotionAxisSelectedValue>()

  /**
   * Checks if the current active value corresponds to the provided slide.
   *
   * Проверяет, соответствует ли текущее активное значение переданному слайду.
   * @param selected selected slide / выбранный слайд
   * @returns true if slide matches selected / true если слайд совпадает с выбранным
   */
  is(selected?: MotionAxisSelectedValue): boolean {
    return this.item.value === selected
  }

  /**
   * Changes the active slide identifier and emits model updates when changed.
   *
   * Изменяет активный слайд и отправляет события обновления модели при изменении.
   * @param selected selected slide / выбранный слайд
   * @returns this instance / текущий экземпляр класса
   */
  set(selected?: MotionAxisSelectedValue): this {
    if (this.item.value !== selected) {
      this.item.value = selected
      this.model?.()?.emit(selected)
    }

    return this
  }
}
