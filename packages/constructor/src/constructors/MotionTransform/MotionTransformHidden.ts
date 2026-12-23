import { watch } from 'vue'
import { DesignLifecycleAbstract, isDomRuntime } from '@dxtmisha/functional'

import { TeleportInclude } from '../../classes/TeleportInclude'

import type { MotionTransformElement } from './MotionTransformElement'
import type { MotionTransformState } from './MotionTransformState'

/** Number of open windows that made each element inert / Количество открытых окон, сделавших элемент неактивным */
const elementBlockCount = /* #__PURE__ */ new WeakMap<Element, number>()

/**
 * Class that makes the page behind a fullscreen window inert.
 * Elements added to the page later (popups opened from the window) stay available.
 *
 * Класс, делающий страницу под полноэкранным окном неактивной.
 * Элементы, добавленные на страницу позже (всплывающие окна, открытые из окна), остаются доступными.
 */
export class MotionTransformHidden extends DesignLifecycleAbstract {
  /** Elements made inert by this window / Элементы, сделанные неактивными этим окном */
  protected blockedElements: Element[] = []
  /** Teleport target of popup windows, which stays available / Цель телепортации всплывающих окон, остающаяся доступной */
  protected readonly teleportInclude = new TeleportInclude()

  /**
   * Constructor.
   *
   * Конструктор.
   * @param element helper object getter for element operations / геттер вспомогательного объекта для работы с элементами
   * @param state state manager getter / геттер менеджера состояния
   */
  constructor(
    protected readonly element: () => MotionTransformElement,
    protected readonly state: () => MotionTransformState
  ) {
    super()
  }

  /**
   * Setup lifecycle watchers on mount.
   *
   * Настройка наблюдателей при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      // The page is changed after the window has been moved by Teleport
      watch(this.state().teleport, this.update, { flush: 'post' })
    )
    this.update()
  }

  /**
   * Restores the page on unmount.
   *
   * Восстанавливает страницу при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopWatch()
    this.toShow()
  }

  /**
   * Updates the page according to the fullscreen state.
   *
   * Обновляет страницу в соответствии с полноэкранным состоянием.
   */
  readonly update = (): void => {
    if (this.state().teleport.value) {
      this.toHidden()
    } else {
      this.toShow()
    }
  }

  /**
   * Makes inert every neighbor of the window and of its ancestors up to the body.
   *
   * Делает неактивными всех соседей окна и его предков вплоть до body.
   */
  protected toHidden(): void {
    let current: Element | null | undefined = this.element().getElement()

    if (!isDomRuntime() || !current || this.blockedElements.length > 0) {
      return
    }

    while (current?.parentElement && current !== document.body) {
      for (const sibling of current.parentElement.children) {
        const count = elementBlockCount.get(sibling) ?? 0

        // An element made inert by someone else is left to its owner
        if (
          sibling !== current
          && !sibling.matches('script, style')
          && !(this.teleportInclude.to !== 'body' && this.teleportInclude.isTeleportElement(sibling))
          && (count > 0 || !sibling.hasAttribute('inert'))
        ) {
          elementBlockCount.set(sibling, count + 1)
          sibling.setAttribute('inert', '')
          this.blockedElements.push(sibling)
        }
      }

      current = current.parentElement
    }
  }

  /**
   * Restores the elements that no other window keeps inert.
   *
   * Восстанавливает элементы, которые не удерживает неактивными другое окно.
   */
  protected toShow(): void {
    for (const element of this.blockedElements) {
      const count = (elementBlockCount.get(element) ?? 1) - 1

      if (count > 0) {
        elementBlockCount.set(element, count)
      } else {
        elementBlockCount.delete(element)
        element.removeAttribute('inert')
      }
    }

    this.blockedElements = []
  }
}
