// ai-none

import { ref, watch } from 'vue'
import { DesignLifecycleAbstract } from '@dxtmisha/functional'

import type { MotionAxisStyles } from './MotionAxisStyles'
import type { MotionAxisSelectedValue } from './basicTypes'

/**
 * Class for managing and tracking the previous slide.
 * It coordinates with `MotionAxisStyles` to apply or clear CSS styles on previously active slide.
 *
 * Класс для управления и отслеживания предыдущего слайда.
 * Координирует работу с `MotionAxisStyles` для применения или очистки CSS-стилей ранее активного слайда.
 */
export class MotionAxisPrevious extends DesignLifecycleAbstract {
  /**
   * Constructor for initializing previous slide trackers.
   *
   * Конструктор для инициализации средств отслеживания предыдущего слайда.
   * @param styles getter for style management object / геттер объекта управления стилями
   */
  constructor(
    protected readonly styles: () => MotionAxisStyles
  ) {
    super()
  }

  /** Identifier of the previous slide / Идентификатор предыдущего слайда */
  readonly item = ref<MotionAxisSelectedValue>()

  /**
   * Checks if the value matches the previous slide.
   *
   * Проверяет, совпадает ли значение с предыдущим слайдом.
   * @param value value to check / значение для проверки
   * @returns true if matches / true если совпадает
   */
  is(value?: MotionAxisSelectedValue): boolean {
    return this.item.value === value
  }

  /**
   * Returns the previous slide's identifier.
   *
   * Возвращает предыдущий слайд.
   * @returns previous slide ID / ID предыдущего слайда
   */
  get(): MotionAxisSelectedValue {
    return this.item.value
  }

  /**
   * Sets the previous slide identifier.
   *
   * Устанавливает идентификатор предыдущего слайда.
   * @param value slide identifier to set / устанавливаемый идентификатор слайда
   * @returns this instance / текущий экземпляр класса
   */
  set(value?: MotionAxisSelectedValue): this {
    this.item.value = value
    return this
  }

  /**
   * Registers watcher for previous slide changes on mount.
   *
   * Регистрирует наблюдатель изменений предыдущего слайда при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        this.item,
        (value) => {
          if (value !== undefined) {
            this.styles().add(value)
          } else {
            this.styles().remove()
          }
        },
        { flush: 'sync' }
      )
    )
  }
}
