import { nextTick, type Ref } from 'vue'
import type { DesignName } from '@dxtmisha/functional'

import type { TabIndexInclude } from '../../classes/TabIndexInclude'

/**
 * Class for keeping the focus inside MotionFade: if it was in the outgoing slide,
 * it is moved to the first focusable element of the new one.
 *
 * Класс для сохранения фокуса внутри MotionFade: если он был в уходящем слайде,
 * то переносится на первый фокусируемый элемент нового.
 */
export class MotionFadeFocus {
  /** Whether the focus has to be moved when the transition finishes / Нужно ли перенести фокус по завершении перехода */
  protected pending = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param element root element / корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param tabIndex getter for focus management helper of the active slide / геттер помощника управления фокусом активного слайда
   */
  constructor(
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly naming: DesignName,
    protected readonly tabIndex: () => TabIndexInclude
  ) {}

  /**
   * Returns the active slide element.
   *
   * Возвращает элемент активного слайда.
   * @returns slide element or undefined / элемент слайда или undefined
   */
  getSlide(): HTMLElement | undefined {
    return this.element.value?.querySelector<HTMLElement>(`:scope > .${this.naming.getSubClass('slide--active')}`) ?? undefined
  }

  /**
   * Remembers that the focus is inside the slide. Must be called before the slide is changed.
   *
   * Запоминает, что фокус находится внутри слайда. Вызывать нужно до смены слайда.
   */
  save(): void {
    if (this.getSlide()?.contains(document.activeElement)) {
      this.pending = true
    }
  }

  /**
   * Moves the remembered focus to the new slide after the DOM update.
   * Must be called when the transition finishes, a transparent slide cannot be focused earlier.
   *
   * Переносит запомненный фокус на новый слайд после обновления DOM.
   * Вызывать нужно по завершении перехода: раньше слайд прозрачен и не принимает фокус.
   */
  restore(): void {
    if (this.pending) {
      this.pending = false
      nextTick(this.move)
    }
  }

  /**
   * Focuses the first element of the active slide, unless the user has already put the focus
   * into that slide or outside the component.
   *
   * Фокусирует первый элемент активного слайда, если пользователь ещё не перевёл фокус
   * внутрь этого слайда или за пределы компонента.
   */
  protected readonly move = (): void => {
    const element = this.element.value
    const focused = element ? document.activeElement : undefined

    if (
      element
      && !this.getSlide()?.contains(focused ?? null)
      && (!focused || focused === document.body || element.contains(focused))
    ) {
      this.tabIndex().findFirstElement()?.focus()
    }
  }
}
