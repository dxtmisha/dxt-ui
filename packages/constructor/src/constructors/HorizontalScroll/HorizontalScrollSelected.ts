// ai-none

import { type Ref } from 'vue'
import {
  DesignLifecycleAbstract,
  type DesignName,
  goScrollTo
} from '@dxtmisha/functional'

/**
 * Class for managing selected item resolution and smooth scroll alignment in HorizontalScroll.
 * It handles finding the selected child element, scrolling to it on demand or on mount,
 * and canceling pending animation frames on unmount.
 *
 * Класс для управления поиском выбранного элемента и плавным выравниванием прокрутки в HorizontalScroll.
 * Обеспечивает поиск выбранного дочернего элемента, прокрутку к нему по требованию или при монтировании,
 * а также отмену ожидающих кадров анимации при размонтировании.
 */
export class HorizontalScrollSelected extends DesignLifecycleAbstract {
  /**
   * Returns the CSS class name for the selected item.
   *
   * Возвращает имя CSS-класса для выбранного элемента.
   * @param naming component naming helper / помощник именования компонента
   * @returns selected item CSS class / CSS-класс выбранного элемента
   */
  static getClassName(naming: DesignName): string {
    return naming.getSubClass('item--selected')
  }

  /**
   * Constructor for HorizontalScrollSelected.
   *
   * Конструктор для HorizontalScrollSelected.
   * @param element root scrollable element ref / ссылка на корневой прокручиваемый элемент
   * @param naming component naming helper / помощник именования компонента
   */
  constructor(
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly naming: DesignName
  ) {
    super()
  }

  /**
   * Executes post-mount scroll alignment to the selected element.
   *
   * Выполняет выравнивание прокрутки к выбранному элементу после монтирования.
   */
  override readonly onMounted = (): void => {
    this.startAnimationFrame(this.to)
  }

  /**
   * Scrolls to the selected element.
   *
   * Прокручивает к выбранному элементу.
   */
  readonly to = (): void => {
    const item = this.getItem()

    if (
      this.element.value
      && item
    ) {
      goScrollTo(
        this.element.value,
        item
      )
    }
  }

  /**
   * Returns the selected element.
   *
   * Возвращает выбранный элемент.
   * @returns selected HTML element or undefined / выбранный HTML-элемент или undefined
   */
  protected getItem(): HTMLElement | undefined {
    return this.element.value?.querySelector<HTMLElement>(
      `.${HorizontalScrollSelected.getClassName(this.naming)}`
    ) ?? undefined
  }
}
