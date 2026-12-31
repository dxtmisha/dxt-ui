// ai-none

import { ImageCoordinator } from './ImageCoordinator'
import { ImagePositionValue } from './ImagePositionValue'

import type { ImageProps } from './props'

/**
 * A class for obtaining data for the background-position property.
 *
 * Класс для получения данных для свойства background-position.
 */
export class ImagePosition {
  /**
   * Constructor for initializing background position calculations.
   *
   * Конструктор для инициализации вычислений позиции фона.
   * @param props input data / входные данные
   * @param coordinator coordinates for margins / координаты для отступов
   */
  constructor(
    protected readonly props: Readonly<ImageProps>,
    protected readonly coordinator: () => ImageCoordinator
  ) {
  }

  /**
   * Returns the position on the left.
   *
   * Возвращает позицию слева.
   * @returns horizontal position / горизонтальная позиция
   */
  get x(): string {
    if (ImageCoordinator.is(this.props)) {
      const coordinator = this.coordinator()

      return this.toCropPosition(coordinator.coordinator[3], coordinator.size.width)
    }

    return ImagePositionValue.get(this.props.x)
  }

  /**
   * Returns the position on the top.
   *
   * Возвращает позицию сверху.
   * @returns vertical position / вертикальная позиция
   */
  get y(): string {
    if (ImageCoordinator.is(this.props)) {
      const coordinator = this.coordinator()

      return this.toCropPosition(coordinator.coordinator[0], coordinator.size.height)
    }

    return ImagePositionValue.get(this.props.y)
  }

  /**
   * Converts the crop area of one axis into a position percentage. In CSS a percentage aligns the same
   * relative points of the image and of the element, so it is the share of the offset before the area
   * in the whole cropped part, not the center of the area.
   *
   * Переводит область кадрирования по одной оси в процент позиции. В CSS процент совмещает одинаковые
   * относительные точки изображения и элемента, поэтому это доля отступа перед областью
   * во всей отрезанной части, а не центр области.
   * @param start offset before the area in percent / отступ перед областью в процентах
   * @param size size of the area in percent / размер области в процентах
   * @returns position percentage / процент позиции
   */
  protected toCropPosition(start: number, size: number): string {
    const cut = 100 - size

    return `${cut > 0 ? start / cut * 100 : 50}%`
  }
}
