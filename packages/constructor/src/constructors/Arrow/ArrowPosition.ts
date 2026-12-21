// ai-none

import { ref, watch } from 'vue'
import {
  DesignLifecycleAbstract,
  EventRef,
  isFilled,
  toNumber
} from '@dxtmisha/functional'

import { ArrowElementTarget } from './ArrowElementTarget'

import type { ArrowElement } from './ArrowElement'
import type { ArrowParent } from './ArrowParent'
import { type ArrowBorder, ArrowDirection } from './basicTypes'
import type { ArrowProps } from './props'

/**
 * Class for calculating the position of the arrow element relative to the target element.
 *
 * Класс для вычисления позиции элемента стрелки относительно целевого элемента.
 */
export class ArrowPosition extends DesignLifecycleAbstract {
  /**
   * Checks whether the arrow has a defined position.
   *
   * Проверяет, задана ли позиция стрелки.
   * @param props input properties / входные свойства
   * @returns true if position is filled / true, если позиция задана
   */
  static is(props?: Readonly<ArrowProps>): boolean {
    return isFilled(props?.position)
  }

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input properties / входные свойства
   * @param elementItem function returning arrow element / функция, возвращающая элемент стрелки
   * @param elementTarget function returning target element / функция, возвращающая целевой элемент
   * @param parent function returning parent element / функция, возвращающая родительский элемент
   */
  constructor(
    protected readonly props: Readonly<ArrowProps>,
    protected readonly elementItem: () => ArrowElement,
    protected readonly elementTarget: () => ArrowElementTarget,
    protected readonly parent: () => ArrowParent
  ) {
    super()
  }

  /** Border between item and target elements / Граница между элементами item и target */
  readonly border = ref<ArrowBorder>()

  /** Clip path for the arrow / Область обрезки для стрелки */
  readonly clipPath = ref<string>()

  /** Direction of the arrow / Направление стрелки */
  readonly direction = ref<ArrowDirection>()

  /** Shift of the arrow / Смещение стрелки */
  readonly shift = ref<string>()

  /**
   * Checks if the arrow is in the X direction.
   *
   * Проверяет, находится ли стрелка в направлении X.
   * @returns true if arrow direction is top or bottom / true, если направление стрелки сверху или снизу
   */
  isX(): boolean {
    return this.direction.value === ArrowDirection.TOP
      || this.direction.value === ArrowDirection.BOTTOM
  }

  /**
   * Updates the position of the arrow.
   *
   * Обновляет позицию стрелки.
   */
  readonly update = (): void => {
    const elementItemRect = this.elementItem().getRect()
    const elementTargetRect = this.elementTarget().getRect()

    this.border.value = this.initBorder(elementItemRect, elementTargetRect)
    this.direction.value = this.initDirection(elementItemRect, elementTargetRect)
    this.shift.value = this.initShift(elementItemRect)
    this.clipPath.value = this.initClipPath(elementItemRect)
  }

  /**
   * Hook executed when component mounts.
   *
   * Хук, выполняемый при монтировании компонента.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.update()

    this.registerWatch(
      watch(() => this.props.position, this.update),
      watch(
        () => this.parent().borderWidth,
        () => {
          if (this.parent().isBorder()) {
            this.update()
          }
        }
      )
    )

    if (this.elementItem()?.element) {
      this.registerEventItem(
        'resize',
        () => new EventRef(this.elementItem().element, undefined, 'resize', this.update),
        true
      )
    }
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
   * Gets the minimum value for the arrow position.
   *
   * Получает минимальное значение для позиции стрелки.
   * @returns minimum position value / минимальное значение позиции
   */
  protected getMinValue(): number {
    return this.parent().borderRadiusNumber + (this.elementItem().width / 2)
  }

  /**
   * Initializes the border between the item and target elements.
   *
   * Инициализирует границу между элементами item и target.
   * @param elementItemRect bounding rect of the arrow element / ограничивающий прямоугольник элемента стрелки
   * @param elementTargetRect bounding rect of the target element / ограничивающий прямоугольник целевого элемента
   * @returns border coordinates or undefined / координаты границы или undefined
   */
  protected initBorder(
    elementItemRect: DOMRect | undefined = this.elementItem().getRect(),
    elementTargetRect: DOMRect | undefined = this.elementTarget().getRect()
  ): ArrowBorder | undefined {
    if (
      elementItemRect
      && elementTargetRect
    ) {
      return {
        top: Math.max(elementItemRect.top, elementTargetRect.top),
        bottom: Math.min(elementItemRect.bottom, elementTargetRect.bottom),
        left: Math.max(elementItemRect.left, elementTargetRect.left),
        right: Math.min(elementItemRect.right, elementTargetRect.right)
      }
    }

    return undefined
  }

