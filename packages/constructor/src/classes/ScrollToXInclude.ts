import {
  type ConstrBind,
  executeFunctionRef,
  isDomRuntime,
  type RefOrNormalOrFunction
} from '@dxtmisha/functional'

/**
 * Class for managing horizontal scrolling mechanics using wheel interactions.
 * It provides custom wheel scroll behaviors, scroll snap compatibility checks,
 * and generates appropriate event bindings for scrollable container elements.
 *
 * Класс для управления механикой горизонтальной прокрутки с помощью взаимодействия с колесом мыши.
 * Обеспечивает настраиваемое поведение прокрутки колесом, проверку совместимости с привязкой
 * прокрутки (scroll snap) и генерирует соответствующие привязки событий для прокручиваемых контейнеров.
 */
export class ScrollToXInclude {
  /**
   * Constructor for initializing horizontal wheel scrolling.
   *
   * Конструктор для инициализации горизонтальной прокрутки колесом мыши.
   * @param element target scrollable element, ref, or getter callback / целевой прокручиваемый элемент, ссылка или функция-геттер
   */
  constructor(
    protected readonly element: RefOrNormalOrFunction<HTMLElement | undefined>
  ) {
  }

  /**
   * Returns bindings for the element.
   *
   * Возвращает привязки для элемента.
   * @returns object with scroll event handlers / объект с обработчиками событий прокрутки
   */
  get binds(): ConstrBind {
    return {
      onWheel: this.onScrollToX
    }
  }

  /**
   * Handler for the wheel event.
   *
   * Обработчик события колеса мыши.
   * @param event wheel event / событие колеса мыши
   */
  readonly onScrollToX = (event: WheelEvent): void => {
    const element = executeFunctionRef(this.element)

    if (
      element
      && !event.ctrlKey
      && event.deltaX === 0
      && event.deltaY !== 0
      && this.isNotScrollSnap()
      && this.isScrollable(element, event.deltaY)
    ) {
      event.preventDefault()
      element.scrollLeft += Number(event.deltaY)
    }
  }

  /**
   * Checks if scroll snap is not enabled.
   *
   * Проверяет, не включена ли привязка прокрутки.
   * @returns checking state / состояние проверки
   */
  protected isNotScrollSnap(): boolean {
    const element = executeFunctionRef(this.element)

    if (
      element
      && isDomRuntime()
    ) {
      const styles = getComputedStyle(element)

      return styles.scrollSnapType !== 'x mandatory'
    }

    return true
  }

  /**
   * Checks whether the element can scroll horizontally in the requested direction.
   *
   * Проверяет, может ли элемент прокручиваться горизонтально в запрошенном направлении.
   * @param element target scrollable element / целевой прокручиваемый элемент
   * @param deltaY vertical wheel delta / вертикальное смещение колеса мыши
   * @returns true if horizontal scrolling can advance / true, если горизонтальная прокрутка возможна
   */
  protected isScrollable(
    element: HTMLElement,
    deltaY: number
  ): boolean {
    const maxScrollLeft = element.scrollWidth - element.clientWidth

    if (maxScrollLeft <= 0) {
      return false
    }

    return deltaY > 0
      ? element.scrollLeft < maxScrollLeft
      : element.scrollLeft > 0
  }
}
