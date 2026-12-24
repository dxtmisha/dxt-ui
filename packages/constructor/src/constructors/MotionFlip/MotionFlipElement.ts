// ai-none

import type { Ref } from 'vue'
import type { DesignName } from '@dxtmisha/functional'
import type {
  MotionFlipElementOrigin,
  MotionFlipElementSize,
  MotionFlipStyleProperties
} from './basicTypes'

/**
 * Minimum dimension delta in pixels treated as a container resize change.
 *
 * Минимальное изменение размера в пикселях, считающееся изменением размера контейнера.
 */
const MOTION_FLIP_SIZE_THRESHOLD = 0.5

/**
 * Class for managing the main HTML element and animation status classes for MotionFlip.
 * Provides safe element access, cached BEM class and CSS custom property resolution, scroll-adjusted origin tracking, and direct DOM toggles for `freeze` and `go` FLIP modifier classes.
 *
 * Класс для управления основным HTML-элементом и статусными классами анимации для MotionFlip.
 * Обеспечивает безопасный доступ к элементу, кэшированное вычисление БЭМ-классов и CSS-переменных, расчёт начала координат с учётом прокрутки и прямое переключение DOM-модификаторов `freeze` и `go` для FLIP-анимации.
 */
export class MotionFlipElement {
  /** Cached enter modifier class name for newly added elements / Кэшированное имя модификатора появления для новых элементов */
  protected classEnter?: string

  /** Cached freeze modifier class name / Кэшированное имя модификатора заморозки */
  protected classFreeze?: string

  /** Cached go modifier class name / Кэшированное имя модификатора анимации */
  protected classGo?: string

  /** Cached item sub-class name / Кэшированное имя подкласса элемента */
  protected classItem?: string

  /** Last measured container dimensions snapshot / Последний измеренный снимок размеров контейнера */
  protected lastSize?: MotionFlipElementSize

  /** Cached system CSS custom property names / Кэшированные имена системных CSS-переменных */
  protected styleProperties?: MotionFlipStyleProperties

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
   * Checks whether the container dimensions changed since the last recorded measurement and updates the stored snapshot.
   *
   * Проверяет, изменились ли размеры контейнера с последнего сохранённого измерения, и обновляет снимок размеров.
   * @returns true if dimensions changed or no valid previous size was recorded / true, если размеры изменились или ранее не было валидного снимка
   */
  hasSizeChanged(): boolean {
    const element = this.element.value

    if (!element) {
      return false
    }

    const rectangle = element.getBoundingClientRect()
    const previousSize = this.lastSize

    this.lastSize = {
      width: rectangle.width,
      height: rectangle.height
    }

    if (
      !previousSize
      || (previousSize.width === 0 && previousSize.height === 0)
    ) {
      return true
    }

    return (
      Math.abs(rectangle.width - previousSize.width) >= MOTION_FLIP_SIZE_THRESHOLD
      || Math.abs(rectangle.height - previousSize.height) >= MOTION_FLIP_SIZE_THRESHOLD
    )
  }

  /**
   * Returns cached enter modifier class name for newly added child elements.
   *
   * Возвращает кэшированное имя модификатора появления для вновь добавленных дочерних элементов.
   * @returns enter modifier class name string / строка имени класса появления
   */
  getClassEnter(): string {
    if (!this.classEnter) {
      this.classEnter = this.naming.getStatusClass('enter')
    }

    return this.classEnter
  }

  /**
   * Returns cached item sub-class name.
   *
   * Возвращает кэшированное имя подкласса элемента.
   * @returns item sub-class name string / строка имени подкласса элемента
   */
  getClassItem(): string {
    if (!this.classItem) {
      this.classItem = this.naming.getSubClass('item')
    }

    return this.classItem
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
   * Returns the container coordinate origin adjusted for container scroll offset and records current container dimensions.
   *
   * Возвращает начало координат контейнера с учётом его смещения прокрутки и сохраняет текущие размеры контейнера.
   * @returns container origin coordinates or undefined / координаты начала отсчёта контейнера или undefined
   */
  getOrigin(): MotionFlipElementOrigin | undefined {
    const element = this.element.value

    if (element) {
      const rectangle = element.getBoundingClientRect()

      this.lastSize = {
        width: rectangle.width,
        height: rectangle.height
      }

      return {
        top: rectangle.top - element.scrollTop,
        left: rectangle.left - element.scrollLeft
      }
    }

    return undefined
  }

  /**
   * Returns cached system CSS custom property names for FLIP item transitions.
   *
   * Возвращает кэшированные имена системных CSS-переменных для переходов элементов FLIP.
   * @returns cached CSS custom property names / кэшированные имена CSS-переменных
   */
  getStyleProperties(): MotionFlipStyleProperties {
    if (!this.styleProperties) {
      this.styleProperties = {
        top: this.naming.getStyle('top'),
        left: this.naming.getStyle('left'),
        width: this.naming.getStyle('width'),
        widthTo: this.naming.getStyle('width', 'to'),
        height: this.naming.getStyle('height'),
        heightTo: this.naming.getStyle('height', 'to')
      }
    }

    return this.styleProperties
  }

  /**
   * Adds the freeze modifier class directly to the element.
   *
   * Добавляет модифицирующий класс заморозки непосредственно на элемент.
   */
  addClassFreeze(): void {
    const element = this.element.value

    if (element) {
      element.classList.add(this.getClassFreeze())
      // Commit the inverted layout before the next frame applies the transition.
      element.getBoundingClientRect()
    }
  }

  /**
   * Adds the go modifier class directly to the element.
   *
   * Добавляет модифицирующий класс анимации непосредственно на элемент.
   */
  addClassGo(): void {
    const element = this.element.value

    if (element) {
      element.classList.add(this.getClassGo())
    }
  }

  /**
   * Clears freeze and go modifier classes directly from the element.
   *
   * Очищает модифицирующие классы заморозки и анимации непосредственно с элемента.
   */
  resetStatus(): void {
    const element = this.element.value

    if (element) {
      element.classList.remove(
        this.getClassFreeze(),
        this.getClassGo()
      )
    }
  }

  /**
   * Returns cached freeze modifier class name.
   *
   * Возвращает кэшированное имя модификатора заморозки.
   * @returns freeze modifier class name / имя класса заморозки
   */
  protected getClassFreeze(): string {
    if (!this.classFreeze) {
      this.classFreeze = this.naming.getStatusClass('freeze')
    }

    return this.classFreeze
  }

  /**
   * Returns cached go modifier class name.
   *
   * Возвращает кэшированное имя модификатора анимации.
   * @returns go modifier class name / имя класса анимации
   */
  protected getClassGo(): string {
    if (!this.classGo) {
      this.classGo = this.naming.getStatusClass('go')
    }

    return this.classGo
  }
}
