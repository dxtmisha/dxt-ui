// ai-none

import { watch } from 'vue'
import {
  DesignLifecycleAbstract,
  isDomRuntime
} from '@dxtmisha/functional'

import type { ArrowParent } from './ArrowParent'

/**
 * Class for tracking theme changes that affect the colors of the parent element.
 * It observes `class` and `style` attributes of the parent and all its ancestors, together with the
 * `prefers-color-scheme` media query, and refreshes the parent styles when the colors change.
 *
 * Класс для отслеживания смены темы, влияющей на цвета родительского элемента.
 * Наблюдает за атрибутами `class` и `style` родителя и всех его предков, а также за медиазапросом
 * `prefers-color-scheme` и обновляет стили родителя, когда цвета меняются.
 */
export class ArrowTheme extends DesignLifecycleAbstract {
  /** Media query list for the color scheme / Список медиазапроса для цветовой схемы */
  protected mediaQuery?: MediaQueryList

  /** Mutation observer for the parent and its ancestors / Наблюдатель за мутациями родителя и его предков */
  protected observer?: MutationObserver

  /** Last known colors of the parent element / Последние известные цвета родительского элемента */
  protected snapshot?: string

  /**
   * Constructor.
   *
   * Конструктор.
   * @param parent function returning parent element manager / функция, возвращающая менеджер родительского элемента
   */
  constructor(
    protected readonly parent: () => ArrowParent
  ) {
    super()
  }

  /**
   * Hook executed when component mounts.
   *
   * Хук, выполняемый при монтировании компонента.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.start()

    this.registerWatch(
      watch(() => this.parent().elementParent, this.start)
    )
  }

  /**
   * Hook executed when component unmounts.
   *
   * Хук, выполняемый при размонтировании компонента.
   */
  override readonly onUnmounted = (): void => {
    this.stopWatch()
    this.stop()
  }

  /**
   * Returns the colors of the parent element that the arrow copies.
   *
   * Возвращает цвета родительского элемента, которые копирует стрелка.
   * @returns joined color values or undefined / объединённые значения цветов или undefined
   */
  protected getSnapshot(): string | undefined {
    const elementParent = this.parent().elementParent

    if (elementParent) {
      const hadArrowBorder = elementParent.dataset.arrow === 'border'

      if (hadArrowBorder) {
        delete elementParent.dataset.arrow
      }

      try {
        const styles = getComputedStyle(elementParent)

        return [
          styles.backgroundColor,
          styles.borderColor,
          styles.borderWidth,
          styles.borderRadius
        ].join('|')
      } finally {
        if (hadArrowBorder) {
          elementParent.dataset.arrow = 'border'
        }
      }
    }

    return undefined
  }

  /**
   * Updates the parent styles when its colors have changed.
   *
   * Обновляет стили родителя, если его цвета изменились.
   */
  protected readonly check = (): void => {
    this.startAnimationFrame(() => {
      const snapshot = this.getSnapshot()

      if (snapshot !== this.snapshot) {
        this.snapshot = snapshot
        this.parent().update()
      }
    })
  }

  /**
   * Starts observing the parent, its ancestors, and the color scheme media query.
   *
   * Запускает наблюдение за родителем, его предками и медиазапросом цветовой схемы.
   */
  protected readonly start = (): void => {
    this.stop()

    const elementParent = this.parent().elementParent

    if (!elementParent || !isDomRuntime()) {
      return
    }

    this.snapshot = this.getSnapshot()

    if (typeof MutationObserver !== 'undefined') {
      this.observer = new MutationObserver(this.check)

      for (
        let element: HTMLElement | null = elementParent;
        element;
        element = element.parentElement
      ) {
        this.observer.observe(element, {
          attributes: true,
          attributeFilter: ['class', 'style']
        })
      }
    }

    if (typeof window.matchMedia === 'function') {
      this.mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      this.mediaQuery.addEventListener('change', this.check)
    }
  }

  /**
   * Stops all observers and clears the saved colors.
   *
   * Останавливает все наблюдатели и очищает сохранённые цвета.
   */
  protected stop(): void {
    this.observer?.disconnect()
    this.observer = undefined

    this.mediaQuery?.removeEventListener('change', this.check)
    this.mediaQuery = undefined

    this.snapshot = undefined
  }
}
