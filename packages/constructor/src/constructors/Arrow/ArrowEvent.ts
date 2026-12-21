// ai-none

import {
  type Ref,
  watch
} from 'vue'
import {
  DesignLifecycleAbstract,
  EventItem,
  EventRef
} from '@dxtmisha/functional'

import { ArrowElementTarget } from './ArrowElementTarget'

import type { ArrowPosition } from './ArrowPosition'
import type { ArrowProps } from './props'

/**
 * Class for managing arrow events.
 * It handles element resizing, scrolling, and updates the arrow's position accordingly.
 *
 * Класс для управления событиями стрелки.
 * Обрабатывает изменение размеров элементов, прокрутку и соответствующим образом обновляет положение стрелки.
 */
export class ArrowEvent extends DesignLifecycleAbstract {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input properties / входные свойства
   * @param element arrow element / элемент стрелки
   * @param elementTarget function returning target element / функция, возвращающая целевой элемент
   * @param position function returning position object / функция, возвращающая объект позиции
   */
  constructor(
    protected readonly props: Readonly<ArrowProps>,
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly elementTarget: () => ArrowElementTarget,
    protected readonly position: () => ArrowPosition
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

    this.registerWatch(
      watch(
        [
          this.element,
          () => this.props.position,
          () => this.props.elementTarget
        ],
        this.update
      )
    )

    this.update()
  }

  /**
   * Hook executed when component unmounts.
   *
   * Хук, выполняемый при размонтировании компонента.
   */
  override readonly onUnmounted = (): void => {
    this.stopAll()
  }

  /**
   * Update all reactive elements.
   *
   * Обновить все реактивные элементы.
   */
  readonly update = (): void => {
    this.startAnimationFrame(() => {
      if (ArrowElementTarget.isAuto(this.props)) {
        this.elementTarget().update()
      }

      this.makeEvents()
      this.position().update()
    })
  }

  /**
   * Initialize events.
   *
   * Инициализировать события.
   * @returns current class instance / текущий экземпляр класса
   */
  protected initEvents(): this {
    return this
      .registerEventItem(
        'item',
        () => new EventRef(this.element, undefined, 'resize', this.update)
      )
      .registerEventItem(
        'target',
        () => new EventRef(this.elementTarget().element, undefined, 'resize', this.update)
      )
      .registerEventItem(
        'body',
        () => new EventItem(window, ['scroll', 'resize'], this.update, { passive: true, capture: true })
      )
  }

  /**
   * Create events.
   *
   * Создать события.
   */
  protected makeEvents(): void {
    if (
      ArrowElementTarget.isAuto(this.props)
      && this.elementTarget().is()
    ) {
      this.initEvents()
        .startEventItem()
    } else {
      this.stopEventItem()
    }
  }
}