  /**
   * Initializes the clip path for the arrow analytically from the element rectangle and resolved position.
   *
   * Вычисляет область обрезки для стрелки аналитически по прямоугольнику элемента и текущей позиции.
   * @param elementItemRect bounding rect of the arrow element / ограничивающий прямоугольник элемента стрелки
   * @returns CSS clip-path path string or undefined / строка пути CSS clip-path или undefined
   */
  protected initClipPath(
    elementItemRect: DOMRect | undefined = this.elementItem().getRect()
  ): string | undefined {
    if (!elementItemRect) {
      return undefined
    }

    const rectWidth = elementItemRect.width
    const rectHeight = elementItemRect.height
    const arrowWidth = this.elementItem().width
    const arrowHeight = this.elementItem().height
    const shiftValue = ArrowElementTarget.isAuto(this.props) && this.shift.value !== undefined
      ? toNumber(this.shift.value)
      : undefined
    const rectangleShow = `M0,0 L0,${rectHeight} L${rectWidth},${rectHeight} L${rectWidth},0 Z`
    let startX: number
    let startY: number
    let endX: number
    let endY: number

    switch (this.direction.value) {
      case ArrowDirection.TOP:
        startX = (shiftValue ?? (rectWidth / 2)) - (arrowWidth / 2)
        startY = 0
        endX = startX + arrowWidth
        endY = arrowHeight
        break
      case ArrowDirection.BOTTOM:
        startX = (shiftValue ?? (rectWidth / 2)) - (arrowWidth / 2)
        startY = rectHeight - arrowHeight
        endX = startX + arrowWidth
        endY = rectHeight
        break
      case ArrowDirection.LEFT:
        startX = 0
        startY = (shiftValue ?? (rectHeight / 2)) - (arrowWidth / 2)
        endX = arrowHeight
        endY = startY + arrowWidth
        break
      case ArrowDirection.RIGHT:
        startX = rectWidth - arrowHeight
        startY = (shiftValue ?? (rectHeight / 2)) - (arrowWidth / 2)
        endX = rectWidth
        endY = startY + arrowWidth
        break
      default:
        return undefined
    }

    const rectangleHide = `M${startX},${startY} L${endX},${startY} L${endX},${endY} L${startX},${endY} Z`

    return `path('${rectangleShow} ${rectangleHide}')`
  }

  /**
   * Initializes the direction of the arrow.
   *
   * Инициализирует направление стрелки.
   * @param elementItemRect bounding rect of the arrow element / ограничивающий прямоугольник элемента стрелки
   * @param elementTargetRect bounding rect of the target element / ограничивающий прямоугольник целевого элемента
   * @returns resolved direction or undefined / разрешенное направление или undefined
   */
  protected initDirection(
    elementItemRect: DOMRect | undefined = this.elementItem().getRect(),
    elementTargetRect: DOMRect | undefined = this.elementTarget().getRect()
  ): ArrowDirection | undefined {
    if (!ArrowPosition.is(this.props)) {
      return undefined
    }

    if (!ArrowElementTarget.isAuto(this.props)) {
      return this.props.position as ArrowDirection
    }

    if (
      this.border.value
      && elementItemRect
      && elementTargetRect
    ) {
      if (
        elementTargetRect.top <= elementItemRect.top
        && elementTargetRect.right > elementItemRect.left
        && elementTargetRect.left < elementItemRect.right
      ) {
        return ArrowDirection.TOP
      }

      if (
        elementTargetRect.bottom >= elementItemRect.bottom
        && elementTargetRect.right > elementItemRect.left
        && elementTargetRect.left < elementItemRect.right
      ) {
        return ArrowDirection.BOTTOM
      }

      if (
        elementTargetRect.left <= elementItemRect.left
        && elementTargetRect.bottom > elementItemRect.top
        && elementTargetRect.top < elementItemRect.bottom
      ) {
        return ArrowDirection.LEFT
      }

      if (
        elementTargetRect.right >= elementItemRect.right
        && elementTargetRect.bottom > elementItemRect.top
        && elementTargetRect.top < elementItemRect.bottom
      ) {
        return ArrowDirection.RIGHT
      }
    }

    return undefined
  }

  /**
   * Initializes the shift of the arrow.
   *
   * Инициализирует смещение стрелки.
   * @param elementItemRect bounding rect of the arrow element / ограничивающий прямоугольник элемента стрелки
   * @returns shift value in pixels or undefined / значение смещения в пикселях или undefined
   */
  protected initShift(
    elementItemRect: DOMRect | undefined = this.elementItem().getRect()
  ): string | undefined {
    const border = this.border.value

    if (border && elementItemRect) {
      const axisSize = this.isX() ? elementItemRect.width : elementItemRect.height
      const min = this.getMinValue()

      if (axisSize <= min * 2) {
        return `${axisSize / 2}px`
      }

      const size = this.isX()
        ? Math.min(axisSize - min, (border.left - elementItemRect.left) + ((border.right - border.left) / 2))
        : Math.min(axisSize - min, (border.top - elementItemRect.top) + ((border.bottom - border.top) / 2))

      return `${Math.max(min, size)}px`
    }

    return undefined
  }
}
