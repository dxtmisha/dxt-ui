import { ErrorCenter, resizeImage } from '@dxtmisha/functional-basic'
import type { AiConfig } from './AiConfig'
import { AiFiles } from './AiFiles'
import {
  AI_IMAGE_COMPRESS_MAX_SIZE,
  type AiImageCompressOptions,
  type AiImageItem
} from '../../types/aiTypes'

/** Regex matching base64 data URLs / Регулярное выражение для base64 data URL */
const DATA_URL_REGEX = /^data:([^;,]+);base64,(.+)$/is

/**
 * Manages accumulated AI image attachments (`add`, `get`, `reset`, `compress`)
 * and converts them into Vercel AI SDK `FilePart[]` blocks.
 *
 * Управляет накопленными изображениями для AI (`add`, `get`, `reset`, `compress`)
 * и преобразует их в блоки `FilePart[]` Vercel AI SDK.
 */
export class AiImages extends AiFiles<AiImageItem> {
  /**
   * Constructor binds `AiImages` to an `AiConfig` instance.
   *
   * Конструктор связывает `AiImages` с экземпляром `AiConfig`.
   * @param config configuration manager instance / экземпляр менеджера конфигурации
   */
  constructor(
    protected readonly config: AiConfig
  ) {
    super()
  }

  /**
   * Compresses all accumulated images in place using `resizeImage` from `@dxtmisha/functional-basic`
   * and compression settings from `AiConfig`.
   *
   * Сжимает все накопленные изображения с помощью `resizeImage` из `@dxtmisha/functional-basic`
   * и настроек сжатия из `AiConfig`.
   * @returns current instance / текущий экземпляр
   */
  async compress(): Promise<this> {
    if (this.items.length === 0) {
      return this
    }

    const options = this.config.getCompress()

    this.items = await Promise.all(
      this.items.map(image => this.compressItem(image, options))
    )
    return this
  }

  /**
   * Compresses a single `AiImageItem` to fit within `maxSize` and returns the updated item.
   * Falls back to the original item if resizing is unnecessary or unavailable in the current runtime.
   *
   * Сжимает один элемент `AiImageItem` до `maxSize` и возвращает обновлённый элемент.
   * Возвращает исходный элемент, если сжатие не требуется или недоступно в текущей среде.
   * @param image source image item / исходное изображение
   * @param options optional compression settings (`maxSize`, `mime`) / опциональные настройки сжатия (`maxSize`, `mime`)
   * @returns compressed or original image item / сжатый или исходный элемент изображения
   */
  async compressItem(
    image: AiImageItem,
    options: AiImageCompressOptions = this.config.getCompress()
  ): Promise<AiImageItem> {
    const source = this.toSourceString(image)

    if (!source) {
      return image
    }

    const maxSize = typeof options.maxSize === 'number'
      && Number.isFinite(options.maxSize)
      && options.maxSize > 0
      ? options.maxSize
      : AI_IMAGE_COMPRESS_MAX_SIZE
    const targetMime = options.mime ?? image.mime
    let resized: string | undefined

    try {
      resized = await resizeImage(source, maxSize, targetMime)
    } catch (error) {
      ErrorCenter.on({
        group: 'ai-images',
        code: 'compress',
        message: 'Failed to compress image',
        details: error
      })

      return image
    }

    if (
      !resized
      || resized === source
    ) {
      return image
    }

    const filename = image.filename ? { filename: image.filename } : {}
    const match = DATA_URL_REGEX.exec(resized)

    if (match) {
      return {
        ...filename,
        mime: match[1] ?? targetMime,
        base64: match[2] ?? ''
      }
    }

    return {
      ...filename,
      mime: targetMime,
      url: resized
    }
  }

  /**
   * Resolves an `AiImageItem` into a URL or base64 data URL string for resizing.
   *
   * Преобразует `AiImageItem` в строку URL или data URL для изменения размера.
   * @param image image item / элемент изображения
   * @returns source string or undefined / строка источника или undefined
   */
  protected toSourceString(image: AiImageItem): string | undefined {
    const trimmedUrl = image.url?.trim()

    if (trimmedUrl && trimmedUrl.length > 0) {
      return trimmedUrl
    }

    if (image.base64 && image.base64.length > 0) {
      return image.base64.startsWith('data:')
        ? image.base64
        : `data:${image.mime};base64,${image.base64}`
    }

    return undefined
  }
}
