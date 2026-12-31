// ai-none

import { computed } from 'vue'
import { inArray, isFilled, isString, type NumberOrString } from '@dxtmisha/functional'

import { ImageAdaptiveItem } from './ImageAdaptiveItem'
import { ImageCoordinator } from './ImageCoordinator'
import type { ImageData } from './ImageData'

import { type ImageTypeItem, ImageTypeValue } from './basicTypes'
import { type ImageProps } from './props'

/** Regular expression to detect a percentage suffix / Регулярное выражение для определения суффикса процента */
const REGEXP_PERCENT = /%$/
/** Characters that can escape or break a quoted CSS URL / Символы, нарушающие синтаксис CSS-адреса в кавычках */
const REGEXP_CSS_URL = /["\\\n\r\f]/g

/**
 * Computes CSS background-related values for an image component.
 * It derives the `background-image` URL, the raw image source, and
 * the `background-size` value based on props, coordinator, and adaptive state.
 *
 * Вычисляет CSS-значения, связанные с фоном, для компонента изображения.
 * Получает URL для `background-image`, исходный путь к изображению и значение
 * `background-size` на основе props, координатора и адаптивного состояния.
 */
export class ImageBackground {
  /**
   * Checks whether background image calculation is applicable for the given type.
   *
   * Проверяет, применим ли расчёт фонового изображения для указанного типа.
   * @param type image type / тип изображения
   * @returns true if background is used / true, если используется фон
   */
  static is(type?: ImageTypeItem): boolean {
    return Boolean(
      type
      && inArray(
        [
          ImageTypeValue.file,
          ImageTypeValue.image,
          ImageTypeValue.array,
          ImageTypeValue.icon,
          ImageTypeValue.flag,
          ImageTypeValue.public
        ],
        type
      )
    )
  }

  /**
   * Checks whether the background size is calculated from the dimensions of the loaded image.
   *
   * Проверяет, вычисляется ли размер фона по размерам загруженного изображения.
   * @param props image properties / свойства изображения
   * @returns true if the image dimensions are required / true, если нужны размеры изображения
   */
  static isImageSizeRequired(props: ImageProps): boolean {
    return ImageAdaptiveItem.is(props)
      || ImageCoordinator.is(props)
      || REGEXP_PERCENT.test(String(props.size ?? ''))
  }

  /**
   * Constructor for initializing background style calculations.
   *
   * Конструктор для инициализации вычислений стилей фона.
   * @param props input data / входные данные
   * @param adaptive function returning ImageAdaptiveItem object / функция, возвращающая объект ImageAdaptiveItem
   * @param coordinator function returning ImageCoordinator object / функция, возвращающая объект ImageCoordinator
   * @param data function returning ImageData object / функция, возвращающая объект ImageData
   */
  constructor(
    protected readonly props: Readonly<ImageProps>,
    protected readonly adaptive: () => ImageAdaptiveItem,
    protected readonly coordinator: () => ImageCoordinator,
    protected readonly data: () => ImageData
  ) {
  }

  /**
   * Reactive computed value for the CSS `background-size` property.
   * Resolves priority: coordinator → adaptive → props size.
   *
   * Реактивное вычисляемое значение для свойства CSS `background-size`.
   * Приоритет: координатор → адаптивный → размер из props.
   */
  readonly size = computed<string | null>(() => {
    if (ImageCoordinator.is(this.props)) {
      return this.getSizeByCoordinator()
    }

    if (
      ImageAdaptiveItem.is(this.props)
      && this.adaptive().is()
    ) {
      const size = this.adaptive().backgroundSize

      if (size) {
        return size
      }
    }

    return this.getSizeForItem()
  })

  /**
   * Encodes CSS string delimiters in background and mask URLs without changing the native image source.
   *
   * Кодирует разделители CSS-строки в адресах фона и маски, сохраняя исходный адрес для тега img.
   * @returns formatted CSS url string or null / отформатированная строка CSS url или null
   */
  get image(): string | null {
    const image = this.imageSrc

    if (image) {
      const source = image.replace(REGEXP_CSS_URL, encodeURIComponent)

      return `url("${source}")`
    }

    return null
  }

  /**
   * Returns the raw image source URL or path extracted from the image data.
   * Handles both string and object image representations.
   *
   * Возвращает исходный URL или путь к изображению, извлечённый из данных изображения.
   * Обрабатывает как строковые, так и объектные представления изображения.
   * @returns image source string or null / строка источника изображения или null
   */
  get imageSrc(): string | null {
    const image = this.data().image.value

    if (image) {
      return isString(image) ? image : image.src
    }

    return null
  }

  /**
   * Returns `true` if a background image value is present.
   *
   * Возвращает `true`, если значение фонового изображения присутствует.
   * @returns boolean indicating image presence / булево значение наличия изображения
   */
  isImage(): boolean {
    return Boolean(this.image)
  }

  /**
   * Calculates the CSS `background-size` string based on image aspect ratio.
   * Returns `auto <height>` for landscape images, `<width> auto` for portrait.
   *
   * Вычисляет строку CSS `background-size` на основе соотношения сторон изображения.
   * Возвращает `auto <height>` для альбомных изображений, `<width> auto` для портретных.
   * @param width width value / значение ширины
   * @param height height value / значение высоты
   * @returns background-size string or null / строка background-size или null
   */
  protected getSize(
    width: NumberOrString,
    height: NumberOrString
  ): string | null {
    const data = this.data()

    if (data.isImage()) {
      const image = data.image.value

      return image.height < image.width ? `auto ${height}` : `${width} auto`
    }

    return null
  }

  /**
   * Returns the background-size string computed from the coordinator's dimensions.
   *
   * Возвращает строку background-size, вычисленную из размеров координатора.
   * @returns background-size string or null / строка background-size или null
   */
  protected getSizeByCoordinator(): string | null {
    const data = this.data()

    if (data.isImage()) {
      const image = data.image.value
      const coordinator = this.coordinator()
      const { width, height } = coordinator.backgroundSize
      const area = coordinator.size

      // The side is chosen by the shape of the selected area, not of the whole image, so that the area covers the element
      return image.height * area.height < image.width * area.width ? `auto ${height}` : `${width} auto`
    }

    return null
  }

  /**
   * Returns the background-size string derived from the `size` prop.
   * If the value ends with `%`, delegates to `getSize`; otherwise returns it as-is.
   *
   * Возвращает строку background-size из пропа `size`.
   * Если значение заканчивается на `%`, делегирует в `getSize`; иначе возвращает как есть.
   * @returns background-size string or null / строка background-size или null
   */
  protected getSizeForItem(): string | null {
    const size = this.props.size

    if (isFilled(size)) {
      return REGEXP_PERCENT.test(size.toString()) ? this.getSize(size, size) : size.toString()
    }

    return null
  }
}
