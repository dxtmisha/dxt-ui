// ai-none

import type { Ref } from 'vue'
import type { DesignName } from '@dxtmisha/functional'
import type { MotionFlipElementOrigin } from './basicTypes'

/**
 * Class for managing the main HTML element and animation status classes for MotionFlip.
 * Provides safe element access, base BEM class name resolution, and direct DOM toggles for `freeze` and `go` FLIP modifier classes.
 *
 * Класс для управления основным HTML-элементом и статусными классами анимации для MotionFlip.
 * Обеспечивает безопасный доступ к элементу, получение базового БЭМ-имени класса и прямое переключение DOM-модификаторов `freeze` и `go` для FLIP-анимации.
 */
export class MotionFlipElement {
  /**
   * Constructor
   *
   * Конструктор
   * @param element main HTML element container / главный контейнер HTML-элемента
   * @param naming component naming helper / помощник именования компонента
   */
  constructor(
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly naming: DesignName
  ) { }

  /**
   * Checks if element is available.
   *
   * Проверяет, доступен ли элемент.
   * @returns true if element exists / true, если элемент существует
   */
  isEnable(): this is { element: Ref<HTMLElement> } {
    return Boolean(this.element.value)
  }

  /**
   * Returns base CSS class name.
   *
   * Возвращает базовое имя CSS-класса.
   * @returns class name string / строка названия класса
   */
  getClassName(): string {
    return this.naming.getName()
  }

  /**
   * Returns target HTML element.
   *
   * Возвращает целевой HTML-элемент.
   * @returns DOM element or undefined / DOM-элемент или undefined
   */
  getElement(): HTMLElement | undefined {
    return this.element.value ?? undefined
  }

  /**
   * Returns the container coordinate origin adjusted for container scroll offset.
   *
   * Возвращает начало координат контейнера с учётом его смещения прокрутки.
   * @returns container origin coordinates or undefined / координаты начала отсчёта контейнера или undefined
   */
  getOrigin(): MotionFlipElementOrigin | undefined {
    const element = this.element.value

    if (element) {
      const rectangle = element.getBoundingClientRect()

      return {
        top: rectangle.top - element.scrollTop,
        left: rectangle.left - element.scrollLeft
      }
    }

    return undefined
  }

  /**
   * Adds the freeze modifier class directly to the element.
   *
   * Добавляет модифицирующий класс заморозки непосредственно на элемент.
   */
  addClassFreeze(): void {
    this.element.value?.classList.add(this.naming.getStatusClass('freeze'))
  }

  /**
   * Adds the go modifier class directly to the element.
   *
   * Добавляет модифицирующий класс анимации непосредственно на элемент.
   */
  addClassGo(): void {
    this.element.value?.classList.add(this.naming.getStatusClass('go'))
  }

  /**
   * Clears freeze and go modifier classes directly from the element.
   *
   * Очищает модифицирующие классы заморозки и анимации непосредственно с элемента.
   */
  resetStatus(): void {
    this.element.value?.classList.remove(
      this.naming.getStatusClass('freeze'),
      this.naming.getStatusClass('go')
    )
  }
}
