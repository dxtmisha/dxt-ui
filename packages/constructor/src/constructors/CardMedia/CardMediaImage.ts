import { isArray, isObjectNotArray } from '@dxtmisha/functional'

import type { ImageProps } from '../Image'
import type { CardMediaProps } from './props'

/**
 * Default properties of the images of the media area: of the single image and of the carousel slides.
 *
 * Свойства изображений медиаобласти по умолчанию: одиночного изображения и слайдов карусели.
 */
export class CardMediaImage {
  /**
   * Adds default properties to the image attributes. Values set on the image or in the attributes have priority.
   *
   * Добавляет свойства по умолчанию в атрибуты изображения. Значения изображения и атрибутов в приоритете.
   * @param defaults default properties / свойства по умолчанию
   * @param image image of the media area / изображение медиаобласти
   * @param attrs own image attributes / собственные атрибуты изображения
   * @returns image attributes / атрибуты изображения
   */
  static getAttrs(
    defaults: Partial<ImageProps>,
    image?: unknown,
    attrs?: CardMediaProps['imageAttrs']
  ): CardMediaProps['imageAttrs'] {
    const own = isObjectNotArray(image) && 'value' in image ? image : {}

    return {
      ...Object.fromEntries(
        Object.entries(defaults).filter(([name]) => !(name in own))
      ),
      ...attrs
    }
  }

  /**
   * Adds default image properties to every carousel slide with an image.
   *
   * Добавляет свойства изображения по умолчанию каждому слайду карусели с изображением.
   * @param defaults default properties / свойства по умолчанию
   * @param carouselAttrs carousel properties / свойства карусели
   * @returns carousel properties / свойства карусели
   */
  static getCarouselAttrs(
    defaults: Partial<ImageProps>,
    carouselAttrs?: CardMediaProps['carouselAttrs']
  ): CardMediaProps['carouselAttrs'] {
    const list = carouselAttrs?.list

    if (!isArray(list)) {
      return carouselAttrs
    }

    return {
      ...carouselAttrs,
      list: list.map(item => item.image
        ? { ...item, imageAttrs: this.getAttrs(defaults, item.image, item.imageAttrs) }
        : item)
    }
  }
}
