// ai-none

import { type Ref, ref } from 'vue'
import { isFunction } from '@dxtmisha/functional'

import type { MotionAxisStatus } from './MotionAxisStatus'

import type { MotionAxisSlots } from './types'
import type { MotionAxisSelectedValue } from './basicTypes'

/**
 * Class for managing the list of slides derived from component slots.
 * It provides tools to navigate and lookup slide keys sequentially.
 *
 * Класс для управления списком слайдов, полученным из слотов компонента.
 * Предоставляет инструменты для последовательной навигации и поиска ключей слайдов.
 */
export class MotionAxisSlides {
  /**
   * Constructor for initializing slide list managers.
   *
   * Конструктор для инициализации менеджеров списка слайдов.
   * @param status getter for status tracker object / геттер объекта отслеживания статуса
   * @param slots component slots / слоты компонента
   */
  constructor(
    protected readonly status: () => MotionAxisStatus,
    protected readonly slots?: MotionAxisSlots
  ) {
    this.update()
  }

  /** Reactive list of slide keys / Реактивный список ключей слайдов */
  readonly item = ref<string[]>([])

  /**
   * Returns reactive slide keys list reference.
   *
   * Возвращает реактивный список ключей слайдов.
   * @returns reactive reference of keys array / реактивная ссылка на массив ключей
   */
  get(): Ref<string[]> {
    return this.item
  }

  /**
   * Returns the slide key adjacent to current active slide by step offset.
   *
   * Возвращает ключ слайда, смещённый относительно текущего активного на указанный шаг.
   * @param step change step number / номер шага изменения
   * @returns slide key or undefined / ключ слайда или undefined
   */
  getByIndex(step: number): string | undefined {
    const slides = this.item.value

    if (slides.length === 0) {
      return undefined
    }

    const selected = this.findIndex()

    if (selected === -1) {
      return slides[0]
    }

    const focus = selected + step

    if (focus >= slides.length) {
      return slides[0]
    }

    if (focus <= -1) {
      return slides[slides.length - 1]
    }

    return slides[focus]
  }

  /**
   * Manually adds a unique slide key to the list.
   *
   * Вручную добавляет уникальный ключ слайда в список.
   * @param key slide key / ключ слайда
   */
  add(key: string): void {
    if (!this.item.value.includes(key)) {
      this.item.value.push(key)
    }
  }

  /**
   * Updates slide list keys automatically based on current functional slots.
   *
   * Автоматически обновляет ключи списка слайдов на основе текущих функциональных слотов.
   */
  readonly update = (): void => {
    if (this.slots) {
      this.item.value = Object.keys(this.slots).filter(key => isFunction(this.slots?.[key]))
    } else {
      this.item.value = []
    }
  }

  /**
   * Resets and clears the slide list.
   *
   * Сбрасывает и очищает список слайдов.
   */
  reset(): void {
    this.item.value = []
  }

  /**
   * Finds index of a slide key in the slide key list.
   * Uses the current active slide from status when called with no arguments.
   *
   * Находит индекс ключа слайда в списке ключей слайдов.
   * При вызове без аргументов использует текущий активный слайд из статуса.
   * @param selected selected item key / ключ выбранного элемента
   * @returns slide index or -1 if not found / индекс слайда или -1, если не найден
   */
  findIndex(
    selected?: MotionAxisSelectedValue
  ): number {
    const value = arguments.length > 0 ? selected : this.status().get()

    if (value === undefined) {
      return -1
    }

    return this.item.value.indexOf(value)
  }
}
